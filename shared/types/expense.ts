// מבוסס על Green Invoice API structure
export interface Supplier {
  id?: string;
  name: string;
  active: boolean;
  send: boolean;
  paymentTerms: number;
  country?: string;
  emails: string[];
  labels: string[];
  incomeAmount: number;
  paymentAmount: number;
  balanceAmount: number;
}

export interface AccountingClassification {
  id?: string;
  type?: number;
  irsCode?: number;
  title: string;
  code?: string;
  key?: string;
  income?: number;
  vat?: number;
}

export interface ExpenseData {
  currency: string;
  currencyRate: number;
  vat: number;
  amount: number;
  paymentType?: number;
  date?: string;
  reportingDate: string;
  documentType: number;
  number?: string;
  description: string;
  tags: string[];
  labels: string[];
  texts: string[];
  supplier: Supplier;
  accountingClassification: AccountingClassification;
  active: boolean;
  fileKey?: string;
  fileHash?: string;
  confirmFromEdit: boolean;
  addRecipient: boolean;
}

export interface Expense {
  id: string;
  status: number;
  creationDate: number;
  lastUpdateDate: number;
  expense: ExpenseData;
  reportingPeriod: string;
  hasDefaultValues: boolean;
  url?: string;
  thumbnail?: string;
}

export interface ExpenseResponse {
  body: {
    pageSize: number;
    page: number;
    total: number;
    from: number;
    to: number;
    pages: number;
    items: Expense[];
    aggregations: {
      totalAmount: {
        value: number;
      };
    };
  };
  headers: Record<string, string>;
  statusCode: number;
}

// טיפוסים לניהול state בממשק
export interface ExpenseTableRow extends Expense {
  // שדות נוספים לניהול state
  isEditing: Record<string, boolean>;
  editValues: Record<string, any>;
  hasChanges: boolean;
  isSelected: boolean;
  aiSuggestion?: ExpenseData;
  hasDifferences?: boolean;
  differences?: Record<string, { original: any; suggested: any; confidence?: number }>;
}

export interface ExpenseFilters {
  status?: number[];
  supplier?: string[];
  dateRange?: {
    from: string;
    to: string;
  };
  amountRange?: {
    min: number;
    max: number;
  };
  currency?: string[];
  reportingPeriod?: string[];
}

export interface BulkEditData {
  selectedIds: string[];
  field: string;
  value: any;
}

// טיפוסים ל-AI השוואה
export interface AIAnalysisRequest {
  expenseId: string;
  fileUrl: string;
  originalData: ExpenseData;
}

export interface AIAnalysisResponse {
  expenseId: string;
  suggestedData: ExpenseData;
  confidence: number;
  differences: Record<string, { original: any; suggested: any; confidence: number }>;
} 