import { Link, Outlet } from "react-router-dom";
import { GrMenu } from "react-icons/gr";
import useAdmin from "../../Hooks/useAdmin";
import useCustomer from "../../Hooks/useCustomer";
import ActiveLink from "../../Components/ActiveLink/ActiveLink";
import useTheme from "../../Hooks/useTheme";
import { MdDarkMode, MdDashboard, MdOutlinePendingActions } from "react-icons/md";
import { FaHome, FaProductHunt, FaShoppingBasket } from "react-icons/fa";
import { FcConferenceCall, FcOk, FcCancel } from "react-icons/fc";
import { GiConfirmed } from "react-icons/gi";
import { IoCloudDone } from "react-icons/io5";
import { CiLight } from "react-icons/ci";
import { TfiLayoutSlider } from "react-icons/tfi";
import { TbTruckReturn } from "react-icons/tb";
import ScrollToTop from "../../Components/ScrollToTop/ScrollToTop";
import BottomNavbar from "../../Pages/SharedPages/BottomNavbar/BottomNavbar";
import { useContext, useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { AuthContext } from "../../Providers/AuthProvider/AuthProvider";
import Swal from "sweetalert2";
import { CgLogOut } from "react-icons/cg";
import useManager from "../../Hooks/useManager";

const DashboardLayout = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [theme, toggleTheme] = useTheme();
  const [isAdmin, isAdminLoading] = useAdmin();
  const [isCustomer, isCustomerLoading] = useCustomer();
  const [isManager, isManagerLoading] = useManager();
  const { user, logOut } = useContext(AuthContext);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const handleLogout = () => {
    Swal.fire({
      title: "Logout",
      text: "Are you sure you want to logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, logout!",
    }).then((result) => {
      if (result.isConfirmed) {
        // Perform the logout action
        logOut();

        // Show success sweet alert
        Swal.fire({
          title: "Logout Successful",
          text: "You have been successfully logged out.",
          icon: "success",
        }).then(() => {
          // Redirect or perform any additional actions after logout
        });
      }
    });
  };

  const adminOptions = (
    <>
      <ActiveLink to="/dashboard/allUsers" label="All Users" icon={FcConferenceCall} className="nav-link" />

      <ActiveLink to="/dashboard/allProducts" label="All Products" icon={FaProductHunt} className="nav-link" />

      <ActiveLink to="/dashboard/pendingOrders" label="Pending Orders" icon={MdOutlinePendingActions} className="nav-link" />

      <ActiveLink to="/dashboard/confirmedOrders" label="Confirmed Orders" icon={GiConfirmed} className="nav-link" />

      <ActiveLink to="/dashboard/cancelledOrders" label="Cancelled Orders" icon={FcCancel} className="nav-link" />

      <ActiveLink to="/dashboard/deliveredOrders" label="Delivered Orders" icon={IoCloudDone} className="nav-link" />

      <ActiveLink to="/dashboard/returnOrders" label="Return Orders" icon={TbTruckReturn} className="nav-link" />
      <ActiveLink to="/dashboard/manageSlider" label="Manage Slider" icon={TfiLayoutSlider} className="nav-link" />
    </>
  );

  const managerOptions = (
    <>
      <ActiveLink to="/dashboard/allProducts" label="All Products" icon={FaProductHunt} className="nav-link" />
      <ActiveLink to="/dashboard/pendingOrders" label="Pending Orders" icon={MdOutlinePendingActions} className="nav-link" />
      <ActiveLink to="/dashboard/confirmedOrders" label="Confirmed Orders" icon={GiConfirmed} className="nav-link" />
      <ActiveLink to="/dashboard/cancelledOrders" label="Cancelled Orders" icon={FcCancel} className="nav-link" />
      <ActiveLink to="/dashboard/deliveredOrders" label="Delivered Orders" icon={IoCloudDone} className="nav-link" />
      <ActiveLink to="/dashboard/returnOrders" label="Return Orders" icon={TbTruckReturn} className="nav-link" />
      <ActiveLink to="/dashboard/manageSlider" label="Manage Slider" icon={TfiLayoutSlider} className="nav-link" />
    </>
  );

  const customerOptions = (
    <>
      <ActiveLink to="/dashboard/activeOrders" label="Active Order" icon={FcOk} className="nav-link" />

      <ActiveLink to="/dashboard/myShopping" label="My Shopping" icon={FaShoppingBasket} className="nav-link" />

      <ActiveLink to="/dashboard/myCancellations" label="My Cancellations" icon={FcCancel} className="nav-link" />

      <ActiveLink to="/dashboard/myReturn" label="My Return" icon={TbTruckReturn} className="nav-link" />
    </>
  );

  if (user && (isAdminLoading || isManagerLoading || isCustomerLoading)) {
    return (
      <div className="h-screen flex justify-center items-center">
        <span className="loading loading-bars loading-md"></span>
      </div>
    );
  }

  return (
    <div className="font-secondary min-h-screen mb-[62px] lg:mb-0">
      <ScrollToTop></ScrollToTop>
      <div className="hidden lg:block"></div>
      <div className="drawer">
        <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content lg:flex">
          <div className="w-full lg:w-2/12 bg-white dark:bg-[#132337] overflow-y-auto max-h-[100vh] lg:h-screen">
            <div className="flex justify-start">
              <button onClick={toggleDrawer} tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                <GrMenu className="w-6 h-6 dark:text-white" />
              </button>

              <div className="w-full hidden lg:flex justify-center items-center lg:mt-2">
                <Link to="/dashboard" className="text-center block">
                  <h1 className="font-prata text-2xl font-bold">Ladiess Bag</h1>
                </Link>
              </div>

              <div className="w-full lg:hidden flex justify-center items-center lg:mt-2">
                <Link to="/dashboard" className="text-center block text-2xl font-semibold font-prata">
                  Ladiess Bag
                </Link>
              </div>
            </div>
            <div className="flex-none hidden lg:block mt-4">
              <ul className="menu-vertical">
                <li>
                  <ActiveLink to="/dashboard" label="Dashboards" icon={MdDashboard} className="nav-link"></ActiveLink>
                </li>

                <li>{isAdmin && <> {adminOptions} </>}</li>
                <li>{isManager && <> {managerOptions} </>}</li>
                <li>{isCustomer && <> {customerOptions} </>}</li>

                <li>
                  <ActiveLink to="/" label="Go To Home" icon={FaHome} className="nav-link"></ActiveLink>
                </li>

                <li>
                  <button
                    onClick={toggleTheme}
                    className="w-full px-5 py-2 mb-1 text-base text-primary hover:bg-slate-300 dark:hover:bg-[#1C2E45] dark:hover:text-blue dark:text-neutral-100 text-start flex justify-start items-center gap-2"
                  >
                    {theme === "dark" ? (
                      <>
                        <div className="flex justify-start items-center">
                          <CiLight className="w-5 h-5 mr-2 inline" />
                          <span>Light Mode</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex justify-start items-center">
                          <MdDarkMode className="w-5 h-5 mr-2 inline" />
                          <span>Dark Mode</span>
                        </div>
                      </>
                    )}
                  </button>
                </li>

                <li>
                  <button
                    onClick={handleLogout}
                    className="w-full px-5 py-2 mb-1 text-base text-primary hover:bg-slate-300 dark:hover:bg-[#1C2E45] dark:hover:text-blue dark:text-neutral-100 text-start flex justify-start items-center gap-2"
                  >
                    <CgLogOut className="w-5 h-5 inline"></CgLogOut> Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className="lg:w-10/12 bg-slate-100 text-slate-800 dark:bg-[#0F1824] dark:text-slate-50">
            <div className="overflow-y-auto max-h-[100vh] p-3 md:p-4 lg:p-5">
              <Outlet />
              <BottomNavbar></BottomNavbar>
            </div>
          </div>
        </div>

        {/* Side Drawer */}
        {isDrawerOpen && (
          <div className="fixed left-0 top-0 w-[70vw] h-screen bg-gray-100 dark:bg-[#132337] z-[1001] shadow-lg overflow-y-auto transition-all duration-300 ease-in-out">
            <div className="flex justify-between items-center px-2.5 pt-5 pb-2.5">
              <Link
                to="/"
                className="flex justify-start items-center gap-2 text-2xl font-bold text-slate-800 dark:text-slate-50 font-prata"
              >
                Ladiess Bag
              </Link>

              <button
                onClick={toggleDrawer}
                className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 transition"
                aria-label="Close Menu"
              >
                <RxCross2 className="text-2xl text-gray-800 dark:text-gray-100" />
              </button>
            </div>

            <ul className="overflow-y-auto">
              <li onClick={toggleDrawer}>
                <ActiveLink to="/dashboard" label="Dashboards" icon={MdDashboard} className="nav-link"></ActiveLink>
              </li>

              {isAdmin && <li onClick={toggleDrawer}> {adminOptions} </li>}
              {isManager && <li onClick={toggleDrawer}> {managerOptions} </li>}
              {isCustomer && <li onClick={toggleDrawer}> {customerOptions} </li>}

              <li>
                <ActiveLink to="/" label="Go To Home" icon={FaHome} className="nav-link"></ActiveLink>
              </li>

              <li>
                <button
                  onClick={toggleTheme}
                  className="w-full px-5 py-2 mb-1 text-base text-primary hover:bg-slate-300 dark:hover:bg-[#1C2E45] dark:hover:text-blue dark:text-neutral-100 text-start flex justify-start items-center gap-2"
                >
                  {theme === "dark" ? (
                    <>
                      <div className="flex justify-start items-center">
                        <CiLight className="w-5 h-5 mr-2 inline" />
                        <span>Light Mode</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-start items-center">
                        <MdDarkMode className="w-5 h-5 mr-2 inline" />
                        <span>Dark Mode</span>
                      </div>
                    </>
                  )}
                </button>
              </li>

              <li>
                <button
                  onClick={handleLogout}
                  className="w-full px-5 py-2 mb-1 text-base text-primary hover:bg-slate-300 dark:hover:bg-[#1C2E45] dark:hover:text-blue dark:text-neutral-100 text-start flex justify-start items-center gap-2"
                >
                  <CgLogOut className="w-5 h-5 inline"></CgLogOut> Logout
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardLayout;
