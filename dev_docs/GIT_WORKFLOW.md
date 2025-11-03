# Git Workflow & GitHub Integration

## 🌟 **GitFlow Strategy**

We'll use a structured Git workflow to maintain clean, organized code with proper collaboration practices.

### **Branch Structure**

```
main (production-ready code)
├── develop (integration branch)
    ├── feature/avatar-customization
    ├── feature/goal-tracking
    ├── feature/document-upload
    ├── feature/authentication
    └── hotfix/critical-bug-fix
```

### **Branch Types**

#### **Main Branch** (`main`)
- **Purpose**: Production-ready, stable code
- **Protection**: Never commit directly
- **Deployment**: Automatically deploys to production
- **Merges**: Only from `develop` or `hotfix/*` branches

#### **Develop Branch** (`develop`)
- **Purpose**: Integration branch for features
- **Testing**: All features tested together
- **Merges**: From `feature/*` branches via PR
- **Regular**: Merge to `main` for releases

#### **Feature Branches** (`feature/feature-name`)
- **Purpose**: Individual feature development
- **Naming**: `feature/avatar-system`, `feature/goal-crud`
- **Lifetime**: Created from `develop`, merged back to `develop`
- **Scope**: One feature per branch

#### **Hotfix Branches** (`hotfix/issue-description`)
- **Purpose**: Critical production bug fixes
- **Urgency**: Can merge directly to `main`
- **Process**: Also merge back to `develop`

## 🚀 **Getting Started with Git**

### **1. Repository Initialization**
```bash
# Navigate to project directory
cd /home/drrozzay/projects/personal-avatar-hub

# Initialize Git repository
git init

# Create initial commit
git add .
git commit -m "feat: initial project setup with Next.js and TypeScript"

# Create develop branch
git checkout -b develop
```

### **2. GitHub Repository Setup**
```bash
# Create repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/personal-avatar-hub.git

# Push main branch
git push -u origin main

# Push develop branch
git push -u origin develop

# Set develop as default branch for new features
git symbolic-ref refs/remotes/origin/HEAD refs/remotes/origin/develop
```

### **3. Branch Protection Rules** (GitHub Settings)
- **Main Branch**: Require PR reviews, no direct pushes
- **Develop Branch**: Require PR reviews, require status checks
- **Delete Merged Branches**: Enable automatic cleanup

## 🔄 **Development Workflow**

### **Starting a New Feature**
```bash
# Ensure you're on develop and it's up to date
git checkout develop
git pull origin develop

# Create new feature branch
git checkout -b feature/avatar-customization

# Start coding...
# Make commits as you progress
```

### **Working on a Feature**
```bash
# Regular commits with descriptive messages
git add .
git commit -m "feat(avatar): add basic SVG avatar component"

git add src/components/avatar/AvatarCustomizer.tsx
git commit -m "feat(avatar): implement hair style selection"

# Push to remote regularly
git push -u origin feature/avatar-customization
```

### **Completing a Feature**
```bash
# Ensure feature is complete and tested
npm run build
npm run test

# Update from develop (handle any conflicts)
git checkout develop
git pull origin develop
git checkout feature/avatar-customization
git rebase develop

# Push updated feature branch
git push -f origin feature/avatar-customization

# Create Pull Request on GitHub
# After PR approval and merge, cleanup
git checkout develop
git pull origin develop
git branch -d feature/avatar-customization
```

## 📝 **Conventional Commits**

We use [Conventional Commits](https://www.conventionalcommits.org/) for clear, standardized commit messages.

### **Commit Message Format**
```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

### **Commit Types**

#### **Features & Changes**
- `feat`: New feature
- `fix`: Bug fix
- `refactor`: Code refactoring (no functional changes)
- `perf`: Performance improvement

#### **Documentation & Maintenance**
- `docs`: Documentation changes
- `style`: Code style changes (formatting, no logic changes)
- `test`: Adding or updating tests
- `chore`: Maintenance tasks (dependency updates, build changes)

#### **Breaking Changes**
- `feat!`: Breaking feature change
- `fix!`: Breaking bug fix
- Any type with `!` indicates breaking change

### **Scopes (Optional)**
- `avatar`: Avatar system
- `goals`: Goal management
- `docs`: Document management
- `auth`: Authentication
- `ui`: User interface components
- `api`: API endpoints
- `db`: Database changes

### **Examples**

#### **Good Commit Messages**
```bash
feat(avatar): add SVG-based avatar customization
fix(auth): resolve session timeout issue
docs: update API documentation for goal endpoints
refactor(ui): extract reusable Button component
test(goals): add unit tests for XP calculation
chore: update dependencies to latest versions
feat(api)!: change goal API response structure
```

#### **Bad Commit Messages**
```bash
fix stuff
update code
changes
WIP
asdf
Fixed bug
Added feature
```

## 🔍 **Pull Request Process**

### **Creating a Pull Request**

#### **1. PR Template** (`.github/pull_request_template.md`)
```markdown
## 📋 Description
Brief description of what this PR does

## 🎯 Type of Change
- [ ] New feature
- [ ] Bug fix
- [ ] Documentation update
- [ ] Refactoring
- [ ] Performance improvement
- [ ] Breaking change

## 🧪 Testing
- [ ] Tests added/updated
- [ ] Manual testing completed
- [ ] No breaking changes

## 📸 Screenshots (if applicable)
Add screenshots for UI changes

## 📝 Additional Notes
Any additional context or notes for reviewers
```

#### **2. PR Checklist**
Before creating PR:
- [ ] Code follows our style guidelines
- [ ] Functions are documented with JSDoc
- [ ] TypeScript types are properly defined
- [ ] No console.log statements in production code
- [ ] Error handling is implemented
- [ ] Component props have proper interfaces
- [ ] Responsive design is tested

### **Code Review Guidelines**

#### **For Authors**
- Write clear PR descriptions
- Keep PRs focused and small
- Respond to feedback promptly
- Test your changes thoroughly

#### **For Reviewers**
- Review for logic, not just style
- Check for security issues
- Verify error handling
- Test the changes locally
- Be constructive in feedback

## 🛠 **Useful Git Commands**

### **Branch Management**
```bash
# List all branches
git branch -a

# Switch to branch
git checkout branch-name

# Create and switch to new branch
git checkout -b feature/new-feature

# Delete local branch
git branch -d feature/completed-feature

# Delete remote branch
git push origin --delete feature/completed-feature
```

### **Staying Up to Date**
```bash
# Update develop branch
git checkout develop
git pull origin develop

# Rebase feature branch on latest develop
git checkout feature/my-feature
git rebase develop

# Interactive rebase to clean up commits
git rebase -i HEAD~3
```

### **Handling Conflicts**
```bash
# If rebase conflicts occur
# 1. Fix conflicts in files
# 2. Stage resolved files
git add .

# 3. Continue rebase
git rebase --continue

# Or abort if needed
git rebase --abort
```

### **Useful Shortcuts**
```bash
# Quick status
git status -s

# Staged changes
git diff --cached

# Last commit changes
git show

# Commit history (one line)
git log --oneline -10

# Find commits by message
git log --grep="avatar"
```

## 🔧 **Git Hooks Setup**

### **Pre-commit Hook** (`.husky/pre-commit`)
```bash
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"

# Run TypeScript check
npm run type-check

# Run linting
npm run lint

# Run tests
npm run test
```

### **Commit Message Hook** (`.husky/commit-msg`)
```bash
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"

# Validate commit message format
npx --no -- commitlint --edit $1
```

### **Installation**
```bash
# Install Husky for Git hooks
npm install -D husky @commitlint/cli @commitlint/config-conventional

# Initialize Husky
npx husky install

# Create hooks
npx husky add .husky/pre-commit "npm run lint && npm run type-check"
npx husky add .husky/commit-msg "npx --no -- commitlint --edit \$1"
```

## 📊 **Release Process**

### **Version Management**
- Use semantic versioning: `MAJOR.MINOR.PATCH`
- Tag releases: `v1.0.0`, `v1.1.0`, `v1.0.1`
- Generate changelogs from commit messages

### **Release Steps**
```bash
# 1. Ensure develop is ready
git checkout develop
git pull origin develop

# 2. Create release branch
git checkout -b release/v1.0.0

# 3. Update version and changelog
npm version minor

# 4. Test release candidate
npm run build
npm run test

# 5. Merge to main
git checkout main
git merge release/v1.0.0
git tag v1.0.0
git push origin main --tags

# 6. Merge back to develop
git checkout develop
git merge main
git push origin develop

# 7. Clean up
git branch -d release/v1.0.0
```

---

**This Git workflow ensures clean, traceable, and collaborative development. Follow these practices for professional-grade version control!**