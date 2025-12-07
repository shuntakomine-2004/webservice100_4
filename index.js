const express = require("express");
const app = express();

const items = [
  { id: 1, name: "Apple", price: 120 },
  { id: 2, name: "Banana", price: 80 },
  { id: 3, name: "Orange", price: 100 }
];

// パスパラメータ :id を受け取る
app.get("/api/items/:id", (req, res) => {
  const id = Number(req.params.id); // 文字列 → 数値に変換
  const item = items.find((i) => i.id === id);

  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }

  res.json(item); // JSON で返却
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
