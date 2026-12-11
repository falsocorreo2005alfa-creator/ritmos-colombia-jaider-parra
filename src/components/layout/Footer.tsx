import { SITE } from '../../data/site'

export default function Footer() {
  return (
    <footer className="site-footer">
      {SITE.credits.map((credit) => (
        <span key={credit}>{credit}</span>
      ))}
    </footer>
  )
}
