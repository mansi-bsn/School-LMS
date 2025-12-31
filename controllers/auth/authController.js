const bcrypt = require('bcrypt');
const User = require('../../models/user/user.model');
const passVerify = require('../../utils/passVerify');
const createToken = require('../../utils/createToken');

const register = async (req, res) => {
    try {
        console.log("Req body:", req.body);
        const hash = await bcrypt.hash(req.body.password, 10);
        req.body.password = hash;
        const user = await new User({
            ...req.body,
            role: req.body.role || 'admin'
        });
        
        await user.save();
        res.json({ message: 'User registration created.', "status": 200});
    } catch (error) {
        res.status(500).json({ message: 'Error creating user', "status": 500, error: error.message });
    }
};

const login = async (req, res) => {

    console.log("Req body:", req.body);

    const user = await User.findOne({ email: req.body.email });
    if (!user) {
        res.status(401).json({ message: 'User not found', "status": 404 });
    }
    const isMatch = await passVerify(req.body.password, user.password);
    if (!isMatch) {
        res.status(401).json({ message: 'Invalid email or password', "status": 401 });
    }

    const token = createToken(user);

    await User.findByIdAndUpdate(user.id, { token: token });
    console.log("Token:", token);
    res.json({ message: 'Admin login endpoint', "status": 200, "user": user, "token": token });
};

module.exports = {
    login,
    register
};