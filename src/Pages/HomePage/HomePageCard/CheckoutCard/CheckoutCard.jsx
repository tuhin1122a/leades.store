/* eslint-disable react/no-unescaped-entities */
import { FaTruckArrowRight } from "react-icons/fa6";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../../../../Providers/AuthProvider/AuthProvider";
import { FaMinus, FaPlus } from "react-icons/fa";
import useWebsite from "../../../../Hooks/useWebsite";
import emailjs from "@emailjs/browser";

const CheckoutCard = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [showPaymentProofWaring, setShowPaymentProofWaring] = useState("");
  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const productData = location?.state?.data;
  const [myCartProducts, setMyCartProducts] = useState(productData);
  const { websiteData, isWebsiteDataLoading } = useWebsite();

  const [customerData, setCustomerData] = useState({
    name: "",
    email: user?.email,
    mobileNumber: "",
    address: "",
    comment: "",
    deliveryArea: "",
    paymentMethod: "",
    deliveryCharge: 0.0,
  });

  const [disableConfirmButton, setDisableConfirmButton] = useState(true);

  useEffect(() => {
    // Check if any required field is empty or mobile number length is not 11
    const isAnyFieldEmptyOrMobileNumberInvalid = Object.entries(customerData).some(([key, value]) => {
      return key !== "comment" && (value === "" || value === null);
    });
    setDisableConfirmButton(isAnyFieldEmptyOrMobileNumberInvalid);
  }, [customerData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // For other fields, update the state as usual
    setCustomerData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleDeliveryAreaChange = (value) => {
    let deliveryCharge = 0;

    // Update deliveryArea based on the selected value
    setCustomerData((prevData) => ({
      ...prevData,
      deliveryArea: value,
    }));

    // Set delivery charge based on the selected delivery area
    if (value === "HOME DELIVERY") {
      deliveryCharge = 2.0;
    } else if (value === "OFFICE DELIVERY") {
      deliveryCharge = 1.0;
    }

    // Update delivery charge in customerData with 2 decimal places
    setCustomerData((prevData) => ({
      ...prevData,
      deliveryCharge: parseFloat(deliveryCharge.toFixed(3)),
    }));
  };

  const handlePaymentMethodChange = (value) => {
    setCustomerData((prevData) => ({
      ...prevData,
      paymentMethod: value,
    }));
  };

  const handleQuantityChange = (productId, newQuantity) => {
    const updatedProducts = myCartProducts.map((product) => {
      if (product?.id === productId) {
        return {
          ...product,
          quantity: newQuantity,
        };
      }
      return product;
    });
    setMyCartProducts(updatedProducts);
  };

  const handleIncreaseQuantity = (productId) => {
    const updatedQuantity = myCartProducts.find((product) => product.id === productId).quantity + 1;
    handleQuantityChange(productId, updatedQuantity);
  };

  const handleDecreaseQuantity = (productId) => {
    const currentQuantity = myCartProducts.find((product) => product.id === productId).quantity;
    if (currentQuantity > 1) {
      const updatedQuantity = currentQuantity - 1;
      handleQuantityChange(productId, updatedQuantity);
      setSelectedQuantity(updatedQuantity);
    }
  };

  // Pricing count part
  const subTotal = myCartProducts.reduce((total, product) => {
    return total + product.originalPrice * product.quantity;
  }, 0);

  const total = subTotal + customerData.deliveryCharge;

  // Time and date set part
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const currentDate = new Date();
  const formattedDate = `${currentDate.getDate().toString().padStart(2, "0")} ${
    months[currentDate.getMonth()]
  }, ${currentDate.getFullYear()}`;

  let hours = currentDate.getHours();
  const meridiem = hours >= 12 ? "pm" : "am";
  hours = hours % 12;
  hours = hours ? hours : 12; // Handle midnight (0 hours)

  const formattedTime = `${hours.toString().padStart(2, "0")}:${currentDate
    .getMinutes()
    .toString()
    .padStart(2, "0")} ${meridiem}`;

  const uploadImageToImgBB = async (imageFile) => {
    const formData = new FormData();
    formData.append("image", imageFile);
    const imgbbResponse = await fetch(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_hosting_api_key}`, {
      method: "POST",
      body: formData,
    });
    const imgbbData = await imgbbResponse.json();
    return imgbbData.data.url;
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0]; // first (or only) file
    if (file) {
      setImage(file);
    }
  };

  const orderId = () => {
    return Math.floor(100_000 + Math.random() * 900_000); // 100 000 – 999 999
  };

  const handleSaveAndConfirmOrder = async () => {
    setIsLoading(true);

    try {
      let paymentProof = "";

      if (image) {
        paymentProof = await uploadImageToImgBB(image);
      }

      if (customerData?.paymentMethod === "Online Payment" && !paymentProof) {
        setShowPaymentProofWaring("Please Enter Your Payment Proof!");
        return;
      }

      const orderInfo = {
        orderId: orderId(),
        date: formattedDate,
        placedAt: new Date(),
        time: formattedTime,
        subTotal: subTotal,
        total: total,
        orderStatus: "Pending",
        products: myCartProducts,
        customerData: customerData,
        paymentProof,
      };

      // Assuming you have the fetch API available in your environment
      fetch(`${import.meta.env.VITE_SERVER}/postOrder`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderInfo),
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Failed to save order.");
          }
          return response.json();
        })
        .then((data) => {
          // Emailjs Code START
          emailjs
            .send("service_k8z6nus", "template_119tnm9", orderInfo, {
              publicKey: "6-nqsfaJfvkvx0Fg9",
            })
            .then(
              () => {
                console.log("SUCCESS!");
              },
              (error) => {
                console.log(error);
                console.log("FAILED...", error.text);
              }
            );
          // Emailjs Code END
          if (data.insertedId) {
            navigate("/order-success");
          }
        })
        .catch((error) => {
          console.error("Error saving order:", error);

          // Error message with SweetAlert
          Swal.fire({
            icon: "error",
            title: "Error",
            text: "Failed to save order. Please try again.",
          });
        });
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const getSliceLength = () => {
    const windowWidth = window.innerWidth;

    if (windowWidth <= 400) {
      return 20; // Adjust the length for small screens
    } else if (windowWidth <= 768) {
      return 180; // Adjust the length for medium screens
    } else {
      return 30; // Default length for large screens
    }
  };

  if (isWebsiteDataLoading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <span className="loading loading-bars loading-md"></span>
      </div>
    );
  }

  return (
    <div>
      <div className="bg-white text-slate-800 dark:bg-[#0F1824] dark:text-slate-50">
        <div className="lg:w-[1200px] mx-auto py-2.5 md:py-3.5 lg:py-5 px-2.5 md:px-7 lg:px-0">
          <div className="mb-2.5 md:mb-3.5 lg:mb-5">
            <h2 className="block text-2xl sm:text-3xl lg:text-4xl font-semibold mb-2.5 md:mb-3.5 lg:mb-5">Checkout</h2>
            <div className="block text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-400">
              <Link className="hover:underline" to="/">
                Homepage
              </Link>
              <span className="text-xs mx-1 sm:mx-1.5">/</span>
              <span className="underline">Checkout</span>
            </div>
          </div>

          <div className="grid grid-cols-12">
            <div className="col-span-12 lg:col-span-7 order-1 border border-gray-300 dark:border-gray-700 mb-5 lg:mb-0 lg:me-5 rounded-xl overflow-hidden">
              <div className="scroll-mt-24">
                <div className=" dark:border-slate-700 rounded-xl ">
                  <div className="p-2.5 lg:p-5 flex flex-row sm:flex-row justify-between items-start">
                    <span className="hidden sm:block">
                      <FaTruckArrowRight className="w-5 h-5"></FaTruckArrowRight>
                    </span>
                    <div className="sm:ml-8">
                      <h3 className=" text-slate-700 dark:text-slate-300 flex ">
                        <span className="uppercase">SHIPPING ADDRESS</span>
                      </h3>
                      <div className="font-semibold mt-1 text-sm"></div>
                    </div>
                    <Link
                      to={`/product-details/${productData?.[0]?.id}`}
                      className="px-2.5 lg:px-5 py-1 lg:py-2 bg-slate-50 hover:bg-[#C1A868] hover:text-white dark:bg-slate-800 dark:hover:bg-[#C1A868] dark:hover:text-white sm:ml-auto text-sm font-medium rounded transition-colors duration-300"
                    >
                      Change
                    </Link>
                  </div>
                  <div className="border-t border-gray-300 dark:border-gray-700  p-2.5 lg:p-5 space-y-2.5 lg:space-y-5 block">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-3">
                      <div>
                        <label className="font-medium text-slate-900 dark:text-slate-200 text-sm">الاسم مع القبيلة</label>
                        <input
                          name="name"
                          value={customerData.name}
                          onChange={handleChange}
                          className="block w-full border border-gray-300 dark:border-gray-700 bg-slate-100 dark:bg-slate-900 disabled:bg-slate-200 dark:disabled:bg-secondary rounded font-normal h-10 px-2.5 lg:px-5 focus:outline-none focus:ring-2 focus:ring-[#C1A868] font-secondary"
                          type="text"
                          placeholder="Write Your Name"
                        />
                      </div>
                      <div>
                        <label className="font-medium text-slate-900 dark:text-slate-200 text-sm">الرقم(بالانجليزي)</label>
                        <input
                          name="mobileNumber"
                          value={customerData.mobileNumber}
                          onChange={handleChange}
                          className="block w-full border border-gray-300 dark:border-gray-700 bg-slate-100 dark:bg-slate-900 disabled:bg-slate-200 dark:disabled:bg-secondary rounded font-normal h-10 px-2.5 lg:px-5 focus:outline-none focus:ring-2 focus:ring-[#C1A868] font-secondary"
                          type="number"
                          placeholder="Your Phone Number"
                        />
                      </div>
                    </div>

                    <div className="">
                      <label className="font-medium text-slate-900 dark:text-slate-200 text-sm">مكان التوصيل</label>
                      <input
                        name="address"
                        value={customerData.address}
                        onChange={handleChange}
                        className="block w-full border border-gray-300 dark:border-gray-700 bg-slate-100 dark:bg-slate-900 disabled:bg-slate-200 dark:disabled:bg-secondary rounded font-normal h-10 px-2.5 lg:px-5 focus:outline-none focus:ring-2 focus:ring-[#C1A868] font-secondary"
                        type="text"
                        placeholder="Enter Your Full Address"
                      />
                    </div>

                    <div className="">
                      <label className="font-medium text-slate-900 dark:text-slate-200 text-sm">Comments (Optional)</label>
                      <input
                        name="comment"
                        value={customerData.comment}
                        onChange={handleChange}
                        className="block w-full border border-gray-300 dark:border-gray-700 bg-slate-100 dark:bg-slate-900 disabled:bg-slate-200 dark:disabled:bg-secondary rounded font-normal h-10 px-2.5 lg:px-5 focus:outline-none focus:ring-2 focus:ring-[#C1A868] font-secondary"
                        type="textarea"
                        placeholder="Comments..."
                      />
                    </div>

                    <div>
                      <label className="font-medium text-slate-900 dark:text-slate-200 text-sm font-primary">
                        Delivery area
                      </label>
                      <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3">
                        <div className="flex items-center text-sm sm ">
                          <input
                            className="focus:ring-action-primary text-primary-500 rounded-full border-slate-400 hover:border-slate-700 bg-transparent dark:border-slate-700 dark:hover:border-slate-500 dark:checked:bg-[#C1A868]-500 focus:ring-primary-500 w-6 h-6 hover:cursor-pointer"
                            type="radio"
                            value="2.00"
                            name="deliveryArea"
                            checked={customerData?.deliveryArea === "HOME DELIVERY"}
                            onChange={() => handleDeliveryAreaChange("HOME DELIVERY")}
                          />
                          <label className="pl-2.5 sm:pl-3 block text-slate-900 dark:text-slate-100 select-none text-sm font-medium font-primary">
                            HOME DELIVERY (OMR 2.00)
                          </label>
                        </div>

                        <div className="flex items-center text-sm sm ">
                          <input
                            className="focus:ring-action-primary text-primary-500 rounded-full border-slate-400 hover:border-slate-700 bg-transparent dark:border-slate-700 dark:hover:border-slate-500 dark:checked:bg-[#C1A868]-500 focus:ring-primary-500 w-6 h-6 hover:cursor-pointer"
                            type="radio"
                            value="1.00"
                            name="deliveryArea"
                            checked={customerData?.deliveryArea === "OFFICE DELIVERY"}
                            onChange={() => handleDeliveryAreaChange("OFFICE DELIVERY")}
                          />
                          <label className="pl-2.5 sm:pl-3 block text-slate-900 dark:text-slate-100 select-none text-sm font-medium font-primary">
                            OFFICE DELIVERY (OMR 1.00)
                          </label>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="font-medium text-slate-900 dark:text-slate-200 text-sm font-primary">
                        Payment Method
                      </label>
                      <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3">
                        {/* Online Payment */}
                        {websiteData?.paymentMethods.includes("Online Payment") && (
                          <div className="flex items-center text-sm sm ">
                            <input
                              type="radio"
                              value="Online Payment"
                              name="paymentMethod"
                              checked={customerData?.paymentMethod === "Online Payment"}
                              onChange={() => handlePaymentMethodChange("Online Payment")}
                              className="focus:ring-action-primary text-primary-500 rounded-full border-slate-400 hover:border-slate-700 bg-transparent dark:border-slate-700 dark:hover:border-slate-500 dark:checked:bg-[#C1A868]-500 focus:ring-primary-500 w-6 h-6 hover:cursor-pointer"
                            />
                            <label className="pl-2.5 sm:pl-3 block text-slate-900 dark:text-slate-100 select-none text-sm font-medium font-primary">
                              Online Payment ({websiteData?.bankName})
                            </label>
                          </div>
                        )}

                        {/* Cash On Delivery  */}
                        {websiteData?.paymentMethods.includes("Cash On Delivery") && (
                          <div className="flex items-center text-sm sm ">
                            <input
                              type="radio"
                              value="Cash On Delivery"
                              name="paymentMethod"
                              checked={customerData?.paymentMethod === "Cash On Delivery"}
                              onChange={() => handlePaymentMethodChange("Cash On Delivery")}
                              className="focus:ring-action-primary text-primary-500 rounded-full border-slate-400 hover:border-slate-700 bg-transparent dark:border-slate-700 dark:hover:border-slate-500 dark:checked:bg-[#C1A868]-500 focus:ring-primary-500 w-6 h-6 hover:cursor-pointer"
                            />
                            <label className="pl-2.5 sm:pl-3 block text-slate-900 dark:text-slate-100 select-none text-sm font-medium font-primary">
                              Cash On Delivery (COD)
                            </label>
                          </div>
                        )}
                      </div>
                    </div>

                    {customerData?.paymentMethod === "Online Payment" && websiteData && (
                      <div className="mt-4">
                        <h3 className="text-lg font-semibold mb-3 text-green-500">Online Payment Instructions</h3>

                        <ul className="list-disc list-inside space-y-1 text-base text-slate-800 dark:text-slate-50 font-primary">
                          <li>
                            <span className="font-medium">Bank&nbsp;Name:</span> {websiteData.bankName}
                          </li>
                          <li>
                            <span className="font-medium">Account&nbsp;Holder:</span> {websiteData.accountHolder}
                          </li>
                          <li>
                            <span className="font-medium">Account&nbsp;Number:</span> {websiteData.accountNumber}
                          </li>
                          <li>
                            <span className="font-medium">Bank&nbsp;Mobile&nbsp;No.:</span> {websiteData.bankMobile}
                          </li>
                        </ul>

                        <p className="mt-4 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                          Please transfer{" "}
                          {customerData?.deliveryCharge ? (
                            <span className="text-[#C1A868] font-bold">{customerData?.deliveryCharge} OMR</span>
                          ) : (
                            "the required amount"
                          )}{" "}
                          to the account listed above using your
                          <strong>&nbsp;mobile or internet banking&nbsp;</strong>app. After the transfer is completed, Submit
                          the payment proof for the <strong>payment confirmation</strong>.
                        </p>

                        <div className="mt-4">
                          <label className="font-medium text-slate-900 dark:text-slate-200 text-sm">
                            Upload Payment Proof
                          </label>
                          <input
                            type="file"
                            name="image"
                            accept="image/*" // only images (optional)
                            onChange={handleFileChange}
                            className="mt-1 block w-full p-2 border border-gray-300 dark:bg-slate-800 dark:border-gray-600 rounded-md"
                          />

                          {image && (
                            <img
                              src={URL.createObjectURL(image)}
                              alt="Preview"
                              className="mt-3 h-32 object-contain rounded"
                            />
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-5 order-2 border border-gray-300 dark:border-gray-700 mt-5 lg:mt-0 lg:ms-5 rounded-xl overflow-hidden">
              <div className="border-b border-gray-300 dark:border-gray-700">
                <h3 className="text-lg font-semibold p-6">Order summary</h3>
              </div>

              <div>
                {myCartProducts?.map((product) => (
                  <div key={product?.id} className="rounded-lg p-3 flex items-center">
                    <div className="flex-shrink-0 w-20 lg:w-24">
                      <img src={product?.imageUrl} alt={product?.name} className="w-full h-auto rounded-md" />
                    </div>
                    <div className="flex-grow ml-2 lg:ml-3">
                      <Link
                        className="text-sm lg:text-base font-primary font-semibold dark:text-slate-50 transition-colors mb-1 hover:underline hover:text-blue-500"
                        to={`/product-details/${product?._id}`}
                      >
                        {product?.name?.length >= getSliceLength()
                          ? product?.name.slice(0, getSliceLength()) + "..."
                          : product?.name}
                      </Link>

                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex text-gray-600 text-sm md:text-base">
                            <span className="mr-2">
                              {product?.color !== "N/A" ? (
                                <>
                                  <span className="font-semibold text-sm md:text-base">Color:</span>{" "}
                                  <span>{product?.color}</span>
                                </>
                              ) : (
                                <></>
                              )}
                            </span>
                            <span className="mr-2">
                              {product?.size !== "N/A" ? (
                                <>
                                  <span className="font-semibold text-sm md:text-base">Size:</span>{" "}
                                  <span>{product?.size}</span>
                                </>
                              ) : (
                                <></>
                              )}
                            </span>
                          </div>
                          <div className="font-semibold text-sm md:text-base">
                            Price:{" "}
                            <span className="text-sm md:text-base text-amber-600 font-primary">
                              OMR {Number(product?.originalPrice).toFixed(3)}
                            </span>
                          </div>
                          <div className="font-semibold text-sm md:text-base">
                            Sub-Total:{" "}
                            <span className="text-sm md:text-base text-purple-600 font-primary">
                              OMR {(product?.originalPrice * product?.quantity).toFixed(3)}
                            </span>
                          </div>
                        </div>

                        <div>
                          {/* Quantity update buttons */}
                          <div className="w-full flex items-center justify-center bg-slate-100/70 dark:bg-slate-800/70 rounded-full">
                            <div className="flex items-center justify-between space-x-5 w-full">
                              <div className="flex items-center justify-between w-[80px]">
                                <button
                                  className="w-5 md:w-7 h-5 md:h-7 rounded-full flex items-center justify-center border border-slate-400 dark:border-slate-500 bg-white dark:bg-slate-900 focus:outline-none hover:border-slate-700 dark:hover:border-slate-400 disabled:hover:border-slate-400 dark:disabled:hover:border-slate-500 disabled:opacity-50 disabled:cursor-default"
                                  type="button"
                                  onClick={() => handleDecreaseQuantity(product?.id)}
                                  disabled={selectedQuantity === "1"}
                                >
                                  <FaMinus className="w-2 md:w-3 h-2 md:h-3 font-normal"></FaMinus>
                                </button>
                                <span className="select-none block flex-1 text-center text-sm md:text-base leading-none">
                                  {product?.quantity}
                                </span>
                                <button
                                  className="w-5 md:w-7 h-5 md:h-7 rounded-full flex items-center justify-center border border-slate-400 dark:border-slate-500 bg-white dark:bg-slate-900 focus:outline-none hover:border-slate-700 dark:hover:border-slate-400 disabled:hover:border-slate-400 dark:disabled:hover:border-slate-500 disabled:opacity-50 disabled:cursor-default"
                                  type="button"
                                  onClick={() => handleIncreaseQuantity(product?.id)}
                                >
                                  <FaPlus className="w-2 md:w-3 h-2 md:h-3 font-normal"></FaPlus>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pricing count part */}
              <div className="p-3 border-b border-t border-gray-300 dark:border-gray-700">
                <div>
                  {myCartProducts.length > 0 ? (
                    <div className="py-1 font-bold text-lg flex justify-between items-center font-primary">
                      <span className="me-1">Sub-Total:</span>
                      <span className="text-blue-500">OMR {subTotal.toFixed(3)}</span>
                    </div>
                  ) : (
                    <></>
                  )}

                  <div className="py-1 font-bold text-lg flex justify-between items-center font-primary">
                    <span className="text-blue-600 text-base font-bold">
                      {customerData?.deliveryArea ? customerData?.deliveryArea : "Delivery Area"}:
                    </span>
                    <span className="text-lg font-bold text-blue-600">OMR {customerData?.deliveryCharge.toFixed(3)}</span>
                  </div>

                  <div className="py-1 font-bold text-lg flex justify-between items-center font-primary">
                    <span className="text-green-600 text-base font-bold">Total:</span>
                    <span className="text-lg font-bold text-green-600">OMR {total.toFixed(3)}</span>
                  </div>
                </div>
              </div>

              <div className="p-3">
                {showPaymentProofWaring && (
                  <p className="font-primary text-yellow-500 text-base">{showPaymentProofWaring} </p>
                )}
                <div className="flex flex-col sm:flex-row pt-2.5 gap-3">
                  <button
                    onClick={handleSaveAndConfirmOrder}
                    disabled={disableConfirmButton}
                    className={`relative h-12 w-full inline-flex items-center justify-center rounded-md transition-colors text-sm sm:text-base font-medium py-3 px-4 sm:py-3.5 sm:px-6 ${
                      disableConfirmButton
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-[#C1A868] text-slate-50 hover:bg-slate-100 hover:text-slate-800 dark:bg-[#C1A868] dark:text-slate-50 shadow-xl"
                    } flex-1 flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-6000 dark:focus:ring-offset-0`}
                  >
                    {isLoading ? "Please Wait..." : "Confirm Order"}
                  </button>

                  <Link
                    to={`/product-details/${productData?.[0]?.id}`}
                    className="relative h-12 w-full inline-flex items-center justify-center rounded-md text-sm sm:text-base font-medium py-3 px-4 sm:py-3.5 sm:px-6 disabled:bg-opacity-90 bg-red-500 text-slate-50 hover:bg-red-600 hover:text-white dark:bg-red-500 dark:hover:bg-red-600 dark:hover:text-white dark:text-slate-50 transition-colors duration-300 shadow-xl flex-1 flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-6000 dark:focus:ring-offset-0"
                  >
                    Cancel Order
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutCard;
