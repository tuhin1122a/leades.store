import { Link } from "react-router-dom";

const OrderSuccess = () => {
  return (
    <div className="bg-white text-slate-800 dark:bg-[#0F1824] dark:text-slate-50 lg:min-h-screen py-10 lg:py-0 px-5 lg:px-0 flex justify-center items-center">
      <div className="max-w-lg text-center bg-gray-100 dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
        <div className="flex justify-center mb-4">
          <svg
            className="w-16 h-16 text-[#C1A868]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 12l2 2 4-4M20 12a8 8 0 11-16 0 8 8 0 0116 0z"
            ></path>
          </svg>
        </div>
        <h2 className="text-2xl font-semibold mb-2">Thank You!!</h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
          Your Order Successfully Done. You will get your order within 1-2 Business Days.
        </p>
        <p className="text-gray-600 dark:text-gray-400 mb-6">We will call to confirm before preparing for delivery.</p>
        <Link to="/" className="bg-[#C1A868] hover:bg-teal-600 text-white px-5 py-2 rounded-lg transition">
          Go To Home
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
