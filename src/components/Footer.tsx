import { Github } from 'lucide-react'
import { site } from '../content'
import OrcidIcon from './OrcidIcon'

export default function Footer() {
  return (
    <footer className="border-t border-line mt-20 py-8 text-muted-light text-sm">
      <div className="site-container flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>{site.footer.copyright}</p>
        <div className="flex items-center gap-6">
          <a
            href={site.social.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-green transition-colors"
          >
            <Github size={16} />
            <span>{site.social.github.label}</span>
          </a>
          <a
            href={site.social.orcid.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-green transition-colors"
          >
            <OrcidIcon size={16} />
            <span>{site.social.orcid.label}</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
