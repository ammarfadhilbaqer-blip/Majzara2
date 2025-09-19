export enum AnimalStatus {
  InPen = 'في الحظيرة',
  Quarantined = 'في الحجر',
  Processed = 'تمت المعالجة',
}

export interface VaccinationRecord {
  id: string;
  date: string;
  vaccine: string;
  administeredBy: string;
}

export interface Animal {
  id: string;
  species: string;
  tagId: string;
  weight: number;
  source: string;
  arrivalDate: string;
  status: AnimalStatus;
  breed?: string;
  birthDate?: string;
  vaccinationRecords?: VaccinationRecord[];
}

export interface ProcessingRecord {
  id: string;
  animalTagId: string;
  processingDate: string;
  butcher: string;
  carcassWeight: number;
  yield: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  unit: 'كجم' | 'قطعة';
  storageLocation: string;
  lastUpdated: string;
}

export enum OrderStatus {
  Pending = 'قيد الانتظار',
  Processing = 'قيد التجهيز',
  Dispatched = 'تم الشحن',
  Delivered = 'تم التوصيل',
  Cancelled = 'ملغي'
}

export interface OrderItem {
    name: string;
    quantity: number;
    unitPrice: number;
    total: number;
}

export interface Order {
  id: string;
  customer: string;
  orderDate: string;
  items: OrderItem[];
  status: OrderStatus;
  total: number;
}

export enum TransactionType {
    Income = 'income',
    Expense = 'expense'
}

export enum TransactionCategory {
    // Income
    ProductSale = 'بيع منتجات',
    LivestockSale = 'بيع مواشي',
    CalfSlaughterFees = 'اجور جزر للعجول',
    SheepSlaughterFees = 'اجور جزر للخراف',

    // Expense
    CattleFeed = 'تكاليف علف الماشية',
    Utilities = 'فواتير ومرافق',
    Wages = 'أجور عمال',
    GeneralExpense = 'مصاريف عامة',
}

export interface Transaction {
    id: string;
    date: string;
    description: string;
    amount: number;
    type: TransactionType;
    category: TransactionCategory;
}

export enum InvoiceStatus {
    Draft = 'مسودة',
    Sent = 'مرسلة',
    Paid = 'مدفوعة',
    Overdue = 'متأخرة'
}

export interface InvoiceItem {
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
}

export interface Invoice {
    id: string;
    orderId: string;
    customerName: string;
    invoiceDate: string;
    dueDate: string;
    items: InvoiceItem[];
    subtotal: number;
    tax: number; // Stored as a value, not percentage
    total: number;
    status: InvoiceStatus;
}


export type Page = 'dashboard' | 'livestock' | 'processing' | 'inventory' | 'orders' | 'accounting' | 'vaccinations' | 'invoicing' | 'google-cloud';