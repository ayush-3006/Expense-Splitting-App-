export interface Friend {
  id: string;
  name: string;
  upiId?: string;
}

export interface Group {
  id: string;
  name: string;
  memberIds: string[];
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  paidById: string;
  splitAmongIds: string[];
  date: string;
  paymentMethod?: string;
}

export interface Settlement {
  from: Friend;
  to: Friend;
  amount: number;
}
