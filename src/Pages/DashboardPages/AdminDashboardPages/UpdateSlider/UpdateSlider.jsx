import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

const UpdateSlider = () => {
  const { register, handleSubmit } = useForm();
  const { id } = useParams();
  const [sliderData, setSliderData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch equipment data for the specified id
    const fetchSliderData = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_SERVER}/getSlider/${id}`);
        if (response.ok) {
          const data = await response.json();
          setSliderData(data);
        } else {
          throw new Error("Failed to fetch equipment data");
        }
      } catch (error) {
        console.error(error);
        // Handle error, maybe redirect or show an error message
      }
    };

    fetchSliderData();
  }, [id]);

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

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      let imageUrl = "";

      if (data.image && data.image[0]) {
        imageUrl = await uploadImageToImgBB(data.image[0]);
      }

      data.image = imageUrl || sliderData?.image;
      data.time = new Date().toISOString(); // Add current date and time

      const response = await fetch(`${import.meta.env.VITE_SERVER}/updateSlider/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        Swal.fire({
          title: "Success!",
          text: "Slider data update successfully",
          icon: "success",
          confirmButtonText: "OK",
        });
        navigate("/dashboard/manageSlider");
      } else {
        Swal.fire({
          title: "Error!",
          text: "Failed to update slider data",
          icon: "error",
          confirmButtonText: "OK",
        });
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: "Error!",
        text: "Failed to update slider data",
        icon: "error",
        confirmButtonText: "OK",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-0 md:p-3 lg:p-5 font-primary">
      <h1 className="text-3xl md:text-4xl font-semibold text- dark:text-neutral-100 text-center">Update Slider</h1>

      {sliderData && (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-lg font-medium text-gray-700 dark:text-neutral-100">
              Update Slider Image (Width: 900px & Height: 450px)
            </label>
            <input
              type="file"
              {...register("image")}
              className="mt-1 block w-full p-2 border border-gray-300 dark:bg-slate-800 dark:border-gray-600 rounded-md"
            />
          </div>

          <button type="submit" disabled={isLoading} className="w-full bg-blue-500 text-white p-2 rounded">
            {isLoading ? "Updating..." : "Update"}
          </button>
        </form>
      )}
    </div>
  );
};

export default UpdateSlider;
