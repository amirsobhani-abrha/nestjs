# Simple NestJS Application

A simple NestJS application designed for PaaS deployment testing.

## ⚠️ DEV BRANCH - INTENTIONAL ERRORS

**This branch contains intentional errors for testing PaaS build failure scenarios!**

### Types of Errors Included:
- **Syntax Errors**: Missing parentheses, commas, semicolons
- **Import Errors**: Non-existent modules and packages
- **Type Errors**: Incorrect TypeScript type declarations
- **Dependency Errors**: Non-existent npm packages
- **Runtime Errors**: Code that crashes the application
- **Compilation Errors**: Various TypeScript compilation issues

### Expected Behavior:
- ❌ `npm install` will fail (missing dependencies)
- ❌ `npm run build` will fail (compilation errors)  
- ❌ `npm run start` will fail (runtime errors)
- ❌ Docker build will fail
- ❌ PaaS deployment will fail

Use this branch to test how your PaaS platform handles build and deployment failures.

## Features

- RESTful API endpoints
- Health check endpoint
- Application info endpoint
- Echo endpoint for testing
- Docker support
- Production-ready configuration

## API Endpoints

- `GET /` - Welcome message
- `GET /health` - Health check endpoint
- `GET /info` - Application information
- `POST /echo` - Echo endpoint (returns received data)

## Installation

```bash
# Install dependencies
npm install

# Development
npm run start:dev

# Production build
npm run build
npm run start:prod
```

## Docker Deployment

```bash
# Build Docker image
docker build -t simple-nestjs-app .

# Run container
docker run -p 3000:3000 simple-nestjs-app
```

## Environment Variables

- `PORT` - Application port (default: 3000)
- `NODE_ENV` - Environment (development/production)

## PaaS Deployment

This application is configured for easy deployment on various PaaS platforms:

### Heroku
1. Create a new Heroku app
2. Connect your Git repository
3. Deploy from the main branch
4. The app will automatically use the `PORT` environment variable

### Railway
1. Connect your GitHub repository
2. Railway will automatically detect the NestJS application
3. Deploy with default settings

### Render
1. Create a new Web Service
2. Connect your repository
3. Use the following settings:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm run start:prod`

### DigitalOcean App Platform
1. Create a new app
2. Connect your repository
3. Use Node.js as the runtime
4. Set build command: `npm run build`
5. Set run command: `npm run start:prod`

## Testing the Deployment

After deployment, test these endpoints:

```bash
# Health check
curl https://your-app-url.com/health

# Application info
curl https://your-app-url.com/info

# Echo test
curl -X POST https://your-app-url.com/echo \
  -H "Content-Type: application/json" \
  -d '{"test": "data"}'
```

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run start:dev

# Run tests
npm run test

# Build for production
npm run build
```

## Project Structure

```
src/
├── app.controller.ts    # Main controller with API endpoints
├── app.module.ts        # Root application module
├── app.service.ts       # Application service layer
└── main.ts             # Application entry point
```

## License

MIT 