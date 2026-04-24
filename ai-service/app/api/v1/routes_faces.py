from fastapi import APIRouter, HTTPException

from app.core.config import settings
from app.models.requests import ExtractBatchRequest, ExtractSingleRequest
from app.models.responses import (
    BatchItemResult,
    ExtractBatchResponse,
    ExtractSingleResponse,
    FaceEmbedding,
    BoundingBox,
)
from app.services.deepface_service import (
    DeepFaceService,
    FaceExtractionError,
    MultipleFacesDetectedError,
    NoFaceDetectedError,
)
from app.services.rekognition_service import RekognitionService

router = APIRouter(prefix="/faces", tags=["faces"])


service = RekognitionService() if settings.ai_provider == "rekognition" else DeepFaceService()


def _to_face_embedding(face) -> FaceEmbedding:
    return FaceEmbedding(
        embedding=face.embedding,
        bbox=BoundingBox(
            x=face.bbox["x"],
            y=face.bbox["y"],
            width=face.bbox["width"],
            height=face.bbox["height"],
        ),
        confidence=face.confidence,
        model_name=face.model_name,
    )


@router.post("/extract-single", response_model=ExtractSingleResponse)
def extract_single(payload: ExtractSingleRequest) -> ExtractSingleResponse:
    try:
        faces = service.extract_faces(
            image_url=str(payload.image_url),
            enforce_single_face=payload.enforce_single_face,
        )
        return ExtractSingleResponse(face=_to_face_embedding(faces[0]))
    except NoFaceDetectedError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
    except MultipleFacesDetectedError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
    except FaceExtractionError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail="Unexpected extraction error") from exc


@router.post("/extract-batch", response_model=ExtractBatchResponse)
def extract_batch(payload: ExtractBatchRequest) -> ExtractBatchResponse:
    results: list[BatchItemResult] = []

    for item in payload.items:
        try:
            faces = service.extract_faces(
                image_url=str(item.image_url),
                enforce_single_face=item.enforce_single_face,
            )
            results.append(
                BatchItemResult(
                    image_url=str(item.image_url),
                    success=True,
                    faces=[_to_face_embedding(face) for face in faces],
                )
            )
        except (NoFaceDetectedError, MultipleFacesDetectedError, FaceExtractionError) as exc:
            results.append(
                BatchItemResult(
                    image_url=str(item.image_url),
                    success=False,
                    error=str(exc),
                )
            )
        except Exception:
            results.append(
                BatchItemResult(
                    image_url=str(item.image_url),
                    success=False,
                    error="Unexpected extraction error",
                )
            )

    return ExtractBatchResponse(results=results)
