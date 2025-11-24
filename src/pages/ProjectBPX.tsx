import React from 'react';
import Navigation from '../components/Navigation';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
const ProjectBPX = () => {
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
            <img src="/lovable-uploads/225e89a6-be4b-4d62-b26e-f1abe9355efa.png" alt="BPX BlinkPlanet Explorer interface" className="w-full max-w-4xl mx-auto rounded-lg" />
          </div>

          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-light tracking-tight mb-6">BPX Exploring Web3 Through Tapping</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Product Design · UX Strategy · Game System Thinking
            </p>
          </div>

          {/* Project Overview */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-light mb-6">Project Overview</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">BPX (BlinkPlanet Explorer) is a gamified companion to the BlinkPlanet marketplace that transforms digital collecting into an interactive daily journey. It blends casual tap-to-earn mechanics, progression systems, and community incentives all built to drive retention and make Web3 accessible through play.</p>
          </section>

          {/* My Role */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-light mb-6">My Role</h2>
            <p className="text-lg text-muted-foreground mb-6">
              As a Product Designer on the BPX team, I was involved from the early stages of the project. I collaborated closely with the product and development teams to:
            </p>
            <ul className="space-y-3 text-muted-foreground pl-6">
              <li>• Help define and shape the core concept</li>
              <li>• Design and iterate on key user flows and pages</li>
              <li>• Contribute to the evolution of feature logic (gameplay, tasks, customization, and engagement systems)</li>
              <li>• Ensure consistency and clarity across the user experience</li>
            </ul>
          </section>

          {/* The Challenge */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-light mb-6">The Challenge</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Web3 platforms often struggle to keep users engaged after onboarding. For BlinkPlanet, we identified three core issues to address:
            </p>
            <div className="grid gap-6">
              <div className="border border-border rounded-lg p-6">
                <ul className="space-y-3 text-muted-foreground">
                  <li>• Lack of meaningful daily engagement</li>
                  <li>• Disconnection between digital asset ownership and user actions</li>
                  <li>• High learning curve for new users unfamiliar with NFTs or token-based ecosystems</li>
                </ul>
              </div>
            </div>
          </section>

          {/* The Concept */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-light mb-6">The Concept</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">BPX reimagines the digital collecting experience as a game loop. Users earn BX$ (BlinkPlanet Points) by tapping, completing missions, and playing mini-games with multipliers and rewards that directly tie into BlinkPlanet's NFT ecosystem.</p>
          </section>

          {/* Key Features */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-light mb-6">Key Features I Worked On</h2>
            <div className="grid gap-8">
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-xl font-medium mb-4">Gameplay & Progression</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Tapping system with energy mechanics and visual feedback</li>
                  <li>• Elo-based leaderboard progression with five tiers</li>
                </ul>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-xl font-medium mb-4">Task & Referral System</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Daily, one-time, and milestone-based tasks</li>
                  <li>• Claimable task and referral reward tracking</li>
                </ul>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-xl font-medium mb-4">Customization & Shop Integration</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Cosmetic skins unlocked via asset ownership or BX$</li>
                  <li>• Connected user inventory to visual personalization</li>
                </ul>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-xl font-medium mb-4">Arcade Features</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Blinker Rush: endless runner game with BX$ rewards</li>
                  <li>• Expeditions: asset-gated timed missions with dynamic point structures</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Design Principles */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-light mb-6">Design Principles</h2>
            <p className="text-lg text-muted-foreground mb-6">Throughout the project, we prioritized:</p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="border border-border rounded-lg p-6 text-center">
                <h3 className="text-lg font-medium mb-2">Accessibility</h3>
                <p className="text-muted-foreground">Clear interfaces, playful language, and low entry barriers</p>
              </div>
              <div className="border border-border rounded-lg p-6 text-center">
                <h3 className="text-lg font-medium mb-2">Retention</h3>
                <p className="text-muted-foreground">Consistent feedback, visible progression, and daily incentives</p>
              </div>
              <div className="border border-border rounded-lg p-6 text-center">
                <h3 className="text-lg font-medium mb-2">Modularity</h3>
                <p className="text-muted-foreground">Flexible systems ready to scale with new features and collections</p>
              </div>
            </div>
          </section>

          {/* Outcomes */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-light mb-6">Outcomes</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Since the launch of BPX, BlinkPlanet has solidified its position as a trusted digital asset marketplace within the Web3 ecosystem. The platform has seen consistent growth in both user activity and community engagement:
            </p>
            <div className="space-y-4 text-muted-foreground">
              <p>• The user base continues to grow organically, with strong retention driven by daily missions, rewards, and gameplay progression</p>
              <p>• The BPX game maintains an active and enthusiastic player community, with regular participation and interaction on Discord</p>
              <p>• BlinkPlanet has gained recognition in the broader Web3 space as a reliable, well-designed product, attracting both collectors and creators</p>
              <p>• Web2 artists are being onboarded through a community voting system, where users help select featured creators to launch exclusive digital assets</p>
              <p>• Ongoing prize distributions and in-game challenges continue to drive user engagement, asset discovery, and circulation</p>
            </div>
            <p className="text-lg text-muted-foreground mt-6">Together, these results demonstrate that BPX is not just a gamified layer it's a strategic gateway into a vibrant, creator-first digital economy.</p>
          </section>

          {/* What's Next */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-light mb-6">What's Next</h2>
            <p className="text-lg text-muted-foreground mb-6">
              BPX continues to evolve as a dynamic layer between gameplay and digital ownership. Looking ahead, the team is focused on:
            </p>
            <div className="space-y-4 text-muted-foreground">
              <p>• Expanding arcade content with new game types to diversify user engagement</p>
              <p>• Streamlining onboarding to make the Web3 experience even more accessible for newcomers and Web2 users</p>
              <p>• Scaling creator tools, making it easier for artists to launch and customize asset drops directly from the platform</p>
            </div>
            <p className="text-lg text-muted-foreground mt-6">As BPX grows, I'm excited to see how the product continues to bridge creative expression, game mechanics, and Web3 utility and how design will play a key role in shaping that evolution.</p>
          </section>
        </div>
      </main>
    </div>;
};
export default ProjectBPX;