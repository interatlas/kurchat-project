import heapq
from typing import Dict, List, Optional
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

router = APIRouter(prefix="/api", tags=["Алгоритмы"])


class NodeInput(BaseModel):
    id: str


class EdgeInput(BaseModel):
    id: str
    source: str
    target: str
    weight: float = Field(..., gt=0, description="Вес ребра должен быть больше 0")
    directed: bool = False


class DijkstraRequest(BaseModel):
    nodes: List[NodeInput]
    edges: List[EdgeInput]
    start: str
    end: str


@router.post("/dijkstra")
async def run_dijkstra(payload: DijkstraRequest):
    node_ids = [n.id for n in payload.nodes]
    if payload.start not in node_ids or payload.end not in node_ids:
        raise HTTPException(status_code=400, detail="Стартовая или конечная вершина не найдена в графе.")

    # Строим список смежности: {u: [(v, weight, edge_id), ...]}
    adjacency: Dict[str, List[tuple]] = {nid: [] for nid in node_ids}
    for edge in payload.edges:
        if edge.source in adjacency and edge.target in adjacency:
            adjacency[edge.source].append((edge.target, edge.weight, edge.id))
            if not edge.directed:
                adjacency[edge.target].append((edge.source, edge.weight, edge.id))

    distances: Dict[str, float] = {nid: float("inf") for nid in node_ids}
    previous: Dict[str, Optional[str]] = {nid: None for nid in node_ids}
    previous_edge: Dict[str, Optional[str]] = {nid: None for nid in node_ids}
    visited: set = set()

    distances[payload.start] = 0.0
    heap: List[tuple] = [(0.0, payload.start)]
    steps: List[dict] = []

    def serialize_dist() -> Dict[str, Optional[float]]:
        return {k: (None if v == float("inf") else round(v, 2)) for k, v in distances.items()}

    steps.append({
        "type": "init",
        "current": payload.start,
        "visited": [],
        "active_edge": None,
        "distances": serialize_dist(),
        "previous": dict(previous),
        "path_nodes": [],
        "path_edges": [],
        "message": f"Старт из вершины {payload.start}: расстояние равно 0, для остальных вершин — ∞.",
    })

    while heap:
        curr_dist, u = heapq.heappop(heap)
        if u in visited:
            continue

        visited.add(u)
        steps.append({
            "type": "visit",
            "current": u,
            "visited": sorted(list(visited)),
            "active_edge": None,
            "distances": serialize_dist(),
            "previous": dict(previous),
            "path_nodes": [],
            "path_edges": [],
            "message": f"Выбираем непосещенную вершину {u} с минимальной меткой ({round(curr_dist, 2)}).",
        })

        if u == payload.end:
            break

        for v, weight, edge_id in adjacency[u]:
            if v in visited:
                continue

            new_dist = curr_dist + weight
            old_dist = distances[v]

            if new_dist < old_dist:
                distances[v] = new_dist
                previous[v] = u
                previous_edge[v] = edge_id
                heapq.heappush(heap, (new_dist, v))
                old_str = "∞" if old_dist == float("inf") else str(round(old_dist, 2))
                msg = (
                    f"Релаксация ребра {u} → {v} (вес {weight}): "
                    f"{round(curr_dist, 2)} + {weight} = {round(new_dist, 2)} меньше {old_str}. Обновляем метку {v}."
                )
            else:
                msg = (
                    f"Проверка ребра {u} → {v} (вес {weight}): "
                    f"путь {round(new_dist, 2)} не короче текущего ({round(old_dist, 2)}). Оставляем без изменений."
                )

            steps.append({
                "type": "relax",
                "current": u,
                "neighbor": v,
                "visited": sorted(list(visited)),
                "active_edge": edge_id,
                "distances": serialize_dist(),
                "previous": dict(previous),
                "path_nodes": [],
                "path_edges": [],
                "message": msg,
            })

    # Восстановление кратчайшего пути
    path_nodes: List[str] = []
    path_edges: List[str] = []
    found = distances[payload.end] != float("inf")

    if found:
        curr: Optional[str] = payload.end
        while curr is not None:
            path_nodes.append(curr)
            if previous_edge[curr] is not None:
                path_edges.append(previous_edge[curr])
            curr = previous[curr]
        path_nodes.reverse()
        path_edges.reverse()
        final_msg = (
            f"Кратчайший путь найден: {' → '.join(path_nodes)}. "
            f"Итоговая длина: {round(distances[payload.end], 2)}."
        )
    else:
        final_msg = f"Путь из вершины {payload.start} в вершину {payload.end} не существует."

    steps.append({
        "type": "finish",
        "current": payload.end if found else None,
        "visited": sorted(list(visited)),
        "active_edge": None,
        "distances": serialize_dist(),
        "previous": dict(previous),
        "path_nodes": path_nodes,
        "path_edges": path_edges,
        "message": final_msg,
    })

    return {
        "found": found,
        "total_distance": round(distances[payload.end], 2) if found else None,
        "path_nodes": path_nodes,
        "path_edges": path_edges,
        "steps": steps,
    }