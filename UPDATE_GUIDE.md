# 主页维护
在 content/profile.json 更新简介、教育、研究方向、项目与著作。成对字段依次为英文和中文。项目的最后一项为公开链接。修改后运行 npm run build，用浏览器打开 dist/index.html 和 dist/zh/index.html 检查排版。

更换首页肖像时，将照片裁成正方形，导出 360 和 720 像素宽的 WebP，替换 public/images 中对应的 jinyi-zhang 文件。发布用的 PDF、图片或视频同样放在 public 下，由构建过程复制到 dist。上传前检查文档属性、图片定位和公开授权。

新增成果前先核对论文 DOI、署名、所属机构和发表日期。演讲需确认主办方、角色、日期与公开活动页。仅有同名或无官方来源的记录保存在本地待核实清单。

绑定域名时在 GitHub 仓库 Settings → Pages 添加域名，按 GitHub 提示配置 DNS 并验证域名所有权。更新 build.mjs 中的 base，检查 HTTPS、站点地图与双语规范链接。

新增动态时复制 content/news 下的 Markdown 文件。前五行依次为日期、分类、英文标题、中文标题、HTTPS 来源链接，再用空行分隔英文和中文正文。重新构建后首页展示最近六条，feed.xml 收录全部动态。
