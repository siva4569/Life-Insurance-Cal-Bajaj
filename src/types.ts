export type Gender = 'male' | 'female';
export type CoverageAmount = '50L' | '1Cr';
export type PlanType = 'regular' | '10pay' | 'till60';
export type PolicyTerm = 'till60' | 'till70' | 'till75';

export interface FormState {
  customerName: string;
  gender: Gender;
  dob: string;
  coverage: CoverageAmount;
  plan: PlanType;
  term: PolicyTerm;
}

export interface PremiumData {
  [gender: string]: {
    [coverage: string]: {
      [plan: string]: {
        [age: number]: number;
      };
    };
  };
}
