# Repository Migration Guide

This guide will help you migrate your individual course repositories into this monorepo while preserving git history.

## Migration Strategy

You have two options for migrating repositories:

### Option 1: Simple Copy (Recommended for Quick Setup)
This is the fastest approach - just copy files without preserving individual repo history.

### Option 2: Git Subtree (Preserves History)
This preserves each repository's commit history as a subdirectory.

---

## Option 1: Simple Copy Method

For each repository, follow these steps:

### Web Development Courses

```powershell
# WDD 130
git clone https://github.com/Nehiz/wdd130 temp-wdd130
Copy-Item -Path "temp-wdd130\*" -Destination "web-development\wdd130-intro-web-dev\" -Recurse -Exclude ".git"
Remove-Item -Recurse -Force temp-wdd130

# WDD 131
git clone https://github.com/Nehiz/wdd131 temp-wdd131
Copy-Item -Path "temp-wdd131\*" -Destination "web-development\wdd131-dynamic-web-fundamentals\" -Recurse -Exclude ".git"
Remove-Item -Recurse -Force temp-wdd131

# WDD 230
git clone https://github.com/Nehiz/wdd230 temp-wdd230
Copy-Item -Path "temp-wdd230\*" -Destination "web-development\wdd230-web-frontend-dev\" -Recurse -Exclude ".git"
Remove-Item -Recurse -Force temp-wdd230

# WDD 340 (both versions - merge into one folder)
git clone https://github.com/Nehiz/wdd340 temp-wdd340
git clone https://github.com/Nehiz/new-wdd340 temp-new-wdd340
Copy-Item -Path "temp-wdd340\*" -Destination "web-development\wdd340-backend-web-dev\version-1\" -Recurse -Exclude ".git"
Copy-Item -Path "temp-new-wdd340\*" -Destination "web-development\wdd340-backend-web-dev\version-2\" -Recurse -Exclude ".git"
Remove-Item -Recurse -Force temp-wdd340, temp-new-wdd340

# WDD 430
git clone https://github.com/Nehiz/wdd430-react-foundations temp-wdd430-react
git clone https://github.com/Nehiz/wdd430-team_05-group_project temp-wdd430-team
Copy-Item -Path "temp-wdd430-react\*" -Destination "web-development\wdd430-web-full-stack-dev\react-foundations\" -Recurse -Exclude ".git"
Copy-Item -Path "temp-wdd430-team\*" -Destination "web-development\wdd430-web-full-stack-dev\team-project\" -Recurse -Exclude ".git"
Remove-Item -Recurse -Force temp-wdd430-react, temp-wdd430-team
```

### Software Engineering Courses

```powershell
# CSE 210
git clone https://github.com/Nehiz/cse210-hw temp-cse210
Copy-Item -Path "temp-cse210\*" -Destination "software-engineering\cse210-programming-with-classes\" -Recurse -Exclude ".git"
Remove-Item -Recurse -Force temp-cse210

# CSE 212
git clone https://github.com/Nehiz/cse212-datastructures temp-cse212
Copy-Item -Path "temp-cse212\*" -Destination "software-engineering\cse212-data-structures\" -Recurse -Exclude ".git"
Remove-Item -Recurse -Force temp-cse212

# CSE 270
git clone https://github.com/Nehiz/cse270-teton temp-cse270
Copy-Item -Path "temp-cse270\*" -Destination "software-engineering\cse270-teton-project\" -Recurse -Exclude ".git"
Remove-Item -Recurse -Force temp-cse270

# CSE 341 (merge all versions)
git clone https://github.com/Nehiz/cse341-node temp-cse341-node
git clone https://github.com/Nehiz/cse341-project1 temp-cse341-project1
git clone https://github.com/Nehiz/CSE341-SPRING25 temp-cse341-spring
Copy-Item -Path "temp-cse341-node\*" -Destination "software-engineering\cse341-web-services\node-basics\" -Recurse -Exclude ".git"
Copy-Item -Path "temp-cse341-project1\*" -Destination "software-engineering\cse341-web-services\project-1\" -Recurse -Exclude ".git"
Copy-Item -Path "temp-cse341-spring\*" -Destination "software-engineering\cse341-web-services\spring-2025\" -Recurse -Exclude ".git"
Remove-Item -Recurse -Force temp-cse341-node, temp-cse341-project1, temp-cse341-spring
```

### Additional Projects

```powershell
# Contacts API
git clone https://github.com/Nehiz/contacts-api temp-contacts
Copy-Item -Path "temp-contacts\*" -Destination "projects\contacts-api\" -Recurse -Exclude ".git"
Remove-Item -Recurse -Force temp-contacts

# Final Project
git clone https://github.com/Nehiz/my-final-project temp-final
Copy-Item -Path "temp-final\*" -Destination "projects\final-project\" -Recurse -Exclude ".git"
Remove-Item -Recurse -Force temp-final
```

### Commit and Push

```powershell
git add .
git commit -m "Migrate all BYU coursework to monorepo"
git push origin main
```

---

## Option 2: Git Subtree Method (Preserves History)

If you want to preserve the commit history of each repository:

```powershell
# Example for one repository
git subtree add --prefix=web-development/wdd130-intro-web-dev https://github.com/Nehiz/wdd130 main --squash

# Repeat for each repository with appropriate paths
```

**Note**: This method is more complex and may create a very large git history.

---

## After Migration

### 1. Archive Old Repositories

Don't delete immediately! Archive them on GitHub:
- Go to each repository's Settings
- Scroll to "Danger Zone"
- Click "Archive this repository"

This keeps them visible but read-only, showing they've been consolidated.

### 2. Add Archive Notice

For each archived repo, update the README with:

```markdown
# ⚠️ This repository has been archived

This project has been moved to the [BYU-Pathway Coursework Monorepo](https://github.com/Nehiz/byu-pathway-coursework).

Please visit the monorepo for the most up-to-date version and better organization of all my BYU coursework.
```

### 3. Pin the Monorepo

On your GitHub profile:
- Go to your profile page
- Click "Customize your pins"
- Pin the `byu-pathway-coursework` repository

---

## Repositories to Keep Separate

These should remain as individual repositories:
- ✅ US-weather-energy-analysis
- ✅ smart-homework-assistant
- ✅ book-library-api

## Repositories to Delete (After Migration)

These can be safely deleted after archiving:
- Nehiz, Nehis (profile repos)
- skills-introduction-to-github (tutorial)
- nextjs-dashboard (tutorial)
- react-todo-list (basic tutorial)
- FREE-openai-api-keys (fork)
- recur-scan (fork)
- Test-functions (old test file)
