"""Constants for the Powermesh Energie integration."""

from __future__ import annotations

from datetime import timedelta
from typing import Final

DOMAIN: Final = "powermesh_energy"
# Keep in sync with manifest.json.
VERSION: Final = "0.9.14"
# The powermesh.de REST transfer stays in the code base but is not offered or started.
CLOUD_TRANSFER_ENABLED: Final = False
API_RELEASE: Final = "0.4.1"
API_MAJOR: Final = 2
# Website-issued pairing codes require service release 0.4.1.
MIN_API_RELEASE: Final = API_RELEASE
CLIENT_ID: Final = f"homeassistant/{VERSION}"
DEFAULT_URL: Final = "https://api.powermesh.de"
CONF_API_KEY: Final = "api_key"
CONF_STORAGE_MODE: Final = "storage_mode"
CONF_PAIRING_LINKED: Final = "website_pairing_linked"
MODE_READINGS: Final = "readings"
MODE_SNAPSHOT: Final = "snapshot"
# Registration deadline seed (unix seconds); never credentials, email or invitation.
CONF_SETUP_EXPIRES_AT: Final = "account_setup_expires_at"
# Set when registration returned a key without a valid account status.
CONF_ACCOUNT_STATUS_UNKNOWN: Final = "account_status_unknown"
PAIRING_CODE_TTL_SECONDS: Final = 1800
PAIRING_URL: Final = "https://powermesh.de/?r=register&ha=1"
PAIRING_STORE: Final = f"{DOMAIN}.pending_pairing"

REGISTRATION_PATH: Final = "/api/v2/register"
REGISTRATION_CONSENT_VERSION: Final = "2026-11-13-ha-registration-v3"
ENERGY_CONSENT_VERSION: Final = "2026-11-13-rest-metadata-0.1.1"
ACCOUNT_SETUP_HOURS: Final = 168
PRIVACY_URL: Final = "https://powermesh.de/?r=security"
TERMS_URL: Final = "https://powermesh.de/?r=terms"
WEBSITE_URL: Final = "https://powermesh.de"
MAX_BODY_BYTES: Final = 131072

CONF_ENTITIES: Final = "entities"
CONF_USE_SUGGESTION: Final = "use_dashboard_suggestion"
CONF_MODE: Final = "mode"
MODE_LOCAL: Final = "local"
MODE_MONITOR: Final = "monitor"
CONF_ROLES: Final = "roles"
CONF_MONITORS: Final = "monitors"
CONF_AREAS: Final = "areas"
CONF_LABELS: Final = "labels"
CONF_SENSITIVITY: Final = "sensitivity"
CONF_NOTIFY_PERSISTENT: Final = "notify_persistent"
CONF_NOTIFY_ENTITY: Final = "notify_entity"
# Deviation threshold in multiples of the learned typical deviation.
SENSITIVITY_OPTIONS: Final[dict[str, float]] = {"low": 6.0, "medium": 4.0, "high": 3.0}
DEFAULT_SENSITIVITY: Final = "medium"
MAX_MONITORS: Final = 50
MAX_CANDIDATES: Final = 100
PROFILE_MIN_SAMPLES: Final = 7
PROFILE_MIN_OBSERVED_SECONDS: Final = 6 * 3600
LOCAL_ROLES: Final = ("solar_power", "grid_import_power", "grid_export_power", "battery_soc", "consumer_power")
CARD_URL: Final = "/powermesh-energy/powermesh-energy-card.js"
CONF_UPLOAD_INTERVAL: Final = "upload_interval"
# Per-entity smoothing option keys, see smoothing.OPTIONS.
CONF_SMOOTHING: Final = "smoothing"

DEFAULT_UPLOAD_INTERVAL: Final = "5min"
UPLOAD_INTERVAL: Final = timedelta(minutes=5)

INTERVAL_OPTIONS: Final = [
    "1min",
    "5min",
    "15min",
    "30min",
    "1h",
    "3h",
    "8h",
    "1day",
    "3days",
    "7days",
]

INTERVAL_MAP: Final[dict[str, timedelta]] = {
    "1min": timedelta(minutes=1),
    "5min": timedelta(minutes=5),
    "15min": timedelta(minutes=15),
    "30min": timedelta(minutes=30),
    "1h": timedelta(hours=1),
    "3h": timedelta(hours=3),
    "8h": timedelta(hours=8),
    "1day": timedelta(days=1),
    "3days": timedelta(days=3),
    "7days": timedelta(days=7),
}
MAX_READINGS_PER_REQUEST: Final = 200
STORAGE_VERSION: Final = 1
REQUEST_TIMEOUT_SECONDS: Final = 30
REST_BUFFER_FORMAT: Final = "rest-v2"

STATUS_OK: Final = "ok"
STATUS_PENDING: Final = "pending"
STATUS_OFFLINE: Final = "offline"
STATUS_RATE_LIMITED: Final = "rate_limited"
STATUS_AUTH_FAILED: Final = "auth_failed"
STATUS_CONSENT_REQUIRED: Final = "consent_required"
STATUS_REJECTED: Final = "rejected"
STATUS_UPDATE_REQUIRED: Final = "update_required"
STATUS_API_INCOMPATIBLE: Final = "api_incompatible"
STATUS_BUFFER_FULL: Final = "buffer_full"
STATUS_LIMITS_UNKNOWN: Final = "limits_unknown"
STATUSES: Final = [
    STATUS_PENDING,
    STATUS_OK,
    STATUS_OFFLINE,
    STATUS_RATE_LIMITED,
    STATUS_AUTH_FAILED,
    STATUS_CONSENT_REQUIRED,
    STATUS_REJECTED,
    STATUS_UPDATE_REQUIRED,
    STATUS_API_INCOMPATIBLE,
    STATUS_BUFFER_FULL,
    STATUS_LIMITS_UNKNOWN,
]
