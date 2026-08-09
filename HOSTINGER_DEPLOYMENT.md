# Complete Hostinger Deployment Guide for Crackers Store

This guide details how to deploy your Laravel + React Crackers application to **Hostinger Shared Hosting** or **Hostinger VPS**.

---

## 🚀 Step 1: Pre-Deployment Build (Local Machine)

Before uploading code to Hostinger, compile the React frontend bundle locally:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies if needed
npm install

# Build compiled production assets
npm run build
```

> **Note**: `npm run build` generates optimized assets inside `backend/public/build/` and prepares `react.blade.php`.

---

## 📁 Step 2: Upload Files to Hostinger

1. Log in to **Hostinger hPanel** (`https://hpanel.hostinger.com`).
2. Open **File Manager** for your domain or connect via **Git / SSH / FTP**.
3. Upload all files from your project root into `public_html/`.

---

## ⚙️ Step 3: Web Root Configuration (Recommended)

### Option A: Set Document Root in Hostinger hPanel (Best Practice)
1. In **Hostinger hPanel**, go to **Websites** -> **Dashboard** -> **General Info**.
2. Click **Document Root** edit icon.
3. Change Document Root from `public_html` to `public_html/backend/public`.
4. Click **Save**.

### Option B: Use Root `.htaccess` (If Document Root cannot be changed)
If your Hostinger plan does not allow changing Document Root, the included root `.htaccess` will automatically rewrite web traffic to `backend/public/index.php`.

---

## 🗄️ Step 4: Setup Database on Hostinger

1. In hPanel, go to **Databases** -> **Management**.
2. Create a new MySQL Database and Database User:
   - **Database Name**: `u123456789_crackers`
   - **Username**: `u123456789_user`
   - **Password**: `YourStrongPassword123!`
3. Edit `backend/.env` on Hostinger File Manager:

```env
APP_NAME="Sivakasi Crackers"
APP_ENV=production
APP_DEBUG=false
APP_URL=https://yourdomain.com

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=u123456789_crackers
DB_USERNAME=u123456789_user
DB_PASSWORD=YourStrongPassword123!
```

---

## 🔑 Step 5: Folder Permissions & Storage Setup

1. In Hostinger File Manager, ensure the following folders have **775** (or **777**) permissions:
   - `backend/storage`
   - `backend/bootstrap/cache`
   - `backend/public/uploads`

---

## ⚡ Step 6: Database Migrations & Initial Setup

Run migrations using SSH or PHP script:

### Using SSH Terminal (in hPanel -> Advanced -> SSH Access):
```bash
cd public_html/backend
php artisan migrate --force
php artisan db:seed --force
```

### Or using PHP Script Fallback:
Access `https://yourdomain.com/api/admin/setup` (if configured) or import database via phpMyAdmin.

---

## ✅ Deployment Completed!
Your Sivakasi Fireworks storefront is now live on Hostinger at `https://yourdomain.com`.
