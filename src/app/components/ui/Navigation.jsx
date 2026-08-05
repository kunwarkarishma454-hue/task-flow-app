"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { GiHamburgerMenu } from "react-icons/gi"
import { IoClose } from "react-icons/io5"
import { useState, useEffect } from "react"
import { FaUserCircle } from "react-icons/fa";
import { FaUserPlus } from "react-icons/fa";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
]

const authLinks = [
  { href: "/login", label: "Login", icon: <FaUserCircle /> },
  { href: "/signup", label: "Sign Up", icon: <FaUserPlus /> },
]

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const linkClasses = (href) =>
    `relative transition-colors duration-200 hover:text-blue-300 ${
      pathname === href ? "text-blue-300" : "text-white"
    } after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-blue-300 after:transition-all after:duration-300 ${
      pathname === href ? "after:w-full" : "after:w-0 hover:after:w-full"
    }`

  return (
    <div
      className={`sticky top-0 z-50 bg-yellow-700 px-4 py-5 text-white text-lg font-semibold transition-shadow duration-300 ${
        scrolled ? "shadow-lg" : "shadow-md"
      }`}
    >
      <div className="max-w-6xl mx-auto w-full flex justify-between items-center">
        <h1 className="text-xl font-bold">TaskFlow</h1>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-16">
          <ul className="flex gap-12">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                
                <Link href={href} className={linkClasses(href)}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex gap-12">
            {authLinks.map(({ href, label, icon }) => (
              <li key={href}>
                <Link href={href} className={linkClasses(href)}>
                  {icon && (
                    <span className="inline-block mr-2 align-middle text-xl">{icon}</span>
                  )}
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-2xl transition-transform duration-200 active:scale-90"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <IoClose /> : <GiHamburgerMenu />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-64 opacity-100 mt-4" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-4 px-2">
          {[...navLinks, ...authLinks].map(({ href, label, icon }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setIsOpen(false)}
                className={`block py-1 transition-colors duration-200 hover:text-blue-300 ${
                  pathname === href ? "text-blue-300" : "text-white"
                }`}
              >
                {icon && (
                  <span className="inline-block mr-2 align-middle text-xl">{icon}</span>
                )}
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}