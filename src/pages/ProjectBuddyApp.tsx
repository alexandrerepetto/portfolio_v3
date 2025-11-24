import React from 'react';
import Navigation from '../components/Navigation';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
const ProjectBuddyApp = () => {
  const navigate = useNavigate();
  return <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="pt-24">
        <div className="container mx-auto px-6 py-12">
          <button onClick={() => navigate('/work')} className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300 mb-8">
            <ArrowLeft size={20} />
            Back to Work
          </button>

          {/* Cover Image */}
          <div className="w-full mb-12">
            <img src="/lovable-uploads/867da11d-b374-4d47-843e-6caf4ad44a1f.png" alt="Buddy logo with orange gradient circles" className="w-full max-w-4xl mx-auto rounded-lg" />
          </div>

          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-light tracking-tight mb-6">
              Buddy — A smoother journey for shelter pet adoption
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              UX/UI Design · User-Centered Research · Conceptual Product
            </p>
          </div>

          {/* Project Overview */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-light mb-6">Project Overview</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Buddy is a mobile app designed to simplify and encourage responsible pet adoption in Brazil. 
              Based on real-world data and user needs, it connects people looking to adopt with 
              shelters looking for committed adopters — with empathy and clarity at its core.
            </p>
          </section>

          {/* The Problem */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-light mb-6">The Problem</h2>
            <div className="grid gap-6">
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-xl font-medium mb-4">Identified Challenges:</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li>• Over 30 million stray animals in Brazil</li>
                  <li>• Existing adoption processes are outdated, fragmented, and unreliable</li>
                  <li>• Lack of emotional and informational support for potential adopters</li>
                </ul>
              </div>
            </div>
          </section>

          {/* The Process */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-light mb-6">The Process</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Design Thinking methodology guided the project through the following steps:
            </p>
            <div className="grid gap-6">
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-lg font-medium mb-2">Desk Research</h3>
                <p className="text-muted-foreground">Understanding abandonment causes and system gaps</p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-lg font-medium mb-2">User Surveys</h3>
                <p className="text-muted-foreground">54 responses identifying top adoption concerns</p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-lg font-medium mb-2">Interviews</h3>
                <p className="text-muted-foreground">Insights from recent adopters and future adopters</p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-lg font-medium mb-2">Persona & Journey Mapping</h3>
                <p className="text-muted-foreground">Creating "Marina," a modern adopter with limited time</p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-lg font-medium mb-2">Benchmark Analysis</h3>
                <p className="text-muted-foreground">Studying platforms like PetFinder and Adotapetz</p>
              </div>
            </div>
          </section>

          {/* The Solution */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-light mb-6">The Solution</h2>
            <p className="text-lg text-muted-foreground mb-8">Buddy offers:</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-lg font-medium mb-2">Swipeable Pet Profiles</h3>
                <p className="text-muted-foreground">With photos, behavior, and health history</p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-lg font-medium mb-2">Smart Questionnaire</h3>
                <p className="text-muted-foreground">Matching pets with adopters</p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-lg font-medium mb-2">In-app Care Guide</h3>
                <p className="text-muted-foreground">Written by professionals</p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-lg font-medium mb-2">NGO Integration Plan</h3>
                <p className="text-muted-foreground">For shelters and NGOs to manage profiles</p>
              </div>
            </div>
          </section>

          {/* Design Outcomes */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-light mb-6">Design Outcomes</h2>
            <p className="text-lg text-muted-foreground mb-8">
              The visual identity focuses on accessibility, warmth, and trust.
              Navigation is intuitive, content is empathetic, and the experience encourages action without pressure.
            </p>
            <div className="text-center mb-8">
              <img alt="Buddy app mockups showing various screens including login, pet profiles, adoption process, and care guides" className="w-full max-w-4xl mx-auto rounded-lg shadow-lg" src="/lovable-uploads/d7abe400-da58-4868-9a08-bcb255833283.png" />
            </div>
          </section>

          {/* Links & Actions */}
          <section className="max-w-4xl mx-auto mb-16">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://buttery-tsunami-fed.notion.site/Buddy-923fa3a1f07048ce8cb8e5a65e23c6fe" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 border border-foreground hover:bg-foreground hover:text-background transition-all duration-300 rounded text-center">
                <ExternalLink size={18} />
                Full Case Study on Notion
              </a>
              
            </div>
          </section>
        </div>
      </main>
    </div>;
};
export default ProjectBuddyApp;