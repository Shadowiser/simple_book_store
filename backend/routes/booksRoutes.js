import express from "express";

const router = express.Router();
import { Book } from "../models/bookModel.js";
//post anew router with models
router.post("/", async (req, res) => {
  try {
    if (!req.body.title || !req.body.author || !req.body.publishYear) {
      return res.status(400).send({
        message:
          "Envoyer tout les champs requis : titre , auteur , date de publication",
      });
    }
    const newBook = {
      title: req.body.title,
      author: req.body.author,
      publishYear: req.body.publishYear,
    };
    const book = await Book.create(newBook);
    return res.status(201).send(book);
  } catch (e) {
    console.log(e.message);
    res.status(500).send({
      message: e.message,
    });
  }
});

// route pour get tout les livres

router.get("/", async (req, res) => {
  try {
    const books = await Book.find({});
    res.status(200).json({
      count: books.length,
      data: books,
    });
  } catch (e) {
    console.log(e.message);
    res.status(500).send({
      message: e.message,
    });
  }
});

// single book view

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);
    res.status(200).json(book);
  } catch (e) {
    console.log(e.message);
    res.status(500).send({
      message: e.message,
    });
  }
});

// update a book
router.put("/:id", async (req, res) => {
  try {
    if (!req.body.title || !req.body.author || !req.body.publishYear) {
      return res.status(400).send({
        message:
          "Envoyer tout les champs requis : titre , auteur , date de publication",
      });
    }
    const { id } = req.params;
    const result = await Book.findByIdAndUpdate(id, req.body);
    if (!result) {
      return res.status(400).send({
        message: "Livre introuvable",
      });
    } else {
      return res.status(200).send({
        message: "Le livre a bien été modifié",
      });
    }
  } catch (e) {
    console.log(e.message);
    res.status(500).send({
      message: e.message,
    });
  }
});

//Route for deleting a book

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await Book.findByIdAndDelete(id);
    if (!result) {
      return res.status(400).send({
        message: "Livre introuvable",
      });
    } else {
      return res.status(200).send({
        message: "Le livre a bien été supprimé",
      });
    }
  } catch (e) {
    console.log(e.message);
    res.status(500).send({
      message: e.message,
    });
  }
});
export default router;
