const User = require("../models/User");

exports.updateProfile = async (req, res) => {
  try {
    const { username, language, level, bio } = req.body;
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "Пользователь не найден" });
    }

    if (username) user.username = username.trim();
    if (language) user.language = language;
    if (level) user.level = level;
    if (bio !== undefined) user.bio = bio.trim();

    await user.save();

    res.json({
      message: "Профиль обновлён",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        language: user.language,
        level: user.level,
        bio: user.bio,
        avatar: user.avatar
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Ошибка сервера", error: error.message });
  }
};

exports.uploadAvatar = async (req, res) => {
  try {
    const { id } = req.params;

    if (!req.file) {
      return res.status(400).json({ message: "Файл не загружен" });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "Пользователь не найден" });
    }

    user.avatar = `/uploads/${req.file.filename}`;
    await user.save();

    res.json({
      message: "Аватар загружен",
      avatar: user.avatar
    });
  } catch (error) {
    res.status(500).json({ message: "Ошибка сервера", error: error.message });
  }
};
