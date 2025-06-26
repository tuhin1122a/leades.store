import { useEffect, useState } from "react";
import ProductCard from "../HomePage/HomePageCard/ProductCard/ProductCard";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const Shop = () => {
  const [favorites, setFavorites] = useState([]);

  const {
    isPending,
    data: products,
    refetch,
  } = useQuery({
    queryKey: ["allProducts"],
    queryFn: async () => {
      const res = await axios.get(`${import.meta.env.VITE_SERVER}/products`, {
        params: { productVisibility: "Public" },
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
        <div className="grid gap-3 md:gap-4 lg:gap-5 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {products.map((product) => (
            <ProductCard
              key={product?._id}
              id={product?._id}
              product={product}
              handleFavoriteClick={handleFavoriteClick}
              favorites={favorites}
            ></ProductCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;
