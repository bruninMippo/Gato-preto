
import React from 'react';

export type Screen = 'home' | 'form' | 'loading' | 'success' | 'adminLogin' | 'adminDashboard';

export interface ServiceCardData {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

export interface FormData {
  fullName: string;
  email: string;
  address: string;
  cpf: string;
  age: string;
  amount: string;
  whatsapp: string;
}

export interface LoanRequest extends FormData {
  id: string;
  status: 'pending' | 'approved' | 'rejected';
  timestamp: string;
  serviceTitle: string;
}
