const {mongoose, Schema} = require("mongoose");

const commentSchema = new Schema(
    {
        note: {type: Schema.Types.ObjectId, ref: "Note", required: true},
        author: {type: Schema.Types.ObjectId, ref: "User", required: true},
        content: {type: String, required: true, maxLength: 500},

        parentComment: {
            type: Schema.Types.ObjectId,
            ref: "Comment",
            default: null
        },

        likes: [{type: Schema.Types.ObjectId, ref: "User"}],
    },
    {timestamps: true}
)

commentSchema.index ( {note: 1, parentComment: 1} );

module.exports = mongoose.model ( "Comment", commentSchema );