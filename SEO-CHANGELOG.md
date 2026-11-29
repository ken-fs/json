# json.how SEO 改动台账

每次改标题 / 结构 / 加页记一行：为什么、预期、复查日、复查时看什么。到期补结果。

## 2026-11-29 · AdSense 过审修复（撤 Adsterra + 补占位页 + 5 个工具页充实）

| 页 | 改了什么 | 为什么 | 预期 | 复查 12-13 看 |
|---|---|---|---|---|
| /wiki/* + /privacy/ | 移除 `AdSlot` 组件与 `wiki/layout.tsx` 注入的 Adsterra 广告位；`/privacy/` 删掉 Adsterra 段、改 `three third-party scripts` / `removes all three`、生效日更新为 `November 29, 2026` | 清除第三方重叠广告脚本与过时隐私披露，满足 AdSense 审核要求 | 隐私页与线上脚本一致，AdSense 审核不因多广告网受阻 | AdSense 过审状态；wiki 跳出率/停留 |
| /wiki/es/json-api-best-practices/ | 删掉「Contenido en Desarrollo」占位块，重写为完整西班牙语 RESTful JSON API 实践指南（<main> 1,326 词），`modifiedTime` 与 sitemap `lastmod` 同步更新为 `2026-11-29` | 消除建设中占位页（AdSense 低价值内容红线） | 西语 API 指南具备完整索引与阅读价值 | GSC 西语 wiki 收录与曝光 |
| /wiki/pt/json-validation/ | 删掉「Conteúdo em Desenvolvimento」占位块，重写为完整葡萄牙语 JSON 验证与 Schema 指南（<main> 963 词），`modifiedTime` 与 sitemap `lastmod` 同步更新为 `2026-11-29` | 消除建设中占位页（AdSense 低价值内容红线） | 葡语验证指南具备完整索引与阅读价值 | GSC 葡语 wiki 收录与曝光 |
| /json-diff/, /json-viewer/, /jsonpath/, /json-minifier/, /json-validator/ | 扩充 `src/lib/intros.ts` 实用流程、要点、常见坑与 6 条 FAQ（`<main>` 分别达到 617 / 579 / 584 / 596 / 648 词），未改标题 / H1 / URL / canonical；同步更新 sitemap 5 页 `lastmod` | 解决 5 个工具页正文偏薄（原 279–305 词） | 工具页名次不掉，长尾词曝光提升，AdSense 内容充实度达标 | GSC 5 页 28 天曝光 / 点击 / 平均名次对比改前 |

## 2026-11-20 · AdSense 预检（seo.web.cafe：可以提交，0 Fail）

| 页 | 改了什么 | 为什么 | 预期 | 复查 12-04 看 |
|---|---|---|---|---|
| /privacy/ | （2c6ec5a，另一会话）补 Google 第三方广告 Cookie 原句 + Ads Settings / aboutads 退出 + EEA 同意说明 | AdSense 要求 | 预检 ADS-PRIV-02 Pass（11-20 已 Pass） | — |
| / 首页 | 正文 ~380 → ~940 词：JSON 值类型、粘贴 / 打开文件后怎么解析和报错、压缩 / 转义 / 转 XML / 复制下载、典型用法、站内其他工具和 wiki 指引；FAQ 加 3 条（文件多大、格式化会不会改数据含大整数精度、JSON 和 JS 对象区别）。标题 / H1 / URL 没动 | 预检 Medium「首页偏薄」，AdSense 曾判低价值内容 | 首页名次不掉；json formatter 相关词曝光不降 | GSC 首页 28 天曝光 / 平均名次对比改前 |
