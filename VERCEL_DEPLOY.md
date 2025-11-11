# 🚀 HƯỚNG DẪN DEPLOY LÊN VERCEL - CHI TIẾT

## BƯỚC 1: TẠO GITHUB REPOSITORY

### 1.1. Vào GitHub
- Truy cập: https://github.com
- Đăng nhập tài khoản của bạn

### 1.2. Tạo Repository Mới
- Click nút **"New"** (hoặc **"+"** góc trên phải → **"New repository"**)
- Điền thông tin:
  - **Repository name:** `bottu-website` (hoặc tên bạn muốn)
  - **Description:** "Bottu.ai - AI & Automation Platform"
  - **Visibility:** Private (hoặc Public nếu bạn muốn)
  - ❌ KHÔNG tick "Initialize with README" (vì đã có code rồi)
- Click **"Create repository"**

### 1.3. Copy Repository URL
Sau khi tạo xong, GitHub sẽ hiển thị URL, ví dụ:
```
https://github.com/YOUR_USERNAME/bottu-website.git
```
Copy URL này!

---

## BƯỚC 2: PUSH CODE LÊN GITHUB

### 2.1. Download Code Từ Server (NẾU BẠN CHƯA CÓ Ở MÁY LOCAL)

**Cách 1: Dùng FTP/SFTP**
- Dùng FileZilla hoặc WinSCP
- Kết nối đến server vinatech.pl
- Download folder: `/home/royalfas/domains/vinatech.pl/public_html/bottu-website/`
- Lưu vào máy local

**Cách 2: Dùng SSH (nếu có quyền)**
```bash
# Trên máy local
scp -r royalfas@vinatech.pl:/home/royalfas/domains/vinatech.pl/public_html/bottu-website/ ./
```

**Cách 3: Tạo ZIP trên server**
```bash
# Trên server (nếu bạn có SSH access)
cd /home/royalfas/domains/vinatech.pl/public_html/
zip -r bottu-website.zip bottu-website/

# Sau đó download file .zip qua FTP
```

### 2.2. Mở Terminal/Command Prompt Trên Máy Local

**Windows:**
- Mở Command Prompt hoặc PowerShell
- Hoặc dùng Git Bash (tải tại: https://git-scm.com/)

**Mac/Linux:**
- Mở Terminal

### 2.3. Navigate Vào Folder

```bash
cd path/to/bottu-website
# Ví dụ: cd C:\Users\YourName\Desktop\bottu-website
```

### 2.4. Push Code Lên GitHub

```bash
# 1. Initialize Git
git init

# 2. Add all files
git add .

# 3. Commit
git commit -m "Initial commit: Bottu.ai website"

# 4. Set main branch
git branch -M main

# 5. Add remote (THAY YOUR_USERNAME và YOUR_REPO bằng của bạn)
git remote add origin https://github.com/YOUR_USERNAME/bottu-website.git

# 6. Push to GitHub
git push -u origin main
```

**Nếu hỏi username/password:**
- Username: Tên GitHub của bạn
- Password: Dùng **Personal Access Token** (không phải password)
  - Tạo token tại: https://github.com/settings/tokens
  - Click "Generate new token (classic)"
  - Chọn scopes: `repo` (đủ rồi)
  - Copy token và dùng làm password

✅ **Xong Bước 2!** Code đã lên GitHub!

---

## BƯỚC 3: DEPLOY LÊN VERCEL

### 3.1. Tạo Tài Khoản Vercel

- Truy cập: https://vercel.com
- Click **"Sign Up"**
- Chọn **"Continue with GitHub"** (dễ nhất)
- Authorize Vercel truy cập GitHub
- ✅ Xong! Tài khoản được tạo tự động

### 3.2. Import Project

1. Vào Vercel Dashboard: https://vercel.com/dashboard
2. Click **"Add New..."** → **"Project"**
3. Chọn **"Import Git Repository"**
4. Tìm repository `bottu-website` trong danh sách
5. Click **"Import"**

### 3.3. Configure Project

Vercel sẽ tự động detect Next.js. Kiểm tra:

- **Framework Preset:** Next.js ✅ (tự động)
- **Root Directory:** `./` ✅
- **Build Command:** `npm run build` ✅
- **Output Directory:** `.next` ✅
- **Install Command:** `npm install` ✅

👉 Không cần sửa gì, để mặc định!

### 3.4. Environment Variables

Click **"Environment Variables"** (nếu cần):

```env
NEXT_PUBLIC_SITE_URL=https://vinatech.pl

# Optional - Contact Form
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_TO=hello@bottu.ai

# Optional - Telegram
TELEGRAM_BOT_TOKEN=your-bot-token
TELEGRAM_CHAT_ID=your-chat-id

# Optional - Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

**LƯU Ý:** Chỉ thêm nếu bạn muốn contact form hoạt động ngay. Có thể thêm sau!

### 3.5. Deploy!

- Click nút **"Deploy"** màu xanh
- Đợi 2-3 phút
- ✅ **DONE!** Website đã live!

Vercel sẽ cho bạn URL tạm thời:
```
https://bottu-website-abc123.vercel.app
```

👉 Mở URL này để xem website!

---

## BƯỚC 4: GẮN DOMAIN VINATECH.PL

### 4.1. Thêm Domain Trong Vercel

1. Vào project trong Vercel Dashboard
2. Click tab **"Settings"**
3. Click **"Domains"** ở sidebar
4. Nhập domain: `vinatech.pl`
5. Click **"Add"**

Vercel sẽ yêu cầu bạn config DNS.

### 4.2. Config DNS

Vercel sẽ hiển thị 2 loại records cần thêm:

**Option A: A Record (Recommended)**
```
Type: A
Name: @ (or leave blank for root domain)
Value: 76.76.21.21
```

**Thêm cho www:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

**Option B: CNAME (nếu server không hỗ trợ A record cho root)**
```
Type: CNAME
Name: @
Value: cname.vercel-dns.com
```

### 4.3. Cập Nhật DNS Ở Nhà Cung Cấp Domain

**Nếu domain ở CloudFlare:**
1. Login CloudFlare
2. Chọn domain `vinatech.pl`
3. Vào **DNS** → **Records**
4. Xóa các A records cũ của `vinatech.pl`
5. Thêm records mới từ Vercel
6. ✅ Save

**Nếu domain ở GoDaddy/Namecheap/khác:**
1. Login vào tài khoản domain
2. Tìm DNS Management
3. Xóa A records cũ
4. Thêm records mới từ Vercel
5. ✅ Save

### 4.4. Đợi DNS Propagate

- Thường mất **5-15 phút**
- Có thể lên đến 24-48 giờ (hiếm)
- Kiểm tra: https://dnschecker.org

### 4.5. SSL Certificate

Vercel tự động tạo SSL certificate (HTTPS) miễn phí!
- Không cần làm gì thêm
- Sau khi DNS propagate, SSL sẽ active tự động
- ✅ Website sẽ có HTTPS!

---

## BƯỚC 5: TEST & VERIFY

### 5.1. Test Website

Mở các URL sau:

```
✅ https://vinatech.pl
✅ https://www.vinatech.pl
✅ https://vinatech.pl/vi
✅ https://vinatech.pl/pl
✅ https://vinatech.pl/en
✅ https://vinatech.pl/contact
```

### 5.2. Test Các Tính Năng

- [ ] Language switcher hoạt động
- [ ] Navigation menu (desktop + mobile)
- [ ] Contact form (nếu đã config email)
- [ ] Responsive design (mobile/tablet)
- [ ] All pages load correctly

### 5.3. Monitor

Vercel Dashboard sẽ hiển thị:
- Real-time analytics
- Page views
- Deployment logs
- Errors (nếu có)

---

## 🎉 XONG! WEBSITE ĐÃ LIVE!

Website của bạn giờ đã hoạt động tại:
- ✅ https://vinatech.pl
- ✅ Hỗ trợ 6 ngôn ngữ
- ✅ HTTPS tự động
- ✅ Global CDN (nhanh trên toàn thế giới)
- ✅ Auto-deploy khi push code mới

---

## 🔄 CẬP NHẬT WEBSITE SAU NÀY

Muốn sửa website? Rất đơn giản:

```bash
# 1. Sửa code trên máy local
# 2. Push lên GitHub

git add .
git commit -m "Update: your changes"
git push

# 3. Vercel tự động deploy! (1-2 phút)
# ✅ Website updated!
```

---

## 💰 CHI PHÍ

- **Vercel Free Tier:**
  - ✅ Unlimited websites
  - ✅ 100 GB bandwidth/month
  - ✅ Automatic HTTPS
  - ✅ Global CDN
  - ✅ Auto-deploy from Git
  - ✅ **$0/month** (MIỄN PHÍ)

Đủ cho website doanh nghiệp nhỏ! Nếu traffic lớn sau này, có thể nâng cấp.

---

## 🆘 TROUBLESHOOTING

### Build Failed?
- Check Build Logs trong Vercel Dashboard
- Thường là thiếu environment variables
- Liên hệ: https://vercel.com/support

### Domain Không Hoạt Động?
1. Kiểm tra DNS records đúng chưa
2. Đợi DNS propagate (5-15 phút)
3. Check: https://dnschecker.org

### Contact Form Không Hoạt Động?
- Cần config environment variables trong Vercel
- Settings → Environment Variables → Add các biến EMAIL_* và TELEGRAM_*
- Redeploy sau khi thêm

---

## 📞 HỖ TRỢ

- **Vercel Docs:** https://vercel.com/docs
- **Vercel Support:** https://vercel.com/support
- **Email:** dev@bottu.ai

---

**🎉 CHÚC MỪNG! WEBSITE ĐÃ LIVE! 🚀**
