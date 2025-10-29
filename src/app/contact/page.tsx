"use client"

import { useLanguage } from "@/contexts/language-context"
import { motion, useInView } from "framer-motion"
import { useState, useRef } from "react"
import { Phone, MapPin, Mail, Github, Linkedin, Send, Sparkles } from "lucide-react"

export default function ContactPage() {
  const { t } = useLanguage()
  const [sent, setSent] = useState(false)
  const formRef = useRef(null)
  const isFormInView = useInView(formRef, { once: true, margin: "-100px" })

  const contactInfo = [
    {
      icon: Phone,
      label: t.contact.info.phone,
      value: "(+992) 111 17 35 75",
      href: "tel:+992111173575",
    },
    {
      icon: MapPin,
      label: t.contact.info.location,
      value: "Dushanbe, Tajikistan",
      href: null,
    },
    {
      icon: Mail,
      label: t.contact.info.email,
      value: "anuwkurbonov08@gmail.com",
      href: "mailto:anuwkurbonov08@gmail.com",
    },
    {
      icon: Github,
      label: t.contact.info.github,
      value: "github.com/anuwervon",
      href: "https://github.com/anuwervon",
    },
    {
      icon: Linkedin,
      label: t.contact.info.linkedin,
      value: "Anush Kurbonov",
      href: "https://linkedin.com/in/anush-kurbonov",
    },
    {
      icon: Send,
      label: t.contact.info.telegram,
      value: "@anuwervon08",
      href: "https://t.me/anuwervon08",
    },
  ]

  return (
    <div className="min-h-screen py-20 px-4 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="inline-block mb-4"
          >
            <div className="relative">
              <Sparkles className="w-12 h-12 text-primary animate-pulse" />
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
            </div>
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-cyan-400 to-teal-400 bg-clip-text text-transparent">
            {t.contact.title}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.contact.subtitle}</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <div className="w-1 h-8 bg-gradient-to-b from-primary to-cyan-400 rounded-full" />
              {t.contact.info.title}
            </h2>
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-start gap-4 p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 hover:bg-card/80 transition-all duration-300 group"
                    >
                      <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                        <p className="font-medium group-hover:text-primary transition-colors">{item.value}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-start gap-4 p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50">
                      <div className="p-3 rounded-lg bg-primary/10">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                        <p className="font-medium">{item.value}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            ref={formRef}
            initial={{ opacity: 0, x: 50 }}
            animate={isFormInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <div className="w-1 h-8 bg-gradient-to-b from-primary to-cyan-400 rounded-full" />
              {t.contact.form.title}
            </h2>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: "spring" }}
                className="p-8 rounded-2xl bg-gradient-to-br from-primary/20 to-cyan-500/20 border border-primary/30 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
                  className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center"
                >
                  <Send className="w-8 h-8 text-primary" />
                </motion.div>
                <p className="text-xl font-semibold text-primary">{t.contact.form.success}</p>
              </motion.div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSent(true)
                }}
                className="space-y-6"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isFormInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 }}
                >
                  <label className="block text-sm font-medium mb-2">{t.contact.form.name}</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300"
                    placeholder={t.contact.form.name}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isFormInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 }}
                >
                  <label className="block text-sm font-medium mb-2">{t.contact.form.email}</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300"
                    placeholder={t.contact.form.email}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isFormInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 }}
                >
                  <label className="block text-sm font-medium mb-2">{t.contact.form.message}</label>
                  <textarea
                    required
                    rows={6}
                    className="w-full px-4 py-3 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 resize-none"
                    placeholder={t.contact.form.message}
                  />
                </motion.div>

                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={isFormInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.6 }}
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-primary via-cyan-500 to-teal-500 hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 font-semibold flex items-center justify-center gap-2 group"
                >
                  {t.contact.form.send}
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Imaginative CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-cyan-500/10 to-teal-500/10 border border-primary/20 p-12 text-center">
            {/* Animated particles */}
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-primary/30 rounded-full"
                  initial={{
                    x: Math.random() * 100 + "%",
                    y: Math.random() * 100 + "%",
                  }}
                  animate={{
                    y: [null, Math.random() * -100 - 50 + "%"],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: Math.random() * 3 + 2,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: Math.random() * 2,
                  }}
                />
              ))}
            </div>

            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <div className="inline-block mb-6">
                <motion.div
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "linear",
                  }}
                  className="w-20 h-20 mx-auto"
                >
                  <div className="w-full h-full rounded-full bg-gradient-to-r from-primary via-cyan-400 to-teal-400 p-1">
                    <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                      <Sparkles className="w-10 h-10 text-primary" />
                    </div>
                  </div>
                </motion.div>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                {t.contact.cta.title}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">{t.contact.cta.description}</p>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
                <a
                  href="mailto:anuwkurbonov08@gmail.com"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-primary via-cyan-500 to-teal-500 hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 font-semibold"
                >
                  <Mail className="w-5 h-5" />
                  {t.contact.form.send}
                </a>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
