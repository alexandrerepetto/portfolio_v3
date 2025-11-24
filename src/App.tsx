import { Routes, Route } from 'react-router-dom';
import { ScrollContainer } from './components/ScrollContainer';
import { Hero } from './components/Hero';
import { About as AboutSection } from './components/AboutSection';
import Work from './components/Work';
import { Contact } from './components/Contact';
import Navigation from './components/Navigation';
import About from './pages/About';
import ProjectBuddyApp from './pages/ProjectBuddyApp';
import ProjectBPX from './pages/ProjectBPX';
import ProjectMorgis from './pages/ProjectMorgis';
import WorkPage from './pages/Work';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <div className="min-h-screen">
      <ScrollToTop />
      <Routes>
        <Route path="/" element={
          <>
            <Navigation />
            <section id="home" className="min-h-[calc(100vh-4rem)] flex items-center bg-background w-full">
              <Hero />
            </section>

            <section id="about" className="min-h-screen flex items-center bg-muted/10 py-16">
              <AboutSection />
            </section>

            <ScrollContainer id="work" className="bg-background">
              <div className="py-16">
                <Work />
              </div>
            </ScrollContainer>

            <ScrollContainer id="contact">
              <Contact />
            </ScrollContainer>
          </>
        } />
        
        {/* English Routes */}
        <Route path="/about" element={
          <>
            <Navigation />
            <About />
          </>
        } />
        
        <Route path="/work" element={
          <>
            <Navigation />
            <WorkPage />
          </>
        } />
        
        {/* Project Pages */}
        <Route path="/project/buddy-app" element={
          <>
            <Navigation />
            <ProjectBuddyApp />
          </>
        } />
        
        <Route path="/project/bpx" element={
          <>
            <Navigation />
            <ProjectBPX />
          </>
        } />
        
        <Route path="/project/morgis" element={
          <>
            <Navigation />
            <ProjectMorgis />
          </>
        } />
        
        {/* Add a catch-all route for 404 pages */}
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
              <p className="text-muted-foreground">The page you're looking for doesn't exist.</p>
            </div>
          </div>
        } />
      </Routes>
    </div>
  );
}

export default App;