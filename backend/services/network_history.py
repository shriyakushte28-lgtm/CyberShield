
from sqlalchemy.orm import Session

from models.network_scan import NetworkScan, NetworkPort


def save_network_scan(db: Session, scan_data: dict):
    """
    Save a network scan and its detected ports
    into the database.
    """

    scan = NetworkScan(
        target=scan_data["target"],
        host_status=scan_data["host_status"],
        total_ports_checked=scan_data["total_ports_checked"]
    )

    # Add scan record
    db.add(scan)

    # Save scan to generate its ID
    db.flush()

    # Add discovered ports
    for port_data in scan_data["ports"]:
        port = NetworkPort(
            scan_id=scan.id,
            port=port_data["port"],
            protocol=port_data["protocol"],
            state=port_data["state"],
            service=port_data["service"]
        )

        db.add(port)

    # Commit scan and port records together
    db.commit()

    db.refresh(scan)

    return scan
