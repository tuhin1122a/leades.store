import { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";

const AllUsers = () => {
  const [users, setUsers] = useState([]);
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

  const toggleUserRole = async (userId, currentRole) => {
    const newRole = currentRole === "admin" ? "customer" : "admin";
    try {
      const response = await fetch(`${import.meta.env.VITE_SERVER}/updateUser/${userId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ role: newRole }),
      });

      if (response.ok) {
        // Update the user's role in the state
        setUsers((prevUsers) => prevUsers.map((user) => (user._id === userId ? { ...user, role: newRole } : user)));
        // Show success message
        Swal.fire({
          icon: "success",
          title: "User role updated successfully!",
          showConfirmButton: false,
          timer: 1500,
        });
      } else {
        console.error("Failed to update user role");
        // Show error message
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Failed to update user role",
        });
      }
    } catch (error) {
      console.error("Error updating user role:", error);
      // Show error message
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Error updating user role",
      });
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
                  <span className={user.role === "admin" ? "text-green-500" : "text-red-500"}>{user?.role}</span>
                </td>
                <td className="table-cell px-6 py-4 whitespace-nowrap">
                  {/* Differentiate action button color */}
                  <div className="flex justify-center items-center gap-2">
                    <button
                      onClick={() => toggleUserRole(user._id, user.role)}
                      className={
                        user.role === "admin"
                          ? "px-4 py-2 w-5/6 md:w-3/4 lg:w-2/3 bg-red-500 text-white rounded"
                          : "px-4 py-2 w-5/6 md:w-3/4 lg:w-2/3 bg-green-500 text-white rounded"
                      }
                    >
                      {user.role === "admin" ? "Demote to Customer" : "Promote to Admin"}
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
