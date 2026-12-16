import axios from 'axios';
import { Expense, ExpenseResponse, ExpenseTableRow, AIAnalysisRequest, AIAnalysisResponse } from '@shared/types/expense';
import { ApiResponse } from '@shared/types/api';
import logger from '../utils/logger';

class ExpenseService {
  private expenses: Map<string, ExpenseTableRow> = new Map();
  private readonly webhookExpensesUrl: string;
  private readonly webhookAiUrl: string;

  constructor() {
    this.webhookExpensesUrl = process.env.WEBHOOK_EXPENSES_URL || '';
    this.webhookAiUrl = process.env.WEBHOOK_AI_URL || '';
  }

  /**
   * קבלת כל ההוצאות מהוובהוק
   */
  async fetchExpenses(): Promise<ApiResponse<ExpenseTableRow[]>> {
    try {
      logger.info('Fetching expenses from webhook', { url: this.webhookExpensesUrl });
      
      const response = await axios.get<ExpenseResponse>(this.webhookExpensesUrl, {
        timeout: 30000,
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (response.data.statusCode !== 200) {
        throw new Error(`Webhook returned status ${response.data.statusCode}`);
      }

      // המרת הנתונים לפורמט הפנימי שלנו
      const expenses = response.data.body.items.map((expense: Expense) => this.convertToTableRow(expense));
      
      // עדכון המטמון הפנימי
      expenses.forEach(expense => {
        this.expenses.set(expense.id, expense);
      });

      logger.info(`Successfully fetched ${expenses.length} expenses`);
      
      return {
        success: true,
        data: expenses,
        message: `נטענו ${expenses.length} הוצאות בהצלחה`
      };
    } catch (error) {
      logger.error('Failed to fetch expenses', { error: error instanceof Error ? error.message : error });
      return {
        success: false,
        error: 'שגיאה בטעינת ההוצאות',
        message: error instanceof Error ? error.message : 'שגיאה לא ידועה'
      };
    }
  }

  /**
   * עדכון הוצאה יחידה
   */
  async updateExpense(id: string, updates: Partial<ExpenseTableRow>): Promise<ApiResponse<ExpenseTableRow>> {
    try {
      const expense = this.expenses.get(id);
      if (!expense) {
        return {
          success: false,
          error: 'הוצאה לא נמצאה'
        };
      }

      const updatedExpense = { ...expense, ...updates, hasChanges: true };
      this.expenses.set(id, updatedExpense);

      logger.info('Expense updated', { id, updates });

      return {
        success: true,
        data: updatedExpense,
        message: 'ההוצאה עודכנה בהצלחה'
      };
    } catch (error) {
      logger.error('Failed to update expense', { id, error: error instanceof Error ? error.message : error });
      return {
        success: false,
        error: 'שגיאה בעדכון ההוצאה'
      };
    }
  }

  /**
   * עדכון מרובה של הוצאות
   */
  async bulkUpdateExpenses(ids: string[], field: string, value: any): Promise<ApiResponse<ExpenseTableRow[]>> {
    try {
      const updatedExpenses: ExpenseTableRow[] = [];

      for (const id of ids) {
        const expense = this.expenses.get(id);
        if (expense) {
          const updatedExpense = {
            ...expense,
            [field]: value,
            hasChanges: true
          };
          this.expenses.set(id, updatedExpense);
          updatedExpenses.push(updatedExpense);
        }
      }

      logger.info('Bulk update completed', { count: updatedExpenses.length, field, value });

      return {
        success: true,
        data: updatedExpenses,
        message: `${updatedExpenses.length} הוצאות עודכנו בהצלחה`
      };
    } catch (error) {
      logger.error('Failed to bulk update expenses', { error: error instanceof Error ? error.message : error });
      return {
        success: false,
        error: 'שגיאה בעדכון מרובה'
      };
    }
  }

  /**
   * שליחת הוצאה לבדיקת AI
   */
  async analyzeExpenseWithAI(id: string): Promise<ApiResponse<AIAnalysisResponse>> {
    try {
      const expense = this.expenses.get(id);
      if (!expense) {
        return {
          success: false,
          error: 'הוצאה לא נמצאה'
        };
      }

      if (!expense.url) {
        return {
          success: false,
          error: 'לא נמצא קובץ להוצאה זו'
        };
      }

      const analysisRequest: AIAnalysisRequest = {
        expenseId: id,
        fileUrl: expense.url,
        originalData: expense.expense
      };

      logger.info('Sending expense for AI analysis', { id, fileUrl: expense.url });

      const response = await axios.post<AIAnalysisResponse>(this.webhookAiUrl, analysisRequest, {
        timeout: 60000, // AI analysis might take longer
        headers: {
          'Content-Type': 'application/json',
        }
      });

      // עדכון ההוצאה עם התוצאות של ה-AI
      const updatedExpense = {
        ...expense,
        aiSuggestion: response.data.suggestedData,
        differences: response.data.differences,
        hasDifferences: Object.keys(response.data.differences).length > 0
      };

      this.expenses.set(id, updatedExpense);

      logger.info('AI analysis completed', { id, hasDifferences: updatedExpense.hasDifferences });

      return {
        success: true,
        data: response.data,
        message: 'הניתוח הושלם בהצלחה'
      };
    } catch (error) {
      logger.error('Failed to analyze expense with AI', { id, error: error instanceof Error ? error.message : error });
      return {
        success: false,
        error: 'שגיאה בניתוח AI',
        message: error instanceof Error ? error.message : 'שגיאה לא ידועה'
      };
    }
  }

  /**
   * קבלת הוצאה יחידה
   */
  getExpense(id: string): ExpenseTableRow | undefined {
    return this.expenses.get(id);
  }

  /**
   * קבלת כל ההוצאות מהמטמון
   */
  getAllExpenses(): ExpenseTableRow[] {
    return Array.from(this.expenses.values());
  }

  /**
   * המרת הוצאה לפורמט הטבלה
   */
  private convertToTableRow(expense: Expense): ExpenseTableRow {
    return {
      ...expense,
      isEditing: {},
      editValues: {},
      hasChanges: false,
      isSelected: false
    };
  }

  /**
   * ניקוי המטמון
   */
  clearCache(): void {
    this.expenses.clear();
    logger.info('Expense cache cleared');
  }
}

export default new ExpenseService(); 