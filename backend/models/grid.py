from pydantic import BaseModel


class GridRequest(BaseModel):
    rows: int
    cols: int
    start: list[int]
    end: list[int]
    walls: list[list[int]]


class GridResponse(BaseModel):
    visited: list[list[int]]
    path: list[list[int]]
    distance: int | None = None
