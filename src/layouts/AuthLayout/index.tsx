import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import AuthSidebar from "./components/AuthSidebar";

function AuthLayout() {
  return (
    <>
      <Header />
      <div className="w-[1420px] max-w-full mx-auto min-h-[700px] flex gap-8 px-8">
        <AuthSidebar />
        <div className="relative flex-1">
          <Outlet />
        </div>
      </div>
    </>
  );
}

export default AuthLayout;
