const Lesson = require("../models/Lesson");
const Word = require("../models/Word");

exports.getLessons = async (req, res) => {
  try {
    const { language, level } = req.query;

    const filter = {};
    if (language && language !== "All") filter.language = language;
    if (level && level !== "All") filter.level = level;

    const lessons = await Lesson.find(filter).sort({ language: 1, order: 1 });
    res.json(lessons);
  } catch (error) {
    res.status(500).json({ message: "Ошибка сервера", error: error.message });
  }
};

exports.getLessonById = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);

    if (!lesson) {
      return res.status(404).json({ message: "Урок не найден" });
    }

    const words = await Word.find({ lessonId: lesson._id }).sort({ createdAt: 1 });

    res.json({ lesson, words });
  } catch (error) {
    res.status(500).json({ message: "Ошибка сервера", error: error.message });
  }
};
