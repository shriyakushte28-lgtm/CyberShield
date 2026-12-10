
# Ports that commonly deserve additional security review.
PORT_RISK_RULES = {
    21: {
        "risk": "High",
        "service": "FTP",
        "reason": "FTP may transmit credentials and data without encryption.",
        "recommendation": "Prefer SFTP or FTPS and disable unencrypted FTP."
    },
    23: {
        "risk": "High",
        "service": "Telnet",
        "reason": "Telnet does not encrypt communication.",
        "recommendation": "Disable Telnet and use SSH for remote administration."
    },
    135: {
        "risk": "Medium",
        "service": "MSRPC",
        "reason": "Windows RPC exposure may increase the attack surface.",
        "recommendation": "Restrict RPC access to trusted systems using firewall rules."
    },
    139: {
        "risk": "High",
        "service": "NetBIOS",
        "reason": "NetBIOS exposure can reveal network information.",
        "recommendation": "Disable NetBIOS where unnecessary and restrict network access."
    },
    445: {
        "risk": "High",
        "service": "SMB",
        "reason": "SMB exposure can create risks if misconfigured or unpatched.",
        "recommendation": "Restrict SMB to trusted networks and keep systems patched."
    },
    3389: {
        "risk": "High",
        "service": "RDP",
        "reason": "Exposed Remote Desktop can be targeted for unauthorized access.",
        "recommendation": "Restrict RDP access, use MFA and consider a VPN."
    },
    3306: {
        "risk": "High",
        "service": "MySQL",
        "reason": "Database services should not be unnecessarily exposed.",
        "recommendation": "Restrict database access to trusted application hosts."
    },
    5432: {
        "risk": "High",
        "service": "PostgreSQL",
        "reason": "Database services should not be unnecessarily exposed.",
        "recommendation": "Restrict database access to trusted application hosts."
    },
    8080: {
        "risk": "Medium",
        "service": "HTTP Alternative",
        "reason": "An HTTP service may expose an application without transport encryption.",
        "recommendation": "Verify the service and use HTTPS where appropriate."
    },
}

def build_service_evidence(port_data: dict) -> str:
    """
    Build evidence using service details identified by Nmap.
    """

    details = []

    if port_data.get("service"):
        details.append(f"Service: {port_data['service']}")

    if port_data.get("product"):
        details.append(f"Product: {port_data['product']}")

    if port_data.get("version"):
        details.append(f"Version: {port_data['version']}")

    if port_data.get("extra_info"):
        details.append(f"Additional information: {port_data['extra_info']}")

    return (
        " | ".join(details)
        if details
        else "Nmap could not identify additional service details."
    )

def analyze_port(port_data: dict) -> dict | None:
    """
    Assess an Nmap port record.

    Only open ports are classified.
    Unknown ports are not automatically treated as vulnerabilities.
    """

    if port_data.get("state") != "open":
        return None

    port_number = port_data.get("port")

    rule = PORT_RISK_RULES.get(port_number)

    if rule is None:
        return {
            "port": port_number,
            "protocol": port_data.get("protocol"),
            "service": port_data.get("service") or "unknown",
            "risk": "Informational",
            "title": f"Open port {port_number} detected",
            "reason": "An open port was detected. Its security impact requires further investigation.",
            "recommendation": "Verify that this service is required and restrict access to trusted systems.",
            "evidence": build_service_evidence(port_data),
        }

    return {
        "port": port_number,
        "protocol": port_data.get("protocol"),
        "service": rule["service"],
        "risk": rule["risk"],
        "title": f"{rule['service']} service detected on port {port_number}",
        "reason": rule["reason"],
        "recommendation": rule["recommendation"],
        "evidence": build_service_evidence(port_data),
    }


def analyze_scan(scan_data: dict) -> list:
    """
    Analyse all Nmap port records and return security observations.
    """

    findings = []

    for port_data in scan_data.get("ports", []):
        finding = analyze_port(port_data)

        if finding is not None:
            findings.append(finding)

    return findings
