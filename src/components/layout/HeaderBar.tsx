'use client'

import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { companyPages } from '@/content/companyPages'
import { resourcePages } from '@/content/resources'
import type { NavLink, ServiceContent } from '@/content/site'
import { SmartLink } from '@/components/ui/SmartLink'

type Props = { nav: NavLink[]; utility: NavLink[]; cta: NavLink; services: ServiceContent[] }

type MenuPath = '/company' | '/services' | '/resources'
type MenuItem = NavLink & { description: string }
type MenuCategory = { label: string; items: MenuItem[] }
type Menu = {
  links: MenuItem[]
  categories: MenuCategory[]
  eyebrow: string
  categoryLabel: string
  overviewLabel: string
  headingNote?: string
  help: string
}

const serviceCategories = [
  { label: 'All services', slugs: null },
  {
    label: 'International freight',
    slugs: ['sea-freight-imports', 'air-freight', 'exports-and-cargo-insurance'],
  },
  { label: 'Customs & biosecurity', slugs: ['customs-and-biosecurity'] },
  { label: 'Transport & delivery', slugs: ['rail-road-and-delivery'] },
]

const resourceLinks = Object.values(resourcePages)
const companyLinks = Object.values(companyPages)

function pageCategories(label: string, items: MenuItem[]): MenuCategory[] {
  return [{ label, items }, ...items.map((item) => ({ label: item.label, items: [item] }))]
}

function isMenuPath(path: string): path is MenuPath {
  return path === '/company' || path === '/services' || path === '/resources'
}

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function HeaderBar({ nav, utility, cta, services }: Props) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [expandedMenu, setExpandedMenu] = useState<MenuPath | null>(null)
  const [category, setCategory] = useState(0)
  const headerRef = useRef<HTMLElement>(null)
  const menuTrigger = useRef<HTMLButtonElement>(null)
  const mobileTrigger = useRef<HTMLButtonElement>(null)
  const serviceLinks = services.map((service) => ({
    slug: service.slug,
    label: service.title,
    href: `/services/${service.slug}`,
    description: service.summary,
  }))
  const menus: Record<MenuPath, Menu> = {
    '/company': {
      links: companyLinks,
      categories: pageCategories('All company pages', companyLinks),
      eyebrow: 'Explore Whale Logistics',
      categoryLabel: 'Company pages',
      overviewLabel: 'Company overview',
      help: 'Want to know more about Whale?',
    },
    '/services': {
      links: serviceLinks,
      categories: serviceCategories
        .map(({ label, slugs }) => ({
          label,
          items: slugs ? serviceLinks.filter((item) => slugs.includes(item.slug)) : serviceLinks,
        }))
        .filter(({ items }) => items.length > 0),
      eyebrow: 'Explore our services',
      categoryLabel: 'Service categories',
      overviewLabel: 'View all services',
      headingNote: 'From origin to your door.',
      help: 'Not sure where to start? We’ll help you find the right route.',
    },
    '/resources': {
      links: resourceLinks,
      categories: pageCategories('All resources', resourceLinks),
      eyebrow: 'Explore resources',
      categoryLabel: 'Resource categories',
      overviewLabel: 'View all resources',
      help: 'Need help with your freight?',
    },
  }
  const overviewPath = expandedMenu ?? '/services'
  const menu = menus[overviewPath]
  const selectedCategory = menu.categories[category] ?? menu.categories[0]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close navigation panels when the route changes.
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
    setExpandedMenu(null)
  }

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (expandedMenu) {
        setExpandedMenu(null)
        menuTrigger.current?.focus()
      }
      if (open) {
        setOpen(false)
        mobileTrigger.current?.focus()
      }
    }
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setExpandedMenu(null)
    }
    const desktop = window.matchMedia('(min-width: 961px)')
    const onResize = () => {
      setOpen(false)
      setExpandedMenu(null)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    desktop.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
      desktop.removeEventListener('change', onResize)
    }
  }, [open, expandedMenu])

  const solid = scrolled || open

  return (
    <header
      ref={headerRef}
      className="site-header"
      data-solid={solid}
      data-light-hero={pathname === '/'}
      data-expanded={expandedMenu !== null}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setExpandedMenu(null)
      }}
      onClickCapture={(event) => {
        if ((event.target as HTMLElement).closest('a')) {
          setOpen(false)
          setExpandedMenu(null)
        }
      }}
    >
      <div className="container site-header__bar">
        <Link href="/" className="brand" aria-label="Whale Logistics home">
          <Image
            src="/brand/logo-navy.png"
            alt=""
            width={150}
            height={49}
            priority
            className="brand__img brand__img--light"
          />
        </Link>

        <nav className="primary-nav" aria-label="Main">
          <ul>
            {nav.map((l) => {
              const menuPath = l.href
              const active =
                isActivePath(pathname, menuPath) ||
                (isMenuPath(menuPath) &&
                  menus[menuPath].links.some((item) => isActivePath(pathname, item.href)))
              return (
                <li key={l.href}>
                  {isMenuPath(menuPath) ? (
                    <button
                      type="button"
                      className={`nav-trigger${active ? ' is-active' : ''}`}
                      aria-expanded={expandedMenu === menuPath}
                      aria-controls="desktop-mega-menu"
                      onClick={(event) => {
                        menuTrigger.current = event.currentTarget
                        setExpandedMenu(expandedMenu === menuPath ? null : menuPath)
                        setCategory(0)
                      }}
                    >
                      {l.label}
                      <ChevronDown size={16} aria-hidden="true" />
                    </button>
                  ) : (
                    <SmartLink link={l} className={`nav-link${active ? ' is-active' : ''}`} />
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="site-header__tools">
          <SmartLink link={cta} className="btn btn--primary site-header__quote">
            Get a Quote <ArrowRight size={22} aria-hidden="true" />
          </SmartLink>
          <button
            ref={mobileTrigger}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <i />
            <i />
          </button>
        </div>
      </div>

      <div id="desktop-mega-menu" className="mega-menu" hidden={!expandedMenu}>
        <div className="container mega-menu__layout">
          <div className="mega-menu__sidebar">
            <p className="mega-menu__eyebrow">{menu.eyebrow}</p>
            <div className="mega-menu__categories" role="group" aria-label={menu.categoryLabel}>
              {menu.categories.map((item, index) => (
                <button
                  key={item.label}
                  type="button"
                  aria-pressed={selectedCategory === item}
                  aria-controls="desktop-mega-menu-content"
                  onClick={() => setCategory(index)}
                >
                  {item.label}
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
              ))}
            </div>
            <Link className="mega-menu__overview" href={overviewPath}>
              {menu.overviewLabel}{' '}
              <ArrowUpRight size={16} className="preview-icon" aria-hidden="true" />
            </Link>
          </div>
          <div className="mega-menu__content" id="desktop-mega-menu-content">
            <div className="mega-menu__heading">
              <h2>{selectedCategory?.label}</h2>
              {menu.headingNote && <span>{menu.headingNote}</span>}
            </div>
            <ul className="mega-menu__grid">
              {selectedCategory?.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="mega-menu__service">
                    <h3>
                      {item.label}
                      <ArrowUpRight size={16} className="preview-icon" aria-hidden="true" />
                    </h3>
                    <p>{item.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mega-menu__help">
              <span>{menu.help}</span>
              <Link href="/contact">
                Talk to our team <ArrowRight size={20} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav className="container" aria-label="Mobile">
          <ul>
            {nav.map((l) => (
              <li key={l.href}>
                <SmartLink link={l} />
                {isMenuPath(l.href) && (
                  <ul className="mobile-menu__services">
                    {menus[l.href].links.map((item) => (
                      <li key={item.href}>
                        <SmartLink link={item} />
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            {utility.map((l) => (
              <li key={l.href} className="mobile-menu__minor">
                <SmartLink link={l} />
              </li>
            ))}
          </ul>
          <div className="mobile-menu__actions">
            <SmartLink link={cta} className="btn btn--primary" />
          </div>
        </nav>
      </div>
    </header>
  )
}
