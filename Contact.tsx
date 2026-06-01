import { useState, FormEvent } from 'react'
import { motion } from 'framer-motion'
import { contact, profile } from '../../data/cv'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="section-padding bg-navy-900/40">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
              Travaillons <span className="text-gradient">ensemble</span>
            </h2>
            <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-accent-sky to-accent-gold" />
            <p className="mt-6 text-lg text-white/70">
              Stage, freelance ou collaboration — je réponds sous 48h. Basé à {profile.location}.
            </p>
            <ul className="mt-10 space-y-4">
              <li>
                <span className="text-xs uppercase tracking-wider text-white/40">Email</span>
                <a href={`mailto:${contact.email}`} className="block text-lg text-accent-ice hover:underline">
                  {contact.email}
                </a>
              </li>
              <li>
                <span className="text-xs uppercase tracking-wider text-white/40">Téléphone</span>
                <p className="text-lg text-white/80">{contact.phone}</p>
              </li>
              <li>
                <span className="text-xs uppercase tracking-wider text-white/40">GitHub</span>
                <a href={contact.github} target="_blank" rel="noopener noreferrer" className="block text-lg text-accent-ice hover:underline">
                  github.com/{contact.githubDisplay}
                </a>
              </li>
              <li>
                <span className="text-xs uppercase tracking-wider text-white/40">LinkedIn</span>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="block text-lg text-accent-ice hover:underline">
                  Profil LinkedIn
                </a>
              </li>
            </ul>
          </div>
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="glass-panel space-y-5 p-8"
          >
            {sent ? (
              <p className="py-12 text-center font-display text-xl text-accent-ice">
                Merci ! Votre message a été enregistré (démo UI — connecter un backend pour l'envoi réel).
              </p>
            ) : (
              <>
                <div>
                  <label className="mb-1.5 block text-sm text-white/50">Nom</label>
                  <input
                    required
                    type="text"
                    className="w-full rounded-xl border border-white/10 bg-navy-950/50 px-4 py-3 text-white outline-none focus:border-accent-sky/50"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm text-white/50">Email</label>
                  <input
                    required
                    type="email"
                    className="w-full rounded-xl border border-white/10 bg-navy-950/50 px-4 py-3 text-white outline-none focus:border-accent-sky/50"
                    placeholder="vous@exemple.com"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm text-white/50">Message</label>
                  <textarea
                    required
                    rows={5}
                    className="w-full resize-none rounded-xl border border-white/10 bg-navy-950/50 px-4 py-3 text-white outline-none focus:border-accent-sky/50"
                    placeholder="Décrivez votre projet ou opportunité..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-navy-600 to-accent-sky/90 py-4 font-semibold text-white transition hover:shadow-glow"
                >
                  Envoyer le message
                </button>
              </>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
