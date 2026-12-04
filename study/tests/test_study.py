"""run: python3 -m unittest discover -s addons/study/tests"""
import base64, hashlib, sys, tempfile, time, unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "agent"))
sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "agent"))
import studytext as t  # noqa: E402


class T(unittest.TestCase):
    def test_token(self):
        import studylogin as l
        b = lambda s: base64.b64encode(s.encode()).decode()
        self.assertEqual(l.decode_token("moodlemobile://token=" + b("tok:::priv"), "1"), ("tok", "priv"))
        sig = hashlib.md5((l.SITE + "7.5").encode()).hexdigest()
        self.assertEqual(l.decode_token("moodlemobile://token=" + b(f"{sig}:::tok:::priv"), "7.5"), ("tok", "priv"))
        with self.assertRaises(ValueError):
            l.decode_token("moodlemobile://token=" + b("a"), "1")

    def test_pages(self):
        out = t.pages_text("one\ftwo\f")
        self.assertIn("--- page 1 ---\none", out)
        self.assertIn("--- page 2 ---\ntwo", out)
        self.assertNotIn("page 3", out)
        self.assertEqual([n for n, _ in t.chunks(out)], [1, 2])

    def test_bm25(self):
        docs = ["the cat sat", "dynamic programming and memoization", "graphs and shortest paths"]
        s = t.bm25("memoization programming", docs)
        self.assertEqual(max(range(3), key=lambda i: s[i]), 1)
        self.assertEqual(t.bm25("zzz", docs), [0.0] * 3)

    def test_path_guard(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d) / "files"
            (root / "a").mkdir(parents=True)
            (root / "a" / "x.pdf").write_text("x")
            (Path(d) / "secret").write_text("s")
            (root / "link").symlink_to(Path(d) / "secret")
            self.assertEqual(t.safe_join(root, "a/x.pdf"), (root / "a" / "x.pdf").resolve())
            for bad in ("../secret", "a/../../secret", "/etc/passwd", "link", "", "."):
                self.assertIsNone(t.safe_join(root, bad), bad)

    def test_redact(self):
        e = "404 Client Error for url: https://isis.tu-berlin.de/webservice/pluginfile.php/1/x.pdf?token=abc123&forcedownload=1"
        r = t.redact(e)
        self.assertNotIn("abc123", r)
        self.assertIn("token=***&forcedownload=1", r)
        self.assertNotIn("zz9", t.redact("wstoken=zz9 failed"))

    def test_tu_https(self):
        import studylogin as l
        self.assertTrue(l.tu_https("https://shibboleth.tubit.tu-berlin.de/idp/x"))
        for bad in ("http://shibboleth.tubit.tu-berlin.de/x", "https://evil.example/tu-berlin.de", "https://tu-berlin.de.evil.com/x",
                    "https://eviltu-berlin.de/x"):
            with self.assertRaises(ValueError):
                l.tu_https(bad)

    def test_download_paths(self):
        # every segment of a Moodle filepath is slugged, so no traversal survives
        segs = [t.slug(x, 60) for x in "/../..//etc/".split("/") if x not in ("", ".", "..")]
        self.assertEqual(segs, ["etc"])
        self.assertNotIn("/", t.slug("a/../b"))

    def test_backoff(self):
        import study
        self.assertEqual(study.next_wait(3, 0), 3 * 3600)
        self.assertEqual(study.next_wait(3, 1), 1800)
        self.assertEqual(study.next_wait(3, 2), 3600)
        self.assertEqual(study.next_wait(3, 9), 3 * 3600)
        self.assertEqual(study.next_wait(0, 9), 6 * 3600)

    def test_semester(self):
        cases = [
            ("[WiSe 2026/27] Machine Learning Engineering", "WS2026", "WiSe 2026/27", "Machine Learning Engineering"),
            ("[SoSe 2024] Logische Methoden der Informatik", "SS2024", "SoSe 2024", "Logische Methoden der Informatik"),
            ("[SoSe 24] Programmierpraktikum Meta-Seite", "SS2024", "SoSe 2024", "Programmierpraktikum Meta-Seite"),
            ("[SS24] AOT-Praktikum Foo", "SS2024", "SoSe 2024", "AOT-Praktikum Foo"),
            ("Klausur Informatisches Propädeutikum - WiSe 22/23", "WS2022", "WiSe 2022/23", "Klausur Informatisches Propädeutikum"),
            ("Ersttermin Prüfungsklausur Analysis 1 (Tutorien) WiSe 22/23", "WS2022", "WiSe 2022/23", "Ersttermin Prüfungsklausur Analysis 1 (Tutorien)"),
            ("Algo WS2026", "WS2026", "WiSe 2026/27", "Algo"),
            ("Algo Wintersemester 26/27", "WS2026", "WiSe 2026/27", "Algo"),
            ("Algo Sommersemester 2025", "SS2025", "SoSe 2025", "Algo"),
            ("Betriebssysteme", None, None, "Betriebssysteme"),
        ]
        for name, key, label, disp in cases:
            self.assertEqual(t.parse_semester(name), (key, label, disp), name)
        self.assertEqual(t.parse_semester("Plain", "[SS24] Plain")[0], "SS2024")  # the shortname can carry it
        self.assertEqual(t.parse_semester("[WiSe 2026/27] X")[0], "WS2026")

    def test_current_semester(self):
        at = lambda y, m: time.mktime((y, m, 15, 12, 0, 0, 0, 0, -1))
        self.assertEqual(t.current_semester(at(2026, 11)), "WS2026")
        self.assertEqual(t.current_semester(at(2027, 2)), "WS2026")
        self.assertEqual(t.current_semester(at(2026, 4)), "SS2026")
        self.assertEqual(t.current_semester(at(2026, 9)), "SS2026")
        self.assertEqual(t.current_semester(at(2026, 10)), "WS2026")
        self.assertGreater(t.semester_order("WS2026"), t.semester_order("SS2026"))

    def test_html_text(self):
        self.assertEqual(t.html_text("<p>Hi&nbsp;you &amp; me</p><ul><li>a</li><li>b</li></ul><p>end</p>"), "Hi you & me\n- a\n- b\n\nend")
        self.assertEqual(t.html_text("<table><tr><td>x</td><td>y</td></tr></table>"), "x | y")
        self.assertEqual(t.html_text("<style>p{}</style><script>x()</script>a<br/>b<!-- c -->"), "a\nb")
        self.assertEqual(t.html_text(None), "")
        self.assertEqual(t.html_text("<p>" + "word " * 50 + "</p>", 40).endswith("..."), True)
        self.assertLessEqual(len(t.html_text("<p>" + "word " * 50 + "</p>", 40)), 43)

    def test_assign_status(self):
        self.assertEqual(t.assign_status("new"), "new")
        self.assertEqual(t.assign_status(None), "new")
        self.assertEqual(t.assign_status("draft"), "draft")
        self.assertEqual(t.assign_status("reopened"), "draft")
        self.assertEqual(t.assign_status("submitted", "notgraded"), "submitted")
        self.assertEqual(t.assign_status("submitted", "graded"), "graded")
        self.assertEqual(t.assign_status("new", None, 80.0), "graded")
        self.assertEqual(t.assign_status("new", None, 0.0), "graded")

    def test_parse_num(self):
        self.assertEqual(t.parse_num("85.00000"), 85.0)
        self.assertEqual(t.parse_num("85,5 %"), 85.5)
        self.assertIsNone(t.parse_num("-"))
        self.assertIsNone(t.parse_num("-1.00000"))
        self.assertIsNone(t.parse_num(None))
        self.assertEqual(t.parse_num(100), 100.0)


if __name__ == "__main__":
    unittest.main()
