const {mongoose, Schema} = require ("mongoose");

const noteSchema = new Schema  (
    {
        author: {type: Schema.Types.ObjectId, ref: "User", required: true},
        content: {type: String, required: true, maxLength: 1000},
        likes: [{type: Schema.Types.ObjectId, ref: "User"}]
    },
    {timestamps: true}
)

module.exports = mongoose.model ( "Note", noteSchema );