import { Navigation } from "@/components/ui/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import dogBella from "@/assets/dog-bella.jpg";
import catMilo from "@/assets/cat-milo.jpg";
import dogMax from "@/assets/dog-max.jpg";

export default function Animals() {
  // Mock data - will be replaced with Supabase data
  const animals = [
    {
      id: 1,
      name: "Bella",
      image: dogBella,
      species: "Cachorro",
      breed: "Golden Retriever",
      gender: "Fêmea",
      age: "2 anos",
      isSponsored: false
    },
    {
      id: 2,
      name: "Milo",
      image: catMilo,
      species: "Gato",
      breed: "SRD",
      gender: "Macho",
      age: "1 ano",
      isSponsored: false
    },
    {
      id: 3,
      name: "Max",
      image: dogMax,
      species: "Cachorro",
      breed: "Vira-lata",
      gender: "Macho",
      age: "3 anos",
      isSponsored: false
    },
    {
      id: 4,
      name: "Luna",
      image: dogBella, // Reusing for demo
      species: "Cachorro",
      breed: "Border Collie",
      gender: "Fêmea",
      age: "4 anos",
      isSponsored: true
    },
    {
      id: 5,
      name: "Simba",
      image: catMilo, // Reusing for demo
      species: "Gato",
      breed: "Persa",
      gender: "Macho",
      age: "2 anos",
      isSponsored: false
    },
    {
      id: 6,
      name: "Rocky",
      image: dogMax, // Reusing for demo
      species: "Cachorro",
      breed: "Rottweiler",
      gender: "Macho",
      age: "5 anos",
      isSponsored: false
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Nossos Pets</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Escolha um amiguinho para apadrinhar e fazer a diferença na vida dele
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {animals.map((animal) => (
            <Link key={animal.id} to={`/animal/${animal.id}`}>
              <Card className="group hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 border-0 shadow-card overflow-hidden cursor-pointer">
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={animal.image}
                    alt={animal.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  
                  {animal.isSponsored && (
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-nature-green text-white">
                        <Heart className="w-3 h-3 mr-1" />
                        Apadrinhado
                      </Badge>
                    </div>
                  )}
                  
                  {!animal.isSponsored && (
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="bg-white/90 text-foreground">
                        Disponível
                      </Badge>
                    </div>
                  )}
                </div>
                
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-bold">{animal.name}</h3>
                    <span className="text-sm bg-warm-orange/20 text-warm-orange px-2 py-1 rounded-full">
                      {animal.gender}
                    </span>
                  </div>
                  
                  <div className="space-y-1 text-muted-foreground">
                    <p><span className="font-medium">Espécie:</span> {animal.species}</p>
                    <p><span className="font-medium">Raça:</span> {animal.breed}</p>
                    <p><span className="font-medium">Idade:</span> {animal.age}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}