import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="bg-white p-10 rounded-3xl shadow-xl max-w-2xl text-center transform transition duration-500 hover:scale-105">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-6">
          Student Stress Predictor
        </h1>
        <p className="text-slate-600 mb-8 text-lg leading-relaxed">
          An intelligent <b>Machine Learning</b> platform to analyze and detect student stress levels based on academic, financial, and psychological factors.
        </p>
        <Link 
          to="/predict" 
          className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-full shadow-lg hover:shadow-indigo-500/50 hover:-translate-y-1 transition-all duration-300"
        >
          Start Prediction Now
        </Link>
      </div>
    </div>
  );
}