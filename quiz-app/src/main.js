import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { createI18n } from 'vue-i18n';
import messages from './assets/translations';

const i18n = createI18n({
	legacy: false,
	locale: 'en',
	fallbackLocale: 'en',
	messages: Object.fromEntries(Object.entries(messages).map(([locale, content]) => [
		locale, { title: content.title, complete: content.complete, error: content.error },
	])),
});

createApp(App).use(i18n).use(router).mount('#app');
