import heapq


def _manhattan_distance(a: tuple[int, int], b: tuple[int, int]) -> int:
    """Manhattan distance heuristic: |x1-x2| + |y1-y2|."""
    return abs(a[0] - b[0]) + abs(a[1] - b[1])


def astar(rows: int, cols: int, start: list[int], end: list[int], walls: list[list[int]]) -> dict:
    """
    A* Search on a 2D grid using heapq with Manhattan distance heuristic.
    f(n) = g(n) + h(n)

    Returns:
        dict with "visited" (list of [row, col] in visit order) and
        "path" (list of [row, col] from start to end, inclusive).
    """
    start_tuple = (start[0], start[1])
    end_tuple = (end[0], end[1])

    # Build wall set for O(1) lookup
    wall_set = set()
    for w in walls:
        wall_set.add((w[0], w[1]))

    # Edge cases
    if start_tuple == end_tuple:
        return {"visited": [], "path": [start]}

    if start_tuple in wall_set or end_tuple in wall_set:
        return {"visited": [], "path": []}

    # Directions: up, down, left, right
    directions = [(-1, 0), (1, 0), (0, -1), (0, 1)]

    visited_order = []
    visited_set = set()
    parent = {}
    g_score = {start_tuple: 0}

    # Priority queue: (f_score, g_score, row, col)
    # g_score is used as tiebreaker (prefer nodes closer to goal)
    h = _manhattan_distance(start_tuple, end_tuple)
    pq = [(h, 0, start_tuple[0], start_tuple[1])]

    while pq:
        f, g, r, c = heapq.heappop(pq)
        current = (r, c)

        if current in visited_set:
            continue

        visited_set.add(current)

        # Record visit (exclude start node for consistency)
        if current != start_tuple:
            visited_order.append([r, c])

        if current == end_tuple:
            # Reconstruct path from end to start, then reverse
            path = []
            node = end_tuple
            while node != start_tuple:
                path.append([node[0], node[1]])
                node = parent[node]
            path.append([start_tuple[0], start_tuple[1]])
            path.reverse()
            return {"visited": visited_order, "path": path}

        for dr, dc in directions:
            nr, nc = r + dr, c + dc
            neighbor = (nr, nc)
            new_g = g + 1

            if (
                0 <= nr < rows
                and 0 <= nc < cols
                and neighbor not in visited_set
                and neighbor not in wall_set
            ):
                if neighbor not in g_score or new_g < g_score[neighbor]:
                    g_score[neighbor] = new_g
                    parent[neighbor] = current
                    f_score = new_g + _manhattan_distance(neighbor, end_tuple)
                    heapq.heappush(pq, (f_score, new_g, nr, nc))

    # No path found
    return {"visited": visited_order, "path": []}
