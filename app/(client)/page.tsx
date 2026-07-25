import {
  AppAndNewsletter,
  CampaignBanner,
  CategoryGrid,
  HomeHero,
  ProductShelf,
  RoomCollection,
  ValueAndReviews,
} from "@/src/components/home/components/HomeSections";

export default function Home() {
  return (
    <>
      <HomeHero />
      <CategoryGrid />
      <ProductShelf
        title="Trending now"
        description="The pieces customers are loving right now."
      />
      <CampaignBanner />
      <RoomCollection />
      <ProductShelf
        title="Best sellers"
        description="Reliable favourites, chosen again and again."
      />
      <ValueAndReviews />
      <AppAndNewsletter />
    </>
  );
}
