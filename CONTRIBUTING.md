# 从一个模板到官方模板包

## 1. 选择场景并制作

先确定填写人、交付物和复用步骤。用 [方括号] 标出需要替换的内容。清除真实姓名、内部链接、租户数据、密钥、评论、文档引用和上传素材。用纯文本、原生形状和公式表达示例。

推荐在支持 v2 导出的独立 Doca 测试站点，进入「模板管理 → 系统模板 → 新建模板」，选定类型，填写标题、分类、简介及正文，保存草稿。从预览里点击「导出模板包」。普通用户也可以先在文档「更多 → 保存为模板」，从「我的模板」提交，经管理员审核发布后由管理员导出。

## 2. 增加源文件

Fork 仓库并创建分支。语言目录与 Doca 一致，使用 `zh`、`en`、`zh-Hant`、`ja`、`fr`、`ko`、`es`、`ru`。只为需要的语言新增文件即可。翻译已有模板时复制到目标语言目录，分配新的 UUID，edition 从 1 开始。分别检查标题、分类、简介、正文、工作表名与列名、画布文字及演示每一页。保留公式与原生结构。相同场景可以使用相同短名，短名不参与更新匹配。

每个文件放一个完整的 v2 单模板包，路径为 `templates/<locale>/<format>/<英文短名>.json`，短名使用小写字母、数字和单个连字符。导出文件可以直接使用。也可以从下面的最小示例开始编写 `templates/zh/markdown/reading-note.json`。

```json
{
  "version": 2,
  "templates": [
    {
      "id": "839aae61-31fc-4d4b-86a3-49dad0a29d40",
      "edition": 1,
      "format": "markdown",
      "title": "阅读笔记",
      "category": "个人成长",
      "summary": "记录核心观点与下一个行动。",
      "content": "# [书名]\n\n## 核心观点\n\n[用自己的话概括]\n\n## 下一步\n\n- [ ] [计划尝试的行动]"
    }
  ]
}
```

| format | content | 修改时要检查 |
| --- | --- | --- |
| rich_text | 原生块数组 | 每块保留有效的 children 和独立 ID |
| markdown | 字符串 | 使用 JSON 换行转义，正文上限 512 KiB |
| spreadsheet | 工作簿对象 | sheetOrder 指向 sheets，公式引用与单元格对应 |
| canvas | version 为 1 的画布 | scene.children 内图形 ID 唯一，文字不遮挡 |
| presentation | schemaVersion 为 2 的演示文稿 | slideOrder、slides、elementOrder 和 elements 互相对应 |

新增模板时用 `node -p "crypto.randomUUID()"` 生成小写 UUID v4，设置 `edition` 为 1。请勿复用示例 ID。改已有模板时保留原 ID 和类型，即使重命名或移动文件也一样。标题、分类、简介或正文有变化就递增该项 edition（上限 2147483647）。本地修改过官方模板后导出使用本地 ID，投稿更新原模板时请从原文件保留官方 ID，按仓库上一版递增。复制为另一模板或换类型需新 ID。CI 会对比基线，拒绝丢失原 ID、改变类型或内容变更未升版。

包的 version、单项 edition、仓库发布标签和正文格式版本各自独立。不要把 Office 文件、HTML 或截图填入 content。请保留导出的原生结构。包和条目只接受示例中的字段。仓库要求标题、分类、简介均非空，长度分别至多 160、60、500 个 UTF-16 单元，同语言同类型标题唯一。每项序列化正文最多 760 KiB，整包 1–50 项、最多 8 MiB。禁止 material: 引用、上传文件 ID、临时地址和脚本。

## 3. 生成和验收

在仓库根目录使用 Node.js 24，无需额外依赖。

```sh
node scripts/build.mjs
node scripts/catalog.mjs
(cd artifacts/ja && sha256sum -c doca-templates.ja.json.sha256)
node scripts/check-editions.mjs "$(git rev-parse origin/main)"
```

macOS 将校验命令换为 `shasum -a 256 -c doca-templates.ja.json.sha256`。脚本按文件路径排序，执行结构和大小检查，将各自的整包、含各项版本与整包 SHA-256 的清单以及校验文件写入被忽略的 artifacts/<locale>/ 目录。CI 重跑这些检查。原生格式的最终校验由 Doca 执行。

- 在空白测试站点按 [README](README.md) 导入生成的整包。确认数量与脚本一致，草稿对普通成员不可见。
- 管理员预览并发布新模板。普通成员按类型找到它，创建两份文档，编辑第一份并重开，确认第二份和原模板不变。
- 检查窄屏、长文本和换行。表格改数值核对计算，画布检查文字边界，演示逐页检查。下架后确认新建入口消失，已有文档可继续编辑。
- 提交源 JSON 和 `node scripts/catalog.mjs` 生成的 `catalog/<locale>.md`。目录从标题、分类和简介生成，请修改源 JSON 后重新生成。清点 README 的模板数量和版本链接。PR 写明适用场景、原创或授权来源、Doca 版本、验收结果及未覆盖项。请勿提交 artifacts 或真实业务数据。

## 4. 维护者发布单个语言库

在干净且已推送的 main 上运行。每个语言独立使用 `<locale>-v2.x.y` 标签。只有 zh 使用 GitHub Latest 及原始文件名，其余如日语使用 `doca-templates.ja.json`。不要修改旧 Release。只更新日语时，先在 artifacts/notes-ja.md 写明适用的 Doca 构建、变更清单和注意事项，然后执行以下命令。

```sh
node scripts/release.mjs ja 2.2.1 artifacts/notes-ja.md
git add releases/ja.json
git commit -m "Update Japanese template release to ja-v2.2.1"
git push origin main
```

脚本创建该语言的 Release，下载并逐字节核对三个附件，成功后才生成 releases/ja.json。Doca 读取 main 下对应语言的发布清单，按固定标签和 SHA-256 下载。请在推送清单后从隔离站点在线更新一次，确认其他语言的模板、版本和发布状态不变。若 Release 已发布但下载校验中断，在同一提交执行 `git fetch --tags` 和 `node scripts/release.mjs ja 2.2.1 --verify`，确认无误再提交清单。
