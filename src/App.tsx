import { useState } from 'react';
import { Header } from './components/Header';
import { InsuranceForm } from './components/InsuranceForm';
import { QuotationCard } from './components/QuotationCard';
import { Footer } from './components/Footer';
import { FormState } from './types';
import { premiumData } from './data/premiums';
import { AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type ResultState = (FormState & { calculatedAge: number; premium: number }) | null;

export default function App() {
  const [result, setResult] = useState<ResultState>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = (formData: FormState & { calculatedAge: number }) => {
    const { gender, coverage, plan, calculatedAge } = formData;
    
    try {
      const premium = premiumData[gender]?.[coverage]?.[plan]?.[calculatedAge];
      
      if (premium) {
        setResult({ ...formData, premium });
        setError(null);
        // Scroll to result on mobile
        if (window.innerWidth < 640) {
          setTimeout(() => {
            document.getElementById('result-section')?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }
      } else {
        setResult(null);
        setError("Premium not available for selected age or plan combination.");
      }
    } catch (err) {
      console.error("Calculation Error:", err);
      setError("An unexpected error occurred during calculation.");
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-app-bg">
      <Header />
      
      <main className="flex-grow max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-[580px_1fr] gap-[30px] px-4 sm:px-10 py-6 sm:py-[30px] w-full items-start">
        {/* Left Column: Form Section */}
        <section id="form-section">
          <InsuranceForm onCalculate={handleCalculate} onReset={handleReset} />
        </section>

        {/* Right Column: Result Section */}
        <section id="result-section" className="flex flex-col gap-5 min-h-[400px]">
          <AnimatePresence mode="wait">
            {result ? (
              <QuotationCard key="result" data={result} />
            ) : error ? (
              <motion.div
                key="error"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white border-2 border-dashed border-red-200 rounded-xl p-12 flex flex-col items-center text-center justify-center h-full"
              >
                <div className="bg-red-50 p-4 rounded-full text-red-600 mb-6">
                  <AlertCircle size={40} />
                </div>
                <h3 className="text-xl font-bold text-red-800 mb-2">Calculation Error</h3>
                <p className="text-red-700 max-w-sm">{error}</p>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white border-2 border-dashed border-slate-200 rounded-xl p-12 flex flex-col items-center text-center justify-center h-full"
              >
                <div className="bg-[#f8fafc] p-6 rounded-full border border-slate-100 mb-6 text-slate-300">
                  <AlertCircle size={60} strokeWidth={1} />
                </div>
                <h3 className="text-xl font-semibold text-slate-400">Waiting for Data</h3>
                <p className="text-slate-400 max-w-xs mt-2">
                  Enter your details and click calculate to see your personalized quotation.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      <Footer />
    </div>
  );
}
