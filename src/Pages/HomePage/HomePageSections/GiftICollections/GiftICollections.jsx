import { useEffect, useState } from "react";
import ProductCard from "../../HomePageCard/ProductCard/ProductCard";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const GiftICollections = () => {
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [displayedProducts, setDisplayedProducts] = useState([]);

  const {
    isPending,
    data: hundredTakaProducts,
    refetch,
  } = useQuery({
    queryKey: ["giftICollections"],
    queryFn: async () => {
      const res = await axios.get(`${import.meta.env.VITE_SERVER}/products`, {
        params: { category: "GIFTS COLLECTIONS" },
      });

      return res?.data && res?.data?.data;
    },
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    refetch();
  }, [refetch]);

  const handleFavoriteClick = (productId) => {
    setFavorites((prevFavorites) =>
      prevFavorites.includes(productId) ? prevFavorites.filter((id) => id !== productId) : [...prevFavorites, productId]
    );
  };

  useEffect(() => {
    if (hundredTakaProducts && hundredTakaProducts.length > 0) {
      setDisplayedProducts(hundredTakaProducts.slice(0, 10));
    }
  }, [hundredTakaProducts]);

  const handleShowMoreClick = () => {
    setDisplayedProducts(hundredTakaProducts); // Show all products
    setShowAllProducts(true);
  };

  const handleShowLessClick = () => {
    setDisplayedProducts(hundredTakaProducts.slice(0, 10)); // Display only 10 products
    setShowAllProducts(false);
  };

  if (isPending) {
    return (
      <div className="h-screen flex justify-center items-center">
        <span className="loading loading-bars loading-md"></span>
      </div>
    );
  }

  return (
    <div id="gifts-collections" className="lg:w-[1200px] lg:mx-auto px-2.5 md:px-5 lg:px-0 my-5 md:my-8 lg:my-10">
      {/* Title of this section */}
      <div className="relative mb-5 md:mb-8 lg:mb-10 text-neutral-900 dark:text-neutral-50">
        <h2 className="font-primary text-2xl md:text-3xl lg:text-4xl font-semibold text-center lg:text-start">
          Gifts Collections<span>! </span>
        </h2>
      </div>

      {/* Products Section */}
      <div className="grid gap-2 md:gap-3 lg:gap-5 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {displayedProducts?.map((product) => (
          <ProductCard
            key={product._id}
            id={product._id}
            product={product}
            handleFavoriteClick={handleFavoriteClick}
            favorites={favorites}
          />
        ))}
      </div>

      {/* Show more/less button Section */}
      <div className="flex justify-center items-center">
        <button
          className={`relative h-auto inline-flex items-center justify-center rounded-full transition-colors text-sm sm:text-base font-medium py-3 px-4 sm:py-3.5 sm:px-6 disabled:bg-opacity-90 bg-[#0DA487] text-slate-50 hover:bg-slate-200 hover:text-slate-800 dark:bg-slate-800 dark:text-slate-50 dark:hover:bg-slate-50 dark:hover:text-slate-800 shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-6000 dark:focus:ring-offset-0
  ${hundredTakaProducts.length > 10 ? "block mt-5 md:mt-8 lg:mt-10" : "hidden"}`}
          onClick={showAllProducts ? handleShowLessClick : handleShowMoreClick}
        >
          {showAllProducts ? <>Show Less</> : <>Show Me More</>}
        </button>
      </div>
    </div>
  );
};

export default GiftICollections;
