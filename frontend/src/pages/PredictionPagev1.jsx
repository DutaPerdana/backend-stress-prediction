import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { predictStressLevel } from '../services/api';

export default function PredictionPage() {
  // Nilai kuesioner diset 'null' agar user terpaksa memilih (tidak terisi otomatis)
  const [formData, setFormData] = useState({
    Age: '18-22', Gender: 'Male', University: '',
    Department: '', Academic_Year: '3rd Year', CGPA: '3.50 - 4.00',
    Scholarship: 'No', Q1: null, Q2: null, Q3: null, Q4: null, Q5: null, 
    Q6: null, Q7: null, Q8: null, Q9: null, Q10: null
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Daftar pertanyaan berdasarkan dataset asli
  const questions = [
    { id: 'Q1', text: "In a semester, how often have you felt upset due to something that happened in your academic affairs?" },
    { id: 'Q2', text: "In a semester, how often you felt as if you were unable to control important things in your academic affairs?" },
    { id: 'Q3', text: "In a semester, how often you felt nervous and stressed because of academic pressure?" },
    { id: 'Q4', text: "In a semester, how often you felt as if you could not cope with all the mandatory academic activities?" },
    { id: 'Q5', text: "In a semester, how often you felt confident about your ability to handle your academic problems?" },
    { id: 'Q6', text: "In a semester, how often you felt as if things in your academic life is going your way?" },
    { id: 'Q7', text: "In a semester, how often are you able to control irritations in your academic affairs?" },
    { id: 'Q8', text: "In a semester, how often you felt as if your academic performance was on top?" },
    { id: 'Q9', text: "In a semester, how often you got angered due to bad performance or low grades that is beyond your control?" },
    { id: 'Q10', text: "In a semester, how often you felt as if academic difficulties are piling up so high that you could not overcome them?" }
  ];

  // Definisi skala 0-4
  const scaleOptions = [
    { value: 0, label: "0 - Never" },
    { value: 1, label: "1 - Rarely" },
    { value: 2, label: "2 - Sometimes" },
    { value: 3, label: "3 - Often" },
    { value: 4, label: "4 - Always" }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    const parsedValue = name.startsWith('Q') ? parseInt(value) : value;
    setFormData((prev) => ({ ...prev, [name]: parsedValue }));
  };

  const validateForm = () => {
    if (!formData.University.trim()) {
      toast.error('University name cannot be empty!');
      return false;
    }
    if (!formData.Department.trim()) {
      toast.error('Department name cannot be empty!');
      return false;
    }
    for (let i = 1; i <= 10; i++) {
      if (formData[`Q${i}`] === null) {
        toast.error(`Please answer Question ${i} before submitting!`);
        return false;
      }
    }
    return true; 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    setResult(null);
    const toastId = toast.loading('Analyzing data with AI...');

    try {
      const response = await predictStressLevel(formData);
      setResult(response);
      toast.success('Prediction Successful!', { id: toastId });
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 422) {
        toast.error('Data rejected by server. Invalid format.', { id: toastId });
      } else if (err.code === "ERR_NETWORK") {
        toast.error('Connection failed! Make sure FastAPI server is running.', { id: toastId });
      } else {
        toast.error('Internal server error occurred.', { id: toastId });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="group flex items-center text-indigo-600 hover:text-indigo-800 font-semibold mb-6 transition">
          <span className="transform group-hover:-translate-x-1 transition mr-2">&larr;</span>
          Back to Home
        </Link>
        
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-slate-100">
          <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Stress Analysis Form</h2>
          <p className="text-slate-500 mb-8">Please fill out the details and questionnaire below to get an accurate prediction.</p>

          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Demographic Input Section */}
            <div className="bg-indigo-50/50 p-6 rounded-xl border border-indigo-100">
              <h3 className="text-xl font-bold text-indigo-900 mb-4">Academic & Demographic Data</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {['Age', 'Gender', 'University', 'Department', 'Academic_Year', 'CGPA', 'Scholarship'].map((field) => (
                  <div key={field}>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      {field.replace('_', ' ')}
                    </label>
                    {field === 'Gender' || field === 'Scholarship' ? (
                      <select name={field} value={formData[field]} onChange={handleChange} className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none transition shadow-sm">
                        {field === 'Gender' ? (
                          <><option value="Male">Male</option><option value="Female">Female</option></>
                        ) : (
                          <><option value="Yes">Yes</option><option value="No">No</option></>
                        )}
                      </select>
                    ) : (
                      <input 
                        type="text" 
                        name={field} 
                        value={formData[field]} 
                        onChange={handleChange} 
                        placeholder={`Enter ${field.replace('_', ' ')}...`}
                        className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none transition shadow-sm" 
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Psychological Questionnaire Section (Radio Buttons) */}
            <div className="bg-blue-50/50 p-6 rounded-xl border border-blue-100">
              <h3 className="text-xl font-bold text-blue-900 mb-2">Psychological Questionnaire</h3>
              <p className="text-sm text-blue-700 mb-6">Read each statement and select how often you felt that way during the semester.</p>
              
              <div className="space-y-6">
                {questions.map((q, index) => (
                  <div key={q.id} className="bg-white p-5 rounded-lg border border-blue-100 shadow-sm">
                    <p className="font-semibold text-slate-800 mb-3">
                      <span className="text-blue-600 mr-2">{index + 1}.</span>
                      {q.text}
                    </p>
                    <div className="flex flex-wrap gap-4">
                      {scaleOptions.map((option) => (
                        <label 
                          key={option.value} 
                          className={`flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg transition-colors border ${
                            formData[q.id] === option.value 
                            ? 'bg-blue-50 border-blue-400' 
                            : 'bg-slate-50 border-transparent hover:bg-slate-100'
                          }`}
                        >
                          <input 
                            type="radio" 
                            name={q.id} 
                            value={option.value} 
                            checked={formData[q.id] === option.value}
                            onChange={handleChange} 
                            className="w-4 h-4 text-blue-600 focus:ring-blue-500 cursor-pointer"
                          />
                          <span className="text-sm text-slate-700 font-medium">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button type="submit" disabled={loading} className={`w-full flex justify-center items-center py-4 rounded-xl text-white font-bold text-lg transition-all duration-300 shadow-lg ${loading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 hover:shadow-indigo-500/30 hover:-translate-y-1'}`}>
              {loading ? 'Analyzing Data...' : 'Check Stress Prediction'}
            </button>
          </form>

          {/* Prediction Result Section */}
          {result && (
            <div className="mt-10 animate-fade-in-up">
              <div className={`p-8 rounded-2xl text-center border-2 shadow-xl ${
                result.prediction === 'High Perceived Stress' ? 'bg-red-50 border-red-200' :
                result.prediction === 'Moderate Stress' ? 'bg-yellow-50 border-yellow-200' :
                'bg-green-50 border-green-200'
              }`}>
                <h3 className="text-xl font-bold text-slate-700 mb-2">Your Stress Level is:</h3>
                <p className={`text-4xl font-black mb-4 ${
                  result.prediction === 'High Perceived Stress' ? 'text-red-600' :
                  result.prediction === 'Moderate Stress' ? 'text-yellow-600' :
                  'text-green-600'
                }`}>
                  {result.prediction}
                </p>
                <div className="inline-block bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100">
                  <p className="text-sm font-semibold text-slate-600">
                    AI Confidence Score: <span className="text-indigo-600">{(result.confidence * 100).toFixed(2)}%</span>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}