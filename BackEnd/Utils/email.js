const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service : "gmail",
    auth : {
        user: process.env.COMPANY_EMAIL, 
        pass: process.env.EMAIL_PASS   
    }
})
module.exports = transporter;