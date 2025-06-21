import BestSellingProducts from "../HomePageSections/BestSellingProducts/BestSellingProducts";
import TopBanner from "../HomePageSections/TopBanner/TopBanner";
import MostPopularItem from "../HomePageSections/MostPopularItem/MostPopularItem";
import PromoSection from "../HomePageSections/PromoSection/PromoSection";
import NewArrivals from "../HomePageSections/NewArrivals/NewArrivals";
import HundredTakaItems from "../HomePageSections/HundredTakaItems/HundredTakaItems";
import PopularCategory from "../HomePageSections/PopularCategory/PopularCategory";

const Home = () => {
  return (
    <div>
      <div className="bg-white text-slate-800 dark:bg-[#0F1824] dark:text-slate-50">
        <TopBanner></TopBanner>
        <NewArrivals></NewArrivals>
        <PopularCategory></PopularCategory>
        <MostPopularItem></MostPopularItem>
        <PromoSection></PromoSection>
        <BestSellingProducts></BestSellingProducts>
        <HundredTakaItems></HundredTakaItems>
      </div>
    </div>
  );
};

export default Home;
