const {z} = require("zod");

const signupSchema = z.object({
    username: z.string().min(3, "Username must be at least 3 characters").max(20).regex(/^[a-zA-Z0-9]+$/, "Only letters, numbers and underscores"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters").max(72),
});

const signinSchema = z.object({
    username: z.string().min(1, "username is required"),
    password: z.string().min(1, "password is required"),
});

module.exports = {signupSchema, signinSchema};