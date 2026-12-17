from datetime import date
from typing import Literal

from pydantic import BaseModel, Field

Category = Literal["Food", "Transport", "Shopping", "Bills", "Fun", "Other"]
CATEGORIES: list[str] = ["Food", "Transport", "Shopping", "Bills", "Fun", "Other"]


class ExpenseCreate(BaseModel):
    title: str = Field(min_length=1, max_length=100)
    amount: float = Field(gt=0, le=1_000_000)
    category: Category
    date: date


class Expense(ExpenseCreate):
    id: int


class Stats(BaseModel):
    total: float
    this_month: float
    by_category: dict[str, float]
    count: int
