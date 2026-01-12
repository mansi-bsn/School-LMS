const verifyToken = require('./verifyToken');

const authToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Token required.', "status": 401 });
        }
        
        const userToken = authHeader.split(' ')[1];
        console.log("User token:", userToken);
        if (!userToken) {
            return res.status(401).json({ message: 'Token required.', "status": 401 });
        }
        
        const is_verified = verifyToken(userToken);
        req.user = is_verified;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid token.', "status": 401 });
    }
}

module.exports = { authToken };


// obj{
    // body:
   
//}


// obj. c = "dkfmfd"

//obj{
    //body,
    // user
//}