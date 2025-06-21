/* eslint-disable react/no-unescaped-entities */
import { Link } from "react-router-dom";
import bg_image_one from "../../assets/about/bg-image-one.png";
import bg_image_two from "../../assets/about/bg_image_two.png";
import aboutUsImage from "../../assets/about/why-our-agency.png";
import { FaHome } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";

const AboutUs = () => {
  return (
    <div className="bg-white text-slate-800 dark:bg-[#0F1824] dark:text-slate-50">
      <div className="lg:w-[1200px] lg:mx-auto px-2.5 md:px-5 lg:px-0 py-2.5 md:py-3.5 lg:py-5 font-primary">
        <div className="mb-10 md:mb-14 lg:mb-16">
          <h1 className="text-3xl md:text-4xl font-semibold text-primary dark:text-neutral-100">About Us</h1>
          <div className="mt-3 md:mt-5">
            <span className="border px-5 py-2 rounded-sm text-lg font-medium inline-flex items-center space-x-2">
              <Link
                to="/"
                className="flex justify-center items-center gap-2 dark:text-neutral-300 dark:hover:text-blue-500 hover:text-blue-500"
              >
                <FaHome className="" />
                <span>Home</span>
              </Link>
              <IoIosArrowForward className="" />
              <Link to="/about-us">
                <span className="text-blue-500">About Us</span>
              </Link>
            </span>
          </div>
        </div>

        <div
          className="bg-cover bg-center"
          style={{
            backgroundImage: `url(${bg_image_one}), url(${bg_image_two}), linear-gradient(90deg, #042F2E 0, #115E59 51%, #042F2E)`,
          }}
        >
          <div className="lg:w-[1200px] lg:mx-auto px-5 lg:px-0 py-10 md:py-14 lg:py-16 font-primary text-white">
            <div className="grid grid-cols-12 md:gap-10">
              <div className="col-span-12 lg:col-span-6 flex items-center">
                <img src={aboutUsImage} alt="About our agency?" className="img-fluid woa-image" />
              </div>
              <div className="col-span-12 lg:col-span-6">
                <h3 className="text-xl mb-3">
                  <span className="border-b-2 lg:border-b-4 border-blue pb-1">About Us</span>
                </h3>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-3 font-primary">
                  A Trusted LADIESS BAG Hub For Imported Quality Products
                </h2>
                <p className="text-xl mb-8 font-secondary">
                  Welcome to LADIESS BAG, where your satisfaction is our top priority. We specialize in offering a wide array of
                  high-quality imported products that cater to all your needs. Our collection is carefully curated to ensure
                  that you receive only the best, whether you're looking for electronics, fashion, home goods, or more. As a
                  trusted and friendly e-commerce hub, we pride ourselves on our exceptional customer service and commitment
                  to quality. Shop with confidence at LADIESS BAG, where every purchase promises reliability, value, and a
                  delightful shopping experience. Join our growing community of satisfied customers and discover the
                  difference with LADIESS BAG today!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
