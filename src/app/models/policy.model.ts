export interface Policy {
  id: number;
  policyNumber: string;
  policyHolderName: string;
  policyType: 'Life' | 'Health' | 'Vehicle' | 'Home';
  premiumAmount: number;
  coverageAmount: number;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Expired' | 'Cancelled';
}
