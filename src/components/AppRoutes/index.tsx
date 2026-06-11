import { BrowserRouter, Route, Routes } from "react-router-dom";

// Layouts
import AuthLayout from "../../layouts/AuthLayout";
import DefaultLayout from "../../layouts/DefaultLayout";

// Location
import ScrollToTop from "../ScrollToTop";

// Pages
import Comments from "../../pages/Comments";
import Home from "../../pages/Home";
import Login from "../../pages/Login";
import NotFound from "../../pages/NotFound";
import PostDetail from "../../pages/PostDetail";
import PostForm from "../../pages/PostForm";
import Posts from "../../pages/Posts";
import Register from "../../pages/Register";

function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* DefaultLayout */}
        <Route element={<DefaultLayout />}>
          <Route index element={<Home />} />
          <Route path="posts" element={<Posts />} />
          <Route path="posts/new" element={<PostForm />} />
          <Route path="posts/:id" element={<PostDetail />} />
          <Route path="posts/:id/edit" element={<PostForm />} />
          <Route path="comments" element={<Comments />} />
        </Route>

        {/* AuthLayout */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Handle 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
export default AppRoutes;
