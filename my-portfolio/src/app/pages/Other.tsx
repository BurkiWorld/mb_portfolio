import { motion } from "motion/react";
import { ProjectCard } from "../components/ProjectCard";
import { projectsData } from "../data/projects";

const CATEGORY_COLOR = "#10b981";
const CATEGORY_KEY = "other";

export function Other() {
  const projects = projectsData[CATEGORY_KEY].projects;

  return (
    <div className="min-h-screen px-4 sm:px-8 py-12 sm:py-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-12 sm:mb-16 space-y-3 sm:space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}>
          <motion.div
            className="w-16 h-1 rounded-full"
            style={{ backgroundColor: CATEGORY_COLOR }}
            initial={{ width: 0 }}
            animate={{ width: 64 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          />
          <h1 className="text-3xl sm:text-4xl md:text-5xl tracking-tighter">
            Weitere Projekte
          </h1>
          <p className="text-base sm:text-xl text-gray-500 max-w-2xl leading-relaxed">
            Vielfältige Projekte, die sich keiner einzelnen Kategorie zuordnen
            lassen – Experimente, Zusammenarbeit und neue Entdeckungen.{" "}
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              imageUrl={project.imageUrl}
              color={CATEGORY_COLOR}
              index={index}
              projectId={project.id}
              category={CATEGORY_KEY}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
