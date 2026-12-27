# 方塊教室（jhcubing）

用 [Astro](https://astro.build) 做的靜態網站，內容都是 Markdown 檔（`.md`）。
架構：**本機寫內容 → 推到 GitHub → Cloudflare Pages 自動上線**，全部免費。

- [一、在本機查看](#一在本機查看)
- [二、第一次上線（照著做一次就好）](#二第一次上線照著做一次就好)
- [三、日常更新內容](#三日常更新內容)
- [四、常見修改速查](#四常見修改速查)
- [五、Markdown 寫法速查](#五markdown-寫法速查)
- [六、其他更新方式](#六其他更新方式)
- [七、問題排除](#七問題排除)

---

## 一、在本機查看

在這個資料夾開終端機（VS Code：上方選單「終端機 → 新增終端」）：

```powershell
npm install     # 只有第一次、或換電腦時需要
npm run dev     # 啟動預覽
```

瀏覽器打開 <http://localhost:4321>。存檔後頁面會自動重新整理，按 `Ctrl + C` 停止。

---

## 二、第一次上線（照著做一次就好）

整個流程大約 15 分鐘，之後就不用再做。

### 步驟 1：建立 GitHub 帳號與空的 repo

1. 到 <https://github.com> 註冊／登入
2. 右上角 **＋ → New repository**
3. Repository name 填 `jhcubing`，選 **Public**（Private 也可以）
4. **不要**勾選「Add a README」等任何選項 → **Create repository**

### 步驟 2：把網站推上 GitHub

這個資料夾已經是 git repo，也做好了第一次 commit。在終端機執行（把 `你的帳號` 換掉）：

```powershell
git remote add origin https://github.com/你的帳號/jhcubing.git
git push -u origin main
```

第一次 push 會跳出視窗要你登入 GitHub，登入即可。重新整理 GitHub 頁面，應該能看到所有檔案。

### 步驟 3：接上 Cloudflare Pages

1. 到 <https://dash.cloudflare.com> 註冊／登入（免費方案即可）
2. 左側選單 **Workers & Pages** → **Create** → 選 **Pages** 分頁 → **Connect to Git**（或 Import an existing Git repository）
3. 授權 GitHub，選擇 `jhcubing` 這個 repo → **Begin setup**
4. 設定如下：

   | 欄位 | 填寫 |
   | --- | --- |
   | Project name | `jhcubing`（會變成網址 `jhcubing.pages.dev`） |
   | Production branch | `main` |
   | Framework preset | `Astro` |
   | Build command | `npm run build` |
   | Build output directory | `dist` |

5. **Save and Deploy**，等 1～2 分鐘，完成後就能用 `https://jhcubing.pages.dev` 打開網站

> 如果 `jhcubing` 這個名稱被用走了，Cloudflare 會給你別的網址（例如 `jhcubing-xxx.pages.dev`），以實際顯示為準。

### 步驟 4：確認正式網址

`astro.config.mjs` 裡的 `site` 預設是 `https://jhcubing.pages.dev`。如果 Cloudflare 給你的網址不同，改成實際網址後推上去：

```js
site: 'https://jhcubing.pages.dev',
```

```powershell
git add .
git commit -m "設定網址"
git push
```

### （選用）步驟 5：自己的網域

想用 `jhcubing.com` 這種網址：在 Cloudflare 左側 **Domain Registration** 購買（約每年 10 美元，以成本價出售），
再到 Pages 專案的 **Custom domains → Set up a custom domain** 綁定即可，HTTPS 會自動處理。
之後記得把 `astro.config.mjs` 的 `site` 也改成新網址。

---

## 三、日常更新內容

每次更新只有三個動作：

```powershell
npm run dev                # 1. 邊寫邊看（可省略）
git add .                  # 2. 存成一個版本
git commit -m "新增 PLL 公式"
git push                   # 3. 推上去，約 1 分鐘後網站自動更新
```

不想打指令的話，用 VS Code 左側的「原始檔控制」：輸入訊息 → 按 ✓ Commit → 按「同步變更」，效果一樣。

---

## 四、常見修改速查

### 資料夾結構

```
src/
  site.config.ts        ← 網站名稱、首頁介紹、選單分類、工具連結（最常改）
  content/
    learn/              ← 學解法
    algs/               ← 公式表
    practice/           ← 練習
    research/           ← 其他研究
    tools/              ← 其他工具（文字類，例如推薦網站）
  pages/
    about.md            ← 關於本站
    tools/              ← 用程式寫的工具（打亂產生器、計時器）
  styles/global.css     ← 顏色與版面
public/
  images/               ← 圖片、GIF 放這裡
```

### 新增一篇內容（最常用）

在對應的資料夾新增 `.md` 檔，例如 `src/content/algs/zbll.md`：

```markdown
---
title: ZBLL
description: 一句話簡介，會顯示在分類頁
group: 三階
order: 5
updated: 2027-01-05
---

這裡開始寫內容……
```

存檔後，它會**自動出現在上方「公式表」的下拉選單**、分類頁與首頁卡片中，不用改任何其他地方。

| 欄位 | 必填 | 說明 |
| --- | --- | --- |
| `title` | ✔ | 標題，也是選單上顯示的文字 |
| `description` | | 簡介 |
| `order` | | 排序，數字小的在前（不填就排最後） |
| `group` | | 下拉選單中的小標題，同 group 的會排在一起（例如 `三階`、`二階`） |
| `updated` | | 更新日期，有填才會出現在首頁「最近更新」 |
| `draft` | | 填 `true` 為草稿：本機看得到，正式網站看不到 |

- **檔名就是網址**：`algs/zbll.md` → `/algs/zbll/`。請用英文小寫、數字和 `-`
- 刪除一篇：直接刪掉檔案
- 修改：直接改檔案

### 改網站名稱、首頁介紹文字

`src/site.config.ts` 的 `site`。

### 改上方選單（分類名稱、新增或刪除分類）

`src/site.config.ts` 的 `sections`：

- **改名**：只改 `label`（例如 `'其他研究'` → `'研究室'`），網址不變
- **新增一個分類**：加一行 `{ key: 'events', label: '比賽', description: '...' }`，再建立資料夾 `src/content/events/` 放 `.md` 就好
- **刪除分類**：刪掉那一行，並刪除對應資料夾
- **順序**：調整陣列中的順序

### 改「首頁」下拉選單

`src/site.config.ts` 的 `homeMenu`。

### 在下拉選單加一個外部連結或工具頁

在該分類加 `links`，例如：

```ts
{ key: 'tools', label: '其他工具', description: '...',
  links: [
    { label: '打亂產生器', href: '/tools/scramble/' },
    { label: 'csTimer', href: 'https://cstimer.net' },
  ] },
```

### 改顏色

`src/styles/global.css` 最上面：`:root` 是亮色、`[data-theme='dark']` 是暗色。`--accent` 是重點色（連結、底線）。

### 改「關於本站」

`src/pages/about.md`。

### 新增程式工具頁

複製 `src/pages/tools/timer.astro` 改名（例如 `bld.astro`，網址就是 `/tools/bld/`），
再到 `site.config.ts` 的 tools `links` 加一行，選單就會出現。

---

## 五、Markdown 寫法速查

````markdown
## 大標題
### 小標題

**粗體**、`R U R' U'`（公式建議用反引號包起來）

- 項目
1. 編號項目

[連結文字](https://example.com)

![圖片說明](/images/f2l/case1.png)

> 提示框

| 名稱 | 公式 |
| --- | --- |
| T-Perm | `R U R' U' R' F R2 U' R' U' R U R' F'` |
````

### 圖片 / GIF

放進 `public/images/`（可以再開子資料夾），文章裡用 `/images/...` 開頭引用。

### 3D 方塊動畫

直接貼一行，頁面會自動載入動畫元件（[cubing.js](https://js.cubing.net/cubing/)，需要連網）：

```html
<twisty-player alg="R U R' U'" background="none"></twisty-player>
```

| 參數 | 用途 | 範例 |
| --- | --- | --- |
| `alg` | 要示範的公式 | `alg="R U R' U'"` |
| `experimental-setup-alg` | 動畫開始前先轉成某個狀態 | `experimental-setup-alg="F R U"` |
| `experimental-setup-anchor="end"` | 從「解好」倒推，適合 OLL / PLL | |
| `puzzle` | 其他方塊 | `"2x2x2"`、`"4x4x4"`、`"megaminx"`、`"pyraminx"`、`"skewb"`、`"sq1"` |
| `experimental-stickering` | 只顯示部分顏色 | `"OLL"`、`"PLL"`、`"F2L"`、`"Cross"` |
| `visualization` | 顯示方式 | `"2D"`、`"3D"` |

範例（T-Perm，只顯示 PLL 用到的顏色）：

```html
<twisty-player alg="R U R' U' R' F R2 U' R' U' R U R' F'" experimental-setup-anchor="end" experimental-stickering="PLL" background="none"></twisty-player>
```

### YouTube 影片

YouTube 影片下方「分享 → 嵌入」，把整段 `<iframe ...>` 貼進 Markdown 即可。

---

## 六、其他更新方式

1. **GitHub 網頁直接改**（手機也行）：在 GitHub repo 進入 `src/content/...`，點檔案右上角鉛筆編輯，或「Add file → Create new file」新增，按 **Commit changes** 後網站自動更新
2. **Pages CMS 圖形後台**：到 <https://app.pagescms.org> 用 GitHub 登入、選 `jhcubing` repo，就能用表單新增內容、上傳圖片（設定已寫在 `.pages.yml`）。
   有 3D 動畫或複雜表格的頁面，建議還是用 VS Code 或 GitHub 編輯，避免編輯器改動格式

---

## 七、問題排除

| 狀況 | 解法 |
| --- | --- |
| `npm` 找不到 | 安裝 [Node.js](https://nodejs.org) LTS 版後重開終端機 |
| 新增的文章沒出現 | 檢查開頭 `---` 區塊格式、`title` 有沒有填、是不是 `draft: true` |
| 本機正常但網站沒更新 | 到 Cloudflare 的 Pages 專案 → Deployments 看建置紀錄的錯誤訊息 |
| 建置失敗 | 本機先跑 `npm run build`，會顯示是哪個檔案出錯 |
| 想先確認正式版長怎樣 | `npm run build` 然後 `npm run preview` |
