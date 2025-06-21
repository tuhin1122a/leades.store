import { useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { BsDatabaseFillAdd } from "react-icons/bs";
import { IoArrowBackOutline } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import useWebsite from "../../../../Hooks/useWebsite";

const UpdateWebsite = () => {
  const { websiteData, isWebsiteDataLoading, refetchWebsiteData } = useWebsite();
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);

    try {
      const res = await axios.put(`${import.meta.env.VITE_SERVER}/updateWebsiteInfo`, data);

      const successMessage = res?.data?.message || "Successfully Updated The Information!";
      refetchWebsiteData();
      Swal.fire({
        title: successMessage,
        icon: "success",
      });
      navigate("/dashboard");
    } catch (error) {
      const errorMessage = error?.response?.data?.message || error?.message || "Something went wrong!";
      Swal.fire({
        title: errorMessage,
        icon: "error",
      });
    } finally {
      setIsLoading(false);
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
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-12 gap-5 py-5">
        {/* Email Address */}
        <div className="relative col-span-12 lg:col-span-6">
          <label className="block mb-2.5 text-base font-primary font-medium text-black dark:text-white">
            Write Email Address
          </label>

          <input
            type="email"
            {...register("emailAddress", { required: true })}
            placeholder="aminulislamemon2002@gmail.com"
            defaultValue={websiteData?.emailAddress}
            className="w-full p-3.5 rounded-md bg-gray-100 dark:bg-dark text-black dark:text-white border border-gray-300 dark:border-gray-700 font-primary text-base font-medium focus:outline-none"
          />

          <p className="text-primary font-primary text-base font-medium mt-2">
            {errors?.emailAddress && <span>Please Write Email Address</span>}
          </p>
        </div>

        {/* WhatsApp Number */}
        <div className="relative col-span-12 lg:col-span-6">
          <label className="block mb-2.5 text-base font-primary font-medium text-black dark:text-white">
            Enter WhatsApp Number
          </label>

          <input
            type="number"
            {...register("whatsappNumber", { required: true })}
            placeholder="8801719006757"
            defaultValue={websiteData?.whatsappNumber}
            className="w-full p-3.5 rounded-md bg-gray-100 dark:bg-dark text-black dark:text-white border border-gray-300 dark:border-gray-700 font-primary text-base font-medium focus:outline-none"
          />

          <p className="text-primary font-primary text-base font-medium mt-2">
            {errors?.whatsappNumber && <span>Please Enter WhatsApp Number</span>}
          </p>
        </div>

        {/* Contact Number */}
        <div className="relative col-span-12 lg:col-span-6">
          <label className="block mb-2.5 text-base font-primary font-medium text-black dark:text-white">
            Enter Contact Number
          </label>

          <input
            type="number"
            {...register("contactNumber", { required: true })}
            placeholder="8801719006757"
            defaultValue={websiteData?.contactNumber}
            className="w-full p-3.5 rounded-md bg-gray-100 dark:bg-dark text-black dark:text-white border border-gray-300 dark:border-gray-700 font-primary text-base font-medium focus:outline-none"
          />

          <p className="text-primary font-primary text-base font-medium mt-2">
            {errors?.contactNumber && <span>Please Enter Contact Number</span>}
          </p>
        </div>

        {/* Messenger / Page Link */}
        <div className="relative col-span-12 lg:col-span-6">
          <label className="block mb-2.5 text-base font-primary font-medium text-black dark:text-white">
            Enter Messenger / Page Link
          </label>

          <input
            type="text"
            {...register("messenger", { required: true })}
            placeholder="https://www.facebook.com/messages/t/100053382669548/"
            defaultValue={websiteData?.messenger}
            className="w-full p-3.5 rounded-md bg-gray-100 dark:bg-dark text-black dark:text-white border border-gray-300 dark:border-gray-700 font-primary text-base font-medium focus:outline-none"
          />

          <p className="text-primary font-primary text-base font-medium mt-2">
            {errors?.messenger && <span>Please Enter Messenger / Page Link</span>}
          </p>
        </div>

        {/* Address */}
        <div className="relative col-span-12 lg:col-span-6">
          <label className="block mb-2.5 text-base font-primary font-medium text-black dark:text-white">Enter Address</label>

          <input
            type="text"
            {...register("address", { required: true })}
            placeholder="Shukrabad, Dhaka-1215, Bangladesh"
            defaultValue={websiteData?.address}
            className="w-full p-3.5 rounded-md bg-gray-100 dark:bg-dark text-black dark:text-white border border-gray-300 dark:border-gray-700 font-primary text-base font-medium focus:outline-none"
          />

          <p className="text-primary font-primary text-base font-medium mt-2">
            {errors?.address && <span>Please Enter Address</span>}
          </p>
        </div>

        {/* Location */}
        <div className="relative col-span-12 lg:col-span-6">
          <label className="block mb-2.5 text-base font-primary font-medium text-black dark:text-white">
            Enter Location
          </label>

          <input
            type="url"
            {...register("location", { required: false })}
            placeholder="https://maps.app.goo.gl/9NChHqB92VABX934A"
            defaultValue={websiteData?.location}
            className="w-full p-3.5 rounded-md bg-gray-100 dark:bg-dark text-black dark:text-white border border-gray-300 dark:border-gray-700 font-primary text-base font-medium focus:outline-none"
          />

          <p className="text-primary font-primary text-base font-medium mt-2">
            {errors?.location && <span>Please Enter Location</span>}
          </p>
        </div>

        {/* Marquee */}
        <div className="relative col-span-12 lg:col-span-6">
          <label className="block mb-2.5 text-base font-primary font-medium text-black dark:text-white">Write Marquee</label>

          <input
            type="text"
            {...register("marquee", { required: false })}
            placeholder="We provide hight quality and distinctive design to suit all"
            defaultValue={websiteData?.marquee}
            className="w-full p-3.5 rounded-md bg-gray-100 dark:bg-dark text-black dark:text-white border border-gray-300 dark:border-gray-700 font-primary text-base font-medium focus:outline-none"
          />

          <p className="text-primary font-primary text-base font-medium mt-2">
            {errors?.marquee && <span>Please Enter Marquee</span>}
          </p>
        </div>

        {/* Cancel and Submit Button */}
        <div className="relative col-span-12 flex justify-center items-center gap-2.5 lg:gap-5">
          <Link
            to="/dashboard"
            className="py-3.5 px-5 bg-red-500 hover:bg-red-600 text-white hover:text-white transition-colors duration-300 text-base font-primary font-medium rounded-md flex justify-center items-center gap-2.5"
          >
            <IoArrowBackOutline className="text-white group-hover:text-red-500 text-xl"></IoArrowBackOutline>{" "}
            <span>Cancel</span>
          </Link>

          <button
            type="submit"
            className="py-2.5 px-5 bg-blue-500 hover:bg-blue-600 text-white hover:text-white transition-colors duration-300 text-base font-primary font-medium rounded-md flex justify-center items-center gap-2.5"
          >
            <BsDatabaseFillAdd size={18} className="text-white"></BsDatabaseFillAdd>
            <span>{isLoading ? "Processing..." : "Update"}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateWebsite;
