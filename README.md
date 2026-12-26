# Doca 官方模板

[全部语言版本](https://github.com/workhold/doca-templates/releases) · [开发与投稿](CONTRIBUTING.md) · [Doca](https://github.com/workhold/doca) · [English](README.en.md)

**从 [Doca 0.3.39](https://github.com/workhold/doca/releases/tag/v0.3.39) 起，管理员可在系统模板中按语言安装和更新 v2 模板库。** 升级前请阅读[模板接入说明](https://github.com/workhold/doca/blob/v0.3.39/docs/creation-resources.zh-CN.md)。Doca 0.3.38 请下载 [v1.0.0](https://github.com/workhold/doca-templates/releases/tag/v1.0.0)，参见[旧版安装说明](https://github.com/workhold/doca-templates/blob/v1.0.0/README.md)。模板是可编辑的原生内容。项目名称、金额与行动项均为示例，使用时请替换。

## 按语言选择 Release

各语言库独立发布、安装和更新。一个站点可以同时安装多种语言。下载请认准语言标签，GitHub 的 Latest 只指向简体中文。下表列出各库的 2.2.0 版本。各库最新发布标签见 [releases](releases) 中对应文件的 tag。

| 语言 | 模板目录 | 独立 Release | 离线包 |
| --- | --- | --- | --- |
| 简体中文 | [zh · 目录](catalog/zh.md) | [zh-v2.2.0](https://github.com/workhold/doca-templates/releases/tag/zh-v2.2.0) | `doca-templates.json` |
| English | [en · 目录](catalog/en.md) | [en-v2.2.0](https://github.com/workhold/doca-templates/releases/tag/en-v2.2.0) | `doca-templates.en.json` |
| 繁體中文 | [zh-Hant · 目录](catalog/zh-Hant.md) | [zh-Hant-v2.2.0](https://github.com/workhold/doca-templates/releases/tag/zh-Hant-v2.2.0) | `doca-templates.zh-Hant.json` |
| 日本語 | [ja · 目录](catalog/ja.md) | [ja-v2.2.0](https://github.com/workhold/doca-templates/releases/tag/ja-v2.2.0) | `doca-templates.ja.json` |
| Français | [fr · 目录](catalog/fr.md) | [fr-v2.2.0](https://github.com/workhold/doca-templates/releases/tag/fr-v2.2.0) | `doca-templates.fr.json` |
| 한국어 | [ko · 目录](catalog/ko.md) | [ko-v2.2.0](https://github.com/workhold/doca-templates/releases/tag/ko-v2.2.0) | `doca-templates.ko.json` |
| Español | [es · 目录](catalog/es.md) | [es-v2.2.0](https://github.com/workhold/doca-templates/releases/tag/es-v2.2.0) | `doca-templates.es.json` |
| Русский | [ru · 目录](catalog/ru.md) | [ru-v2.2.0](https://github.com/workhold/doca-templates/releases/tag/ru-v2.2.0) | `doca-templates.ru.json` |

## 按场景选模板

每种语言都有 **45 个可编辑模板**，共 360 个独立 UUID。查看[简中完整目录](catalog/zh.md)或[全部源文件](templates)。从 2.1.0 更新时，原有 5 项的 ID、版本和正文不变，新增的 40 项先存为草稿。若只需要其中一项，打开目录里的模板链接，下载原始 JSON 后离线导入即可。

| 类型 | 数量 | 常用模板 |
| --- | ---: | --- |
| 富文本 | 13 | [项目计划书](templates/zh/rich_text/project-plan.json)、产品需求、日报、周报、月报、年终述职、简历、岗位说明书、工作交接、一对一沟通、内部通知、教案、SOP |
| Markdown | 11 | [季度 OKR](templates/zh/markdown/quarterly-okr.json)、会议纪要、面试评估、技术方案、API 文档、缺陷报告、故障复盘、发布清单、读书笔记、学习计划、旅行行程 |
| 表格 | 10 | [采购比价](templates/zh/spreadsheet/supplier-comparison.json)、进销存、产品报价、活动预算、差旅报销、家庭收支、工时、销售商机、任务进度、学生成绩 |
| 画布 | 6 | [项目看板](templates/zh/canvas/kanban.json)、SWOT、时间管理四象限、用户旅程、头脑风暴、团队复盘 |
| 演示文稿 | 5 | [商业计划路演](templates/zh/presentation/business-pitch.json)、项目启动会、季度经营汇报、培训课件、毕业论文答辩 |

使用前替换方括号里的提示和示例数据。表格中的公式会随输入更新，增加行时请同步扩展公式和汇总范围。销售商机按 0–100 输入概率，成绩册默认按作业 20%、小测 30%、期末 50% 计算。

## 安装和更新

在 Web 管理后台打开「内容与治理 → 模板管理 → 系统模板」。默认选中界面语言，管理员可以切换语言，逐个下载多个库。切换语言不会移除已安装的库。如果已有 v1 模板，请先在对应的旧模板预览中点击「关联官方模板 ID」，选同类型模板或填写源文件的 `templates[0].id`，核对后确认。每个 ID 和本地模板都只能关联一次，不会按名称猜测。直接导入未关联的模板会新增草稿。

- **在线**。点击「下载官方模板」，由 Doca 后端按所选语言的发布清单下载对应 Release 并校验。安装后每 6 小时分别检查已安装语言的清单，也可立即「检查更新」。发现新版后点击「下载更新」。检查不会改动模板。
- **离线**。在管理端选中目标语言，下载对应 Release 的 JSON 和同名 .sha256 文件。以简体中文为例，执行 `sha256sum -c doca-templates.json.sha256`，macOS 使用 `shasum -a 256 -c doca-templates.json.sha256`。其他语言请替换为上表中的文件名。校验通过后点击「导入模板包 (.json)」选择 JSON。单个模板也可直接用对应源 JSON。清单、校验文件和源码压缩包不能导入。
- **更新规则**。两条路径按 UUID 识别。新模板先预览再发布。同 ID 更高 `edition` 原位更新，已发布的会立即生效，草稿和已下架的状态不变。同版、旧版和已移除项跳过。首次覆盖已关联的旧模板或有本地修改的模板需确认，取消则整包不写入。先导出备份。个人模板和已有文档不受影响。

发布后用普通成员账号进入「模板库 → 使用此模板」核对结果。导入失败时检查包版本、体积、内容格式与外部素材。

## 参与开发

在独立测试站点制作并导出单个模板，将 JSON 放入对应类型目录。使用 Node.js 24 执行 `node scripts/build.mjs` 和 `node scripts/catalog.mjs`，无需安装依赖。提交前请按[贡献指南](CONTRIBUTING.md)验证真实导入、预览、发布、编辑和重开流程。

本仓库按 [MIT](LICENSE) 授权。请仅提交有权公开并按该许可分发的内容。
