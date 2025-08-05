import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, Twitter, Users } from 'lucide-react'
import { Button } from '../ui/button'

export function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Effects - Fond simple avec thème shadcn */}
      <div className="absolute inset-0 bg-background"></div>
      <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse delay-300"></div>
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse delay-700"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-primary" />
            </div>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Prêt à démarrer votre projet ?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Discutons de votre vision et créons ensemble quelque chose d'extraordinaire
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-card/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-border/30 mb-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Rencontrez notre équipe
              </h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                    J
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Jimmy Doussain</div>
                    <div className="text-sm text-muted-foreground">Développeur Frontend</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                    Q
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Quentin Hawryluk</div>
                    <div className="text-sm text-muted-foreground">Développeur Backend</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 mb-4">
                <Mail className="mr-2 w-5 h-5" />
                Nous contacter
              </Button>
              <div className="flex justify-center space-x-4">
                <Button variant="outline" size="sm" className="rounded-full p-2">
                  <Github className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" className="rounded-full p-2">
                  <Linkedin className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" className="rounded-full p-2">
                  <Twitter className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
