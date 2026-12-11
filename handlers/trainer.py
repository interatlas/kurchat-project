from fastapi import APIRouter, Request
from fastapi.responses import HTMLResponse, RedirectResponse
from fastapi.templating import Jinja2Templates

router = APIRouter(tags=["Песочница"])
templates = Jinja2Templates(directory="templates")


@router.get("/sandbox", response_class=HTMLResponse)
async def sandbox_page(request: Request, view: str = "sandbox"):
    initial_workspace = view if view in ("sandbox", "theory", "practice") else "sandbox"
    return templates.TemplateResponse(
        request=request,
        name="sandbox.html",
        context={"initial_workspace": initial_workspace},
    )


@router.get("/theory", response_class=HTMLResponse)
async def theory_page(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="sandbox.html",
        context={"initial_workspace": "theory"},
    )


@router.get("/practice", response_class=HTMLResponse)
async def practice_page(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="sandbox.html",
        context={"initial_workspace": "practice"},
    )


@router.get("/trainer")
async def redirect_trainer():
    return RedirectResponse(url="/sandbox", status_code=302)


@router.get("/trainer/sandbox")
async def redirect_old_sandbox():
    return RedirectResponse(url="/sandbox", status_code=302)
