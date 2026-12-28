import { motion } from "motion/react";
import { Link } from "react-router";
import { publicAssetUrl } from "../publicAssetUrl";

interface ProjectCardProps {
  title: string;
  description: string;
  imageUrl: string;
  color: string;
  index: number;
  projectId: string;
  category: string;
  comingSoon?: boolean;
}

export function ProjectCard({
  title,
  description,
  imageUrl,
  color,
  index,
  projectId,
  category,
  comingSoon,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group">
      <Link
        to={comingSoon ? `/${category}` : `/${category}/${projectId}`}
        className="block">
        <div className="relative overflow-hidden rounded-2xl bg-gray-50 aspect-[4/3]">
          <img
            src={publicAssetUrl(imageUrl)}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
            style={{ backgroundColor: color }}
          />
        </div>
        <div className="mt-4 space-y-2">
          <h3 className="text-lg tracking-tight">{title}</h3>
          <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
        </div>
      </Link>
    </motion.div>
  );
}
