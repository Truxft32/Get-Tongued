const Quiz = require("../models/Quiz");

exports.getQuizByLesson = async (req, res) => {
  try {
    const quizzes = await Quiz.find({ lessonId: req.params.lessonId }).sort({ createdAt: 1 });
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ message: "Ошибка сервера", error: error.message });
  }
};
