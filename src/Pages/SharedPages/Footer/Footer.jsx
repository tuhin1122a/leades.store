import { Link } from "react-router-dom";
// Social Media
import Facebook from "../../../assets/Footer-Logo/Social/Facebook.jpg";
import Instagram from "../../../assets/Footer-Logo/Social/Instagram.jpg";
import Youtube from "../../../assets/Footer-Logo/Social/Youtube.jpg";
import Tik_Tok from "../../../assets/Footer-Logo/Social/tiktok.jpg";
import Linkedin from "../../../assets/Footer-Logo/Social/Linkdin.jpg";
import useWebsite from "../../../Hooks/useWebsite";

const Footer = () => {
  const year = new Date().getFullYear();

  const { websiteData, isWebsiteDataLoading } = useWebsite();

  if (isWebsiteDataLoading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <span className="loading loading-bars loading-md"></span>
      </div>
    );
  }

  return (
    <div className="bg-black text-white py-5 flex flex-col lg:flex-row justify-between items-center gap-5 lg:gap-0">
      {/* Social Media Section */}
      <div className="w-full lg:w-1/2">
        <h3 className="text-lg lg:text-xl font-medium font-primary bg-black text-center py-0.5 text-white mb-1">
          Follow Us
        </h3>

        <div className="flex justify-center items-center gap-1 bg-black relative p-1.5">
          <Link target="_blank" to={websiteData?.facebook}>
            <div className="p-0.5 bg-gray-900 rounded transition-all duration-300 hover:scale-110 hover:shadow-lg hover:bg-gray-800">
              <img src={Facebook} className="w-[50px] h-[25px] object-cover rounded hover:opacity-90" alt="Facebook" />
            </div>
          </Link>
          <Link target="_blank" to={websiteData?.instagram}>
            <div className="p-0.5 bg-gray-900 rounded transition-all duration-300 hover:scale-110 hover:shadow-lg hover:bg-gray-800">
              <img src={Instagram} className="w-[50px] h-[25px] object-cover rounded hover:opacity-90" alt="Instagram" />
            </div>
          </Link>
          <Link target="_blank" to={websiteData?.youtube}>
            <div className="p-0.5 bg-gray-900 rounded transition-all duration-300 hover:scale-110 hover:shadow-lg hover:bg-gray-800">
              <img src={Youtube} className="w-[50px] h-[25px] object-cover rounded hover:opacity-90" alt="Youtube" />
            </div>
          </Link>
          <Link target="_blank" to={websiteData?.tiktok}>
            <div className="p-0.5 bg-gray-900 rounded transition-all duration-300 hover:scale-110 hover:shadow-lg hover:bg-gray-800">
              <img src={Tik_Tok} className="w-[50px] h-[25px] object-cover rounded hover:opacity-90" alt="Tik Tok" />
            </div>
          </Link>
          <Link target="_blank" to={websiteData?.linkedin}>
            <div className="p-0.5 bg-gray-900 rounded transition-all duration-300 hover:scale-110 hover:shadow-lg hover:bg-gray-800">
              <img src={Linkedin} className="w-[50px] h-[25px] object-cover rounded hover:opacity-90" alt="Linkedin" />
            </div>
          </Link>
        </div>
      </div>

      <div className="w-full lg:w-1/2">
        <h3 className="text-center text-base font-semibold font-primary mb-1">
          © {year} LADIESS BAG. All rights reserved.
        </h3>
        <p className="text-center text-sm font-normal font-primary">
          Developed by{" "}
          <Link to="https://aminulislamemon.com/" target="_blank" className="text-blue-400">
            Aminul Islam
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Footer;
