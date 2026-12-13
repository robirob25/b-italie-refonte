import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PhilosophyGallery from "@/components/PhilosophyGallery";
import SignatureJourneys from "@/components/SignatureJourneys";
import SandrineStory from "@/components/SandrineStory";
import CommitmentsAndReviews from "@/components/CommitmentsAndReviews";
import NewsletterAndFooter from "@/components/NewsletterAndFooter";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FBF7F0] text-[#162F33]">
      <Navbar />
      <Hero />
      <PhilosophyGallery />
      <SignatureJourneys />
      <SandrineStory />
      <CommitmentsAndReviews />
      <NewsletterAndFooter />
    </main>
  );
}
