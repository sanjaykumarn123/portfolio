# GitHub Pages Deployment Guide

## Resume Download Feature

The resume download button has been added to the Hero section. The resume file should be placed in the `public` folder as `SWE_Resume_Template.pdf`.

## GitHub Pages Deployment Steps

### 1. Create GitHub Repository

1. Go to [github.com](https://github.com) and log in
2. Click "New Repository"
3. Name it `portfolio` (or any name you prefer)
4. Make it **Public**
5. Click "Create repository"

### 2. Push Your Code

```bash
# Initialize git (if not done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial portfolio commit"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git

# Push to GitHub
git push -u origin main
```

### 3. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (in left sidebar)
3. Under **Source**, select **GitHub Actions**
4. The workflow file `.github/workflows/deploy.yml` is already configured

### 4. Configure Repository Settings

1. Go to **Settings** → **Actions** → **General**
2. Under **Workflow permissions**, select **Read and write permissions**
3. Click **Save**

### 5. Trigger Deployment

1. Go to **Actions** tab in your repository
2. Click on the **Deploy to GitHub Pages** workflow
3. Click **Run workflow** → **Run workflow**
4. Wait for the build to complete (2-3 minutes)

### 6. Access Your Site

Once deployed, your site will be available at:
```
https://YOUR_USERNAME.github.io/portfolio/
```

## Updating Your Portfolio

Whenever you push changes to the `main` branch:

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

The GitHub Actions workflow will automatically rebuild and deploy your site.

## Important Notes

- **Repository must be Public** for free GitHub Pages
- The `base: '/portfolio/'` in `vite.config.ts` matches your repository name
- If you rename the repository, update the `base` path in `vite.config.ts`
- The resume PDF is automatically included from the `public` folder

## Troubleshooting

### Build fails?
- Check the **Actions** tab for error logs
- Ensure `vite.config.ts` has correct `base` path
- Make sure all dependencies are in `package.json`

### Site shows 404?
- Verify GitHub Pages is enabled in Settings
- Check that repository name matches the base path
- Ensure the deployment completed successfully

### Images/assets not loading?
- Use relative paths: `/SWE_Resume_Template.pdf`
- All files in `public` folder are served at root

## Need Help?

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html#github-pages)
