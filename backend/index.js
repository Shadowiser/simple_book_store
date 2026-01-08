import express from "express";
import { PORT, mongoDBURL } from "./config.js";
import mongoose from "mongoose";
import { Book } from "./models/bookModel.js";
import booksRoutes from "./routes/booksRoutes.js";
import cors from "cors";
//declaration
const app = express();

//les midlewares

app.use(express.json());

//le middleware du cors
// tout les domaines
app.use(cors());

// domaine perso

/*app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
  })
);*/
app.get("/", (req, res) => {
  console.log(req);
  return res.status(234).send("Bienvenue au cours de MERN");
});
app.use("/books", booksRoutes);
//listening app

mongoose
  .connect(mongoDBURL)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`L'app est connecté au db`);
      console.log(
        `Le serveur est ouvert sur le port : http://localhost:${PORT}`
      );
    });
  })
  .catch((e) => {
    console.log(e);
  });
