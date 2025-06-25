import axios from "axios";
import { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";

const AllUsers = () => {
  const [users, setUsers] = useState([]);
  const [isManagerLoading, setIsManagerLoading] = useState(false);
  const [isAdminLoading, setIsAdminLoading] = useState(false);

  useEffect(() => {
    // Fetch users from the API endpoint
    const fetchUsers = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_SERVER}/users`);
        if (response.ok) {
          const data = await response.json();
          setUsers(data);
        } else {
          console.error("Error fetching users");
        }
      } catch (error) {
        console.error("Error:", error);
      }
    };

    fetchUsers();
  }, []);

  //   Handle user "manager" role
  const handleUserManagerRole = async (user) => {
    setIsManagerLoading(true);

    let role = user?.role === "manager" ? "customer" : "manager";

    try {
      const res = await axios.put(`${import.meta.env.VITE_SERVER}/updateUserRole/${user?._id}`, {
        role,
      });
      const successMessage = res?.data?.message || "Success";
      setUsers((prev) => prev.map((u) => (u._id === user._id ? { ...u, role } : u)));

      Swal.fire({
        position: "top-end",
        icon: "success",
        title: successMessage,
        showConfirmButton: false,
        timer: 1500,
      });
    } catch (error) {
      const errorMessage = error?.response?.data?.message || error?.message || "Something went wrong!";
      Swal.fire({
        position: "top-end",
        icon: "error",
        title: errorMessage,
        showConfirmButton: false,
        timer: 1500,
      });
    } finally {
      setIsManagerLoading(false);
    }
  };

  //   Handle user "Admin" role
  const handleUserAdminRole = async (user) => {
    setIsAdminLoading(true);

    let role = user?.role === "admin" ? "customer" : "admin";

    try {
      const res = await axios.put(`${import.meta.env.VITE_SERVER}/updateUserRole/${user?._id}`, {
        role,
      });
      const successMessage = res?.data?.message || "Success";
      setUsers((prev) => prev.map((u) => (u._id === user._id ? { ...u, role } : u)));

      Swal.fire({
        position: "top-end",
        icon: "success",
        title: successMessage,
        showConfirmButton: false,
        timer: 1500,
      });
    } catch (error) {
      const errorMessage = error?.response?.data?.message || error?.message || "Something went wrong!";
      Swal.fire({
        position: "top-end",
        icon: "error",
        title: errorMessage,
        showConfirmButton: false,
        timer: 1500,
      });
    } finally {
      setIsAdminLoading(false);
    }
  };

  const handleDelete = async (id) => {
    // Ask for confirmation before deleting
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you really want to delete this user?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, keep it",
    });

    if (result.isConfirmed) {
      // Proceed with delete if confirmed
      try {
        // Delete the user from database
        const response = await fetch(`${import.meta.env.VITE_SERVER}/deleteUser/${id}`, {
          method: "DELETE",
        });
        if (response.ok) {
          Swal.fire({
            title: "Deleted!",
            text: "User deleted successfully",
            icon: "success",
            confirmButtonText: "OK",
          });
          setUsers(users.filter((user) => user?._id !== id));
        } else {
          throw new Error("Failed to delete");
        }
      } catch (error) {
        Swal.fire({
          title: "Error!",
          text: "Failed to delete user",
          icon: "error",
          confirmButtonText: "OK",
        });
      }
    }
  };

  return (
    <div className="">
      <h1 className="bg-white text-slate-800 dark:bg-[#132337] dark:text-slate-50 text-base font-semibold font-secondary text-start p-5">
        View All Users
      </h1>

      <div className="bg-white shadow-md overflow-x-auto">
        <table className="w-full table-auto">
          {/* head */}
          <thead className="bg-slate-100 text-slate-800 dark:bg-[#1C2E45] dark:text-slate-50">
            <tr>
              <th className="px-4 py-2 text-center">#</th>
              <th className="px-4 py-2 text-center">Name</th>
              <th className="px-4 py-2 text-center">Email</th>
              <th className="px-4 py-2 text-center">Role</th>
              <th className="px-4 py-2 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white text-slate-800 dark:bg-[#132337] dark:text-slate-50">
            {users.map((user, index) => (
              <tr key={user?._id} className="border-t">
                <td className="px-4 py-2 text-center">{index + 1}</td>
                <td className="px-4 py-2 text-center">{user?.name}</td>
                <td className="px-4 py-2 text-center">{user?.email}</td>
                <td className="table-cell px-6 py-4 whitespace-nowrap text-center">
                  {/* Differentiate role color */}
                  <span
                    className={
                      user?.role === "admin"
                        ? "text-green-500"
                        : user?.role === "manager"
                        ? "text-yellow-500"
                        : "text-red-500"
                    }
                  >
                    {user?.role}
                  </span>
                </td>
                <td className="table-cell px-6 py-4 whitespace-nowrap">
                  {/* Differentiate action button color */}
                  <div className="flex justify-center items-center gap-2">
                    <button
                      onClick={() => handleUserManagerRole(user)}
                      className={
                        user?.role === "manager"
                          ? "w-full h-12 rounded bg-red-500 dark:bg-red-500 hover:bg-red-600 dark:hover:bg-red-600 transition-colors duration-300 text-white dark:text-white flex justify-center items-center pl-2.5 md:pl-3 lg:pl-5 font-primary text-center text-[15px] font-medium"
                          : "w-full h-12 rounded bg-yellow-500 dark:bg-yellow-500 hover:bg-yellow-600 dark:hover:bg-yellow-600 transition-colors duration-300 text-white dark:text-white flex justify-center items-center pl-2.5 md:pl-3 lg:pl-5 font-primary text-center text-[15px] font-medium"
                      }
                    >
                      {user?.role === "manager" ? (
                        <p>{isManagerLoading ? "Loading... Please Wait!" : "Remove Manager"}</p>
                      ) : (
                        <p>{isManagerLoading ? "Loading... Please Wait!" : "Make Manager"}</p>
                      )}
                    </button>

                    <button
                      onClick={() => handleUserAdminRole(user)}
                      className={
                        user?.role === "admin"
                          ? "w-full h-12 rounded bg-red-500 dark:bg-red-500 hover:bg-red-600 dark:hover:bg-red-600 transition-colors duration-300 text-white dark:text-white flex justify-center items-center pl-2.5 md:pl-3 lg:pl-5 font-primary text-center text-[15px] font-medium"
                          : "w-full h-12 rounded bg-green-500 dark:bg-green-500 hover:bg-green-600 dark:hover:bg-green-600 transition-colors duration-300 text-white dark:text-white flex justify-center items-center pl-2.5 md:pl-3 lg:pl-5 font-primary text-center text-[15px] font-medium"
                      }
                    >
                      {user?.role === "admin" ? (
                        <p>{isAdminLoading ? "Loading... Please Wait!" : "Remove Admin"}</p>
                      ) : (
                        <p>{isAdminLoading ? "Loading... Please Wait!" : "Make Admin"}</p>
                      )}
                    </button>
                    <button className="w-1/6 md:w-1/3 lg:w-1/3">
                      <FaTrash className="text-red-500 cursor-pointer" onClick={() => handleDelete(user?._id)} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllUsers;
