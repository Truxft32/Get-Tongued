const Progress = require("../models/Progress");

exports.saveProgress = async (req, res) => {
  try {
    const { userId, lessonId, score, completed } = req.body;

    if (!userId || !lessonId) {
      return res.status(400).json({ message: "userId и lessonId обязательны" });
    }

    let progress = await Progress.findOne({ userId, lessonId });

    if (progress) {
      progress.score = score;
      progress.completed = completed;
      progress.completedAt = completed ? new Date() : null;
      await progress.save();
    } else {
      progress = await Progress.create({
        userId,
        lessonId,
        score,
        completed,
        completedAt: completed ? new Date() : null
      });
    }

    res.status(201).json(progress);
  } catch (error) {
    res.status(500).json({ message: "Ошибка сервера", error: error.message });
  }
};

exports.getUserProgress = async (req, res) => {
  try {
    const progress = await Progress.find({ userId: req.params.userId })
      .populate("lessonId", "title language level order")
      .sort({ updatedAt: -1 });

    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: "Ошибка сервера", error: error.message });
  }
};
