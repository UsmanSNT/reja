// Bu 2005 inchi port orqali ishga tushadi 

console.log("Server ishga tushdimi?")
const express =require("express");
const app = express();
const http = require("http");

// 1
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// 2

// 3
app.set("views", "views");
app.set("view engine", "ejs");

// 4
app.post("/create-item", (req, res) => {
    console.log(req.body);
    res.json({ test: "success"})
});
app.get("/", function (req, res) {
    res.render("harid");
});
// app.get("/", function (req, res) {
//     res.render("project");
// });

// app.get("/gift", function (req, res) {
//   res.end(`<h1>Siz sovgalar bolimidasiz</h1>`);
// });

const server = http.createServer(app);
let PORT = 2005;
server.listen(PORT, function () {
    console.log(`The server is running seccessfully on port: ${PORT}`);
});



// BSSR 