const Note = require("../models/Note");

async function getAllNotes(req, res, next) {
    try{
        const notes = await Note.find().sort({createdAt:-1}).populate("author", "username");
        res.json(notes);
    } catch (err) {
        next(err);
    }
}

async function createNote (req, res, next) {
    try{
        const note = await Note.create({author: req.userId, content: req.body.content});
        await note.populate("author", "username");
        res.status(201).json(note);
    } catch(err) {
        next (err);
    }
}

async function likeNote (req, res, next) {
    try{
        const note = await Note.findById(req.params.id);
        if ( !note ) return res.status(404).json({message: "Note not found"});

        const alreadyLiked = note.likes.includes(req.userId);

        if ( alreadyLiked ) {
            note.likes.pull(req.userId);
        } else {
            note.likes.push(req.userId);
        }

        await note.save();
        res.json({likes: note.likes.length, liked: !alreadyLiked});
    } catch (err) {
        next(err);
    }
}

async function deleteNote (req, res, next) {
    try{
        const note = await Note.findById (req.params.id);
        if (!note ) return res.status(404).json({message: "Note not found"});

        if (note.author.toString() !== req.userId) {
            return res.status(403).json({message: "Not authorised"});
        }

        await note.deleteOne();
        res.json({message: "Note deleted"});
    } catch (err) {
        next(err);
    }
}

module.exports = {getAllNotes, createNote, likeNote, deleteNote};