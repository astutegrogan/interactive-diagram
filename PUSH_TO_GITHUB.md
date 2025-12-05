# Push to GitHub - Instructions

Your code is ready to push! Follow these steps:

## Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `interactive-diagram` (or your choice)
3. Description: "Interactive diagram builder with React and Vite"
4. Choose Public or Private
5. **DO NOT** check "Add a README file" (we already have one)
6. Click "Create repository"

## Step 2: Push Your Code

After creating the repo, GitHub will show you commands. Use these:

```bash
git remote add origin https://github.com/YOUR_USERNAME/interactive-diagram.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Alternative: If you already have the repo URL

Just run:
```bash
git remote add origin YOUR_REPO_URL
git push -u origin main
```

## After Pushing

Once pushed, you can:
- Share the GitHub URL with your colleague
- Deploy to Netlify/Vercel by connecting the GitHub repo
- Use CodeSandbox by importing from GitHub

