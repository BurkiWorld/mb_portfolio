import { motion } from "motion/react";
import { useParams, useNavigate, Link } from "react-router";
import { ArrowLeft, ExternalLink, Calendar, Tag, Users } from "lucide-react";
import { findCategory } from "../data/projects";
import { NotFound } from "./NotFound";
import { PhotoExplorer } from "../components/PhotoExplorer";
import { publicAssetUrl } from "../publicAssetUrl";

export function ProjectDetail() {
  const { category, projectId } = useParams();
  const navigate = useNavigate();

  const categoryData = findCategory(category);
  const project = categoryData?.projects.find(
    (p) => p.id === projectId && !p.comingSoon,
  );

  if (!project || !categoryData) {
    return <NotFound message="Projekt nicht gefunden" />;
  }

  if (categoryData.layout === "gallery") {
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
  // Titelbild kann auch in der Galerie stehen: jedes Foto nur einmal zeigen
  const allImages = [
    ...new Set<string>([project.imageUrl, ...(project.additionalImages || [])]),
  ].map(publicAssetUrl);

  return (
    <>
      <div className="min-h-screen bg-black">
        {/* Titel steht auf Schwarz, nicht mehr auf einem Foto */}
        <section className="flex flex-col h-[calc(100svh-5rem)] min-h-[640px] bg-neutral-950">
          <motion.header
            className="px-4 sm:px-8 pt-5 text-white"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}>
            <button
              onClick={() => navigate(`/${category}`)}
              className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span>Zurück zu {categoryData.label}</span>
            </button>
            <div
              className="w-12 h-1 rounded-full mt-4 mb-2"
              style={{ backgroundColor: categoryData.color }}
            />
            <h1 className="text-3xl sm:text-4xl lg:text-5xl tracking-tighter">
              {project.title}
            </h1>
            <p className="mt-1 text-sm sm:text-base text-white/70 max-w-3xl">
              {project.description}
            </p>
            <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-xs sm:text-sm text-white/60">
              {project.date && (
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {project.date}
                </span>
              )}
              {project.category && (
                <span className="flex items-center gap-2">
                  <Tag className="w-4 h-4" />
                  {project.category}
                </span>
              )}
              <span>{allImages.length} Fotos</span>
            </div>
          </motion.header>

          <PhotoExplorer
            key={project.id}
            images={allImages}
            title={project.title}
          />
        </section>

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
          <span>Zurück zu {categoryData.label}</span>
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
            {project.date && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>{project.date}</span>
              </div>
            )}
            {project.category && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Tag className="w-4 h-4" />
                <span>{project.category}</span>
              </div>
            )}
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
