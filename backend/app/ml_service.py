import os
import joblib
import pandas as pd

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MODELS_DIR = os.path.join(BASE_DIR, "models")

# Dictionary global untuk menyimpan artefak model di dalam memori server
ARTIFACTS = {
    "stress": {},
    "anxiety": {},
    "depression": {}
}

def load_all_artifacts():
    """Memuat semua artefak model saat server pertama kali menyala."""
    conditions = ["stress", "anxiety", "depression"]
    for cond in conditions:
        try:
            ARTIFACTS[cond]["model"] = joblib.load(os.path.join(MODELS_DIR, f"model_{cond}.pkl"))
            ARTIFACTS[cond]["preprocessor"] = joblib.load(os.path.join(MODELS_DIR, f"preprocessor_{cond}.pkl"))
            ARTIFACTS[cond]["label_encoder"] = joblib.load(os.path.join(MODELS_DIR, f"label_encoder_{cond}.pkl"))
            print(f"[INFO] Artefak {cond.upper()} berhasil dimuat ke memori!")
        except Exception as e:
            print(f"[ERROR] Gagal memuat artefak {cond}: {e}")

# Panggil fungsi agar langsung berjalan saat file di-import
load_all_artifacts()

def get_single_prediction(condition, df_subset):
    """Fungsi helper untuk melakukan prediksi satu kondisi secara spesifik."""
    preprocessor = ARTIFACTS[condition]["preprocessor"]
    model = ARTIFACTS[condition]["model"]
    label_encoder = ARTIFACTS[condition]["label_encoder"]
    
    X_processed = preprocessor.transform(df_subset)
    pred_encoded = model.predict(X_processed)[0]
    pred_label = label_encoder.inverse_transform([pred_encoded])[0]
    probs = model.predict_proba(X_processed)[0]
    
    return {
        "prediction": str(pred_label),
        "confidence": float(max(probs))
    }

def predict_all_conditions(input_data: dict):
    """Fungsi utama untuk memecah data dan mengeksekusi ketiga model sekaligus."""
    df = pd.DataFrame([input_data])
    
    demographics = ['Age', 'Gender', 'University', 'Department', 'Academic_Year', 'CGPA', 'Scholarship']
    
    # Memfilter kolom khusus untuk masing-masing model
    stress_cols = demographics + [f'Q{i}' for i in range(1, 11)]
    anxiety_cols = demographics + [f'AQ{i}' for i in range(1, 8)]
    depression_cols = demographics + [f'DQ{i}' for i in range(1, 10)]
    
    return {
        "stress": get_single_prediction("stress", df[stress_cols]),
        "anxiety": get_single_prediction("anxiety", df[anxiety_cols]),
        "depression": get_single_prediction("depression", df[depression_cols])
    }



# import os
# import joblib
# import pandas as pd

# # Menentukan jalur absolut ke folder 'models' di luar folder backend
# BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
# MODELS_DIR = os.path.join(BASE_DIR, "models")

# class MLService:
#     def __init__(self):
#         self.model = None
#         self.preprocessor = None
#         self.label_encoder = None
#         self.load_models()
        
#     def load_models(self):
#         try:
#             self.model = joblib.load(os.path.join(MODELS_DIR, "model.pkl"))
#             self.preprocessor = joblib.load(os.path.join(MODELS_DIR, "preprocessor.pkl"))
#             self.label_encoder = joblib.load(os.path.join(MODELS_DIR, "label_encoder.pkl"))
#             print("[INFO] Model Machine Learning berhasil dimuat ke memori!")
#         except Exception as e:
#             print(f"[ERROR] Gagal memuat model: {e}")
            
#     def predict(self, input_data: dict):
#         # 1. Konversi dictionary input menjadi DataFrame (1 baris data)
#         df = pd.DataFrame([input_data])
        
#         # 2. Lakukan Preprocessing (Scaling & Encoding otomatis)
#         X_processed = self.preprocessor.transform(df)
        
#         # 3. Prediksi Label
#         pred_encoded = self.model.predict(X_processed)[0]
#         pred_label = self.label_encoder.inverse_transform([pred_encoded])[0]
        
#         # 4. Ambil Nilai Probabilitas (Confidence)
#         probs = self.model.predict_proba(X_processed)[0]
#         confidence = max(probs)
        
#         # 5. Petakan probabilitas ke nama kelas
#         classes = self.label_encoder.classes_
#         prob_dict = {classes[i]: float(probs[i]) for i in range(len(classes))}
        
#         return {
#             "prediction": str(pred_label),
#             "confidence": float(confidence),
#             "probabilities": prob_dict
#         }

# # Inisialisasi service agar siap dipakai
# ml_service = MLService()