const Favorite = require("../models/Favorite");

exports.addFavorite = async (req, res) => {
  try {
    const { userId, wordId } = req.body;

    if (!userId || !wordId) {
      return res.status(400).json({ message: "userId и wordId обязательны" });
    }

    const existingFavorite = await Favorite.findOne({ userId, wordId });

    if (existingFavorite) {
      return res.status(400).json({ message: "Слово уже в избранном" });
    }

    const favorite = await Favorite.create({ userId, wordId });

    res.status(201).json({
      message: "Слово добавлено в избранное",
      favorite
    });
  } catch (error) {
    res.status(500).json({ message: "Ошибка сервера", error: error.message });
  }
};

exports.getUserFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ userId: req.params.userId })
      .populate({
        path: "wordId",
        populate: {
          path: "lessonId",
          select: "title language level"
        }
      })
      .sort({ createdAt: -1 });

    res.json(favorites);
  } catch (error) {
    res.status(500).json({ message: "Ошибка сервера", error: error.message });
  }
};

exports.removeFavorite = async (req, res) => {
  try {
    const { userId, wordId } = req.body;

    if (!userId || !wordId) {
      return res.status(400).json({ message: "userId и wordId обязательны" });
    }

    const deleted = await Favorite.findOneAndDelete({ userId, wordId });

    if (!deleted) {
      return res.status(404).json({ message: "Избранное не найдено" });
    }

    res.json({ message: "Слово удалено из избранного" });
  } catch (error) {
    res.status(500).json({ message: "Ошибка сервера", error: error.message });
  }
};
