# Doca 官方模板

[下载模板包](https://github.com/workhold/doca-templates/releases/latest) · [开发与投稿](CONTRIBUTING.md) · [Doca](https://github.com/workhold/doca) · [English](README.en.md)

适用于 Doca **0.3.38** 的本地模板库。模板是可编辑的原生内容。项目名称、金额与行动项均为示例，使用时请替换。

| 模板 | 类型 | 可以怎样用 |
| --- | --- | --- |
| [项目周报](templates/rich_text/weekly-report.json) | 富文本 | 从一句话结论写到交付证据、风险和下周计划 |
| [决策会议纪要](templates/markdown/meeting-notes.json) | Markdown | 对比两个方案，记录选择依据和行动清单 |
| [活动预算跟踪表](templates/spreadsheet/event-budget.json) | 表格 | 修改预算与实际金额，公式会计算结余和合计 |
| [团队复盘画布](templates/canvas/team-retro.json) | 画布 | 在保持、停止、尝试三栏中填写观察、影响和行动 |
| [项目启动会](templates/presentation/project-kickoff.json) | 演示 | 用四页讲清会议目标、范围、里程碑和待决事项 |

## 管理员安装

1. 从 [Releases](https://github.com/workhold/doca-templates/releases) 选取匹配的版本，下载同一版本的 `doca-templates.json` 和 `doca-templates.json.sha256`。在下载目录运行 `sha256sum -c doca-templates.json.sha256`。macOS 使用 `shasum -a 256 -c doca-templates.json.sha256`。校验失败请重新下载。
2. 在 Doca Web 管理后台的「内容与治理 → 模板管理 → 系统模板」点击「导入模板包 (.json)」，选择 JSON 文件。只需某一项时，也可从对应版本的源码目录下载上表中该项的原始 JSON。
3. 导入生成独立草稿。预览、修改并逐项发布。使用普通成员账号进入右上角「模板库」，选择模板并点击「使用此模板」，检查新建文档。
4. 站点不会自动联网或同步。重复导入会产生新草稿。更新前可从旧模板预览导出备份，核对新版后发布，再下架旧版。下架不影响已创建的文档。编辑已发布模板会使它回到草稿状态。

导入失败时检查文件版本、体积、内容格式和外部素材。任意一项未通过校验，整包都不会写入。源码压缩包和校验文件不能作为模板导入。

## 参与开发

在独立测试站点制作并导出单个模板，将 JSON 放入对应类型目录。使用 Node.js 24 执行 `node scripts/build.mjs`，无需安装依赖。提交前请按[贡献指南](CONTRIBUTING.md)验证真实导入、预览、发布、编辑和重开流程。

本仓库按 [MIT](LICENSE) 授权。请仅提交有权公开并按该许可分发的内容。
