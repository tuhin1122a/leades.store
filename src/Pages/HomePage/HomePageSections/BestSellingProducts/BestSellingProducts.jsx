// Import necessary dependencies
import { IoIosArrowRoundBack, IoIosArrowRoundForward } from "react-icons/io";
import { useEffect, useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import ProductCard from "../../HomePageCard/ProductCard/ProductCard";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const BestSellingProducts = () => {
  const [isBackButtonActive, setIsBackButtonActive] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const {
    isPending,
    data: bestSellingProducts,
    refetch,
  } = useQuery({
    queryKey: ["bestSellingProducts"],
    queryFn: async () => {
      const res = await axios.get(`${import.meta.env.VITE_SERVER}/products`, {
        params: { productType: "Best Selling" },
      });

      return res?.data && res?.data?.data;
    },
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    refetch();
  }, [refetch]);

  const activateBackButton = () => {
    setIsBackButtonActive(true);
  };

  const activateForwardButton = () => {
    setIsBackButtonActive(false);
  };

  const handleFavoriteClick = (productId) => {
    setFavorites((prevFavorites) =>
      prevFavorites.includes(productId) ? prevFavorites.filter((id) => id !== productId) : [...prevFavorites, productId]
    );
  };

  const [sliderRef, slider] = useKeenSlider({
    breakpoints: {
      "(min-width: 350px)": {
        slides: { perView: 2, spacing: 10 },
      },
      "(min-width: 768px)": {
        slides: { perView: 3, spacing: 15 },
      },
      "(min-width: 1024px)": {
        slides: { perView: 5, spacing: 20 },
      },
    },
    slides: { perView: 1 },
  });

  if (isPending) {
    return (
      <div className="h-screen flex justify-center items-center">
        <span className="loading loading-bars loading-md"></span>
      </div>
    );
  }

  return (
    <div id="best_selling_products" className="lg:w-[1200px] lg:mx-auto px-2.5 md:px-5 lg:px-0 my-5 md:my-8 lg:my-10">
      {/* Title of this section */}
      <div className="relative flex flex-row items-center justify-between mb-5 md:mb-8 lg:mb-10 text-neutral-900 dark:text-neutral-50">
        <h2 className="font-primary text-2xl md:text-3xl lg:text-4xl font-semibold">
          Best Selling Products<span>! </span>
        </h2>

        <div className="mt-4 flex justify-end sm:ml-2 sm:mt-0 flex-shrink-0">
          <div className="NextPrev relative flex items-center text-slate-500 dark:text-slate-50">
            <button
              onClick={() => slider.current?.prev()}
              onMouseEnter={activateBackButton}
              onFocus={activateBackButton}
              className={`w-10 h-10 mr-2 rounded-full flex items-center justify-center ${
                isBackButtonActive ? "border-2 border-slate-200 dark:border-slate-600" : ""
              }`}
            >
              <IoIosArrowRoundBack className="w-5 h-5"></IoIosArrowRoundBack>
            </button>
            <button
              onClick={() => slider.current?.next()}
              onMouseEnter={activateForwardButton}
              onFocus={activateForwardButton}
              className={`w-10 h-10 rounded-full flex items-center justify-center ${
                !isBackButtonActive ? "border-2 border-slate-200 dark:border-slate-600" : ""
              }`}
            >
              <IoIosArrowRoundForward className="w-5 h-5"></IoIosArrowRoundForward>
            </button>
          </div>
        </div>
      </div>

      {/* Slider of this section */}
      <div>
        <div ref={sliderRef} className="keen-slider">
          {bestSellingProducts?.map((product) => (
            <div key={product._id} className="keen-slider__slide">
              <ProductCard
                id={product?._id}
                product={product}
                handleFavoriteClick={handleFavoriteClick}
                favorites={favorites}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BestSellingProducts;
