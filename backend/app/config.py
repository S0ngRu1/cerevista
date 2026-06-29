from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "CereVista API"
    api_prefix: str = "/api/v1"
    upload_dir: str = "uploads"
    cors_origins: list[str] = ["http://localhost:3000"]
    max_upload_mb: int = 50

    class Config:
        env_file = ".env"


settings = Settings()
