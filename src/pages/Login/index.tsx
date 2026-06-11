import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-max rounded-[30px] border-2 border-[#161616] bg-[#fdfdfb] p-[50px] text-center">
      <h2 className="text-[35px] font-semibold mb-[1rem]">Welcome Back!</h2>
      <p className="text-[16px] leading-[1.4] text-[#444] mb-[3rem]">
        Please log in to continue using the application.
      </p>

      <form className="flex flex-col gap-[2rem]">
        <div className="flex flex-col items-start">
          <label htmlFor="email" className="text-[14px] font-semibold mb-[1rem]">
            Email
          </label>
          <input
            type="email"
            id="email"
            className="w-full px-[1.5rem] py-[1.2rem] rounded-[12px] border-2 border-[#161616] text-[16px] outline-none bg-white focus:border-[#f9b233] focus:shadow-[0_0_0_3px_rgba(249,178,51,0.3)]"
            placeholder="Enter your email"
          />
        </div>

        <div className="flex flex-col items-start">
          <label htmlFor="password" className="text-[14px] font-semibold mb-[1rem]">
            Password
          </label>
          <input
            type="password"
            id="password"
            className="w-full px-[1.5rem] py-[1.2rem] rounded-[12px] border-2 border-[#161616] text-[16px] outline-none bg-white focus:border-[#f9b233] focus:shadow-[0_0_0_3px_rgba(249,178,51,0.3)]"
            placeholder="Enter your password"
          />
        </div>

        <button type="submit" className="p-[1.2rem] text-[16px] font-semibold border-2 border-[#161616] rounded-[12px] bg-[#f9b233] cursor-pointer transition-colors duration-200 mt-[2rem] hover:bg-[#e49f1c]">
          Log In
        </button>

        <p className="mt-[2rem] text-[14px]">
          Don’t have an account? <Link to="/register" className="font-semibold text-[#f9b233] no-underline hover:underline">Sign up</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
