# Deployment Guide - WAPE ERP Backend

Complete guide for deploying the WAPE ERP backend to production.

## 📋 Pre-Deployment Checklist

- [ ] All tests passing (`pnpm run test`)
- [ ] Code linted without errors (`pnpm run lint`)
- [ ] Database migrations created and tested
- [ ] Environment variables configured
- [ ] API documentation reviewed
- [ ] Error handling tested
- [ ] Performance tested and optimized
- [ ] Security vulnerabilities checked (`npm audit`)
- [ ] Database backups configured
- [ ] Monitoring/logging configured

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

**Advantages:**
- Serverless deployment
- Auto-scaling
- Built-in monitoring
- Easy deployment from Git

**Steps:**

1. **Push to Git repository**
   ```bash
   git add .
   git commit -m "Prepare for production deployment"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your Git repository
   - Select NestJS preset

3. **Configure environment variables in Vercel**
   - Add all .env variables in Vercel project settings
   - Critical variables:
     - NODE_ENV=production
     - DATABASE_URL (from Neon)
     - JWT_SECRET (strong, unique)
     - All other .env variables

4. **Set build settings**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

5. **Deploy**
   - Vercel automatically deploys on push to main

### Option 2: Docker + Cloud Platform

**Platforms:** AWS, Google Cloud, Azure, DigitalOcean

1. **Create Dockerfile**
   ```dockerfile
   FROM node:18-alpine

   WORKDIR /app

   # Copy package files
   COPY package*.json ./

   # Install dependencies
   RUN npm install

   # Copy application
   COPY . .

   # Build
   RUN npm run build

   # Expose port
   EXPOSE 3001

   # Start application
   CMD ["npm", "run", "start:prod"]
   ```

2. **Create .dockerignore**
   ```
   node_modules
   dist
   coverage
   .env.local
   .git
   .env.test
   test
   ```

3. **Build and push Docker image**
   ```bash
   docker build -t wape-erp-backend:latest .
   docker tag wape-erp-backend:latest your-registry/wape-erp-backend:latest
   docker push your-registry/wape-erp-backend:latest
   ```

### Option 3: Traditional Server (VPS)

**Platforms:** Linode, DigitalOcean, AWS EC2

**Requirements:**
- Ubuntu 22.04 LTS
- Node.js 18+
- PostgreSQL 13+
- Nginx (reverse proxy)
- PM2 (process manager)
- SSL certificate (Let's Encrypt)

**Steps:**

1. **SSH into server**
   ```bash
   ssh root@your-server-ip
   ```

2. **Install dependencies**
   ```bash
   # Update system
   apt update && apt upgrade -y

   # Install Node.js
   curl -sL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   apt install -y nodejs

   # Install PostgreSQL
   apt install -y postgresql postgresql-contrib

   # Install Nginx
   apt install -y nginx

   # Install PM2
   npm install -g pm2
   ```

3. **Set up application**
   ```bash
   # Create app directory
   mkdir -p /var/www/wape-erp
   cd /var/www/wape-erp

   # Clone repository
   git clone https://github.com/yourusername/wape-erp-backend.git .

   # Install dependencies
   npm install

   # Build application
   npm run build

   # Create .env file
   cp .env.example .env
   # Edit .env with production values
   ```

4. **Configure PostgreSQL**
   ```bash
   sudo -u postgres psql
   CREATE DATABASE wape_erp;
   CREATE USER wape_user WITH PASSWORD 'strong_password';
   ALTER ROLE wape_user SET client_encoding TO 'utf8';
   GRANT ALL PRIVILEGES ON DATABASE wape_erp TO wape_user;
   \q
   ```

5. **Run migrations**
   ```bash
   npm run migration:run
   ```

6. **Configure PM2**
   ```bash
   # Start application with PM2
   pm2 start dist/main.js --name "wape-erp-api"

   # Save PM2 configuration
   pm2 save

   # Configure auto-restart on reboot
   pm2 startup
   ```

7. **Configure Nginx**
   ```bash
   # Create Nginx config
   sudo nano /etc/nginx/sites-available/wape-erp

   # Add this configuration:
   server {
       listen 80;
       server_name api.example.com;

       location / {
           proxy_pass http://localhost:3001;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }

   # Enable site
   sudo ln -s /etc/nginx/sites-available/wape-erp /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

8. **Set up SSL with Let's Encrypt**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d api.example.com
   ```

## 🔐 Security Checklist

- [ ] Change default JWT_SECRET
- [ ] Enable HTTPS/SSL
- [ ] Set strong database password
- [ ] Enable CORS only for trusted origins
- [ ] Configure rate limiting
- [ ] Add request size limits
- [ ] Enable helmet for security headers
- [ ] Set up proper logging
- [ ] Configure firewall rules
- [ ] Enable database backups
- [ ] Set up monitoring alerts
- [ ] Regular security updates

### Add Security Middleware

```typescript
// In main.ts
import helmet from '@nestjs/helmet';

app.use(helmet());
app.enableCors({
  origin: process.env.CORS_ORIGIN,
  credentials: true,
});
```

## 📊 Monitoring & Logging

### Set up Application Monitoring

1. **Error Tracking (Sentry)**
   ```bash
   npm install @sentry/nestjs
   ```

2. **Performance Monitoring**
   - Use New Relic or DataDog
   - Monitor response times
   - Track database queries

3. **Log Aggregation**
   - Use ELK Stack or Loggly
   - Ship logs from your server
   - Set up alerts for errors

4. **Health Checks**
   ```typescript
   @Get('health')
   health() {
     return { status: 'healthy', timestamp: new Date() };
   }
   ```

## 🗄 Database Backup Strategy

### PostgreSQL Backups

```bash
# Daily backup script (backup.sh)
#!/bin/bash
BACKUP_DIR="/var/backups/postgres"
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump -U wape_user wape_erp > $BACKUP_DIR/wape_erp_$DATE.sql.gz

# Add to crontab for daily backups
0 2 * * * /path/to/backup.sh
```

## 📈 Scaling Strategy

### Horizontal Scaling

1. **Load Balancing**
   - Use Nginx or cloud provider's load balancer
   - Deploy multiple instances
   - Session management via Redis

2. **Caching Layer**
   ```bash
   npm install redis ioredis
   ```

3. **Database Read Replicas**
   - Set up PostgreSQL streaming replication
   - Direct read queries to replicas

### Vertical Scaling

1. **Increase server resources**
2. **Optimize database queries**
3. **Implement caching**
4. **Use CDN for static content**

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run lint
      - run: npm run test
      - run: npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        run: npm i -g vercel && vercel --prod
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
          VERCEL_PROJECT_ID: ${{ secrets.VERCEL_PROJECT_ID }}
          VERCEL_ORG_ID: ${{ secrets.VERCEL_ORG_ID }}
```

## 🚨 Rollback Procedure

### If deployment fails:

1. **Immediate rollback**
   ```bash
   # Vercel: Click "Rollback" in dashboard
   # Docker: Deploy previous image version
   # PM2: pm2 restart ecosystem.config.js
   ```

2. **Database rollback** (if needed)
   ```bash
   npm run migration:revert
   ```

3. **Communication**
   - Notify stakeholders
   - Update status page
   - Document incident

## 📞 Support & Monitoring

### Setup alerts for:
- Application errors
- Database connection failures
- High response times
- Memory/CPU usage
- Disk space
- Certificate expiration

### Monitoring URLs
- Health check: `/health`
- API docs: `/api/docs`
- Metrics: `/metrics` (if enabled)

## 🎯 Production Best Practices

1. **Disable Swagger in production**
   ```typescript
   if (process.env.NODE_ENV === 'production') {
     // Skip Swagger setup
   }
   ```

2. **Configure proper logging**
   ```typescript
   const logger = process.env.NODE_ENV === 'production'
     ? 'error' : 'debug';
   ```

3. **Set up database connection pooling**
4. **Enable query caching**
5. **Use environment-specific configurations**
6. **Implement graceful shutdown**
7. **Monitor application health continuously**
8. **Regular security audits**

## 📚 Additional Resources

- [NestJS Deployment](https://docs.nestjs.com/deployment/other-languages)
- [Vercel Deployment Guide](https://vercel.com/docs)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)
- [PostgreSQL Backup Guide](https://www.postgresql.org/docs/current/backup.html)
- [Security Best Practices](https://owasp.org/)

---

For questions or issues, refer to the [DEVELOPMENT.md](./DEVELOPMENT.md) guide.
