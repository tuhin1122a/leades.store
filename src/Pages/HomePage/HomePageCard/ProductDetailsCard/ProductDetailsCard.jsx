import { useContext, useState } from "react";
import { FaStar, FaShippingFast, FaPlay } from "react-icons/fa";
import { HiOutlineCurrencyBangladeshi } from "react-icons/hi";
import { FaPlus, FaMinus } from "react-icons/fa6";
import { IoBagCheckOutline, IoCartOutline } from "react-icons/io5";
import { TbTruckDelivery, TbTruckReturn, TbWorld } from "react-icons/tb";
import { Link, useParams } from "react-router-dom";
import ProductCard from "../ProductCard/ProductCard";
import { AuthContext } from "../../../../Providers/AuthProvider/AuthProvider";
import Swal from "sweetalert2";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { FcOk } from "react-icons/fc";
import { CiGift } from "react-icons/ci";
import { Helmet } from "react-helmet-async";

// Add this function outside the component to calculate discounted percentage
const calculateDiscountPercentage = (originalPrice, offerPrice) => {
  if (!originalPrice || !offerPrice || originalPrice <= 0) {
    return 0;
  }
  const discount = ((originalPrice - offerPrice) / originalPrice) * 100;
  return discount?.toFixed(0);
};

const ProductDetailsCard = () => {
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("N/A");
  const [selectedSize, setSelectedSize] = useState("N/A");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [favorites, setFavorites] = useState([]);
  const { user } = useContext(AuthContext);

  const handleImageClick = (index) => {
    setSelectedImageIndex(index);
  };

  const handleSelectedSize = (size) => {
    setSelectedSize(size);
  };

  const handleSelectedColor = (color) => {
    setSelectedColor(color);
  };

  // Get the product id from the URL
  const { id } = useParams();

  const { isPending: isProductLoading, data: product } = useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const res = await axios.get(`${import.meta.env.VITE_SERVER}/product/${id}`);

      return res?.data && res?.data?.data;
    },
    refetchOnWindowFocus: true,
  });

  const category = product?.category;

  const { isPending: isMatchingProductLoading, data: matchingProducts } = useQuery({
    queryKey: ["products", id],
    queryFn: async () => {
      const res = await axios.get(`${import.meta.env.VITE_SERVER}/products`, {
        params: { category: category, productVisibility: "Public" },
      });

      return res?.data && res?.data?.data;
    },
    refetchOnWindowFocus: true,
  });

  const buyingProductInfo = {
    id: product?._id,
    name: product?.name,
    imageUrl: product?.images[0],
    color: selectedColor,
    size: selectedSize,
    quantity: selectedQuantity,
    originalPrice: product?.offerPrice ? product?.offerPrice : product?.originalPrice,
  };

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

  const handleAddToCart = () => {
    const productInfo = {
      id: product?._id,
      name: product?.name,
      imageUrl: product?.images[0],
      color: selectedColor,
      size: selectedSize,
      quantity: selectedQuantity,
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

  const handleSelectQuantity = (value) => {
    setSelectedQuantity((prevQuantity) => prevQuantity + value);
  };

  const handleFavoriteClick = (productId) => {
    setFavorites((prevFavorites) =>
      prevFavorites.includes(productId) ? prevFavorites.filter((id) => id !== productId) : [...prevFavorites, productId]
    );
  };

  // This function for giving actual space
  const renderDetails = (description) => {
    return (
      <ul className="list-none">
        {description?.split("\n").map((paragraph, index) => {
          const parts = paragraph.split(":");
          return (
            <li key={index} className="py-1">
              <div>
                {parts?.length > 1 ? (
                  <div className="flex justify-start items-center gap-1">
                    <div className="flex justify-start items-center gap-1">
                      <FcOk size={16} className="text-green-500"></FcOk>
                      <span className="font-dynamic text-[15px] font-bold">{parts[0]}:</span>
                    </div>
                    <span className="font-dynamic text-[15px] font-medium">{parts?.slice(1).join(":")}</span>
                  </div>
                ) : (
                  <span className="font-dynamic text-[15px] font-medium">{paragraph}</span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    );
  };

  const getDeliveryDate = () => {
    // Get today's date
    let today = new Date();

    // Add two days to today's date
    let deliveryDate = new Date(today);
    deliveryDate.setDate(deliveryDate.getDate() + 2);

    // Array of month names for formatting
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    // Array of weekday names for formatting
    const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    // Format the delivery date
    let formattedDate = `${deliveryDate.getDate()} ${months[deliveryDate.getMonth()]}, ${weekdays[deliveryDate.getDay()]}`;

    return formattedDate;
  };

  if (isProductLoading || isMatchingProductLoading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <span className="loading loading-bars loading-md"></span>
      </div>
    );
  }

  const productLink = `https://www.ladiess.store/product-details/${product?._id}`;

  return (
    <div>
      <Helmet>
        <title>Ladiess Bag | {product?.name}</title>
        <link rel="shortcut icon" href={product?.images?.[0]}></link>
        <link rel="icon" type="image/jpg" href={product?.images?.[0]} />
        <link rel="preload" href={product?.images?.[0]} as="image"></link>

        <link rel="canonical" href={productLink} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />

        <meta name="robots" content="index, follow" />
        <meta name="description" content={product?.description} />

        {/* Open Graph (OG) Tags */}
        <meta property="og:title" content={product?.name} />
        <meta property="og:description" content={product?.description} />
        <meta property="og:image:secure_url" content={product?.images?.[0]} />
        <meta property="og:image:type" content="image/jpg" />
        <meta property="og:image:alt" content={product?.name} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:url" content={productLink} />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={product?.name} />
        <meta name="twitter:description" content={product?.description} />
        <meta name="twitter:image" content={product?.images?.[0]} />
        <meta name="twitter:image:type" content="image/jpg" />
        <meta property="twitter:image:alt" content={product?.name} />
        <meta name="twitter:image:width" content="1200" />
        <meta name="twitter:image:height" content="630" />
      </Helmet>

      <div className="bg-white text-slate-800 dark:bg-[#0F1824] dark:text-slate-50">
        <div className="lg:w-[1200px] mx-auto py-2.5 md:py-3.5 lg:py-5 px-2.5 md:px-3.5 lg:px-0">
          <div className="grid grid-cols-12 gap-5 md:gap-7 lg:gap-10">
            {/* Product Image */}
            <div className="col-span-12 md:col-span-5 mb-">
              <div className="flex justify-center items-center mb-3 lg:mb-5">
                <img
                  src={product?.images[selectedImageIndex]}
                  alt={product?.name}
                  className=" w-full h-[400px md:h-[350px] lg:h-[500px] "
                />
              </div>

              <div className="grid grid-cols-4 gap-2 md:gap-3 mb-3 lg:mb-5">
                {product?.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    className={`w-full h-[100px] md:h-[80px] lg:h-[120px] cursor-pointer ${
                      index === selectedImageIndex ? "border-b-2 lg:border-b-4 border-red-500" : ""
                    }`}
                    alt={`Image ${index + 1}`}
                    onClick={() => handleImageClick(index)}
                  />
                ))}
              </div>

              <div className="">
                <div className="mb-5 p-4 rounded-lg bg-gray-100 dark:bg-gray-800 shadow-md">
                  <div className="mb-2 text-sm flex items-center gap-3.5">
                    <CiGift size={50} className="t"></CiGift>
                    <p>😲Surprise Some lucky orders receive FREE gift cards! Yours might be the next surprise winner.🎉</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="col-span-12 md:col-span-7">
              <div>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-slate-950 dark:text-slate-50 font-primary mb-5">
                  {product?.name}
                </h2>

                {/* Display original price with discounted price */}
                <div className="flex items-center text-xl md:text-2xl lg:text-3xl font-medium font-primary mb-5">
                  <span className="text-orange-500 font-semibold !leading-none">
                    OMR {product?.offerPrice ? product?.offerPrice : product?.originalPrice}
                  </span>
                </div>

                {/* Display discounted percentage if available */}
                <div className="h-[20px] flex items-center mb-5">
                  {product?.offerPrice && (
                    <div>
                      <div className="flex items-center text-sm md:text-lg font-medium">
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
                  )}
                </div>

                {/* Display rating and number of reviews of the price */}
                <div className="flex justify-start items-center gap-1 mb-5">
                  <FaStar className="w-4 h-4 text-amber-400"></FaStar>
                  <FaStar className="w-4 h-4 text-amber-400"></FaStar>
                  <FaStar className="w-4 h-4 text-amber-400"></FaStar>
                  <FaStar className="w-4 h-4 text-amber-400"></FaStar>
                  <FaStar className="w-4 h-4 text-amber-400"></FaStar>
                  <span className="text-sm ml-1 text-slate-500 dark:text-slate-50">({product?.reviews} reviews)</span>
                </div>

                {/* Sizes part */}
                <div className="mb-5">
                  {product?.sizes && product?.sizes.length > 0 ? (
                    <>
                      <div className="">
                        <div className="mb-3 flex items-center gap-3">
                          <span className="text-sm font-semibold">Size:</span>
                          <span className="text-sm font-bold">{selectedSize}</span>
                        </div>

                        <div className="col-span-10">
                          <div className="grid grid-cols-5 lg:grid-cols-8 mb-3">
                            {product?.sizes.map((size) => (
                              <button
                                key={size}
                                onClick={() => handleSelectedSize(size)}
                                className={`${
                                  size === selectedSize
                                    ? "border-2 border-red-500 w-16 h-8"
                                    : "w-16 h-8 rounded-lg border border-slate-300 bg-white hover:bg-slate-900 hover:text-white transition-colors cursor-pointer flex items-center justify-center uppercase font-semibold tracking-widest text-sm text-slate-900"
                                }`}
                              >
                                {size}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <></>
                  )}
                </div>

                {/* Color Part */}
                <div className="mb-5">
                  {product?.colors && product?.colors.length > 0 ? (
                    <>
                      <div className="">
                        <div className="mb-3 flex items-center gap-3">
                          <span className="text-sm font-semibold">Color:</span>
                          <span className="text-sm font-bold">{selectedColor}</span>
                        </div>

                        <div className="col-span-10">
                          <div className="grid grid-cols-5 lg:grid-cols-8 mb-3">
                            {product?.colors.map((color) => (
                              <button
                                key={color}
                                onClick={() => handleSelectedColor(color)}
                                className={`shadow-lg w-16 h-8 rounded-full mb-3 ${
                                  color === selectedColor ? "border-2 border-red-500" : ""
                                }`}
                                style={{ backgroundColor: `${color.toLowerCase()}` }}
                                title={color}
                              ></button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <></>
                  )}
                </div>

                {/* Quantity */}

                <div className="mb-5 w-1/3 flex justify-start items-center">
                  <div className="me-2">Quantity: </div>
                  <div className="w-full flex items-center justify-center bg-slate-100/70 dark:bg-slate-800/70 px-2 py-3 sm:p-3.5 rounded-full">
                    <div className="flex items-center justify-between space-x-5 w-full">
                      <div className="flex items-center justify-between w-[104px] sm:w-28">
                        <button
                          className="w-8 h-8 rounded-full flex items-center justify-center border border-slate-400 dark:border-slate-500 bg-white dark:bg-slate-900 focus:outline-none hover:border-slate-700 dark:hover:border-slate-400 disabled:hover:border-slate-400 dark:disabled:hover:border-slate-500 disabled:opacity-50 disabled:cursor-default"
                          type="button"
                          onClick={() => handleSelectQuantity(-1)}
                          disabled={selectedQuantity === 1}
                        >
                          <FaMinus></FaMinus>
                        </button>
                        <span className="select-none block flex-1 text-center leading-none">{selectedQuantity}</span>
                        <button
                          className="w-8 h-8 rounded-full flex items-center justify-center border border-slate-400 dark:border-slate-500 bg-white dark:bg-slate-900 focus:outline-none hover:border-slate-700 dark:hover:border-slate-400 disabled:hover:border-slate-400 dark:disabled:hover:border-slate-500 disabled:opacity-50 disabled:cursor-default"
                          type="button"
                          onClick={() => handleSelectQuantity(1)}
                        >
                          <FaPlus></FaPlus>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Buy now button */}
                <div className="mb-5">
                  <div className="flex space-x-3.5">
                    <button
                      onClick={handleAddToCart}
                      className="relative h-auto inline-flex items-center justify-center rounded-full transition-colors text-sm sm:text-base font-medium py-3 px-4 sm:py-3.5 sm:px-6 disabled:bg-opacity-90 bg-amber-700 text-slate-50 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-50 dark:hover:bg-slate-900 shadow-xl flex-1 flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-6000 dark:focus:ring-offset-0"
                    >
                      <IoCartOutline className="w-6 h-6"></IoCartOutline>
                      <span className="ml-3">Add To Cart</span>
                    </button>

                    <Link
                      to="/product-checkout"
                      state={{ data: [buyingProductInfo] }}
                      className="relative h-auto inline-flex items-center justify-center rounded-full transition-colors text-sm sm:text-base font-medium py-3 px-4 sm:py-3.5 sm:px-6 disabled:bg-opacity-90 bg-[#C1A868] text-slate-50 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-50 dark:hover:bg-slate-900 shadow-xl flex-1 flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-6000 dark:focus:ring-offset-0"
                    >
                      <IoBagCheckOutline className="w-6 h-6"></IoBagCheckOutline>
                      <span className="ml-3">Order Now</span>
                    </Link>
                  </div>

                  {/* Contact Information */}
                  <div className="my-5">
                    <div className="text-base font-semibold font-primary text-slate-800 dark:text-slate-50 flex items-center gap-1">
                      <div className="p-2 rounded-full bg-blue-200 dark:bg-blue-700 transition" aria-label="Close Menu">
                        <TbTruckDelivery className="text-2xl text-blue-800 dark:text-blue-100" />
                      </div>{" "}
                      <p>
                        Estimated Delivery Day, <span className="text-blue-500"> {getDeliveryDate()}</span>
                      </p>
                    </div>

                    <div className="my-5 flex justify-center">
                      {product?.videoLink && (
                        <button
                          onClick={() => window.open(product?.videoLink, "_blank")}
                          className="relative h-auto inline-flex items-center justify-center rounded-full transition-colors text-sm sm:text-base font-medium py-3 px-4 sm:py-3.5 sm:px-6 disabled:bg-opacity-90 bg-red-800 text-slate-50 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-50 dark:hover:bg-slate-900 shadow-xl flex-1 flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-6000 dark:focus:ring-offset-0"
                        >
                          <FaPlay className="text-xl mr-2" />
                          🔥 Watch Product Video
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Offer card */}
                <div>
                  <div className="hidden xl:block">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 relative">
                      <div className="flex flex-col p-5 rounded-2xl bg-red-50 dark:bg-[#132337] dark:text-slate-50 dark:bg-opacity-90">
                        <div>
                          <FaShippingFast className="w-6 h-6"></FaShippingFast>
                        </div>
                        <div className="mt-2.5">
                          <p className="font-semibold text-slate-900 dark:text-slate-100">Free shipping</p>
                          <p className="text-slate-500 dark:text-slate-50 mt-0.5 text-sm">On orders over OMR 50.00</p>
                        </div>
                      </div>
                      <div className="flex flex-col p-5 rounded-2xl bg-sky-50 dark:bg-[#132337] dark:bg-opacity-90">
                        <div>
                          <TbTruckReturn className="w-6 h-6"></TbTruckReturn>
                        </div>
                        <div className="mt-2.5">
                          <p className="font-semibold text-slate-900 dark:text-slate-100">Very easy to return</p>
                          <p className="text-slate-500 dark:text-slate-50 mt-0.5 text-sm">Just phone number.</p>
                        </div>
                      </div>
                      <div className="flex flex-col p-5 rounded-2xl bg-green-50 dark:bg-[#132337] dark:bg-opacity-90">
                        <div>
                          <TbWorld className="w-6 h-6"></TbWorld>
                        </div>
                        <div className="mt-2.5">
                          <p className="font-semibold text-slate-900 dark:text-slate-100">Nationwide Delivery</p>
                          <p className="text-slate-500 dark:text-slate-50 mt-0.5 text-sm">Fast delivery nationwide.</p>
                        </div>
                      </div>
                      <div className="flex flex-col p-5 rounded-2xl bg-amber-50 dark:bg-[#132337] dark:bg-opacity-90">
                        <div>
                          <HiOutlineCurrencyBangladeshi className="w-6 h-6"></HiOutlineCurrencyBangladeshi>
                        </div>
                        <div className="mt-2.5">
                          <p className="font-semibold text-slate-900 dark:text-slate-100">Refunds policy</p>
                          <p className="text-slate-500 dark:text-slate-50 mt-0.5 text-sm">7 days return for any reason</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Description */}
            {product?.description ? (
              <div className="col-span-12 bg-slate-100 dark:bg-[#132337] p-2 md:p-3 lg:p-5">
                <h1 className="text-xl md:text-2xl lg:text-3xl font-primary font-semibold mb-5">
                  <span className="pb-1 border-b-2 lg:border-b-4 border-[#C1A868]">Product details</span>
                </h1>
                <p className="md:text-base text-slate-950 dark:text-slate-50 mb-5">{renderDetails(product?.description)}</p>
              </div>
            ) : (
              <></>
            )}

            {/* Matching category products */}
            <div className="col-span-12">
              <div className="grid gap-2 md:gap-3 lg:gap-5 grid-cols-2 md:grid-cols-3 lg:grid-cols-5 mt-10">
                {matchingProducts.slice(0, 10).map((product) => (
                  <ProductCard
                    key={product?._id}
                    id={product?._id}
                    product={product}
                    handleFavoriteClick={handleFavoriteClick}
                    favorites={favorites}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsCard;
