# מערכת ניהול ואישור מסמכי הוצאות

## תיאור הפרוייקט
מערכת מקיפה לניהול ואישור מסמכי הוצאות עם אינטגרציה לוובהוקים של Make ומודל AI לבדיקה אוטומטית של מסמכים.

## תכונות עיקריות
- קבלת נתוני הוצאות מוובהוק Make
- הצגת הוצאות בטבלה אינטראקטיבית עם עריכה inline
- אינטגרציה עם מודל AI לבדיקת מסמכים
- השוואה בין נתונים מקוריים להצעות AI
- עריכה מרובה של שורות
- SidePeek לעריכת אובייקטים מלאים
- תמיכה מלאה בעברית וכיוון RTL
- פעולות ללא רענון עמוד (SPA)

## טכנולוגיות
### Frontend
- Next.js 14 עם TypeScript
- Tailwind CSS עם תמיכת RTL
- Zustand לניהול State
- Framer Motion לאנימציות
- React Query לניהול נתונים
- React Hook Form לטפסים

### Backend
- Node.js עם Express
- TypeScript
- Axios לבקשות HTTP
- Winston ללוגים
- Joi לוולידציה

## אינטגרציות
- וובהוק קבלת נתונים: `https://hook.eu2.make.com/<your-expenses-webhook-id>`
- וובהוק AI: `https://hook.eu2.make.com/<your-ai-webhook-id>`
- מבנה נתונים מבוסס Green Invoice API

## מפתח
עמית טרבלסי - https://amit-trabelsi.co.il

## תאריך יצירה
${new Date().toLocaleDateString('he-IL')} - ${new Date().toLocaleTimeString('he-IL')} 