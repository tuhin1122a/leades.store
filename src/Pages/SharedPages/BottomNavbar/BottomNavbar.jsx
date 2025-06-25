import { FaHome, FaMoon, FaWhatsapp } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { FiSun } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../../Providers/AuthProvider/AuthProvider";
import useTheme from "../../../Hooks/useTheme";
import useWebsite from "../../../Hooks/useWebsite";
import { useQuery } from "@tanstack/react-query";
import { BsCart3 } from "react-icons/bs";
import { FaShop } from "react-icons/fa6";
const BottomNavbar = () => {
  const { user } = useContext(AuthContext);
  const [theme, toggleTheme] = useTheme();
  //   const { profileData, isPending } = useProfile();
  const { websiteData, isWebInfoLoading } = useWebsite();

  const { data: cart = [] } = useQuery({
    queryKey: ["cartProducts"],
    queryFn: async () => {
      const res = await localStorage.getItem("cartProducts");
      return res ? JSON.parse(res) : [];
    },
  });

  if (isWebInfoLoading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <span className="loading loading-bars loading-md"></span>
      </div>
    );
  }

  return (
    <div className="w-full h-auto">
      <div className="block lg:hidden fixed bottom-0 left-0 right-0 z-[100001] w-full bg-[#C1A868] dark:bg-slate-900 py-2.5 shadow-lg">
        <div className="flex justify-between items-center px-3">
          {/* Home */}
          <Link to="/" className="flex-1 flex flex-col items-center gap-1 text-white">
            <FaHome size={22} />
            <p className="text-xs font-primary font-medium">Home</p>
          </Link>

          {/* Shop */}
          <Link to="/shop" className="flex-1 flex flex-col items-center gap-1 text-white">
            <FaShop size={22} />
            <p className="text-xs font-primary font-medium">Shop</p>
          </Link>

          {/* Cart */}
          <Link to="/cart" className="relative flex-1 flex flex-col items-center gap-1 text-white">
            <BsCart3 size={22} />
            <p className="text-xs font-primary font-medium">Cart</p>

            {cart?.length > 0 && (
              <span className="absolute -top-1 right-7 w-4 h-4 flex items-center justify-center text-[10px] font-bold bg-white text-primary rounded-full">
                {cart?.length}
              </span>
            )}
          </Link>

          {/* WhatsApp */}
          <Link
            to={`https://wa.me/${websiteData?.whatsappNumber}`}
            target="_blank"
            className="flex-1 flex flex-col items-center gap-1 text-white"
          >
            <FaWhatsapp size={22} />
            <p className="text-xs font-primary font-medium">WhatsApp</p>
          </Link>

          {/* Theme */}
          <button onClick={toggleTheme} className="hidden flex-1 flex-col items-center gap-1 text-white">
            {theme === "dark" ? <FiSun size={22} /> : <FaMoon size={22} />}
            <p className="text-xs font-primary font-medium">Theme</p>
          </button>

          {/* User */}
          <Link
            to={user?.email ? "/dashboard" : "authentication/login"}
            className="flex-1 flex flex-col items-center gap-1 text-white"
          >
            <CgProfile size={22} />

            <p className="text-xs font-primary font-medium">{user?.email ? "Profile" : "Login"}</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BottomNavbar;
