
def compare_network_scans(older_scan, newer_scan):
    """
    Compare two network scans and identify changes
    in open ports and detected services.
    """

    if older_scan.target != newer_scan.target:
        raise ValueError(
            "Cannot compare scans of different targets."
        )

    # Include only ports currently recorded as open.
    older_ports = {
        (port.port, port.protocol): port
        for port in older_scan.ports
        if port.state.lower() == "open"
    }

    newer_ports = {
        (port.port, port.protocol): port
        for port in newer_scan.ports
        if port.state.lower() == "open"
    }

    older_keys = set(older_ports.keys())
    newer_keys = set(newer_ports.keys())

    # Ports that became open.
    newly_opened = []

    for key in sorted(newer_keys - older_keys):
        port = newer_ports[key]

        newly_opened.append({
            "port": port.port,
            "protocol": port.protocol,
            "service": port.service
        })

    # Ports that are no longer open.
    closed_ports = []

    for key in sorted(older_keys - newer_keys):
        port = older_ports[key]

        closed_ports.append({
            "port": port.port,
            "protocol": port.protocol,
            "service": port.service
        })

    # Services that changed on ports open in both scans.
    service_changes = []

    for key in sorted(older_keys & newer_keys):
        old_port = older_ports[key]
        new_port = newer_ports[key]

        old_service = old_port.service or "unknown"
        new_service = new_port.service or "unknown"

        if old_service != new_service:
            service_changes.append({
                "port": new_port.port,
                "protocol": new_port.protocol,
                "old_service": old_service,
                "new_service": new_service
            })

    return {
        "target": older_scan.target,
        "older_scan_id": older_scan.id,
        "newer_scan_id": newer_scan.id,
        "newly_opened": newly_opened,
        "closed_ports": closed_ports,
        "service_changes": service_changes,
        "summary": {
            "newly_opened_count": len(newly_opened),
            "closed_ports_count": len(closed_ports),
            "service_changes_count": len(service_changes),
            "total_changes": (
                len(newly_opened)
                + len(closed_ports)
                + len(service_changes)
            )
        }
    }
