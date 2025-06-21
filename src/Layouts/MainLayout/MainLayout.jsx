import { Outlet } from "react-router-dom";
import NavBar from "../../Pages/SharedPages/NavBar/NavBar";
import Footer from "../../Pages/SharedPages/Footer/Footer";
import ContactIcons from "../../Components/ContactIcons/ContactIcons";
import ScrollToTop from "../../Components/ScrollToTop/ScrollToTop";

const MainLayout = () => {
  return (
    <div className="bg-white text-slate-800 dark:bg-[#0F1824] dark:text-slate-50">
      <ScrollToTop></ScrollToTop>
      <NavBar></NavBar>
      <Outlet></Outlet>
      <Footer></Footer>
      <ContactIcons></ContactIcons>
    </div>
  );
};

export default MainLayout;
