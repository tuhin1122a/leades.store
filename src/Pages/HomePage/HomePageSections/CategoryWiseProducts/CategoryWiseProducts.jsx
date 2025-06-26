import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import axios from "axios";
import ProductCard from "../../HomePageCard/ProductCard/ProductCard";
import { useState } from "react";

const CategoryWiseProducts = () => {
  const [favorites, setFavorites] = useState([]);

  // Fetch all product
  const { isLoading: isProductsLoading, data: products = [] } = useQuery({
    queryKey: ["categoryWiseProducts"],
    queryFn: async () => {
      const res = await axios.get(`${import.meta.env.VITE_SERVER}/products`, {
        params: { productVisibility: "Public" },
      });

      return res?.data && res?.data?.data;
    },
  });

  const handleFavoriteClick = (productId) => {
    setFavorites((prevFavorites) =>
      prevFavorites.includes(productId) ? prevFavorites.filter((id) => id !== productId) : [...prevFavorites, productId]
    );
  };

  if (isProductsLoading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <span className="loading loading-bars loading-md"></span>
      </div>
    );
  }

  return (
    <div className="w-full lg:w-[1200px] lg:mx-auto px-2.5 md:px-5 lg:px-0 my-2.5 md:my-3.5 lg:my-5 font-primary">
      {[
        { category: "BAGS COLLECTIONS" },
        { category: "SHOES COLLECTIONS" },
        { category: "WALLET & CARDHOLDERS" },
        { category: "LUGGAGE COLLECTIONS" },
        { category: "BAGS & SHOES COMBO" },
        { category: "CLOTHES COLLECTIONS" },
      ].map((category, index) => (
        <div key={index}>
          <div className="w-full px-2.5 md:px-5 lg:px-0 py-5 lg:py-6 2xl:py-7 flex justify-between items-center border-t border-gray-300 dark:border-gray-700">
            <h2 className="text-light dark:text-dark font-primary text-xl font-bold text-start uppercase flex justify-start items-center">
              {category?.category}
            </h2>

            <Link
              to={`/category/product-category/${category?.category}`}
              className="mt-2 md:mt-0 text-sm font-medium text-primary hover:underline transition duration-200"
            >
              View All →
            </Link>
          </div>

          <div className="grid gap-3 md:gap-4 lg:gap-5 grid-cols-2 md:grid-cols-3 lg:grid-cols-5 px-2.5 md:px-5 lg:px-0 pb-10 lg:pb-12 2xl:pb-14 ">
            {products
              .filter((product) => product?.category === category?.category)
              .slice(0, 10)
              .map((product) => (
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
      ))}
    </div>
  );
};

export default CategoryWiseProducts;
