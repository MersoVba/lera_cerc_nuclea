# 🚀 Quick Reference - LERA Regulatório 360

## 📋 Essential Commands

### Installation & Setup
```bash
# Install all dependencies
pnpm install

# Generate Prisma client (if using Prisma)
pnpm generate

# Build everything
pnpm build

# Clean install
pnpm clean || true && pnpm install
```

### Development
```bash
# Start all in development mode
pnpm dev

# Start only backend
pnpm api:dev

# Start only frontend
pnpm web:dev

# Docker Compose stack
pnpm docker:up
pnpm docker:logs
pnpm docker:down
```

### Testing
```bash
# Run all tests
pnpm test

# Backend tests only
pnpm test:api
pnpm test:api -- --watch
pnpm test:api -- --coverage

# Frontend tests only
pnpm test:web
pnpm test:web -- --watch
pnpm test:web:coverage

# E2E tests (backend)
pnpm test:e2e
```

### Code Quality
```bash
# Lint all
pnpm lint

# Format all
pnpm format

# Type check all
pnpm type-check
```

### Database
```bash
# Run migrations
pnpm db:migrate

# Seed database
pnpm db:seed

# Create new migration
pnpm --filter=api run db:migration:create
```

## 🏗️ Project Structure

```
lera-regulatorio-360/
├── apps/
│   ├── api/              # Backend NestJS
│   │   ├── src/
│   │   │   ├── common/   # Shared functionality
│   │   │   ├── config/   # Configuration
│   │   │   ├── database/ # TypeORM setup
│   │   │   └── modules/  # Feature modules
│   │   └── test/         # E2E tests
│   └── web/              # Frontend React
├── packages/             # Shared code
├── .github/workflows/    # CI/CD
└── docker-compose.yml
```

## 🔐 Security Checklist

- [ ] Never commit `.env` files
- [ ] Use `.env.example` for defaults
- [ ] Change JWT_SECRET in production
- [ ] Review CORS settings
- [ ] Validate all inputs
- [ ] Hash passwords (bcrypt)
- [ ] Use HTTPS in production
- [ ] Enable rate limiting

## 📝 Git Workflow

```bash
# Create feature branch
git checkout -b feature/description

# Commit using Conventional Commits
git commit -m "feat(module): description"

# Push to remote
git push origin feature/description

# Create Pull Request on GitHub
# Wait for CI/CD to pass
# Ask for review
# Merge after approval
```

### Conventional Commits Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types**: feat, fix, docs, style, refactor, perf, test, chore

**Scopes**: auth, users, database, config, common, web, docker

**Example**:
```
feat(auth): implement jwt refresh token

Implement refresh token rotation to improve security.
Added refresh endpoint and updated jwt strategy.

Closes #123
```

## 🔗 Important URLs (Local)

- **Frontend**: http://localhost:3001
- **Backend API**: http://localhost:3000
- **API Docs**: http://localhost:3000/api/docs
- **RabbitMQ** (future): http://localhost:15672
- **Redis** (future): http://localhost:6379

## 📂 Adding New Features

### Backend Module
```bash
# 1. Create feature directory
mkdir -p apps/api/src/modules/feature-name/{dto,services,entities}

# 2. Create module file
# src/modules/feature-name/feature-name.module.ts

# 3. Create controller
# src/modules/feature-name/feature-name.controller.ts

# 4. Create service
# src/modules/feature-name/services/feature-name.service.ts

# 5. Create DTOs
# src/modules/feature-name/dto/create-feature.dto.ts
# src/modules/feature-name/dto/update-feature.dto.ts

# 6. Add to app.module.ts
# Import FeatureNameModule

# 7. Create tests
# apps/api/test/feature-name.spec.ts
```

### Frontend Component
```bash
# 1. Create component directory
mkdir -p apps/web/src/components/FeatureName

# 2. Create component files
# apps/web/src/components/FeatureName/FeatureName.tsx
# apps/web/src/components/FeatureName/FeatureName.spec.tsx
# apps/web/src/components/FeatureName/index.ts

# 3. Create page if needed
# apps/web/src/pages/FeatureNamePage.tsx

# 4. Add to router
# Update apps/web/src/router.tsx
```

## 🧪 Testing Template

### Backend (Jest)
```typescript
import { Test } from '@nestjs/testing';
import { MyService } from './my.service';

describe('MyService', () => {
  let service: MyService;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [MyService],
    }).compile();

    service = module.get<MyService>(MyService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
```

### Frontend (Vitest)
```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import MyComponent from './MyComponent';

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText(/expected text/i)).toBeInTheDocument();
  });
});
```

## 🐛 Debugging

### Backend
```bash
# Run with debugger
node --inspect-brk -r tsconfig-paths/register -r ts-node/register dist/main.js

# In Chrome: chrome://inspect
```

### Frontend
```bash
# React DevTools browser extension
# Vite source maps enabled by default
# Check Application tab in DevTools
```

## 📦 Dependency Management

```bash
# Add package (automatically to correct workspace)
pnpm --filter=api add lodash
pnpm --filter=web add react-query

# Remove package
pnpm --filter=api remove old-package

# Update dependencies
pnpm update

# Check for vulnerabilities
pnpm audit
```

## 🔄 CI/CD Status

### Check GitHub Actions
```bash
# View workflow runs: https://github.com/[owner]/repo/actions

# Manual trigger:
# Push to main/develop branch
# Create Pull Request
# Workflows run automatically
```

### Local CI/CD Validation
```bash
# Simulate CI/CD locally
pnpm lint      # ESLint
pnpm type-check # TypeScript
pnpm test      # Jest + Vitest
pnpm build     # Compile

# All must pass before pushing
```

## 💡 Pro Tips

1. **Use pnpm**: It's faster and more secure than npm/yarn
   ```bash
   pnpm add <package>  # Always use pnpm in this project
   ```

2. **Workspace filtering**: Run commands in specific workspaces
   ```bash
   pnpm --filter=api run build      # Only backend
   pnpm --filter=web run dev        # Only frontend
   ```

3. **Watch mode**: Perfect for development
   ```bash
   pnpm test:api -- --watch        # Auto-rerun on changes
   ```

4. **Docker**: Use for consistency
   ```bash
   pnpm docker:up                  # Full stack locally
   ```

5. **Environment variables**: Create `.env.local` for local overrides
   ```bash
   cp apps/api/.env.example apps/api/.env
   # Edit values
   ```

## 🚀 Deployment Checklist

- [ ] All tests passing
- [ ] Code linted and formatted
- [ ] TypeScript compiles without errors
- [ ] Environment variables set correctly
- [ ] Database migrations applied
- [ ] Docker images built successfully
- [ ] GitHub Actions workflows green
- [ ] PR reviewed and approved
- [ ] Merge to main branch
- [ ] Monitor deployment

## 📞 Troubleshooting

### Dependencies not installing
```bash
pnpm clean || true
rm -rf node_modules
pnpm install
```

### Port already in use
```bash
# Find process using port 3000
lsof -i :3000           # macOS/Linux
netstat -ano | grep 3000 # Windows

# Kill process
kill -9 <PID>           # macOS/Linux
taskkill /PID <PID> /F  # Windows
```

### Database connection error
- Check `.env` file has correct credentials
- Ensure PostgreSQL is running: `docker-compose up postgres`
- Verify connection string in TypeORM config

### Tests failing
```bash
# Clear Jest cache
pnpm test:api -- --clearCache

# Run with verbose output
pnpm test:api -- --verbose
```

## 📚 Documentation

- **Full README**: [README.md](README.md)
- **Contributing Guide**: [CONTRIBUTING.md](CONTRIBUTING.md)
- **GitHub Checklist**: [GITHUB_CHECKLIST.md](GITHUB_CHECKLIST.md)
- **Restructuring Summary**: [RESTRUCTURING_SUMMARY.md](RESTRUCTURING_SUMMARY.md)

## 🎯 Key Files to Know

| File | Purpose |
|------|---------|
| `package.json` (root) | Monorepo scripts |
| `pnpm-workspace.yaml` | Workspace config |
| `apps/api/src/main.ts` | Backend entry point |
| `apps/web/src/main.tsx` | Frontend entry point |
| `docker-compose.yml` | Local stack |
| `.github/workflows/*.yml` | CI/CD pipelines |
| `.env.example` | Environment template |

---

**Version**: 1.0.0  
**Last Updated**: Dezembro 2024  
**Status**: ✅ Ready for GitHub
