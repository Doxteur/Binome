# Étape 1: Construction de l'application React avec Yarn
FROM node:20-alpine AS builder

# Définir le répertoire de travail
WORKDIR /app

# Copier les fichiers de dépendances
COPY package.json ./

# Installer toutes les dépendances (incluant les devDependencies nécessaires au build)
RUN yarn install --production=false

# Copier le code source
COPY . .

# Vérifier que les fichiers sont bien copiés
RUN ls -la

# Vérifier que TypeScript est installé
RUN yarn tsc --version

# Construire l'application pour la production
RUN yarn build

# Vérifier que le build a créé le dossier dist
RUN ls -la dist/

# Étape 2: Serveur Nginx pour servir les fichiers statiques
FROM nginx:alpine

# Copier la configuration Nginx personnalisée
COPY nginx.conf /etc/nginx/nginx.conf

# Copier les fichiers construits depuis l'étape précédente
COPY --from=builder /app/dist /usr/share/nginx/html

# Exposer le port 80
EXPOSE 80

# Démarrage de Nginx
CMD ["nginx", "-g", "daemon off;"]
