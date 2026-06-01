import { motion } from 'framer-motion'
import { skills } from '../../data/cv'
import SkillsOrb from '../three/SkillsOrb'

export default function Skills() {
  return (
    <section id="competences" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
              Compétences <span className="text-accent-sky">3D</span>
            </h2>
            <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-accent-sky to-accent-gold" />
            <p className="mt-6 max-w-md text-white/65">
              Visualisation immersive de mon stack technique — du développement web à la cybersécurité.
            </p>
            <SkillsOrb />
          </div>
          <div className="space-y-5">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="font-medium text-white">{skill.name}</span>
                  <span className="text-white/40">{skill.category}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-navy-800">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.05 }}
                    className="h-full rounded-full bg-gradient-to-r from-navy-600 via-accent-sky to-accent-gold"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
