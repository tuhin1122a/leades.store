import { useState } from "react";
import { FaFacebookMessenger } from "react-icons/fa";
import { IoMdCall } from "react-icons/io";
import { IoLogoWhatsapp } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";
import { RiMessage2Line } from "react-icons/ri";
import useWebsite from "../../Hooks/useWebsite";

const ContactIcons = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { websiteData, isWebsiteDataLoading } = useWebsite();

  const [currentIcon, setCurrentIcon] = useState(<RiMessage2Line className="text-white text-3xl"></RiMessage2Line>);

  const toggleIcons = () => {
    setIsOpen(!isOpen);
    if (isOpen) {
      setCurrentIcon(<RiMessage2Line className="text-white text-3xl"></RiMessage2Line>);
    }
  };

  const handleMouseEnter = () => {
    setIsOpen(true);
    setCurrentIcon(<IoIosArrowDown className="text-white text-3xl"></IoIosArrowDown>);
  };

  const handleMouseLeave = () => {
    setIsOpen(false);
    setCurrentIcon(<RiMessage2Line className="text-white text-3xl"></RiMessage2Line>);
  };

  const openFacebookMessenger = () => {
    window.open(`${websiteData?.messenger}`, "_blank");
  };

  const openWhatsApp = () => {
    window.open(`https://wa.me/${websiteData?.whatsappNumber}`, "_blank");
  };

  const makeCall = () => {
    window.open(`tel:${websiteData?.contactNumber}`);
  };

  console.log(websiteData);

  if (isWebsiteDataLoading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <span className="loading loading-bars loading-md"></span>
      </div>
    );
  }

  return (
    <div
      className="fixed bottom-1 md:bottom-2 lg:bottom-3 right-1 md:right-2 lg:right-3 z-[580]"
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="bg-green-500 rounded-full p-2.5 mt-1 md:mt-2 lg:mt-3 cursor-pointer"
        style={{ display: isOpen ? "block" : "none" }}
        onClick={openWhatsApp}
      >
        <IoLogoWhatsapp className="text-white text-3xl"></IoLogoWhatsapp>
      </div>

      <div
        className="bg-yellow-500 rounded-full p-2.5 mt-1 md:mt-2 lg:mt-3 cursor-pointer"
        style={{ display: isOpen ? "block" : "none" }}
        onClick={makeCall}
      >
        <IoMdCall className="text-white text-3xl"></IoMdCall>
      </div>

      <div
        className="bg-blue-500 rounded-full p-2.5 mt-1 md:mt-2 lg:mt-3 cursor-pointer"
        style={{ display: isOpen ? "block" : "none" }}
        onClick={openFacebookMessenger}
      >
        <FaFacebookMessenger className="text-white text-3xl"></FaFacebookMessenger>
      </div>

      <div
        className="bg-red-500 rounded-full p-2.5 mt-1 md:mt-2 lg:mt-3 cursor-pointer"
        onClick={toggleIcons}
        onMouseEnter={handleMouseEnter}
      >
        {currentIcon}
      </div>
    </div>
  );
};

export default ContactIcons;
