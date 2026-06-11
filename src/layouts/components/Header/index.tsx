import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar";
import Button from "../../../components/Button";

function Header() {
  return (
    <header className="p-[30px_20px]">
      <div className="w-[1420px] max-w-full mx-auto">
        <div className="flex items-center justify-between rounded-full border-2 border-[#161616] bg-[#fdfdfb] px-[50px] py-[var(--spacing-5)]">
          <h1 className="text-[#161616] text-[32px] font-semibold">
            <Link to="/">Logo</Link>
          </h1>
          <Navbar />
          <div className="flex gap-[16px]">
            {/* <Link to="/register">
              <Button size="small">Signup</Button>
            </Link> */}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
