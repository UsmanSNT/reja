require("dotenv").config();
const http = require("http");
const mongodb = require("mongodb");

const connectionString = "mongodb+srv://abdujalilov1499_db_user:JavaScript1!@joseph.noh66tz.mongodb.net/Reja";

let db;

mongodb.MongoClient.connect(
  connectionString,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
  (err, client) => {
    if (err) {
      console.log("ERROR on connection MongoDB:", err.message);
    } else {
      console.log("MongoDB ishga ulandi");
      module.exports = client;

      const app = require("./app");
      const server = http.createServer(app);
      let PORT = 3001;
      server.listen(PORT, function () {
        console.log(
          `The server is running successfully on port: ${PORT}, http://localhost:${PORT}`
        );
      });
    }
  }
);

// 5: Serverni ishga tushirish
