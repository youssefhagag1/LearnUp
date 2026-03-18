const jwt = require("jsonwebtoken");

const generateToken = (payload, expiresIn, isAccessToken) => {
    const secret = isAccessToken 
        ? process.env.ACCESS_TOKEN_SECRET 
        : process.env.REFRESH_TOKEN_SECRET;
    
    const token = jwt.sign(payload, secret, { expiresIn });
    return token;
};

module.exports = generateToken;