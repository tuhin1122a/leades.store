import { Link } from "react-router-dom";

import watch from "../../../../assets/Categories/watch.png";
import wallet from "../../../../assets/Categories/wallet.png";
import shoes from "../../../../assets/Categories/shoes.png";
import luggage from "../../../../assets/Categories/luggage.png";
import clothes from "../../../../assets/Categories/clothes.png";
import bags from "../../../../assets/Categories/bags.png";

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
        {/* BAGS COLLECTIONS */}
        <Link
          to={`/category/product-category/BAGS COLLECTIONS`}
          className="py-5 md:py-7 flex flex-col justify-center items-center bg-slate-50 hover:bg-[#0DA487] dark:bg-[#132337] dark:hover:bg-[#0DA487] group border-2 border-[#0DA487] dark:border-slate-700 rounded-md transition duration-300 ease-in-out hover:text-slate-50"
        >
          <div className="w-20 h-20 mb-2">
            <img src={bags} alt="Bags" className="w-[80px] h-[80px] object-contain" />
          </div>
          <p className="text-xs font-medium">BAGS COLLECTIONS</p>
        </Link>

        {/* SHOES COLLECTIONS */}
        <Link
          to={`/category/product-category/SHOES COLLECTIONS`}
          className="py-5 md:py-7 flex flex-col justify-center items-center bg-slate-50 hover:bg-[#0DA487] dark:bg-[#132337] dark:hover:bg-[#0DA487] group border-2 border-[#0DA487] dark:border-slate-700 rounded-md transition duration-300 ease-in-out hover:text-slate-50"
        >
          <div className="w-20 h-20 mb-2">
            <img src={shoes} alt="Shoes" className="w-[80px] h-[80px] object-contain" />
          </div>
          <p className="text-xs font-medium">SHOES COLLECTIONS</p>
        </Link>

        {/* WALLET & CARDHOLDERS */}
        <Link
          to={`/category/product-category/WALLET & CARDHOLDERS`}
          className="py-5 md:py-7 flex flex-col justify-center items-center bg-slate-50 hover:bg-[#0DA487] dark:bg-[#132337] dark:hover:bg-[#0DA487] group border-2 border-[#0DA487] dark:border-slate-700 rounded-md transition duration-300 ease-in-out hover:text-slate-50"
        >
          <div className="w-20 h-20 mb-2">
            <img src={wallet} alt="Wallet" className="w-[80px] h-[80px] object-contain" />
          </div>
          <p className="text-xs font-medium">WALLET & CARDHOLDERS</p>
        </Link>

        {/* LUGGAGE COLLECTIONS */}
        <Link
          to={`/category/product-category/LUGGAGE COLLECTIONS`}
          className="py-5 md:py-7 flex flex-col justify-center items-center bg-slate-50 hover:bg-[#0DA487] dark:bg-[#132337] dark:hover:bg-[#0DA487] group border-2 border-[#0DA487] dark:border-slate-700 rounded-md transition duration-300 ease-in-out hover:text-slate-50"
        >
          <div className="w-20 h-20 mb-2">
            <img src={luggage} alt="Luggage" className="w-[80px] h-[80px] object-contain" />
          </div>
          <p className="text-xs font-medium">LUGGAGE COLLECTIONS</p>
        </Link>

        {/* WATCH COLLECTIONS */}
        <Link
          to={`/category/product-category/WATCH COLLECTIONS`}
          className="py-5 md:py-7 flex flex-col justify-center items-center bg-slate-50 hover:bg-[#0DA487] dark:bg-[#132337] dark:hover:bg-[#0DA487] group border-2 border-[#0DA487] dark:border-slate-700 rounded-md transition duration-300 ease-in-out hover:text-slate-50"
        >
          <div className="w-20 h-20 mb-2">
            <img src={watch} alt="Watch" className="w-[80px] h-[80px] object-contain" />
          </div>
          <p className="text-xs font-medium">WATCH COLLECTIONS</p>
        </Link>

        {/* CLOTHES COLLECTIONS */}
        <Link
          to={`/category/product-category/CLOTHES COLLECTIONS`}
          className="py-5 md:py-7 flex flex-col justify-center items-center bg-slate-50 hover:bg-[#0DA487] dark:bg-[#132337] dark:hover:bg-[#0DA487] group border-2 border-[#0DA487] dark:border-slate-700 rounded-md transition duration-300 ease-in-out hover:text-slate-50"
        >
          <div className="w-20 h-20 mb-2">
            <img src={clothes} alt="Clothes" className="w-[80px] h-[80px] object-contain" />
          </div>
          <p className="text-xs font-medium">CLOTHES COLLECTIONS</p>
        </Link>
      </div>
    </div>
  );
};

export default PopularCategory;
