import Swal from "sweetalert2";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaMinus, FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

const CartPage = () => {
  const { data: cart = [], refetch } = useQuery({
    queryKey: ["cartProducts"],
    queryFn: async () => {
      const res = await localStorage.getItem("cartProducts");
      return res ? JSON.parse(res) : [];
    },
  });

  const handleDeleteProduct = (productId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedProducts = cart.filter((product) => product?.id !== productId);
        localStorage.setItem("cartProducts", JSON.stringify(updatedProducts));
        refetch();

        Swal.fire("Deleted!", "Your product has been deleted.", "success");
      }
    });
  };

  const handleQuantityChange = (productId, newQuantity) => {
    const updatedProducts = cart.map((product) =>
      product?.id === productId ? { ...product, quantity: newQuantity } : product
    );

    localStorage.setItem("cartProducts", JSON.stringify(updatedProducts));
    refetch();
  };

  const handleIncreaseQuantity = (productId) => {
    const product = cart.find((product) => product?.id === productId);
    if (product) {
      handleQuantityChange(productId, product.quantity + 1);
    }
  };

  const handleDecreaseQuantity = (productId) => {
    const product = cart.find((product) => product?.id === productId);
    if (product && product.quantity > 1) {
      handleQuantityChange(productId, product.quantity - 1);
    }
  };

  const getSliceLength = () => {
    const w = window.innerWidth;
    if (w <= 400) return 28;
    if (w <= 768) return 55;
    return 70;
  };

  const getCartSliceLength = () => {
    const w = window.innerWidth;
    if (w <= 400) return 42;
    if (w <= 768) return 55;
    return 30;
  };

  const selectedProductsDetails = cart; // All are selected by default

  return (
    <div className="bg-white text-slate-800 dark:bg-[#0F1824] dark:text-slate-50">
      <div className="lg:w-[1200px] lg:mx-auto px-2.5 md:px-5 lg:px-0 py-2.5 md:py-3.5 lg:py-5 font-primary">
        <div className="mb-5 md:mb-7 lg:mb-8">
          <h1 className="font-primary text-xl md:text-2xl lg:text-3xl font-semibold text-primary dark:text-secondary">
            My Cart
          </h1>
        </div>

        <div className="grid grid-cols-12">
          <div className="col-span-12 lg:col-span-8 mb-5 lg:mb-0 lg:me-5 rounded-md border">
            {cart.map((product) => (
              <div key={product?._id} className="rounded-lg p-2.5 lg:p-4 flex items-center mb-4">
                <div className="flex-shrink-0 w-20 lg:w-24">
                  <img src={product?.imageUrl} alt={product?.name} className="w-full h-auto rounded-md" />
                </div>
                <div className="flex-grow ml-2 lg:ml-3">
                  <Link
                    className="text-lg font-secondary font-semibold dark:text-secondary transition-colors mb-1 hover:underline hover:text-blue-500"
                    to={`/product-details/${product?._id}`}
                  >
                    {product?.name?.length >= getSliceLength()
                      ? product?.name.slice(0, getSliceLength()) + "..."
                      : product?.name}
                  </Link>

                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex text-gray-600 text-lg">
                        {product?.color !== "N/A" && (
                          <span className="mr-2">
                            <span className="font-semibold">Color:</span> {product?.color}
                          </span>
                        )}
                        {product?.size !== "N/A" && (
                          <span className="mr-2">
                            <span className="font-semibold">Size:</span> {product?.size}
                          </span>
                        )}
                      </div>
                      <div className="font-semibold text-lg">
                        Price:{" "}
                        <span className="text-lg text-amber-600 font-secondary">
                          OMR {Number(product?.originalPrice).toFixed(3)}
                        </span>
                      </div>
                      <div className="font-semibold text-lg">
                        Sub-Total:{" "}
                        <span className="text-lg text-purple-600 font-secondary">
                          OMR {(product?.originalPrice * product?.quantity).toFixed(3)}
                        </span>
                      </div>
                    </div>

                    <div>
                      <div className="w-full flex items-center justify-center bg-slate-100/70 dark:bg-secondary/70 rounded-full">
                        <div className="flex items-center justify-between space-x-5 w-full">
                          <div className="flex items-center justify-between w-[80px]">
                            <button
                              className="w-5 md:w-7 h-5 md:h-7 rounded-full flex items-center justify-center border border-primary dark:border-primary bg-white dark:bg-secondary hover:border-primary disabled:opacity-50"
                              type="button"
                              onClick={() => handleDecreaseQuantity(product?.id)}
                              disabled={product?.quantity === 1}
                            >
                              <FaMinus className="w-2 md:w-3 h-2 md:h-3 text-primary" />
                            </button>
                            <span className="block flex-1 text-center text-lg">{product?.quantity}</span>
                            <button
                              className="w-5 md:w-7 h-5 md:h-7 rounded-full flex items-center justify-center border border-primary dark:border-primary bg-white dark:bg-secondary hover:border-primary"
                              type="button"
                              onClick={() => handleIncreaseQuantity(product?.id)}
                            >
                              <FaPlus className="w-2 md:w-3 h-2 md:h-3 text-primary" />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-center items-center">
                        <button onClick={() => handleDeleteProduct(product?.id)} className="text-red-600 mt-2">
                          <RiDeleteBin6Line className="w-6 h-6 md:w-7 md:h-7 hover:text-red-700 transition-colors" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="col-span-12 lg:col-span-4 rounded-md">
            <div className="rounded-md border p-2.5 lg:p-4">
              <h1 className="font-primary text-xl font-bold text-primary dark:text-secondary">Selected Products</h1>
              <ul>
                {selectedProductsDetails.map((product) => (
                  <li key={product.id} className="flex justify-between">
                    <span>
                      {product?.name?.length >= getCartSliceLength()
                        ? product?.name.slice(0, getCartSliceLength()) + "..."
                        : product?.name}
                    </span>
                    <span>OMR {(product?.originalPrice * product?.quantity).toFixed(3)}</span>
                  </li>
                ))}
              </ul>
              <hr className="my-2.5" />
              <div className="font-secondary font-semibold text-lg">
                <h1 className="flex justify-between">
                  <span>Total:</span>
                  <span className="text-lg text-purple-600">
                    OMR{" "}
                    {selectedProductsDetails
                      .reduce((acc, product) => acc + product?.originalPrice * product?.quantity, 0)
                      .toFixed(3)}
                  </span>
                </h1>
              </div>

              <Link to="/product-checkout" state={{ data: selectedProductsDetails }}>
                <button className="w-full mt-3 py-2 text-lg rounded-md border bg-[#0DA487] text-white hover:bg-opacity-90 transition-colors">
                  Proceed To Checkout
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
