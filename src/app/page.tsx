"use client"

import { AnimatedText } from "@/components/comps/AnimatedText"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Lightbulb, Eye, Users, BookOpen, Globe, Target } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

const techIcons = [
    {
        name: "JavaScript",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
                <rect width="24" height="24" rx="4" fill="#F7DF1E" />
                <path
                    d="M7.5 18.5c0 1.5 1 2 2.5 2s2.5-.5 2.5-2v-7h-2v7c0 .5-.2.7-.5.7s-.5-.2-.5-.7v-7h-2v7zm7-7h2v6.5c0 1.5 1 2 2.5 2s2.5-.5 2.5-2c0-.5-.2-.7-.5-.7s-.5.2-.5.7c0 .5-.2.7-.5.7s-.5-.2-.5-.7v-6.5h-2v-2h-3v2z"
                    fill="#000"
                />
            </svg>
        ),
        color: "from-yellow-400 to-yellow-600",
    },
    {
        name: "React",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
                <circle cx="12" cy="12" r="2" fill="#61DAFB" />
                <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" strokeWidth="1.5" fill="none" />
                <ellipse
                    cx="12"
                    cy="12"
                    rx="9"
                    ry="3.5"
                    stroke="#61DAFB"
                    strokeWidth="1.5"
                    fill="none"
                    transform="rotate(60 12 12)"
                />
                <ellipse
                    cx="12"
                    cy="12"
                    rx="9"
                    ry="3.5"
                    stroke="#61DAFB"
                    strokeWidth="1.5"
                    fill="none"
                    transform="rotate(120 12 12)"
                />
            </svg>
        ),
        color: "from-cyan-400 to-blue-500",
    },
    {
        name: "Next.js",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                <path d="M11.5 0c-.157 0-.314.003-.471.008C5.1.274.273 5.1.007 11.03A11.5 11.5 0 0 0 0 11.5C0 17.851 5.149 23 11.5 23c.157 0 .314-.003.471-.008 5.93-.266 10.756-5.092 11.022-11.022.005-.157.007-.314.007-.47C23 5.149 17.851 0 11.5 0zm.5 2.05c5.053 0 9.45 4.397 9.45 9.45 0 .068-.001.135-.003.203a9.503 9.503 0 0 1-2.051 5.533L8.5 4.342V19.95c-4.654-.5-8.45-4.647-8.45-9.45C.05 6.447 4.447 2.05 10.5 2.05h1.5zm3.5 2.292v13.316l5.896-7.395a9.503 9.503 0 0 1-5.896-5.921z" />
            </svg>
        ),
        color: "from-gray-800 to-black dark:from-white dark:to-gray-300",
    },
    {
        name: "HTML & CSS",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
                <path d="M3 3l1.5 16.5L12 22l7.5-2.5L21 3H3z" fill="#E34F26" />
                <path d="M12 4.5v15l6-2 1.2-13H12z" fill="#EF652A" />
                <path d="M12 9H8l.2 2H12v2H9l.2 2H12v2H8.5l-.5-5.5L7.5 9H12V9z" fill="#FFF" opacity="0.9" />
                <path d="M12 9h4l-.2 2H12v2h3l-.3 3-2.7.9v-2.1l1.5-.5.1-1.3H12V9z" fill="#FFF" />
            </svg>
        ),
        color: "from-orange-500 to-red-600",
    },
]

const projectImages = [
    "/modern-analytics-dashboard.png",
    "/modern-chat-messaging-interface-dark-theme.jpg",
    "/modern-ecommerce-website-product-page.jpg",
    "/creative-portfolio-website-with-3d-elements.jpg",
]

const strengthIcons = [Lightbulb, Eye, Users, BookOpen, Globe, Target]
const strengthColors = [
    "from-yellow-500 to-orange-500",
    "from-blue-500 to-cyan-500",
    "from-purple-500 to-pink-500",
    "from-green-500 to-emerald-500",
    "from-indigo-500 to-blue-500",
    "from-red-500 to-orange-500",
]

export default function HomePage() {
    const { t } = useLanguage()
    const [currentIndex, setCurrentIndex] = useState(0)

    const nextProject = () => {
        setCurrentIndex((prev) => (prev + 1) % t.projects.items.length)
    }

    const prevProject = () => {
        setCurrentIndex((prev) => (prev - 1 + t.projects.items.length) % t.projects.items.length)
    }

    const getProjectIndex = (offset: number) => {
        return (currentIndex + offset + t.projects.items.length) % t.projects.items.length
    }
    return (
        <>
            <section className="min-h-[calc(100vh-4rem)] flex items-center py-20 px-4">
                <div className="max-w-7xl mx-auto w-full">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left side - Text content */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="space-y-6"
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 }}
                                className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium"
                            >
                                {t.hero.badge}
                            </motion.div>

                            <AnimatedText text={t.hero.greeting} className="text-balance" />

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="text-lg text-muted-foreground leading-relaxed text-pretty"
                            >
                                {t.hero.description1}
                            </motion.p>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                                className="text-muted-foreground leading-relaxed text-pretty"
                            >
                                {t.hero.description2}
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7 }}
                                className="flex flex-wrap gap-4 pt-4"
                            >
                                <Button asChild size="lg" className="group">
                                    <Link href="/projects">
                                        {t.hero.viewProjects}
                                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </Button>
                                <Button asChild variant="outline" size="lg">
                                    <Link href="/contact">{t.hero.contact}</Link>
                                </Button>
                            </motion.div>
                        </motion.div>

                        {/* Right side - Animated tech icons */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="relative h-[500px] hidden lg:block"
                        >
                            <div className="absolute inset-0 flex items-center justify-center">
                                {techIcons.map((tech, index) => {
                                    const angle = (index * 360) / techIcons.length
                                    const radius = 150
                                    const x = Math.cos((angle * Math.PI) / 180) * radius
                                    const y = Math.sin((angle * Math.PI) / 180) * radius

                                    return (
                                        <motion.div
                                            key={tech.name}
                                            initial={{ opacity: 0, scale: 0 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{
                                                delay: 0.8 + index * 0.1,
                                                duration: 0.5,
                                                type: "spring",
                                                stiffness: 200,
                                            }}
                                            className="absolute"
                                            style={{
                                                left: `calc(50% + ${x}px)`,
                                                top: `calc(50% + ${y}px)`,
                                            }}
                                        >
                                            <motion.div
                                                animate={{
                                                    y: [0, -10, 0],
                                                    rotate: [0, 5, -5, 0],
                                                }}
                                                transition={{
                                                    duration: 3,
                                                    repeat: Number.POSITIVE_INFINITY,
                                                    delay: index * 0.2,
                                                    ease: "easeInOut",
                                                }}
                                                className="group cursor-pointer"
                                            >
                                                <div
                                                    className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${tech.color} p-4 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110`}
                                                >
                                                    {tech.icon}
                                                </div>
                                                <motion.p
                                                    initial={{ opacity: 0 }}
                                                    whileHover={{ opacity: 1 }}
                                                    className="text-center text-sm font-medium mt-2 text-foreground"
                                                >
                                                    {tech.name}
                                                </motion.p>
                                            </motion.div>
                                        </motion.div>
                                    )
                                })}

                                {/* Center glow effect */}
                                <motion.div
                                    animate={{
                                        scale: [1, 1.2, 1],
                                        opacity: [0.3, 0.5, 0.3],
                                    }}
                                    transition={{
                                        duration: 4,
                                        repeat: Number.POSITIVE_INFINITY,
                                        ease: "easeInOut",
                                    }}
                                    className="absolute w-32 h-32 bg-primary/20 rounded-full blur-3xl"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <AnimatedText text={t.strengths.title} className="text-center" />
                        <p className="text-muted-foreground text-lg max-w-3xl mx-auto mt-4 leading-relaxed">{t.strengths.subtitle}</p>
                    </motion.div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {t.strengths.items.map((strength, index) => {
                            const Icon = strengthIcons[index]
                            const color = strengthColors[index]
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.5 }}
                                    whileHover={{ y: -8, transition: { duration: 0.2 } }}
                                    className="group relative"
                                >
                                    <div className="relative h-full border border-border bg-card rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 overflow-hidden">
                                        {/* Animated gradient background */}
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            whileHover={{ opacity: 0.1 }}
                                            transition={{ duration: 0.3 }}
                                            className={`absolute inset-0 bg-gradient-to-br ${color}`}
                                        />

                                        {/* Content */}
                                        <div className="relative z-10">
                                            <div className="flex items-start justify-between mb-4">
                                                <span className="text-sm font-mono text-muted-foreground">
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>
                                                <motion.div
                                                    whileHover={{ rotate: 360, scale: 1.1 }}
                                                    transition={{ duration: 0.6 }}
                                                    className={`p-2 rounded-lg bg-gradient-to-br ${color}`}
                                                >
                                                    <Icon className="w-5 h-5 text-white" />
                                                </motion.div>
                                            </div>

                                            <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                                                {strength.title}
                                            </h3>

                                            <p className="text-muted-foreground leading-relaxed text-sm">{strength.description}</p>
                                        </div>

                                        {/* Hover effect line */}
                                        <motion.div
                                            initial={{ scaleX: 0 }}
                                            whileHover={{ scaleX: 1 }}
                                            transition={{ duration: 0.3 }}
                                            className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${color} origin-left`}
                                        />
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            </section>
            <section className="py-20 px-4 bg-muted/30">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">{t.projects.title}</h2>
                        <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">{t.projects.subtitle}</p>
                    </motion.div>

                    {/* 3D Carousel */}
                    <div className="relative h-[600px] flex items-center justify-center perspective-1000">
                        <div className="relative w-full max-w-5xl h-[500px]">
                            <AnimatePresence mode="popLayout">
                                {[-1, 0, 1].map((offset) => {
                                    const index = getProjectIndex(offset)
                                    const project = t.projects.items[index]
                                    const isCenter = offset === 0

                                    return (
                                        <motion.div
                                            key={`${currentIndex}-${offset}`}
                                            initial={{
                                                x: offset * 400,
                                                z: isCenter ? 0 : -200,
                                                opacity: 0,
                                                scale: isCenter ? 1 : 0.7,
                                                rotateY: offset * 25,
                                            }}
                                            animate={{
                                                x: offset * 400,
                                                z: isCenter ? 0 : -200,
                                                opacity: isCenter ? 1 : 0.4,
                                                scale: isCenter ? 1 : 0.7,
                                                rotateY: offset * 25,
                                            }}
                                            exit={{
                                                x: offset * 400,
                                                opacity: 0,
                                                scale: 0.5,
                                            }}
                                            transition={{
                                                duration: 0.5,
                                                ease: "easeInOut",
                                            }}
                                            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px]"
                                            style={{
                                                transformStyle: "preserve-3d",
                                                pointerEvents: isCenter ? "auto" : "none",
                                            }}
                                        >
                                            <Link href="/projects" className="block group">
                                                <motion.div
                                                    whileHover={isCenter ? { scale: 1.05, z: 50 } : {}}
                                                    className="relative rounded-2xl overflow-hidden shadow-2xl bg-card border border-border"
                                                >
                                                    <div className="aspect-[3/2] relative overflow-hidden">
                                                        <img
                                                            src={projectImages[index] || "/placeholder.svg"}
                                                            alt={project.title}
                                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                        />
                                                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60" />
                                                    </div>

                                                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                                        <h3 className="text-2xl font-bold mb-2 text-balance">{project.title}</h3>
                                                        <p className="text-sm text-gray-200 mb-4 leading-relaxed">{project.description}</p>
                                                        <div className="flex flex-wrap gap-2">
                                                            {project.tags.map((tag) => (
                                                                <span
                                                                    key={tag}
                                                                    className="px-3 py-1 bg-primary/20 backdrop-blur-sm rounded-full text-xs font-medium"
                                                                >
                                                                    {tag}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            </Link>
                                        </motion.div>
                                    )
                                })}
                            </AnimatePresence>
                        </div>

                        {/* Navigation buttons */}
                        <Button
                            onClick={prevProject}
                            variant="outline"
                            size="icon"
                            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full shadow-lg hover:scale-110 transition-transform bg-transparent"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </Button>

                        <Button
                            onClick={nextProject}
                            variant="outline"
                            size="icon"
                            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full shadow-lg hover:scale-110 transition-transform bg-transparent"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </Button>
                    </div>

                    {/* Indicators */}
                    <div className="flex justify-center gap-2 mt-8">
                        {t.projects.items.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex ? "bg-primary w-8" : "bg-muted-foreground/30"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
