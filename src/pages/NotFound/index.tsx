import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="w-[500px] mx-auto my-[8rem] rounded-[30px] border-2 border-[#161616] bg-[#fdfdfb] px-[40px] py-[60px] text-center">
      <h2 className="text-[80px] font-bold text-[#f9b233] mb-[2rem]">404</h2>
      <p className="text-[18px] text-[#444] mb-[3rem] leading-[1.5]">
        Oops! The page you are looking for does not exist.
      </p>
      <div className="inline-block px-[2.5rem] py-[1.2rem] text-[16px] font-semibold border-2 border-[#161616] rounded-[12px] bg-[#f9b233] text-[#161616] no-underline transition-colors duration-200 hover:bg-[#e49f1c]">
        <Link to="/">Go Back Home</Link>
      </div>
    </div>
  );
}
export default NotFound;
