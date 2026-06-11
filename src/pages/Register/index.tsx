import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-max rounded-[30px] border-2 border-[#161616] bg-[#fdfdfb] p-[50px] text-center">
      <h2 className="text-[35px] font-semibold mb-[1rem]">Create an Account</h2>
      <p className="text-[16px] leading-[1.4] text-[#444] mb-[3rem]">
        Join us today and start your journey!
      </p>

      <form className="flex flex-col gap-[2rem]">
        <div className="flex flex-col items-start">
          <label htmlFor="name" className="text-[14px] font-semibold mb-[1rem]">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            className="w-full px-[1.5rem] py-[1.2rem] rounded-[12px] border-2 border-[#161616] text-[16px] outline-none bg-white focus:border-[#f9b233] focus:shadow-[0_0_0_3px_rgba(249,178,51,0.3)]"
            placeholder="Enter your full name"
          />
        </div>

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
            placeholder="Create a password"
          />
        </div>

        <div className="flex flex-col items-start">
          <label htmlFor="confirmPassword" className="text-[14px] font-semibold mb-[1rem]">
            Confirm Password
          </label>
          <input
            type="password"
            id="confirmPassword"
            className="w-full px-[1.5rem] py-[1.2rem] rounded-[12px] border-2 border-[#161616] text-[16px] outline-none bg-white focus:border-[#f9b233] focus:shadow-[0_0_0_3px_rgba(249,178,51,0.3)]"
            placeholder="Re-enter your password"
          />
        </div>

        <button type="submit" className="p-[1.2rem] text-[16px] font-semibold border-2 border-[#161616] rounded-[12px] bg-[#f9b233] cursor-pointer transition-colors duration-200 mt-[2rem] hover:bg-[#e49f1c]">
          Sign Up
        </button>

        <p className="mt-[2rem] text-[14px]">
          Already have an account? <Link to="/login" className="font-semibold text-[#f9b233] no-underline hover:underline">Log in</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
