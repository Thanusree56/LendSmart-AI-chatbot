
export type Sender = 'user' | 'bot';

export interface Action {
  label: string;
  payload: string;
  type?: 'primary' | 'secondary' | 'danger';
}

export interface Message {
  id: string;
  sender: Sender;
  text: string;
  timestamp: Date;
  actions?: Action[];
  isError?: boolean;
}

export interface LoanEligibilityData {
  salary: number;
  previousLoans: number;
}

export interface EMIParams {
  principal: number;
  rate: number;
  tenure: number; // in months
}
