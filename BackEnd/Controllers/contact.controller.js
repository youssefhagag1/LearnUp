const asyncWrapper = require("../middleware/asyncWrapper");
const AppError = require("../Utils/appError");
const Contact = require("../Models/contact.model");
const {SUCCESS , FAIL } = require("../Utils/statusText");
const transporter  = require("../Utils/email");


const getContacts = asyncWrapper(async (req , res) => {
    const contacts = await Contact.find({} , {__v : 0});
    res.json({status : SUCCESS , contacts});
})

const getContact = asyncWrapper(async  (req , res) => {
    const contact = await Contact.findById(req.params.id , {__v : 0});
        res.json({status : SUCCESS , contact});
})


const createContact = asyncWrapper(async (req , res , next) => {
    const {name , email , subject , message} = req.body;
    if(!name || !email || !subject || !message){
        const error = new AppError("All Fields Are Required" , 400 , FAIL);
        return next(error);
    }
    const contact = new Contact({
        name,
        email,
        subject,
        message
    });
    await contact.save();

    const mailOptions = {
    from: `"Contact Form" <${process.env.COMPANY_EMAIL}>`,
    to: process.env.COMPANY_EMAIL,
    subject: `📩 New Contact Message: ${subject}`,
    replyTo: email,
    html: `
      <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:20px;">
        <div style="max-width:600px; margin:auto; background:#ffffff; border-radius:8px; overflow:hidden;">
          
          <div style="background:#0d6efd; color:#ffffff; padding:16px;">
            <h2 style="margin:0;">New Contact Message</h2>
          </div>

          <div style="padding:20px; color:#333;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>

            <hr style="border:none; border-top:1px solid #eee; margin:16px 0;" />

            <p style="white-space:pre-line;">
              ${message}
            </p>
          </div>

          <div style="background:#f1f1f1; padding:12px; text-align:center; font-size:12px; color:#666;">
            Reply directly to this email to contact the user.
          </div>
        </div>
      </div>
    `,
  };

    await transporter.sendMail(mailOptions);
    
    res.status(201).json({status : SUCCESS , contact});
});

module.exports = {getContacts , getContact , createContact};