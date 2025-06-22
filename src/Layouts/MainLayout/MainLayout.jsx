import { Outlet } from "react-router-dom";
import NavBar from "../../Pages/SharedPages/NavBar/NavBar";
import Footer from "../../Pages/SharedPages/Footer/Footer";
import ContactIcons from "../../Components/ContactIcons/ContactIcons";
import ScrollToTop from "../../Components/ScrollToTop/ScrollToTop";
import BottomNavbar from "../../Pages/SharedPages/BottomNavbar/BottomNavbar";

const MainLayout = () => {
  return (
    <div className="bg-white text-slate-800 dark:bg-[#0F1824] dark:text-slate-50 mb-[62px] lg:mb-0">
      <ScrollToTop></ScrollToTop>
      <NavBar></NavBar>
      <Outlet></Outlet>
      <Footer></Footer>
      <ContactIcons></ContactIcons>
      <BottomNavbar></BottomNavbar>
    </div>
  );
};

export default MainLayout;
