/* eslint-disable react/prop-types */
import { MdFavoriteBorder, MdOutlineFavorite } from "react-icons/md";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import { IoBagCheckOutline, IoCartOutline } from "react-icons/io5";
import Swal from "sweetalert2";
import { useContext } from "react";
import { AuthContext } from "../../../../Providers/AuthProvider/AuthProvider";
import { useQuery } from "@tanstack/react-query";

const ProductCard = ({ product, handleFavoriteClick, favorites }) => {
  const calculateDiscountPercentage = (originalPrice, offerPrice) => {
    if (!originalPrice || !offerPrice || originalPrice <= 0) {
      return 0;
    }
    const discount = ((originalPrice - offerPrice) / originalPrice) * 100;
    return discount?.toFixed(0);
  };

  const getSliceLength = () => {
    const windowWidth = window.innerWidth;

    if (windowWidth <= 400) {
      return 38; // Adjust the length for small screens
    } else if (windowWidth <= 768) {
      return 55; // Adjust the length for medium screens
    } else {
      return 47; // Default length for large screens
    }
  };

  const { user } = useContext(AuthContext);

  // Fetch cart products from localStorage and set up refetch
  const { data: cart = [], refetch } = useQuery({
    queryKey: ["cartProducts"],
    queryFn: async () => {
      const res = await localStorage.getItem("cartProducts");
      return res ? JSON.parse(res) : [];
    },
  });

  const updateCartProducts = (newCartProducts) => {
    // Update cartProducts in localStorage
    localStorage.setItem("cartProducts", JSON.stringify(newCartProducts));

    // Trigger a refetch to update the state in your component
    refetch();
  };

  const buyingProductInfo = {
    id: product?._id,
    name: product?.name,
    imageUrl: product?.images[0],
    color: "N/A",
    size: "N/A",
    quantity: 1,
    originalPrice: product?.offerPrice ? product?.offerPrice : product?.originalPrice,
  };

  const handleAddToCart = () => {
    const productInfo = {
      id: product?._id,
      name: product?.name,
      imageUrl: product?.images[0],
      color: "N/A",
      size: "N/A",
      quantity: 1,
      originalPrice: product?.offerPrice ? product?.offerPrice : product?.originalPrice,
    };

    const customerEmail = user?.email;

    // Add the email to the productInfo object
    const updatedBuyingProductInfo = {
      ...productInfo,
      customerEmail: customerEmail,
    };

    // Add the new product to the cart
    const updatedCart = [...cart, updatedBuyingProductInfo];

    // Update the cart products in localStorage and refetch
    updateCartProducts(updatedCart);

    // Notify user that the product has been added
    Swal.fire({
      icon: "success",
      title: "Product Added!",
      text: "Your product has been successfully added to the cart.",
    });
  };

  return (
    <div
      key={product?._id}
      className="w-full h-full hover:shadow-md bg-slate-50 dark:bg-[#132337] group flex flex-col justify-between items-center border border-red-500 rounded-md"
    >
      {/* Render filtered product details here */}
      <div className="w-full">
        <div className="flex flex-col bg-transparent">
          <div className="relative flex-shrink-0 overflow-hidden z-[55]">
            <Link to={`/product-details/${product?._id}`}>
              <div className="flex justify-center items-center aspect-w-11 aspect-h-12 w-full w-w-full h-full">
                <img
                  alt="product"
                  src={product?.images[0]}
                  className="w-full h-[176px] md:h-[234.67px] lg:h-[224px] object-cover transition-transform transform-gpu group-hover:scale-110 rounded-t-md"
                />
              </div>
            </Link>

            {/* Favorite icon */}
            <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white dark:bg-slate-900 text-neutral-700 dark:text-slate-50 shadow-lg absolute top-2 right-2 z-10">
              <div className="absolute top-0 right-0 p-2 rounded-full focus:outline-none">
                {favorites.includes(product?._id) ? (
                  <>
                    <button onClick={() => handleFavoriteClick(product?._id)}>
                      <MdOutlineFavorite className="w-5 h-5 text-red-500"></MdOutlineFavorite>
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => handleFavoriteClick(product?._id)}>
                      <MdFavoriteBorder className="w-5 h-5 text-gray-500"></MdFavoriteBorder>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          <Link to={`/product-details/${product?._id}`}>
            <div className="space-y-2 p-1.5 md:p-2 lg:p-2.5">
              <div className="text-start flex justify-between">
                <div>
                  <h2 className="text-sm font-semibold dark:text-slate-50 transition-colors">
                    {product?.name.length >= getSliceLength()
                      ? product?.name.slice(0, getSliceLength()) + "..."
                      : product?.name}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-12 gap-1">
                {/* Display original price with discounted price */}
                <div className="col-span-12 flex items-center text-xl font-medium font-primary">
                  <span className="text-orange-500 font-semibold !leading-none">
                    <span className="text-base me-0.5">OMR </span>
                    {product?.offerPrice ? product?.offerPrice : product?.originalPrice}
                  </span>
                </div>

                {product?.offerPrice && (
                  <div className="col-span-12 h-[20px] flex items-center mb-0.5">
                    <div>
                      {/* Display discounted percentage if available */}
                      <div className="flex items-center text-sm font-medium">
                        <span className="text-gray-400 line-through !leading-none font-primary">
                          OMR {product?.originalPrice}
                        </span>
                        <span className="text-green-500 mx-1">
                          {product?.offerPrice ? (
                            <>-{calculateDiscountPercentage(product?.originalPrice, product?.offerPrice)}%</>
                          ) : (
                            <>0%</>
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Display rating and number of reviews of the originalPrice */}
                <div className="col-span-12 flex justify-start items-center">
                  <FaStar className="w-4 h-4 text-amber-400"></FaStar>
                  <span className="text-sm ml-1 text-slate-500 dark:text-slate-50">({product.reviews} reviews)</span>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Add To Cart Button & Buy Now button */}
      <div className="w-full p-1.5 md:p-2 lg:p-2.5">
        {/* Add To Cart Button */}
        <button
          onClick={handleAddToCart}
          className="relative h-auto w-full rounded-full inline-flex items-center justify-center transition-colors duration-300 text-sm sm:text-base font-medium py-2 px-5 lg:px-10 disabled:bg-opacity-90 bg-amber-700 text-slate-50 hover:bg-slate-100 hover:text-slate-800 dark:bg-slate-700 dark:text-slate-50 dark:hover:bg-slate-900 dark:hover:text-slate-50 shadow-xl flex-1 flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-6000 dark:focus:ring-offset-0 mb-2.5"
        >
          <IoCartOutline className="w-5 h-5 me-2"></IoCartOutline>
          Add To Cart
        </button>

        <Link to="/product-checkout" state={{ data: [buyingProductInfo] }}>
          <button className="relative h-auto w-full inline-flex items-center justify-center rounded-full transition-colors duration-300 text-sm sm:text-base font-medium py-2 px-5 lg:px-10 disabled:bg-opacity-90 bg-[#0DA487] text-slate-50 hover:bg-slate-100 hover:text-slate-800 dark:bg-slate-700 dark:text-slate-50 dark:hover:bg-slate-900 dark:hover:text-slate-50 shadow-xl flex-1 flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-6000 dark:focus:ring-offset-0">
            <IoBagCheckOutline className="w-5 h-5 me-2"></IoBagCheckOutline>
            Buy Now
          </button>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
