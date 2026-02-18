import TopBar from "@/components/TopBar";
import Sidebar from "@/components/Sidebar";
import HeroSection from "@/components/HeroSection";
import ContentSection from "@/components/ContentSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="flex flex-col h-screen bg-background">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <HeroSection />
          <ContentSection />
          <Footer />
        </main>
      </div>
    </div>
  );
};

export default Index;
