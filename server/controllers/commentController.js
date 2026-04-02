const Comment = require("../models/Comment");

exports.createComment = async (req, res) => {
  try {
    const { userId, lessonId, text } = req.body;

    if (!userId || !lessonId || !text) {
      return res.status(400).json({ message: "Все поля обязательны" });
    }

    const comment = await Comment.create({ userId, lessonId, text });
    const populated = await Comment.findById(comment._id).populate("userId", "username");

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: "Ошибка сервера", error: error.message });
  }
};

exports.getCommentsByLesson = async (req, res) => {
  try {
    const comments = await Comment.find({ lessonId: req.params.lessonId })
      .populate("userId", "username")
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: "Ошибка сервера", error: error.message });
  }
};

exports.updateComment = async (req, res) => {
  try {
    const { text } = req.body;
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: "Комментарий не найден" });
    }

    comment.text = text || comment.text;
    await comment.save();

    const populated = await Comment.findById(comment._id).populate("userId", "username");
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: "Ошибка сервера", error: error.message });
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const deleted = await Comment.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Комментарий не найден" });
    }

    res.json({ message: "Комментарий удалён" });
  } catch (error) {
    res.status(500).json({ message: "Ошибка сервера", error: error.message });
  }
};
