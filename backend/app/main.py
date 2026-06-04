from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.schemas import PredictRequest, PredictResponse
from app.ml_service import predict_all_conditions

app = FastAPI(
    title="Comprehensive Mental Health API",
    description="API untuk memprediksi tingkat Stress, Anxiety, dan Depression mahasiswa.",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def health_check():
    return {
        "status": "Ready", 
        "message": "API Multi-Model is running. Go to http://127.0.0.1:8000/docs"
    }

@app.post("/predict", response_model=PredictResponse)
def predict_mental_health(request: PredictRequest):
    try:
        input_data = request.model_dump()
        # Menggunakan fungsi fungsional murni
        result = predict_all_conditions(input_data)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))



# from fastapi import FastAPI, HTTPException
# from fastapi.middleware.cors import CORSMiddleware
# from app.schemas import PredictRequest, PredictResponse
# from app.ml_service import ml_service

# app = FastAPI(
#     title="Student Stress Prediction API",
#     description="API untuk memprediksi tingkat stress mahasiswa berbasis Machine Learning.",
#     version="1.0.0"
# )

# # Konfigurasi CORS agar React (Frontend) diizinkan menembak API ini
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"], # Saat produksi ganti dengan domain frontend
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# @app.get("/")
# def health_check():
#     """Endpoint untuk mengecek apakah server hidup."""
#     return {
#         "status": "Ready", 
#         "message": "API is running. Buka http://127.0.0.1:8000/docs untuk Swagger UI."
#     }

# @app.post("/predict", response_model=PredictResponse)
# def predict_stress(request: PredictRequest):
#     """Endpoint utama untuk melakukan prediksi."""
#     try:
#         # Pydantic otomatis memvalidasi, kita tinggal ubah jadi dictionary
#         input_data = request.model_dump()
#         result = ml_service.predict(input_data)
#         return result
#     except Exception as e:
#         # Jika terjadi error saat prediksi, lempar status 500
#         raise HTTPException(status_code=500, detail=str(e))