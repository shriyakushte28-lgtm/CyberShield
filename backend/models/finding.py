from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func

from database.database import Base


class Finding(Base):
    __tablename__ = "findings"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String(200), nullable=False)

    description = Column(Text, nullable=True)

    module = Column(String(50), nullable=False)

    severity = Column(String(20), nullable=False)

    status = Column(String(20), default="Open")

    created_at = Column(DateTime(timezone=True), server_default=func.now())