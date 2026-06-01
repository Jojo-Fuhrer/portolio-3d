import { profile } from '../data/cv'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-white/10 py-8 text-center text-sm text-white/40">
      <p>
        © {year} {profile.fullName} — Portfolio premium 3D
      </p>
      <p className="mt-1">Conçu avec React, Three.js & passion.</p>
    </footer>
  )
}
