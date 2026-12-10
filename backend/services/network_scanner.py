
import ipaddress
import os
import shutil
import subprocess
import xml.etree.ElementTree as ET


def get_authorized_targets():
    """
    Read explicitly authorized IP addresses from an environment variable.
    By default, only localhost is authorized.
    """
    configured_targets = os.getenv(
        "CYBERSHIELD_AUTHORIZED_TARGETS",
        "127.0.0.1"
    )

    targets = set()

    for target in configured_targets.split(","):
        target = target.strip()

        if not target:
            continue

        try:
            ip = ipaddress.ip_address(target)
        except ValueError:
            raise ValueError(
                f"Invalid IP address in authorized targets: {target}"
            )

        if not isinstance(ip, ipaddress.IPv4Address):
            raise ValueError("Only IPv4 targets are supported currently.")

        if not (ip.is_loopback or ip.is_private):
            raise ValueError(
                f"Target must be a loopback or private IPv4 address: {target}"
            )

        if (
            ip.is_multicast
            or ip.is_unspecified
            or ip.is_link_local
            or ip.is_reserved
            or ip == ipaddress.IPv4Address("255.255.255.255")
        ):
            raise ValueError(f"Target address is not allowed: {target}")

        targets.add(str(ip))

    return targets


def validate_scan_target(target: str) -> str:
    """
    Validate that a requested scan target is explicitly authorized.
    Returns the normalized IPv4 address.
    """
    if not isinstance(target, str) or not target.strip():
        raise ValueError("A target IP address is required.")

    try:
        ip = ipaddress.ip_address(target.strip())
    except ValueError:
        raise ValueError("Enter a valid IPv4 address.")

    if not isinstance(ip, ipaddress.IPv4Address):
        raise ValueError("Only IPv4 targets are supported currently.")

    if (
        ip.is_multicast
        or ip.is_unspecified
        or ip.is_link_local
        or ip.is_reserved
        or ip == ipaddress.IPv4Address("255.255.255.255")
    ):
        raise ValueError("This IP address is not an allowed scan target.")

    if not (ip.is_loopback or ip.is_private):
        raise ValueError("Only loopback and private IPv4 addresses are allowed.")

    authorized_targets = get_authorized_targets()

    if str(ip) not in authorized_targets:
        raise ValueError(
            "This target is not in CyberShield's authorized target list."
        )

    return str(ip)


def run_network_scan(target: str) -> dict:
    """
    Perform a basic TCP connect scan against an authorized target.
    Returns structured scan results.
    """

    # Validate target before executing Nmap
    validated_target = validate_scan_target(target)

    # Find Nmap executable
    nmap_path = shutil.which("nmap")

    if not nmap_path:
        raise RuntimeError("Nmap is not installed or not available in PATH.")

    # Build a controlled Nmap command
    command = [
        nmap_path,
        "-sT",
        "-sV",
        "-Pn",
        "-n",
        "-p",
        "1-1000",
        "-oX",
        "-",
        validated_target
    ]

    try:
        result = subprocess.run(
            command,
            capture_output=True,
            text=True,
            timeout=60,
            check=False
        )

        if result.returncode != 0:
            raise RuntimeError(
                result.stderr.strip() or "Nmap scan failed."
            )

        # Parse Nmap XML output
        root = ET.fromstring(result.stdout)

        host = root.find("host")

        if host is None:
            raise RuntimeError("Nmap returned no host information.")

        status_element = host.find("status")

        host_status = (
            status_element.get("state")
            if status_element is not None
            else "unknown"
        )

        ports = []

        for port in host.findall(".//port"):
            state_element = port.find("state")
            service_element = port.find("service")

            ports.append({
                "port": int(port.get("portid")),
                "protocol": port.get("protocol"),
                "state": (
                    state_element.get("state")
                    if state_element is not None
                    else "unknown"
                ),
                "service": (
                    service_element.get("name", "unknown")
                    if service_element is not None
                    else "unknown"
                ),
                "product": (
                    service_element.get("product")
                    if service_element is not None
                    else None
                ),
                "version": (
                    service_element.get("version")
                    if service_element is not None
                    else None
                ),
                "extra_info": (
                    service_element.get("extrainfo")
                    if service_element is not None
                    else None
                )
            })

        return {
            "target": validated_target,
            "host_status": host_status,
            "total_ports_checked": 1000,
            "ports": ports
        }

    except subprocess.TimeoutExpired:
        raise RuntimeError("Nmap scan timed out after 60 seconds.")

    except ET.ParseError:
        raise RuntimeError("Unable to parse Nmap scan results.")
