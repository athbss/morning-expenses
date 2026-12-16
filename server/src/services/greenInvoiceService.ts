import axios, { AxiosInstance } from 'axios';
import logger from '../utils/logger';

interface GreenInvoiceConfig {
  apiKey: string;
  secret?: string;
  baseURL: string;
}

interface JWTResponse {
  token: string;
}

interface ExpenseSearchParams {
  fromDate?: string;
  toDate?: string;
  description?: string;
  supplierId?: string;
  supplierName?: string;
  number?: string;
  paid?: boolean;
  status?: number;
  page?: number;
  pageSize?: number;
}

interface Expense {
  id: string;
  number: string;
  description: string;
  supplierId?: string;
  supplierName: string;
  amount: number;
  currency: string;
  amountBeforeVat: number;
  vat: number;
  date: string;
  dueDate?: string;
  paid: boolean;
  status: number;
  file?: string;
  accountingClassification?: string;
  reportingPeriod?: string;
  url?: string;
}

interface SearchExpensesResponse {
  items: Expense[];
  page: number;
  pageSize: number;
  total: number;
}

class GreenInvoiceService {
  private client: AxiosInstance;
  private config: GreenInvoiceConfig;
  private token: string | null = null;
  private tokenExpiry: Date | null = null;

  constructor(config: GreenInvoiceConfig) {
    this.config = config;
    this.client = axios.create({
      baseURL: config.baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor to automatically add token
    this.client.interceptors.request.use(
      async (config) => {
        // Skip token for /account/token endpoint
        if (!config.url?.includes('/account/token')) {
          const token = await this.getValidToken();
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response) {
          const { errorCode, errorMessage } = error.response.data || {};
          logger.error('Green Invoice API Error', {
            errorCode,
            errorMessage,
            status: error.response.status,
            url: error.config.url,
          });
        }
        return Promise.reject(error);
      }
    );
  }

  /**
   * Get a valid JWT token, refreshing if necessary
   */
  private async getValidToken(): Promise<string> {
    // Check if token exists and is not expired
    if (this.token && this.tokenExpiry && new Date() < this.tokenExpiry) {
      return this.token;
    }

    // Get new token
    await this.authenticate();
    return this.token!;
  }

  /**
   * Authenticate and get JWT token
   */
  private async authenticate(): Promise<void> {
    try {
      logger.info('Authenticating with Green Invoice API');
      
      const response = await this.client.post<JWTResponse>('/account/token', {
        id: this.config.apiKey,
        secret: this.config.secret || '',
      });

      this.token = response.data.token;
      
      // JWT tokens are valid for 1 hour, set expiry to 55 minutes from now
      this.tokenExpiry = new Date(Date.now() + 55 * 60 * 1000);
      
      logger.info('Successfully authenticated with Green Invoice API');
    } catch (error) {
      logger.error('Failed to authenticate with Green Invoice API', { error });
      throw new Error('Authentication failed');
    }
  }

  /**
   * Search expenses with filters
   */
  async searchExpenses(params: ExpenseSearchParams = {}): Promise<SearchExpensesResponse> {
    try {
      logger.info('Searching expenses', { params });
      
      const response = await this.client.post<SearchExpensesResponse>(
        '/expenses/search',
        params
      );

      logger.info('Successfully retrieved expenses', {
        total: response.data.total,
        page: response.data.page,
      });

      return response.data;
    } catch (error) {
      logger.error('Failed to search expenses', { error, params });
      throw error;
    }
  }

  /**
   * Get a single expense by ID
   */
  async getExpense(id: string): Promise<Expense> {
    try {
      logger.info('Getting expense', { id });
      
      const response = await this.client.get<Expense>(`/expenses/${id}`);
      
      logger.info('Successfully retrieved expense', { id });
      
      return response.data;
    } catch (error) {
      logger.error('Failed to get expense', { error, id });
      throw error;
    }
  }

  /**
   * Add a new expense
   */
  async addExpense(expense: Partial<Expense>): Promise<Expense> {
    try {
      logger.info('Adding expense', { expense });
      
      const response = await this.client.post<Expense>('/expenses', expense);
      
      logger.info('Successfully added expense', { id: response.data.id });
      
      return response.data;
    } catch (error) {
      logger.error('Failed to add expense', { error, expense });
      throw error;
    }
  }

  /**
   * Update an existing expense
   */
  async updateExpense(id: string, expense: Partial<Expense>): Promise<Expense> {
    try {
      logger.info('Updating expense', { id, expense });
      
      const response = await this.client.put<Expense>(`/expenses/${id}`, expense);
      
      logger.info('Successfully updated expense', { id });
      
      return response.data;
    } catch (error) {
      logger.error('Failed to update expense', { error, id, expense });
      throw error;
    }
  }

  /**
   * Delete an expense
   */
  async deleteExpense(id: string): Promise<void> {
    try {
      logger.info('Deleting expense', { id });
      
      await this.client.delete(`/expenses/${id}`);
      
      logger.info('Successfully deleted expense', { id });
    } catch (error) {
      logger.error('Failed to delete expense', { error, id });
      throw error;
    }
  }

  /**
   * Open an expense (change status)
   */
  async openExpense(id: string): Promise<void> {
    try {
      logger.info('Opening expense', { id });
      
      await this.client.post(`/expenses/${id}/open`);
      
      logger.info('Successfully opened expense', { id });
    } catch (error) {
      logger.error('Failed to open expense', { error, id });
      throw error;
    }
  }

  /**
   * Close an expense (change status)
   */
  async closeExpense(id: string): Promise<void> {
    try {
      logger.info('Closing expense', { id });
      
      await this.client.post(`/expenses/${id}/close`);
      
      logger.info('Successfully closed expense', { id });
    } catch (error) {
      logger.error('Failed to close expense', { error, id });
      throw error;
    }
  }
}

// Create singleton instance
let greenInvoiceService: GreenInvoiceService | null = null;

export const initGreenInvoiceService = (config: GreenInvoiceConfig): void => {
  greenInvoiceService = new GreenInvoiceService(config);
  logger.info('Green Invoice service initialized');
};

export const getGreenInvoiceService = (): GreenInvoiceService => {
  if (!greenInvoiceService) {
    throw new Error('Green Invoice service not initialized');
  }
  return greenInvoiceService;
};

export type { GreenInvoiceConfig, Expense, ExpenseSearchParams, SearchExpensesResponse };
