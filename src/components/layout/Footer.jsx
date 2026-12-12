import { ArrowUp, Mail } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { navigation } from '../../data/navigation'
import { profile } from '../../data/profile'
import { Logo } from '../ui/Logo'

const currentYear = new Date().getFullYear()

export function Footer() {

  return (
    <footer className="border-t border-line/80 bg-surface/40">
      <div className="section-shell py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr] md:gap-8">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-6 text-muted">
              BCA student and aspiring full-stack developer building practical web applications with Python,
              Django, and React. Based in Kathmandu, Nepal.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile"
                className="grid size-9 place-items-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <FaGithub size={16} aria-hidden="true" />
              </a>
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn profile"
                  className="grid size-9 place-items-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-accent/40 hover:text-accent"
                >
                  <FaLinkedinIn size={16} aria-hidden="true" />
                </a>
              )}
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send an email"
                className="grid size-9 place-items-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <Mail size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.22em] text-muted">
              Navigate
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-1">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.22em] text-muted">
              Get in touch
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all text-muted transition-colors hover:text-ink"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={`tel:${profile.phoneHref}`} className="text-muted transition-colors hover:text-ink">
                  {profile.phone}
                </a>
              </li>
              <li className="text-muted">{profile.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-xs leading-5 text-muted">
            © {currentYear} Srishti Sharma. All rights reserved.
          </p>
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted/80">
            Designed &amp; built with care
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-accent"
          >
            Back to top
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}


