import React, { useState, useEffect } from 'react';
import { FormState, Gender, CoverageAmount, PlanType, PolicyTerm } from '../types';
import { Calculator, User, Calendar, Target, Briefcase, RefreshCw } from 'lucide-react';

interface InsuranceFormProps {
  onCalculate: (state: FormState & { calculatedAge: number }) => void;
  onReset: () => void;
}

export const InsuranceForm: React.FC<InsuranceFormProps> = ({ onCalculate, onReset }) => {
  const [form, setForm] = useState<FormState>({
    customerName: '',
    gender: 'male',
    dob: '',
    coverage: '50L',
    plan: 'regular',
    term: 'till60',
  });

  const [age, setAge] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (form.dob) {
      const birthDate = new Date(form.dob);
      const today = new Date();
      let calculatedAge = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        calculatedAge--;
      }

      setAge(calculatedAge);
      
      if (calculatedAge < 18 || calculatedAge > 60) {
        setError("Age must be between 18 and 60 years.");
      } else {
        setError(null);
      }
    } else {
      setAge(null);
      setError(null);
    }
  }, [form.dob]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.customerName || !form.gender || !form.dob || !form.coverage || !form.plan || !form.term) {
      setError("All fields are mandatory.");
      return;
    }

    if (age === null || age < 18 || age > 60) {
      setError("Please ensure age is between 18 and 60.");
      return;
    }

    onCalculate({ ...form, calculatedAge: age });
  };

  const handleReset = () => {
    setForm({
      customerName: '',
      gender: 'male',
      dob: '',
      coverage: '50L',
      plan: 'regular',
      term: 'till60',
    });
    setAge(null);
    setError(null);
    onReset();
  };

  return (
    <div className="bg-white p-5 sm:p-6 rounded-xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] border-t-4 border-ippb-orange">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {/* Customer Name */}
          <div className="sm:col-span-2 flex flex-col gap-1.5 ">
            <label className="text-[13px] font-semibold text-[#64748B]">Customer Name</label>
            <input
              type="text"
              placeholder="Enter full name"
              className="px-[14px] py-3 rounded-lg border-[1.5px] border-card-border bg-input-bg text-sm focus:outline-none focus:border-ippb-blue transition-colors"
              value={form.customerName}
              onChange={(e) => setForm({ ...form, customerName: e.target.value })}
            />
          </div>

          {/* Gender */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-semibold text-[#64748B]">Gender</label>
            <div className="flex gap-4 py-1.5">
              <label className="flex items-center gap-2 cursor-pointer font-sans text-sm text-[#333]">
                <input
                  type="radio"
                  name="gender"
                  checked={form.gender === 'male'}
                  onChange={() => setForm({ ...form, gender: 'male' })}
                  className="accent-ippb-blue h-4 w-4"
                /> 
                Male
              </label>
              <label className="flex items-center gap-2 cursor-pointer font-sans text-sm text-[#333]">
                <input
                  type="radio"
                  name="gender"
                  checked={form.gender === 'female'}
                  onChange={() => setForm({ ...form, gender: 'female' })}
                  className="accent-ippb-blue h-4 w-4"
                /> 
                Female
              </label>
            </div>
          </div>

          {/* DOB */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-semibold text-[#64748B]">Date of Birth</label>
            <input
              type="date"
              className="px-[14px] py-3 rounded-lg border-[1.5px] border-card-border bg-input-bg text-sm focus:outline-none focus:border-ippb-blue transition-colors w-full"
              value={form.dob}
              onChange={(e) => setForm({ ...form, dob: e.target.value })}
            />
          </div>

          {/* Coverage */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-semibold text-[#64748B]">Coverage Amount</label>
            <select
              className="px-[14px] py-3 rounded-lg border-[1.5px] border-card-border bg-input-bg text-sm focus:outline-none focus:border-ippb-blue transition-colors appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2364748B%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:20px] bg-[right_10px_center] bg-no-repeat"
              value={form.coverage}
              onChange={(e) => setForm({ ...form, coverage: e.target.value as CoverageAmount })}
            >
              <option value="50L">₹50 Lakhs</option>
              <option value="1Cr">₹1 Crore</option>
            </select>
          </div>

          {/* Plan Type */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-semibold text-[#64748B]">Plan Type</label>
            <select
              className="px-[14px] py-3 rounded-lg border-[1.5px] border-card-border bg-input-bg text-sm focus:outline-none focus:border-ippb-blue transition-colors appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2364748B%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:20px] bg-[right_10px_center] bg-no-repeat"
              value={form.plan}
              onChange={(e) => setForm({ ...form, plan: e.target.value as PlanType })}
            >
              <option value="regular">Regular Premium</option>
              <option value="10pay">10 Pay</option>
              <option value="till60">Pay till 60</option>
            </select>
          </div>

          {/* Policy Term */}
          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <label className="text-[13px] font-semibold text-[#64748B]">Policy Term</label>
            <select
              className="px-[14px] py-3 rounded-lg border-[1.5px] border-card-border bg-input-bg text-sm focus:outline-none focus:border-ippb-blue transition-colors appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2364748B%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:20px] bg-[right_10px_center] bg-no-repeat"
              value={form.term}
              onChange={(e) => setForm({ ...form, term: e.target.value as PolicyTerm })}
            >
              <option value="till60">Till Age 60</option>
              <option value="till70">Till Age 70</option>
              <option value="till75">Till Age 75</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-lg text-red-600 text-[13px] font-medium">
            {error}
          </div>
        )}

        <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
          <button
            type="submit"
            className="w-full sm:flex-1 bg-ippb-blue text-white py-3.5 rounded-lg font-bold uppercase transition-opacity hover:opacity-90 text-sm"
          >
            Calculate Premium
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="w-full sm:flex-1 bg-[#E2E8F0] text-[#475569] py-3.5 rounded-lg font-bold uppercase transition-opacity hover:opacity-90 text-sm"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};
