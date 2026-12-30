# 京の雛 — 京都女兒節與雛人形傳統文化

## 一、線上預覽連結
- **GitHub Pages**：https://xc212118.github.io/kyoto-hinamatsur1/

## 二、專題主題與設計理念
本專題以日本京都的傳統節慶「女兒節（雛祭り）」與「京雛」文化為主題，打造一個具視覺美感與文化深度的單頁式（SPA）互動網頁。色彩計畫取自和風元素：以「京臙脂紅」為主色，「桃花粉」、「金屏風色」與「和紙米白」為輔色，並搭配襯線字體營造典雅的平安朝氛圍。

## 三、使用技術亮點
- **HTML5 語意化結構**：完整採用 `<header>`、`<nav>`、`<main>`、`<section>`、`<article>`、`<aside>`、`<footer>` 標籤，整合背景影片 `<video>`（`bg-sakura.mp4`）、網站分頁圖示（Favicon）與多種表單輸入欄位。
- **CSS3 視覺與 RWD**：運用 CSS 變數管理全站設計系統，結合 Flexbox 與 CSS Grid（包含不對稱 Bento 網格排版）完美適應桌面、平板與手機三種螢幕尺寸，並加入毛玻璃特效（`backdrop-filter: blur()`）、按鈕光澤微互動與自製 SVG 載入動畫。
- **JavaScript 原生互動**：將文化圖鑑與景點資料獨立於 `data.js`，透過 DOM 操作動態渲染圖卡，實作分類篩選、互動式詳情彈窗（Modal）、表單驗證、`IntersectionObserver` 滾動漸入特效、「回到頂部」浮動按鈕，以及純前端「京の雛文化小幫手」客服機器人（支援關鍵字比對與快捷提問）。

## 四、檔案結構說明
```text
kyoto-hinamatsuri/
├── index.html          # 主頁面
├── README.md           # 專題說明文件
├── css/
│   ├── reset.css       # 樣式重置
│   └── style.css       # 主要樣式與 RWD 設定
├── js/
│   ├── data.js         # 雛人形、點心與京都名所資料
│   └── main.js         # 互動邏輯、DOM 操作與客服機器人
└── assets/
    ├── images/         # 圖鑑、景點與 Favicon 圖片資源
    └── videos/         # 背景影片 (bg-sakura.mp4)
五、開發困難與解決方式
開發初期在「京雛圖鑑」動態篩選與 Modal 彈窗事件綁定上，曾遇到切換分類後點擊新生成的卡片無法觸發彈窗的問題；後來透過將事件監聽封裝為 bindCardModalEvents() 函式，並於每次重新渲染後呼叫執行，順利解決動態 DOM 綁定問題。此外，在部署至 GitHub Pages 時，亦透過確認資料夾層級與 main 分支設定，確保 CSS 樣式與 JS 腳本能正確載入。

六、素材來源
背景影片：assets/videos/bg-sakura.mp4
網站圖示：assets/images/app圖示.jpg
圖鑑圖片：自備主題圖片（源自平安貴族的祈福儀式
、男雛與女雛（御內裏樣）
三人官女、五人囃子、三色菱餅、引千切、雪洞與橘櫻、下鴨神社「流雛祭」
、京町家「京雛」展示巡禮、市比賣神社「ひいなまつり」）
