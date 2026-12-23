import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { useParams, useNavigate, Link } from "react-router";
import { ArrowLeft, ExternalLink, Calendar, Tag, Users, X } from "lucide-react";
import { projectsData } from "../data/projects";
import { useState, useRef, useEffect } from "react";
import { publicAssetUrl } from "../publicAssetUrl";

export function ProjectDetail() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const location = window.location.pathname;

  // Extract category from path
  const category = location.split("/")[1];

  const categoryData = category
    ? projectsData[category as keyof typeof projectsData]
    : null;
  const project = categoryData?.projects.find((p) => p.id === projectId);
  const isFotografie = category === "fotografie";

  if (!project || !categoryData) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <h1 className="text-xl sm:text-2xl">Project not found</h1>
          <Link
            to="/"
            className="text-gray-500 hover:text-gray-900 text-sm sm:text-base">
            Zurück zur Startseite
          </Link>
        </div>
      </div>
    );
  }

  if (isFotografie) {
    return (
      <FotografieLayout
        project={project}
        categoryData={categoryData}
        category={category}
        navigate={navigate}
      />
    );
  }

  return (
    <PortfolioLayout
      project={project}
      categoryData={categoryData}
      category={category}
      navigate={navigate}
    />
  );
}

function FotografieLayout({ project, categoryData, category, navigate }: any) {
  const allImages = [project.imageUrl, ...(project.additionalImages || [])];
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const heroRef = useRef(null);
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 500], [1, 1.2]);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = () => {
    setSelectedImage(
      (prev) => (prev - 1 + allImages.length) % allImages.length,
    );
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;

      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        prevImage();
      } else if (e.key === "ArrowRight") {
        nextImage();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [lightboxOpen, selectedImage]);

  return (
    <>
      <div className="min-h-screen bg-black">
        {/* Hero Section with Parallax */}
        <div
          ref={heroRef}
          className="relative h-[65vh] sm:h-[75vh] overflow-hidden">
          <motion.div className="absolute inset-0" style={{ scale: heroScale }}>
            <img
              src={publicAssetUrl(allImages[0])}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-transparent" />
          </motion.div>

          <motion.div
            className="relative h-full flex flex-col justify-between p-6 sm:p-10"
            style={{ opacity: heroOpacity }}>
            <motion.button
              onClick={() => navigate(`/${category}`)}
              className="flex items-center gap-2 text-white/80 hover:text-white transition-colors w-fit"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ x: -4 }}>
              <ArrowLeft className="w-5 h-5" />
              <span>Zurück zu {categoryData.name}</span>
            </motion.button>

            <div className="flex-1 flex items-center justify-center">
              <motion.div
                className="text-center space-y-4 sm:space-y-6 max-w-5xl"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}>
                <motion.div
                  className="w-20 h-1 rounded-full mx-auto"
                  style={{ backgroundColor: categoryData.color }}
                  initial={{ width: 0 }}
                  animate={{ width: 80 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                />
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tighter text-white">
                  {project.title}
                </h1>
                <p className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-3xl mx-auto">
                  {project.description}
                </p>
                <div className="flex flex-wrap justify-center gap-6 pt-2 text-sm text-white/60">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{project.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    <span>{project.category}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>{allImages.length} Photos</span>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              className="flex justify-center pb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}>
              <div className="text-white/60 text-xs sm:text-sm animate-bounce">
                Skrollen für mehr
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Smooth Transition - shorter */}
        <div className="relative h-20 bg-gradient-to-b from-transparent via-white/60 to-white -mt-20" />

        {/* Gallery Section */}
        <div className="bg-white px-4 sm:px-8 pb-20 pt-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-6 gap-6 auto-rows-[150px]">
              {allImages.slice(1).map((image, index) => {
                // Different size patterns for variety - mixed widths and heights
                const patterns = [
                  { cols: 2, rows: 2 }, // Small square
                  { cols: 3, rows: 4 }, // Wide tall
                  { cols: 2, rows: 5 }, // Narrow very tall
                  { cols: 4, rows: 2 }, // Wide short
                  { cols: 2, rows: 3 }, // Medium portrait
                  { cols: 3, rows: 3 }, // Big square
                  { cols: 4, rows: 4 }, // Very large
                  { cols: 2, rows: 2 }, // Small square
                  { cols: 3, rows: 2 }, // Wide short
                  { cols: 2, rows: 4 }, // Narrow tall
                  { cols: 6, rows: 3 }, // Full width
                  { cols: 3, rows: 5 }, // Wide very tall
                ];
                const pattern = patterns[index % patterns.length];

                return (
                  <motion.div
                    key={index}
                    className="group relative overflow-hidden rounded-2xl bg-gray-50 cursor-pointer"
                    style={{
                      gridColumn: `span ${pattern.cols}`,
                      gridRow: `span ${pattern.rows}`,
                    }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: index * 0.08, duration: 0.6 }}
                    whileHover={{ scale: 1.02, y: -8 }}
                    onClick={() => openLightbox(index + 1)}>
                    <img
                      src={publicAssetUrl(image)}
                      alt={`${project.title} - Photo ${index + 2}`}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                      style={{
                        background: `linear-gradient(135deg, ${categoryData.color}40, transparent)`,
                      }}
                    />
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={false}>
                      <div
                        className="px-6 py-3 rounded-full text-white backdrop-blur-sm border-2"
                        style={{
                          backgroundColor: categoryData.color + "90",
                          borderColor: categoryData.color,
                        }}>
                        <span className="text-sm tracking-wide">
                          Volle Grösse anzeigen
                        </span>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* About Section */}
        {project.fullDescription && (
          <div className="bg-gradient-to-b from-white via-gray-50 to-white px-4 sm:px-8 py-32">
            <motion.div
              className="max-w-4xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}>
              <div className="text-center space-y-8">
                <motion.div
                  className="w-24 h-1 rounded-full mx-auto"
                  style={{ backgroundColor: categoryData.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: 96 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
                <h2 className="text-5xl md:text-6xl tracking-tighter">
                  Die Story
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
                  {project.fullDescription.overview}
                </p>

                {project.tools && project.tools.length > 0 && (
                  <div className="pt-12 space-y-6">
                    <h3 className="text-2xl tracking-tight">
                      Technologien & Tools
                    </h3>
                    <div className="flex flex-wrap justify-center gap-3">
                      {project.tools.map((tool: string, index: number) => (
                        <motion.span
                          key={tool}
                          className="px-5 py-2.5 bg-white rounded-full text-sm border-2 shadow-sm"
                          style={{ borderColor: categoryData.color + "30" }}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.05 }}
                          whileHover={{
                            scale: 1.05,
                            borderColor: categoryData.color,
                            backgroundColor: categoryData.color + "10",
                          }}>
                          {tool}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}

        {/* CTA Section */}
        <div className="bg-black text-white px-4 sm:px-8 py-32">
          <motion.div
            className="max-w-4xl mx-auto text-center space-y-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}>
            <h2 className="text-4xl md:text-5xl tracking-tighter">
              Lassen Sie uns gemeinsam erstellen
            </h2>
            <p className="text-xl text-white/60">
              Haben Sie ein Projekt im Sinn? Lasse deine Vision zum Leben
              erwecken.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-10 py-4 rounded-full text-sm tracking-wide transition-all"
                style={{
                  backgroundColor: categoryData.color,
                  color: "white",
                }}>
                Kontakt aufnehmen
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-black flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}>
            <motion.button
              onClick={closeLightbox}
              className="absolute top-6 right-6 sm:top-10 sm:right-10 text-white/60 hover:text-white transition-colors z-20 p-2 rounded-full hover:bg-white/10"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}>
              <X className="w-8 h-8" />
            </motion.button>

            <motion.button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-6 sm:left-10 text-white/60 hover:text-white transition-colors text-6xl z-20 p-4 rounded-full hover:bg-white/10"
              whileHover={{ scale: 1.2, x: -5 }}
              whileTap={{ scale: 0.9 }}>
              ‹
            </motion.button>

            <motion.button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-6 sm:right-10 text-white/60 hover:text-white transition-colors text-6xl z-20 p-4 rounded-full hover:bg-white/10"
              whileHover={{ scale: 1.2, x: 5 }}
              whileTap={{ scale: 0.9 }}>
              ›
            </motion.button>

            <motion.div
              key={selectedImage}
              className="max-w-7xl max-h-[90vh] w-full px-20"
              initial={{ opacity: 0, scale: 0.8, rotateY: 10 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotateY: -10 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}>
              <img
                src={publicAssetUrl(allImages[selectedImage])}
                alt={`${project.title} - Photo ${selectedImage + 1}`}
                className="w-full h-[70vh] object-contain rounded-lg"
              />
              <motion.div
                className="text-center mt-6 space-y-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}>
                <div className="text-white/80 text-lg tracking-wider">
                  {selectedImage + 1} / {allImages.length}
                </div>
                <div
                  className="w-32 h-1 mx-auto rounded-full"
                  style={{ backgroundColor: categoryData.color }}
                />
              </motion.div>
            </motion.div>

            {/* Keyboard hint */}
            <motion.div
              className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40 text-xs tracking-wider"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}>
              Verwenden Sie die Pfeiltasten zur Navigation • ESC zum Schließen
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function PortfolioLayout({ project, categoryData, category, navigate }: any) {
  return (
    <div className="min-h-screen px-4 sm:px-8 py-12 sm:py-20">
      <div className="max-w-5xl mx-auto">
        <motion.button
          onClick={() => navigate(`/${category}`)}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors mb-8 sm:mb-12"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: -4 }}>
          <ArrowLeft className="w-5 h-5" />
          <span>Zurück zu {categoryData.name}</span>
        </motion.button>

        <motion.div
          className="space-y-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}>
          <motion.div
            className="w-16 h-1 rounded-full"
            style={{ backgroundColor: categoryData.color }}
            initial={{ width: 0 }}
            animate={{ width: 64 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          />
          <h1 className="text-4xl md:text-5xl tracking-tighter">
            {project.title}
          </h1>
          <p className="text-xl text-gray-500 leading-relaxed max-w-3xl">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-6 pt-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="w-4 h-4" />
              <span>{project.date}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Tag className="w-4 h-4" />
              <span>{project.category}</span>
            </div>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm hover:text-gray-900 transition-colors"
                style={{ color: categoryData.color }}>
                <ExternalLink className="w-4 h-4" />
                <span>Zeige Live</span>
              </a>
            )}
            {project.collaborators && project.collaborators.length > 0 && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Users className="w-4 h-4" />
                <div className="flex flex-wrap gap-1">
                  {project.collaborators.map(
                    (collaborator: any, idx: number) => (
                      <span key={idx}>
                        {typeof collaborator === "string" ? (
                          collaborator
                        ) : (
                          <a
                            href={collaborator.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                            style={{ color: categoryData.color }}>
                            {collaborator.name}
                          </a>
                        )}
                        {idx < project.collaborators.length - 1 && ", "}
                      </span>
                    ),
                  )}
                </div>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div
          className="relative overflow-hidden rounded-2xl bg-gray-50 aspect-video mb-16"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}>
          <img
            src={publicAssetUrl(project.imageUrl)}
            alt={project.title}
            className="w-full h-full object-cover object-[90%]"
          />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-16">
          <motion.div
            className="md:col-span-2 space-y-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}>
            <div className="space-y-4">
              <h2 className="text-2xl tracking-tight">Projekt Übersicht</h2>
              <p className="text-gray-600 leading-relaxed">
                {project.fullDescription?.overview || project.description}
              </p>
            </div>

            {project.fullDescription?.challenge && (
              <div className="space-y-4">
                <h2 className="text-2xl tracking-tight">Die Herausforderung</h2>
                <p className="text-gray-600 leading-relaxed">
                  {project.fullDescription.challenge}
                </p>
              </div>
            )}

            {project.fullDescription?.solution && (
              <div className="space-y-4">
                <h2 className="text-2xl tracking-tight">Die Lösung</h2>
                <p className="text-gray-600 leading-relaxed">
                  {project.fullDescription.solution}
                </p>
              </div>
            )}

            {project.fullDescription?.results && (
              <div className="space-y-4">
                <h2 className="text-2xl tracking-tight">Die Ergebnisse</h2>
                <p className="text-gray-600 leading-relaxed">
                  {project.fullDescription.results}
                </p>
              </div>
            )}

            {project.videos && project.videos.length > 0 && (
              <div className="space-y-6">
                <h2 className="text-2xl tracking-tight">Projekt Videos</h2>
                <div className="space-y-4">
                  {project.videos.map((video: any, index: number) => (
                    <div key={index} className="space-y-2">
                      <h3 className="text-lg">{video.title}</h3>
                      <div className="relative overflow-hidden rounded-xl bg-gray-50 aspect-video">
                        <iframe
                          src={publicAssetUrl(video.url)}
                          title={video.title}
                          className="w-full h-full"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.additionalImages &&
              project.additionalImages.length > 0 && (
                <div className="space-y-6">
                  <h2 className="text-2xl tracking-tight">Projekt Galerie</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {project.additionalImages.map(
                      (image: string, index: number) => (
                        <motion.div
                          key={index}
                          className="relative overflow-hidden rounded-xl bg-gray-50 aspect-[1/1] max-w-lg mx-auto"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: 0.5 + index * 0.1,
                            duration: 0.5,
                          }}>
                          <img
                            src={publicAssetUrl(image)}
                            alt={`${project.title} - Image ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </motion.div>
                      ),
                    )}
                  </div>
                </div>
              )}
          </motion.div>

          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}>
            {project.tools && project.tools.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg tracking-tight">Tools & Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool: string) => (
                    <span
                      key={tool}
                      className="px-3 py-1 bg-gray-50 rounded-full text-sm border border-gray-200">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.role && (
              <div className="space-y-4">
                <h3 className="text-lg tracking-tight">Meine Rolle</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {project.role}
                </p>
              </div>
            )}

            {project.collaborators && project.collaborators.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg tracking-tight">Beitragende</h3>
                <div className="space-y-2">
                  {project.collaborators.map(
                    (collaborator: any, idx: number) => (
                      <div key={idx} className="text-gray-600 text-sm">
                        {typeof collaborator === "string" ? (
                          collaborator
                        ) : (
                          <a
                            href={collaborator.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline transition-colors"
                            style={{ color: categoryData.color }}>
                            {collaborator.name}
                          </a>
                        )}
                      </div>
                    ),
                  )}
                </div>
              </div>
            )}

            {project.client && (
              <div className="space-y-4">
                <h3 className="text-lg tracking-tight">Kunde</h3>
                <p className="text-gray-600 text-sm">{project.client}</p>
              </div>
            )}

            {project.duration && (
              <div className="space-y-4">
                <h3 className="text-lg tracking-tight">Dauer</h3>
                <p className="text-gray-600 text-sm">{project.duration}</p>
              </div>
            )}

            {project.links &&
              Array.isArray(project.links) &&
              project.links.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-lg tracking-tight">Links</h3>
                  <ul className="space-y-1">
                    {project.links.map(
                      (link: { url: string; label: string }, idx: number) => (
                        <li key={idx}>
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1 bg-gray-50 rounded-full text-sm border border-gray-200">
                            {link.label || link.url}
                          </a>
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              )}
          </motion.div>
        </div>

        <motion.div
          className="mt-20 pt-12 border-t border-gray-200 text-center space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}>
          <h2 className="text-2xl tracking-tight">
            Bereit, Ihr nächstes Projekt zu starten?
          </h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-black text-white rounded-full text-sm tracking-wide hover:bg-gray-800 transition-colors">
            Kontakt aufnehmen
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
