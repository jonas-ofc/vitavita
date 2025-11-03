# Development Setup Guide

## 📋 **Prerequisites Check**

Before we start, let's verify your development environment:

### **Required Software**
- **Node.js**: Version 18.17 or higher (Next.js 14 requirement)
- **npm**: Usually comes with Node.js (alternative: pnpm, yarn)
- **Git**: For version control and GitHub integration
- **PostgreSQL**: Database server (we'll set this up)
- **Code Editor**: VS Code recommended (with extensions)

## 🔍 **Environment Verification**

Run these commands to check your current setup:

```bash
# Check Node.js version (should be 18.17+)
node --version

# Check npm version
npm --version

# Check Git installation
git --version

# Check if PostgreSQL is installed
psql --version
```

**Expected Output:**
- Node.js: `v18.17.0` or higher
- npm: `9.0.0` or higher  
- Git: `2.30.0` or higher
- PostgreSQL: `14.0` or higher

## 📦 **Installation Guide**

### **1. Node.js Installation (if needed)**

#### **Option A: Using Node Version Manager (Recommended)**
```bash
# Install nvm (Linux/macOS)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Restart terminal or source profile
source ~/.bashrc

# Install and use Node.js 18
nvm install 18
nvm use 18
nvm alias default 18
```

#### **Option B: Direct Download**
- Visit [nodejs.org](https://nodejs.org/)
- Download LTS version (18.x or higher)
- Follow installation instructions for your OS

### **2. PostgreSQL Installation**

#### **Ubuntu/Debian**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

#### **macOS (using Homebrew)**
```bash
brew install postgresql
brew services start postgresql
```

#### **Windows**
- Download from [postgresql.org](https://www.postgresql.org/download/windows/)
- Run installer and follow setup wizard

### **3. Database Setup**
```bash
# Switch to postgres user (Linux/macOS)
sudo -u postgres psql

# Create database and user
CREATE DATABASE personal_avatar_hub;
CREATE USER avatar_user WITH ENCRYPTED PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE personal_avatar_hub TO avatar_user;
\q
```

### **4. Git Configuration**
```bash
# Set your global Git identity
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Verify configuration
git config --global --list
```

## 🚀 **Project Initialization**

### **1. Create Next.js Project**
```bash
# Navigate to projects directory
cd /home/drrozzay/projects/personal-avatar-hub

# Initialize Next.js project with TypeScript and Tailwind
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

### **2. Install Additional Dependencies**
```bash
# Core dependencies
npm install prisma @prisma/client next-auth zod lucide-react

# Development dependencies
npm install -D @types/node prisma
```

### **3. Initialize Prisma**
```bash
# Initialize Prisma
npx prisma init

# This creates:
# - prisma/schema.prisma (database schema)
# - .env (environment variables)
```

### **4. Environment Configuration**
Create/update `.env.local` file:
```env
# Database
DATABASE_URL="postgresql://avatar_user:your_secure_password@localhost:5432/personal_avatar_hub"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-super-secret-key-here"

# File Upload
UPLOAD_DIR="./public/uploads"
MAX_FILE_SIZE="10485760" # 10MB in bytes
```

## 🛠 **Development Tools Setup**

### **VS Code Extensions (Recommended)**
```bash
# Install via command palette (Ctrl+Shift+P > Extensions: Install Extensions)
# Or install via terminal if you have 'code' command
code --install-extension bradlc.vscode-tailwindcss
code --install-extension prisma.prisma
code --install-extension ms-vscode.vscode-typescript-next
code --install-extension esbenp.prettier-vscode
code --install-extension dbaeumer.vscode-eslint
```

**Essential Extensions:**
- **Prisma**: Syntax highlighting for schema files
- **Tailwind CSS IntelliSense**: Autocomplete for CSS classes
- **TypeScript Importer**: Auto-import TypeScript modules
- **Prettier**: Code formatting
- **ESLint**: Code linting and error detection

### **VS Code Settings**
Create `.vscode/settings.json`:
```json
{
  "typescript.preferences.importModuleSpecifier": "relative",
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "emmet.includeLanguages": {
    "typescript": "html",
    "typescriptreact": "html"
  },
  "tailwindCSS.experimental.classRegex": [
    ["cva\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"],
    ["cx\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"]
  ]
}
```

## 🔧 **Project Structure Setup**

### **Create Directory Structure**
```bash
# Create main directories
mkdir -p src/{components,hooks,lib,types,styles}
mkdir -p src/components/{ui,avatar,goals,documents,dashboard}
mkdir -p src/lib/{services,validations}
mkdir -p docs
mkdir -p public/{avatars,icons}

# Create initial files
touch src/lib/auth.ts
touch src/lib/db.ts
touch src/lib/utils.ts
touch src/types/index.ts
```

## 🧪 **Verification Steps**

### **1. Start Development Server**
```bash
npm run dev
```
**Expected**: Server starts on `http://localhost:3000`

### **2. Test Database Connection**
```bash
npx prisma db push
npx prisma studio
```
**Expected**: Prisma Studio opens at `http://localhost:5555`

### **3. Verify TypeScript**
```bash
npx tsc --noEmit
```
**Expected**: No TypeScript errors

### **4. Test Build Process**
```bash
npm run build
```
**Expected**: Successful production build

## 🐛 **Common Issues & Solutions**

### **Node.js Version Issues**
```bash
# If you get Node.js version errors
nvm use 18
# or
nvm install node --reinstall-packages-from=node
```

### **PostgreSQL Connection Issues**
```bash
# Check if PostgreSQL is running
sudo systemctl status postgresql

# Restart PostgreSQL
sudo systemctl restart postgresql

# Test connection
psql -h localhost -U avatar_user -d personal_avatar_hub
```

### **Port Already in Use**
```bash
# Find and kill process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

### **Prisma Issues**
```bash
# Reset Prisma client
npx prisma generate

# Reset database (⚠️ removes all data)
npx prisma migrate reset
```

## ✅ **Setup Completion Checklist**

- [ ] Node.js 18+ installed and verified
- [ ] PostgreSQL installed and running
- [ ] Git configured with your identity
- [ ] Next.js project initialized
- [ ] Dependencies installed
- [ ] Prisma configured
- [ ] Environment variables set
- [ ] VS Code extensions installed
- [ ] Development server runs successfully
- [ ] Database connection works
- [ ] TypeScript compiles without errors

## 🔄 **Next Steps**

Once setup is complete:
1. **Initialize Git Repository**: Set up version control
2. **Create GitHub Repository**: Push to remote
3. **Set up Database Schema**: Define initial Prisma models
4. **Build Authentication**: Implement user registration/login
5. **Create Basic Dashboard**: Start with layout components

---

**Need help with any step? Check the troubleshooting section or refer to our `DEVELOPMENT_PROCESS.md` for coding guidelines.**