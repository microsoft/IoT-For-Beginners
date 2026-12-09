"""Install paho-mqtt>=2.1,<3, then run: python -B -m unittest discover -s tests."""

import ast
from pathlib import Path
import unittest

import paho.mqtt.client as mqtt


ROOT = Path(__file__).resolve().parents[1]


class MqttSampleTests(unittest.TestCase):
    def test_sample_clients_support_paho_v2(self):
        samples = []
        for project in ("1-getting-started", "2-farm"):
            for filename in (ROOT / project).rglob("app.py"):
                tree = ast.parse(filename.read_text(encoding="utf-8"), filename=str(filename))
                for node in tree.body:
                    if not isinstance(node, ast.Assign) or not isinstance(node.value, ast.Call):
                        continue
                    if ast.unparse(node.value.func) == "mqtt.Client":
                        samples.append((filename, node))
        self.assertTrue(samples, "No MQTT sample clients found")
        for filename, assignment in samples:
            with self.subTest(sample=str(filename.relative_to(ROOT))):
                namespace = {"mqtt": mqtt, "client_name": "iot-sample-test"}
                module = ast.Module(body=[assignment], type_ignores=[])
                exec(compile(module, str(filename), "exec"), namespace)
                self.assertIsInstance(namespace["mqtt_client"], mqtt.Client)


if __name__ == "__main__":
    unittest.main()
