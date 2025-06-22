import { Outlet } from "react-router-dom";
import NavBar from "../../Pages/SharedPages/NavBar/NavBar";
import Footer from "../../Pages/SharedPages/Footer/Footer";
import useTheme from "../../Hooks/useTheme";
import BottomNavbar from "../../Pages/SharedPages/BottomNavbar/BottomNavbar";
import ScrollToTop from "../../Components/ScrollToTop/ScrollToTop";

const AuthenticationLayout = () => {
  const { isDarkMode } = useTheme();
  return (
    <div className={`${isDarkMode && "dark"}`}>
      <div className="bg-white text-slate-800 dark:bg-[#0F1824] dark:text-slate-50 mb-[62px] lg:mb-0">
        <ScrollToTop></ScrollToTop>
        <NavBar></NavBar>
        <Outlet></Outlet>
        <Footer></Footer>
        <BottomNavbar></BottomNavbar>
      </div>
    </div>
  );
};

export default AuthenticationLayout;
