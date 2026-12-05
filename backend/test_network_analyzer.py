
from services.network_analyzer import analyze_port, analyze_scan


def test_open_high_risk_port():
    result = analyze_port({
        "port": 23,
        "protocol": "tcp",
        "state": "open",
        "service": "telnet"
    })

    assert result["risk"] == "High"
    assert result["service"] == "Telnet"


def test_open_medium_risk_port():
    result = analyze_port({
        "port": 135,
        "protocol": "tcp",
        "state": "open",
        "service": "msrpc"
    })

    assert result["risk"] == "Medium"


def test_unknown_open_port():
    result = analyze_port({
        "port": 9000,
        "protocol": "tcp",
        "state": "open",
        "service": "unknown"
    })

    assert result["risk"] == "Informational"


def test_closed_port_is_ignored():
    result = analyze_port({
        "port": 23,
        "protocol": "tcp",
        "state": "closed",
        "service": "telnet"
    })

    assert result is None


def test_filtered_port_is_ignored():
    result = analyze_port({
        "port": 445,
        "protocol": "tcp",
        "state": "filtered",
        "service": "microsoft-ds"
    })

    assert result is None


def test_analyze_multiple_ports():
    scan_data = {
        "ports": [
            {
                "port": 23,
                "protocol": "tcp",
                "state": "open",
                "service": "telnet"
            },
            {
                "port": 80,
                "protocol": "tcp",
                "state": "closed",
                "service": "http"
            },
            {
                "port": 9000,
                "protocol": "tcp",
                "state": "open",
                "service": "unknown"
            }
        ]
    }

    results = analyze_scan(scan_data)

    assert len(results) == 2
    assert results[0]["risk"] == "High"
    assert results[1]["risk"] == "Informational"
