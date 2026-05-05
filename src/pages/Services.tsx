import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Globe, 
  Smartphone, 
  Palette, 
  BarChart, 
  Users,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: "Création de Sites Web",
      description: "Des sites web modernes, performants et adaptés à vos besoins"
    },
    {
      icon: Smartphone,
      title: "Développement d'Applications",
      description: "Applications web et mobiles sur mesure pour votre entreprise"
    },
    {
      icon: Palette,
      title: "Design Graphique",
      description: "Création d'identités visuelles percutantes et mémorables"
    },
    {
      icon: BarChart,
      title: "Analyse de Données",
      description: "Transformez vos données en insights actionnables"
    },
    {
      icon: Users,
      title: "Marketing Digital",
      description: "Gérez et développez votre présence sur les réseaux sociaux"
    },
    {
      icon: CheckCircle,
      title: "Automatisation avec IA",
      description: "Solutions intelligentes pour automatiser vos processus métier"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-secondary/30 to-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold">
              Nos <span className="gradient-text">Services</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              Une gamme complète de solutions numériques pour propulser votre entreprise
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              
              return (
                <Card 
                  key={index}
                  className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="p-8 space-y-6 h-full flex flex-col">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <Icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h2 className="text-2xl font-bold">{service.title}</h2>
                    <p className="text-muted-foreground flex-grow">{service.description}</p>
                    <Link to="/contact" className="mt-auto">
                      <Button className="w-full">
                        Demander un devis
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-6 animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Besoin d'un service personnalisé ?
            </h2>
            <p className="text-lg text-primary-foreground/90">
              Chaque projet est unique. Discutons de vos besoins spécifiques et créons ensemble la solution idéale.
            </p>
            <Link to="/contact">
              <Button 
                size="lg" 
                variant="secondary"
                className="text-lg px-8 shadow-xl"
              >
                Contactez-nous
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
