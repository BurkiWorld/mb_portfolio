import { motion } from 'motion/react';
import { useParams, useNavigate, Link } from 'react-router';
import { ArrowLeft, ExternalLink, Calendar, Tag } from 'lucide-react';
import { projectsData } from '../data/projects';

export function ProjectDetail() {
  const { category, projectId } = useParams();
  const navigate = useNavigate();

  const categoryData = category ? projectsData[category as keyof typeof projectsData] : null;
  const project = categoryData?.projects.find(p => p.id === projectId);

  if (!project || !categoryData) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <h1 className="text-xl sm:text-2xl">Project not found</h1>
          <Link to="/" className="text-gray-500 hover:text-gray-900 text-sm sm:text-base">
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 sm:px-8 py-12 sm:py-20">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <motion.button
          onClick={() => navigate(`/${category}`)}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors mb-8 sm:mb-12 text-sm sm:text-base"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: -4 }}
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>Back to {categoryData.name}</span>
        </motion.button>

        {/* Project Header */}
        <motion.div
          className="space-y-4 sm:space-y-6 mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="w-16 h-1 rounded-full"
            style={{ backgroundColor: categoryData.color }}
            initial={{ width: 0 }}
            animate={{ width: 64 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          />
          <h1 className="text-3xl sm:text-4xl md:text-5xl tracking-tighter">{project.title}</h1>
          <p className="text-base sm:text-xl text-gray-500 leading-relaxed max-w-3xl">
            {project.description}
          </p>

          {/* Meta Information */}
          <div className="flex flex-wrap gap-4 sm:gap-6 pt-2 sm:pt-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
              <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>{project.date}</span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
              <Tag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>{project.category}</span>
            </div>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs sm:text-sm hover:text-gray-900 transition-colors"
                style={{ color: categoryData.color }}
              >
                <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>View Live</span>
              </a>
            )}
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-gray-50 aspect-video mb-12 sm:mb-16"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Project Details */}
        <div className="grid md:grid-cols-3 gap-8 sm:gap-16">
          {/* Main Content */}
          <motion.div
            className="md:col-span-2 space-y-8 sm:space-y-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {/* Overview */}
            <div className="space-y-3 sm:space-y-4">
              <h2 className="text-xl sm:text-2xl tracking-tight">Project Overview</h2>
              <div className="text-gray-600 leading-relaxed space-y-4 text-sm sm:text-base">
                <p>{project.fullDescription?.overview || project.description}</p>
              </div>
            </div>

            {/* Challenge */}
            {project.fullDescription?.challenge && (
              <div className="space-y-3 sm:space-y-4">
                <h2 className="text-xl sm:text-2xl tracking-tight">The Challenge</h2>
                <div className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  <p>{project.fullDescription.challenge}</p>
                </div>
              </div>
            )}

            {/* Solution */}
            {project.fullDescription?.solution && (
              <div className="space-y-3 sm:space-y-4">
                <h2 className="text-xl sm:text-2xl tracking-tight">The Solution</h2>
                <div className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  <p>{project.fullDescription.solution}</p>
                </div>
              </div>
            )}

            {/* Results */}
            {project.fullDescription?.results && (
              <div className="space-y-3 sm:space-y-4">
                <h2 className="text-xl sm:text-2xl tracking-tight">Results</h2>
                <div className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  <p>{project.fullDescription.results}</p>
                </div>
              </div>
            )}

            {/* Additional Images */}
            {project.additionalImages && project.additionalImages.length > 0 && (
              <div className="space-y-4 sm:space-y-6">
                <h2 className="text-xl sm:text-2xl tracking-tight">Project Gallery</h2>
                <div className="grid grid-cols-1 gap-4 sm:gap-6">
                  {project.additionalImages.map((image, index) => (
                    <motion.div
                      key={index}
                      className="relative overflow-hidden rounded-lg sm:rounded-xl bg-gray-50 aspect-video"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                    >
                      <img
                        src={image}
                        alt={`${project.title} - Image ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Sidebar */}
          <motion.div
            className="space-y-6 sm:space-y-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            {/* Technologies/Tools */}
            {project.tools && project.tools.length > 0 && (
              <div className="space-y-3 sm:space-y-4">
                <h3 className="text-base sm:text-lg tracking-tight">Tools & Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool, index) => (
                    <motion.span
                      key={tool}
                      className="px-2.5 sm:px-3 py-1 bg-gray-50 rounded-full text-xs sm:text-sm border border-gray-200"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6 + index * 0.05, duration: 0.3 }}
                    >
                      {tool}
                    </motion.span>
                  ))}
                </div>
              </div>
            )}

            {/* Role */}
            {project.role && (
              <div className="space-y-3 sm:space-y-4">
                <h3 className="text-base sm:text-lg tracking-tight">My Role</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{project.role}</p>
              </div>
            )}

            {/* Client */}
            {project.client && (
              <div className="space-y-3 sm:space-y-4">
                <h3 className="text-base sm:text-lg tracking-tight">Client</h3>
                <p className="text-gray-600 text-xs sm:text-sm">{project.client}</p>
              </div>
            )}

            {/* Duration */}
            {project.duration && (
              <div className="space-y-3 sm:space-y-4">
                <h3 className="text-base sm:text-lg tracking-tight">Duration</h3>
                <p className="text-gray-600 text-xs sm:text-sm">{project.duration}</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          className="mt-12 sm:mt-20 pt-8 sm:pt-12 border-t border-gray-200 text-center space-y-4 sm:space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <h2 className="text-xl sm:text-2xl tracking-tight">Interested in working together?</h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 bg-black text-white rounded-full text-sm tracking-wide hover:bg-gray-800 transition-colors"
          >
            Get in Touch
          </Link>
        </motion.div>
      </div>
    </div>
  );
}