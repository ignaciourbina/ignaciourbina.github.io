import { Link, NavLink } from 'react-router-dom'
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import { site } from '../content'
import OrcidIcon from './OrcidIcon'

const navLinks = site.navigation.links

const socialLinks = [
  { href: site.social.github.url, icon: Github, label: site.social.github.label },
  { href: site.social.linkedin.url, icon: Linkedin, label: site.social.linkedin.label },
  { href: site.social.orcid.url, icon: OrcidIcon, label: site.social.orcid.label },
  { href: `mailto:${site.social.email.address}`, icon: Mail, label: site.social.email.label },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const handleToggle = () => {
    setIsOpen(!isOpen)
  }

  const handleClose = () => {
    setIsOpen(false)
  }

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  return (
    <nav className="bg-paper/80 backdrop-blur-md border-b border-line sticky top-0 z-50">
      <div className="site-container">
        <div className="flex items-center justify-between gap-6 h-16">
          <Link
            to="/"
            className="shrink-0 whitespace-nowrap font-bold text-lg text-ink tracking-tight hover:text-green transition-colors"
          >
            {site.navigation.brand}
          </Link>

          <div className="hidden xl:flex items-center gap-1 2xl:gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `shrink-0 whitespace-nowrap px-3 2xl:px-4 py-1.5 rounded text-sm font-medium transition-colors ${
                    isActive ? 'text-green bg-green-soft' : 'text-muted hover:text-ink'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="flex shrink-0 items-center gap-1 ml-4 pl-4 border-l border-line">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-muted hover:text-green transition-colors"
                  aria-label={link.label}
                >
                  <link.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <button
            className="xl:hidden p-2 text-ink"
            onClick={handleToggle}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="site-mobile-menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-40 xl:hidden"
              onClick={handleClose}
              aria-hidden="true"
            />
            <div id="site-mobile-menu" className="xl:hidden pb-4 relative z-50">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={handleClose}
                    className={({ isActive }) =>
                      `px-3 py-2 rounded text-sm font-medium ${
                        isActive
                          ? 'text-green bg-green-soft'
                          : 'text-muted hover:text-ink hover:bg-paper'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-line">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-muted hover:text-green transition-colors"
                    aria-label={link.label}
                  >
                    <link.icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </nav>
  )
}
