const router = require("express").Router();
const protect = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");
const {createCommentSchema} = require("../validators/note.validator");
const {getComments, createComment, likeComment, deleteComment} = require ("../controllers/comment.controller");

router.get("/:noteId", protect, getComments);
router.post("/:noteId", protect, validate(createCommentSchema), createComment);
router.patch("/:id/like", protect, likeComment );
router.delete("/:id", protect, deleteComment );

module.exports = router;