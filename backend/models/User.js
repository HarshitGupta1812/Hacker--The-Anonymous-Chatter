const {mongoose, Schema} = require ("mongoose");

const userSchema = new Schema (
    {
        username: {type: String, required: true, unique: true, trim: true},
        email: {type: String, required: true, unique: true, lowercase: true},
        password: {type: String, required: true},
        description: {type: String, default: "", maxLength: 300}
    },
    {timestamps: true}
)

module.exports = mongoose.model ( "User", userSchema );