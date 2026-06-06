import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { predictStressLevel } from '../services/api';

export default function PredictionPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    Age: '18-22', Gender: 'Male', University: '', Department: '', Academic_Year: '3rd Year', CGPA: '3.50 - 4.00', Scholarship: 'No',
    Q1: null, Q2: null, Q3: null, Q4: null, Q5: null, Q6: null, Q7: null, Q8: null, Q9: null, Q10: null,
    AQ1: null, AQ2: null, AQ3: null, AQ4: null, AQ5: null, AQ6: null, AQ7: null,
    DQ1: null, DQ2: null, DQ3: null, DQ4: null, DQ5: null, DQ6: null, DQ7: null, DQ8: null, DQ9: null
  });

  const stressQuestions = [
    { id: 'Q1', text: "How often have you felt upset due to something that happened in your academic affairs?" },
    { id: 'Q2', text: "How often you felt as if you were unable to control important things in your academic affairs?" },
    { id: 'Q3', text: "How often you felt nervous and stressed because of academic pressure?" },
    { id: 'Q4', text: "How often you felt as if you could not cope with all the mandatory academic activities?" },
    { id: 'Q5', text: "How often you felt confident about your ability to handle your academic problems?" },
    { id: 'Q6', text: "How often you felt as if things in your academic life is going your way?" },
    { id: 'Q7', text: "How often are you able to control irritations in your academic affairs?" },
    { id: 'Q8', text: "How often you felt as if your academic performance was on top?" },
    { id: 'Q9', text: "How often you got angered due to bad performance or low grades that is beyond your control?" },
    { id: 'Q10', text: "How often you felt as if academic difficulties are piling up so high that you could not overcome them?" }
  ];

  const anxietyQuestions = [
    { id: 'AQ1', text: "How often you felt nervous, anxious or on edge due to academic pressure?" },
    { id: 'AQ2', text: "How often have you been unable to stop worrying about your academic affairs?" },
    { id: 'AQ3', text: "How often have you had trouble relaxing due to academic pressure?" },
    { id: 'AQ4', text: "How often have you been easily annoyed or irritated because of academic pressure?" },
    { id: 'AQ5', text: "How often have you worried too much about academic affairs?" },
    { id: 'AQ6', text: "How often have you been so restless due to academic pressure that it is hard to sit still?" },
    { id: 'AQ7', text: "How often have you felt afraid, as if something awful might happen?" }
  ];

  const depressionQuestions = [
    { id: 'DQ1', text: "How often have you had little interest or pleasure in doing things?" },
    { id: 'DQ2', text: "How often have you been feeling down, depressed or hopeless?" },
    { id: 'DQ3', text: "How often have you had trouble falling or staying asleep, or sleeping too much?" },
    { id: 'DQ4', text: "How often have you been feeling tired or having little energy?" },
    { id: 'DQ5', text: "How often have you had poor appetite or overeating?" },
    { id: 'DQ6', text: "How often have you been feeling bad about yourself - or that you are a failure?" },
    { id: 'DQ7', text: "How often have you been having trouble concentrating on things?" },
    { id: 'DQ8', text: "How often have you moved or spoke too slowly, or been moving a lot more than usual?" },
    { id: 'DQ9', text: "How often have you had thoughts that you would be better off dead, or of hurting yourself?" }
  ];

  const scaleOptions = [
    { value: 0, label: "0 - Never" },
    { value: 1, label: "1 - Rarely" },
    { value: 2, label: "2 - Sometimes" },
    { value: 3, label: "3 - Often" },
    { value: 4, label: "4 - Always" }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    const isQuestion = name.startsWith('Q') || name.startsWith('AQ') || name.startsWith('DQ');
    const parsedValue = isQuestion ? parseInt(value) : value;
    setFormData((prev) => ({ ...prev, [name]: parsedValue }));
  };

  const validateStep = () => {
    if (currentStep === 1) {
      if (!formData.University.trim()) { toast.error('University is required!'); return false; }
      if (!formData.Department.trim()) { toast.error('Department is required!'); return false; }
    } else if (currentStep === 2) {
      for (let i = 1; i <= 10; i++) if (formData[`Q${i}`] === null) { toast.error(`Answer Q${i}!`); return false; }
    } else if (currentStep === 3) {
      for (let i = 1; i <= 7; i++) if (formData[`AQ${i}`] === null) { toast.error(`Answer AQ${i}!`); return false; }
    } else if (currentStep === 4) {
      for (let i = 1; i <= 9; i++) if (formData[`DQ${i}`] === null) { toast.error(`Answer DQ${i}!`); return false; }
    }
    return true;
  };

  const nextStep = () => { if (validateStep()) setCurrentStep((prev) => prev + 1); window.scrollTo(0, 0); };
  const prevStep = () => { setCurrentStep((prev) => prev - 1); window.scrollTo(0, 0); };

  const handleSubmit = async () => {
    if (!validateStep()) return;
    setLoading(true);
    setResult(null);
    const toastId = toast.loading('AI is analyzing all data...');

    try {
      const response = await predictStressLevel(formData);
      setResult(response);
      setCurrentStep(5); 
      toast.success('Analysis Complete!', { id: toastId });
    } catch (err) {
      console.error(err);
      toast.error('Connection failed! Make sure FastAPI server is running.', { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  // FUNGSI BARU: Mendeteksi tingkat keparahan dan mengubah warnanya
  const getSeverityStyle = (predictionText) => {
    const text = predictionText.toLowerCase();
    if (text.includes('high') || text.includes('severe')) {
      return "bg-red-50 border-red-200 text-red-800"; // Merah
    } else if (text.includes('moderate')) {
      return "bg-yellow-50 border-yellow-200 text-yellow-800"; // Kuning
    } else if (text.includes('mild')) {
      return "bg-blue-50 border-blue-200 text-blue-800"; // Biru
    } else {
      return "bg-green-50 border-green-200 text-green-800"; // Hijau (Low/Minimal)
    }
  };

  const renderQuestions = (questionsArray) => (
    <div className="space-y-6">
      {questionsArray.map((q, index) => (
        <div key={q.id} className="bg-white p-5 rounded-lg border border-blue-100 shadow-sm">
          <p className="font-semibold text-slate-800 mb-3"><span className="text-blue-600 mr-2">{index + 1}.</span>{q.text}</p>
          <div className="flex flex-wrap gap-4">
            {scaleOptions.map((opt) => (
              <label key={opt.value} className={`flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg transition-colors border ${formData[q.id] === opt.value ? 'bg-blue-50 border-blue-400' : 'bg-slate-50 hover:bg-slate-100'}`}>
                <input type="radio" name={q.id} value={opt.value} checked={formData[q.id] === opt.value} onChange={handleChange} className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-slate-700 font-medium">{opt.label}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="text-indigo-600 hover:text-indigo-800 font-semibold mb-6 inline-block">&larr; Back to Home</Link>
        
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-slate-100">
          
          {currentStep <= 4 && (
            <div className="mb-8">
              <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Comprehensive Mental Health Check</h2>
              <div className="flex items-center justify-between mt-6">
                {[1, 2, 3, 4].map(step => (
                  <div key={step} className={`flex-1 h-2 rounded-full mx-1 ${currentStep >= step ? 'bg-indigo-600' : 'bg-slate-200'}`}></div>
                ))}
              </div>
              <p className="text-right text-sm text-slate-500 mt-2">Step {currentStep} of 4</p>
            </div>
          )}

          {currentStep === 1 && (
            <div className="animate-fade-in-up">
              <h3 className="text-xl font-bold text-indigo-900 mb-4">Step 1: Academic & Demographic Data</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                {['Age', 'Gender', 'University', 'Department', 'Academic_Year', 'CGPA', 'Scholarship'].map((field) => (
                  <div key={field}>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">{field.replace('_', ' ')}</label>
                    {field === 'Gender' || field === 'Scholarship' ? (
                      <select name={field} value={formData[field]} onChange={handleChange} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500">
                        {field === 'Gender' ? <><option value="Male">Male</option><option value="Female">Female</option></> : <><option value="Yes">Yes</option><option value="No">No</option></>}
                      </select>
                    ) : (
                      <input type="text" name={field} value={formData[field]} onChange={handleChange} placeholder={`Enter ${field.replace('_', ' ')}...`} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500" />
                    )}
                  </div>
                ))}
              </div>
              <button onClick={nextStep} className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition">Next Step &rarr;</button>
            </div>
          )}

          {currentStep === 2 && (
            <div className="animate-fade-in-up">
              <h3 className="text-xl font-bold text-blue-900 mb-2">Step 2: Stress Assessment</h3>
              <p className="text-sm text-slate-500 mb-6">Over the last semester, how often have you experienced the following?</p>
              {renderQuestions(stressQuestions)}
              <div className="flex gap-4 mt-8">
                <button onClick={prevStep} className="w-1/3 bg-slate-200 text-slate-700 font-bold py-3 rounded-xl hover:bg-slate-300 transition">&larr; Back</button>
                <button onClick={nextStep} className="w-2/3 bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition">Next Step &rarr;</button>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="animate-fade-in-up">
              <h3 className="text-xl font-bold text-blue-900 mb-2">Step 3: Anxiety Assessment</h3>
              <p className="text-sm text-slate-500 mb-6">Over the last semester, how often have you experienced the following?</p>
              {renderQuestions(anxietyQuestions)}
              <div className="flex gap-4 mt-8">
                <button onClick={prevStep} className="w-1/3 bg-slate-200 text-slate-700 font-bold py-3 rounded-xl hover:bg-slate-300 transition">&larr; Back</button>
                <button onClick={nextStep} className="w-2/3 bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition">Next Step &rarr;</button>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="animate-fade-in-up">
              <h3 className="text-xl font-bold text-blue-900 mb-2">Step 4: Depression Assessment</h3>
              <p className="text-sm text-slate-500 mb-6">Over the last semester, how often have you experienced the following?</p>
              {renderQuestions(depressionQuestions)}
              <div className="flex gap-4 mt-8">
                <button onClick={prevStep} className="w-1/3 bg-slate-200 text-slate-700 font-bold py-3 rounded-xl hover:bg-slate-300 transition">&larr; Back</button>
                <button onClick={handleSubmit} disabled={loading} className={`w-2/3 text-white font-bold py-3 rounded-xl transition ${loading ? 'bg-indigo-400' : 'bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700'}`}>
                  {loading ? 'Analyzing...' : 'Submit All Data & Predict'}
                </button>
              </div>
            </div>
          )}

          {currentStep === 5 && result && (
            <div className="animate-fade-in-up text-center">
              <h2 className="text-4xl font-black text-slate-800 mb-2">Your AI Health Report</h2>
              <p className="text-slate-500 mb-10">Based on your responses, here is the analysis from our Machine Learning models.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: "Stress Level", data: result.stress },
                  { title: "Anxiety Level", data: result.anxiety },
                  { title: "Depression Level", data: result.depression }
                ].map((item, idx) => {
                  // Menerapkan warna secara dinamis berdasarkan keparahan (severity)
                  const styleClass = getSeverityStyle(item.data.prediction);
                  
                  return (
                    <div key={idx} className={`p-6 rounded-2xl border-2 shadow-lg flex flex-col justify-center items-center transition-all ${styleClass}`}>
                      <h3 className="text-lg font-bold mb-2 uppercase tracking-wide opacity-80">{item.title}</h3>
                      <p className="text-2xl font-black mb-4">{item.data.prediction}</p>
                      <div className="bg-white/80 px-3 py-1 rounded-full shadow-sm">
                        <span className="text-xs font-semibold text-slate-700">Confidence: </span>
                        <span className="text-xs font-bold text-slate-900">{(item.data.confidence * 100).toFixed(1)}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <button onClick={() => window.location.reload()} className="mt-12 bg-slate-800 text-white font-bold py-3 px-8 rounded-xl hover:bg-slate-900 transition shadow-lg">
                Start New Test
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}