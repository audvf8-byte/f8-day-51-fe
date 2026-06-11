import { NavLink } from "react-router-dom";

const navBarList = [
  { to: "/", title: "Home" },
  { to: "/posts", title: "Posts" },
];

function Navbar() {
  return (
    <nav>
      <div>
        <ul className="flex items-center gap-[20px]">
          {navBarList &&
            navBarList.map((navItem) => (
              <li key={navItem.title}>
                <NavLink
                  to={navItem.to}
                  className={({ isActive }) =>
                    `text-[20px] font-medium transition-colors ${isActive ? "text-[#ef5744]" : "text-[#161616]"}`
                  }
                >
                  {navItem.title}
                </NavLink>
              </li>
            ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
