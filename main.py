import importlib
import os
import pkgutil
import uvicorn
from fastapi import APIRouter, FastAPI
from fastapi.staticfiles import StaticFiles

HANDLERS_DIR = "handlers"
STATIC_DIR = "static"
TEMPLATES_DIR = "templates"


def ensure_directories() -> None:
    for directory in (HANDLERS_DIR, STATIC_DIR, TEMPLATES_DIR):
        os.makedirs(directory, exist_ok=True)

    init_file = os.path.join(HANDLERS_DIR, "__init__.py")
    if not os.path.exists(init_file):
        with open(init_file, "w", encoding="utf-8") as f:
            f.write("# Пакет с хендлами приложения\n")


def register_handlers(app: FastAPI, package_name: str = HANDLERS_DIR) -> None:
    package_path = os.path.abspath(package_name)

    for _, module_name, is_pkg in pkgutil.iter_modules([package_path]):
        if is_pkg or module_name.startswith("_"):
            continue

        full_module_name = f"{package_name}.{module_name}"
        module = importlib.import_module(full_module_name)

        router = getattr(module, "router", None)
        if isinstance(router, APIRouter):
            app.include_router(router)
            print(f"[OK] Подключен хендл: {full_module_name}")
        else:
            print(f"[SKIP] В модуле {full_module_name} не найден объект router = APIRouter()")


def create_app() -> FastAPI:
    ensure_directories()

    app = FastAPI(
        title="GraphLab — Интерактивная песочница графов",
        description="Веб-приложение для создания графов, анализа их свойств и пошаговой визуализации алгоритма Дейкстры.",
        version="1.0.0",
    )

    app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")

    register_handlers(app)

    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
