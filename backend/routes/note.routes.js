const router = require("express").Router();
const protect = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");
const {createNoteSchema} = require("../validators/note.validator");
const {getAllNotes, createNote, likeNote, deleteNote} = require("../controllers/note.controller");

router.get ("/", protect, getAllNotes );
router.post("/", protect, validate(createNoteSchema), createNote);
router.patch("/:id/like", protect, likeNote );
router.delete("/:id", protect, deleteNote);

module.exports = router;