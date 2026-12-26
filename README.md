# 霞客行 · 徐霞客的山水五程

一个可以在浏览器里环视的徐霞客行旅主页：**天台山、黄山、华山、漓江、鸡足山**五幅 4096×2048 的 360° 全景，**十五处「山中印记」**原文热点，一份可以滚动的生平尾声。桌面与手机都可用，支持鼠标 / 触摸 / 键盘。

<!-- 发布后把下面这行换成你的真实网址，例如 https://zhangsan.github.io/xuxiake-360/ -->
**在线观看**：`https://你的GitHub用户名.github.io/xuxiake-360/`（按下面「怎么传到 GitHub」开启 Pages 后，把这一行换成你的真实网址即可）

![封面](screenshots/01-cover.jpg)

## 五程

| 程 | 地点 | 年份 | 题眼 | 正景画面 |
|---|---|---|---|---|
| 第一程 · 启明 | 浙江天台山 · 石梁飞瀑 | 1613 | “云散日朗，人意山光，俱有喜态。”《游天台山日记》 | 石梁横跨双崖，飞瀑入潭，崖顶古松与山亭，行旅人 |
| 第二程 · 登临 | 安徽黄山 · 云海与奇峰 | 1616、1618 | “兹游快且愧矣。”《游黄山日记后》 | 天都、莲花诸峰穿出云海，迎客松框景，晨光侧照 |
| 第三程 · 凌险 | 陕西华山 · 片削层悬 | 1623 | “不特三峰秀绝……俱片削层悬。”《游太华山日记》 | 白色花岗岩三峰如莲，苍龙岭石脊与铁索，云海 |
| 第四程 · 泛舟 | 广西漓江 · 碧莲玉笋 | 1637 | “晓月漾波，奇峰环棹。”《粤西游日记一》 | 碧水如镜、喀斯特峰林、小舟白鹭、晓月朝霞 |
| 第五程 · 归处 | 云南鸡足山 · 悉檀寺的灯 | 1638—1640 | “悉檀为鸡山最东丛林……”《滇游日记》 | 重檐大殿与石阶、九重崖层叠山影、远塔、暮灯 |

| 天台山 · 石梁飞瀑 | 黄山 · 云海奇峰 | 华山 · 片削层悬 |
|:-:|:-:|:-:|
| ![天台山](screenshots/02-tiantai.jpg) | ![黄山](screenshots/03-huangshan.jpg) | ![华山](screenshots/04-huashan.jpg) |
| **漓江 · 碧莲玉笋** | **鸡足山 · 悉檀暮灯** | **山中印记 · 原文热点** |
| ![漓江](screenshots/05-lijiang.jpg) | ![鸡足山](screenshots/06-jizushan.jpg) | ![热点](screenshots/07-hotspot-huangshan.jpg) |

## 怎么传到 GitHub 并变成可分享的网址

全程在浏览器里点选，不需要装 Git，也不需要敲命令。仓库里所有文件**单个都不超过 2.2 MB**，网页上传不会卡。

### 1. 建一个空仓库

1. 登录 GitHub，打开 <https://github.com/new>。
2. **Repository name** 填 `xuxiake-360`（它会出现在网址里，不要用中文或空格）。
3. 选 **Public**（免费版 GitHub Pages 只支持公开仓库）。
4. 不要勾 “Add a README file”、`.gitignore`、`license` —— 仓库必须是空的。
5. 点 **Create repository**。

### 2. 上传文件

1. 在新仓库页面点 **Add file → Upload files**（页面上也有 “uploading an existing file” 的链接）。
2. 打开本文件夹 `xuxiake-360/`，按 **Ctrl+A 全选里面的全部内容**，一起拖进上传区：
   - 必需：`index.html`、`favicon.svg`、`assets/`、`screenshots/`、`README.md`
   - 建议一起：`src/`、`tools/`（源码与构建脚本，几 KB；不想公开也可以不传）
   - `.nojekyll` 是空文件，选上了更好（跳过 Jekyll 构建），没选上也不影响。
3. 拖的是**文件夹里面的东西**：上传区里应该直接出现 `index.html`、`README.md` 和 `assets/` 等，而不是先出现一个 `xuxiake-360/` 文件夹 —— 后者会让网址多一层路径。
4. 等列表里全部文件显示完成（`assets/scenes/` 下 5 张 jpg，`screenshots/` 下 20 张 jpg + 1 个 json），在下方 “Commit changes” 填一句说明（如 `上传霞客行主页`），点 **Commit changes**。

### 3. 开启 GitHub Pages

1. 仓库顶部 **Settings → Pages**。
2. **Source** 选 `Deploy from a branch`；**Branch** 选 `main`，目录选 `/ (root)`，点 **Save**。
3. 等 1–3 分钟刷新本页，顶部出现 `Your site is live at https://<你的用户名>.github.io/xuxiake-360/`。
4. 把这个网址发给朋友，手机点开同样可用。首次打开会自动加载第一幕约 2 MB 的全景，之后几幕在后台悄悄预载。

> 可选：在仓库 **Settings → Social preview** 上传 `screenshots/01-cover.jpg`，分享链接时会显示封面缩略图。

### 常见问题

- **打开是 404**：确认仓库首页能看到 `index.html`（在根目录而不是子文件夹），Pages 的目录是 `/ (root)`、分支是 `main`（有的账号叫 `master`），保存后再等 2–5 分钟。
- **打开看到的是一页 README 而不是网页**：同上，根目录必须有 `index.html`；仓库首页主体就是 README，直接访问 `https://<用户名>.github.io/xuxiake-360/` 才是网页。
- **以后要改内容**：再走一遍 **Add file → Upload files** 上传改动的文件（同名覆盖），提交后 Pages 约 1 分钟自动更新。
- **想改仓库名**：Settings → General → Repository name，网址会跟着变（旧网址失效）。
- **打不开/白屏**：换 Chrome、Edge 或新版 Safari；页面需要 WebGL，手机上也可以。

## 画面是怎么做的

五幅全景不是一张图环贴到底，而是按“主体与接缝分开、极区单独补齐”的思路，每景由四类绘景合成：

- **正景**（2:1）：铺在赤道带（经度 ±68°、纬度 ±36.8°）。
- **回望面**（2:1）：转身 180° 后看到的另一侧山水，铺在后方 224° 扇区，并在两侧各向主景下方多伸 16° 垫底。
- **俯视地景**（1:1）：垂直俯视脚下——苔岩深潭、黄山岩台、苍龙岭铁索、漓江竹筏水面、寺前青石阶；铺在纬度 −52° 以下的下半球，接合处用一圈低雾过渡。
- **仰视天穹**（1:1）：垂直仰视天顶——卷云淡金、高山流云、粉金朝霞、银河星子；铺在纬度 +36.8° 以上的上半球，外缘按经度校准到主景上沿的实际色调。

两侧转回处（±68°）没有用“模糊底 + 雾柱”硬盖，改为**渐进虚焦 + 山谷薄霭**：两侧画面各自在接缝前约 10° 内逐渐进入柔焦（两侧虚化深度一致，没有起点线），交接带中心覆一层约 10° 宽、高斯衰减的薄霭，颜色一半取当地画面的平均色、一半取该景的雾色；接缝的位置与宽窄还随纬度轻微起伏，不再是笔直的一条竖带。整个过渡没有硬边，读起来像远山间的一层雾光。

| 天台山接缝 | 黄山接缝 | 华山接缝 |
|:-:|:-:|:-:|
| ![天台山接缝](screenshots/15-seam-tiantai.jpg) | ![黄山接缝](screenshots/16-seam-huangshan.jpg) | ![华山接缝](screenshots/17-seam-huashan.jpg) |
| **漓江接缝** | **鸡足山接缝** | **抬头：黄山天穹** |
| ![漓江接缝](screenshots/18-seam-lijiang.jpg) | ![鸡足山接缝](screenshots/19-seam-jizushan.jpg) | ![仰视](screenshots/12-huangshan-up.jpg) |

成片为 4096×2048 等距柱状投影，与网页透视相机的投影方式一致；俯仰收紧到 **±44°**、视场 **34°–90°**，避免看到不自然的极区。

## 交互

- 拖动 / 单指环视；滚轮 / 双指缩放；点画面中的圆点或右侧列表读原文。
- **自动巡游**：镜头在正景前 ±33° 缓慢往返，不把身后的接缝带到眼前。
- 数字键 `1`–`5` 切景，方向键转视角，`+` / `-` 缩放，`R` 回正，空格开关巡游，`Esc` 关闭浮层。
- 右侧面板可收起为贴边按钮，自动隐藏左下角操作提示。
- **手机端采用紧凑讲解卡**：打开页面时底部只占一张标题卡（约 169 px，约为原先展开面板的三分之二，屏占比约 20%），显示程次、山名、题眼与地点；点卡片底部「展开全文 » 引文 · 讲解 · 3 处印记」再展开读全文（约半屏，可滑动），点卡片右上角「—」收回标题卡，再点一次收成全宽按钮。点画面中的圆点打开的原文卡片仍直接完整显示。窄屏（≤ 380 px）下底部导航同步收紧，五程 + 尾声不会出框。

| 手机 · 封面 | 手机 · 标题卡（默认） | 手机 · 展开全文 | 手机 · 尾声 |
|:-:|:-:|:-:|:-:|
| ![手机封面](screenshots/09-mobile-cover.jpg) | ![手机标题卡](screenshots/10-mobile-tiantai.jpg) | ![手机展开全文](screenshots/20-mobile-tiantai-open.jpg) | ![手机尾声](screenshots/11-mobile-about.jpg) |

## 目录结构

```
index.html              网页版成品（约 90 KB）：CSS/JS 内联，全景图走 assets/scenes/
offline.html            可选：运行 build_page.py --inline 得到的单文件离线版（约 14 MB，不在仓库里）
favicon.svg             标签页图标（朱砂「霞」印）
.nojekyll               告诉 GitHub Pages 跳过 Jekyll，直接发布静态文件
assets/scenes/*.jpg     五张 4096×2048 等距柱状全景（每张约 2 MB）
src/
  index.template.html   页面结构、封面与尾声文字
  styles.css            界面样式与移动端适配
  app.js                五程数据（引文、讲解、热点坐标）、WebGL 相机与交互
tools/
  build_page.py         拼装 index.html（默认网页版；--inline 单文件离线版）
  check_page.mjs        验收走查脚本（可选，需要 Node 与无头 Chrome）
  compose_panos.py      四层绘景合成器（可选，需要 20 张原始分镜，见下）
  render_views.py       把全景按相机角度投影成验收预览图（可选）
screenshots/            验收截图 20 张 + qa-results.json
```

## 本地预览、重建与验收

**本地预览**（推荐，等价于 GitHub Pages 的访问方式）：

```bash
# 在本文件夹执行（Python 3 即可）
python -m http.server 8000
# 浏览器打开 http://localhost:8000/
```

**直接双击 `index.html` 会怎样？** 浏览器（Chrome / Edge）会把本地 `file://` 图片视为跨域资源，WebGL 无法把它当纹理，页面会自动切到**静态全景**并给出提示——文字、切景、热点仍可用，但不是 360° 环视。想看 360° 请用上面的本地服务器或 Pages 网址。若需要「双击就能 360° 环视、可以离线发给别人」的单文件，运行：

```bash
python tools/build_page.py --inline   # 生成 offline.html（约 14 MB，内嵌全部图像）
```

**改了内容之后重新生成 `index.html`**（只用到 Python 标准库）：

```bash
python tools/build_page.py            # 默认：网页版 index.html（约 90 KB）
```

改 `src/index.template.html`（固定文案）、`src/app.js`（五程数据与交互）、`src/styles.css`（样式）后执行上面这一条即可。也可以直接替换 `assets/scenes/` 里的同名同尺寸图片。

**验收走查**（可选）：`tools/check_page.mjs` 通过 Chrome 调试端口对页面做一遍桌面 + 手机检查——封面、进入第一程、五程切换、热点卡片与返回、自动巡游、拖拽、滚轮缩放、数字键、尾声、移动端布局与紧凑面板（标题卡高度、展开全文、收回、标记卡片、返回）、控制台报错——并把结果写到 `screenshots/qa-results.json`：

```bash
# 终端 A：以调试端口启动 Chrome（任意空白页即可）
chrome --headless=new --remote-debugging-port=9333 --user-data-dir=qa-profile about:blank
# 终端 B：起本地服务并运行走查
python -m http.server 8765
node tools/check_page.mjs            # 默认访问 http://127.0.0.1:8765/index.html
```

最近一次走查 18 项全部通过，记录见 `screenshots/qa-results.json`。截图索引：`01` 封面，`02`–`06` 五程正景，`07` 热点，`08` 尾声，`09`–`11`、`20` 手机端（封面、标题卡、尾声、展开全文），`12`–`14` 抬头/低头视角，`15`–`19` 五处接缝。

## 重新生成全景（可选）

`tools/compose_panos.py` 是本次精修使用的合成器（v4 接缝方案），需要 Python 3 + `numpy`、`Pillow`、`scipy`，以及每景四张 2:1 / 1:1 原始分镜（正景、回望、俯视、天穹，共 20 张，PNG 合计约 130 MB）。分镜体积较大未随仓库附带；如需调色或重绘可另行索取。`tools/render_views.py` 则把全景按指定相机角度投影成预览图，用于检查接缝与取景，只依赖 `Pillow`。

## 素材与声明

- 五幅全景为 AI 绘景 + 程序合成，属**艺术化示意，不是实景照片**；建筑、服饰、植被、空间与人物动作只取其意，不作为考古或历史场景复原的依据。
- 引文以通行整理本《徐霞客游记》为准（《游天台山日记》《游黄山日记后》《游太华山日记》《粤西游日记一》《滇游日记》）；年表沿用农历纪年，公历换算从略。
- 石梁飞瀑的现代测量数据参考台州市地方志相关资料。
- 本页为个人展示与课程作品用途。如要转载图片或用于商业场景，请先联系作者。
