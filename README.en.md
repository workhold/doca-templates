# Official Doca templates

[中文](README.md) · [Download](https://github.com/workhold/doca-templates/releases)

Starting with [Doca 0.3.39](https://github.com/workhold/doca/releases/tag/v0.3.39), administrators can install and update v2 libraries by language. Read the [installation and upgrade guide](https://github.com/workhold/doca/blob/v0.3.39/docs/creation-resources.md) before upgrading. For Doca 0.3.38 use [v1.0.0](https://github.com/workhold/doca-templates/releases/tag/v1.0.0). [Choose a language release](README.md#按语言选择-release). The independent libraries are zh, en, zh-Hant, ja, fr, ko, es and ru. GitHub Latest only tracks simplified Chinese. Version 2.2.0 includes **45 editable templates per language**. Upgrading from 2.1.0 adds 40 drafts and keeps all five previous IDs and editions intact.

Browse the [English catalog](catalog/en.md) or switch languages at the top of any catalog. Each entry links to a single native JSON file for offline import. Replace bracketed prompts and sample data before use.

| Format | Count | Examples |
| --- | ---: | --- |
| Documents | 13 | Project plans, product requirements, reports, procedures, résumés, handovers and lesson plans |
| Markdown | 11 | Meeting notes, OKRs, technical reviews, incident reports, release checklists and study plans |
| Spreadsheets | 10 | Inventory, quotes, expenses, budgets, time sheets, sales pipeline and grades |
| Boards | 6 | Kanban, SWOT, priorities, customer journeys, brainstorming and retrospectives |
| Presentations | 5 | Business pitch, kickoff, quarterly review, training and thesis defense |

Enter probabilities as numbers from 0 to 100. The gradebook weights homework, quizzes and the final exam at 20%, 30% and 50%. Extend formulas and total ranges when adding rows.

In Web administration open **Content → Template management → System templates**. Link existing v1 rows to their official UUID once in preview before installing. Choose a language, then **Download templates** or verify the release JSON using `sha256sum -c doca-templates.en.json.sha256` and import it offline with the matching language selected. Repeat for as many languages as needed. Each language has its own releases, UUIDs and update history. The backend checks the manifest every six hours after installation. Apply updates manually. Both paths add new drafts and replace higher editions in place by UUID, retaining publication state. Older, identical and removed items are skipped. Locally edited and newly linked rows require confirmation. Existing documents stay unchanged.

## Contributing

Create a draft in the system template editor on a test site and export it from preview. Put the single-entry v2 JSON in `templates/<locale>/<format>/<lowercase-slug>.json`. Use a unique UUID v4 and edition 1. Keep the UUID and increase the edition on every change. Follow the native examples in [templates](templates). Include a unique title, category and summary. Remove personal data, uploaded assets, temporary links and site references. Use content you can distribute under [MIT](LICENSE).

Run `node scripts/build.mjs` and `node scripts/catalog.mjs` with Node 24. Import `artifacts/en/doca-templates.en.json` for English on an isolated site. Check draft visibility, preview, publication, creation, editing and reopening. Change one copy and verify the original stays intact. Update the catalog and include content rights, host version and results in the PR. See the [detailed Chinese guide](CONTRIBUTING.md) for examples, limits and release steps.
