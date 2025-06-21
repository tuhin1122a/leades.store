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

const DashboardLayout = () => {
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

  const customerOptions = (
    <>
      <ActiveLink to="/dashboard/activeOrders" label="Active Order" icon={FcOk} className="nav-link" />

      <ActiveLink to="/dashboard/myShopping" label="My Shopping" icon={FaShoppingBasket} className="nav-link" />

      <ActiveLink to="/dashboard/myCancellations" label="My Cancellations" icon={FcCancel} className="nav-link" />

      <ActiveLink to="/dashboard/myReturn" label="My Return" icon={TbTruckReturn} className="nav-link" />
    </>
  );

  const [isAdmin] = useAdmin();
  const [isCustomer] = useCustomer();

  const [theme, toggleTheme] = useTheme();

  return (
    <div className="font-secondary min-h-screen">
      <ScrollToTop></ScrollToTop>
      <div className="hidden lg:block"></div>
      <div className="drawer">
        <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content lg:flex">
          <div className="w-full lg:w-2/12 bg-white dark:bg-[#132337] overflow-y-auto max-h-[100vh] lg:h-screen">
            <div className="flex justify-start">
              <div className="flex-none lg:hidden">
                <label htmlFor="my-drawer-3" className="btn btn-square btn-ghost">
                  <GrMenu className="w-6 h-6 dark:text-white" />
                </label>
              </div>

              <div className="w-full hidden lg:flex justify-center items-center lg:mt-2">
                <Link to="/dashboard" className="text-center block">
                  <h1 className="font-primary text-2xl font-bold">LADIESS BAG</h1>
                </Link>
              </div>

              <div className="w-full lg:hidden flex justify-center items-center lg:mt-2">
                <Link to="/dashboard" className="text-center block text-2xl font-semibold">
                  LADIESS BAG
                </Link>
              </div>
            </div>
            <div className="flex-none hidden lg:block mt-4">
              <ul className="menu-vertical">
                <li>
                  <ActiveLink to="/dashboard" label="Dashboards" icon={MdDashboard} className="nav-link"></ActiveLink>
                </li>

                <li>{isAdmin ? <> {adminOptions} </> : <></>}</li>
                <li>{isCustomer ? <> {customerOptions} </> : <></>}</li>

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
        <div className="drawer-side">
          <label htmlFor="my-drawer-3" className="drawer-overlay overflow-x-auto max-h-[100vh]"></label>
          <ul className="p-4 w-2/3 md:w-1/3 max-h-screen bg-white dark:bg-[#132337] grid grid-cols-1 overflow-y-auto">
            <li>
              <ActiveLink to="/dashboard" label="Dashboards" icon={MdDashboard} className="nav-link"></ActiveLink>
            </li>

            <li>{isAdmin ? <> {adminOptions} </> : <></>}</li>
            <li> {isCustomer ? <> {customerOptions} </> : <></>}</li>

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
          </ul>
        </div>
      </div>
      <div>{/* Footer position [if need] */}</div>
    </div>
  );
};

export default DashboardLayout;
