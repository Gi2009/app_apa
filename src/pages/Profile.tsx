import { useState, useEffect } from "react";
import { Navigation } from "@/components/ui/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Heart, User, Phone, Mail, MapPin, Calendar, PawPrint } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState<any>(null);
  const [sponsorships, setSponsorships] = useState<any[]>([]);

  useEffect(() => {
    // Check if user is registered
    const userRegistered = localStorage.getItem('userRegistered');
    if (!userRegistered) {
      navigate('/register');
      return;
    }

    // Load user data
    const storedUserData = localStorage.getItem('userData');
    if (storedUserData) {
      setUserData(JSON.parse(storedUserData));
    }

    // Load sponsorships
    const storedSponsorships = localStorage.getItem('sponsorships');
    if (storedSponsorships) {
      setSponsorships(JSON.parse(storedSponsorships));
    }
  }, [navigate]);

  if (!userData) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold">Carregando perfil...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-gradient-warm rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="h-12 w-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold mb-2">Meu Perfil</h1>
            <p className="text-xl text-muted-foreground">
              Obrigado por fazer parte da nossa família PetLove!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* User Information */}
            <Card className="shadow-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="mr-2 h-5 w-5 text-warm-orange" />
                  Dados Pessoais
                </CardTitle>
                <CardDescription>
                  Suas informações de cadastro
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{userData.name}</p>
                    <p className="text-sm text-muted-foreground">Nome completo</p>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{userData.email}</p>
                    <p className="text-sm text-muted-foreground">E-mail</p>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{userData.phone}</p>
                    <p className="text-sm text-muted-foreground">Telefone</p>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{userData.cep}</p>
                    <p className="text-sm text-muted-foreground">CEP</p>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex items-center space-x-3">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{userData.cpf}</p>
                    <p className="text-sm text-muted-foreground">CPF</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Sponsorship Stats */}
            <Card className="shadow-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Heart className="mr-2 h-5 w-5 text-warm-orange" />
                  Estatísticas de Apadrinhamento
                </CardTitle>
                <CardDescription>
                  Seu impacto na vida dos pets
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-warm-orange mb-2">
                    {sponsorships.length}
                  </div>
                  <p className="text-muted-foreground">
                    {sponsorships.length === 1 ? 'Pet Apadrinhado' : 'Pets Apadrinhados'}
                  </p>
                </div>
                
                {sponsorships.length > 0 && (
                  <div className="text-center">
                    <div className="text-2xl font-bold text-nature-green mb-2">
                      {new Date().getFullYear() - new Date(sponsorships[0]?.sponsorDate).getFullYear() || 0}+
                    </div>
                    <p className="text-muted-foreground">
                      {sponsorships.length === 1 ? 'Ano' : 'Anos'} de Amor
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sponsored Pets */}
          <Card className="shadow-card border-0 mt-8">
            <CardHeader>
                <CardTitle className="flex items-center">
                  <PawPrint className="mr-2 h-5 w-5 text-warm-orange" />
                Meus Pets Apadrinhados
              </CardTitle>
              <CardDescription>
                Os animais que você ajuda a cuidar
              </CardDescription>
            </CardHeader>
            <CardContent>
              {sponsorships.length === 0 ? (
                <div className="text-center py-12">
                  <PawPrint className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Nenhum pet apadrinhado ainda</h3>
                  <p className="text-muted-foreground mb-6">
                    Que tal conhecer nossos pets disponíveis para apadrinhamento?
                  </p>
                  <Button 
                    onClick={() => navigate('/animals')}
                    className="bg-gradient-warm hover:bg-warm-orange-light text-white border-0"
                  >
                    <Heart className="mr-2 h-4 w-4" />
                    Ver Animais Disponíveis
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {sponsorships.map((sponsorship, index) => (
                    <Card key={index} className="border border-border hover:shadow-card-hover transition-all duration-300">
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 rounded-full overflow-hidden">
                            <img
                              src={sponsorship.animalImage}
                              alt={sponsorship.animalName}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-bold text-lg">{sponsorship.animalName}</h3>
                              <Badge className="bg-nature-green text-white">
                                <Heart className="w-3 h-3 mr-1" />
                                Apadrinhado
                              </Badge>
                            </div>
                            
                            <p className="text-sm text-muted-foreground mb-1">
                              {sponsorship.species} • {sponsorship.breed}
                            </p>
                            
                            <p className="text-xs text-muted-foreground flex items-center">
                              <Calendar className="w-3 h-3 mr-1" />
                              Desde {new Date(sponsorship.sponsorDate).toLocaleDateString('pt-BR')}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}