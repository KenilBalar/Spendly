import os
import sqlite3
from collections.abc import Iterator

DB_PATH = os.getenv("SPENDLY_DB", "spendly.db")


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with get_connection() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS expenses (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                amount REAL NOT NULL,
                category TEXT NOT NULL,
                date TEXT NOT NULL
            )
            """
        )


def get_db() -> Iterator[sqlite3.Connection]:
    """FastAPI dependency: opens a connection per request and closes it afterwards."""
    conn = get_connection()
    try:
        yield conn
    finally:
        conn.close()
