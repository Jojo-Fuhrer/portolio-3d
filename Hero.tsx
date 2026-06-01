import { motion } from 'framer-motion'
import { profile, stats, contact } from '../../data/cv'
import HeroPhotoCard from '../three/HeroPhotoCard'

export default function Hero() {
  return (
    <section id="accueil" className="relative min-h-screen section-padding pt-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.3em] text-accent-sky">
            {profile.title}
          </p>
          <h1 className="font-display text-4xl font-bold leading-[1.1] text-white md:text-5xl lg:text-6xl">
            {profile.fullName.split(' ').slice(0, -1).join(' ')}
            <br />
            <span className="text-gradient">{profile.lastName}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/70">{profile.tagline}</p>
          <p className="mt-2 text-sm text-accent-sky/80">{profile.location} · {profile.availability}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projets"
              className="rounded-full bg-gradient-to-r from-navy-600 to-accent-sky/80 px-8 py-3.5 font-semibold text-white shadow-glow transition hover:scale-[1.02]"
            >
              Voir mes projets
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel px-8 py-3.5 font-medium text-white/90 transition hover:border-accent-sky/40"
            >
              GitHub — {contact.githubDisplay}
            </a>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="glass-panel p-4 text-center"
              >
                <div className="font-display text-2xl font-bold text-accent-ice">{s.value}</div>
                <div className="mt-1 text-xs text-white/50">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="glass-panel relative overflow-hidden p-2 shadow-glow lg:hidden">
            <img
              src={profile.photo}
              alt={profile.fullName}
              className="aspect-[3/4] w-full max-w-sm rounded-xl object-cover object-top"
            />
          </div>
          <div className="hidden lg:block">
            <HeroPhotoCard imageUrl={profile.photo} />
          </div>
          <div className="pointer-events-none absolute -inset-6 hidden rounded-[2rem] border border-accent-sky/20 lg:block" />
        </motion.div>
      </div>
    </section>
  )
}
