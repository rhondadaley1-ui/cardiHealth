# Cardivya Deployment Guide

## Overview

This guide provides comprehensive instructions for deploying Cardivya in various environments, from local development to production deployment on HIPAA-compliant cloud infrastructure.

## Prerequisites

Before deploying Cardivya, ensure you have the following prerequisites in place:

**Development Tools** include Git for version control, Docker and Docker Compose for containerization, Node.js 18+ or Python 3.11+ for application runtime, and kubectl for Kubernetes management.

**Cloud Accounts** require access to AWS Healthcare or Google Cloud Healthcare API with HIPAA-compliant configurations, Vercel Pro account for frontend deployment, and appropriate IAM roles and permissions for resource management.

**Third-Party Services** include accounts for Stripe or PayPal for payment processing, Twilio for SMS notifications, SendGrid or similar for email services, and monitoring services like Datadog or New Relic.

**Security Requirements** mandate SSL/TLS certificates for HTTPS, OAuth 2.0 credentials for authentication, API keys for third-party integrations (stored securely), and HIPAA Business Associate Agreements with all service providers.

## Environment Configuration

### Environment Variables

Create environment-specific configuration files based on the provided template:

```bash
# Copy example environment file
cp .env.example .env

# Edit with your configuration
nano .env
```

**Required Environment Variables:**

```bash
# Application
NODE_ENV=production
APP_URL=https://cardivya.com
API_URL=https://api.cardivya.com

# Database
DATABASE_URL=postgresql://user:password@host:5432/cardivya
DATABASE_SSL=true
DATABASE_POOL_SIZE=20

# Redis Cache
REDIS_URL=redis://user:password@host:6379
REDIS_TLS=true

# Authentication
JWT_SECRET=your-secure-jwt-secret
JWT_EXPIRATION=3600
OAUTH_CLIENT_ID=your-oauth-client-id
OAUTH_CLIENT_SECRET=your-oauth-client-secret

# AWS Configuration
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
S3_BUCKET=cardivya-hipaa-compliant-bucket

# Encryption
ENCRYPTION_KEY=your-aes-256-encryption-key
DATA_ENCRYPTION_ENABLED=true

# Third-Party Integrations
STRIPE_SECRET_KEY=sk_live_...
TWILIO_ACCOUNT_SID=your-twilio-sid
TWILIO_AUTH_TOKEN=your-twilio-token
SENDGRID_API_KEY=your-sendgrid-key

# Monitoring
DATADOG_API_KEY=your-datadog-key
SENTRY_DSN=your-sentry-dsn

# Feature Flags
ENABLE_TELEMEDICINE=true
ENABLE_LAB_INTEGRATION=true
ENABLE_DEVICE_SYNC=true
```

### Security Best Practices

**Never commit secrets to version control.** Use environment variables or secret management services like AWS Secrets Manager or HashiCorp Vault. Rotate credentials regularly, especially after team member changes. Implement least privilege access principles for all service accounts.

## Local Development Deployment

### Using Docker Compose

Docker Compose provides the easiest way to run Cardivya locally with all dependencies:

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Rebuild after code changes
docker-compose up -d --build
```

The `docker-compose.yml` file includes services for the application, PostgreSQL database, Redis cache, and monitoring tools.

### Running Without Docker

For native development without Docker:

```bash
# Install dependencies
npm install  # or pip install -r requirements.txt

# Run database migrations
npm run migrate  # or python manage.py migrate

# Start development server
npm run dev  # or python app.py

# Run in separate terminal: Start worker processes
npm run worker  # or celery -A app worker
```

### Database Setup

Initialize the database with required schemas and seed data:

```bash
# Create database
createdb cardivya

# Run migrations
npm run migrate

# Seed initial data (optional for development)
npm run seed
```

## Staging Deployment

Staging environment mirrors production configuration but uses separate resources for testing.

### Vercel Deployment (Frontend)

Deploy the frontend application to Vercel:

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy to staging
vercel --env staging

# Set environment variables
vercel env add DATABASE_URL staging
vercel env add API_URL staging
```

Configure automatic deployments from GitHub:

1. Connect repository to Vercel project
2. Configure build settings (Next.js detected automatically)
3. Set environment variables in Vercel dashboard
4. Enable automatic deployments for staging branch

### Backend Deployment (AWS ECS)

Deploy backend services to AWS Elastic Container Service:

```bash
# Build Docker image
docker build -t cardivya-api:staging .

# Tag for ECR
docker tag cardivya-api:staging \
  123456789.dkr.ecr.us-east-1.amazonaws.com/cardivya-api:staging

# Push to ECR
aws ecr get-login-password --region us-east-1 | \
  docker login --username AWS --password-stdin \
  123456789.dkr.ecr.us-east-1.amazonaws.com

docker push 123456789.dkr.ecr.us-east-1.amazonaws.com/cardivya-api:staging

# Update ECS service
aws ecs update-service \
  --cluster cardivya-staging \
  --service cardivya-api \
  --force-new-deployment
```

### Database Migration

Run database migrations in staging environment:

```bash
# Connect to staging database
export DATABASE_URL=postgresql://user:pass@staging-db:5432/cardivya

# Run migrations
npm run migrate

# Verify migration status
npm run migrate:status
```

## Production Deployment

Production deployment requires additional considerations for security, reliability, and compliance.

### Pre-Deployment Checklist

Before deploying to production, verify the following:

- [ ] All tests pass (unit, integration, end-to-end)
- [ ] Security scan completed with no critical vulnerabilities
- [ ] HIPAA compliance review completed
- [ ] Database backup completed
- [ ] Rollback plan documented
- [ ] Monitoring and alerting configured
- [ ] SSL certificates valid and properly configured
- [ ] Environment variables configured correctly
- [ ] Rate limiting configured
- [ ] CDN configured for static assets
- [ ] Load balancer health checks configured
- [ ] Auto-scaling policies configured

### Blue-Green Deployment Strategy

Cardivya uses blue-green deployment to minimize downtime and enable quick rollback:

**Step 1: Prepare Green Environment**

Deploy new version to green environment while blue environment serves production traffic:

```bash
# Deploy to green environment
./scripts/deploy-green.sh

# Run smoke tests
./scripts/smoke-test.sh green

# Run integration tests
./scripts/integration-test.sh green
```

**Step 2: Switch Traffic**

Gradually shift traffic from blue to green environment:

```bash
# Route 10% of traffic to green
./scripts/traffic-split.sh 10

# Monitor metrics for 15 minutes
./scripts/monitor.sh

# Route 50% of traffic to green
./scripts/traffic-split.sh 50

# Monitor metrics for 15 minutes
./scripts/monitor.sh

# Route 100% of traffic to green
./scripts/traffic-split.sh 100
```

**Step 3: Verify and Cleanup**

Monitor the new deployment and clean up old environment:

```bash
# Monitor for 1 hour
./scripts/monitor.sh --duration 3600

# If successful, decommission blue environment
./scripts/decommission-blue.sh

# If issues detected, rollback
./scripts/rollback.sh
```

### Kubernetes Deployment

For Kubernetes-based deployments:

```bash
# Apply Kubernetes manifests
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/secrets.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml

# Verify deployment
kubectl get pods -n cardivya
kubectl get services -n cardivya

# Check logs
kubectl logs -f deployment/cardivya-api -n cardivya

# Scale deployment
kubectl scale deployment/cardivya-api --replicas=5 -n cardivya
```

### Database Migration in Production

Production database migrations require careful planning:

```bash
# Create database backup
./scripts/backup-database.sh production

# Test migration on backup
./scripts/test-migration.sh

# Schedule maintenance window
# Run migration during low-traffic period
npm run migrate:production

# Verify migration
npm run migrate:status

# Monitor application health
./scripts/health-check.sh
```

## Infrastructure as Code

Cardivya infrastructure is defined using Terraform for reproducibility and version control.

### Terraform Deployment

```bash
# Initialize Terraform
cd infra/terraform
terraform init

# Plan changes
terraform plan -var-file=production.tfvars

# Apply changes
terraform apply -var-file=production.tfvars

# Verify infrastructure
terraform show
```

### Infrastructure Components

Terraform manages the following resources:

- **VPC and Networking**: Subnets, security groups, NAT gateways
- **Compute**: ECS clusters, EC2 instances, auto-scaling groups
- **Database**: RDS PostgreSQL with multi-AZ deployment
- **Cache**: ElastiCache Redis cluster
- **Storage**: S3 buckets with encryption and versioning
- **Load Balancing**: Application Load Balancer with SSL termination
- **DNS**: Route 53 hosted zones and records
- **Monitoring**: CloudWatch alarms and dashboards
- **Security**: IAM roles, policies, and KMS keys

## Monitoring and Observability

### Application Performance Monitoring

Configure monitoring for production environment:

```bash
# Install monitoring agents
npm install @datadog/browser-rum
npm install @sentry/node

# Configure in application
import { datadogRum } from '@datadog/browser-rum';

datadogRum.init({
  applicationId: process.env.DATADOG_APP_ID,
  clientToken: process.env.DATADOG_CLIENT_TOKEN,
  site: 'datadoghq.com',
  service: 'cardivya',
  env: process.env.NODE_ENV,
  version: process.env.APP_VERSION,
  sessionSampleRate: 100,
  sessionReplaySampleRate: 20,
  trackUserInteractions: true,
  trackResources: true,
  trackLongTasks: true
});
```

### Health Checks

Implement health check endpoints for load balancer monitoring:

```javascript
// Health check endpoint
app.get('/health', (req, res) => {
  const health = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    checks: {
      database: checkDatabase(),
      redis: checkRedis(),
      external_apis: checkExternalAPIs()
    }
  };
  
  const isHealthy = Object.values(health.checks)
    .every(check => check.status === 'ok');
  
  res.status(isHealthy ? 200 : 503).json(health);
});
```

### Alerting

Configure alerts for critical metrics:

- **Error Rate**: Alert if error rate exceeds 1% for 5 minutes
- **Response Time**: Alert if p95 latency exceeds 1 second
- **Database Connections**: Alert if connection pool utilization exceeds 80%
- **Memory Usage**: Alert if memory usage exceeds 85%
- **Disk Space**: Alert if disk usage exceeds 80%
- **Failed Health Checks**: Alert immediately on failed health checks

## Disaster Recovery

### Backup Strategy

Automated backups are configured for all critical data:

```bash
# Database backups (automated daily)
aws rds create-db-snapshot \
  --db-instance-identifier cardivya-prod \
  --db-snapshot-identifier cardivya-prod-$(date +%Y%m%d)

# File storage backups
aws s3 sync s3://cardivya-prod s3://cardivya-backup \
  --storage-class GLACIER

# Configuration backups
./scripts/backup-config.sh
```

### Recovery Procedures

In case of disaster, follow these recovery procedures:

**Database Recovery:**

```bash
# Restore from snapshot
aws rds restore-db-instance-from-db-snapshot \
  --db-instance-identifier cardivya-prod-restored \
  --db-snapshot-identifier cardivya-prod-20251004

# Update DNS to point to restored instance
./scripts/update-dns.sh cardivya-prod-restored
```

**Application Recovery:**

```bash
# Deploy last known good version
./scripts/deploy-version.sh v1.2.3

# Verify deployment
./scripts/health-check.sh

# Restore from backup if needed
./scripts/restore-from-backup.sh 20251004
```

## Rollback Procedures

If issues are detected after deployment:

```bash
# Quick rollback using blue-green deployment
./scripts/rollback.sh

# Or rollback to specific version
./scripts/deploy-version.sh v1.2.2

# Verify rollback successful
./scripts/health-check.sh

# Notify team
./scripts/notify-rollback.sh
```

## Compliance and Security

### HIPAA Compliance Verification

Before production deployment, verify HIPAA compliance:

- [ ] All data encrypted at rest and in transit
- [ ] Access controls properly configured
- [ ] Audit logging enabled for all PHI access
- [ ] Business Associate Agreements signed
- [ ] Security risk assessment completed
- [ ] Incident response plan documented
- [ ] Staff training completed

### Security Hardening

Apply security hardening measures:

```bash
# Update all dependencies
npm audit fix

# Run security scan
npm run security:scan

# Verify SSL configuration
./scripts/verify-ssl.sh

# Test authentication and authorization
./scripts/test-auth.sh

# Verify encryption
./scripts/verify-encryption.sh
```

## Troubleshooting

### Common Deployment Issues

**Database Connection Errors**: Verify database credentials, security group rules, and network connectivity. Check database instance status and available connections.

**Memory Issues**: Increase container memory limits, optimize database queries, implement caching, and review memory leaks in application code.

**Slow Performance**: Enable CDN for static assets, optimize database indexes, implement query caching, and scale horizontally by adding more instances.

**Failed Health Checks**: Review application logs, verify external service connectivity, check database connection pool, and ensure proper environment configuration.

## Support

For deployment support:

- **DevOps Team**: devops@dhstx.health
- **On-Call**: Use PagerDuty for urgent issues
- **Documentation**: https://docs.cardivya.com/deployment
- **Status Page**: https://status.cardivya.com

---

This deployment guide is regularly updated with best practices and lessons learned. Last updated: October 4, 2025.
