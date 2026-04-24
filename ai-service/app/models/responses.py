from pydantic import BaseModel


class BoundingBox(BaseModel):
    x: int
    y: int
    width: int
    height: int


class FaceEmbedding(BaseModel):
    embedding: list[float]
    bbox: BoundingBox
    confidence: float
    model_name: str


class ExtractSingleResponse(BaseModel):
    face: FaceEmbedding


class BatchItemResult(BaseModel):
    image_url: str
    success: bool
    faces: list[FaceEmbedding] | None = None
    error: str | None = None


class ExtractBatchResponse(BaseModel):
    results: list[BatchItemResult]
