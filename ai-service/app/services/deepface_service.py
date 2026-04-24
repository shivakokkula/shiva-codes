from __future__ import annotations

import logging
from dataclasses import dataclass
from typing import Any

import numpy as np
import requests
from deepface import DeepFace

from app.core.config import settings

logger = logging.getLogger(__name__)


class FaceExtractionError(Exception):
    pass


class NoFaceDetectedError(FaceExtractionError):
    pass


class MultipleFacesDetectedError(FaceExtractionError):
    pass


@dataclass
class ExtractedFace:
    embedding: list[float]
    bbox: dict[str, int]
    confidence: float
    model_name: str


class DeepFaceService:
    def _fetch_image(self, image_url: str) -> np.ndarray:
        response = requests.get(image_url, timeout=settings.request_timeout_seconds)
        response.raise_for_status()
        image_bytes = np.frombuffer(response.content, np.uint8)
        import cv2

        decoded = cv2.imdecode(image_bytes, cv2.IMREAD_COLOR)
        if decoded is None:
            raise FaceExtractionError("Unable to decode image from URL")
        return decoded

    def extract_faces(self, image_url: str, enforce_single_face: bool = False) -> list[ExtractedFace]:
        image_np = self._fetch_image(image_url)

        face_regions = DeepFace.extract_faces(
            img_path=image_np,
            detector_backend=settings.deepface_detector,
            enforce_detection=False,
            align=True,
        )

        if not face_regions:
            raise NoFaceDetectedError("No face detected in image")

        if enforce_single_face and len(face_regions) != 1:
            raise MultipleFacesDetectedError(
                f"Expected exactly 1 face, found {len(face_regions)}"
            )

        embeddings_raw: list[dict[str, Any]] = DeepFace.represent(
            img_path=image_np,
            model_name=settings.deepface_model,
            detector_backend=settings.deepface_detector,
            enforce_detection=False,
            align=True,
        )

        if not embeddings_raw:
            raise NoFaceDetectedError("No embedding could be generated")

        results: list[ExtractedFace] = []
        for item in embeddings_raw:
            region = item.get("facial_area", {})
            results.append(
                ExtractedFace(
                    embedding=item["embedding"],
                    bbox={
                        "x": int(region.get("x", 0)),
                        "y": int(region.get("y", 0)),
                        "width": int(region.get("w", 0)),
                        "height": int(region.get("h", 0)),
                    },
                    confidence=float(item.get("face_confidence", 0.0)),
                    model_name=settings.deepface_model,
                )
            )

        if enforce_single_face and len(results) != 1:
            raise MultipleFacesDetectedError(
                f"Expected exactly 1 embedding, found {len(results)}"
            )

        return results
