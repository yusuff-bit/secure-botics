import Link from 'next/link'
import { Mail, MapPin } from 'lucide-react'
import { Logo } from '@/components/logo'
import { NewsletterForm } from '@/components/newsletter-form'
import {
  LinkedInIcon,
  XIcon,
  YouTubeIcon,
  InstagramIcon,
} from '@/components/social-icons'

const columns = [
  {
    title: 'Services',
    links: [
      { label: 'Autonomous Patrol Robots', href: '/services' },
      { label: 'Smart Surveillance', href: '/services' },
      { label: 'Emergency Response', href: '/services' },
      { label: 'Fleet Management', href: '/services' },
      { label: 'Maintenance & Support', href: '/services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Mission', href: '/about' },
      { label: 'Careers', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Request a Demo', href: '/contact' },
    ],
  },
  {
    title: 'Quick Links',
    links: [
      { label: 'Industries', href: '/#industries' },
      { label: 'Technology', href: '/#technology' },
      { label: 'Testimonials', href: '/#testimonials' },
      { label: 'FAQ', href: '/#faq' },
    ],
  },
]

const socials = [
  { label: 'LinkedIn', href: '#', icon: LinkedInIcon },
  { label: 'X (Twitter)', href: '#', icon: XIcon },
  { label: 'YouTube', href: '#', icon: YouTubeIcon },
  { label: 'Instagram', href: '#', icon: InstagramIcon },
]

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Intelligent security. Safer tomorrow. Building autonomous
              robots that protect people, businesses, and critical
              infrastructure across Africa and beyond.
            </p>
            <div className="mt-6 space-y-2 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <Mail className="size-4 text-primary" />
                <a
                  href="mailto:info@securebotics.com"
                  className="hover:text-foreground"
                >
                  info@securebotics.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="size-4 text-primary" />
                Lagos, Nigeria
              </p>
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold tracking-wide text-foreground">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-8 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Stay ahead of the threat curve
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Get product updates, security insights, and robotics research
              in your inbox.
            </p>
          </div>
          <NewsletterForm />
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Secure Botics. All rights
            reserved.
          </p>

          <div className="flex items-center gap-3">
            {socials.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Icon className="size-4" />
                </a>
              )
            })}
          </div>

          <div className="flex items-center gap-5 text-xs text-muted-foreground">
            <Link href="#" className="hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-foreground">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
