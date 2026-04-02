const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadMiddleware");
const { updateProfile, uploadAvatar } = require("../controllers/profileController");

router.put("/:id", updateProfile);
router.post("/:id/avatar", upload.single("avatar"), uploadAvatar);

module.exports = router;
