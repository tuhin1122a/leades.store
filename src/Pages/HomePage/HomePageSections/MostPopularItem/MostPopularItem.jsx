import { useEffect, useState } from "react";
import ProductCard from "../../HomePageCard/ProductCard/ProductCard";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const MostPopularItem = () => {
  const [selectedCategory, setSelectedCategory] = useState("ALL COLLECTIONS");
  const [favorites, setFavorites] = useState([]);
  const [visibleCount, setVisibleCount] = useState(10);

  // Fetch products using React Query
  const {
    data: mostPopularProducts,
    isPending,
    refetch,
  } = useQuery({
    queryKey: ["mostPopularProducts", selectedCategory],
    queryFn: async () => {
      const res = await axios.get(`${import.meta.env.VITE_SERVER}/products`, {
        params: {
          productVisibility: "Public",
          category: selectedCategory === "ALL COLLECTIONS" ? undefined : selectedCategory,
        },
      });
      return res?.data && res?.data?.data;
    },
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    refetch();
    setVisibleCount(10); // Reset visible count when category changes
  }, [refetch, selectedCategory]);

  const handleShowMoreClick = () => {
    setVisibleCount((prevCount) => prevCount + 5);
  };

  const handleShowLessClick = () => {
    setVisibleCount(10);
  };

  const handleFavoriteClick = (productId) => {
    setFavorites((prevFavorites) =>
      prevFavorites.includes(productId) ? prevFavorites.filter((id) => id !== productId) : [...prevFavorites, productId]
    );
  };

  const categories = [
    "ALL COLLECTIONS",
    "BAGS COLLECTIONS",
    "SHOES COLLECTIONS",
    "WALLET & CARDHOLDERS COLLECTIONS",
    "LUGGAGE COLLECTIONS",
    "WATCH COLLECTIONS",
    "CLOTHES COLLECTIONS",
    "JEWELLERY COLLECTIONS",
    "SUNGLASSES COLLECTIONS",
    "COSMETICS COLLECTIONS",
    "PERFUMES COLLECTIONS",
    "BAGS & SHOES COMBO COLLECTIONS",
    "GIFTS COLLECTIONS",
  ];

  if (isPending) {
    return (
      <div className="h-screen flex justify-center items-center">
        <span className="loading loading-bars loading-md"></span>
      </div>
    );
  }

  const visibleProducts = mostPopularProducts?.slice(0, visibleCount);

  return (
    <div id="most_popular_items" className="lg:w-[1200px] lg:mx-auto px-2.5 md:px-5 lg:px-0 my-5 md:my-8 lg:my-10">
      <div className="relative mb-5 md:mb-8 lg:mb-10 text-neutral-900 dark:text-neutral-50">
        <h2 className="font-primary text-2xl md:text-3xl lg:text-4xl font-semibold text-center lg:text-start">
          Most Popular Item<span>! </span>
        </h2>
      </div>

      <div>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-6 lg:space-y-0 lg:space-x-2 ">
          <nav className="relative flex w-full overflow-x-auto text-sm md:text-base hiddenScrollbar" data-nc-id="Nav">
            <ul className="flex sm:space-x-2 gap-1 lg:gap-0">
              {categories?.map((category) => (
                <li key={category}>
                  <button
                    className={`block !leading-none font-medium whitespace-nowrap px-5 py-2.5 text-sm sm:text-base sm:px-6 sm:py-3 capitalize rounded-full
                    ${
                      selectedCategory === category
                        ? "bg-[#C1A868] text-slate-100 dark:bg-slate-100 dark:text-slate-800"
                        : "text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-50 dark:hover:bg-slate-800"
                    }
                    focus:outline-none`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="grid gap-2 md:gap-3 lg:gap-5 grid-cols-2 md:grid-cols-3 lg:grid-cols-5 mt-10">
        {visibleProducts?.map((product) => (
          <ProductCard
            key={product._id}
            id={product._id}
            product={product}
            handleFavoriteClick={handleFavoriteClick}
            favorites={favorites}
          />
        ))}
      </div>

      <div className="flex justify-center items-center">
        {mostPopularProducts?.length > 10 && (
          <button
            className={`relative h-auto inline-flex items-center justify-center rounded-full transition-colors text-sm sm:text-base font-medium py-3 px-4 sm:py-3.5 sm:px-6 disabled:bg-opacity-90 bg-[#C1A868] text-slate-50 hover:bg-slate-200 hover:text-slate-800 dark:bg-slate-800 dark:text-slate-50 dark:hover:bg-slate-50 dark:hover:text-slate-800 shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-6000 dark:focus:ring-offset-0 mt-5 md:mt-8 lg:mt-10`}
            onClick={visibleCount >= mostPopularProducts?.length ? handleShowLessClick : handleShowMoreClick}
          >
            {visibleCount >= mostPopularProducts?.length ? "Show Less" : "Show Me More"}
          </button>
        )}
      </div>
    </div>
  );
};

export default MostPopularItem;
