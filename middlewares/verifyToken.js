const jwt = require('jsonwebtoken');

const verifyToken = (userToken) => {
    try {
        const decode = jwt.verify(userToken, "secret");
        console.log("Decoded:", decode);
        return decode;
    } catch (error) {
        throw new Error('Invalid token');
    }
}

module.exports = verifyToken;

