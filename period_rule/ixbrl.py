"""Read numeric facts (with their periods and dimension members) from an Inline XBRL filing (.htm/.html).
Standard library only. Returns rule.Fact objects; dimensional facts carry the member in `concept`, e.g.
'Revenues [srt:StatementGeographicalAxis=pfe:DevelopedRestOfWorldMember]'."""
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from rule import Fact  # noqa: E402

NS = {"ix": "http://www.xbrl.org/2013/inlineXBRL", "xbrli": "http://www.xbrl.org/2003/instance",
      "xbrldi": "http://xbrl.org/2006/xbrldi"}


def _text(el):
    return "".join(el.itertext()).strip()


def load_ixbrl(path):
    root = ET.parse(path).getroot()
    ctx = {}
    for c in root.iter(f"{{{NS['xbrli']}}}context"):
        p = c.find("xbrli:period", NS)
        inst = p.find("xbrli:instant", NS)
        start = None if inst is not None else p.find("xbrli:startDate", NS).text.strip()
        end = (inst if inst is not None else p.find("xbrli:endDate", NS)).text.strip()
        dims = [(m.get("dimension"), (m.text or "").strip()) for m in c.iter(f"{{{NS['xbrldi']}}}explicitMember")]
        ctx[c.get("id")] = (start, end, dims)
    out, seen = [], set()
    for el in root.iter(f"{{{NS['ix']}}}nonFraction"):
        cid = el.get("contextRef")
        if cid not in ctx:
            continue
        start, end, dims = ctx[cid]
        raw = _text(el)
        num = re.sub(r"[^\d.]", "", raw)
        val = 0.0 if not num or el.get("format", "").endswith(("zerodash", "fixed-zero")) else float(num)
        val *= 10 ** int(el.get("scale") or 0)
        if el.get("sign") == "-":
            val = -val
        name = el.get("name").split(":")[-1]
        concept = name + ("" if not dims else " [" + ", ".join(f"{d.split(':')[-1]}={m.split(':')[-1]}" for d, m in dims) + "]")
        key = (concept, start, end)
        if key in seen:
            continue
        seen.add(key)
        out.append(Fact("", concept, concept, start, end, val, el.get("unitRef") or ""))
    out.sort(key=lambda f: (f.concept, f.start or "", f.end))
    for i, f in enumerate(out, 1):
        f.id = f"P{i:04d}"
    return out


if __name__ == "__main__":
    fs = load_ixbrl(Path(__file__).resolve().parents[1] / "data/raw/edgar/pfizer_2023q2/pfe-20230702.html")
    print(len(fs), "unique facts")
    for f in fs:
        if "Geographical" in f.concept and f.concept.startswith("Revenue"):
            print(f.line(), "|", f.kind)
