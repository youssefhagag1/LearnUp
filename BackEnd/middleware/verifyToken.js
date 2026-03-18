const jwt = require("jsonwebtoken");
const { FAIL} = require("../Utils/statusText");

const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization || req.headers.Authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({status : FAIL , data : {message: "Unauthorized"}});
    }

    const token = authHeader.split(" ")[1];

    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
        if (err) {
            if (err.name === "TokenExpiredError") {
                return res.status(401).json({
                    status : FAIL , 
                    data : {
                    message: "Access token expired",
                    action: "REFRESH_TOKEN" }
                });
            }

            return res.status(401).json({status : FAIL , data : { message: "Invalid token" }});
        }

        req.user = decoded;
        next();
    });
};

module.exports = verifyToken;
