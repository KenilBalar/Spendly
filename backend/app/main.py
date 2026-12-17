import sqlite3
from contextlib import asynccontextmanager
from datetime import date

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware

from .database import get_db, init_db
from .schemas import CATEGORIES, Expense, ExpenseCreate, Stats


@asynccontextmanager
async def lifespan(_: FastAPI):
    init_db()
    yield


app = FastAPI(title="Spendly API", version="1.0.0", lifespan=lifespan)

# Allow the Ionic app (browser, Android and iOS) to call the API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def row_to_expense(row: sqlite3.Row) -> Expense:
    return Expense(**dict(row))


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/expenses", response_model=list[Expense])
def list_expenses(db: sqlite3.Connection = Depends(get_db)):
    rows = db.execute("SELECT * FROM expenses ORDER BY date DESC, id DESC").fetchall()
    return [row_to_expense(r) for r in rows]


@app.post("/expenses", response_model=Expense, status_code=status.HTTP_201_CREATED)
def create_expense(payload: ExpenseCreate, db: sqlite3.Connection = Depends(get_db)):
    amount = round(payload.amount, 2)
    cur = db.execute(
        "INSERT INTO expenses (title, amount, category, date) VALUES (?, ?, ?, ?)",
        (payload.title.strip(), amount, payload.category, payload.date.isoformat()),
    )
    db.commit()
    return Expense(id=cur.lastrowid, **payload.model_dump(exclude={"amount"}), amount=amount)


@app.delete("/expenses/{expense_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_expense(expense_id: int, db: sqlite3.Connection = Depends(get_db)):
    cur = db.execute("DELETE FROM expenses WHERE id = ?", (expense_id,))
    db.commit()
    if cur.rowcount == 0:
        raise HTTPException(status_code=404, detail="Expense not found")


@app.delete("/expenses", status_code=status.HTTP_204_NO_CONTENT)
def delete_all_expenses(db: sqlite3.Connection = Depends(get_db)):
    db.execute("DELETE FROM expenses")
    db.commit()


@app.get("/stats", response_model=Stats)
def get_stats(db: sqlite3.Connection = Depends(get_db)):
    rows = db.execute("SELECT amount, category, date FROM expenses").fetchall()
    month = date.today().isoformat()[:7]
    by_category = {c: 0.0 for c in CATEGORIES}
    total = this_month = 0.0
    for r in rows:
        total += r["amount"]
        by_category[r["category"]] += r["amount"]
        if r["date"].startswith(month):
            this_month += r["amount"]
    return Stats(
        total=round(total, 2),
        this_month=round(this_month, 2),
        by_category={k: round(v, 2) for k, v in by_category.items()},
        count=len(rows),
    )
