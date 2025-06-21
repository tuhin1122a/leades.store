/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { IoIosArrowForward } from "react-icons/io";
import { useEffect, useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import "./TopBanner.css";
import { FaFilter } from "react-icons/fa";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const TopBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [sliders, setSliders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (sliders) {
      setLoading(false);
    }
  }, [sliders]);

  useEffect(() => {
    const fetchSliders = async () => {
      setLoading(true); // Set loading to true before fetching data
      try {
        const response = await fetch(`${import.meta.env.VITE_SERVER}/getSliders`);
        const data = await response.json();
        setSliders(data);
      } catch (error) {
        console.error("Error fetching slide data:", error);
        setLoading(false); // Set loading to false if there's an error
      }
    };

    fetchSliders();
  }, []);

  const [sliderRef, instanceRef] = useKeenSlider(
    {
      loop: true,
      initial: 0,
      slideChanged(slider) {
        setCurrentSlide(slider.track.details.rel);
      },
      created() {
        setLoaded(true);
      },
    },
    [
      (slider) => {
        let timeout;
        let mouseOver = false;
        function clearNextTimeout() {
          clearTimeout(timeout);
        }
        function nextTimeout() {
          clearTimeout(timeout);
          if (mouseOver) return;
          timeout = setTimeout(() => {
            slider?.next();
          }, 2000);
        }
        slider.on("created", () => {
          slider.container.addEventListener("mouseover", () => {
            mouseOver = true;
            clearNextTimeout();
          });
          slider.container.addEventListener("mouseout", () => {
            mouseOver = false;
            nextTimeout();
          });
          nextTimeout();
        });
        slider.on("dragStarted", clearNextTimeout);
        slider.on("animationEnded", nextTimeout);
        slider.on("updated", nextTimeout);
      },
    ]
  );

  const toggleDropdown = (category) => {
    setActiveCategory(category); // Set the active category when toggling the dropdown
    setShowDropdown((prevShowDropdown) => !prevShowDropdown);
  };

  const handleMouseEnterToCategory = (category) => {
    if (!showDropdown || activeCategory !== category) {
      // Check if the category is different
      setActiveCategory(category);
      setShowDropdown(true);
    }
  };

  const handleMouseLeaveFromParent = () => {
    setShowDropdown(false);
    setActiveCategory(null);
  };

  const handleCategoryClick = (category) => {
    if (activeCategory === category) {
      setShowDropdown((prevShowDropdown) => !prevShowDropdown);
    } else {
      setActiveCategory(category);
      setShowDropdown(true);
    }
  };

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

  // Define your updated category subcategory map
  const categorySubCategoryMap = {
    "Women Items": [
      "Jewelry",
      "Bags",
      "Clothing",
      "Cosmetics",
      "Shoes",
      "Accessories",
      "Watches",
      "Sportswear",
      "Swimwear",
      "Lingerie",
      "New Women Items",
    ],

    "Men Items": [
      "Clothing",
      "Watches",
      "Shoes",
      "Accessories",
      "Sportswear",
      "Grooming",
      "Sunglasses",
      "Bags",
      "Wallets",
      "Belts",
      "New Men Items",
    ],

    "Health and Beauty": [
      "Skincare",
      "Haircare",
      "Makeup",
      "Fragrances",
      "Health Supplements",
      "Personal Care",
      "Beauty Tools",
      "Oral Care",
      "Bath & Body",
      "Men's Grooming",
      "Spa & Relaxation",
    ],

    "Baby and Kids": [
      "Clothing",
      "Diapers",
      "Baby Gear",
      "Feeding",
      "Toys",
      "Health & Safety",
      "Nursery",
      "Baby Care",
      "Gifts",
      "Books",
      "New Baby Items",
    ],

    "Gadget Items": [
      "Smartphones & Accessories",
      "Wearable Technology",
      "Audio & Headphones",
      "Computer Peripherals",
      "Home Automation",
      "Gaming Gadgets",
      "Health & Fitness Gadgets",
      "Photography & Video Gadgets",
      "Travel Gadgets",
      "Novelty Gadgets",
      "Smartphones",
      "Cases & Covers",
      "Screen Protectors",
      "Chargers & Cables",
      "Power Banks",
      "Wireless Earbuds",
      "Over-Ear Headphones",
      "Bluetooth Speakers",
      "Smart Lights",
      "Smart Plugs",
      "Smart Thermostats",
      "Smart Locks",
      "Security Cameras",
      "Voice Assistants",
    ],

    "Kitchen Items": [
      "Cookware",
      "Bakeware",
      "Tableware",
      "Kitchen Storage",
      "Kitchen Tools & Gadgets",
      "Small Appliances",
      "Cutlery",
      "Glassware",
      "Cleaning Supplies",
      "Food Storage",
      "New Kitchen Items",
    ],

    "Bag Items": [
      "Luxury Bags",
      "Vanity Bags",
      "Tote Bags",
      "Clutch Bags",
      "Crossbody Bags",
      "Shoulder Bags",
      "Satchel Bags",
      "School Bags",
      "Barrel Bags",
      "Messenger Bags",
      "Belt Bags",
      "Laptop Bags",
      "Portable Hyperbaric Bags",
      "Gym Bags",
      "Coin Purses",
      "Bermuda Bags",
      "Backpacks",
      "New Bag Items",
    ],

    "Home and Living": [
      "Tools & Hardware",
      "Building Materials",
      "Plumbing",
      "Electrical",
      "Paint & Supplies",
      "Flooring",
      "Lighting",
      "Furniture",
      "Outdoor Living",
      "Home Decor",
      "Others",
    ],

    "Home & Living": [
      "Furniture",
      "Home Decor",
      "Kitchen & Dining",
      "Bedding & Bath",
      "Storage & Organization",
      "Home Appliances",
      "Pet Supplies",
      "Lighting",
      "Outdoor Furniture",
      "Cleaning Supplies",
      "New Home Items",
    ],

    "100 TK Items": [
      "Kitchen Tools",
      "Household Essentials",
      "Stationery",
      "Cleaning Supplies",
      "Personal Care Items",
      "Toys",
      "Gardening Tools",
      "Pet Accessories",
      "Storage Solutions",
      "Decorative Items",
      "New 100 TK Items",
    ],

    "Cosmetics and Accessories": [
      "Face Makeup",
      "Eye Makeup",
      "Lip Makeup",
      "Skincare",
      "Nail Products",
      "Fragrances",
      "Hair Care",
      "Bath & Body",
      "Men’s Grooming",
      "Makeup Tools",
      "Others",
    ],

    "Electronics and Appliances": [
      "Smartphones",
      "Laptops & Computers",
      "Cameras & Photography",
      "Audio & Headphones",
      "Wearable Technology",
      "Kitchen Appliances",
      "Home Appliances",
      "Personal Care Appliances",
      "Health & Fitness Gadgets",
      "Gaming Consoles",
      "Smart Home Devices",
    ],

    "Fashion and Accessories": [
      "Men's Fashion",
      "Women's Fashion",
      "Kids' Fashion",
      "Jewelry",
      "Handbags & Wallets",
      "Watches",
      "Shoes",
      "Accessories",
      "Sunglasses",
      "Hats & Caps",
      "Scarves & Wraps",
    ],
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="lg:w-[1200px] lg:mx-auto px-2.5 md:px-5 lg:px-0 bg-white dark:bg-[#0F1824]">
      {/* Notice section */}

      <div className="text-slate-800 dark:text-slate-50 py-2 px-4 rounded-md">
        <marquee direction="left" behavior="scroll" scrollamount="5">
          <p className="mb-0 text-lg font-semibold">
            বাংলাদেশের অন্যতম বৃহত্তম শপিং প্লাটফর্ম LADIESS BAG এ আপনাকে স্বাগতম!!! কেনাকাটায় থাকছে বিশেষ মূল্যছাড়!!!
            সারাদেশের সকল জেলা,উপজেলা এবং ইউনিয়ন পর্যায়ে থাকছে হোম ডেলিভারি সুবিধা। প্রয়োজনীয় প্রোডাক্ট পেতে আমাদের সাথেই
            থাকুন। হেল্পলাইন ☎ +880 1990-248187
          </p>
        </marquee>
      </div>

      {/* Category, slider and image section */}
      <div className="grid grid-cols-12 relative">
        {/* Left side category part */}
        <div
          className="col-span-12 md:col-span-4 lg:col-span-3 pe-0 md:pe-3 lg:pe-10"
          onMouseLeave={handleMouseLeaveFromParent}
        >
          <div className="border-0 md:border rounded-md dark:border-slate-700 py-1">
            <ul className="list-none pl-0 py-1 md:py-0 hidden md:block md:h-[340px] lg:h-[440px] overflow-hidden overflow-y-auto transition-opacity duration-500 transform translate-y-0 opacity-100">
              {categoryOptions.map((option) => (
                <li
                  key={option?.category}
                  className="md:py-1 lg:py-1.5 md:px-3 transition-transform transform duration-300 hover:translate-x-2 hover:text-blue-500 dark:hover:text-blue-500 hover:bg-gray-100 dark:hover:bg-[#132337] group hover:cursor-pointer text-slate-900 dark:text-slate-50 group-hover:text-[#0099ff] flex justify-between items-center"
                  onClick={() => handleCategoryClick(option?.category)}
                  onMouseEnter={() => handleMouseEnterToCategory(option?.category)}
                >
                  {option?.label} <IoIosArrowForward className="me-1"></IoIosArrowForward>
                </li>
              ))}
            </ul>

            {/* Category part for mobile */}
            {/* <div className="flex-shrink-0 relative block md:hidden mb-5">
              <button
                onClick={toggleDropdown}
                className="relative h-auto inline-flex items-center justify-center rounded-full transition-colors text-sm sm:text-base font-medium pl-4 py-2.5 sm:pl-6 disabled:bg-opacity-90 bg-slate-900 dark:bg-slate-800 dark:text-slate-50 hover:bg-slate-800 text-slate-50 shadow-xl w-full !pr-16 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-6000 dark:focus:ring-offset-0"
              >
                <FaFilter className="w-6 h-6" />
                <span className="block truncate ml-2.5">Show All Category</span>
                <span className="absolute top-1/2 -translate-y-1/2 right-5">
                  {showDropdown ? <FiChevronUp className="w-6 h-6" /> : <FiChevronDown className="w-6 h-6" />}
                </span>
              </button>

              <div>
                {showDropdown && (
                  <div className="absolute w-1/2 z-10 mt-2 bg-white border border-slate-200 dark:border-slate-700 rounded-md dark:bg-[#0F1824] h-[275px] shadow overflow-hidden overflow-y-auto">
                    <ul className="py-1 px-3">
                      {categoryOptions.map((option) => (
                        <li
                          key={option?.category}
                          className="my-1.5 lg:mb-2 md:mb-1.5 lg:py-2 md:py-1.5 lg:ps-3 md:ps-3 transition-transform transform duration-300 hover:translate-x-2 group"
                          onClick={() => handleCategoryClick(option?.category)}
                          onMouseEnter={() => handleMouseEnterToCategory(option?.category)}
                        >
                          <span
                            className={`text-slate-900 dark:text-slate-50 group-hover:text-[#0099ff] hover:cursor-pointer flex justify-between items-center`}
                          >
                            {option?.label} <IoIosArrowForward className="me-1"></IoIosArrowForward>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div> */}
          </div>

          {/* Show here Sub-Category for desktop */}
          <div>
            {showDropdown && activeCategory && (
              <div className="absolute z-40 top-[57px] md:top-[0px] left-[185px] md:left-[230px] lg:left-[260px] w-1/2 md:w-56 lg:w-64 h-[275px] md:h-[350px] lg:h-[450px] border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0F1824] shadow overflow-hidden overflow-y-auto transition-opacity duration-500 transform translate-y-0 opacity-100 rounded-md">
                <ul onMouseLeave={handleMouseLeaveFromParent}>
                  {/* Check if there's an active category and render its sub-categories */}
                  {activeCategory &&
                    categorySubCategoryMap[activeCategory]?.map((subCategory) => (
                      <li
                        key={subCategory}
                        className="border-b dark:border-b-gray-700 py-1 md:py-2 px-3 hover:bg-gray-100 dark:hover:bg-[#132337] dark:hover:text-blue-500"
                      >
                        <Link
                          to={`/category/${subCategory.toLowerCase()}`}
                          state={{ category: activeCategory?.toLowerCase(), subCategory: subCategory.toLowerCase() }}
                          className="block"
                        >
                          {subCategory}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Middle - slider part */}
        <div className="col-span-12 md:col-span-8 lg:col-span-9">
          <div>
            <>
              <div className="navigation-wrapper">
                <div ref={sliderRef} className="keen-slider">
                  {sliders?.map((slider) => (
                    <div key={slider?._id} className="keen-slider__slide">
                      <div>
                        <img
                          src={slider?.image}
                          className="w-full h-[250px] md:h-[350px] lg:h-[450px]"
                          alt="Slider image 1"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                {loaded && instanceRef.current && (
                  <>
                    <Arrow
                      left
                      onClick={(e) => e.stopPropagation() || instanceRef.current?.prev()}
                      disabled={currentSlide === 0}
                    />

                    <Arrow
                      onClick={(e) => e.stopPropagation() || instanceRef.current?.next()}
                      disabled={currentSlide === instanceRef?.current?.track?.details?.slides?.length - 1}
                    />
                  </>
                )}
              </div>
              {loaded && instanceRef.current && (
                <div className="dots">
                  {[...Array(instanceRef?.current?.track?.details?.slides?.length).keys()].map((idx) => {
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          instanceRef.current?.moveToIdx(idx);
                        }}
                        className={"dot" + (currentSlide === idx ? " active" : "")}
                      ></button>
                    );
                  })}
                </div>
              )}
            </>
          </div>
        </div>

        {/* Right side image part */}
        {/* <div className="hidden lg:block md:col-span-12 lg:col-span-2">
          <div className="">
            <img src={right_image_1} alt="right_image_1" className="mb-5 lg:h-[119px] w-full" />
            <img src={right_image_2} alt="right_image_2" className="mb-5 lg:h-[119px] w-full" />
            <img src={right_image_3} alt="right_image_3" className="mb-5 lg:h-[119px] w-full" />
          </div>
        </div> */}
      </div>
    </div>
  );
};

function Arrow(props) {
  const disabled = props.disabled ? " arrow--disabled" : "";
  return (
    <svg
      onClick={props.onClick}
      className={`arrow ${props.left ? "arrow--left" : "arrow--right"} ${disabled}`}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      {props.left && <path d="M16.67 0l2.83 2.829-9.339 9.175 9.339 9.167-2.83 2.829-12.17-11.996z" />}
      {!props.left && <path d="M5 3l3.057-3 11.943 12-11.943 12-3.057-3 9-9z" />}
    </svg>
  );
}

export default TopBanner;
