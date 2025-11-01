import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, FileText, Search, Pill, MessageSquare, Bookmark, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
const Index = () => {
  const features = [
    {
      title: "Learn",
      description: "Story-based lessons and flashcards for mastering remedies",
      icon: BookOpen,
      path: "/learn",
      color: "text-blue-500"
    },
    {
      title: "Cases",
      description: "Document and analyze patient cases with rubric selection",
      icon: FileText,
      path: "/cases",
      color: "text-green-500"
    },
    {
      title: "Lookup",
      description: "Find remedies by symptoms with explainable AI ranking",
      icon: Search,
      path: "/lookup",
      color: "text-purple-500"
    },
    {
      title: "Rx Helper",
      description: "Quick remedy cards with keynotes and relationships",
      icon: Pill,
      path: "/rx-helper",
      color: "text-orange-500"
    },
    {
      title: "AI Chat",
      description: "RAG-powered assistant with materia medica citations",
      icon: MessageSquare,
      path: "/chat",
      color: "text-pink-500"
    },
    {
      title: "Saved",
      description: "Your collection of saved remedies, stories, and cases",
      icon: Bookmark,
      path: "/saved",
      color: "text-amber-500"
    },
  ];

  return (
    <div className="min-h-screen pb-20 md:pb-0 relative overflow-hidden">
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-primary/5 via-background to-accent/5 animate-gradient" />
      <Navigation />
      <main className="relative z-10">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-16 text-center backdrop-blur-[2px]">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-healing bg-clip-text text-transparent">
            RemedyTales
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Master homeopathic remedies through engaging stories, clinical vignettes, and AI-powered learning
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/learn">
              <Button size="lg" className="bg-gradient-healing">
                Start Learning
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/lookup">
              <Button size="lg" variant="outline">
                Find Remedies
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Grid */}
        <section className="container mx-auto px-4 py-16 backdrop-blur-[2px]">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Link key={feature.path} to={feature.path}>
                  <Card className="h-full hover:shadow-[var(--glass-shadow)] transition-all cursor-pointer bg-[hsl(var(--glass-bg))] border-[hsl(var(--glass-border))] backdrop-blur-xl">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-lg bg-primary/10 backdrop-blur-sm">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle>{feature.title}</CardTitle>
                      </div>
                      <CardDescription>{feature.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
