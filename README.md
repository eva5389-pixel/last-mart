# 末日超市

PlayCanvas 網頁遊戲。目前備份為上線試玩版 v29，包含 HTML、CSS、JavaScript、3D 模型、貼圖及音效。這是網頁版，不含 Unreal 專案，也不會自動變更現有試玩站。

## 在本機試玩

在此資料夾執行：

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

用瀏覽器開啟 <http://127.0.0.1:8000/>。加上 `?mobile=1&fps=1` 可預覽手機操作和 FPS。需支援 WebGL；語音與連線功能可能另需瀏覽器權限及網路。

- 網頁入口：`dist/index.html`
- 遊戲主程式：`dist/afterMall.js`
- 手機操作：`dist/mall-mobile.js`
- 目前的[線上試玩](https://last-mart-private-playtest.g4w5p5mgf9.chatgpt.site/)
