def dfs(rows: int, cols: int, start: list[int], end: list[int], walls: list[list[int]]) -> dict:
    """
    Depth-First Search on a 2D grid using an explicit stack.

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

    stack = [start_tuple]

    while stack:
        current = stack.pop()

        if current in visited_set:
            continue

        visited_set.add(current)

        # Record visit (exclude start node for consistency)
        if current != start_tuple:
            visited_order.append([current[0], current[1]])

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
            nr, nc = current[0] + dr, current[1] + dc
            neighbor = (nr, nc)

            if 0 <= nr < rows and 0 <= nc < cols and neighbor not in visited_set and neighbor not in wall_set:
                if neighbor not in parent:
                    parent[neighbor] = current
                stack.append(neighbor)

    # No path found
    return {"visited": visited_order, "path": []}
