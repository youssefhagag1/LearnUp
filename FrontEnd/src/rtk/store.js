import { configureStore } from "@reduxjs/toolkit";
import coursesReducer from "./slices/courses-slice";
import authReducer from "./slices/auth-slice";
import profileReducer from "./slices/profile-slice";
import paymentReducer from "./slices/payment-slice";
import cartReducer from "./slices/cart-slice";
import studentReducer from "./slices/student-slice";
import reviewReducer from "./slices/review-slice";
import enrollmentReducer from "./slices/enrollment-slice";
import blogsReducer from "./slices/blog-slice";
import commentReducer from "./slices/comment-slice";
import contactReducer from "./slices/contact-slice";
import subscribeReducer from "./slices/subscribe-slice";
import chatReducer from "./slices/chat-slice";
import twoFactorReducer from "./slices/2fa-slice";
import instructorReducer from "./slices/instructor-slice";
import chapterReducer from "./slices/chapters-slice";
import lectureReducer from "./slices/lecture-slice";
import adminReducer from "./slices/admin-slice";
const store = configureStore({
    reducer: {
    courses: coursesReducer, 
    auth : authReducer,
    profile : profileReducer,
    payment : paymentReducer,
    cart : cartReducer,
    student : studentReducer,
    review : reviewReducer,
    enrollment : enrollmentReducer,
    blogs : blogsReducer,
    comment : commentReducer,
    contact : contactReducer,
    subscribe : subscribeReducer,
    chat : chatReducer,
    twoFactor : twoFactorReducer,
    instructor : instructorReducer,
    chapters : chapterReducer,
    lectures : lectureReducer,
    admin : adminReducer,
  },
})

export default store;