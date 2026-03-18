require("dotenv").config();
const path = require("node:path");
const allowedOrigins = require("./config/allowedOrigins")
const { createServer } = require('node:http');
const mongoose = require("mongoose");
const express = require("express");
const connectDB = require("./config/dbConnect");
const {Server} = require("socket.io");
const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    credentials: true
  }
});
const cookieParser = require("cookie-parser")
const cors = require("cors");
const corsOptions = require("./config/corsOptions");
const PORT = process.env.PORT || 3000;

const AppError = require("./Utils/appError");
const {ERROR , FAIL} = require("./Utils/statusText");

const authRouter = require("./Routes/auth.router")
const twoFactorRouter = require("./Routes/twoFactor.router")
const usersRouter = require("./Routes/users.router")
const profileRouter = require("./Routes/profile.router")
const coursesRouter = require("./Routes/courses.router")
const reviewRouter = require("./Routes/review.router")
const chapterRouter = require("./Routes/chapter.router")
const lectureRouter = require("./Routes/lecture.router");
const paymentRouter = require("./Routes/payment.router");
const studentRouter = require("./Routes/student.router");
const cartRouter = require("./Routes/cart.router");
const enrollmentRouter = require("./Routes/enrollment.router");
const categoriesRouter = require("./Routes/categories.router");
const blogRouter = require("./Routes/blog.router");
const commentRouter = require("./Routes/comment.router");
const contactRouter = require("./Routes/contact.router");
const subscribRouter = require("./Routes/subscribe.router");
const chatRouter = require("./Routes/chat.router");
const instructorRouter = require("./Routes/instructor.router");
const adminRouter = require("./Routes/admin.router");
const chatSocket = require("./Sockets/chatHandler");
connectDB();

app.use(cors(corsOptions))
app.use(cookieParser());
app.use(express.json());

chatSocket(io); 

app.use("/uploads" , express.static(path.join(__dirname , "uploads")));
app.use("/api/auth" , authRouter);
app.use("/api/users" , usersRouter);
app.use("/api/2fa", twoFactorRouter);
app.use("/api/profile", profileRouter);
app.use("/api/courses", coursesRouter);
app.use("/api/chapters" , chapterRouter);
app.use("/api/lectures" , lectureRouter);
app.use("/api/reviews" , reviewRouter);
app.use("/api/payment" , paymentRouter);
app.use("/api/student" , studentRouter);
app.use("/api/cart" , cartRouter);
app.use("/api/enrollment" , enrollmentRouter);
app.use("/api/categories" , categoriesRouter );
app.use("/api/blogs" , blogRouter);
app.use("/api/comments" , commentRouter);
app.use("/api/contact" , contactRouter);
app.use("/api/subscribe" , subscribRouter);
app.use("/api/instructor" , instructorRouter);
app.use("/api/admin" , adminRouter);
app.use("/api/chat" , chatRouter);

app.use((req , res , next) => {
    const error = new AppError("Resource Not Available" , 404, FAIL );
    return next(error);
})

app.use((error, req, res, next) => {
    const statusCode = error.statusCode || 500; 
    const statusText = error.statusText || ERROR; 

    res.status(statusCode).json({
        status: statusText,
        data: {
            message: error.message || "Internal Server Error"
        }
    });
});




mongoose.connection.once("open" , () => {
    console.log("connected to mongoose");
    server.listen(PORT , "localhost",() => {
        console.log(`Connected on port ${PORT}`);
    })
})

mongoose.connection.on("error" , error => {
    console.log(error)
})


