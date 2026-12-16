# מבנה קבצים ותיקיות - מערכת ניהול הוצאות

## מבנה כללי
```
expns-morning-manager/
├── client/                     # Frontend - Next.js Application
│   ├── src/
│   │   ├── app/               # Next.js App Router
│   │   │   ├── ui/           # UI Components (buttons, inputs, etc.)
│   │   │   ├── expense/      # Expense-related components
│   │   │   └── layout/       # Layout components
│   │   ├── hooks/            # Custom React hooks
│   │   ├── store/            # Zustand store
│   │   ├── types/            # TypeScript type definitions
│   │   ├── utils/            # Utility functions
│   │   └── styles/           # Global styles
│   ├── public/               # Static assets
│   ├── package.json
│   ├── next.config.js
│   ├── tailwind.config.js
│   └── tsconfig.json
│
├── server/                    # Backend - Express Server
│   ├── src/
│   │   ├── controllers/      # Route controllers
│   │   ├── middleware/       # Express middleware
│   │   ├── models/           # Data models
│   │   ├── routes/           # API routes
│   │   ├── services/         # Business logic
│   │   ├── types/            # TypeScript types
│   │   ├── utils/            # Utility functions
│   │   ├── mcp/              # MCP Server implementation
│   │   └── app.ts            # Express app setup
│   ├── package.json
│   └── tsconfig.json
│
├── shared/                    # Shared types and utilities
│   ├── types/                # Shared TypeScript types
│   └── utils/                # Shared utility functions
│
├── docs/                     # Documentation
│   ├── api/                  # API documentation
│   └── postman/              # Postman collections
│
├── .gitignore
├── .env.example
├── docker-compose.yml
├── README.md
├── changelog.md
├── project-info.md
├── tasks.md
├── file-structure.md
└── open-source-libraries.md
```

## תיאור תיקיות ותפקידים

### Client (Frontend)
- **src/app/**: Next.js App Router - דפי האפליקציה
- **src/components/ui/**: רכיבי UI בסיסיים (כפתורים, שדות קלט וכו')
- **src/components/expense/**: רכיבים ספציפיים לניהול הוצאות
- **src/components/layout/**: רכיבי פריסה (header, sidebar וכו')
- **src/hooks/**: Custom hooks לפונקציונליות חוזרת
- **src/store/**: Zustand store לניהול state גלובלי
- **src/types/**: הגדרות TypeScript לצד הלקוח
- **src/utils/**: פונקציות עזר ו-utilities

### Server (Backend)
- **src/controllers/**: Controllers לטיפול בבקשות HTTP
- **src/middleware/**: Middleware של Express (authentication, logging וכו')
- **src/models/**: מודלי נתונים ו-schemas
- **src/routes/**: הגדרת נתיבי API
- **src/services/**: לוגיקה עסקית ושירותים
- **src/mcp/**: מימוש MCP Server
- **src/utils/**: פונקציות עזר לצד השרת

### Shared
- **shared/types/**: טיפוסי TypeScript משותפים לצד השרת והלקוח
- **shared/utils/**: פונקציות עזר משותפות

### Documentation
- **docs/api/**: תיעוד API
- **docs/postman/**: אוספי Postman לבדיקת API

## קבצי תצורה עיקריים
- **.gitignore**: קבצים שלא יועלו ל-Git
- **.env.example**: דוגמה לקובץ משתני סביבה
- **docker-compose.yml**: הגדרות Docker
- **README.md**: מדריך התקנה והפעלה
- **changelog.md**: יומן שינויים
- **open-source-libraries.md**: רשימת ספריות קוד פתוח בשימוש 