const User = require("../models/User");

async function getProfile (req, res, next) {
    try{
        const user = await User.findOne({username: req.params.username}).select("-password");
        if ( !user ) return res.status(404).json({message: "User not found"});
        res.json(user);
    } catch (err) {
        next(err);
    }
}

async function updateProfile(req, res, next) {
    try{
        const user = await User.findByIdAndUpdate(
            req.userId,
            {description: req.body.description},
            {new: true, runValidators: true}
        ).select("-password");
        res.json(user);
    } catch (err) {
        next(err);
    }
}

module.exports = {getProfile, updateProfile};