const router = require("express").Router();
const protect = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");
const {updateProfileSchema} = require("../validators/note.validator");
const {getProfile, updateProfile} = require("../controllers/profile.controller");

router.get("/:username", getProfile);
router.patch("/me", protect, validate(updateProfileSchema), updateProfile);

module.exports = router;