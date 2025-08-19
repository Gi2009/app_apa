import { Navigation } from "@/components/ui/navigation";
import { HeroSection } from "@/components/hero-section";
import { StatsSection } from "@/components/stats-section";
import { FeaturedPets } from "@/components/featured-pets";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <StatsSection />
      <FeaturedPets />
      
      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg mb-4">
            © 2024 PetLove - Transformando vidas através do amor aos animais
          </p>
          <p className="text-muted-foreground">
            Feito com ❤️ para nossos amigos de quatro patas
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
