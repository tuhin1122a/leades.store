import { FaBabyCarriage } from "react-icons/fa";
import { FaKitchenSet } from "react-icons/fa6";
import { MdBathtub } from "react-icons/md";
import { GiGoldBar } from "react-icons/gi";
import { BiSolidShoppingBags } from "react-icons/bi";
import { MdElectricalServices } from "react-icons/md";

const PopularCategory = () => {
  return (
    <div className="lg:w-[1200px] lg:mx-auto px-2.5 md:px-5 lg:px-0 py-5 md:py-8 lg:py-10 border-t border-b border-slate-200 dark:border-slate-700">
      {/* Title of this section */}
      <div className="relative mb-5 md:mb-8 lg:mb-10 text-center text-neutral-900 dark:text-neutral-50">
        <h2 className="font-primary text-2xl md:text-3xl lg:text-4xl font-semibold">
          Popular Categories<span>! </span>
        </h2>
      </div>

      {/* Section details */}

      <div className="grid grid-cols-2 md:col-span-3 lg:grid-cols-6 gap-3 md:gap-5">
        <div className="py-5 md:py-7 flex flex-col justify-center items-center bg-slate-50 hover:bg-[#0DA487] dark:bg-[#132337] dark:hover:bg-[#0DA487] group border-2 border-[#0DA487] dark:border-slate-700 rounded-md transition duration-300 ease-in-out hover:text-slate-50">
          <BiSolidShoppingBags className="w-10 h-10 text-[#0DA487] group-hover:text-slate-50 md:w-12 md:h-12 lg:w-14 lg:h-14 mb-2"></BiSolidShoppingBags>
          <p className="text-base font-semibold">Bag Items</p>
        </div>
        <div className="py-5 md:py-7 flex flex-col justify-center items-center bg-slate-50 hover:bg-[#0DA487] dark:bg-[#132337] dark:hover:bg-[#0DA487] group border-2 border-[#0DA487] dark:border-slate-700 rounded-md transition duration-300 ease-in-out hover:text-slate-50">
          <GiGoldBar className="w-10 h-10 text-[#0DA487] group-hover:text-slate-50 md:w-12 md:h-12 lg:w-14 lg:h-14 mb-2"></GiGoldBar>
          <p className="text-base font-semibold">Cosmetic & Organiser</p>
        </div>
        <div className="py-5 md:py-7 flex flex-col justify-center items-center bg-slate-50 hover:bg-[#0DA487] dark:bg-[#132337] dark:hover:bg-[#0DA487] group border-2 border-[#0DA487] dark:border-slate-700 rounded-md transition duration-300 ease-in-out hover:text-slate-50">
          <MdBathtub className="w-10 h-10 text-[#0DA487] group-hover:text-slate-50 md:w-12 md:h-12 lg:w-14 lg:h-14 mb-2"></MdBathtub>
          <p className="text-base font-semibold">Bathroom Accessories</p>
        </div>
        <div className="py-5 md:py-7 flex flex-col justify-center items-center bg-slate-50 hover:bg-[#0DA487] dark:bg-[#132337] dark:hover:bg-[#0DA487] group border-2 border-[#0DA487] dark:border-slate-700 rounded-md transition duration-300 ease-in-out hover:text-slate-50">
          <MdElectricalServices className="w-10 h-10 text-[#0DA487] group-hover:text-slate-50 md:w-12 md:h-12 lg:w-14 lg:h-14 mb-2"></MdElectricalServices>
          <p className="text-base font-semibold">Electronics Items</p>
        </div>
        <div className="py-5 md:py-7 flex flex-col justify-center items-center bg-slate-50 hover:bg-[#0DA487] dark:bg-[#132337] dark:hover:bg-[#0DA487] group border-2 border-[#0DA487] dark:border-slate-700 rounded-md transition duration-300 ease-in-out hover:text-slate-50">
          <FaKitchenSet className="w-10 h-10 text-[#0DA487] group-hover:text-slate-50 md:w-12 md:h-12 lg:w-14 lg:h-14 mb-2"></FaKitchenSet>
          <p className="text-base font-semibold">Kitchen & Cooking</p>
        </div>
        <div className="py-5 md:py-7 flex flex-col justify-center items-center bg-slate-50 hover:bg-[#0DA487] dark:bg-[#132337] dark:hover:bg-[#0DA487] group border-2 border-[#0DA487] dark:border-slate-700 rounded-md transition duration-300 ease-in-out hover:text-slate-50">
          <FaBabyCarriage className="w-10 h-10 text-[#0DA487] group-hover:text-slate-50 md:w-12 md:h-12 lg:w-14 lg:h-14 mb-2"></FaBabyCarriage>
          <p className="text-base font-semibold">Baby and Kids</p>
        </div>
      </div>
    </div>
  );
};

export default PopularCategory;
