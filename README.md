# Weather App (Built from a Phone!)

This is a mobile-first weather application that was built and deployed **entirely from a smartphone** as part of a YouTube tutorial. The app features automatic location detection, beautiful weather graphics, and responsive design.

> 🎥 **Watch the full tutorial:** [Youtube Video Here](https://youtu.be/2Ws_MppMEV8)

## 🌟 Features

- **Mobile-First Design**: Optimized for smartphone use
- **Auto Location Detection**: Gets weather for user's current location
- **Beautiful UI**: Clean, modern interface with weather icons
- **Docker Ready**: Easy deployment with containerization
- **Traefik Compatible**: Ready for reverse proxy with SSL

## 🚀 Quick Deployment

### Prerequisites
- Docker & Docker Compose installed on your server
- Traefik reverse proxy setup (see our [Traefik config](https://github.com/softsweb/traefik))

### Configuration

1. **Update Docker Compose Domain**
   Edit `docker-compose.yml` and replace the domain in the Traefik labels:

   ```yaml
      - "traefik.http.routers.weatherapp.rule=Host(`REPLACE_WITH_YOUR_DOMAIN`)" # replace with your domain or subdomain
   ```

2. **Update Vite Configuration**
   Edit `vite.config.ts` and replace the allow hosts:

   ```
    allowedHosts: [
      "REPLACE_WITH_YOUR_DOMAIN", // replace with your domain or subdomain
    ]
   ```

3. **Deploy**
    ```
    docker compose up -d
    ```

## 🌐 API Usage
This app uses weather API to fetch real-time weather data.

## 📱 Mobile Development
This project was created as part of a challenge to prove that full web development is possible from a mobile device using:
- **Lovable.dev** for AI-generated frontend
- **Termius** for mobile SSH and server management
- **GitHub** for code repository access

## 🔗 Related Links
- [YouTube Tutorial](https://youtu.be/2Ws_MppMEV8) - Watch how this was built
- [Traefik Configuration](https://github.com/softsweb/traefik) - Reverse proxy setup