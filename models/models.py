# models/models.py - All DB models

from sqlalchemy import Column, Integer, String, Text, Boolean, Float, DateTime, ForeignKey, Enum
from sqlalchemy.orm import relationship
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime

Base = declarative_base()

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(Enum("citizen", "officer", "admin", "auditor", name="user_role"))
    aadhaar_hash = Column(String)
    preferred_language = Column(String, default="en")
    token_balance = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class Complaint(Base):
    __tablename__ = "complaints"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    category = Column(String)
    description = Column(Text)
    photo_url = Column(String, nullable=True)
    latitude = Column(Float)
    longitude = Column(Float)
    address = Column(String)
    district = Column(String)
    state = Column(String)
    anonymous = Column(Boolean, default=False)
    language = Column(String, default="en")
    status = Column(Enum("pending", "verified", "assigned", "in_progress", "resolved", "rejected", name="complaint_status"))
    severity = Column(Enum("low", "medium", "high", "urgent", name="complaint_severity"))
    department = Column(String)
    assigned_officer_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    blockchain_hash = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class ComplaintUpdate(Base):
    __tablename__ = "complaint_updates"

    id = Column(Integer, primary_key=True, index=True)
    complaint_id = Column(Integer, ForeignKey("complaints.id"))
    officer_id = Column(Integer, ForeignKey("users.id"))
    status = Column(String)
    note = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

class LandRecord(Base):
    __tablename__ = "land_records"

    id = Column(Integer, primary_key=True, index=True)
    survey_number = Column(String, unique=True)
    owner_name = Column(String)
    aadhaar_hash = Column(String)
    area = Column(Float)
    district = Column(String)
    state = Column(String)
    latitude = Column(Float)
    longitude = Column(Float)
    document_hash = Column(String)
    blockchain_hash = Column(String)
    nft_token_id = Column(String, nullable=True)
    disputed = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class GovernmentContract(Base):
    __tablename__ = "government_contracts"

    id = Column(Integer, primary_key=True, index=True)
    department = Column(String)
    contractor = Column(String)
    value = Column(Float)
    start_date = Column(DateTime)
    end_date = Column(DateTime, nullable=True)
    tender_number = Column(String)
    status = Column(Enum("active", "completed", "cancelled", name="contract_status"))
    document_hash = Column(String)
    blockchain_hash = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)

class BudgetEntry(Base):
    __tablename__ = "budget_entries"

    id = Column(Integer, primary_key=True, index=True)
    department = Column(String)
    fiscal_year = Column(String)
    category = Column(String)
    allocated_amount = Column(Float)
    spent_amount = Column(Float, default=0)
    is_anomaly = Column(Boolean, default=False)
    blockchain_hash = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)

class RTIRequest(Base):
    __tablename__ = "rti_requests"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    department = Column(String)
    subject = Column(String)
    description = Column(Text)
    status = Column(Enum("submitted", "processing", "responded", "rejected", name="rti_status"))
    due_date = Column(DateTime)
    response = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)