import sys
import zipfile
import xml.etree.ElementTree as ET


NS = {"w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main"}


def text_from_paragraph(p):
    parts = []
    for node in p.iter():
        if node.tag == f"{{{NS['w']}}}t" and node.text:
            parts.append(node.text)
        elif node.tag == f"{{{NS['w']}}}tab":
            parts.append("\t")
        elif node.tag == f"{{{NS['w']}}}br":
            parts.append("\n")
    return "".join(parts).strip()


def extract_docx(path):
    with zipfile.ZipFile(path) as zf:
        xml = zf.read("word/document.xml")
    root = ET.fromstring(xml)
    body = root.find("w:body", NS)
    lines = []
    for child in body:
        if child.tag == f"{{{NS['w']}}}p":
            text = text_from_paragraph(child)
            if text:
                lines.append(text)
        elif child.tag == f"{{{NS['w']}}}tbl":
            lines.append("[TABLE]")
            for row in child.findall("w:tr", NS):
                cells = []
                for cell in row.findall("w:tc", NS):
                    cell_text = " ".join(
                        filter(None, (text_from_paragraph(p) for p in cell.findall("w:p", NS)))
                    )
                    cells.append(cell_text)
                if any(cells):
                    lines.append(" | ".join(cells))
            lines.append("[/TABLE]")
    return "\n".join(lines)


if __name__ == "__main__":
    print(extract_docx(sys.argv[1]))
