import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CalculatorContainer from "@/components/CalculatorContainer";

const Index = () => {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-8">
        <CalculatorContainer />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
