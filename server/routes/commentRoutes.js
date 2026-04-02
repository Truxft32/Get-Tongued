const express = require("express");
const router = express.Router();
const {
  createComment,
  getCommentsByLesson,
  updateComment,
  deleteComment
} = require("../controllers/commentController");

router.post("/", createComment);
router.get("/:lessonId", getCommentsByLesson);
router.put("/:id", updateComment);
router.delete("/:id", deleteComment);

module.exports = router;
