const { readFile, writeFile, mkdir, mkdtemp, rm } = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const { pathToFileURL } = require('node:url');
const MarkdownIt = require('markdown-it');
const { chromium } = require('playwright');

async function convert() {
	const root = __dirname;
	const sidebar = path.join(root, 'docs', '_sidebar.md');
	const markdown = new MarkdownIt({ html: false });
	const contents = markdown.parse(await readFile(sidebar, 'utf8'), {});
	const lessons = contents.flatMap(token => token.children || [])
		.filter(token => token.type === 'link_open')
		.map(token => token.attrGet('href'))
		.filter(href => href.endsWith('.md'));
	if (!lessons.length) throw new Error('No lessons found in docs/_sidebar.md');

	const sections = [];
	for (const lesson of lessons) {
		const filename = path.resolve(path.dirname(sidebar), lesson);
		const tokens = markdown.parse(await readFile(filename, 'utf8'), {});
		function resolveLinks(tokens) {
			for (const token of tokens) {
				for (const attribute of ['src', 'href']) {
					const value = token.attrGet(attribute);
					if (value && !/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(value)) {
						const base = attribute === 'src' ? pathToFileURL(filename) :
							new URL(path.relative(root, filename).split(path.sep).join('/'),
								'https://github.com/microsoft/IoT-For-Beginners/blob/main/');
						const target = new URL(value, base);
						token.attrSet(attribute, target.href);
					}
				}
				if (token.children) resolveLinks(token.children);
			}
		}
		resolveLinks(tokens);
		sections.push(`<section>${markdown.renderer.render(tokens, markdown.options, {})}</section>`);
	}

	const temporary = await mkdtemp(path.join(os.tmpdir(), 'iot-pdf-'));
	let browser;
	try {
		const html = path.join(temporary, 'curriculum.html');
		await writeFile(html, `<!doctype html><html lang="en"><meta charset="utf-8">
			<title>IoT for Beginners</title><style>
			body { font: 11pt sans-serif; line-height: 1.5; }
			img { max-width: 100%; } pre { white-space: pre-wrap; overflow-wrap: anywhere; }
			table { border-collapse: collapse; } td, th { border: 1px solid #aaa; padding: 4px; }
			section + section { break-before: page; } a { overflow-wrap: anywhere; }
			</style><body>${sections.join('\n')}</body></html>`);
		browser = await chromium.launch();
		const page = await browser.newPage({ javaScriptEnabled: false });
		page.on('requestfailed', request => console.warn(`Could not load ${request.url()}: ${request.failure().errorText}`));
		await page.goto(pathToFileURL(html).href, { waitUntil: 'load', timeout: 120000 });
		const missingImages = await page.locator('img').evaluateAll(images =>
			images.filter(image => !image.complete || image.naturalWidth === 0).map(image => image.src));
		if (missingImages.length) {
			throw new Error(`PDF images failed to load:\n${missingImages.join('\n')}`);
		}
		const output = path.join(root, 'pdf', 'readme.pdf');
		await mkdir(path.dirname(output), { recursive: true });
		await page.pdf({ path: output, format: 'A4', printBackground: true,
			margin: { top: '100px', bottom: '100px', left: '40px', right: '40px' } });
		console.log(`Generated ${output} from ${lessons.length} lessons.`);
	} finally {
		if (browser) await browser.close();
		await rm(temporary, { recursive: true, force: true });
	}
}

convert().catch(error => {
	console.error(error);
	process.exitCode = 1;
});
