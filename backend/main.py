from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from models.grid import GridRequest, GridResponse
from algorithms.bfs import bfs
from algorithms.dfs import dfs
from algorithms.dijkstra import dijkstra
from algorithms.astar import astar

app = FastAPI(
    title="AlgoPath Visualizer API",
    description="Backend API for visualizing pathfinding algorithms (BFS, DFS, Dijkstra, A*)",
    version="1.0.0",
)

# CORS middleware — allow all origins for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    """Root endpoint returning API info."""
    return {"message": "AlgoPath Visualizer API"}


@app.post("/algorithm/bfs", response_model=GridResponse)
def run_bfs(request: GridRequest):
    """Run Breadth-First Search on the provided grid."""
    result = bfs(request.rows, request.cols, request.start, request.end, request.walls)
    return GridResponse(**result)


@app.post("/algorithm/dfs", response_model=GridResponse)
def run_dfs(request: GridRequest):
    """Run Depth-First Search on the provided grid."""
    result = dfs(request.rows, request.cols, request.start, request.end, request.walls)
    return GridResponse(**result)


@app.post("/algorithm/dijkstra", response_model=GridResponse)
def run_dijkstra(request: GridRequest):
    """Run Dijkstra's algorithm on the provided grid."""
    result = dijkstra(request.rows, request.cols, request.start, request.end, request.walls)
    return GridResponse(**result)


@app.post("/algorithm/astar", response_model=GridResponse)
def run_astar(request: GridRequest):
    """Run A* Search on the provided grid."""
    result = astar(request.rows, request.cols, request.start, request.end, request.walls)
    return GridResponse(**result)
