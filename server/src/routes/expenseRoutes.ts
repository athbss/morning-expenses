import { Router } from 'express';
import expenseController from '../controllers/expenseControllerV2';

const router = Router();

// GET /api/expenses - קבלת כל ההוצאות
router.get('/', expenseController.getExpenses);

// POST /api/expenses/refresh - רענון הוצאות מהוובהוק
router.post('/refresh', expenseController.refreshExpenses);

// GET /api/expenses/:id - קבלת הוצאה יחידה
router.get('/:id', expenseController.getExpense);

// PUT /api/expenses/:id - עדכון הוצאה יחידה
router.put('/:id', expenseController.updateExpense);

// POST /api/expenses/bulk-update - עדכון מרובה
router.post('/bulk-update', expenseController.bulkUpdateExpenses);

// POST /api/expenses/:id/analyze - ניתוח AI
router.post('/:id/analyze', expenseController.analyzeExpense);

// POST /api/expenses - הוספת הוצאה חדשה
router.post('/', expenseController.addExpense);

// DELETE /api/expenses/:id - מחיקת הוצאה
router.delete('/:id', expenseController.deleteExpense);

// POST /api/expenses/:id/open - פתיחת הוצאה
router.post('/:id/open', expenseController.openExpense);

// POST /api/expenses/:id/close - סגירת הוצאה
router.post('/:id/close', expenseController.closeExpense);

export default router; 