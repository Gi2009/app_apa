import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Heart, ArrowLeft, Calendar, Shield, Stethoscope, User, Dna } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import dogBella from "@/assets/dog-bella.jpg";
import catMilo from "@/assets/cat-milo.jpg";
import dogMax from "@/assets/dog-max.jpg";

export default function AnimalDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSponsoring, setIsSponsoring] = useState(false);

  // Mock data - will be replaced with Supabase data
  const animalData: Record<string, any> = {
    "1": {
      id: "PET-001",
      name: "Bella",
      image: dogBella,
      species: "Cachorro",
      breed: "Golden Retriever",
      gender: "Fêmea",
      birthDate: "2022-03-15",
      age: "2 anos",
      medicalRecord: "Vacinação em dia, castrada, vermifugada",
      vaccinationCard: "Última atualização: 15/12/2024",
      isSponsored: false,
      description: "Bella é uma golden retriever muito carinhosa e brincalhona. Adora estar perto das pessoas e é excelente com crianças."
    },
    "2": {
      id: "PET-002",
      name: "Milo",
      image: catMilo,
      species: "Gato",
      breed: "SRD (Laranja)",
      gender: "Macho",
      birthDate: "2023-05-20",
      age: "1 ano",
      medicalRecord: "Vacinação completa, castrado, testado para FIV/FELV (negativo)",
      vaccinationCard: "Última atualização: 20/11/2024",
      isSponsored: false,
      description: "Milo é um gato muito tranquilo e afetuoso. Gosta de carinho e é perfeito para apartamentos."
    },
    "3": {
      id: "PET-003",
      name: "Max",
      image: dogMax,
      species: "Cachorro",
      breed: "Vira-lata",
      gender: "Macho",
      birthDate: "2021-08-10",
      age: "3 anos",
      medicalRecord: "Todas as vacinas em dia, castrado, tratamento para dermatite finalizado",
      vaccinationCard: "Última atualização: 10/12/2024",
      isSponsored: false,
      description: "Max é um cão muito amigável e sociável. Adora fazer novos amigos, tanto humanos quanto outros pets."
    }
  };

  const animal = animalData[id || "1"];

  if (!animal) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold">Animal não encontrado</h1>
          <Button onClick={() => navigate("/animals")} className="mt-4">
            Voltar para Animais
          </Button>
        </div>
      </div>
    );
  }

  const handleSponsor = async () => {
    const userRegistered = localStorage.getItem('userRegistered');
    
    if (!userRegistered) {
      toast({
        title: "Cadastro necessário",
        description: "Você precisa se cadastrar antes de apadrinhar um animal.",
        variant: "destructive",
      });
      navigate('/register');
      return;
    }

    setIsSponsoring(true);
    
    // Simulate API call
    setTimeout(() => {
      // Save sponsorship locally (will use Supabase later)
      const sponsorships = JSON.parse(localStorage.getItem('sponsorships') || '[]');
      sponsorships.push({
        animalId: animal.id,
        animalName: animal.name,
        animalImage: animal.image,
        sponsorDate: new Date().toISOString(),
        species: animal.species,
        breed: animal.breed
      });
      localStorage.setItem('sponsorships', JSON.stringify(sponsorships));
      
      toast({
        title: "Parabéns! 🎉",
        description: `Você agora é padrinho(a) do ${animal.name}!`,
      });
      
      setIsSponsoring(false);
      navigate('/profile');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <Button 
          variant="ghost" 
          onClick={() => navigate("/animals")}
          className="mb-6 hover:bg-warm-orange/10"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar para Animais
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-lg shadow-card">
              <img
                src={animal.image}
                alt={animal.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Details Section */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-4xl font-bold">{animal.name}</h1>
                {animal.isSponsored ? (
                  <Badge className="bg-nature-green text-white text-base px-4 py-2">
                    <Heart className="w-4 h-4 mr-2" />
                    Apadrinhado
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="text-base px-4 py-2">
                    Disponível
                  </Badge>
                )}
              </div>
              
              <p className="text-lg text-muted-foreground mb-6">{animal.description}</p>
            </div>

            <Card className="shadow-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="mr-2 h-5 w-5 text-warm-orange" />
                  Informações Básicas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-medium text-sm text-muted-foreground">ID</p>
                    <p className="font-semibold">{animal.id}</p>
                  </div>
                  <div>
                    <p className="font-medium text-sm text-muted-foreground">Gênero</p>
                    <p className="font-semibold">{animal.gender}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-medium text-sm text-muted-foreground">Espécie</p>
                    <p className="font-semibold">{animal.species}</p>
                  </div>
                  <div>
                    <p className="font-medium text-sm text-muted-foreground">Raça</p>
                    <p className="font-semibold">{animal.breed}</p>
                  </div>
                </div>
                
                <div>
                  <p className="font-medium text-sm text-muted-foreground">Data de Nascimento</p>
                  <p className="font-semibold flex items-center">
                    <Calendar className="mr-2 h-4 w-4 text-warm-orange" />
                    {new Date(animal.birthDate).toLocaleDateString('pt-BR')} ({animal.age})
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Stethoscope className="mr-2 h-5 w-5 text-warm-orange" />
                  Ficha Médica
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-medium text-sm text-muted-foreground mb-2">Histórico Médico</p>
                  <p className="text-sm">{animal.medicalRecord}</p>
                </div>
                
                <Separator />
                
                <div>
                  <p className="font-medium text-sm text-muted-foreground mb-2">Carteira de Vacinação</p>
                  <p className="text-sm flex items-center">
                    <Shield className="mr-2 h-4 w-4 text-nature-green" />
                    {animal.vaccinationCard}
                  </p>
                </div>
              </CardContent>
            </Card>

            {!animal.isSponsored && (
              <Button 
                size="lg" 
                className="w-full bg-gradient-warm hover:bg-warm-orange-light text-white border-0 py-6 text-lg font-semibold"
                onClick={handleSponsor}
                disabled={isSponsoring}
              >
                <Heart className="mr-2 h-5 w-5" />
                {isSponsoring ? "Processando..." : `Apadrinhar ${animal.name}`}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}