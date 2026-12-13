from pydantic_settings import BaseSettings, SettingsConfigDict

# Basesettings automatically reads env vars and validate them using pydantic

class Settings(BaseSettings):
    APP_NAME: str = "ORBIT"
    APP_VERSION: str = "0.1.0"
    DEBUG: bool = True

    GROQ_API_KEY: str = ""
    GROQ_MODEL: str = "openai/gpt-oss-20b"

    DATABASE_URL: str = "sqlite:///./orbit.db"
    REDIS_URL: str = "redis://localhost:6379/0"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
    )


settings = Settings()