import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import dogBella from "@/assets/dog-bella.jpg";
import catMilo from "@/assets/cat-milo.jpg";
import dogMax from "@/assets/dog-max.jpg";

export const FeaturedPets = () => {
  const featuredPets = [
    {
      id: 1,
      name: "Bella",
      image: dogBella,
      species: "Cachorro",
      gender: "Fêmea",
      description: "Uma golden retriever carinhosa que adora brincar"
    },
    {
      id: 2,
      name: "Milo",
      image: catMilo,
      species: "Gato",
      gender: "Macho",
      description: "Um gato laranja muito tranquilo e afetuoso"
    },
    {
      id: 3,
      name: "Max",
      image: dogMax,
      species: "Cachorro",
      gender: "Macho",
      description: "Um vira-lata amigável que adora fazer novos amigos"
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Pets em Destaque</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Conheça alguns dos nossos pets especiais que estão esperando por um padrinho
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredPets.map((pet) => (
            <Card key={pet.id} className="group hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 border-0 shadow-card overflow-hidden">
              <div className="aspect-square overflow-hidden">
                <img
                  src={pet.image}
                  alt={pet.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold">{pet.name}</h3>
                  <span className="text-sm bg-nature-green/20 text-nature-green-dark px-2 py-1 rounded-full">
                    {pet.gender}
                  </span>
                </div>
                
                <p className="text-warm-orange font-medium mb-3">{pet.species}</p>
                <p className="text-muted-foreground mb-6">{pet.description}</p>
                
                <Link to={`/animal/${pet.id}`}>
                  <Button className="w-full bg-gradient-warm hover:bg-warm-orange-light text-white border-0 group-hover:scale-105 transition-all duration-300">
                    <Heart className="mr-2 h-4 w-4" />
                    Ver Detalhes
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center">
          <Link to="/animals">
            <Button size="lg" variant="outline" className="border-warm-orange text-warm-orange hover:bg-warm-orange hover:text-white px-8 py-6 text-lg">
              Ver Todos os Animais
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};