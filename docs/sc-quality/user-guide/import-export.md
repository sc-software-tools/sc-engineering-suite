---
title: Import and export
description: "Import test cases into {{ quality }} from Excel, Word or CSV with a mapping preview and a dry run, and export the whole installation in the documented scq.export/1 format."
---

# Import and export

Bring existing test cases in from spreadsheets and documents, and take everything out whenever you want.

<figure markdown>
![The Import and export page with file import, migration from another tool and export options. Synthetic demo data.](../../assets/img/sc-quality/import-export.png)
<figcaption>Import and export. Synthetic data.</figcaption>
</figure>

## Importing test cases

1. Open **Import and export** and drop an Excel (.xlsx), Word (.docx) or CSV file.
2. Choose the sheet and header row if needed. {{ quality }} guesses which column is the title, step, action, expected result, issue key or tags; correct any it got wrong.
3. Check the preview of the first rows. Problems are listed with their row number.
4. Run a **dry run** to see exactly what would be created, then **Import**.

- Re-importing the same file creates nothing new; changed rows become a new version of the test.
- Issue keys link the tests to stories you can see.
- Word files are read from their tables.
- Formulas in Excel are never run: the stored values are imported.

Inside Jira, files up to 300 KB can be imported. For larger collections, split the file or use the [command line migration](../migration/index.md#two-ways-in).

To move from Xray, Zephyr or TestRail, see [migration](../migration/index.md).

## Exporting

- **Download full export (JSON)**: every test with every version, links, runs, step results, evidence details, failures, defects, concessions, report revisions and the audit log, in the documented `scq.export/1` format. Needs an administrator of every project.
- **Download tests (CSV)**: the tests, in a CSV that imports straight back in.

Your data is never locked in.
