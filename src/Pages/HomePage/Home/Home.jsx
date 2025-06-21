import TopBanner from "../HomePageSections/TopBanner/TopBanner";
import MostPopularItem from "../HomePageSections/MostPopularItem/MostPopularItem";
import NewArrivals from "../HomePageSections/NewArrivals/NewArrivals";
import PopularCategory from "../HomePageSections/PopularCategory/PopularCategory";
import GiftICollections from "../HomePageSections/GiftICollections/GiftICollections";

const Home = () => {
  return (
    <div>
      <div className="bg-white text-slate-800 dark:bg-[#0F1824] dark:text-slate-50">
        <TopBanner></TopBanner>
        <NewArrivals></NewArrivals>
        <PopularCategory></PopularCategory>
        <MostPopularItem></MostPopularItem>
        <GiftICollections></GiftICollections>
      </div>
    </div>
  );
};

export default Home;
