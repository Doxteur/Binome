import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, Twitter } from 'lucide-react'
import { Button } from '../ui/button'

export function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Effects - Fond simple avec thème shadcn */}
      <div className="absolute inset-0 bg-background"></div>
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse delay-300"></div>
      <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse delay-700"></div>

      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-primary mb-4"
          >
            Binome
          </motion.div>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Créons ensemble des sites web exceptionnels pour faire briller votre entreprise
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex justify-center space-x-6 mb-6"
          >
            <Button variant="ghost" size="sm" className="rounded-full p-2 hover:bg-primary/10">
              <Mail className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" className="rounded-full p-2 hover:bg-primary/10">
              <Github className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" className="rounded-full p-2 hover:bg-primary/10">
              <Linkedin className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" className="rounded-full p-2 hover:bg-primary/10">
              <Twitter className="w-5 h-5" />
            </Button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="text-sm text-muted-foreground"
          >
            © 2024 Binome. Tous droits réservés.
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}
