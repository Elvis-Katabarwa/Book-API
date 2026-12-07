import express from "express";
import "dotenv/config";
import router from "./routes/books_routes.js";

const app = express();
const PORT = process.env.PORT || 3500;

app.use(express.json());
app.use(router);

app.get("/", (req, res) => {
  res.send("Welcome to my app!!!");
});

app.listen(PORT, () => {
  console.log(`Server is up and running on port: ${PORT}`);
});
