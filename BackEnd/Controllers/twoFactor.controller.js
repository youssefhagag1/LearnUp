const speakeasy = require("speakeasy");
const QRCode = require("qrcode");
const User = require("../Models/user.model");
const generateToken = require("../Utils/generateToken");
const asyncWrapper = require("../middleware/asyncWrapper");
const AppError = require("../Utils/appError");
const {SUCCESS , FAIL} = require("../Utils/statusText");

const login2FA = asyncWrapper(async (req, res , next) => {
  const { userId, token } = req.body;

  const user = await User.findById(userId);
  if(!user){
    const error = new AppError("User not found",404 , FAIL );
    return next(error);
  }

  const verified = speakeasy.totp.verify({
    secret: user.twoFactorSecret,
    encoding: "base32",
    token,
    window: 1
  });

  if (!verified) {
    const error = new AppError("Invalid 2FA code",401 , FAIL );
    return next(error);
  }

  const accessToken = generateToken(
    { id: user._id, role: user.role },
    process.env.ACCESS_TOKEN_EXPIRATION,
    true
  );

  const refreshToken = generateToken(
    { id: user._id, role: user.role },
    process.env.REFRESH_TOKEN_EXPIRATION,
    false
  );

  res.cookie("jwt", refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    maxAge: process.env.COOKIE_AGE
  });

  res.json({status : SUCCESS , token: accessToken });
})

const enable2FA = asyncWrapper(async (req, res) => {
  const user = await User.findById(req.user.id);

  const secret = speakeasy.generateSecret({
    length: 20,
    name: `LearnUp (${user.email})`
  });

  user.twoFactorSecret = secret.base32;
  await user.save();

  const qrCode = await QRCode.toDataURL(secret.otpauth_url);

  res.json({ status: "success", qrCode });
});


const verify2FA = asyncWrapper(async (req, res , next) => {
  const { token } = req.body;
  const user = await User.findById(req.user.id);

  const verified = speakeasy.totp.verify({
    secret: user.twoFactorSecret,
    encoding: "base32",
    token,
    window: 1
  });

  if (!verified) {
    const error = new AppError("Invalid code", 400 , FAIL);
    return next(error);
  }

  user.twoFactorEnabled = true;
  await user.save();

  res.json({status : SUCCESS , message: "2FA enabled successfully" });
})

module.exports = {
  login2FA,
  enable2FA,
  verify2FA
};
