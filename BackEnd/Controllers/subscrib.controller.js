const asyncWrapper = require("../middleware/asyncWrapper");
const AppError = require("../Utils/appError");
const {SUCCESS , FAIL} = require("../Utils/statusText");
const Subscribe = require( "../Models/subscribe.model");
const transporter  = require("../Utils/email");

const createSubscribe  = asyncWrapper(async (req , res , next) => {
    const {email} = req.body;
    if(!email){
        const error = new AppError("Email is required" , 400 , FAIL);
        return next(error)
    }
    const subscribe = new Subscribe({
        email
    });
    const isExist = await Subscribe.findOne({email});
    if(isExist){
        const error = new AppError("Email already exists" , 400 , FAIL);
        return next(error)
    }
    await subscribe.save();
    res.status(201).json({status : SUCCESS , subscribe});
})

const getSubscribtions = asyncWrapper(async (req , res) => {
    const subscribtions = await Subscribe.find({} , {__v : 0});
    res.json({status : SUCCESS , subscribtions});
})

const publishNewsViaEmail = asyncWrapper(async (req , res , next) => {
    const {subject , message} = req.body;
    if(!subject || !message){
        const error = new AppError("Subject and message are required" , 400 , FAIL);
        return next(error)
    }

    const subscribtions = await Subscribe.find({} , {email : 1 , _id : 0});
    if(!subscribtions.length){
        const error = new AppError("No subscriptions found" , 404 , FAIL);
        return next(error)
    }

    const emails = subscribtions.map(sub => sub.email);

    await Promise.all(
        emails.map((email) =>
            transporter.sendMail({
                from: `"LearnUp Newsletter" <${process.env.COMPANY_EMAIL}>`,
                to: email,
                subject,
                html: `
                <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:20px;">
                    <div style="max-width:600px; margin:auto; background:#ffffff; border-radius:8px; overflow:hidden;">
                    <div style="background:#0d6efd; color:#ffffff; padding:16px;">
                        <h2 style="margin:0;">LearnUp Newsletter</h2>
                    </div>

                    <div style="padding:20px; color:#333;">
                        <p><strong>${subject}</strong></p>
                        <hr style="border:none; border-top:1px solid #eee; margin:16px 0;" />
                        <p style="white-space:pre-line;">${message}</p>
                    </div>

                    <div style="background:#f1f1f1; padding:12px; text-align:center; font-size:12px; color:#666;">
                        You are receiving this email because you subscribed to LearnUp updates.
                    </div>
                    </div>
                </div>
    `,
            })
        )
    );

    res.status(200).json({
        status : SUCCESS,
        message : "Newsletter published successfully",
        sentTo : emails.length
    });
})

module.exports = {createSubscribe , getSubscribtions , publishNewsViaEmail};