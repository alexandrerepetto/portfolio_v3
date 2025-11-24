
import React from 'react';
import Navigation from '../components/Navigation';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const WorkPage = () => {
  const projects = [
    {
      title: "Buddy App",
      category: "UX/UI Design",
      image: "/lovable-uploads/74fad75b-42b2-41cc-a2e2-e658ca284319.png",
      description: "Pet adoption app promoting responsible adoption",
      link: "/project/buddy-app"
    },
    {
      title: "BPX — BlinkPlanet Explorer",
      category: "Product Design",
      image: "/lovable-uploads/9a8dc1fb-1e13-4b46-a8ea-cc1229617aba.png",
      description: "A gamified Web3 experience, turning digital collections into a daily interactive journey.",
      link: "/project/bpx"
    },
    {
      title: "Morgis - Product Discovery & Strategy",
      category: "Product Strategy",
      image: "/lovable-uploads/19e7ddb6-369a-457c-9919-45770a0a36d5.png",
      description: "A case study about using data and research to diagnose a critical business problem and propose a strategic roadmap for an unfocused platform.",
      link: "/project/morgis"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto max-w-6xl px-6">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300 mb-8">
            <ArrowLeft size={20} />
            Back to Home
          </Link>

          <div className="text-center mb-16 slide-up">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light mb-6">Work</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              A collection of projects that showcase my approach to design 
              and creative problem-solving.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {projects.map((project, index) => (
              <Link 
                key={index} 
                to={project.link} 
                className="group hover-glow slide-up cursor-pointer" 
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-card rounded-lg overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    />
                  </div>
                  
                  <div className="p-6 md:p-8">
                    <div className="text-xs md:text-sm text-muted-foreground mb-2">
                      {project.category}
                    </div>
                    <h3 className="text-xl md:text-2xl font-light mb-3">
                      {project.title}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground">
                      {project.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      
      <footer className="py-8 px-6 border-t border-border">
        <div className="container mx-auto text-center">
          <p className="text-muted-foreground">
            © 2025 Alexandre Repetto. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default WorkPage;
