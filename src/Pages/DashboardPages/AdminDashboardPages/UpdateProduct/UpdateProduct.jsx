import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

const UpdateProduct = () => {
  const [product, setProduct] = useState(null);
  const [subCategories, setSubCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [images, setImages] = useState([null, null, null, null]);
  const navigate = useNavigate();
  const { id } = useParams();
  const { register, handleSubmit, setValue } = useForm();

  const imageHostingAPIKey = import.meta.env.VITE_image_hosting_api_key;
  const imageHostingURL = `https://api.imgbb.com/1/upload?expiration=157680000&key=${imageHostingAPIKey}`;

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_SERVER}/product/${id}`);
        if (response.ok) {
          const data = await response.json();
          setProduct(data?.data);
        } else {
          console.error("Error fetching product");
        }
      } catch (error) {
        console.error("Error:", error);
      }
    };

    fetchProduct();
  }, [id]);

  // Define categories and their corresponding sub-categories
  const categorySubCategoryMap = useMemo(
    () => ({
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
    }),
    []
  );

  useEffect(() => {
    if (product) {
      Object.keys(product).forEach((key) => setValue(key, product[key]));
      setSubCategories(categorySubCategoryMap[product.category] || []);
      setImages(product.images || [null, null, null, null]);
    }
  }, [product, setValue, categorySubCategoryMap]);

  const handleCategoryChange = (selectedCategory) => {
    setSubCategories(categorySubCategoryMap[selectedCategory] || []);
  };

  const handleImageInputChange = (e, index) => {
    const updatedImages = [...images];
    updatedImages[index] = e.target.files[0];
    setImages(updatedImages);
  };

  const handleUpdateProduct = async (data) => {
    setIsLoading(true);
    try {
      const uploadImage = async (file) => {
        const formData = new FormData();
        formData.append("image", file);
        const response = await fetch(imageHostingURL, { method: "POST", body: formData });
        const responseData = await response.json();
        return responseData.data.url;
      };

      const uploadedImageUrls = await Promise.all(
        images.map((image, index) => (image && typeof image !== "string" ? uploadImage(image) : product.images[index]))
      );

      const productInfo = {
        ...data,
        images: uploadedImageUrls,
      };

      const response = await fetch(`${import.meta.env.VITE_SERVER}/updateProduct/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productInfo),
      });

      if (response.ok) {
        Swal.fire({
          icon: "success",
          title: "Product Updated!",
          text: "Your product has been successfully updated.",
        });
        navigate("/dashboard/allProducts");
      } else {
        Swal.fire({
          icon: "error",
          title: "Error!",
          text: "Something went wrong while updating the product.",
        });
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="py-5 px-5 bg-white text-slate-800 dark:bg-[#132337] dark:text-slate-50">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold uppercase">UPDATE A PRODUCT</h1>
        <div className="h-1 bg-white mt-2 w-20 mx-auto"></div>
      </div>

      <form onSubmit={handleSubmit(handleUpdateProduct)}>
        <div className="mb-4">
          <label className="block text-sm font-bold mb-2" htmlFor="name">
            Product Title
          </label>
          <input
            id="name"
            name="name"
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
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="w-full bg-white text-slate-800 dark:bg-[#132337] dark:text-slate-50 px-3 py-2 border rounded-md focus:outline-none focus:border-blue-500"
            >
              <option value="">Select Category</option>
              {Object.keys(categorySubCategoryMap).map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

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
              {["New Arrivals", "Most Popular", "Best Selling"].map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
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
              defaultValue={product?.originalPrice}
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
              defaultValue={product?.offerPrice}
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
              defaultValue={product?.reviews}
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
                Image {index + 1}(W & H: 1080px)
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
          {isLoading ? "Updating..." : "Update"}
        </button>
      </form>
    </div>
  );
};

export default UpdateProduct;
