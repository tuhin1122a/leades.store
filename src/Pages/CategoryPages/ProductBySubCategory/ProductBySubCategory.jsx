import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../../HomePage/HomePageCard/ProductCard/ProductCard";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const ProductBySubCategory = () => {
  const { subCategory } = useParams();
  const [favorites, setFavorites] = useState([]);

  console.log(subCategory);

  const {
    isPending,
    data: products,
    refetch,
  } = useQuery({
    queryKey: ["productBySubCategory"],
    queryFn: async () => {
      const res = await axios.get(`${import.meta.env.VITE_SERVER}/products`, {
        params: { subCategory: subCategory },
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
    <div className="w-full lg:w-[1200px] lg:mx-auto px-2.5 md:px-5 lg:px-0 my-2.5 md:my-3.5 lg:my-5 font-primary">
      {products?.length > 0 ? (
        <div className="grid gap-3 md:gap-4 lg:gap-5 grid-cols-2 md:grid-cols-3 lg:grid-cols-5 mt-10">
          {products?.map((product) => (
            <ProductCard
              key={product?._id}
              id={product?._id}
              product={product}
              handleFavoriteClick={handleFavoriteClick}
              favorites={favorites}
            ></ProductCard>
          ))}
        </div>
      ) : (
        <p className="text-lg text-center font-primary font-medium">There are no products on {subCategory}</p>
      )}
    </div>
  );
};

export default ProductBySubCategory;
