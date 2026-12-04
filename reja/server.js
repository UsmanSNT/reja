const express = require("express");
const http = require("http");
const path = require("path");
const fs = require("fs");

// 0: user.json ni o'qiymiz (server ishga tushganda bir marta)
let user;
fs.readFile(path.join(__dirname, "database", "user.json"), "utf8", (err, data) => {
  if (err) {
    console.log("ERROR:", err);
  } else {
    user = JSON.parse(data);
  }
});

const app = express();

// 1: Kirish code
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2: Session code (hozircha yo'q)

// 3: Views code
app.engine("ejs", require("ejs").__express); // hosting (Vercel) ejs paketini ko'rishi uchun
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Sahifadagi qo'shimcha ma'lumotlar (user.json da yo'q)
const data = {
  socials: ["facebook", "instagram", "twitter", "linkedin", "youtube", "dribbble"],
  languagesLevel: [100, 80, 60],
  skillsLevel: [90, 85, 80, 75, 85],
  services: [
    { icon: "web", title: "Web Development", text: "Blog, E-Commerce" },
    { icon: "uiux", title: "UI/UX Design", text: "Mobile App, Website Design" },
    { icon: "sound", title: "Sound Design", text: "Voice Over, Beat Making" },
    { icon: "game", title: "Game Design", text: "Character Design, Props & Objects" },
    { icon: "photo", title: "Photography", text: "Portrait, Product Photography" },
  ],
  menu: ["home", "resume", "education", "portfolio", "blog", "contact"],
};

// 4: Routing code
app.post("/create-item", (req, res) => {
  // TODO code with db here
  res.redirect("/");
});

app.get("/author", (req, res) => {
  const page = {
    ...data,
    user,
    info: [
      { label: "Age:", value: String(user.age) },
      { label: "Residence:", value: user.residence },
      { label: "Freelance:", value: "Available", green: true },
      { label: "Address:", value: user.adress },
    ],
    languages: user.languages.map((name, i) => ({ name, percent: data.languagesLevel[i] ?? 50 })),
    skills: user.skills.map((name, i) => ({ name, percent: data.skillsLevel[i] ?? 50 })),
    extraSkills: user.extra_skills,
  };
  res.render("author", page);
});

app.get("/", function (req, res) {
  res.render("harid");
});

// 5: Serverni ishga tushirish
const server = http.createServer(app);
const PORT = process.env.PORT || 3000;
if (require.main === module) {
  server.listen(PORT, function () {
    console.log(`The server is running successfully on port: ${PORT}`);
  });
}

module.exports = app;
