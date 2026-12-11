from fastapi import APIRouter, Request
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates

router = APIRouter(tags=["Страницы"])
templates = Jinja2Templates(directory="templates")


@router.get("/", response_class=HTMLResponse)
async def index_page(request: Request):
    return templates.TemplateResponse(request=request, name="index.html")


@router.get("/documentation", response_class=HTMLResponse)
async def documentation_page(request: Request):
    return templates.TemplateResponse(request=request, name="documentation.html")