# Mahmoud — Link in Bio (Studio Edition)

صفحة هبوط شخصية بأسلوب تحريري عصري: خلفية حبر غامقة، تايبوغرافي قوي
(Syne + Space Mono)، لون أكسنت ليموني، وروابط مرقّمة بتفاعل أنيق.

A modern **editorial-style Link in Bio** page — flat structure, no subfolders.

## 📁 الملفات / Files (كلها بنفس المستوى)

```
.
├── index.html      # البنية (HTML)
├── style.css       # التصميم (CSS)
├── script.js       # التفاعل (JavaScript)
├── portrait.jpg    # الصورة الشخصية
├── README.md
└── .gitignore
```

كل الملفات بالمجلد الرئيسي مباشرة — لا يوجد أي مجلد داخل مجلد.

## 🚀 التشغيل / Run

افتح `index.html` في المتصفح مباشرة. لازم تبقى الملفات كلها بنفس المجلد
لأنّ `index.html` يستدعي `style.css` و`script.js` و`portrait.jpg` بمسارات نسبية.

## 🌐 النشر على GitHub Pages

1. https://github.com → **New** → سمّه `link-in-bio` → **Public** → **Create**.
2. **Add file → Upload files** → اسحب **الملفات الستة كلها دفعة واحدة**:
   `index.html`, `style.css`, `script.js`, `portrait.jpg`, `README.md`, `.gitignore`.
   > تأكّد إنّ `portrait.jpg` انرفع فعلاً ضمن الملفات (هيك الصورة بتظهر).
3. **Commit changes**.
4. **Settings → Pages** → الفرع `main` والمجلد `/ (root)` → **Save**.
5. الرابط بيظهر: `https://USERNAME.github.io/REPO-NAME/` — شاركه مع أصحابك 🎉

## 🔧 تخصيص

- لون الأكسنت: غيّر `--accent` في أعلى `style.css`.
- الروابط: عدّل `href` داخل `index.html`.
- الصورة: استبدل `portrait.jpg` بصورة جديدة بنفس الاسم.

---
تم التصميم بأسلوب احترافي مميّز.
