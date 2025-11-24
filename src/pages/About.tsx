import { useState } from 'react';
import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import { Download, ExternalLink, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
const cvFile = '/Alexandre_Repetto_CV.pdf';

const About = () => {
  const [isOpen, setIsOpen] = useState(false);
const handleDownloadCV = () => {
  const link = document.createElement('a');
  link.href = cvFile;
  link.download = 'Alexandre_Repetto_CV.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setIsOpen(false);
};

  const handleViewLinkedIn = () => {
    window.open('https://linkedin.com/in/alexandre-repetto', '_blank');
  };

  const experiences = [{
    startYear: '2024',
    endYear: 'Present',
    company: 'Market Blitz',
    title: 'Product Designer'
  }, {
    startYear: '2023',
    endYear: '2024',
    company: 'Treinus',
    title: 'UX/UI Designer'
  }, {
    startYear: '2021',
    endYear: '2022',
    company: 'MaxMilhas',
    title: 'Junior Product Designer'
  }, {
    startYear: '2021',
    endYear: '2021',
    company: 'Raja Valley',
    title: 'Design Intern'
  }];

  const skills = ['User Experience Design', 'User Interface Design', 'Design Systems', 'Prototyping', 'User Research', 'Wireframing', 'Visual Design', 'Brand Identity', 'Design Thinking'];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto max-w-6xl px-6">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300 mb-8">
            <ArrowLeft size={20} />
            Back to Home
          </Link>

          {/* Hero Section */}
          <motion.section 
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="aspect-square w-48 mx-auto mb-8 bg-muted rounded-full overflow-hidden">
              <img 
                src="/about-img.png"
                alt="Alexandre Repetto" 
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light mb-6"> Hey i'm Alexandre Repetto</h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Product designer with over 5 years of experience helping brands tell their stories 
              through thoughtful design and strategic thinking. Design is everywhere, especially in the things I love.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              My creative process is heavily influenced by my life 'AFK' (Away From Keyboard).
              Photography taught me patience and how to trust the process to get the perfect composition.
              Cooking opened my mind to different cultures and new ways of thinking, a mindset I bring into
              user empathy. And my lifelong love for gaming (from board games to video games)
              sharpened my strategic planning and prioritization skills.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Currently, I'm likely reading Maus, analyzing pixel art in retro games, or learning code
              to fulfill my dream of building my own game (in pixel art) one day.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Fun fact: I own a chaotic collection of novelty socks. If we meet, check my ankles, I might
              be wearing designs from my favorite movies or random dogs.  
            </p>
          </motion.section>

          {/* Experience Section */}
          <motion.section 
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="text-2xl md:text-3xl font-light mb-8">Experience</h2>
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4 border-b border-border last:border-b-0">
                  <div className="text-muted-foreground text-sm md:text-base">
                    {exp.startYear} - {exp.endYear}
                  </div>
                  <div className="font-medium text-sm md:text-base">
                    {exp.company}
                  </div>
                  <div className="text-sm md:text-base">
                    {exp.title}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Skills Section */}
          <motion.section 
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-2xl md:text-3xl font-light mb-8">Skills</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {skills.map((skill, index) => (
                <div key={index} className="text-muted-foreground text-sm md:text-base">
                  {skill}
                </div>
              ))}
            </div>
          </motion.section>

          {/* Tools Section */}
          <motion.section 
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <h2 className="text-2xl md:text-3xl font-light mb-8">Tools & Technologies</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {[
                'Figma', 'Adobe XD', 'Sketch', 'InVision',
                'Framer', 'Webflow', 'HTML/CSS', 'JavaScript',
                'React', 'Next.js', 'Tailwind CSS', 'Git',
                'Jira', 'Notion', 'Miro', 'Zeplin'
              ].map((tool, index) => (
                <div key={index} className="flex items-center gap-2 text-muted-foreground text-sm md:text-base">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
                  {tool}
                </div>
              ))}
            </div>
          </motion.section>

          {/* Action Buttons */}
          <motion.section 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={handleDownloadCV} 
                variant="outline" 
                className="inline-flex items-center gap-2"
              >
                <Download size={18} />
                Download CV
              </Button>
              <Button 
                onClick={handleViewLinkedIn} 
                variant="default" 
                className="inline-flex items-center gap-2"
              >
                <ExternalLink size={18} />
                View LinkedIn
              </Button>
            </div>
          </motion.section>
        </div>
      </main>
      
      <footer className="py-8 px-6 border-t border-border">
        <div className="container mx-auto text-center">
          <p className="text-muted-foreground">
            {new Date().getFullYear()} Alexandre Repetto. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default About;