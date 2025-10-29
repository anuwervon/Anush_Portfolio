"use client"

import { useLanguage } from "@/contexts/language-context"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Briefcase, GraduationCap, Users, Rocket, Code2, Palette, Database, Zap } from "lucide-react"
import Link from "next/link"
const iconMap = {
    0: Briefcase,
    1: GraduationCap,
    2: Users,
    3: Rocket,
}

const skills = [
    { name: "HTML & CSS", icon: Code2, color: "from-orange-500 to-red-500" },
    { name: "Sass", icon: Palette, color: "from-pink-500 to-rose-500" },
    { name: "Tailwind CSS", icon: Palette, color: "from-cyan-400 to-teal-400" },
    { name: "JavaScript", icon: Code2, color: "from-yellow-500 to-orange-500" },
    { name: "React.js", icon: Code2, color: "from-cyan-500 to-blue-500" },
    { name: "Next.js", icon: Code2, color: "from-blue-500 to-cyan-500" },
    { name: "Shadcn/UI", icon: Palette, color: "from-zinc-500 to-slate-500" },
    { name: "Ant Design", icon: Palette, color: "from-blue-600 to-indigo-600" },
    { name: "Material-UI", icon: Palette, color: "from-blue-400 to-cyan-400" },
    { name: "Bootstrap", icon: Palette, color: "from-purple-500 to-indigo-500" },
    { name: "React Hook Form", icon: Code2, color: "from-pink-500 to-purple-500" },
    { name: "Formik", icon: Code2, color: "from-blue-500 to-purple-500" },
    { name: "Zod", icon: Database, color: "from-indigo-500 to-purple-500" },
    { name: "Redux Toolkit", icon: Database, color: "from-purple-600 to-pink-600" },
    { name: "Jotai", icon: Database, color: "from-violet-500 to-purple-500" },
    { name: "Axios", icon: Zap, color: "from-blue-500 to-cyan-500" },
    { name: "Git", icon: Code2, color: "from-orange-500 to-red-500" },
    { name: "npm", icon: Code2, color: "from-red-600 to-rose-600" },
    { name: "Vite", icon: Zap, color: "from-purple-500 to-pink-500" },
    { name: "Webpack", icon: Zap, color: "from-blue-600 to-cyan-600" },
]

function TimelineItem({ item, index }: { item: any; index: number }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })
    const Icon = iconMap[index as keyof typeof iconMap]

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative"
        >
            {/* Timeline connector */}
            <div className="absolute left-1/2 top-0 h-full w-px bg-gradient-to-b from-blue-500/50 via-cyan-500/50 to-transparent -translate-x-1/2 hidden md:block" />

            {/* Content */}
            <div className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                {/* Left/Right content */}
                <div className="flex-1 w-full">
                    <motion.div whileHover={{ scale: 1.02 }} className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                        <div className="relative bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6 hover:border-blue-500/50 transition-all duration-300">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                                        {item.title === "Softclub Academy" || item.title === "SoftClub Academy" ? (
                                            <a
                                                href="https://www.softclub.tj/ru"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-indigo-400 underline underline-offset-4 decoration-indigo-400 hover:decoration-indigo-300 transition-colors duration-300"
                                            >
                                                {item.title}
                                                <motion.span
                                                    animate={{ x: [0, 3, 0] }}
                                                    transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                                                    className="text-lg"
                                                >
                                                    →
                                                </motion.span>
                                            </a>
                                        ) : (
                                            item.title
                                        )}
                                    </h3>
                                    <p className="text-sm text-zinc-400">{item.period}</p>
                                </div>
                            </div>
                            <p className="text-zinc-300 leading-relaxed mb-4">{item.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {item.skills.map((skill: string, i: number) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1 text-xs bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Center icon */}
                <div className="relative z-10 flex-shrink-0">
                    <motion.div whileHover={{ scale: 1.1, rotate: 360 }} transition={{ duration: 0.6 }} className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur-lg opacity-50" />
                        <div className="relative w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                            <Icon className="w-8 h-8 text-white" />
                        </div>
                    </motion.div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden md:block" />
            </div>
        </motion.div>
    )
}

function SkillCard({ skill, index }: { skill: any; index: number }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-50px" })
    const Icon = skill.icon

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="relative group"
        >
            <div
                className={`absolute inset-0 bg-gradient-to-r ${skill.color} rounded-xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300`}
            />
            <div className="relative bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-xl p-4 hover:border-blue-500/50 transition-all duration-300">
                <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 bg-gradient-to-br ${skill.color} rounded-lg flex items-center justify-center`}>
                        <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-semibold text-zinc-200">{skill.name}</span>
                </div>
            </div>
        </motion.div>
    )
}

export default function ExperiencePage() {
    const { t } = useLanguage()
    const ctaRef = useRef(null)
    const isCtaInView = useInView(ctaRef, { once: true, margin: "-100px" })

    return (
        <div className="min-h-screen py-20 px-4">
            <div className="max-w-6xl mx-auto space-y-20">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center space-y-4"
                >
                    <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                        {t.experience.title}
                    </h1>
                    <p className="text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">{t.experience.subtitle}</p>
                </motion.div>

                {/* Timeline */}
                <div className="space-y-16 md:space-y-24">
                    {t.experience.timeline.map((item: any, index: number) => (
                        <TimelineItem key={index} item={item} index={index} />
                    ))}
                </div>

                {/* Skills Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="space-y-8"
                >
                    <div className="text-center space-y-4">
                        <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                            {t.experience.skillsTitle}
                        </h2>
                        <p className="text-lg text-zinc-400">{t.experience.skillsSubtitle}</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {skills.map((skill, index) => (
                            <SkillCard key={index} skill={skill} index={index} />
                        ))}
                    </div>
                </motion.div>

                {/* CTA Section - Something Imaginative */}
                <motion.div
                    ref={ctaRef}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isCtaInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.8 }}
                    className="relative overflow-hidden rounded-3xl"
                >
                    {/* Animated background */}
                    <div className="absolute inset-0">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-cyan-600/20 to-teal-600/20" />
                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                                rotate: [0, 90, 0],
                            }}
                            transition={{
                                duration: 20,
                                repeat: Number.POSITIVE_INFINITY,
                                ease: "linear",
                            }}
                            className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-r from-blue-500/30 to-cyan-500/30 blur-3xl"
                        />
                        <motion.div
                            animate={{
                                scale: [1.2, 1, 1.2],
                                rotate: [90, 0, 90],
                            }}
                            transition={{
                                duration: 20,
                                repeat: Number.POSITIVE_INFINITY,
                                ease: "linear",
                            }}
                            className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-r from-cyan-500/30 to-teal-500/30 blur-3xl"
                        />
                    </div>

                    {/* Content */}
                    <div className="relative bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-3xl p-12 text-center space-y-6">
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                        >
                            <Rocket className="w-16 h-16 mx-auto text-cyan-400" />
                        </motion.div>
                        <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                            {t.experience.cta.title}
                        </h2>
                        <p className="text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed">{t.experience.cta.description}</p>
                        <Link href="/contact">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="relative group px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full font-semibold text-white overflow-hidden"
                            >
                                <span className="relative z-10">{t.experience.cta.button}</span>
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-teal-500"
                                    initial={{ x: "100%" }}
                                    whileHover={{ x: 0 }}
                                    transition={{ duration: 0.3 }}
                                />
                            </motion.button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
