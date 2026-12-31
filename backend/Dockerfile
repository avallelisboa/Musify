FROM node:22-bookworm-slim

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY . .
RUN mkdir -p uploads/users uploads/artist uploads/artists uploads/album uploads/albums uploads/songs

EXPOSE 3977

CMD ["node", "index.js"]
