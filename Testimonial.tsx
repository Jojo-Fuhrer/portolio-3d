import { motion } from 'framer-motion'
import { testimonial } from '../../data/cv'

export default function Testimonial() {
  return (
    <section className="section-padding py-16">
      <motion.blockquote
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-panel relative mx-auto max-w-4xl overflow-hidden p-10 md:p-14"
      >
        <div className="absolute -right-8 -top-8 font-display text-[120px] leading-none text-accent-sky/10">"</div>
        <p className="relative font-display text-xl italic leading-relaxed text-white/90 md:text-2xl">
          {testimonial.quote}
        </p>
        <footer className="relative mt-8 flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-gradient-to-br from-accent-sky to-navy-600" />
          <div>
            <cite className="not-italic font-semibold text-white">{testimonial.author}</cite>
            <p className="text-sm text-white/50">{testimonial.role}</p>
            {testimonial.placeholder && (
              <p className="mt-1 text-xs text-accent-gold/80">Témoignage placeholder — à remplacer par une recommandation réelle</p>
            )}
          </div>
        </footer>
      </motion.blockquote>
    </section>
  )
}
