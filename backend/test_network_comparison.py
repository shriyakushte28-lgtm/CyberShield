
from types import SimpleNamespace

from services.network_comparison import compare_network_scans


def make_port(port, state, service):
    return SimpleNamespace(
        port=port,
        protocol="tcp",
        state=state,
        service=service
    )


def make_scan(scan_id, ports):
    return SimpleNamespace(
        id=scan_id,
        target="127.0.0.1",
        ports=ports
    )


def test_detect_newly_opened_port():
    older = make_scan(
        1,
        [make_port(135, "open", "msrpc")]
    )

    newer = make_scan(
        2,
        [
            make_port(135, "open", "msrpc"),
            make_port(3306, "open", "mysql")
        ]
    )

    result = compare_network_scans(older, newer)

    assert result["summary"]["newly_opened_count"] == 1
    assert result["newly_opened"][0]["port"] == 3306


def test_detect_closed_port():
    older = make_scan(
        1,
        [
            make_port(135, "open", "msrpc"),
            make_port(445, "open", "microsoft-ds")
        ]
    )

    newer = make_scan(
        2,
        [make_port(135, "open", "msrpc")]
    )

    result = compare_network_scans(older, newer)

    assert result["summary"]["closed_ports_count"] == 1
    assert result["closed_ports"][0]["port"] == 445


def test_detect_service_change():
    older = make_scan(
        1,
        [make_port(8080, "open", "http")]
    )

    newer = make_scan(
        2,
        [make_port(8080, "open", "http-proxy")]
    )

    result = compare_network_scans(older, newer)

    assert result["summary"]["service_changes_count"] == 1
    assert result["service_changes"][0]["old_service"] == "http"
    assert result["service_changes"][0]["new_service"] == "http-proxy"
