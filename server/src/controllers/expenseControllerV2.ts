import { Request, Response } from 'express';
import { getGreenInvoiceService } from '../services/greenInvoiceService';
import logger from '../utils/logger';
import { BulkEditData } from '@shared/types/expense';

export class ExpenseControllerV2 {
  /**
   * קבלת כל ההוצאות מ-Green Invoice
   */
  async getExpenses(req: Request, res: Response): Promise<void> {
    try {
      logger.info('GET /api/expenses - Fetching expenses from Green Invoice');
      
      const { fromDate, toDate, page = 1, pageSize = 100 } = req.query;
      
      const greenInvoice = getGreenInvoiceService();
      const result = await greenInvoice.searchExpenses({
        fromDate: fromDate as string,
        toDate: toDate as string,
        page: Number(page),
        pageSize: Number(pageSize),
      });
      
      logger.info(`Successfully fetched ${result.items.length} expenses from Green Invoice`);
      
      res.json({
        success: true,
        data: result.items,
        pagination: {
          page: result.page,
          pageSize: result.pageSize,
          total: result.total,
        },
        message: `נמצאו ${result.total} הוצאות`,
      });
    } catch (error) {
      logger.error('Error in getExpenses', { error: error instanceof Error ? error.message : error });
      res.status(500).json({
        success: false,
        error: 'שגיאת שרת פנימית',
        message: error instanceof Error ? error.message : 'שגיאה לא ידועה',
      });
    }
  }

  /**
   * רענון הוצאות מ-Green Invoice
   */
  async refreshExpenses(req: Request, res: Response): Promise<void> {
    try {
      logger.info('POST /api/expenses/refresh - Refreshing expenses from Green Invoice');
      
      const { fromDate, toDate } = req.body;
      
      const greenInvoice = getGreenInvoiceService();
      const result = await greenInvoice.searchExpenses({
        fromDate,
        toDate,
        pageSize: 100,
      });
      
      logger.info(`Successfully refreshed ${result.items.length} expenses from Green Invoice`);
      
      res.json({
        success: true,
        data: result.items,
        pagination: {
          page: result.page,
          pageSize: result.pageSize,
          total: result.total,
        },
        message: `נמצאו ${result.total} הוצאות`,
      });
    } catch (error) {
      logger.error('Error in refreshExpenses', { error: error instanceof Error ? error.message : error });
      res.status(500).json({
        success: false,
        error: 'שגיאת שרת פנימית',
        message: error instanceof Error ? error.message : 'שגיאה לא ידועה',
      });
    }
  }

  /**
   * קבלת הוצאה יחידה
   */
  async getExpense(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      logger.info('GET /api/expenses/:id - Getting single expense from Green Invoice', { id });

      if (!id) {
        res.status(400).json({
          success: false,
          error: 'מזהה הוצאה נדרש',
        });
        return;
      }

      const greenInvoice = getGreenInvoiceService();
      const expense = await greenInvoice.getExpense(id);
      
      res.json({
        success: true,
        data: expense,
      });
    } catch (error) {
      logger.error('Error in getExpense', { error: error instanceof Error ? error.message : error });
      
      if (error instanceof Error && error.message.includes('404')) {
        res.status(404).json({
          success: false,
          error: 'הוצאה לא נמצאה',
        });
      } else {
        res.status(500).json({
          success: false,
          error: 'שגיאת שרת פנימית',
          message: error instanceof Error ? error.message : 'שגיאה לא ידועה',
        });
      }
    }
  }

  /**
   * עדכון הוצאה יחידה
   */
  async updateExpense(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const updates = req.body;

      logger.info('PUT /api/expenses/:id - Updating expense in Green Invoice', { id, updates });

      if (!id) {
        res.status(400).json({
          success: false,
          error: 'מזהה הוצאה נדרש',
        });
        return;
      }

      const greenInvoice = getGreenInvoiceService();
      const updatedExpense = await greenInvoice.updateExpense(id, updates);
      
      res.json({
        success: true,
        data: updatedExpense,
        message: 'ההוצאה עודכנה בהצלחה',
      });
    } catch (error) {
      logger.error('Error in updateExpense', { error: error instanceof Error ? error.message : error });
      
      if (error instanceof Error && error.message.includes('404')) {
        res.status(404).json({
          success: false,
          error: 'הוצאה לא נמצאה',
        });
      } else {
        res.status(500).json({
          success: false,
          error: 'שגיאת שרת פנימית',
          message: error instanceof Error ? error.message : 'שגיאה לא ידועה',
        });
      }
    }
  }

  /**
   * הוספת הוצאה חדשה
   */
  async addExpense(req: Request, res: Response): Promise<void> {
    try {
      const expenseData = req.body;

      logger.info('POST /api/expenses - Adding new expense to Green Invoice', { expenseData });

      const greenInvoice = getGreenInvoiceService();
      const newExpense = await greenInvoice.addExpense(expenseData);
      
      res.status(201).json({
        success: true,
        data: newExpense,
        message: 'ההוצאה נוספה בהצלחה',
      });
    } catch (error) {
      logger.error('Error in addExpense', { error: error instanceof Error ? error.message : error });
      res.status(500).json({
        success: false,
        error: 'שגיאת שרת פנימית',
        message: error instanceof Error ? error.message : 'שגיאה לא ידועה',
      });
    }
  }

  /**
   * מחיקת הוצאה
   */
  async deleteExpense(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      logger.info('DELETE /api/expenses/:id - Deleting expense from Green Invoice', { id });

      if (!id) {
        res.status(400).json({
          success: false,
          error: 'מזהה הוצאה נדרש',
        });
        return;
      }

      const greenInvoice = getGreenInvoiceService();
      await greenInvoice.deleteExpense(id);
      
      res.json({
        success: true,
        message: 'ההוצאה נמחקה בהצלחה',
      });
    } catch (error) {
      logger.error('Error in deleteExpense', { error: error instanceof Error ? error.message : error });
      
      if (error instanceof Error && error.message.includes('404')) {
        res.status(404).json({
          success: false,
          error: 'הוצאה לא נמצאה',
        });
      } else {
        res.status(500).json({
          success: false,
          error: 'שגיאת שרת פנימית',
          message: error instanceof Error ? error.message : 'שגיאה לא ידועה',
        });
      }
    }
  }

  /**
   * עדכון מרובה של הוצאות
   */
  async bulkUpdateExpenses(req: Request, res: Response): Promise<void> {
    try {
      const { selectedIds, field, value }: BulkEditData = req.body;

      logger.info('POST /api/expenses/bulk-update - Bulk updating expenses in Green Invoice', { 
        count: selectedIds?.length, 
        field, 
        value 
      });

      if (!selectedIds || !Array.isArray(selectedIds) || selectedIds.length === 0) {
        res.status(400).json({
          success: false,
          error: 'רשימת מזהים נדרשת',
        });
        return;
      }

      if (!field) {
        res.status(400).json({
          success: false,
          error: 'שדה לעדכון נדרש',
        });
        return;
      }

      const greenInvoice = getGreenInvoiceService();
      const results = [];
      const errors = [];

      // עדכון כל הוצאה בנפרד
      for (const id of selectedIds) {
        try {
          const updatedExpense = await greenInvoice.updateExpense(id, { [field]: value });
          results.push(updatedExpense);
        } catch (error) {
          logger.error(`Failed to update expense ${id}`, { error });
          errors.push({ id, error: error instanceof Error ? error.message : 'שגיאה לא ידועה' });
        }
      }
      
      res.json({
        success: true,
        data: results,
        errors: errors.length > 0 ? errors : undefined,
        message: `עודכנו ${results.length} הוצאות מתוך ${selectedIds.length}`,
      });
    } catch (error) {
      logger.error('Error in bulkUpdateExpenses', { error: error instanceof Error ? error.message : error });
      res.status(500).json({
        success: false,
        error: 'שגיאת שרת פנימית',
        message: error instanceof Error ? error.message : 'שגיאה לא ידועה',
      });
    }
  }

  /**
   * פתיחת הוצאה (שינוי סטטוס)
   */
  async openExpense(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      logger.info('POST /api/expenses/:id/open - Opening expense in Green Invoice', { id });

      if (!id) {
        res.status(400).json({
          success: false,
          error: 'מזהה הוצאה נדרש',
        });
        return;
      }

      const greenInvoice = getGreenInvoiceService();
      await greenInvoice.openExpense(id);
      
      res.json({
        success: true,
        message: 'ההוצאה נפתחה בהצלחה',
      });
    } catch (error) {
      logger.error('Error in openExpense', { error: error instanceof Error ? error.message : error });
      res.status(500).json({
        success: false,
        error: 'שגיאת שרת פנימית',
        message: error instanceof Error ? error.message : 'שגיאה לא ידועה',
      });
    }
  }

  /**
   * סגירת הוצאה (שינוי סטטוס)
   */
  async closeExpense(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      logger.info('POST /api/expenses/:id/close - Closing expense in Green Invoice', { id });

      if (!id) {
        res.status(400).json({
          success: false,
          error: 'מזהה הוצאה נדרש',
        });
        return;
      }

      const greenInvoice = getGreenInvoiceService();
      await greenInvoice.closeExpense(id);
      
      res.json({
        success: true,
        message: 'ההוצאה נסגרה בהצלחה',
      });
    } catch (error) {
      logger.error('Error in closeExpense', { error: error instanceof Error ? error.message : error });
      res.status(500).json({
        success: false,
        error: 'שגיאת שרת פנימית',
        message: error instanceof Error ? error.message : 'שגיאה לא ידועה',
      });
    }
  }

  /**
   * שליחת הוצאה לניתוח AI (placeholder - לשימוש עתידי)
   */
  async analyzeExpense(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      logger.info('POST /api/expenses/:id/analyze - Analyzing expense with AI', { id });

      res.status(501).json({
        success: false,
        error: 'פונקציונליות זו טרם מיושמת',
        message: 'ניתוח AI יתווסף בגרסה עתידית',
      });
    } catch (error) {
      logger.error('Error in analyzeExpense', { error: error instanceof Error ? error.message : error });
      res.status(500).json({
        success: false,
        error: 'שגיאת שרת פנימית',
        message: error instanceof Error ? error.message : 'שגיאה לא ידועה',
      });
    }
  }
}

export default new ExpenseControllerV2();
