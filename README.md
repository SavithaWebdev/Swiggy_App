# Project Setup Guide

## 1. Initialize a New React Application Using Parcel

Instead of using `npx create-react-app`, you can set up a React application manually with Parcel.

### Step 1: Create a New Project

```bash
mkdir my-project
cd my-project
npm init -y
```

### Step 2: Install Parcel

```bash
npm install -D parcel
```

### Step 3: Install React and React DOM

```bash
npm install react react-dom
```

### Step 4: Create Required Files

Create:

- `index.html`
- `src/index.js` (or `src/index.jsx`)

### Step 5: Start the Development Server

```bash
npx parcel index.html
```

Parcel will automatically start the development server and bundle your application.

---

## 2. Configure a Fresh Git Repository Locally

### Step 1: Create and Initialize the Repository

```bash
mkdir my-project
cd my-project
git init
```

### Step 2: Add a Remote Repository

```bash
git remote add origin <repository-url>
```

Example:

```bash
git remote add origin https://github.com/username/my-project.git
```

### Step 3: Rename the Default Branch to Main

```bash
git branch -M main
```

### Step 4: Verify the Remote Configuration

```bash
git remote -v
```

### Step 5: Commit and Push Your Code

```bash
git add .
git commit -m "Initial commit"
git push -u origin main
```

---

## Useful Git Commands

### Check Repository Status

```bash
git status
```

### View Configured Remotes

```bash
git remote -v
```

### Check Current Branch

```bash
git branch
```

### View Commit History

```bash
git log --oneline
```
