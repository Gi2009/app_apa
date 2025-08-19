import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, Home, Star } from "lucide-react";

export const StatsSection = () => {
  const stats = [
    {
      icon: Heart,
      number: "150+",
      label: "Animais Salvos",
      description: "Resgatados e cuidados com amor"
    },
    {
      icon: Users,
      number: "80+",
      label: "Padrinhos Ativos",
      description: "Pessoas fazendo a diferença"
    },
    {
      icon: Home,
      number: "45+",
      label: "Lares Encontrados",
      description: "Pets felizes em novos lares"
    },
    {
      icon: Star,
      number: "98%",
      label: "Taxa de Sucesso",
      description: "Apadrinhamentos bem-sucedidos"
    }
  ];

  return (
    <section className="py-20 bg-cream-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Nosso Impacto</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Veja como juntos estamos transformando vidas e criando histórias de amor
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="text-center group hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 border-0 shadow-card">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-warm rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-4xl font-bold text-warm-orange">{stat.number}</h3>
                    <h4 className="text-xl font-semibold">{stat.label}</h4>
                    <p className="text-muted-foreground">{stat.description}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};