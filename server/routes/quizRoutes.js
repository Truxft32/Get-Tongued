const express = require("express");
const router = express.Router();
const { getQuizByLesson } = require("../controllers/quizController");

router.get("/:lessonId", getQuizByLesson);

module.exports = router;
