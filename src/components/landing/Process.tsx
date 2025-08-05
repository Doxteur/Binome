import { motion } from 'framer-motion'
import { Code, Palette, Rocket, Target } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'

const process = [
  {
    step: "01",
    title: "Consultation",
    description: "Analyse de vos besoins et objectifs",
    icon: <Target className="w-8 h-8" />
  },
  {
    step: "02",
    title: "Design",
    description: "Création de maquettes et validation",
    icon: <Palette className="w-8 h-8" />
  },
  {
    step: "03",
    title: "Développement",
    description: "Codage et intégration des fonctionnalités",
    icon: <Code className="w-8 h-8" />
  },
  {
    step: "04",
    title: "Livraison",
    description: "Tests, déploiement et formation",
    icon: <Rocket className="w-8 h-8" />
  }
]

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export function Process() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Effects - Fond simple avec thème shadcn */}
      <div className="absolute inset-0 bg-background"></div>
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse delay-300"></div>
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse delay-700"></div>

      {/* Enhanced Geometric Elements */}
      <div className="absolute top-1/3 right-1/3 w-24 h-24 border border-primary/10 rounded-lg rotate-45 animate-pulse delay-500"></div>
      <div className="absolute bottom-1/3 left-1/3 w-20 h-20 border border-primary/10 rounded-full animate-pulse delay-800"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-primary/5 rounded-lg rotate-12 animate-pulse delay-1200"></div>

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
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4 relative overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
              <Rocket className="w-8 h-8 text-primary relative z-10" />
            </div>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Notre Processus
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Une approche structurée pour garantir la réussite de votre projet
          </p>

          {/* Decorative Line */}
          <motion.div
            className="w-24 h-1 bg-primary/30 rounded-full mx-auto mt-8"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            viewport={{ once: true }}
          />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {process.map((step, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="h-full bg-card/90 backdrop-blur-sm border-border/30 shadow-lg hover:shadow-2xl transition-all duration-300 group relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />

                {/* Step Number Badge */}
                <motion.div
                  className="absolute -top-3 -right-3 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-lg font-bold shadow-xl z-20"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  transition={{ delay: index * 0.2 + 0.5, duration: 0.6 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1, rotate: 360 }}
                >
                  {step.step}
                </motion.div>

                <CardHeader className="relative z-10 pt-8">
                  <motion.div
                    className="w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg relative overflow-hidden"
                    whileHover={{ rotate: 5 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: '100%' }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="relative z-10">
                      {step.icon}
                    </div>
                  </motion.div>

                  <CardTitle className="text-xl text-center group-hover:text-primary transition-colors duration-300">
                    {step.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative z-10 text-center">
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>

                  {/* Progress Indicator */}
                  <motion.div
                    className="mt-6 flex justify-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: index * 0.2 + 0.8 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex space-x-2">
                      {[...Array(4)].map((_, i) => (
                        <motion.div
                          key={i}
                          className={`w-2 h-2 rounded-full ${
                            i <= index ? 'bg-primary' : 'bg-muted'
                          }`}
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          transition={{ delay: index * 0.2 + 1 + i * 0.1 }}
                          viewport={{ once: true }}
                          whileHover={{ scale: 1.2 }}
                        />
                      ))}
                    </div>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
