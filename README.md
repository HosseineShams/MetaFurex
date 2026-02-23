
# MetaFurex – Deployment

## 🚀 Deploy with Docker

### 1️⃣ Build the image

```bash
docker build -t metafurex .
```

### 2️⃣ Run the container

```bash
docker run -p 3000:3000 metafurex
```

App will be available at:

```
http://localhost:3000
```

---

## 🐳 Using Docker Compose (Recommended)

```bash
docker compose up --build
```

---

## 🌍 Environment Variables

Create a `.env` file:

```env
NEXT_PUBLIC_APP_NAME=MetaFurex
NEXT_PUBLIC_APP_DOMAIN=http://localhost:3000
```

---
