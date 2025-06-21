import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const AddProduct = () => {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [subCategories, setSubCategories] = useState([]);
  const navigate = useNavigate();

  // Define categories and their corresponding sub-categories
  const categorySubCategoryMap = {
    "Women Items": [
      "Jewelry",
      "Bags",
      "Clothing",
      "Cosmetics",
      "Shoes",
      "Accessories",
      "Watches",
      "Sportswear",
      "Swimwear",
      "Lingerie",
      "New Women Items",
    ],

    "Men Items": [
      "Clothing",
      "Watches",
      "Shoes",
      "Accessories",
      "Sportswear",
      "Grooming",
      "Sunglasses",
      "Bags",
      "Wallets",
      "Belts",
      "New Men Items",
    ],

    "Health and Beauty": [
      "Skincare",
      "Haircare",
      "Makeup",
      "Fragrances",
      "Health Supplements",
      "Personal Care",
      "Beauty Tools",
      "Oral Care",
      "Bath & Body",
      "Men's Grooming",
      "Spa & Relaxation",
    ],

    "Baby and Kids": [
      "Clothing",
      "Diapers",
      "Baby Gear",
      "Feeding",
      "Toys",
      "Health & Safety",
      "Nursery",
      "Baby Care",
      "Gifts",
      "Books",
      "New Baby Items",
    ],

    "Gadget Items": [
      "Smartphones & Accessories",
      "Wearable Technology",
      "Audio & Headphones",
      "Computer Peripherals",
      "Home Automation",
      "Gaming Gadgets",
      "Health & Fitness Gadgets",
      "Photography & Video Gadgets",
      "Travel Gadgets",
      "Novelty Gadgets",
      "Smartphones",
      "Cases & Covers",
      "Screen Protectors",
      "Chargers & Cables",
      "Power Banks",
      "Wireless Earbuds",
      "Over-Ear Headphones",
      "Bluetooth Speakers",
      "Smart Lights",
      "Smart Plugs",
      "Smart Thermostats",
      "Smart Locks",
      "Security Cameras",
      "Voice Assistants",
    ],

    "Kitchen Items": [
      "Cookware",
      "Bakeware",
      "Tableware",
      "Kitchen Storage",
      "Kitchen Tools & Gadgets",
      "Small Appliances",
      "Cutlery",
      "Glassware",
      "Cleaning Supplies",
      "Food Storage",
      "New Kitchen Items",
    ],

    "Bag Items": [
      "Luxury Bags",
      "Vanity Bags",
      "Tote Bags",
      "Clutch Bags",
      "Crossbody Bags",
      "Shoulder Bags",
      "Satchel Bags",
      "School Bags",
      "Barrel Bags",
      "Messenger Bags",
      "Belt Bags",
      "Laptop Bags",
      "Portable Hyperbaric Bags",
      "Gym Bags",
      "Coin Purses",
      "Bermuda Bags",
      "Backpacks",
      "New Bag Items",
    ],

    "Home and Living": [
      "Tools & Hardware",
      "Building Materials",
      "Plumbing",
      "Electrical",
      "Paint & Supplies",
      "Flooring",
      "Lighting",
      "Furniture",
      "Outdoor Living",
      "Home Decor",
      "Others",
    ],

    "Home & Living": [
      "Furniture",
      "Home Decor",
      "Kitchen & Dining",
      "Bedding & Bath",
      "Storage & Organization",
      "Home Appliances",
      "Pet Supplies",
      "Lighting",
      "Outdoor Furniture",
      "Cleaning Supplies",
      "New Home Items",
    ],

    "100 TK Items": [
      "Kitchen Tools",
      "Household Essentials",
      "Stationery",
      "Cleaning Supplies",
      "Personal Care Items",
      "Toys",
      "Gardening Tools",
      "Pet Accessories",
      "Storage Solutions",
      "Decorative Items",
      "New 100 TK Items",
    ],

    "Cosmetics and Accessories": [
      "Face Makeup",
      "Eye Makeup",
      "Lip Makeup",
      "Skincare",
      "Nail Products",
      "Fragrances",
      "Hair Care",
      "Bath & Body",
      "Men’s Grooming",
      "Makeup Tools",
      "Others",
    ],

    "Electronics and Appliances": [
      "Smartphones",
      "Laptops & Computers",
      "Cameras & Photography",
      "Audio & Headphones",
      "Wearable Technology",
      "Kitchen Appliances",
      "Home Appliances",
      "Personal Care Appliances",
      "Health & Fitness Gadgets",
      "Gaming Consoles",
      "Smart Home Devices",
    ],

    "Fashion and Accessories": [
      "Men's Fashion",
      "Women's Fashion",
      "Kids' Fashion",
      "Jewelry",
      "Handbags & Wallets",
      "Watches",
      "Shoes",
      "Accessories",
      "Sunglasses",
      "Hats & Caps",
      "Scarves & Wraps",
    ],
  };

  // Function to handle category change
  const handleCategoryChange = (selectedCategory) => {
    const selectedSubCategories = categorySubCategoryMap[selectedCategory] || [];
    setSubCategories(selectedSubCategories);
  };

  const image_hosting_api_key = import.meta.env.VITE_image_hosting_api_key;
  const expiration_seconds = 157680000;
  const image_hosting_url = `https://api.imgbb.com/1/upload?expiration=${expiration_seconds}&key=${image_hosting_api_key}`;

  const handleImageInputChange = (e, index) => {
    const updatedImages = [...images];
    updatedImages[index] = e.target.files[0];
    setImages(updatedImages);
  };

  const { register, handleSubmit } = useForm();

  const handleAddProduct = async (data) => {
    setIsLoading(true);
    try {
      const uploadImage = async (file) => {
        const formData = new FormData();
        formData.append("image", file);
        const response = await fetch(image_hosting_url, {
          method: "POST",
          body: formData,
        });
        const responseData = await response.json();
        return responseData.data.url;
      };

      const uploadedImageUrls = await Promise.all(images.map(uploadImage));

      const productInfo = {
        name: data.name || "",
        videoLink: data.videoLink || "",
        category: data.category || "",
        subCategory: data.subCategory || "",
        sizes: data.sizes || [],
        colors: data.colors || [],
        images: uploadedImageUrls || [],
        originalPrice: data.originalPrice || "",
        offerPrice: data.offerPrice || "",
        reviews: data.reviews || "",
        description: data.description || "",
        productType: data.productType || "",
        createdAt: new Date().toISOString(), // Add current date and time
      };

      // Product added to database
      const response = await fetch(`${import.meta.env.VITE_SERVER}/postProduct`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productInfo),
      });
      if (response.ok) {
        // Product successfully added
        Swal.fire({
          icon: "success",
          title: "Product Added!",
          text: "Your product has been successfully added.",
        });
        navigate("/dashboard/allProducts");
      } else {
        // Handle error case
        console.error("Error adding product");
        Swal.fire({
          icon: "error",
          title: "Error!",
          text: "Something went wrong while adding the product.",
        });
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-2 md:p-3 lg:p-5 bg-white text-slate-800 dark:bg-[#132337] dark:text-slate-50">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold">ADD A PRODUCT</h1>
        <div className="h-1 bg-white mt-2 w-20 mx-auto"></div>
      </div>

      <form onSubmit={handleSubmit(handleAddProduct)} className="">
        <div className="mb-4">
          <label className="block text-sm font-bold mb-2" htmlFor="name">
            Product Title
          </label>
          <input
            id="name"
            name="name"
            placeholder="Write product title"
            type="text"
            {...register("name")}
            className="w-full bg-white text-slate-800 dark:bg-[#132337] dark:text-slate-50 px-3 py-2 border rounded-md focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-bold mb-2" htmlFor="description">
            Product Description
          </label>
          <textarea
            id="description"
            name="description"
            placeholder="Write Product Description"
            type="text"
            rows="10"
            {...register("description")}
            className="w-full bg-white text-slate-800 dark:bg-[#132337] dark:text-slate-50 px-3 py-2 border rounded-md focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-bold mb-2" htmlFor="videoLink">
            Product Video Link
          </label>
          <input
            id="videoLink"
            name="videoLink"
            placeholder="Write Product Video Link"
            type="text"
            {...register("videoLink")}
            className="w-full bg-white text-slate-800 dark:bg-[#132337] dark:text-slate-50 px-3 py-2 border rounded-md focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-5 lg:gap-10">
          {/* Product Category */}
          <div className="w-full mb-4">
            <label className="block text-sm font-bold mb-2" htmlFor="category">
              Category
            </label>
            <select
              id="category"
              name="category"
              {...register("category")}
              className="w-full bg-white text-slate-800 dark:bg-[#132337] dark:text-slate-50 px-3 py-2 border rounded-md focus:outline-none focus:border-blue-500"
              onChange={(e) => handleCategoryChange(e.target.value)}
            >
              <option value="">Select Category</option>
              <option value="Women Items">Women Items</option>
              <option value="Men Items">Men Items</option>
              <option value="Health and Beauty">Health and Beauty</option>
              <option value="Baby and Kids">Baby and Kids</option>
              <option value="Gadget Items">Gadget Items</option>
              <option value="Kitchen Items">Kitchen Items</option>
              <option value="Bag Items">Bag Items</option>
              <option value="Home and Living">Home and Living</option>
              <option value="100 TK Items">100 TK Items</option>
              <option value="Cosmetics and Accessories">Cosmetics and Accessories</option>
              <option value="Electronics and Appliances">Electronics and Appliances</option>
              <option value="Fashion and Accessories">Fashion and Accessories</option>
            </select>
          </div>

          {/* Product Sub-Category according to Category */}
          <div className="w-full mb-4">
            <label className="block text-sm font-bold mb-2" htmlFor="subCategory">
              Sub-Category
            </label>
            <select
              id="subCategory"
              name="subCategory"
              {...register("subCategory")}
              className="w-full bg-white text-slate-800 dark:bg-[#132337] dark:text-slate-50 px-3 py-2 border rounded-md focus:outline-none focus:border-blue-500"
            >
              <option value="">Select Sub-Category</option>
              {subCategories.map((subCategory) => (
                <option key={subCategory} value={subCategory}>
                  {subCategory}
                </option>
              ))}
            </select>
          </div>

          {/* Product Type */}
          <div className="w-full mb-4">
            <label className="block text-sm font-bold mb-2" htmlFor="productType">
              Product Type
            </label>
            <select
              id="productType"
              name="productType"
              {...register("productType")}
              className="w-full bg-white text-slate-800 dark:bg-[#132337] dark:text-slate-50 px-3 py-2 border rounded-md focus:outline-none focus:border-blue-500"
            >
              <option value="">Select Product Type</option>
              <option value="New Arrivals">New Arrivals</option>
              <option value="Most Popular">Most Popular</option>
              <option value="Best Selling">Best Selling</option>
            </select>
          </div>
        </div>

        {/* Original price input field */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-10">
          <div className="w-full lg:mb-4">
            <label className="block text-sm font-bold mb-2" htmlFor="originalPrice">
              Original Price
            </label>
            <input
              id="originalPrice"
              name="originalPrice"
              placeholder="Enter original price"
              type="number"
              min="1"
              {...register("originalPrice")}
              className="w-full bg-white text-slate-800 dark:bg-[#132337] dark:text-slate-50 px-3 py-2 border rounded-md focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Offer Price input field */}
          <div className="w-full lg:mb-4">
            <label className="block text-sm font-bold mb-2" htmlFor="offerPrice">
              Offer Price
            </label>
            <input
              id="offerPrice"
              name="offerPrice"
              placeholder="Enter Offer Price"
              type="number"
              min="1"
              {...register("offerPrice")}
              className="w-full bg-white text-slate-800 dark:bg-[#132337] dark:text-slate-50 px-3 py-2 border rounded-md focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Reviews input field */}
          <div className="w-full mb-4">
            <label className="block text-sm font-bold mb-2" htmlFor="reviews">
              Reviews
            </label>
            <input
              id="reviews"
              name="reviews"
              placeholder="Enter product reviews"
              type="number"
              min="1"
              {...register("reviews")}
              className="w-full bg-white text-slate-800 dark:bg-[#132337] dark:text-slate-50 px-3 py-2 border rounded-md focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Images file here */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 lg:gap-10">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="w-full lg:mb-4">
              <label className="block text-sm font-bold mb-2" htmlFor={`image${index + 1}`}>
                Image {index + 1} (W & H: 1080px)
              </label>
              <input
                id={`image${index + 1}`}
                type="file"
                accept="image/*"
                onChange={(e) => handleImageInputChange(e, index)}
                className="w-full bg-white text-slate-800 dark:bg-[#132337] dark:text-slate-50 px-3 py-2 border rounded-md focus:outline-none focus:border-blue-500"
              />
              {images[index] && (
                <img
                  src={typeof images[index] === "string" ? images[index] : URL.createObjectURL(images[index])}
                  alt={`Selected ${index + 1}`}
                  className="mt-2 h-20 w-20 object-cover"
                />
              )}
            </div>
          ))}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 focus:outline-none"
        >
          {isLoading ? "Uploading..." : "Upload"}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
