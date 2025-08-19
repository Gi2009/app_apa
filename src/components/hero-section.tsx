import { Button } from "@/components/ui/button";
import { Heart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-pets.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 to-foreground/40"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Adote um
            <span className="bg-gradient-warm bg-clip-text text-transparent block">
              Coração
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
            Cada animal merece amor e carinho. Faça a diferença na vida de um pet 
            que precisa de você através do apadrinhamento.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/register">
              <Button size="lg" className="bg-warm-orange hover:bg-warm-orange-light text-white border-0 px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105">
                <Heart className="mr-2 h-5 w-5" />
                Quero Apadrinhar
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            
            <Link to="/animals">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-foreground px-8 py-6 text-lg font-semibold">
                Ver Animais
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};