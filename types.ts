
export interface BookingRecord {
  id: string;
  clientsName: string;
  resortName: string;
  bookingDate: Date;
  bookingDays: number;
  bookingAmt: number;
  advanced: number;
  mobileNumber: string;
}

export interface ExpenseRecord {
  id: string;
  expenseName: string;
  category: string;
  expenseDate: Date;
  amount: number;
}
