import { Router } from "express";
import {
  getAllBooks,
  getSingleBook,
  createBooks,
  updateBooks,
  deleteBooks,
} from "../controllers/books_controllers.js";

const router = Router();

router.get("/books", getAllBooks);
router.get("/books/:id", getSingleBook);
router.post("/books", createBooks);
router.put("/books/:id", updateBooks);
router.delete("/books/:id", deleteBooks);

export default router;
