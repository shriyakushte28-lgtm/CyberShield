
from sqlalchemy.orm import Session

from models.finding import Finding


def save_network_findings(
    db: Session,
    scan_data: dict,
    analysis: list
) -> list:
    """
    Convert High and Medium network risk observations
    into persistent CyberShield findings.

    Avoid duplicate findings that are already Open.
    """

    created_findings = []

    target = scan_data["target"]

    for item in analysis:

        severity = item["risk"]

        # Only save actionable High and Medium observations
        if severity not in ("High", "Medium"):
            continue

        title = (
            f"{item['service']} service exposed "
            f"on {target}:{item['port']}"
        )

        # Check whether an identical Open finding already exists
        existing = (
            db.query(Finding)
            .filter(
                Finding.title == title,
                Finding.module == "Network",
                Finding.status == "Open"
            )
            .first()
        )

        if existing:
            continue

        description = (
            f"Target: {target}\n"
            f"Port: {item['port']}\n"
            f"Protocol: {item['protocol']}\n"
            f"Service: {item['service']}\n"
            f"Reason: {item['reason']}\n"
            f"Recommendation: {item['recommendation']}"
        )

        finding = Finding(
            title=title,
            description=description,
            module="Network",
            severity=severity
        )

        db.add(finding)
        created_findings.append(finding)

    # Save all newly created findings together
    if created_findings:
        db.commit()

        for finding in created_findings:
            db.refresh(finding)

    return created_findings
