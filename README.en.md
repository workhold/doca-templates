# Official Doca templates

[中文](README.md) · [Download](https://github.com/workhold/doca-templates/releases/latest)

The v2 pack requires the versioned import feature currently under local verification. For released Doca 0.3.38 use [v1.0.0](https://github.com/workhold/doca-templates/releases/tag/v1.0.0). Five editable examples cover weekly reports, meeting notes, event budgets, team retrospectives and kickoff decks.

In Web administration open **Content → Template management → System templates**. Link existing v1 rows to their official UUID once in preview before installing. Choose **Download templates** or verify the release JSON using `sha256sum -c doca-templates.json.sha256` and import it offline. The backend checks the manifest every six hours after installation. Apply updates manually. Both paths add new drafts and replace higher editions in place by UUID, retaining publication state. Older, identical and removed items are skipped. Locally edited and newly linked rows require confirmation. Existing documents stay unchanged.

## Contributing

Create a draft in the system template editor on a test site and export it from preview. Put the single-entry v2 JSON in `templates/<format>/<lowercase-slug>.json`. Use a unique UUID v4 and edition 1. Keep the UUID and increase the edition on every change. Follow the native examples in [templates](templates). Include a unique title, category and summary. Remove personal data, uploaded assets, temporary links and site references. Use content you can distribute under [MIT](LICENSE).

Run `node scripts/build.mjs` with Node 24. Import `artifacts/doca-templates.json` on an isolated site. Check draft visibility, preview, publication, creation, editing and reopening. Change one copy and verify the original stays intact. Update the catalog and include content rights, host version and results in the PR. See the [detailed Chinese guide](CONTRIBUTING.md) for examples, limits and release steps.
