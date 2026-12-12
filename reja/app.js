console.log("server Ishga tushdi");

const express = require("express");
const app = express();
const path = require("path");
const fs = require("fs");

// MongoDB connect
const db = require("./server").db();
const mongodb = require("mongodb");
const { Hmac } = require("crypto");

// 0: user.json ni o'qiymiz (server ishga tushganda bir marta)
let user;
fs.readFile(
  path.join(__dirname, "database", "user.json"),
  "utf8",
  (err, data) => {
    if (err) {
      console.log("ERROR:", err);
    } else {
      user = JSON.parse(data);
    }
  },
);

// 1: Kirish code
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2: Session code (hozircha yo'q)

// 3: Views code
app.set("views", "views");
app.set("view engine", "ejs");

// 4: Routing code
app.post("/create-item", (req, res) => {
  console.log("user entered /creat-item");
  const new_reja = req.body.reja;
  db.collection("plans").insertOne({ reja: new_reja }, (err, data) => {
    if (err) {
      console.log(err);
      res.end("something went wrong");
    } else {
      const item = { reja: new_reja, _id: data.insertedId };
      console.log([item]);
      res.json(item);
    }
  });
});

app.get("/author", (req, res) => {
  res.render("author", { user });
});

app.post("/delete-item", (req, res) => {
  const id = req.body.id;
  db.collection("plans").deleteOne(
    { _id: new mongodb.ObjectId(id) },
    function (err, data) {
      res.json({ state: "success" });
    },
  );
});

app.post("/edit-item", (req, res) => {
  const data = req.body;
  console.log(data);
  db.collection("plans").findOneAndUpdate(
    { _id: new mongodb.ObjectId(data.id) },
    { $set: { reja: data.new_input } },
    function (err, dara) {
      res.json({ state: "success " });
    },
  );
});

app.post("/delete-all", (req, res) => {
  if (req.body.delete_all) {
    db.collection("plans").deleteMany({}, function () {
      res.json({ state: "Hamma rejalar o'chirildi" });
    });
  }
});

app.get("/", function (req, res) {
  console.log("STEP2: BACKENDga FRONTENDdan kirish!");

  console.log("STEP3: BACKENDdan DATABASE sorov jonatish!");
  db.collection("plans")
    .find()
    .toArray((err, data) => {
      if (err) {
        console.log(err);
        res.end("something went wrong");
      } else {
        console.log("STEP4: DATABASEdan BACKENDga qaytish!");

        console.log("STEP5: BACKENDda HTML qurib FRONTENDga jonatish!");
        res.render("reja", { items: data });
      }
    });
});

module.exports = app;
