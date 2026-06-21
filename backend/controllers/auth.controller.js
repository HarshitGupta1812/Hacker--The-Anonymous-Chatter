const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const SALT_ROUNDS = 12;

function makeToken(id) {
    return jwt.sign ({id}, process.env.JWT_SECRET, {expiresIn: "7d"});
}

async function signup ( req, res, next) {
    try{
        const {username, email, password} = req.body;

        if ( await User.findOne({ $or: [{username}, {email}] }) ) {
            return res.status(409).json({message: "Username or email already taken"});
        }

        const hash = await bcrypt.hash(password, SALT_ROUNDS);
        const user = await User.create({
            username,
            email,
            password: hash
        })

        res.status(201).json({
            token: makeToken(user._id),
            user: {id: user._id, username: user.username, email: user.email},
        });
    } catch (err) {
        next(err);
    }
}

async function signin ( req, res, next ) {
    try {
        const {username, password} = req.body;

        const user = await User.findOne({ 
            $or: [{ username: username }, { email: username }] 
        });
        if ( !user ) return res.status(401).json({message: "Invalid credentials"});

        const match = await bcrypt.compare (password, user.password );
        if ( !match ) return res.status(401).json({message: "Invalid credentials"});

        res.json({
            token: makeToken(user._id),
            user: {id: user._id, username: user.username, email: user.email, description: user.description},
        });
    } catch ( err ) {
        next(err);
    }
}

module.exports = {signup, signin};