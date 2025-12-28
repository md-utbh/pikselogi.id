'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData, categories, type Category } from '@/lib/projectsData';
import ProjectCard from '@/components/ProjectCard';

/* ============================================
   SCALABILITY: LAZY LOAD IMPLEMENTATION
   ============================================

   When the project count exceeds 12 items, implement lazy loading:

   ### Option A: "Load More" Button
   1. Add state: `const [visibleCount, setVisibleCount] = useState(9);`
   2. Slice the filtered array: `filteredProjects.slice(0, visibleCount)`
   3. Add button: `<button onClick={() => setVisibleCount(prev => prev + 6)}>Load More</button>`
   4. Hide button when all items are loaded: `visibleCount >= filteredProjects.length`

   ### Option B: Infinite Scroll
   1. Install: `npm install react-intersection-observer`
   2. Import: `import { useInView } from 'react-intersection-observer';`
   3. Add at the bottom: `<div ref={ref} />`
   4. In useEffect: `if (inView) setVisibleCount(prev => prev + 6);`

   ### Performance Tips:
   - Use `useMemo` for filtering: `const filtered = useMemo(() => projectsData.filter(...), [activeCategory]);`
   - Consider virtualization for 50+ items: `@tanstack/react-virtual`
   - Lazy load images with Next.js Image `loading="lazy"` (already default)

   ============================================ */

export default function ProjectGrid() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filteredProjects = activeCategory === 'All' ? projectsData : projectsData.filter((project) => project.category === activeCategory);

  return (
    <section className="relative py-8 md:py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Category Filter Pills */}
        <div className="mb-10 md:mb-12 overflow-x-auto snap-scroll-x -mx-6 px-6">
          <div className="flex gap-2 md:gap-3 w-max md:w-full md:justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`
                  relative px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap
                  transition-all duration-300
                  ${activeCategory === category ? 'text-white bg-gradient-to-r from-[#FF4500] to-[#0052D4]' : 'text-[#94A3B8] border border-white/10 hover:border-white/30 hover:text-white bg-white/5'}
                `}>
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20">
            <p className="text-[#94A3B8]">No projects found in this category.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
