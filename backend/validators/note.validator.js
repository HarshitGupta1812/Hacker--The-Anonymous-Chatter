const {z} = require("zod");

const createNoteSchema = z.object({
    content: z.string().min(1).max(1000),
})

const createCommentSchema = z.object({
    content: z.string().min(1).max(1000),
    parentComment: z.string().optional().nullable(),
})

const updateProfileSchema = z.object({
    description: z.string().max(300).optional(),
})

module.exports = {createNoteSchema, createCommentSchema, updateProfileSchema};