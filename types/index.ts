export interface Transaction {
  id: string;
  user_id: string;
  date: string;
  amount: number;
  category: string;
  merchant: string;
  description?: string;
  image_url?: string;
  created_at: string;
}

export interface AnalysisResult {
  date: string;
  amount: number;
  category: string;
  merchant: string;
  description?: string;
  confidence: number;
}

export type TransactionCategory =
  | 'Gıda & Market'
  | 'Ulaşım'
  | 'Eğlence & Hobi'
  | 'Sağlık'
  | 'Faturalar'
  | 'Restoran & Cafe'
  | 'Alışveriş'
  | 'Eğitim'
  | 'Diğer';
