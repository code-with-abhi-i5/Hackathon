# routers/complaints.py - Full complaint lifecycle + analytics

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Optional
from pydantic import BaseModel
from core.database import get_db
from core.security import get_current_user, require_role
from models.models import User, Complaint, ComplaintUpdate

router = APIRouter()

class ComplaintCreate(BaseModel):
    category: str
    description: str
    latitude: float
    longitude: float
    address: str
    district: str
    state: str
    anonymous: bool = False
    language: str = "en"

class ComplaintUpdateStatus(BaseModel):
    status: str
    note: Optional[str] = None

@router.post("/")
async def create_complaint(
    complaint: ComplaintCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    # AI processing would go here for severity, department, etc.
    # For now, basic creation
    db_complaint = Complaint(
        user_id=None if complaint.anonymous else current_user.id,
        category=complaint.category,
        description=complaint.description,
        latitude=complaint.latitude,
        longitude=complaint.longitude,
        address=complaint.address,
        district=complaint.district,
        state=complaint.state,
        anonymous=complaint.anonymous,
        language=complaint.language,
        status="pending",
        severity="medium",  # Would be AI-determined
        department="general",  # Would be AI-determined
        blockchain_hash="placeholder"  # Would be computed
    )
    db.add(db_complaint)
    await db.commit()
    await db.refresh(db_complaint)
    return db_complaint

@router.get("/")
async def get_complaints(
    status: Optional[str] = Query(None),
    category: Optional[str] = Query(None),
    district: Optional[str] = Query(None),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    query = Complaint.__table__.select()
    if status:
        query = query.where(Complaint.status == status)
    if category:
        query = query.where(Complaint.category == category)
    if district:
        query = query.where(Complaint.district == district)

    # Citizens only see their own complaints
    if current_user.role == "citizen":
        query = query.where(Complaint.user_id == current_user.id)

    result = await db.execute(query)
    return result.scalars().all()

@router.get("/{complaint_id}")
async def get_complaint(
    complaint_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    complaint = await db.get(Complaint, complaint_id)
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")

    # Citizens only see their own
    if current_user.role == "citizen" and complaint.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    return complaint

@router.put("/{complaint_id}/status")
async def update_complaint_status(
    complaint_id: int,
    update: ComplaintUpdateStatus,
    current_user: User = Depends(require_role("officer")),
    db: AsyncSession = Depends(get_db)
):
    complaint = await db.get(Complaint, complaint_id)
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")

    complaint.status = update.status
    complaint.updated_at = None  # Trigger onupdate

    # Add update record
    db_update = ComplaintUpdate(
        complaint_id=complaint_id,
        officer_id=current_user.id,
        status=update.status,
        note=update.note
    )
    db.add(db_update)
    await db.commit()
    await db.refresh(complaint)
    return complaint