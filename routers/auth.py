# routers/auth.py - Register, login, profile

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from pydantic import BaseModel, EmailStr
from core.database import get_db
from core.security import get_current_user, get_password_hash, verify_password, create_access_token
from models.models import User

router = APIRouter()

class UserRegister(BaseModel):
    email: EmailStr
    password: str
    role: str = "citizen"
    aadhaar_hash: str
    preferred_language: str = "en"

class UserLogin(BaseModel):
    email: EmailStr
    password: str

@router.post("/register")
async def register(user: UserRegister, db: AsyncSession = Depends(get_db)):
    # Check if user exists
    existing = await db.execute(User.__table__.select().where(User.email == user.email))
    if existing.scalar_one_or_none():
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed_password = get_password_hash(user.password)
    db_user = User(
        email=user.email,
        hashed_password=hashed_password,
        role=user.role,
        aadhaar_hash=user.aadhaar_hash,
        preferred_language=user.preferred_language
    )
    db.add(db_user)
    await db.commit()
    await db.refresh(db_user)
    return {"message": "User registered successfully"}

@router.post("/login")
async def login(user: UserLogin, db: AsyncSession = Depends(get_db)):
    db_user = await db.execute(User.__table__.select().where(User.email == user.email))
    db_user = db_user.scalar_one_or_none()
    if not db_user or not verify_password(user.password, db_user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    access_token = create_access_token(data={"sub": db_user.email})
    return {"access_token": access_token, "token_type": "bearer"}

@router.get("/profile")
async def get_profile(current_user: User = Depends(get_current_user)):
    return {
        "id": current_user.id,
        "email": current_user.email,
        "role": current_user.role,
        "preferred_language": current_user.preferred_language,
        "token_balance": current_user.token_balance
    }