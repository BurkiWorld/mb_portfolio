import { motion } from "motion/react";

export function About() {
  const skills = [
    "Photography",
    "Web Development",
    "UI/UX Design",
    "Brand Identity",
    "React & TypeScript",
    "Creative Direction",
    "Full-Stack Development",
    "Digital Marketing",
  ];

  return (
    <div className="min-h-screen px-4 sm:px-8 py-12 sm:py-20">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12 sm:mb-20 space-y-4 sm:space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}>
          <motion.div
            className="flex justify-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}>
            <img
              src="/profilbild.jpg"
              alt="Profilbild"
              className="w-48 h-48  rounded-full object-cover border-4 border-gray-200 shadow-lg"
            />
          </motion.div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl tracking-tighter">
            About Me
          </h1>
          <p className="text-base sm:text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto px-4">
            A multidisciplinary creative professional passionate about bringing
            ideas to life through various mediums.
          </p>
        </motion.div>

        {/* Main Content */}
        <motion.div
          className="space-y-8 sm:space-y-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}>
          {/* Bio Section */}
          <div className="space-y-4 sm:space-y-6">
            <h2 className="text-xl sm:text-2xl tracking-tight">My Story</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed text-sm sm:text-base">
              <p>
                I'm a creative professional with a passion for exploring the
                intersection of art, technology, and design. My journey began
                with photography, capturing moments and telling stories through
                the lens. Over time, I've expanded my skillset to include web
                development and design, allowing me to create comprehensive
                digital experiences.
              </p>
              <p>
                My work is driven by curiosity and a desire to push creative
                boundaries. Whether I'm developing a web application, designing
                a brand identity, or capturing a perfect moment through
                photography, I approach each project with the same level of
                dedication and attention to detail.
              </p>
              <p>
                I believe in the power of collaboration and continuously
                learning new skills. Each project is an opportunity to grow,
                experiment, and create something meaningful that resonates with
                people.
              </p>
            </div>
          </div>

          {/* Skills Section */}
          <div className="space-y-4 sm:space-y-6">
            <h2 className="text-xl sm:text-2xl tracking-tight">
              Skills & Expertise
            </h2>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.05, duration: 0.3 }}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-50 rounded-full text-xs sm:text-sm border border-gray-200">
                  {skill}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Experience Section */}
          <div className="space-y-4 sm:space-y-6">
            <h2 className="text-xl sm:text-2xl tracking-tight">Experience</h2>
            <div className="space-y-6 sm:space-y-8">
              <motion.div
                className="border-l-2 border-gray-200 pl-4 sm:pl-6 space-y-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}>
                <div className="text-xs sm:text-sm text-gray-500">
                  2020 - Present
                </div>
                <h3 className="text-base sm:text-lg">
                  Freelance Creative Professional
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  Working with clients across various industries to deliver
                  high-quality photography, web development, and design
                  solutions.
                </p>
              </motion.div>

              <motion.div
                className="border-l-2 border-gray-200 pl-4 sm:pl-6 space-y-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}>
                <div className="text-xs sm:text-sm text-gray-500">
                  2018 - 2020
                </div>
                <h3 className="text-base sm:text-lg">Senior Web Developer</h3>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  Led development projects and mentored junior developers while
                  creating modern web applications.
                </p>
              </motion.div>

              <motion.div
                className="border-l-2 border-gray-200 pl-4 sm:pl-6 space-y-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.0, duration: 0.6 }}>
                <div className="text-xs sm:text-sm text-gray-500">
                  2015 - 2018
                </div>
                <h3 className="text-base sm:text-lg">
                  Professional Photographer
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  Specialized in portrait and landscape photography, working
                  with editorial and commercial clients.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
