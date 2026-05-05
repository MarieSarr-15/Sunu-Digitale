import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
// Images des projets mis en avant
const dionewarImage = "/Dionewar Agro Services - Excellence Agricole au Sénégal — Mozilla Firefox 23_11_2025 23_16_49.png";
const samaCommuneImage = "/sama commune.jpeg";
const recetteImage = "/recette.png";

const Portfolio = () => {
  const projects = [
    {
      title: "Dionewar Agro Services",
      category: "Site Web",
      description: "Plateforme vitrine pour l'entreprise agricole Dionewar Agro Services : présentation des offres, mise en valeur des productions locales et prise de contact simplifiée.",
      technologies: "React, Tailwind CSS",
      tags: [],
      image: dionewarImage
    },
    {
      title: "Plateforme Sama Commune",
      category: "Plateforme Civique",
      description: "Application web participative permettant aux citoyens de signaler les problèmes observés dans leurs quartiers afin d'accélérer les interventions municipales.",
      technologies: "React, Django, PostgreSQL",
      tags: [],
      image: samaCommuneImage
    },
    {
      title: "Système de Gestion des Recettes Municipales",
      category: "Application Web",
      description: "Système numérique de gestion des recettes municipales avec tableau de bord, suivi des revenus en temps réel, validation des recettes, gestion des zones et rapports détaillés.",
      technologies: "React, Django, PostgreSQL",
      tags: [],
      image: recetteImage
    },
    {
      title: "Identité Dionewar Agro Services",
      category: "Design",
      description: "Création d'une identité visuelle et d'une affiche professionnelle pour Dionewar Agro Services afin de valoriser ses activités agricoles.",
      technologies: "Photoshop, Illustrator",
      tags: [],
      image: "/affiche dionewar agro.jpeg"
    },
    {
      title: "ShopEase",
      category: "Plateforme E-commerce",
      description: "Plateforme de vente en ligne moderne permettant aux commerçants de gérer leurs produits, commandes et paiements en toute simplicité.",
      technologies: "Angular, Node.js, PostgreSQL",
      tags: [],
      image: "/shop.jpeg"
    },
    {
      title: "Sentinelle Dakar",
      category: "Application Mobile",
      description: "Application d'alerte des inondations à Dakar avec notifications en temps réel, cartographie des zones à risque et signalement communautaire.",
      technologies: "React Native, Firebase",
      tags: [],
      image: "/alerte dakar.jpeg"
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
              Nos <span className="gradient-text">Réalisations</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              Découvrez quelques-uns des projets que nous avons réalisés avec passion
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="group overflow-hidden hover:shadow-xl transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <div className="flex items-center space-x-2 text-primary-foreground">
                      <span className="text-sm font-medium">Voir le projet</span>
                      <ExternalLink className="w-4 h-4" />
                    </div>
                  </div>
                </div>
                
                <div className="p-6 space-y-3">
                  <Badge variant="secondary" className="mb-2">
                    {project.category}
                  </Badge>
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <p className="text-muted-foreground text-sm">
                    {project.description}
                  </p>
                  {project.technologies && (
                    <div className="pt-2">
                      <p className="text-xs font-semibold text-primary mb-1">Technologies :</p>
                      <p className="text-xs text-foreground">{project.technologies}</p>
                    </div>
                  )}
                  {project.tags && project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map((tag, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-6 animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Votre projet sera le prochain ?
            </h2>
            <p className="text-lg text-muted-foreground">
              Transformons ensemble votre vision en réalité digitale
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Portfolio;
