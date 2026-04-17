import { PremiumData } from '../types';

// Helper to generate mock data for 18-60 age range
const generateMockPremiums = (): PremiumData => {
  const data: PremiumData = {
    male: { '50L': {}, '1Cr': {} },
    female: { '50L': {}, '1Cr': {} }
  };

  const coverageFactors = { '50L': 1, '1Cr': 1.8 };
  const planFactors = { regular: 1, '10pay': 1.6, till60: 1.25 };
  const genderFactors = { male: 1, female: 0.9 }; // Females usually have lower premiums

  const basePremium = 5000;

  (['male', 'female'] as const).forEach(gender => {
    (['50L', '1Cr'] as const).forEach(coverage => {
      (['regular', '10pay', 'till60'] as const).forEach(plan => {
        data[gender][coverage][plan] = {};
        for (let age = 18; age <= 60; age++) {
          // Linear increase with age + some exponential factor
          const ageRisk = 1 + (age - 18) * 0.05 + Math.pow((age - 18) / 30, 2);
          const premium = Math.round(
            basePremium * 
            genderFactors[gender] * 
            coverageFactors[coverage] * 
            planFactors[plan] * 
            ageRisk
          );
          data[gender][coverage][plan][age] = premium;
        }
      });
    });
  });

  return data;
};

export const premiumData: PremiumData = generateMockPremiums();
