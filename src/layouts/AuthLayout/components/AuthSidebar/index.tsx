import { NavLink } from "react-router-dom";

const sidebarNavLinks = [
  { to: "/login", label: "Đăng nhập" },
  { to: "/register", label: "Đăng ký" },
  { to: "/forgot-password", label: "Quên mật khẩu" },
];

function AuthSidebar() {
  return (
    <div className="border-2 border-[#161616] rounded-[20px] bg-white p-8 w-[200px] h-max">
      <h1 className="text-[24px] font-semibold">ACCOUNT</h1>
      <ul className="mt-8">
        {sidebarNavLinks &&
          sidebarNavLinks.map((navItem) => (
            <li key={navItem.label} className="py-4">
              <NavLink
                to={navItem.to}
                className={({ isActive }) => (isActive ? "text-[#ef5744]" : "")}
              >
                {navItem.label}
              </NavLink>
            </li>
          ))}
      </ul>
    </div>
  );
}

export default AuthSidebar;
