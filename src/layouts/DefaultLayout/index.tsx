import { Outlet } from "react-router-dom";

// Components
import Header from "../components/Header";
import Footer from "./components/Footer";

function DefaultLayout() {
  return (
    <>
      <Header />
      <div className="w-[1420px] max-w-full mx-auto">
        <div className="min-h-[calc(100vh-266px)] p-[20px]">
          <Outlet />
        </div>
      </div>
      <Footer />
    </>
  );
}

export default DefaultLayout;
