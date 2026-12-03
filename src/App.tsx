import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import type { ProjectItem } from '@/data/portfolio';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Trajectory from '@/components/Trajectory';
import Projects from '@/components/Projects';
import Stack from '@/components/Stack';
import ContactFooter from '@/components/ContactFooter';
import ProjectDrawer from '@/components/ProjectDrawer';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FBF9F6] text-[#161413] selection:bg-[#9E2A47] selection:text-[#FBF9F6]">
        <Navbar />
        <main>
          <Hero />
          <Trajectory />
          <Projects onSelectProject={setSelectedProject} />
          <Stack onSelectProject={setSelectedProject} />
        </main>
        <ContactFooter />
        <ProjectDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
