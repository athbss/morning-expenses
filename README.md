# Expense Documents Manager

A Hebrew web app for reviewing and approving expense documents from Green Invoice (Morning), with an AI check that suggests corrections next to the original data.

> Built with AI coding agents (Claude Code and others). I led the product, architecture and review.

## The problem

Expense documents arrive with supplier names, amounts, VAT and categories that need checking before they are approved.
This app puts all the documents in one editable table and adds an AI check, so each one is reviewed against a suggestion before it is approved.

## Who it's for

A small business that keeps its expenses in Green Invoice (Morning) and reviews them in Hebrew.

## How it works

- The server loads expense documents, at first through a Make webhook and since v2.0.0 directly from the Green Invoice API.
- The client shows them in an editable table: supplier, document number, amounts before and after VAT, currency, expense type, reporting period and status.
- Any row can be sent for AI analysis. The suggestion is shown next to the original values, and the user decides what to keep.
- Several rows can be edited at once, and a side panel edits a full document.

## Key decisions and why

- **Client, server and shared types are separate.** Next.js in `client/`, Express with TypeScript in `server/`, and the types in `shared/`, so both sides agree on the expense shape.
- **AI suggests, the user compares.** The AI result is kept as a suggestion and shown next to the original data, so the user sees what would change before saving.
- **Direct API instead of a webhook layer (v2.0.0).** The Green Invoice integration moved from Make webhooks to the API itself; notes are in `GREEN_INVOICE_API_NOTES.md`.

## Status

Last updated in February 2026 (v2.0.0, direct Green Invoice API). Dependencies: after `npm audit fix` (non-breaking only), the client still has 1 critical and 1 high (Next.js 14) and the server 2 high (`@modelcontextprotocol/sdk`); both need a major upgrade.

## Run it

```bash
cd server && npm install && cp ../env.example .env && npm run build && npm run dev   # http://localhost:3001
cd client && npm install && npm run dev                                              # http://localhost:3000
```

## License

MIT. See `LICENSE`.

---

## Reference (original README, Hebrew)


### מערכת ניהול ואישור מסמכי הוצאות

מערכת מקיפה לניהול ואישור מסמכי הוצאות עם אינטגרציה לוובהוקים של Make ומודל AI לבדיקה אוטומטית של מסמכים.

## 🎯 תכונות עיקריות

- **ממשק בעברית עם תמיכה RTL מלאה**
- **טבלת הוצאות אינטראקטיבית** עם עריכה inline
- **אינטגרציה עם מודל AI** לבדיקת מסמכים אוטומטית
- **השוואה בין נתונים מקוריים להצעות AI**
- **עריכה מרובה של שורות**
- **SidePeek לעריכת אובייקטים מלאים**
- **פעולות ללא רענון עמוד (SPA)**
- **ארכיטקטורה מודולרית עם הפרדת שכבות**

## 🏗️ ארכיטקטורה

```
expns-morning-manager/
├── client/          # Frontend - Next.js עם RTL
├── server/          # Backend - Express עם TypeScript
├── shared/          # טיפוסים משותפים
└── docs/           # תיעוד
```

## 🚀 התקנה והפעלה

### דרישות מערכת
- Node.js 18+
- npm או yarn

### התקנה

1. **שכפול הפרוייקט:**
```bash
git clone https://github.com/athbss/morning-expenses.git
cd morning-expenses
```

2. **התקנת חבילות השרת:**
```bash
cd server
npm install
cp ../env.example .env
# ערוך את קובץ .env עם הערכים הנכונים
```

3. **התקנת חבילות הלקוח:**
```bash
cd ../client
npm install
```

### הפעלה

1. **הפעלת השרת (Terminal 1):**
```bash
cd server
npm run build
npm run dev
# השרת ירוץ על http://localhost:3001
```

2. **הפעלת הלקוח (Terminal 2):**
```bash
cd client
npm run dev
# הלקוח ירוץ על http://localhost:3000
```

## 🌐 כתובות המערכת

- **ממשק משתמש**: http://localhost:3000
- **API שרת**: http://localhost:3001
- **בדיקת שרת**: http://localhost:3001/health
- **API הוצאות**: http://localhost:3001/api/expenses

## 🔧 אינטגרציות

### וובהוקים
- **קבלת נתונים**: `https://hook.eu2.make.com/<your-expenses-webhook-id>`
- **וובהוק AI**: `https://hook.eu2.make.com/<your-ai-webhook-id>`

### Green Invoice API
המערכת מבוססת על מבנה הנתונים של Green Invoice API ומתאימה לכל השדות הנדרשים.

## 📊 מבנה נתונים

הטבלה מציגה את השדות הבאים:
- תמונה קטנה של המסמך
- שם הספק
- מספר מסמך
- סכום לפני מע"מ
- מע"מ
- סכום סופי
- מטבע
- סוג הוצאה
- תקופת דיווח
- סטטוס
- פעולות (עריכה, AI)

## 🔄 זרימת עבודה

1. **קבלת נתונים** מוובהוק Make
2. **הצגה בטבלה** עם אפשרות עריכה
3. **שליחה לניתוח AI** (אופציונלי)
4. **השוואת תוצאות** AI עם נתונים מקוריים
5. **אישור ושמירה** של ההוצאות

## 🛠️ טכנולוגיות

### Frontend
- Next.js 14
- TypeScript
- Tailwind CSS (עם תמיכת RTL)
- Zustand (State Management)
- React Query (Data Fetching)
- Framer Motion (אנימציות)

### Backend
- Node.js
- Express
- TypeScript
- Axios
- Winston (לוגים)
- Joi (וולידציה)

## 📝 סקריפטים

### שרת
```bash
npm run dev      # הפעלה במצב פיתוח
npm run build    # בנייה לפרודקשן
npm run start    # הפעלה מקובץ build
npm run lint     # בדיקת ESLint
```

### לקוח
```bash
npm run dev      # הפעלה במצב פיתוח
npm run build    # בנייה לפרודקשן
npm run start    # הפעלה מקובץ build
npm run lint     # בדיקת Next.js lint
```

## 🔐 משתני סביבה

העתק את `env.example` ל-`.env` בתיקיית השרת וערוך את הערכים:

```env
PORT=3001
NODE_ENV=development
WEBHOOK_EXPENSES_URL=your_webhook_url
WEBHOOK_AI_URL=your_ai_webhook_url
CORS_ORIGIN=http://localhost:3000
LOG_LEVEL=info
```

## 📋 מצב פיתוח

### ✅ הושלם
- מבנה פרוייקט מלא
- שרת Express עם כל הנתיבים
- לקוח Next.js עם RTL
- טיפוסי TypeScript
- ממשק טבלת הוצאות בסיסי
- אינטגרציה מוכנה לוובהוקים

### 🔄 בפיתוח
- חיבור לקוח-שרת אמיתי
- מערכת השוואת AI
- עריכה inline מתקדמת
- SidePeek לעריכה
- MCP Server Integration

## 👨‍💻 מפתח

**עמית טרבלסי**  
🌐 [amit-trabelsi.co.il](https://amit-trabelsi.co.il)

## 📄 רשיון

MIT License - ראה קובץ LICENSE לפרטים נוספים.

## 🤝 תרומה

הפרוייקט פרטי. לשאלות או הצעות, צור קשר עם המפתח.

---

**הערה**: זהו פרוייקט פרטי המיועד לניהול הוצאות עסקיות עם אינטגרציה למערכות חיצוניות. 