import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const useWebsite = () => {
  const {
    isPending: isWebsiteDataLoading,
    data: websiteData = {},
    refetch: refetchWebsiteData,
  } = useQuery({
    queryKey: ["Website"],
    queryFn: async () => {
      const res = await axios.get(`${import.meta.env.VITE_SERVER}/getWebsiteInfo`);
      return res?.data && res?.data?.data;
    },
  });

  return { websiteData, isWebsiteDataLoading, refetchWebsiteData };
};

export default useWebsite;
