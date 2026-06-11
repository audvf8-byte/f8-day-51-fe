import { Link } from "react-router-dom";
import bgFooter from "/bg-footer.svg";
import Button from "../../../../components/Button";

function Footer() {
  return (
    <footer className="relative bg-transparent h-[100px] p-[5px] mt-[30px]">
      <img className="absolute top-0 left-0 h-full w-full object-cover text-[#fada9d] -z-10" src={bgFooter} alt="" />
      <div className="mt-[28px] flex justify-center items-center">
        <h2 className="flex items-center justify-center h-full text-center text-[#161616] text-[32px] font-semibold">Page Footer for Client</h2>
        <div className="flex gap-[20px] ml-[300px]">
          <Link to="contact">
            <Button size="small">Contact</Button>
          </Link>
          <Link to="privacy">
            <Button size="small">Privacy</Button>
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
