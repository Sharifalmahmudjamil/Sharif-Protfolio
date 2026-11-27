import {MotionConfig} from 'motion/react';
import {AboutSection} from './components/AboutSection';
import {AchievementsSection} from './components/AchievementsSection';
import {CaseStudiesSection} from './components/CaseStudiesSection';
import {ContactAndFooter} from './components/ContactAndFooter';
import {CvModal} from './components/CvModal';
import {EducationSection} from './components/EducationSection';
import {ExperienceSection} from './components/ExperienceSection';
import {GlobalClientsSection} from './components/GlobalClientsSection';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {PortfolioChatbot} from './components/PortfolioChatbot';
import {ProcessAndCollaborationSection} from './components/ProcessAndCollaborationSection';
import {ProjectsSection} from './components/ProjectsSection';
import {SkillsSection} from './components/SkillsSection';
import {TestimonialsAndVisionSection} from './components/TestimonialsAndVisionSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B1220]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <AchievementsSection />
          <GlobalClientsSection />
          <CaseStudiesSection />
          <ProcessAndCollaborationSection />
          <SkillsSection />
          <EducationSection />
          <ProjectsSection />
          <TestimonialsAndVisionSection />
        </main>

        <ContactAndFooter />
        <CvModal />
        <PortfolioChatbot />
      </div>
    </MotionConfig>
  );
}
