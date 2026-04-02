const express = require("express");
const router = express.Router();
const { addFavorite, getUserFavorites, removeFavorite } = require("../controllers/favoriteController");

router.post("/", addFavorite);
router.get("/:userId", getUserFavorites);
router.delete("/", removeFavorite);

module.exports = router;
