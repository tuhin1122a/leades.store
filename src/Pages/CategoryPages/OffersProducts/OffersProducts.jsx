import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useEffect, useState } from "react";
import ProductCard from "../../HomePage/HomePageCard/ProductCard/ProductCard";

const OffersProducts = () => {
  const [favorites, setFavorites] = useState([]);

  const {
    isPending,
    data: offerProducts = [],
    refetch,
  } = useQuery({
    queryKey: ["offerProducts"],
    queryFn: async () => {
      const res = await axios.get(`${import.meta.env.VITE_SERVER}/products`, {
        params: { productType: "Offer", productVisibility: "Public" },
      });

      return res?.data?.data || [];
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

  if (isPending) {
    return (
      <div className="h-screen flex justify-center items-center">
        <span className="loading loading-bars loading-md"></span>
      </div>
    );
  }

  return (
    <div className="bg-white text-slate-800 dark:bg-[#0F1824] dark:text-slate-50">
      <div className="lg:w-[1200px] lg:mx-auto px-2.5 md:px-5 lg:px-0 py-2.5 md:py-3.5 lg:py-5 font-primary">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-center text-slate-800 dark:text-slate-50 mb-5 mt-2.5">
          🔥 Special Offers Just for You!
        </h2>

        {offerProducts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-lg text-gray-600 dark:text-gray-300">No offer products available at the moment.</p>
            <p className="text-sm text-gray-500 mt-1">Please check back later for amazing deals!</p>
          </div>
        ) : (
          <div className="grid gap-3 md:gap-4 lg:gap-5 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {offerProducts.map((product) => (
              <ProductCard
                key={product?._id}
                id={product?._id}
                product={product}
                handleFavoriteClick={handleFavoriteClick}
                favorites={favorites}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OffersProducts;
