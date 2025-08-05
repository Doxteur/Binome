import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Effects - Fond simple avec thème shadcn */}
      <div className="absolute inset-0 bg-background"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary/5 via-transparent to-primary/5 rounded-full blur-3xl animate-spin-slow"></div>

      {/* Enhanced Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -150, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Geometric Shapes */}
      <div className="absolute top-1/4 right-1/4 w-32 h-32 border-2 border-primary/20 rounded-lg rotate-45 animate-pulse delay-500"></div>
      <div className="absolute bottom-1/3 left-1/4 w-24 h-24 border-2 border-primary/20 rounded-full animate-pulse delay-1000"></div>
      <div className="absolute top-1/3 left-1/3 w-16 h-16 bg-primary/10 rounded-lg rotate-12 animate-pulse delay-1500"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Badge variant="secondary" className="mb-6 bg-primary/20 border-primary/30 text-primary">
                <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
                Développeurs Freelance
              </Badge>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-7xl font-bold text-foreground mb-8 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              Créons ensemble votre{" "}
              <span className="relative">
                <span className="bg-gradient-to-r from-primary to-primary bg-clip-text text-transparent animate-gradient">
                  site vitrine
                </span>
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-primary rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 1.2 }}
                />
              </span>{" "}
              professionnel
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-muted-foreground mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Jimmy et Quentin, développeurs passionnés spécialisés dans la création de sites web modernes,
              performants et élégants pour faire briller votre entreprise.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transform transition-all duration-300 relative overflow-hidden group">
                  <span className="relative z-10">Démarrer un projet</span>
                  <ArrowRight className="ml-2 w-5 h-5 animate-bounce-x relative z-10" />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6 }}
                  />
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" variant="outline" className="border-2 border-primary/30 hover:bg-primary/5 hover:border-primary transform transition-all duration-300 text-primary relative overflow-hidden group">
                  <span className="relative z-10">Voir nos réalisations</span>
                  <motion.div
                    className="absolute inset-0 bg-primary/5"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6 }}
                  />
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
            className="relative"
          >
            {/* Main Image Container */}
            <div className="relative group">
              {/* Floating Elements */}
              <motion.div
                className="absolute -top-4 -left-4 w-20 h-20 bg-primary rounded-2xl shadow-2xl"
                animate={{
                  y: [-10, 10, -10],
                  rotate: [0, 5, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="w-full h-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                  React
                </div>
              </motion.div>

              <motion.div
                className="absolute -bottom-4 -right-4 w-16 h-16 bg-primary rounded-xl shadow-2xl"
                animate={{
                  y: [10, -10, 10],
                  rotate: [0, -5, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              >
                <div className="w-full h-full flex items-center justify-center text-primary-foreground font-bold text-xs">
                  TS
                </div>
              </motion.div>

              <motion.div
                className="absolute -top-8 right-8 w-12 h-12 bg-primary rounded-lg shadow-xl"
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 10, 0]
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              >
                <div className="w-full h-full flex items-center justify-center text-primary-foreground font-bold text-xs">
                  ⚡
                </div>
              </motion.div>

               {/* Main Image */}
               <div className="relative bg-primary/20 rounded-3xl p-8 shadow-2xl backdrop-blur-sm border border-primary/20">
                 <motion.div
                   className="relative overflow-hidden rounded-2xl shadow-2xl"
                   whileHover={{ scale: 1.02 }}
                   transition={{ duration: 0.3 }}
                 >
                   <img
                     src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2015&q=80"
                     alt="Site web professionnel"
                     className="w-full h-auto object-cover"
                   />

                   {/* Overlay Effect */}
                   <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                   {/* Floating Code Elements */}
                   <motion.div
                     className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm rounded-lg p-3 text-primary font-mono text-sm"
                     initial={{ opacity: 0, x: 20 }}
                     animate={{ opacity: 1, x: 0 }}
                     transition={{ delay: 1.5, duration: 0.8 }}
                   >
                     <div className="flex items-center space-x-2">
                       <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                       <span>Live Preview</span>
                     </div>
                   </motion.div>

                   {/* Performance Badge */}
                   <motion.div
                     className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 text-primary font-semibold text-xs"
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ delay: 2, duration: 0.8 }}
                   >
                     ⚡ 99/100
                   </motion.div>
                 </motion.div>

                 {/* Decorative Elements */}
                 <motion.div
                   className="absolute -top-2 -left-2 w-4 h-4 bg-primary rounded-full"
                   animate={{
                     scale: [1, 1.2, 1],
                     opacity: [0.5, 1, 0.5]
                   }}
                   transition={{
                     duration: 2,
                     repeat: Infinity,
                     ease: "easeInOut"
                   }}
                 />
                 <motion.div
                   className="absolute -bottom-2 -right-2 w-3 h-3 bg-primary rounded-full"
                   animate={{
                     scale: [1, 1.3, 1],
                     opacity: [0.5, 1, 0.5]
                   }}
                   transition={{
                     duration: 2.5,
                     repeat: Infinity,
                     ease: "easeInOut",
                     delay: 0.5
                   }}
                 />
                 <motion.div
                   className="absolute top-1/2 -right-1 w-2 h-2 bg-primary rounded-full"
                   animate={{
                     scale: [1, 1.5, 1],
                     opacity: [0.3, 1, 0.3]
                   }}
                   transition={{
                     duration: 1.5,
                     repeat: Infinity,
                     ease: "easeInOut",
                     delay: 1
                   }}
                 />
               </div>
            </div>

            {/* Stats Cards */}
            <motion.div
              className="absolute -bottom-8 -left-8 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-primary/20"
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">Projets livrés</div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -top-8 -right-8 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-primary/20"
              initial={{ opacity: 0, y: -30, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Satisfaction</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
