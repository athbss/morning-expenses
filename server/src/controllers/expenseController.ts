import { Request, Response } from 'express';
import expenseService from '../services/expenseService';
import logger from '../utils/logger';
import { BulkEditData } from '@shared/types/expense';

export class ExpenseController {
  /**
   * קבלת כל ההוצאות
   */
  async getExpenses(_req: Request, res: Response): Promise<void> {
    try {
      logger.info('GET /api/expenses - Fetching expenses');
      
      // בדיקה אם יש נתונים במטמון
      const cachedExpenses = expenseService.getAllExpenses();
      if (cachedExpenses.length > 0) {
        logger.info(`Returning ${cachedExpenses.length} cached expenses`);
        res.json({
          success: true,
          data: cachedExpenses,
          message: `נמצאו ${cachedExpenses.length} הוצאות`
        });
        return;
      }

      // אם אין במטמון, נשלוף מהוובהוק
      const result = await expenseService.fetchExpenses();
      
      if (result.success) {
        res.json(result);
      } else {
        res.status(500).json(result);
      }
    } catch (error) {
      logger.error('Error in getExpenses', { error: error instanceof Error ? error.message : error });
      res.status(500).json({
        success: false,
        error: 'שגיאת שרת פנימית',
        message: error instanceof Error ? error.message : 'שגיאה לא ידועה'
      });
    }
  }

  /**
   * רענון הוצאות מהוובהוק
   */
  async refreshExpenses(_req: Request, res: Response): Promise<void> {
    try {
      logger.info('POST /api/expenses/refresh - Refreshing expenses from webhook');
      
      const result = await expenseService.fetchExpenses();
      
      if (result.success) {
        res.json(result);
      } else {
        res.status(500).json(result);
      }
    } catch (error) {
      logger.error('Error in refreshExpenses', { error: error instanceof Error ? error.message : error });
      res.status(500).json({
        success: false,
        error: 'שגיאת שרת פנימית',
        message: error instanceof Error ? error.message : 'שגיאה לא ידועה'
      });
    }
  }

  /**
   * עדכון הוצאה יחידה
   */
  async updateExpense(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const updates = req.body;

      logger.info('PUT /api/expenses/:id - Updating expense', { id, updates });

      if (!id) {
        res.status(400).json({
          success: false,
          error: 'מזהה הוצאה נדרש'
        });
        return;
      }

      const result = await expenseService.updateExpense(id, updates);
      
      if (result.success) {
        res.json(result);
      } else {
        res.status(404).json(result);
      }
    } catch (error) {
      logger.error('Error in updateExpense', { error: error instanceof Error ? error.message : error });
      res.status(500).json({
        success: false,
        error: 'שגיאת שרת פנימית',
        message: error instanceof Error ? error.message : 'שגיאה לא ידועה'
      });
    }
  }

  /**
   * עדכון מרובה של הוצאות
   */
  async bulkUpdateExpenses(req: Request, res: Response): Promise<void> {
    try {
      const { selectedIds, field, value }: BulkEditData = req.body;

      logger.info('POST /api/expenses/bulk-update - Bulk updating expenses', { 
        count: selectedIds?.length, 
        field, 
        value 
      });

      if (!selectedIds || !Array.isArray(selectedIds) || selectedIds.length === 0) {
        res.status(400).json({
          success: false,
          error: 'רשימת מזהים נדרשת'
        });
        return;
      }

      if (!field) {
        res.status(400).json({
          success: false,
          error: 'שדה לעדכון נדרש'
        });
        return;
      }

      const result = await expenseService.bulkUpdateExpenses(selectedIds, field, value);
      
      if (result.success) {
        res.json(result);
      } else {
        res.status(500).json(result);
      }
    } catch (error) {
      logger.error('Error in bulkUpdateExpenses', { error: error instanceof Error ? error.message : error });
      res.status(500).json({
        success: false,
        error: 'שגיאת שרת פנימית',
        message: error instanceof Error ? error.message : 'שגיאה לא ידועה'
      });
    }
  }

  /**
   * שליחת הוצאה לניתוח AI
   */
  async analyzeExpense(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      logger.info('POST /api/expenses/:id/analyze - Analyzing expense with AI', { id });

      if (!id) {
        res.status(400).json({
          success: false,
          error: 'מזהה הוצאה נדרש'
        });
        return;
      }

      const result = await expenseService.analyzeExpenseWithAI(id);
      
      if (result.success) {
        res.json(result);
      } else {
        if (result.error === 'הוצאה לא נמצאה') {
          res.status(404).json(result);
        } else {
          res.status(500).json(result);
        }
      }
    } catch (error) {
      logger.error('Error in analyzeExpense', { error: error instanceof Error ? error.message : error });
      res.status(500).json({
        success: false,
        error: 'שגיאת שרת פנימית',
        message: error instanceof Error ? error.message : 'שגיאה לא ידועה'
      });
    }
  }

  /**
   * קבלת הוצאה יחידה
   */
  async getExpense(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      logger.info('GET /api/expenses/:id - Getting single expense', { id });

      if (!id) {
        res.status(400).json({
          success: false,
          error: 'מזהה הוצאה נדרש'
        });
        return;
      }

      const expense = expenseService.getExpense(id);
      
      if (expense) {
        res.json({
          success: true,
          data: expense
        });
      } else {
        res.status(404).json({
          success: false,
          error: 'הוצאה לא נמצאה'
        });
      }
    } catch (error) {
      logger.error('Error in getExpense', { error: error instanceof Error ? error.message : error });
      res.status(500).json({
        success: false,
        error: 'שגיאת שרת פנימית',
        message: error instanceof Error ? error.message : 'שגיאה לא ידועה'
      });
    }
  }

  /**
   * ניקוי מטמון הוצאות
   */
  async clearCache(_req: Request, res: Response): Promise<void> {
    try {
      logger.info('POST /api/expenses/clear-cache - Clearing expenses cache');
      
      expenseService.clearCache();
      
      res.json({
        success: true,
        message: 'המטמון נוקה בהצלחה'
      });
    } catch (error) {
      logger.error('Error in clearCache', { error: error instanceof Error ? error.message : error });
      res.status(500).json({
        success: false,
        error: 'שגיאת שרת פנימית',
        message: error instanceof Error ? error.message : 'שגיאה לא ידועה'
      });
    }
  }
}

export default new ExpenseController(); 