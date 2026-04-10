# core/config.py - Pydantic settings

from pydantic_settings import BaseSettings
from typing import List, Optional

class Settings(BaseSettings):
    # Database
    database_url: str = "sqlite+aiosqlite:///./civicchain.db"

    # Security
    secret_key: str = "your-secret-key-here"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30

    # AI
    ai_api_key: Optional[str] = None
    local_ai_url: Optional[str] = None

    # Blockchain
    blockchain_rpc_url: str = "https://polygon-mumbai.infura.io/v3/YOUR_PROJECT_ID"
    private_key: Optional[str] = None

    # CORS
    cors_origins: List[str] = ["*"]

    class Config:
        env_file = ".env"

settings = Settings()