"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Moon, Sun, Monitor, Languages, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useState, useEffect } from "react"
import { useLanguage } from "@/contexts/language-context"
import type { Language } from "@/lib/translations"

const links = [
  { name: { en: "Home", ru: "Главная", zh: "主页", tj: "Асосӣ" }, href: "/" },
  { name: { en: "About", ru: "Обо мне", zh: "关于", tj: "Дар бораи ман" }, href: "/about" },
  { name: { en: "Projects", ru: "Проекты", zh: "项目", tj: "Лоиҳаҳо" }, href: "/projects" },
  { name: { en: "Experience", ru: "Опыт", zh: "经验", tj: "Таҷриба" }, href: "/experience" },
  { name: { en: "Contact", ru: "Контакты", zh: "联系", tj: "Тамос" }, href: "/contact" },
]

const languages = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "ru", name: "Русский", flag: "🇷🇺" },
  { code: "zh", name: "中文", flag: "🇨🇳" },
  { code: "tj", name: "Тоҷикӣ", flag: "🇹🇯" },
]

type Theme = "light" | "dark" | "system"

export function Navbar() {
  const pathname = usePathname()
  const [theme, setTheme] = useState<Theme>("system")
  const { language, setLanguage, t } = useLanguage()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem("theme") as Theme
    if (savedTheme) setTheme(savedTheme)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const root = document.documentElement
    localStorage.setItem("theme", theme)

    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
      root.classList.remove("light", "dark")
      root.classList.add(systemTheme)
    } else {
      root.classList.remove("light", "dark")
      root.classList.add(theme)
    }
  }, [theme, mounted])

  const currentLanguage = languages.find((lang) => lang.code === language) || languages[0]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="border-b border-border/40 backdrop-blur-xl bg-background/80 sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="relative w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-500 flex items-center justify-center shadow-lg shadow-blue-500/20"
            >
              <span className="text-white font-bold text-lg">AQ</span>
            </motion.div>
            <div className="hidden sm:block">
              <div className="text-sm font-semibold text-foreground group-hover:text-blue-500 transition-colors">
                Anushervon Qurbonov
              </div>
              <div className="text-xs text-muted-foreground">{t.nav.portfolio}</div>
            </div>
          </Link>

          {/* Navigation Links */}
          <ul className="hidden md:flex items-center gap-1">
            {links.map((link) => {
              const isActive = pathname === link.href
              return (
                <motion.li key={link.href} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    href={link.href}
                    className="relative px-4 py-2 text-sm font-medium transition-colors rounded-lg"
                  >
                    <span
                      className={`relative z-10 ${isActive ? "text-blue-500" : "text-foreground hover:text-blue-500"}`}
                    >
                      {link.name[language]}
                    </span>
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          layoutId="navbar-indicator"
                          className="absolute inset-0 bg-blue-500/10 rounded-lg"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        />
                      )}
                    </AnimatePresence>
                  </Link>
                </motion.li>
              )
            })}
          </ul>

          {/* Right Side Controls */}
          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2 text-sm">
                  <Languages className="h-4 w-4" />
                  <span className="hidden sm:inline">{currentLanguage.flag}</span>
                  <ChevronDown className="h-3 w-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onClick={() => setLanguage(lang.code as Language)}
                    className={`gap-2 ${language === lang.code ? "bg-accent" : ""}`}
                  >
                    <span>{lang.flag}</span>
                    <span className="text-sm">{lang.name}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Theme Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  {theme === "light" && <Sun className="h-4 w-4" />}
                  {theme === "dark" && <Moon className="h-4 w-4" />}
                  {theme === "system" && <Monitor className="h-4 w-4" />}
                  <ChevronDown className="h-3 w-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-36">
                <DropdownMenuItem
                  onClick={() => setTheme("light")}
                  className={`gap-2 ${theme === "light" ? "bg-accent" : ""}`}
                >
                  <Sun className="h-4 w-4" />
                  <span className="text-sm">{t.nav.theme.light}</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setTheme("dark")}
                  className={`gap-2 ${theme === "dark" ? "bg-accent" : ""}`}
                >
                  <Moon className="h-4 w-4" />
                  <span className="text-sm">{t.nav.theme.dark}</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setTheme("system")}
                  className={`gap-2 ${theme === "system" ? "bg-accent" : ""}`}
                >
                  <Monitor className="h-4 w-4" />
                  <span className="text-sm">{t.nav.theme.system}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}
