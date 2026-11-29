const express = require("express");
const app = express();

app.get("/get", (req, res) => {
  res.json({
    name: "this is get response",
  });
});

// POST 
app.post("/post", (req, res) => {
  res.json({
    name: "this is post response",
  });
});

// PUT 
app.put("/put", (req, res) => {
  res.json({
    name: "this is put response",
  });
})

app.delete("/delete", (req, res) => {
  res.json({
    name: "this is delete response",
  });
});

app.listen(3000, () => {
  console.log("This server listening port 3000");
});