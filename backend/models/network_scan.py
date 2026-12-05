
from sqlalchemy import (
    Column,
    Integer,
    String,
    DateTime,
    ForeignKey
)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from database.database import Base


class NetworkScan(Base):
    __tablename__ = "network_scans"

    id = Column(Integer, primary_key=True, index=True)

    target = Column(String(45), nullable=False)

    host_status = Column(String(20), nullable=False)

    total_ports_checked = Column(Integer, nullable=False)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    ports = relationship(
        "NetworkPort",
        back_populates="scan",
        cascade="all, delete-orphan"
    )


class NetworkPort(Base):
    __tablename__ = "network_ports"

    id = Column(Integer, primary_key=True, index=True)

    scan_id = Column(
        Integer,
        ForeignKey("network_scans.id"),
        nullable=False
    )

    port = Column(Integer, nullable=False)

    protocol = Column(String(10), nullable=False)

    state = Column(String(20), nullable=False)

    service = Column(String(100), nullable=True)

    scan = relationship(
        "NetworkScan",
        back_populates="ports"
    )
