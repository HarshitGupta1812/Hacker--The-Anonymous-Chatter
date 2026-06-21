const Comment = require("../models/Comment");
const buildCommentTree = require("../utils/buildCommentTree");

async function getComments (req, res, next) {
    try{
        const flat = await Comment.find({note: req.params.noteId}).sort({createdAt: 1}).populate("author", "username");

        const tree = buildCommentTree(flat);
        res.json(tree);
    } catch (err) {
        next(err);
    }
}

async function createComment(req, res, next) {
    try{
        const {content, parentComment} = req.body;

        if ( parentComment ) {
            const parent = await Comment.findById(parentComment);
            if (!parent ) return res.status(404).json({message: "Parent comment not found"});
        }

        const comment = await Comment.create({
            note: req.params.noteId,
            author: req.userId,
            content,
            parentComment: parentComment || null,
        });

        await comment.populate("author", "username");
        res.status(201).json({...comment.toObject(), replies: []});
    } catch (err) {
        next(err);
    }
}

async function likeComment(req, res, next) {
    try{
        const comment = await Comment.findById(req.params.id);
        if(!comment) return res.status(404).json({messsage: "Comment not found"});

        const alreadyLiked = comment.likes.includes(req.userId);

        if ( alreadyLiked ) {
            comment.likes.pull ( req.userId );
        } else {
            comment.likes.push(req.userId);
        }

        await comment.save();
        res.json({likes: comment.likes.length, liked: !alreadyLiked});
    } catch (err) {
        next(err);
    }
}

async function deleteComment (req, res, next) {
    try{
        const comment = await Comment.findById(req.params.id);
        if (!comment ) return res.status(404).json({message: "Comment not found"});

        if (comment.author.toString() !== req.userId ) {
            return res.status(403).json({message: "not authorized"});
        }

        await Comment.deleteMany({note: comment.note, _id: {$in: await getDescendantIds(comment._id)}});
        await comment.deleteOne();

        res.json({message: "Comment deleted"});
    } catch (err) {
        next(err);
    }
}

async function getDescendantIds ( parentId ) {
    const children = await Comment.find({parentComment: parentId}).select("_id");
    const ids = children.map ( (c) => c._id );
    for ( const id of ids ) {
        ids.push(...(await getDescendantIds(id)));
    }
    return ids;
}

module.exports = {getComments, createComment, likeComment, deleteComment}