import { motion } from "motion/react";
import { useParams } from "react-router";
import { ProjectCard } from "../components/ProjectCard";
import { findCategory } from "../data/projects";
import { NotFound } from "./NotFound";

export function CategoryPage() {
  const { category: key } = useParams();
  const category = findCategory(key);

  if (!category) return <NotFound />;

  return (
    <div className="min-h-screen px-4 sm:px-8 py-12 sm:py-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          key={category.key}
          className="mb-12 sm:mb-16 space-y-3 sm:space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}>
          <motion.div
            className="w-16 h-1 rounded-full"
            style={{ backgroundColor: category.color }}
            initial={{ width: 0 }}
            animate={{ width: 64 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          />
          <h1 className="text-3xl sm:text-4xl md:text-5xl tracking-tighter">
            {category.title}
          </h1>
          <p className="text-base sm:text-xl text-gray-500 max-w-2xl leading-relaxed">
            {category.description}
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
          {category.projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              imageUrl={project.imageUrl}
              color={category.color}
              index={index}
              projectId={project.id}
              category={category.key}
              comingSoon={project.comingSoon}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
