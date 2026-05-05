import { Card } from "@/components/ui/card";
import { Target, Eye, Heart, Sparkles, Users, Lightbulb, Award } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const About = () => {
  const values = [
    {
      icon: Sparkles,
      title: "Innovation",
      description: "Nous restons à la pointe de la technologie pour offrir des solutions modernes et performantes"
    },
    {
      icon: Heart,
      title: "Proximité",
      description: "Comme une maison accueillante, nous sommes à vos côtés à chaque étape de votre projet"
    },
    {
      icon: Target,
      title: "Excellence",
      description: "Nous visons l'excellence dans chaque projet, du design au code, en passant par le support"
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
              À propos de <span className="gradient-text">Sunu Digital</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              Votre partenaire digital au Sénégal, où innovation et proximité se rencontrent
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-slide-in">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-full">
                <Eye className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-primary">Notre Histoire</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold">
                Une équipe passionnée au service de votre <span className="gradient-text">succès digital</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                Sunu Digital est née d'une vision : rendre les services numériques de qualité 
                accessibles à toutes les entreprises sénégalaises. Notre nom, "Sunu" qui signifie 
                "notre" en wolof, reflète notre approche : nous créons un espace accueillant où 
                vos projets digitaux prennent vie, car c'est votre digital, c'est notre digital.
              </p>
              <p className="text-muted-foreground text-lg">
                Fondée par un groupe d'étudiants passionnés - <strong>Marie Sarr Senghor</strong>, 
                <strong> René Malley Sarr</strong>, <strong>Alassane Ndao</strong> et 
                <strong> Silamaka Diallo</strong> - Sunu Digital allie jeunesse, innovation et 
                détermination pour transformer vos idées en réalité numérique.
              </p>
              <p className="text-muted-foreground text-lg">
                Nous croyons que chaque entreprise mérite une présence digitale professionnelle 
                et performante. C'est pourquoi nous mettons notre expertise technique et notre 
                créativité au service de votre croissance.
              </p>
            </div>
            <div className="relative animate-fade-in-up">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-background p-8 flex items-center justify-center shadow-2xl">
                <div className="grid grid-cols-2 gap-6 w-full h-full">
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-lg">
                      <Users className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <p className="text-sm font-semibold text-foreground text-center">Équipe</p>
                  </div>
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-lg">
                      <Lightbulb className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <p className="text-sm font-semibold text-foreground text-center">Créativité</p>
                  </div>
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-lg">
                      <Award className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <p className="text-sm font-semibold text-foreground text-center">Excellence</p>
                  </div>
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-lg">
                      <Heart className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <p className="text-sm font-semibold text-foreground text-center">Passion</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="p-8 space-y-4 animate-fade-in-up">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center">
                <Target className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold">Notre Mission</h3>
              <p className="text-muted-foreground">
                Accompagner les entreprises sénégalaises dans leur transformation digitale 
                en proposant des solutions innovantes, accessibles et de haute qualité. 
                Nous voulons être le partenaire de confiance qui transforme vos idées en 
                réalité numérique.
              </p>
            </Card>

            <Card className="p-8 space-y-4 animate-fade-in-up" style={{ animationDelay: "100ms" }}>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center">
                <Eye className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold">Notre Vision</h3>
              <p className="text-muted-foreground">
                Devenir la référence en matière de services digitaux au Sénégal, reconnue 
                pour son excellence, son innovation et sa proximité avec ses clients. 
                Nous aspirons à contribuer activement à l'écosystème digital africain.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Nos <span className="gradient-text">Valeurs</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Les principes qui guident notre travail au quotidien
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card 
                  key={index}
                  className="p-8 text-center hover:shadow-lg transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Notre <span className="gradient-text">Équipe</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Rencontrez les talents qui font de Sunu Digital votre partenaire digital de confiance
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up group">
              <div className="relative mb-4">
                <div className="aspect-square rounded-2xl overflow-hidden mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
                  <img 
                    src="/Marie Sarr (1).jpeg" 
                    alt="Marie Sarr Senghor" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </div>
              <h3 className="text-lg font-bold mb-1">Marie Sarr Senghor</h3>
              <p className="text-sm font-semibold text-primary mb-2">Co-fondateur & Développeur Full Stack</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Spécialisée dans le développement d'applications web modernes et performantes. 
                Elle transforme vos idées en solutions digitales robustes et évolutives.
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up group" style={{ animationDelay: "100ms" }}>
              <div className="relative mb-4">
                <div className="aspect-square rounded-2xl overflow-hidden mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
                  <img 
                    src="/Renne.jpeg?v=2" 
                    alt="René Malley Sarr" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </div>
              <h3 className="text-lg font-bold mb-1">René Malley Sarr</h3>
              <p className="text-sm font-semibold text-primary mb-2">Data Analyste & Intelligence Artificielle</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Expert en analyse de données et solutions d'intelligence artificielle. 
                Il transforme vos données en insights actionnables pour optimiser vos performances.
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up group" style={{ animationDelay: "200ms" }}>
              <div className="relative mb-4">
                <div className="aspect-square rounded-2xl overflow-hidden mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
                  <img 
                    src="/Silamaka.jpeg" 
                    alt="Silamaka Diallo" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </div>
              <h3 className="text-lg font-bold mb-1">Silamaka Diallo</h3>
              <p className="text-sm font-semibold text-primary mb-2">Co-fondateur & Développeur Full Stack</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Passionné par les technologies web et le développement d'applications innovantes. 
                Il crée des solutions sur mesure qui répondent parfaitement à vos besoins métier.
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up group" style={{ animationDelay: "300ms" }}>
              <div className="relative mb-4">
                <div className="aspect-square rounded-2xl overflow-hidden mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
                  <img 
                    src="/Alassane.jpeg" 
                    alt="Alassane Ndao" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </div>
              <h3 className="text-lg font-bold mb-1">Alassane Ndao</h3>
              <p className="text-sm font-semibold text-primary mb-2">Designer Graphique</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Créateur d'identités visuelles percutantes et d'interfaces utilisateur élégantes. 
                Il donne vie à votre marque avec des designs modernes et mémorables.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
