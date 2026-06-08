import heapq


def dijkstra(rows: int, cols: int, start: list[int], end: list[int], walls: list[list[int]]) -> dict:
    """
    Dijkstra's algorithm on a 2D grid using heapq. All edge costs = 1.

    Returns:
        dict with "visited" (list of [row, col] in visit order),
        "path" (list of [row, col] from start to end, inclusive),
        and "distance" (int, total cost of the shortest path).
    """
    start_tuple = (start[0], start[1])
    end_tuple = (end[0], end[1])

    # Build wall set for O(1) lookup
    wall_set = set()
    for w in walls:
        wall_set.add((w[0], w[1]))

    # Edge cases
    if start_tuple == end_tuple:
        return {"visited": [], "path": [start], "distance": 0}

    if start_tuple in wall_set or end_tuple in wall_set:
        return {"visited": [], "path": [], "distance": None}

    # Directions: up, down, left, right
    directions = [(-1, 0), (1, 0), (0, -1), (0, 1)]

    visited_order = []
    visited_set = set()
    parent = {}
    dist = {start_tuple: 0}

    # Priority queue: (cost, row, col)
    pq = [(0, start_tuple[0], start_tuple[1])]

    while pq:
        cost, r, c = heapq.heappop(pq)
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
            return {"visited": visited_order, "path": path, "distance": cost}

        for dr, dc in directions:
            nr, nc = r + dr, c + dc
            neighbor = (nr, nc)
            new_cost = cost + 1

            if (
                0 <= nr < rows
                and 0 <= nc < cols
                and neighbor not in visited_set
                and neighbor not in wall_set
            ):
                if neighbor not in dist or new_cost < dist[neighbor]:
                    dist[neighbor] = new_cost
                    parent[neighbor] = current
                    heapq.heappush(pq, (new_cost, nr, nc))

    # No path found
    return {"visited": visited_order, "path": [], "distance": None}
