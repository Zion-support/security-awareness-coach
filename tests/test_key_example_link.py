"""Security Awareness Coach: localized fictional test-key example link and menu context."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from unittest import TestCase, main

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://ziontechgroup.com/"
BASE = ORIGIN + "secrets-sentinel/"
EXPECTED = {
    "en": (BASE, None, "Secrets Sentinel"),
    "pt": (ORIGIN + "pt/secrets-sentinel/#task-example", "pt-BR", "Revisar um exemplo de alertas sobre uma chave de teste"),
    "es": (ORIGIN + "es/secrets-sentinel/#task-example", "es", "Revisar un ejemplo de alertas sobre una clave de prueba"),
    "fr": (ORIGIN + "fr/secrets-sentinel/#task-example", "fr", "Examiner un exemple d’alertes concernant une clé de test"),
    "de": (ORIGIN + "de/secrets-sentinel/#task-example", "de", "Ein Beispiel zu Meldungen über einen Testschlüssel prüfen"),
}
NATIVE = ["ai-compliance-auditor", "zion-ai-vendor-risk", "zion-ai-threat-modeler", "synthetic-data-lab"]
ENGLISH = ["ai-phishing-simulator", "ai-cybersecurity-hub", "cybersecurity-risk-assessment"]


class ExampleLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.current = None
        self.links = []
        self.details = 0
        self.nav = []
        self.native_links = []
        self.english_links = []
        self.page_lang = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "html":
            self.page_lang = attrs.get("lang")
        if tag == "details":
            self.details += 1
        if tag == "nav":
            self.nav.append((attrs.get("class", "").split(), attrs.get("lang")))
        if tag == "a":
            href = attrs.get("href", "")
            native = bool(self.nav and "tools" in self.nav[-1][0])
            in_english_nav = any(lang == "en" for _, lang in self.nav)
            if native:
                self.native_links.append(href)
            if self.details and in_english_nav:
                self.english_links.append(href)
            if urlsplit(href).netloc == "ziontechgroup.com" and urlsplit(href).path.rstrip("/").endswith("/secrets-sentinel"):
                self.current = [href, attrs.get("hreflang"), [], native, self.details, in_english_nav]

    def handle_data(self, data):
        if self.current is not None:
            self.current[2].append(data)

    def handle_endtag(self, tag):
        if tag == "a" and self.current is not None:
            href, language, label, native, details, in_english_nav = self.current
            self.links.append((href, language, "".join(label).strip(), native, details, in_english_nav))
            self.current = None
        if tag == "nav" and self.nav:
            self.nav.pop()
        if tag == "details":
            self.details -= 1


class LocalizedTestKeyExampleLink(TestCase):
    def test_native_test_key_example_destination(self):
        for locale, expected in EXPECTED.items():
            with self.subTest(locale=locale):
                path = "index.html" if locale == "en" else f"{locale}/index.html"
                parser = ExampleLinks()
                parser.feed((ROOT / path).read_text(encoding="utf-8"))
                suffix = "" if locale == "en" else locale + "/"
                expected_native = [ORIGIN + app + "/" + suffix for app in NATIVE]
                expected_english = [ORIGIN + app + "/" for app in ENGLISH]
                if locale == "en":
                    expected_english.append(BASE)
                    context = (False, 1, True)
                else:
                    expected_native.append(expected[0])
                    context = (True, 0, False)
                self.assertEqual(parser.page_lang, "en" if locale == "en" else expected[1])
                self.assertEqual(parser.links, [expected + context])
                self.assertEqual(parser.native_links, expected_native)
                self.assertEqual(parser.english_links, expected_english)


if __name__ == "__main__":
    main()
