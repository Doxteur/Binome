import { motion } from 'framer-motion'
import { Code, Palette, Smartphone, Globe, CheckCircle, Zap } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'

const services = [
  {
    icon: <Globe className="w-8 h-8" />,
    title: "Sites Vitrines",
    description: "Sites web professionnels et modernes pour présenter votre entreprise",
    features: ["Design responsive", "SEO optimisé", "Performance optimale"],
    color: "from-primary/20 to-primary/10"
  },
  {
    icon: <Code className="w-8 h-8" />,
    title: "Applications Web",
    description: "Applications web sur mesure pour vos besoins spécifiques",
    features: ["Interface moderne", "Fonctionnalités avancées", "Maintenance incluse"],
    color: "from-primary/20 to-primary/10"
  },
  {
    icon: <Smartphone className="w-8 h-8" />,
    title: "Sites E-commerce",
    description: "Boutiques en ligne performantes pour vendre vos produits",
    features: ["Paiements sécurisés", "Gestion des stocks", "Analytics intégrés"],
    color: "from-primary/20 to-primary/10"
  },
  {
    icon: <Palette className="w-8 h-8" />,
    title: "Design UI/UX",
    description: "Interfaces utilisateur élégantes et expériences optimisées",
    features: ["Design sur mesure", "Tests utilisateurs", "Optimisation conversion"],
    color: "from-primary/20 to-primary/10"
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

export function Services() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Effects - Fond simple avec thème shadcn */}
      <div className="absolute inset-0 bg-background"></div>
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/3 right-1/3 w-48 h-48 bg-primary/3 rounded-full blur-2xl animate-pulse delay-1500"></div>

      {/* Enhanced Geometric Elements */}
      <div className="absolute top-1/4 right-1/4 w-20 h-20 border border-primary/10 rounded-lg rotate-45 animate-pulse delay-300"></div>
      <div className="absolute bottom-1/4 left-1/4 w-16 h-16 border border-primary/10 rounded-full animate-pulse delay-700"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-primary/5 rounded-lg rotate-12 animate-pulse delay-1000"></div>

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
              <Zap className="w-8 h-8 text-primary" />
            </div>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Nos Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Des solutions web complètes pour faire grandir votre entreprise
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 bg-card/90 backdrop-blur-sm border-border/30 shadow-lg hover:shadow-2xl group relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />
                <CardHeader>
                  <motion.div
                    className="w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform duration-300 relative z-10"
                    whileHover={{ rotate: 5 }}
                  >
                    {service.icon}
                  </motion.div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300 relative z-10">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <CardDescription className="text-muted-foreground mb-4">
                    {service.description}
                  </CardDescription>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        className="flex items-center text-sm"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <CheckCircle className="w-4 h-4 text-primary mr-2" />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
