import { BrowserRouter, Routes, Route } from "react-router-dom";
import WebRoutes from "../apps/web/routes/WebRoutes";
import { Provider } from "react-redux";
import store from "../rtk/store";
import { GoogleOAuthProvider } from "@react-oauth/google";
import InstructorRoutes from "../apps/instructor/routes/instructorRoutes";
import AdminRoutes from "../apps/admin/routes/AdminRoutes";

export default function MainRouter() {
  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <Provider store={store}>
        <BrowserRouter>
          <Routes>
            <Route path="/instructor/*" element={<InstructorRoutes/>}/>
            <Route path="/admin/*" element={<AdminRoutes />} />
            <Route path="/*" element={<WebRoutes />} />
          </Routes>
        </BrowserRouter>
      </Provider>
    </GoogleOAuthProvider>
  );
}
