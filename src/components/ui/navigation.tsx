import { Button } from "@/components/ui/button";
import { Heart, User, Home } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export const Navigation = () => {
  const location = useLocation();
  
  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-warm-orange" />
            <span className="text-2xl font-bold bg-gradient-warm bg-clip-text text-transparent">
              PetLove
            </span>
          </Link>
          
          <div className="flex items-center space-x-4">
            <Link to="/">
              <Button 
                variant={location.pathname === "/" ? "default" : "ghost"} 
                size="sm"
                className="flex items-center space-x-2"
              >
                <Home className="h-4 w-4" />
                <span>Início</span>
              </Button>
            </Link>
            
            <Link to="/animals">
              <Button 
                variant={location.pathname === "/animals" ? "default" : "ghost"} 
                size="sm"
                className="flex items-center space-x-2"
              >
                <Heart className="h-4 w-4" />
                <span>Animais</span>
              </Button>
            </Link>
            
            <Link to="/profile">
              <Button 
                variant={location.pathname === "/profile" ? "default" : "ghost"} 
                size="sm"
                className="flex items-center space-x-2"
              >
                <User className="h-4 w-4" />
                <span>Perfil</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};