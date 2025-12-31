const bcrypt = require('bcrypt');

const passVerify = async (password, hash) => {
    return await bcrypt.compare(password, hash);
}

module.exports = passVerify;