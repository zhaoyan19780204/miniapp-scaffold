// ---- API 响应 ----
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

// ---- 用户 ----
export interface UserProfile {
  id: string;
  email: string | null;
  phone: string | null;
  createdAt: string;
}

// ---- 订阅 ----
export interface Subscription {
  id: string;
  userId: string;
  planId: string;
  tier: 'free' | 'paid';
  status: 'active' | 'expired' | 'cancelled';
  startDate: string;
  endDate: string;
}

// ---- 支付记录 ----
export interface PaymentRecord {
  id: string;
  userId: string;
  planId: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  provider: string;
  createdAt: string;
}

// ---- 套餐 ----
export interface PlanInfo {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly days: number;
}
