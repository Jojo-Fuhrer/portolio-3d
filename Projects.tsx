import { motion } from 'framer-motion'
import { projects } from '../../data/cv'

export default function Projects() {
  return (
    <section id="projets" className="section-padding bg-navy-900/30">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
          Projets <span className="text-gradient">sélectionnés</span>
        </h2>
        <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-accent-sky to-accent-gold" />
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass-panel group flex flex-col overflow-hidden transition hover:border-accent-sky/30 hover:shadow-glow ${
                p.featured ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="relative h-2 bg-gradient-to-r from-accent-sky via-navy-600 to-accent-gold" />
              <div className="flex flex-1 flex-col p-6 md:p-8">
                {p.featured && (
                  <span className="mb-3 w-fit rounded-full bg-accent-gold/20 px-3 py-0.5 text-xs font-semibold text-accent-gold">
                    Projet phare
                  </span>
                )}
                <h3 className="font-display text-xl font-bold text-white group-hover:text-accent-ice">{p.title}</h3>
                <p className="text-sm text-accent-sky">{p.subtitle}</p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-white/65">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs text-white/45">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex gap-4">
                  {p.link !== '#' && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-accent-ice hover:underline"
                    >
                      Voir le site →
                    </a>
                  )}
                  {p.github !== '#' && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-white/50 hover:text-white"
                    >
                      Code
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
