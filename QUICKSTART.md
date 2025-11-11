# ⚡ QUICK START - 1-2-3 DEPLOY!

## 🎯 3 BƯỚC ĐƠN GIẢN

### BƯỚC 1: DOWNLOAD CODE (2 phút)

**Download folder này về máy local:**

```
/home/royalfas/domains/vinatech.pl/public_html/bottu-website/
```

**Cách download:**
- **FTP/SFTP:** Dùng FileZilla hoặc WinSCP
- **cPanel:** File Manager → Select folder → Download
- **ZIP:** Tạo file zip trên server rồi download

---

### BƯỚC 2: CHẠY SCRIPT TỰ ĐỘNG (5 phút)

**Trên Windows:**
```cmd
double-click: deploy.bat
```

**Trên Mac/Linux:**
```bash
chmod +x deploy.sh
./deploy.sh
```

Script sẽ tự động:
- ✅ Initialize Git
- ✅ Push code lên GitHub
- ✅ Hướng dẫn deploy Vercel
- ✅ Hướng dẫn config domain

**Chỉ cần follow instructions trên màn hình!**

---

### BƯỚC 3: XONG! ✓

Website live tại: https://vinatech.pl

---

## 📋 CHUẨN BỊ TRƯỚC KHI CHẠY

### Cần có:
- [ ] Git installed (download: https://git-scm.com)
- [ ] GitHub account (đăng ký: https://github.com)
- [ ] 5-10 phút thời gian

### Không cần:
- ❌ Không cần biết code
- ❌ Không cần config server
- ❌ Không cần cài Node.js
- ❌ Không cần biết terminal commands

---

## 🚀 CHỈ CẦN 1 COMMAND!

```bash
# Mac/Linux
./deploy.sh

# Windows
deploy.bat
```

Script sẽ tự động làm TẤT CẢ! Bạn chỉ cần:
1. Nhập GitHub repo URL khi được hỏi
2. Nhập GitHub credentials
3. Follow instructions để deploy Vercel
4. Follow instructions để config DNS

---

## 💡 NẾU GẶP VẤN ĐỀ

### "Git not found"
→ Install Git: https://git-scm.com

### "Authentication failed"
→ Dùng Personal Access Token thay vì password
→ Tạo tại: https://github.com/settings/tokens

### "Repository not found"
→ Kiểm tra URL GitHub đúng chưa
→ Format: https://github.com/username/repo-name.git

---

## 📞 HỖ TRỢ

Nếu script không chạy, xem hướng dẫn chi tiết:
- **`VERCEL_DEPLOY.md`** - Hướng dẫn từng bước thủ công
- **`README.md`** - Full documentation

---

## 🎉 ĐƠN GIẢN VẬY THÔI!

1. Download code
2. Run script
3. Website live!

**Tổng thời gian: 10-15 phút**

🚀 **Let's go!**
