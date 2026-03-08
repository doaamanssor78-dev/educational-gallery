require("dotenv").config();

const express = require("express");
const path = require("path");
const db = require("./database");

const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// serve frontend
app.use(express.static(path.join(__dirname, "public")));

// اختبار السيرفر
app.get("/", (req, res) => {
  res.send("Server is running");
});

// إضافة وسيلة تعليمية
app.post("/add-tool", (req, res) => {

  const { title, description, image } = req.body;

  const sql = "INSERT INTO tools (title, description, image) VALUES (?, ?, ?)";

  db.run(sql, [title, description, image], function(err) {

    if (err) {
      console.log(err);
      return res.send("Error saving tool");
    }

    res.send("Tool added successfully");

  });

});

// جلب كل الوسائل
app.get("/tools", (req, res) => {

  db.all("SELECT * FROM tools", [], (err, rows) => {

    if (err) {
      return res.json([]);
    }

    res.json(rows);

  });

});

// تشغيل السيرفر
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});