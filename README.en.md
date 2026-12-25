# Official Doca templates

[中文](README.md) · [Download](https://github.com/workhold/doca-templates/releases/latest)

The first pack for Doca 0.3.38 contains five editable Chinese examples. Use a weekly report, meeting notes, event budget, team retrospective board or project kickoff deck.

Download `doca-templates.json` and its `.sha256` file from the same release. Run `sha256sum -c doca-templates.json.sha256` or on macOS `shasum -a 256 -c doca-templates.json.sha256`. In Web administration open **Content → Template management → System templates → Import pack (.json)**. Select the JSON, preview the drafts and publish each one. Check **Template library → Use template** as a member. Each import adds independent drafts. Updates are manual. Unpublishing an older copy preserves existing documents.

## Contributing

Create a draft in the system template editor on a test site and export it from preview. Put the single-entry v1 JSON in `templates/<format>/<lowercase-slug>.json`. Follow the native examples in [templates](templates). Include a unique title, category and summary. Remove personal data, uploaded assets, temporary links and site references. Use content you can distribute under [MIT](LICENSE).

Run `node scripts/build.mjs` with Node 24. Import `artifacts/doca-templates.json` on an isolated site. Check draft visibility, preview, publication, creation, editing and reopening. Change one copy and verify the original stays intact. Update the catalog and include content rights, host version and results in the PR. See the [detailed Chinese guide](CONTRIBUTING.md) for examples, limits and release steps.
