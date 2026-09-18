// lab1-ssr/server.js
const express = require("express");
const app = express();

const posts = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  title: `文章标题 ${i + 1}`,
  body: `这是第 ${i + 1} 篇文章的正文内容……`
}));

app.get("/", (req, res) => {
  const renderTime = new Date().toLocaleString("zh-CN", { hour12: false });
  const html = `<!DOCTYPE html>
<html>
<head>
  <title>SSR 文章列表</title>
</head>
<body>
  <h1>文章列表</h1>
  <p style="color: #888; font-size: 14px;">本页面由服务端于 <strong>${renderTime}</strong> 实时生成</p>
  ${posts.map(p => `<article><h2>${p.title}</h2><p>${p.body}</p></article>`).join("")}
  <hr>
  <button onclick="location.reload()" style="padding: 8px 16px; cursor: pointer;">刷新当前时间</button>
</body>
</html>`;
  res.send(html);
});

app.listen(3000, () => console.log("SSR on http://localhost:3000"));
