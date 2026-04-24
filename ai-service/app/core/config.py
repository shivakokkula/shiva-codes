from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "FaceMatch AI Service"
    app_env: str = "development"
    log_level: str = "INFO"

    ai_provider: str = "deepface"  # deepface | rekognition
    deepface_model: str = "Facenet512"
    deepface_detector: str = "retinaface"
    enforce_single_face: bool = True

    aws_region: str = "us-east-1"
    aws_rekognition_enabled: bool = False

    request_timeout_seconds: int = 30

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


settings = Settings()
