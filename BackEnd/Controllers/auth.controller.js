const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const asyncWrapper = require("../middleware/asyncWrapper");
const AppError = require("../Utils/appError");
const {SUCCESS , FAIL} = require("../Utils/statusText");
const User = require("../Models/user.model");
const generateToken = require("../Utils/generateToken");
const verifyGoogleToken = require("../Utils/googleVerify");
const {createCart} = require("../Utils/createCart");
const { createChat } = require("../Utils/createChat");
const { ADMIN, STUDENT, INSTRUCTOR } = require("../Utils/role");
const register = asyncWrapper(async (req, res , next) => {
  const { first_name, last_name, phone, email, password, role,bio , gender , experience , facebook , twitter , linkedin } = req.body;
  const userRole = role || STUDENT;

  if (!first_name || !last_name || !phone || !email || !password) {
    const error = new AppError("All fields required", 400, FAIL);
    return next(error)
  }
  if(userRole === INSTRUCTOR){
    if(!experience || !facebook || !twitter || !linkedin ||!bio){
      const error = new AppError("All fields required", 400, FAIL);
      return next(error)
    }
  }
  // if(userRole === ADMIN){
  //   const error = new AppError("Invalid role", 400, FAIL);
  //   return next(error)
  // }



  const oldUser = await User.findOne({ email });
  if (oldUser) {
    const error = new AppError("User already exists", 409, FAIL);
    return next(error)
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    first_name,
    last_name,
    phone,
    email,
    gender,
    password: hashedPassword,
    role: userRole,
    bio,
    experience,
    facebook,
    twitter,
    linkedin
  });

  if(user.role === STUDENT) {
    await Promise.all([
      createCart(user._id),
      createChat(user._id),
    ]);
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

  res.json({ status : SUCCESS , token: accessToken});
})

const login = asyncWrapper(async (req, res , next) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user){
    const error = new AppError("User not found", 404, FAIL);
    return next(error);
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match){
    const error = new AppError("Wrong password", 401, FAIL);
    return next(error);
  }

  if (user.twoFactorEnabled) {
    return res.json({
      status : SUCCESS , 
        twoFactorRequired: true,
        userId: user._id
    });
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

  res.json({status : SUCCESS , token: accessToken});
})

const refresh = asyncWrapper(async (req, res) => {
  const cookies = req.cookies;
  if (!cookies?.jwt) return res.sendStatus(401);

  jwt.verify(
    cookies.jwt,
    process.env.REFRESH_TOKEN_SECRET,
    async (err, decoded) => {
      if (err) return res.sendStatus(403);

      const user = await User.findById(decoded.id);
      if (!user) return res.sendStatus(401);

      const accessToken = generateToken(
        { id: user._id, role: user.role },
        process.env.ACCESS_TOKEN_EXPIRATION,
        true
      );

      res.json({ status : SUCCESS ,  data : {token: accessToken} });
    }
  );
})

const logout = asyncWrapper(async (req, res) => {
  res.clearCookie("jwt", {
    httpOnly: true,
    secure: true,
    sameSite: "none"
  });

  res.json({status : SUCCESS ,  data: null });
})

const googleAuth = asyncWrapper(async (req, res, next) => {
  const { token } = req.body;
  if (!token) {
    return next(new AppError("Google token required", 400, FAIL));
  }

  const payload = await verifyGoogleToken(token);
  const {
    email,
    given_name,
    family_name,
    email_verified
  } = payload;

  if (!email_verified) {
    return next(new AppError("Email not verified", 401, FAIL));
  }

  let user = await User.findOne({ email });

  if (!user) {
    user = await User.create({
      email,
      first_name: given_name || "Google",
      last_name: family_name || "User",
      password: "GOOGLE_AUTH",
      phone: "01000000000",
      gender: "male",
      provider: "google"
    });
    await createCart(user._id);
    await createChat(user._id);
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
  res.json({
    status: SUCCESS,
    token: accessToken,
  });
});




module.exports = {
  register,
  login,
  refresh,
  logout,
  googleAuth
};
