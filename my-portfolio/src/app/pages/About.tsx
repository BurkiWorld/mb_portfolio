import { motion } from "motion/react";

export function About() {
  const skills = [
    "Fotografie",
    "Web Development",
    "UI/UX Design",
    "Brand Identity",
    "React & TypeScript",
    "MS Office Suite",
    "Adobe Suite",
    "Jira & Confluence",
    "Blender, Cinema 4D",
    "3D Printing",
    "Arduino & Raspberry Pi",
    "Projektmanagement",
    "Teamführung",
    "Kreatives Storytelling",
    "TouchDesigner",
    "Barco Event Master",
    "QLab",
    "Figma",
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
            Marco
          </h1>
          <p className="text-base sm:text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto px-4">
            Ein multidisziplinärer Kreativprofi, dessen Leidenschaft es ist,
            Ideen durch verschiedene Medien zum Leben zu erwecken.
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
            <h2 className="text-xl sm:text-2xl tracking-tight">
              Meine Geschichte
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed text-sm sm:text-base">
              <p>
                Ich bin ein kreativer Gestalter an der Schnittstelle von
                Technologie, Design und emotionalem Storytelling. Schon früh
                faszinierte mich die technische Seite der Medien – die Frage,
                wie visuelle Inhalte auf Displays zum Leben erweckt werden. Doch
                noch mehr reizt mich die kreative Absicht dahinter: Wie können
                wir Technologie gezielt einsetzen, um beim Publikum eine echte
                emotionale Resonanz zu erzeugen?
              </p>
              <p>
                Ergänzt wurde dieser kreative Blick durch eine fundierte
                technische Ausbildung zum Multimediaelektroniker EFZ, die mein
                Verständnis für komplexe Audio-, Video- und Netzwerktechnik
                legte. In der Veranstaltungsbranche, insbesondere bei der Arbeit
                für das KKL Luzern Management AG, habe ich gelernt, wie man
                durch den gezielten Einsatz von Licht, Bild und Ton Inhalte
                lebendig werden lässt. Diese Erfahrung – gepaart mit meiner
                Faszination für immersive Erlebnisse und Lichterfestivals –
                weckte in mir den Wunsch, nicht nur Technik zu bedienen, sondern
                selbst kreative Inhalte und innovative digitale Konzepte zu
                entwickeln.
              </p>
              <p>
                Durch mein Studium im Bereich Digital Ideation an der HSLU habe
                ich mein technisches Fundament mit meiner Vision von Design und
                Medien verschmolzen. Heute begeistert mich besonders der
                interdisziplinäre Prozess: die gemeinsame Entwicklung von Ideen
                im Team, das Experimentieren mit Prototypen und die technische
                Umsetzung, um Erlebnisse zu schaffen, die Menschen emotional
                bewegen.
              </p>
              <p>
                Mein Arbeitsansatz ist geprägt von Neugier, einer ausgeprägten
                Detailorientierung und dem ständigen Streben, technische Grenzen
                durch kreatives Denken zu erweitern. Ob Webentwicklung, Brand
                Identity, Fotografie oder interaktive Medien – ich liebe es,
                Projekte mit Hingabe zu realisieren und so eindrucksvolle
                digitale Erlebnisse zu erschaffen.
              </p>
              <p>
                Wenn ich nicht gerade an einem neuen Projekt arbeite, bin ich
                meistens in Bewegung oder engagiere mich ehrenamtlich. Ich bin
                ein leidenschaftlicher Sportler – ob beim Mountainbiken, Joggen
                oder im Mannschaftssport – und bringe meine Begeisterung auch
                als Sportlagerleiter ein. Zudem schlägt mein Herz für das lokale
                Brauchtum, etwa bei der Guggenmusik oder beim Geislechlöpfe.
                Diese Vielseitigkeit spiegelt sich auch in meinem ehrenamtlichen
                Einsatz in verschiedenen Vereinen wieder. Dabei greife ich gerne
                selbst zum Werkzeug, um Flyer, Plakate oder Textilien zu
                designen – denn für mich hört kreatives Gestalten nicht bei der
                digitalen Arbeit auf, sondern ist ein Teil meines gesamten
                Lebensstils.
              </p>
              <p>
                Ich glaube fest an die Kraft der Zusammenarbeit und daran, dass
                aus der Verbindung von technischem Know-how und kreativer Vision
                etwas Einzigartiges entstehen kann. Lassen Sie uns gemeinsam
                innovative Ideen in die Realität umsetzen.
              </p>
            </div>
          </div>

          {/* Skills Section */}
          <div className="space-y-4 sm:space-y-6">
            <h2 className="text-xl sm:text-2xl tracking-tight">
              Skills & Erfahrungen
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
            <h2 className="text-xl sm:text-2xl tracking-tight">Mein Weg</h2>
            <div className="space-y-6 sm:space-y-8">
              <motion.div
                className="border-l-2 border-gray-200 pl-4 sm:pl-6 space-y-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.0, duration: 0.6 }}>
                <div className="text-xs sm:text-sm text-gray-500">
                  2023 - 2026
                </div>
                <h3 className="text-base sm:text-lg">
                  Bachelor of Science Informatik Digital Ideation• Hochschule
                  Luzern
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  User Experience Design • Interaktive Medien • Web Development
                  • Game Development • Kreative Technologien • Projektmanagement
                  • Interdisziplinäre Teamarbeit • Prototyping und technische
                  Umsetzung
                </p>
              </motion.div>
              <motion.div
                className="border-l-2 border-gray-200 pl-4 sm:pl-6 space-y-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}>
                <div className="text-xs sm:text-sm text-gray-500">
                  2018 - heute
                </div>
                <h3 className="text-base sm:text-lg">
                  Veranstaltungstechniker Multimediaelektronik • KKL Luzern
                  Management AG
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  Aufbau und Betrieb von Eventtechnik (Audio/Video) •
                  Einrichtung und Bedienung von Projektionssystemen •
                  Signalmanagement und Systemintegration • Technischer Support
                  während Veranstalungen • Veranstaltungstechnik (Licht, Audio,
                  Video) • Umgang mit Projektoren und Bildsystemen •
                  Belastbarkeit und Arbeiten unter Zeitdruck • Projekt- und
                  kundenorientierte Arbeitsweise
                </p>
              </motion.div>

              <motion.div
                className="border-l-2 border-gray-200 pl-4 sm:pl-6 space-y-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}>
                <div className="text-xs sm:text-sm text-gray-500">
                  2021 - 2022
                </div>
                <h3 className="text-base sm:text-lg">
                  Freelancer Öffentlichkeitsarbeit • Easy Optik by Megaoptik AG
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  Erstellung Werbevideos und Fotos • Verwaltung Soziale Medien
                </p>
              </motion.div>
              <motion.div
                className="border-l-2 border-gray-200 pl-4 sm:pl-6 space-y-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.0, duration: 0.6 }}>
                <div className="text-xs sm:text-sm text-gray-500">
                  2019 - 2022
                </div>
                <h3 className="text-base sm:text-lg">
                  dipl. Techniker HF Elektronik • TEKO Schweizerische Fachschule
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  Führung von Mitarbeiter • Projektmanagement • Elektronik und
                  Elektrotechnik • IT- und Netzwerktechnik
                </p>
              </motion.div>
              <motion.div
                className="border-l-2 border-gray-200 pl-4 sm:pl-6 space-y-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.0, duration: 0.6 }}>
                <div className="text-xs sm:text-sm text-gray-500">
                  2013 - 2017
                </div>
                <h3 className="text-base sm:text-lg">
                  Berufslehre Multimediaelektroniker EFZ • Enz Audio Video AG
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  Installation und Wartung von Multimedia- und Netzwerksystemen
                  • Kundenberatung und Support • Auf- und Abbau Eventtechnik •
                  Audio-/Video- und Netzwerktechnik • Grundlagen
                  Elektronik/Elektrotechnik • IT- und Smart-Home-Systeme •
                  Selbständige und kundenorientierte Arbeitsweise
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
