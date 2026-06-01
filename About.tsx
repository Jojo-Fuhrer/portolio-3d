import { motion } from 'framer-motion'
import { about, courses, languages } from '../../data/cv'

export default function About() {
  return (
    <section id="apropos" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
            À propos <span className="text-accent-sky">de moi</span>
          </h2>
          <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-accent-sky to-accent-gold" />
        </motion.div>
        <div className="mt-12 grid gap-10 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-lg leading-relaxed text-white/75"
              >
                {p}
              </motion.p>
            ))}
            <div className="flex flex-wrap gap-2 pt-4">
              {about.highlights.map((h) => (
                <span
                  key={h}
                  className="rounded-full border border-accent-sky/25 bg-accent-sky/5 px-4 py-1.5 text-sm text-accent-ice"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="glass-panel p-6">
              <h3 className="font-display text-lg font-semibold text-accent-gold">Cours & modules</h3>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                {courses.map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <span className="text-accent-sky">▸</span> {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-panel p-6">
              <h3 className="font-display text-lg font-semibold text-accent-gold">Langues</h3>
              <ul className="mt-4 space-y-3">
                {languages.map((l) => (
                  <li key={l.name}>
                    <div className="font-medium text-white">{l.name}</div>
                    <div className="text-sm text-white/50">{l.level}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
