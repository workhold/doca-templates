// Keep each language independent. A contribution may exist in just one library.
import { locales } from './languages.mjs';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const labels = {
  zh: ['简体中文', '模板目录', '模板', '分类', '用途', '富文本', '表格', '画布', '演示文稿'],
  en: ['English', 'Template catalog', 'Template', 'Category', 'Use', 'Documents', 'Spreadsheets', 'Boards', 'Presentations'],
  'zh-Hant': ['繁體中文', '範本目錄', '範本', '分類', '用途', '富文字', '試算表', '畫布', '簡報'],
  ja: ['日本語', 'テンプレート一覧', 'テンプレート', '分類', '用途', '文書', '表計算', 'キャンバス', 'プレゼンテーション'],
  fr: ['Français', 'Catalogue des modèles', 'Modèle', 'Catégorie', 'Utilisation', 'Documents', 'Tableurs', 'Tableaux', 'Présentations'],
  ko: ['한국어', '템플릿 목록', '템플릿', '분류', '용도', '문서', '스프레드시트', '캔버스', '프레젠테이션'],
  es: ['Español', 'Catálogo de plantillas', 'Plantilla', 'Categoría', 'Uso', 'Documentos', 'Hojas de cálculo', 'Lienzos', 'Presentaciones'],
  ru: ['Русский', 'Каталог шаблонов', 'Шаблон', 'Категория', 'Назначение', 'Документы', 'Таблицы', 'Холсты', 'Презентации'],
};
const escape = s => s.replace(/[\r\n]+/g, ' ').replace(/[\\|`*_<>[\]]/g, '\\$&');
const menu = locales.map(l => '[' + labels[l][0] + '](' + l + '.md)').join(' · ');
mkdirSync('catalog', {recursive:true});
for (const locale of locales) {
  const [name, title, item, category, use, doc, sheet, board, deck] = labels[locale];
  const lines = ['# ' + title + ' · ' + name, '', menu, '', '[Doca](../README.md) · [GitHub Releases](https://github.com/workhold/doca-templates/releases)', ''];
  for (const [format, heading] of Object.entries({rich_text:doc, markdown:'Markdown', spreadsheet:sheet, canvas:board, presentation:deck})) {
    const folder = 'templates/' + locale + '/' + format;
    const files = existsSync(folder) ? readdirSync(folder).sort() : [];
    if (!files.length) continue;
    lines.push('## ' + heading + ' · ' + files.length, '', '| ' + [item,category,use].join(' | ') + ' |','| --- | --- | --- |');
    for (const file of files) {
      const path = folder + '/' + file;
      const [row] = JSON.parse(readFileSync(path)).templates;
      lines.push('| [' + escape(row.title) + '](../' + path + ') | ' + escape(row.category) + ' | ' + escape(row.summary) + ' |');
    }
    lines.push('');
  }
  writeFileSync('catalog/' + locale + '.md', lines.join('\n'));
}
