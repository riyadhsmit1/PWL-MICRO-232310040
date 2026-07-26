const express = require("express");
const router = express.Router();

const bookController =
require("../controllers/bookController");

const authMiddleware =
require("../middleware/authMiddleware");

router.get(
  "/",
  authMiddleware,
  bookController.getAllBooks
);

router.get(
  "/:id",
  authMiddleware,
  bookController.getBookById
);

router.post(
  "/",
  authMiddleware,
  bookController.createBook
);

router.put(
  "/:id",
  authMiddleware,
  bookController.updateBook
);

router.patch(
  "/:id",
  authMiddleware,
  bookController.patchBook
);

router.delete(
  "/:id",
  authMiddleware,
  bookController.deleteBook
);

module.exports = router;