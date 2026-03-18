const stripe = require("stripe")(process.env.STRIPE_SECRET);
const Course = require("../Models/course.model");
const Enrollment = require("../Models/enrollment.model");
const Cart = require("../Models/cart.model")
const asyncWrapper = require("../middleware/asyncWrapper");
const AppError = require("../Utils/appError");
const {SUCCESS , FAIL} = require("../Utils/statusText");
const checkout = asyncWrapper(async (req, res, next) => {
  const studentId = req.user.id;
  const { courseIds } = req.body; 

  if (courseIds.length === 0) {
    return next(new AppError("No courses selected", 400, FAIL));
  }

  const courses = await Course.find({ _id: { $in: courseIds } });

  if (courses.length !== courseIds.length) {
    return next(new AppError("Some courses not found", 404, FAIL));
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "payment",
    line_items: courses.map(course => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: course.title,
          images: [course.introduction.poster]
        },
        unit_amount: course.price * 100
      },
      quantity: 1
    })),
    metadata: {
      studentId,
      courseIds: JSON.stringify(courseIds)
    },
    success_url: "http://localhost:5173/success?session_id={CHECKOUT_SESSION_ID}",
    cancel_url: "http://localhost:5173/cancel"
  });

  res.status(200).json({
    status: SUCCESS,
    url: session.url
  });
});


const confirm_enroll = asyncWrapper(async (req, res, next) => {
  const { sessionId } = req.body;

  const session = await stripe.checkout.sessions.retrieve(sessionId);

  if (session.payment_status !== "paid") {
    return next(new AppError("Payment not completed", 400, FAIL));
  }

  const studentId = session.metadata.studentId;
  const courseIds = JSON.parse(session.metadata.courseIds);

  const enrolledCourses = [];

  for (let courseId of courseIds) {
    const exists = await Enrollment.findOne({
      student: studentId,
      course: courseId,
    });

    if (!exists) {
      await Enrollment.create({
        student: studentId,
        course: courseId,
      });
      enrolledCourses.push(courseId);

      await Cart.updateOne(
        { user: studentId },
        { $pull: { courses: courseId } }
      );
    }
  }

  res.status(201).json({
    status: SUCCESS,
    message: "Student enrolled successfully",
    enrolledCourses,
  });
});





module.exports = {checkout , confirm_enroll}
