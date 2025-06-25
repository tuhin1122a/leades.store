import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "./useAxiosSecure";
import { useContext } from "react";
import { AuthContext } from "../Providers/AuthProvider/AuthProvider";

const useManager = () => {
  const { user } = useContext(AuthContext);
  const [axiosSecure] = useAxiosSecure();

  const { data: isManager, isLoading: isManagerLoading } = useQuery({
    queryKey: ["isManager", user?.email],

    queryFn: async () => {
      const res = await axiosSecure.get(`/manager/${user?.email}`);
      // console.log("is manager response", res);
      return res.data.manager;
    },
  });
  return [isManager, isManagerLoading];
};
export default useManager;
