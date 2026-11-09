"""Demonstrate a JATS metadata check on fictional, self-contained XML."""

import json
from collections import defaultdict
from xml.etree import ElementTree


def check_metadata(samples):
    results = []
    by_doi = defaultdict(list)
    for filename, source in samples.items():
        row = {"file": filename, "title": "", "doi": "", "issues": []}
        results.append(row)
        try:
            article = ElementTree.fromstring(source)
        except ElementTree.ParseError:
            row["issues"].append("malformed_xml")
            continue

        metadata = article.find("./front/article-meta")
        if article.tag != "article" or metadata is None:
            row["issues"].append("article_metadata_missing")
            continue

        title = metadata.find("./title-group/article-title")
        if title is not None:
            row["title"] = " ".join("".join(title.itertext()).split())
        if not row["title"]:
            row["issues"].append("missing_title")

        identifiers = {
            identifier.text.strip()
            for identifier in metadata.findall("./article-id[@pub-id-type='doi']")
            if identifier.text and identifier.text.strip()
        }
        if not identifiers:
            row["issues"].append("missing_doi")
        elif len({identifier.casefold() for identifier in identifiers}) > 1:
            row["issues"].append("conflicting_doi_fields")
        else:
            row["doi"] = sorted(identifiers)[0]
            by_doi[row["doi"].casefold()].append(row)

    for matching_rows in by_doi.values():
        if len(matching_rows) > 1:
            for row in matching_rows:
                row["issues"].append("repeated_doi_in_batch")

    return results


def fixture(title, doi):
    identifiers = f'<article-id pub-id-type="doi">{doi}</article-id>' if doi else ""
    return (
        f"<article><front><article-meta>{identifiers}"
        f"<title-group><article-title>{title}</article-title></title-group>"
        "</article-meta></front></article>"
    )


if __name__ == "__main__":
    samples = {
        "good.xml": fixture("An <italic>illustrated</italic> title", "10.0000/fictional.1"),
        "missing.xml": fixture("", ""),
        "repeat-1.xml": fixture("Fictional study A", "10.0000/fictional.2"),
        "repeat-2.xml": fixture("Fictional study B", "10.0000/FICTIONAL.2"),
        "broken.xml": "<article><front>",
    }
    results = check_metadata(samples)
    assert results[0] == {
        "file": "good.xml", "title": "An illustrated title",
        "doi": "10.0000/fictional.1", "issues": [],
    }
    assert results[1]["issues"] == ["missing_title", "missing_doi"]
    assert results[2]["issues"] == results[3]["issues"] == ["repeated_doi_in_batch"]
    assert results[4]["issues"] == ["malformed_xml"]
    print(json.dumps({"inputs": "fictional XML", "files_checked": len(results), "rows": results}, indent=2))
