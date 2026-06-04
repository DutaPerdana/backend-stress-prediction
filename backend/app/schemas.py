from pydantic import BaseModel, Field

class PredictRequest(BaseModel):
    # Demografi (Sama untuk semua)
    Age: str = Field(..., example="18-22")
    Gender: str = Field(..., example="Male")
    University: str = Field(..., example="Politeknik Negeri Medan")
    Department: str = Field(..., example="Teknik Komputer")
    Academic_Year: str = Field(..., example="3rd Year")
    CGPA: str = Field(..., example="3.50 - 4.00")
    Scholarship: str = Field(..., example="No")
    
    # Kuesioner Stress (10 Soal)
    Q1: int; Q2: int; Q3: int; Q4: int; Q5: int; Q6: int; Q7: int; Q8: int; Q9: int; Q10: int
    
    # Kuesioner Anxiety (7 Soal)
    AQ1: int; AQ2: int; AQ3: int; AQ4: int; AQ5: int; AQ6: int; AQ7: int
    
    # Kuesioner Depression (9 Soal)
    DQ1: int; DQ2: int; DQ3: int; DQ4: int; DQ5: int; DQ6: int; DQ7: int; DQ8: int; DQ9: int

class ConditionResult(BaseModel):
    prediction: str
    confidence: float

class PredictResponse(BaseModel):
    stress: ConditionResult
    anxiety: ConditionResult
    depression: ConditionResult



# from pydantic import BaseModel, Field

# class PredictRequest(BaseModel):
#     Age: str = Field(..., example="18-22")
#     Gender: str = Field(..., example="Male")
#     University: str = Field(..., example="Harvard University")
#     Department: str = Field(..., example="Computer Science")
#     Academic_Year: str = Field(..., example="3rd Year")
#     CGPA: str = Field(..., example="3.50 - 4.00")
#     Scholarship: str = Field(..., example="No")
#     Q1: int = Field(..., ge=0, le=4, example=3)
#     Q2: int = Field(..., ge=0, le=4, example=2)
#     Q3: int = Field(..., ge=0, le=4, example=4)
#     Q4: int = Field(..., ge=0, le=4, example=1)
#     Q5: int = Field(..., ge=0, le=4, example=2)
#     Q6: int = Field(..., ge=0, le=4, example=3)
#     Q7: int = Field(..., ge=0, le=4, example=2)
#     Q8: int = Field(..., ge=0, le=4, example=4)
#     Q9: int = Field(..., ge=0, le=4, example=1)
#     Q10: int = Field(..., ge=0, le=4, example=2)

# class PredictResponse(BaseModel):
#     prediction: str
#     confidence: float
#     probabilities: dict