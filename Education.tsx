import { motion } from 'framer-motion'
import { education } from '../../data/cv'

export default function Education() {
  return (
    <section id="formation" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
          Formation <span className="text-accent-sky">& certifications</span>
        </h2>
        <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-accent-sky to-accent-gold" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {education.map((edu) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass-panel p-8"
            >
              <span className="font-mono text-sm text-accent-gold">{edu.period}</span>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">{edu.degree}</h3>
              <p className="mt-1 text-lg text-accent-sky">{edu.school}</p>
              <p className="mt-4 text-white/70">{edu.details}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
