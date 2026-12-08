import type { Metadata } from "next";
import NewsroomHero from "@/components/NewsRoomPage/NewsRoomHero/NewsRoomHero";
import FeaturedRelease from "@/components/NewsRoomPage/FeaturedRelease/FeaturedRelease";
import NewsInsights from "@/components/NewsRoomPage/NewsInsights/NewsInsights";
import PressReleases from "@/components/NewsRoomPage/PressRelease/PressRelease";
import CompanyGlance from "@/components/NewsRoomPage/CompanyGlance/CompanyGlance";
import MediaEnquiries from "@/components/NewsRoomPage/MediaEnquiries/MediaEnquiries";

export const metadata: Metadata = {
  title: "Newsroom | Idream",
  description:
    "Company news, technology insights and official press releases from iDream Film Infrastructure Company Limited.",
};

export default function NewsroomPage() {
  return (
    <>
      <NewsroomHero />
      <FeaturedRelease />
      <NewsInsights />
      <PressReleases />
      <CompanyGlance />
      <MediaEnquiries />
    </>
  );
}