import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";

const ManageSlider = () => {
  const [sliders, setSliders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (sliders) {
      setLoading(false);
    }
  }, [sliders]);

  useEffect(() => {
    const fetchSliders = async () => {
      setLoading(true); // Set loading to true before fetching data
      try {
        const response = await fetch(`${import.meta.env.VITE_SERVER}/getSliders`);
        const data = await response.json();
        setSliders(data);
      } catch (error) {
        console.error("Error fetching slide data:", error);
        setLoading(false); // Set loading to false if there's an error
      }
    };

    fetchSliders();
  }, []);

  const handleDelete = async (id) => {
    // Ask for confirmation before deleting
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you really want to delete this slide?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, keep it",
    });

    if (result.isConfirmed) {
      // Proceed with delete if confirmed
      try {
        const response = await fetch(`${import.meta.env.VITE_SERVER}/deleteSlider/${id}`, {
          method: "DELETE",
        });
        if (response.ok) {
          Swal.fire({
            title: "Deleted!",
            text: "Slide deleted successfully",
            icon: "success",
            confirmButtonText: "OK",
          });
          setSliders(sliders.filter((slide) => slide?._id !== id));
        } else {
          throw new Error("Failed to delete");
        }
      } catch (error) {
        Swal.fire({
          title: "Error!",
          text: "Failed to delete slide",
          icon: "error",
          confirmButtonText: "OK",
        });
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="font-primary">
      <div className="md:flex justify-between items-center mb-5">
        <h1 className="text-3xl md:text-4xl font-semibold dark:text-neutral-100">Manage Slide</h1>
        <div className="mb-4 mt-4 md:mt-0 flex justify-end">
          <Link to="/dashboard/addSlide" className="bg-blue-500 text-white px-4 py-2 rounded transition">
            Add Slide
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="shadow border-b border-gray-200 dark:border-gray-700 sm:rounded-lg">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-slate-950">
              <tr className="table-row">
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-neutral-100 uppercase tracking-wider">
                  #
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-neutral-100 uppercase tracking-wider">
                  Image
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-neutral-100 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-800 divide-y divide-gray-200 dark:divide-gray-700">
              {sliders.map((slide, index) => (
                <tr
                  key={slide?._id}
                  className={index % 2 === 0 ? "bg-gray-50 dark:bg-gray-900" : "bg-white dark:bg-gray-800"}
                >
                  <td className="px-6 py-2 whitespace-nowrap">
                    <span className="inline">{index + 1}</span>
                  </td>
                  <td className="px-6 py-2 whitespace-nowrap">
                    <img src={slide?.image} className="w-32 h-12 object-cover" alt={slide?.title} />
                  </td>
                  <td className="w-2/12 px-6 py-2 whitespace-nowrap">
                    <div className="flex items-center justify-around">
                      <Link to={`/dashboard/updateSlider/${slide?._id}`}>
                        <FaEdit className="text-blue-500 cursor-pointer" />
                      </Link>
                      <FaTrash className="text-red-500 cursor-pointer" onClick={() => handleDelete(slide?._id)} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageSlider;
