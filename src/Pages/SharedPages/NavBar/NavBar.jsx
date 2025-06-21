import { Link, useLocation } from "react-router-dom";
import { MdMenu, MdOutlineClose } from "react-icons/md";
import { IoCartOutline } from "react-icons/io5";
import { LuUser2, LuSearch } from "react-icons/lu";
import { CiLight } from "react-icons/ci";
import { MdDarkMode } from "react-icons/md";
import { useQuery } from "@tanstack/react-query";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../Providers/AuthProvider/AuthProvider";
import Swal from "sweetalert2";
import useTheme from "../../../Hooks/useTheme";
import { IoIosArrowForward } from "react-icons/io";
import { AiFillHome } from "react-icons/ai";
import { FaStore, FaTags } from "react-icons/fa";
import { IoMdInformationCircle } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";

const NavBar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [activeTab, setActiveTab] = useState("Menu");
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const { user, logOut } = useContext(AuthContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_SERVER}/products`);
        if (response.ok) {
          const data = await response.json();
          setProducts(data?.data);
        } else {
          console.error("Error fetching products");
        }
      } catch (error) {
        console.error("Error:", error);
      }
    };

    fetchProducts();
  }, []);

  const { data: cart = [] } = useQuery({
    queryKey: ["cartProducts"],
    queryFn: async () => {
      const res = await localStorage.getItem("cartProducts");
      return res ? JSON.parse(res) : [];
    },
  });

  const handleSearch = (e) => {
    const query = e?.target?.value?.toLowerCase();
    setSearchQuery(query);

    // Filter products based on search query
    const filtered = products?.filter((product) => product?.name?.toLowerCase().includes(query));
    setFilteredProducts(filtered.slice(0, 10)); // Show only the first 10 matching products
  };

  // Function to handle click on a product name
  const handleClickProductName = () => {
    // Clear the search query state when a product name is clicked
    setSearchQuery("");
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

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  // Check screen size on mount and update accordingly
  useEffect(() => {
    const handleResize = () => {
      setIsSearchOpen(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Check scroll position on mount and update isAtTop accordingly
  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY === 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Update isSearchOpen when the route changes
  useEffect(() => {
    setIsSearchOpen(window.innerWidth <= 768 && location.pathname === "/");
  }, [location.pathname]);

  const navItems = [
    {
      label: "Home",
      to: "/",
      Icon: <AiFillHome />,
    },
    {
      label: "Shops",
      to: "/shop",
      Icon: <FaStore />,
    },
    {
      label: "Offers",
      to: "/category/offer-category",
      Icon: <FaTags />,
    },
    {
      label: "About us",
      to: "/about-us",
      Icon: <IoMdInformationCircle />,
    },
  ];

  const categoryOptions = [
    { category: "Women Items", label: "Women Items" },
    { category: "Men Items", label: "Men Items" },
    { category: "Health and Beauty", label: "Health and Beauty" },
    { category: "Baby and Kids", label: "Baby and Kids" },
    { category: "Gadget Items", label: "Gadget Items" },
    { category: "Kitchen Items", label: "Kitchen Items" },
    { category: "Bag Items", label: "Bag Items" },
    { category: "Home and Living", label: "Home and Living" },
    { category: "100 TK Items", label: "100 TK Items" },
    { category: "Cosmetics and Accessories", label: "Cosmetics and Accessories" },
    { category: "Electronics and Appliances", label: "Electronics and Appliances" },
    { category: "Fashion and Accessories", label: "Fashion and Accessories" },
  ];

  const [theme, toggleTheme] = useTheme();

  return (
    <div className={`sticky top-0 w-full z-[1000]`}>
      <div className="bg-[#0DA487] dark:bg-[#132337] text-slate-50 py-2">
        <div className="w-full lg:w-[1200px] mx-auto">
          <div className="relative z-10">
            <div className="container mx-auto">
              <div className={`grid grid-cols-12 ${isAtTop && isSearchOpen ? "h-28" : "h-20"} md:h-28  lg:h-20`}>
                {/* Dropdown icon and navbar icon for small and medium devices */}
                <div className="col-span-2 lg:hidden order-1 flex lg:justify-start items-center">
                  <div className="dropdown w-full">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden" onClick={toggleDropdown}>
                      {isDropdownOpen ? <MdOutlineClose className="w-6 h-6" /> : <MdMenu className="w-6 h-6" />}
                    </div>
                  </div>
                </div>

                {/* Name part */}
                <div className="col-span-8 lg:col-span-3 order-2 lg:order-1 flex justify-center lg:justify-start items-center">
                  <Link
                    to="/"
                    className="flex justify-start items-center gap-2 text-2xl lg:text-3xl font-bold text-slate-50 font-primary"
                  >
                    LADIESS BAG
                  </Link>
                </div>

                {isSearchOpen ? (
                  <>
                    {/* Search input field */}
                    <div
                      className={`${
                        isAtTop || window.innerWidth >= 768 ? "visible" : "hidden"
                      } lg:h-20 col-span-12 order-4 lg:col-span-6 lg:order-2 flex justify-center items-center mx-5 md:mx-5 lg:mx-0`}
                    >
                      <div className="relative flex items-center w-full">
                        <input
                          type="text"
                          placeholder="Search..."
                          className="w-full p-2 mt-3 border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#0F1824] rounded-md text-slate-800 dark:text-slate-50 font-primary text-base focus:outline-none"
                          value={searchQuery}
                          onChange={handleSearch}
                        />
                        <button className="absolute right-0 top-5 mr-2" onClick={toggleSearch}>
                          <MdOutlineClose className="text-slate-800 w-5 h-5 hidden lg:block" />
                        </button>
                      </div>
                    </div>

                    {/* Display filtered products */}
                    <div
                      className={`${
                        isAtTop || window.innerWidth >= 768 ? "visible" : "hidden"
                      } col-span-12 order-4 flex justify-center items-center`}
                    >
                      {searchQuery && (
                        <div className="absolute z-10 bg-white top-28 md:-top-5 lg:top-20 rounded-md shadow-lg md:w-full lg:w-1/2 mx-5 md:mx-5 lg:mx-0">
                          {filteredProducts.map((product) => (
                            <div
                              key={product?._id}
                              className="p-2 text-slate-800 hover:underline hover:text-blue-500"
                              onClick={handleClickProductName}
                            >
                              <Link to={`/product-details/${product?._id}`}>{product?.name}</Link>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    {/* Navbar items for largest devices */}
                    <div className="hidden lg:col-span-6 lg:order-2  lg:flex justify-center items-center mx-4">
                      <ul className="flex items-center">
                        {navItems?.map((item, index) => (
                          <li key={index} className="menu-item flex-shrink-0">
                            <div className="h-20 flex-shrink-0 flex items-center">
                              <Link
                                to={item.to}
                                className="inline-flex items-center text-sm lg:text-[15px] font-medium text-slate-50 dark:text-slate-50 dark:hover:bg-slate-900 py-2.5 px-4 xl:px-5 rounded-full hover:text-slate-900 dark:hover:text-slate-50 hover:bg-slate-100 uppercase transition-colors duration-300"
                              >
                                {item?.label}
                              </Link>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}

                {/* Search icon, card icon and user authentication icon */}
                <div className="col-span-2 order-3 lg:col-span-3 lg:order-3 flex-1 flex items-center justify-end lg:gap-5 dark:text-slate-50">
                  <div className="">
                    <button
                      className={` ${
                        isSearchOpen
                          ? "hidden"
                          : "hidden lg:flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full dark:text-slate-50 hover:bg-slate-800 dark:hover:text-slate-800 dark:hover:bg-slate-50 focus:outline-none transition-colors duration-300"
                      }`}
                      onClick={toggleSearch}
                    >
                      <LuSearch className="w-6 h-5" />
                    </button>
                  </div>

                  <div className="relative">
                    <button
                      className="
                  w-10 h-10 sm:w-12 sm:h-12 rounded-full dark:text-slate-50 hover:bg-slate-800 dark:hover:text-slate-800 dark:hover:bg-slate-50 focus:outline-none flex items-center justify-center transition-colors duration-300"
                      type="button"
                    >
                      <div className="w-3.5 h-3.5 flex items-center justify-center bg-[#0DA487]-500 absolute top-1.5 right-1.5 rounded-full text-[10px] leading-none text-white font-medium">
                        <span className="mt-[1px] bg-blue-500 p-1 rounded-full">{cart.length}</span>
                      </div>
                      <Link to="/cart">
                        <IoCartOutline className="w-6 h-6" />
                      </Link>
                    </button>
                  </div>

                  <div>
                    <div className="dropdown dropdown-bottom dropdown-end">
                      <div
                        tabIndex={0}
                        role="button"
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full dark:text-slate-50 hover:bg-slate-800 dark:hover:text-slate-800 dark:hover:bg-slate-50 focus:outline-none transition-colors duration-300 flex items-center justify-center"
                        type="button"
                      >
                        <LuUser2 className="w-6 h-6" />
                      </div>
                      <ul
                        tabIndex={0}
                        className="dropdown-content bg-[#0DA487] dark:bg-slate-900 z-[1] grid grid-cols-1 gap-3 p-3 shadow rounded-md w-52"
                      >
                        <li>
                          {user ? (
                            <>
                              <Link to="/dashboard">
                                <button className="w-full py-2 px-3 rounded-md text-start bg-teal-700 dark:bg-slate-800 text-sm">
                                  Dashboard
                                </button>
                              </Link>
                            </>
                          ) : (
                            <></>
                          )}
                        </li>
                        <li>
                          {user ? (
                            <>
                              <button
                                className="w-full py-2 px-3 rounded-md text-start bg-teal-700 dark:bg-slate-800 text-sm"
                                onClick={handleLogout}
                              >
                                Logout
                              </button>
                            </>
                          ) : (
                            <>
                              <Link to="authentication/register">
                                <button className="w-full py-2 px-3 rounded-md text-start bg-teal-700 dark:bg-slate-800 text-sm">
                                  Register / Login
                                </button>
                              </Link>
                            </>
                          )}
                        </li>
                        <li>
                          <button
                            onClick={toggleTheme}
                            className="w-full py-2 px-3 rounded-md text-start dark:bg-slate-800 bg-teal-700 text-sm text-slate-50 dark:text-slate-50 font-secondary"
                          >
                            {theme === "dark" ? (
                              <>
                                <div className="flex justify-start items-center">
                                  <CiLight size={20} className="mr-2 inline" />
                                  <span>Light Mode</span>
                                </div>
                              </>
                            ) : (
                              <>
                                <div className="flex justify-start items-center">
                                  <MdDarkMode size={20} className="mr-2 inline" />
                                  <span>Dark Mode</span>
                                </div>
                              </>
                            )}
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isDropdownOpen && (
        <div className="fixed left-0 top-0 w-[70vw] h-screen bg-gray-100 dark:bg-[#132337] z-[1001] shadow-lg overflow-y-auto transition-all duration-300 ease-in-out">
          <div className="flex justify-between items-center px-2.5 pt-5 pb-2.5">
            <Link
              to="/"
              className="flex justify-start items-center gap-2 text-2xl font-bold text-slate-800 dark:text-slate-50 font-primary"
            >
              LADIESS BAG
            </Link>

            <button
              onClick={toggleDropdown}
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 transition"
              aria-label="Close Menu"
            >
              <RxCross2 className="text-2xl text-gray-800 dark:text-gray-100" />
            </button>
          </div>
          {/* Header buttons */}
          <div className="flex justify-between items-center mt-2.5 border-b border-gray-300 dark:border-gray-700">
            <button
              onClick={() => setActiveTab("Menu")}
              className={`w-1/2 py-2.5 rounded-md font-semibold transition duration-200 ${
                activeTab === "Menu"
                  ? "bg-primary dark:bg-dark text-black dark:text-white"
                  : "text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              Menu
            </button>
            <button
              onClick={() => setActiveTab("Categories")}
              className={`w-1/2 py-2.5 rounded-md font-semibold transition duration-200 ${
                activeTab === "Categories"
                  ? "bg-primary dark:bg-dark text-black dark:text-white"
                  : "text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              Categories
            </button>
          </div>

          {/* Categories */}
          {activeTab === "Categories" && (
            <ul className="p-4 space-y-2">
              {categoryOptions.map((option) => (
                <li
                  key={option?.category}
                  onClick={toggleDropdown}
                  className="py-2 rounded-md cursor-pointer text-sm text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                >
                  <Link to={`/category/product-category/${option?.category}`} className="flex justify-between items-center">
                    {option?.category}
                    <IoIosArrowForward className="text-base" />
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {/* Menu */}
          {activeTab === "Menu" && (
            <ul className="p-4 space-y-2">
              {navItems.map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.to}
                    onClick={toggleDropdown}
                    className="py-2 rounded-md text-base text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition flex items-center gap-2"
                  >
                    {item.Icon}
                    {item?.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default NavBar;
