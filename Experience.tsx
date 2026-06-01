import { motion } from 'framer-motion'
import { experience } from '../../data/cv'

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-navy-900/30">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
          Parcours & <span className="text-gradient">expérience</span>
        </h2>
        <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-accent-sky to-accent-gold" />
        <div className="relative mt-16 space-y-0">
          <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-accent-sky/50 via-accent-gold/30 to-transparent md:left-8 md:block" />
          {experience.map((exp, i) => (
            <motion.article
              key={exp.role + exp.period}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: i * 0.08 }}
              className="relative grid gap-6 pb-12 md:grid-cols-[120px_1fr] md:pl-20"
            >
              <div className="hidden md:block">
                <span className="font-mono text-sm text-accent-sky">{exp.period}</span>
              </div>
              <div className="glass-panel p-6 md:p-8">
                <span className="font-mono text-xs text-accent-sky md:hidden">{exp.period}</span>
                <h3 className="mt-1 font-display text-xl font-bold text-white">{exp.role}</h3>
                <p className="text-accent-gold">{exp.company}</p>
                <p className="mt-4 text-white/70">{exp.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.tags.map((t) => (
                    <span key={t} className="rounded-md bg-navy-800/80 px-3 py-1 text-xs text-accent-ice">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="absolute left-2 top-8 hidden h-4 w-4 rounded-full border-2 border-accent-sky bg-navy-950 md:left-6 md:block" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
