import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Globe, 
  Smartphone, 
  Palette, 
  BarChart, 
  Users, 
  ArrowRight,
  CheckCircle,
  Rocket,
  Code,
  Zap
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
// Image d'arrière-plan de la page d'accueil
import heroImage from "@/assets/team.jpg";

const Index = () => {
  const services = [
    {
      icon: Globe,
      title: "Sites Web",
      description: "Sites vitrines, e-commerce et institutionnels modernes et performants"
    },
    {
      icon: Smartphone,
      title: "Applications",
      description: "Développement d'applications web et mobiles sur mesure"
    },
    {
      icon: Palette,
      title: "Design Graphique",
      description: "Création de logos, affiches et identités visuelles percutantes"
    },
    {
      icon: BarChart,
      title: "Analyse de Données",
      description: "Tableaux de bord et visualisations pour piloter votre activité"
    },
    {
      icon: Users,
      title: "Marketing Digital",
      description: "Gestion de votre présence et communication sur les réseaux sociaux"
    },
    {
      icon: CheckCircle,
      title: "Automatisation avec IA",
      description: "Solutions intelligentes pour automatiser vos processus métier"
    }
  ];

  const features = [
    "Solutions sur mesure",
    "Équipe expérimentée",
    "Support réactif",
    "Tarifs compétitifs"
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        {/* Overlay simple pour améliorer la lisibilité */}
        <div className="absolute inset-0 bg-background/60"></div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10 pt-20">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="gradient-text">Le partenaire digital qui fait la différence</span>
              <br />
              <span className="text-foreground"></span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Transformez vos idées en solutions numériques innovantes avec Sunu Digital, 
              votre partenaire digital au Sénégal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Link to="/contact">
                <Button size="lg" className="text-lg px-8 shadow-lg hover:shadow-xl transition-shadow">
                  Demander un devis
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/services">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-lg px-8 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Découvrir nos services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Nos <span className="gradient-text">Services</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Une gamme complète de services numériques pour accompagner votre croissance
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card 
                  key={index}
                  className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button variant="outline" size="lg">
                Voir tous nos services
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-slide-in">
              <h2 className="text-3xl sm:text-4xl font-bold">
                Pourquoi choisir <span className="gradient-text">Sunu Digital</span> ?
              </h2>
              <p className="text-muted-foreground text-lg">
                Nous combinons expertise technique, créativité et proximité pour créer 
                des solutions digitales qui répondent parfaitement à vos besoins.
              </p>
              <ul className="space-y-3">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link to="/about">
                <Button variant="outline" className="mt-4">
                  En savoir plus sur nous
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
            <div className="relative animate-fade-in-up">
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-background p-12 flex items-center justify-center shadow-2xl border border-primary/20">
                <div className="grid grid-cols-3 gap-8 w-full">
                  <div className="flex flex-col items-center justify-center space-y-4 group">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                      <Rocket className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <p className="text-sm font-semibold text-foreground text-center">Innovation</p>
                  </div>
                  <div className="flex flex-col items-center justify-center space-y-4 group">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                      <Code className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <p className="text-sm font-semibold text-foreground text-center">Expertise</p>
                  </div>
                  <div className="flex flex-col items-center justify-center space-y-4 group">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                      <Zap className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <p className="text-sm font-semibold text-foreground text-center">Performance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-6 animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Prêt à lancer votre projet digital ?
            </h2>
            <p className="text-lg text-primary-foreground/90">
              Contactez-nous dès aujourd'hui pour discuter de vos besoins et obtenir un devis gratuit
            </p>
            <Link to="/contact">
              <Button 
                size="lg" 
                variant="secondary"
                className="text-lg px-8 shadow-xl"
              >
                Demander un devis 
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

export default Index;
