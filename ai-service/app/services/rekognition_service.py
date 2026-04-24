from __future__ import annotations

import logging

import boto3
import requests

from app.core.config import settings
from app.services.deepface_service import (
    FaceExtractionError,
    MultipleFacesDetectedError,
    NoFaceDetectedError,
    ExtractedFace,
)

logger = logging.getLogger(__name__)


class RekognitionService:
    def __init__(self) -> None:
        self.client = boto3.client("rekognition", region_name=settings.aws_region)

    def extract_faces(self, image_url: str, enforce_single_face: bool = False) -> list[ExtractedFace]:
        image_bytes = requests.get(image_url, timeout=settings.request_timeout_seconds).content

        response = self.client.detect_faces(
            Image={"Bytes": image_bytes},
            Attributes=["DEFAULT"],
        )

        details = response.get("FaceDetails", [])
        if not details:
            raise NoFaceDetectedError("No face detected by Rekognition")

        if enforce_single_face and len(details) != 1:
            raise MultipleFacesDetectedError(
                f"Expected exactly 1 face, found {len(details)}"
            )

        # Rekognition doesn't return high-dimensional face embeddings directly;
        # for MVP compatibility we return detection metadata and raise explicit guidance.
        raise FaceExtractionError(
            "AWS Rekognition detect_faces does not return embeddings; use DeepFace for vector extraction or a Rekognition collection workflow."
        )
