import { motion } from 'framer-motion'
import { Badge } from '../ui/badge'
import { Code } from 'lucide-react'

const technologies = [
  "React", "TypeScript", "Next.js", "Tailwind CSS", "Node.js",
  "PostgreSQL", "Docker", "AWS", "Vercel", "Stripe"
]

export function Technologies() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Effects - Fond simple avec thème shadcn */}
      <div className="absolute inset-0 bg-background"></div>
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse delay-400"></div>
      <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse delay-800"></div>

      {/* Enhanced Geometric Elements */}
      <div className="absolute top-1/4 left-1/4 w-28 h-28 border border-primary/10 rounded-lg rotate-45 animate-pulse delay-300"></div>
      <div className="absolute bottom-1/4 right-1/4 w-20 h-20 border border-primary/10 rounded-full animate-pulse delay-600"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-primary/5 rounded-lg rotate-12 animate-pulse delay-900"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Code className="w-8 h-8 text-primary" />
            </div>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Technologies
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Nous utilisons les technologies les plus modernes pour créer des sites web performants
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto"
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="group"
            >
              <Badge
                variant="secondary"
                className="px-6 py-3 text-base font-medium bg-card/80 backdrop-blur-sm border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer group-hover:text-primary relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-primary/10"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />
                <span className="relative z-10">{tech}</span>
              </Badge>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/30 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Performance & Qualité
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Nos sites web sont optimisés pour offrir une expérience utilisateur exceptionnelle,
              avec des temps de chargement rapides et une compatibilité parfaite sur tous les appareils.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
