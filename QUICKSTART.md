# Quick Start Guide

Get the Physical AI & Humanoid Robotics textbook running locally in 5 minutes.

## Prerequisites Check

Before starting, verify you have:

```bash
# Check Node.js version (should be 20.0.0+)
node --version

# Check npm version
npm --version

# Check Git
git --version
```

If any of these are missing, install them from:
- Node.js: https://nodejs.org/
- Git: https://git-scm.com/

## Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/physical-ai-humanoid-robotics.git
cd physical-ai-humanoid-robotics
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including Docusaurus, React, TypeScript, and development tools.

### 3. Start Development Server

```bash
npm start
```

The site will automatically open at `http://localhost:3000`.

You should see:
- Homepage with curriculum overview
- Navigation menu with course modules
- Search functionality
- Dark/light mode toggle

## Verify Installation

Test that everything works:

1. **Navigate to Week 1**: Click "Week 1-2: ROS 2 Fundamentals" in the sidebar
2. **Search**: Try searching for "ROS 2" in the search bar
3. **Dark Mode**: Toggle dark mode using the moon/sun icon
4. **Hot Reload**: Edit `docs/intro.md` and watch changes appear instantly

## Common Issues

### Port Already in Use

If port 3000 is busy:
```bash
PORT=3001 npm start
```

### Node Version Error

Upgrade Node.js to 20.0.0 or higher:
```bash
nvm install 20
nvm use 20
```

### Module Not Found

Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors

Run type checking:
```bash
npm run typecheck
```

## Next Steps

Once the site is running:

1. **Explore the Curriculum**: Navigate through the weekly modules
2. **Try Exercises**: Check out the hands-on exercises in `/exercises`
3. **Read the Spec**: Review `/specs/001-ai-humanoid-textbook/spec.md` for details
4. **Customize**: Modify `docusaurus.config.ts` to personalize the site

## Building for Production

To create a production build:

```bash
# Build static files
npm run build

# Preview production build
npm run serve
```

The build output will be in the `/build` directory.

## Development Workflow

### Making Changes

1. Edit content in `docs/` folder (Markdown/MDX files)
2. Changes appear instantly with hot reload
3. Commit changes to Git
4. Push to GitHub

### Adding New Pages

```bash
# Create a new page
touch docs/my-new-page.md

# Add frontmatter
---
id: my-new-page
title: My New Page
---

# Content here...
```

### Adding to Sidebar

Edit `sidebars.ts` to add your page to navigation.

## Getting Help

- 📖 [Full Documentation](README.md)
- 💬 [Discord Community](https://discord.gg/your-invite)
- 🐛 [Report Issues](https://github.com/your-org/issues)

## What's Next?

- **Week 1**: Start with [ROS 2 Fundamentals](http://localhost:3000/week-01-ros2-fundamentals)
- **Exercises**: Try [Week 1 Exercises](http://localhost:3000/exercises/week-01)
- **Reference**: Browse [API Reference](http://localhost:3000/reference)

---

Happy Learning! 🚀
