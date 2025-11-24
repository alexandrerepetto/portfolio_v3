import React from 'react';
import Navigation from '../components/Navigation';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProjectMorgis = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="pt-24">
        <div className="container mx-auto px-6 py-12">
          <button 
            onClick={() => navigate('/work')} 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300 mb-8"
          >
            <ArrowLeft size={20} />
            Back to Work
          </button>

          {/* Cover Image */}
          <div className="w-full mb-12">
            <img 
              src="/lovable-uploads/19e7ddb6-369a-457c-9919-45770a0a36d5.png" 
              alt="Morgis Product Discovery Cover"
              className="w-full max-w-4xl mx-auto rounded-lg"
            />
          </div>

          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-light tracking-tight mb-6">
              Bringing Focus to Chaos: A Product Discovery Strategy for a Platform Without Direction
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              How I used data and competitive analysis to diagnose a 0.37% conversion rate and propose a strategic roadmap for a content platform suffering from a lack of clear vision.
            </p>
          </div>

          {/* Project Overview */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-light mb-6">Project Overview</h2>
            <div className="overflow-x-auto">
              <table className="w-full border border-border rounded-lg">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 font-medium">My Role</th>
                    <th className="text-left p-4 font-medium">Tools Used</th>
                    <th className="text-left p-4 font-medium">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-4 text-muted-foreground">Product Designer (Research, Strategy, UX/UI)</td>
                    <td className="p-4 text-muted-foreground">Figma, FigJam, Ishikawa Diagram, Benchmarking</td>
                    <td className="p-4 text-muted-foreground">4 Weeks</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* The Challenge */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-light mb-6">The Challenge: A Product in an Identity Crisis</h2>
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-muted-foreground">
                Morgis, a social network for content creators, was acquiring a large volume of users but faced a fundamental problem: <strong>a conversion rate of just 0.37%</strong>.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                The issue went beyond the numbers. The platform suffered from a <strong>chronic lack of strategic vision</strong>. The product's focus was constantly shifting in an attempt to be everything to everyone, resulting in a confusing user experience and an unclear value proposition.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                My challenge was not just to optimize a flow, but to use design and data to <strong>diagnose the fundamental problems caused by this lack of focus</strong> and <strong>propose a coherent strategic direction</strong> to leadership.
              </p>
            </div>
          </section>

          {/* My Process */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-light mb-6">My Process: Using Data to Find a Clear Direction</h2>
            <p className="text-lg text-muted-foreground mb-8">
              In a scenario of uncertainty and constant change, my first step was to anchor the discussion in data and facts. My process was designed to bring clarity and objectivity to the decision-making process.
            </p>
            
            <div className="space-y-8">
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-xl font-medium mb-4">Step 1: Root-Cause Analysis (Ishikawa)</h3>
                <p className="text-muted-foreground">
                  I conducted a brainstorming session with the team to map out all possible causes for the low conversion rate. The Ishikawa Diagram was crucial for organizing the chaos of opinions and helping us visualize that the problems were not isolated, but rather symptoms of a larger issue: a lack of market positioning.
                </p>
              </div>

              <div className="border border-border rounded-lg p-6">
                <h3 className="text-xl font-medium mb-4">Step 2: Competitive Benchmark</h3>
                <p className="text-muted-foreground mb-4">
                  To prove the need for focus, I conducted an in-depth benchmark with direct industry leaders such as <strong>OnlyFans, Fansly, and Privacy</strong>. The analysis focused on the <strong>product strategy, user flows, and value proposition</strong> that these platforms use to engage and convert users.
                </p>
                <p className="text-muted-foreground mb-4">The analysis revealed that successful platforms had:</p>
                <ul className="space-y-2 text-muted-foreground ml-6">
                  <li>• <strong>Clear and well-defined value propositions.</strong></li>
                  <li>• <strong>Much more robust content discovery tools</strong>, which helped users find value quickly.</li>
                  <li>• <strong>Simple and transparent checkout processes</strong>, which built trust at the moment of purchase.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* The Recommendations */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-light mb-6">The Recommendations: A Plan to Create Focus and Clarity</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Based on the insights from the discovery phase, my focus was to prioritize actions that would tackle the root causes of the problem. I presented a plan divided into short-term recommendations (Quick Wins) and long-term strategic discussions.
            </p>

            <div className="space-y-8">
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-xl font-medium mb-4">Short-Term Recommendations (Quick Wins)</h3>
                <p className="text-muted-foreground mb-4">
                  I proposed two immediate actions to remove barriers and improve the user experience with low development effort:
                </p>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">1. Remove the Connection Limit:</h4>
                    <p className="text-muted-foreground">
                      The platform imposed an artificial limit of 2,000 conversations for content creators. My recommendation was to remove this barrier, which prevented the most popular hosts from monetizing further and frustrated both creators and users.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">2. Optimize Content Discovery:</h4>
                    <p className="text-muted-foreground">
                      I suggested an immediate review of the search filter logic, prioritizing creators who were online and related interests, so users could find value more quickly.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-border rounded-lg p-6">
                <h3 className="text-xl font-medium mb-4">Long-Term Recommendations & Strategic Discussions</h3>
                <p className="text-muted-foreground mb-4">
                  For the future, the recommendations focused on solving the platform's structural problems:
                </p>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">1. Redesign the Checkout Flow:</h4>
                    <p className="text-muted-foreground">
                      The main long-term recommendation was a complete redesign of the payment flow to align it with market standards, thereby increasing user trust and transparency.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">2. Debate on Market Positioning:</h4>
                    <p className="text-muted-foreground">
                      The analysis raised a crucial strategic debate. While a lack of "mental triggers" (more explicit content) was a potential cause for low engagement, I raised the hypothesis that the Brazilian target audience might have a low willingness to pay for this type of content. My recommendation was to <strong>validate this market hypothesis with research</strong> before making drastic changes, helping to define a clear market position for Morgis.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Impact and Learnings */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-light mb-6">Impact and Learnings</h2>
            <p className="text-lg text-muted-foreground mb-6">
              The main impact of this initiative was <strong>providing, for the first time, a clear, data-driven analysis of the product's fundamental problems</strong>. The strategic roadmap served as a tool to align the teams and argue with leadership for the need for a stable product vision.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              The project shifted the internal conversation from "let's try something new" to "here's why we need to focus on this."
            </p>

            <div className="border border-border rounded-lg p-6">
              <h3 className="text-xl font-medium mb-4">Personal Learnings</h3>
              <p className="text-muted-foreground">
                This project was a significant learning experience about the importance of the designer's role as a strategic agent, especially in environments of high uncertainty. I learned to use data and research not only to inform design but also to influence business direction and navigate stakeholder requests, while always keeping the focus on the core problems affecting the user and the market.
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default ProjectMorgis;