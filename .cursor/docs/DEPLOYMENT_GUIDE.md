# Documentation Deployment Guide

This guide walks you through setting up and deploying the documentation to Vercel with GitHub Actions CI/CD.

## Prerequisites

- GitHub account with repository access
- Vercel account (free tier works fine)
- Node.js 18+ installed locally

## Step 1: Vercel Setup

### 1.1 Create Vercel Project

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import your repository (`zkp-documents`)
5. Select "Docusaurus" as framework
6. Set Root Directory to `docs-website`
7. Click Deploy

### 1.2 Get Vercel Credentials

1. Go to [Vercel Settings → Account](https://vercel.com/account)
2. Find **Auth Tokens** section
3. Create new token: Label it `GitHub Actions`
4. Copy the token

1. Go to [Vercel Settings → Teams](https://vercel.com/dashboard/settings/organization)
2. Find your Organization ID (ORG_ID)
3. Note your Project ID from project settings

## Step 2: GitHub Secrets Configuration

### 2.1 Add Secrets to Repository

1. Go to GitHub repository → **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**

Add these secrets:

| Secret Name | Value | Where to Find |
|-------------|-------|---------------|
| `VERCEL_TOKEN` | Your auth token | Vercel Account Settings |
| `VERCEL_ORG_ID` | Organization ID | Vercel Organization Settings |
| `VERCEL_PROJECT_ID` | Project ID | Vercel Project Settings |

### 2.2 Verify Secrets

```bash
# List secrets (they should be *** when viewed)
# Go to Settings → Secrets in GitHub to verify
```

## Step 3: Configure GitHub Branch Protection

To enforce PR approval before deployment:

1. Go to repository **Settings** → **Branches**
2. Click **Add rule** under "Branch protection rules"
3. Set Branch name pattern to `main`
4. Enable:
   - ✅ "Require a pull request before merging"
   - ✅ "Require 1 approval" (or more)
   - ✅ "Dismiss stale pull request approvals"
   - ✅ "Require status checks to pass before merging"
     - Select "build" workflow
     - Select "test" workflow

## Step 4: Deploy Workflow

### Workflow Triggers

The CI/CD pipeline deploys automatically:

```
On Push to main:
├─ Build docs
├─ Run tests
├─ Deploy to Vercel (if successful)
└─ Post deployment comment

On Pull Request:
├─ Build docs
├─ Run tests
└─ Comment result on PR
```

### Manual Testing

Test locally before pushing:

```bash
cd docs-website
npm install
npm run build
npm run serve
```

Visit `http://localhost:3000` to preview.

## Step 5: Making Changes

### Adding Content

1. Create branch: `git checkout -b feature/add-topic`
2. Add content to `learning-materials/`, `slides/`, or `resources/`
3. Commit: `git commit -m "Add: Topic title and description"`
4. Push: `git push origin feature/add-topic`
5. Create Pull Request on GitHub
6. GitHub Actions runs tests
7. Team reviews and approves
8. Merge to `main`
9. GitHub Actions auto-deploys ✅

### Example: Adding New Article

```bash
# 1. Create article folder
mkdir -p learning-materials/articles/new-topic

# 2. Create README.md with content
echo "# New Topic..." > learning-materials/articles/new-topic/README.md

# 3. Commit and push
git add learning-materials/
git commit -m "Add: New topic article"
git push origin feature/new-topic

# 4. Create PR and get approval
# 5. Merge automatically deploys
```

## Step 6: Monitoring Deployment

### Check Deployment Status

**In GitHub:**
- Go to repository → **Actions**
- View workflow runs
- Click on workflow to see details

**In Vercel:**
- Go to Vercel dashboard
- Click on project
- View deployment history
- See build logs

### View Live Site

After merge, site updates at:
```
https://your-project.vercel.app
```

## Troubleshooting

### Build Fails

**Check logs:**
1. GitHub Actions → Latest workflow run → Logs
2. Look for error messages
3. Common issues:
   - Missing dependencies: Run `npm install` locally
   - Markdown syntax: Check `.markdownlint.yaml`
   - Missing files: Verify file paths are correct

**Fix and retry:**
```bash
# Fix locally
npm run build

# If successful, push again
git push origin feature/branch
```

### Deploy Doesn't Run

**Check:**
1. Secrets configured correctly?
2. Branch protection rules set?
3. Build status passing?

**Verify secrets:**
```bash
# In GitHub Actions logs, verify secrets are read
```

### Site Not Updated After Merge

**Common causes:**
1. Cached version - Hard refresh browser (Cmd+Shift+R)
2. DNS propagation - Wait 5-10 minutes
3. Check Vercel dashboard for failed deployment

## Environment Variables

If you need environment variables, add them in Vercel:

1. Vercel Dashboard → Project → Settings → Environment Variables
2. Add variable (e.g., `NEXT_PUBLIC_SITE_URL`)
3. GitHub Actions will use them automatically

## Custom Domain Setup

To use custom domain:

1. Vercel Dashboard → Project → Settings → Domains
2. Add your custom domain
3. Update DNS records (Vercel shows instructions)
4. Update `url` in `docusaurus.config.js`

## Local Development

### Setup

```bash
cd docs-website
npm install
npm run start
```

### Build Locally

```bash
npm run build
npm run serve
```

### Available Commands

```bash
npm start          # Start development server
npm run build      # Build for production
npm run serve      # Serve build locally
npm run clear      # Clear cache
npm run deploy     # Deploy to Vercel
```

## Git Workflow

### Creating PRs with Approval

1. **Create feature branch:**
   ```bash
   git checkout -b feature/my-feature
   ```

2. **Make changes and commit:**
   ```bash
   git add .
   git commit -m "Add: Description"
   ```

3. **Push branch:**
   ```bash
   git push origin feature/my-feature
   ```

4. **Open PR on GitHub:**
   - Go to repository → Click "Compare & pull request"
   - Fill in description
   - Assign reviewers
   - Wait for CI/CD checks to pass

5. **Get approval:**
   - Team members review
   - Request changes or approve
   - At least 1 approval required

6. **Merge:**
   - GitHub automatically deploys after merge ✅

## Performance Tips

- Keep markdown files focused
- Optimize images (under 100KB)
- Link to external resources instead of embedding large files
- Use relative paths for internal links

## Next Steps

1. ✅ Configure all secrets in GitHub
2. ✅ Set branch protection rules
3. ✅ Make test PR to verify workflow
4. ✅ Start adding documentation
5. ✅ Share site URL with team

## Support

For issues, check:
- [Docusaurus Docs](https://docusaurus.io)
- [Vercel Docs](https://vercel.com/docs)
- [GitHub Actions Docs](https://docs.github.com/en/actions)

---

**Your documentation is now set up for collaborative, automated deployment!**
