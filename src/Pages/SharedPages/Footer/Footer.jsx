import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <div className="bg-black text-white py-5">
      <h3 className="text-center text-base font-semibold font-primary mb-1">
        © {year} LADIESS
        <span className="text-orange-500">BAG</span>. All rights reserved.
      </h3>
      <p className="text-center text-sm font-normal font-primary">
        Developed by{" "}
        <Link to="https://aminulislamemon.com/" target="_blank" className="text-blue-400">
          Aminul Islam
        </Link>
      </p>
    </div>
  );
};

export default Footer;
