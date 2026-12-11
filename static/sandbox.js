(function () {
    "use strict";

    const LEARNING_DATA = window.GRAPHLAB_LEARNING || {
        THEORY_LESSONS: [],
        PRACTICE_TASKS: [],
    };

    const PROGRESS_KEY = "graphlab-progress-v1";

    // =========================================================
    // БИБЛИОТЕКА ПРИМЕРОВ ГРАФОВ
    // =========================================================
    const GRAPH_PRESETS = [
        {
            id: "classic-6",
            tag: "Взвешенный граф",
            badge: "6 узлов · 9 ребер",
            title: "Классическая сеть (Дейкстра)",
            desc: "Схема с несколькими маршрутами и альтернативными обходами — отлично подходит для пошагового разбора Дейкстры.",
            nodes: [
                { id: "A", x: -240, y: 0 },
                { id: "B", x: -80, y: -115 },
                { id: "C", x: -80, y: 115 },
                { id: "D", x: 100, y: -115 },
                { id: "E", x: 100, y: 115 },
                { id: "F", x: 260, y: 0 },
            ],
            edges: [
                { source: "A", target: "B", weight: 4, directed: false },
                { source: "A", target: "C", weight: 2, directed: false },
                { source: "B", target: "C", weight: 1, directed: false },
                { source: "B", target: "D", weight: 5, directed: false },
                { source: "C", target: "E", weight: 8, directed: false },
                { source: "C", target: "D", weight: 10, directed: false },
                { source: "D", target: "E", weight: 2, directed: false },
                { source: "D", target: "F", weight: 6, directed: false },
                { source: "E", target: "F", weight: 3, directed: false },
            ],
            defaultStart: "A",
            defaultEnd: "F",
        },
        {
            id: "greedy-trap",
            tag: "Идея алгоритма",
            badge: "5 узлов · 5 ребер",
            title: "Ловушка для жадного",
            desc: "Прямое ребро A–E кажется коротким шагом по числу переходов, но обход через B → C → D оказывается значительно выгоднее.",
            nodes: [
                { id: "A", x: -220, y: 60 },
                { id: "B", x: -110, y: -100 },
                { id: "C", x: 20, y: -120 },
                { id: "D", x: 145, y: -80 },
                { id: "E", x: 220, y: 60 },
            ],
            edges: [
                { source: "A", target: "E", weight: 14, directed: false },
                { source: "A", target: "B", weight: 2, directed: false },
                { source: "B", target: "C", weight: 3, directed: false },
                { source: "C", target: "D", weight: 2, directed: false },
                { source: "D", target: "E", weight: 3, directed: false },
            ],
            defaultStart: "A",
            defaultEnd: "E",
        },
        {
            id: "spanning-tree",
            tag: "Дерево",
            badge: "6 узлов · 5 ребер",
            title: "Остовное дерево (без циклов)",
            desc: "Связный граф без единого замкнутого цикла. Включите «Рентген графа», чтобы увидеть степени вершин и отсутствие циклов.",
            nodes: [
                { id: "A", x: -230, y: -30 },
                { id: "B", x: -90, y: -105 },
                { id: "C", x: -90, y: 75 },
                { id: "D", x: 75, y: -135 },
                { id: "E", x: 75, y: -25 },
                { id: "F", x: 225, y: 75 },
            ],
            edges: [
                { source: "A", target: "B", weight: 4, directed: false },
                { source: "A", target: "C", weight: 3, directed: false },
                { source: "B", target: "D", weight: 6, directed: false },
                { source: "B", target: "E", weight: 2, directed: false },
                { source: "C", target: "F", weight: 5, directed: false },
            ],
            defaultStart: "A",
            defaultEnd: "F",
        },
        {
            id: "one-way-traffic",
            tag: "Орграф (→)",
            badge: "5 узлов · 7 ребер",
            title: "Одностороннее движение",
            desc: "Ориентированный граф: путь из A в D занимает всего 5, а обратный маршрут D → A идет по длинному объезду.",
            nodes: [
                { id: "A", x: -210, y: 0 },
                { id: "B", x: 0, y: -115 },
                { id: "C", x: -75, y: 115 },
                { id: "E", x: 95, y: 115 },
                { id: "D", x: 210, y: 0 },
            ],
            edges: [
                { source: "A", target: "B", weight: 2, directed: true },
                { source: "B", target: "D", weight: 3, directed: true },
                { source: "D", target: "E", weight: 4, directed: true },
                { source: "E", target: "C", weight: 4, directed: true },
                { source: "C", target: "A", weight: 4, directed: true },
                { source: "B", target: "C", weight: 5, directed: false },
                { source: "A", target: "E", weight: 9, directed: true },
            ],
            defaultStart: "A",
            defaultEnd: "D",
        },
        {
            id: "city-logistics",
            tag: "Логистика",
            badge: "7 узлов · 11 ребер",
            title: "Транспортная сеть города",
            desc: "Разветвленная карта районов с магистралями разной пропускной способности для экспериментов со стартом и финишем.",
            nodes: [
                { id: "A", x: -260, y: -20 },
                { id: "B", x: -130, y: -130 },
                { id: "C", x: -115, y: 115 },
                { id: "D", x: 10, y: -10 },
                { id: "E", x: 135, y: -130 },
                { id: "F", x: 145, y: 115 },
                { id: "G", x: 270, y: -5 },
            ],
            edges: [
                { source: "A", target: "B", weight: 3, directed: false },
                { source: "A", target: "C", weight: 6, directed: false },
                { source: "A", target: "D", weight: 7, directed: false },
                { source: "B", target: "D", weight: 2, directed: false },
                { source: "B", target: "E", weight: 8, directed: false },
                { source: "C", target: "D", weight: 3, directed: false },
                { source: "C", target: "F", weight: 5, directed: false },
                { source: "D", target: "E", weight: 4, directed: false },
                { source: "D", target: "F", weight: 6, directed: false },
                { source: "E", target: "G", weight: 3, directed: false },
                { source: "F", target: "G", weight: 2, directed: false },
            ],
            defaultStart: "A",
            defaultEnd: "G",
        },
        {
            id: "complete-k4",
            tag: "Матрица 4×4",
            badge: "4 узла · 6 ребер",
            title: "Полный граф K₄",
            desc: "Каждая вершина соединена с каждой. Удобно изучать симметричную матрицу смежности во вкладке «Матрица» справа.",
            nodes: [
                { id: "A", x: -120, y: -110 },
                { id: "B", x: 120, y: -110 },
                { id: "C", x: 120, y: 110 },
                { id: "D", x: -120, y: 110 },
            ],
            edges: [
                { source: "A", target: "B", weight: 4, directed: false },
                { source: "A", target: "C", weight: 9, directed: false },
                { source: "A", target: "D", weight: 7, directed: false },
                { source: "B", target: "C", weight: 2, directed: false },
                { source: "B", target: "D", weight: 5, directed: false },
                { source: "C", target: "D", weight: 3, directed: false },
            ],
            defaultStart: "A",
            defaultEnd: "C",
        },
    ];

    // =========================================================
    // СОСТОЯНИЕ ПРИЛОЖЕНИЯ
    // =========================================================
    const state = {
        workspace: "sandbox", // "sandbox" | "theory" | "practice"
        nodes: [], // активные вершины песочницы { id, x, y }
        edges: [], // активные ребра песочницы { id, source, target, weight, directed }
        nextEdgeNum: 1,
        mode: "node", // "node" | "edge" | "delete"
        selectedNodeId: null,
        hoveredNodeId: null,
        hoveredEdgeId: null,
        matrixHoveredEdgeId: null,
        xray: false,

        camera: {
            x: 0,
            y: 0,
            zoom: 1,
        },

        drag: {
            active: false,
            type: null, // "node" | "pan"
            nodeId: null,
            startScreenX: 0,
            startScreenY: 0,
            startWorldX: 0,
            startWorldY: 0,
            startCamX: 0,
            startCamY: 0,
            moved: false,
        },

        // Авторазбор Дейкстры (шаги с Python API)
        dijkstra: {
            steps: [],
            currentIndex: -1,
            playing: false,
            timerId: null,
        },

        // Режим 1: Ручной проход Дейкстры (выбор вершины с мин. меткой + подсветка релаксации)
        manual: {
            active: false,
            finished: false,
            start: null,
            end: null,
            distances: {},
            previous: {},
            previousEdge: {},
            visited: new Set(),
            current: null,
            relaxedEdges: [],
            hintNodeId: null,
            pathNodes: [],
            pathEdges: [],
            history: [],
            message: "",
        },

        // Режим 2: Самостоятельный поиск пути по графу (клик по соседям от Старта к Финишу)
        manualPath: {
            active: false,
            finished: false,
            start: null,
            end: null,
            pathNodes: [],
            pathEdges: [],
            totalDist: 0,
            bestResult: null,
            showBest: false,
            message: "",
        },

        // Состояние раздела «Теория»
        theory: {
            lessonIndex: 0,
            stepIndex: 0,
        },

        // Состояние раздела «Практика»
        practice: {
            taskIndex: 0,
            tool: "edge", // "edge" | "delete"
            selectedNodeId: null,
            nodes: [],
            edges: [],
            nextEdgeNum: 1,
            solved: false,
            // Для walk-directed (Задача 3)
            walkPathNodes: [],
            walkPathEdges: [],
            walkDist: 0,
            // Для manual-dijkstra (Задача 5)
            dijkstraState: null,
            feedbackType: "", // "" | "ok" | "err" | "hint"
            feedbackText: "",
        },

        undoStack: [],
        mouseWorld: null,
        dragSnapshot: null,
        popover: {
            open: false,
            type: null, // "node" | "edge"
            targetId: null,
            workspace: null,
        },

        progress: loadProgress(),
    };

    const NODE_RADIUS = 22;
    const COMPONENT_COLORS = [
        "#60A5FA",
        "#FACC15",
        "#4ADE80",
        "#C084FC",
        "#FB923C",
        "#2DD4BF",
    ];

    // =========================================================
    // ЭЛЕМЕНТЫ DOM
    // =========================================================
    const sandboxFrame = document.getElementById("sandbox-frame");
    const topbarProgress = document.getElementById("topbar-progress");
    const wsTabs = Array.from(document.querySelectorAll(".ws-tab"));

    const leftSandbox = document.getElementById("left-sandbox");
    const leftTheory = document.getElementById("left-theory");
    const leftPractice = document.getElementById("left-practice");

    const rightSandbox = document.getElementById("right-sandbox");
    const rightTheory = document.getElementById("right-theory");
    const rightPractice = document.getElementById("right-practice");

    const viewport = document.getElementById("canvas-viewport");
    const canvas = document.getElementById("graph-canvas");
    const ctx = canvas.getContext("2d");

    const modeButtons = Array.from(document.querySelectorAll("[data-mode]"));
    const edgeControls = document.getElementById("edge-controls");
    const weightInput = document.getElementById("edge-weight-input");
    const weightDecBtn = document.getElementById("weight-dec-btn");
    const weightIncBtn = document.getElementById("weight-inc-btn");
    const directedInput = document.getElementById("edge-directed-input");
    const xrayToggle = document.getElementById("xray-toggle");

    const openPresetsBtn = document.getElementById("open-presets-btn");
    const undoBtn = document.getElementById("undo-btn");
    const resetViewBtn = document.getElementById("reset-view-btn");
    const clearGraphBtn = document.getElementById("clear-graph-btn");

    const zoomInBtn = document.getElementById("zoom-in-btn");
    const zoomOutBtn = document.getElementById("zoom-out-btn");
    const zoomCenterBtn = document.getElementById("zoom-center-btn");
    const zoomReadout = document.getElementById("zoom-readout");

    const canvasPopover = document.getElementById("canvas-popover");
    const popoverKindTitle = document.getElementById("popover-kind-title");
    const popoverCloseBtn = document.getElementById("popover-close-btn");
    const popoverEdgeFields = document.getElementById("popover-edge-fields");
    const popoverWeightInput = document.getElementById("popover-weight-input");
    const popoverDirectedRow = document.getElementById("popover-directed-row");
    const popoverDirectedInput = document.getElementById("popover-directed-input");
    const popoverNodeFields = document.getElementById("popover-node-fields");
    const popoverNodeInput = document.getElementById("popover-node-input");
    const popoverError = document.getElementById("popover-error");
    const popoverSaveBtn = document.getElementById("popover-save-btn");
    const popoverDeleteBtn = document.getElementById("popover-delete-btn");

    const presetsModal = document.getElementById("presets-modal");
    const presetsCloseBtn = document.getElementById("presets-close-btn");
    const presetsGrid = document.getElementById("presets-grid");

    const rightTabButtons = Array.from(document.querySelectorAll("[data-tab]"));
    const tabDijkstra = document.getElementById("tab-dijkstra");
    const tabMatrix = document.getElementById("tab-matrix");
    const copyMatrixBtn = document.getElementById("copy-matrix-btn");

    const startSelect = document.getElementById("start-node-select");
    const endSelect = document.getElementById("end-node-select");
    const runDijkstraBtn = document.getElementById("run-dijkstra-btn");
    const manualPathBtn = document.getElementById("manual-path-btn");
    const manualPathLabel = document.getElementById("manual-path-label");
    const manualDijkstraBtn = document.getElementById("manual-dijkstra-btn");
    const manualBtnLabel = document.getElementById("manual-btn-label");

    const stepModeLabel = document.getElementById("step-mode-label");
    const stepCounter = document.getElementById("step-counter");
    const stepMessage = document.getElementById("step-message");
    const manualShowBestBtn = document.getElementById("manual-show-best-btn");
    const prevBtn = document.getElementById("step-prev-btn");
    const playBtn = document.getElementById("step-play-btn");
    const nextBtn = document.getElementById("step-next-btn");
    const resetBtn = document.getElementById("step-reset-btn");
    const distTableBody = document.getElementById("dist-table-body");
    const matrixContainer = document.getElementById("matrix-container");

    const modeHint = document.getElementById("mode-hint");
    const footerCounts = document.getElementById("footer-counts");
    const footerConnectivity = document.getElementById("footer-connectivity");
    const footerCycles = document.getElementById("footer-cycles");

    // Теория DOM
    const theoryTopicList = document.getElementById("theory-topic-list");
    const theoryCoachBar = document.getElementById("theory-coach-bar");
    const theoryProgressFill = document.getElementById("theory-progress-fill");
    const theoryStepPill = document.getElementById("theory-step-pill");
    const theoryStepTitle = document.getElementById("theory-step-title");
    const theoryStepText = document.getElementById("theory-step-text");
    const theoryStepTip = document.getElementById("theory-step-tip");
    const theoryPrevBtn = document.getElementById("theory-prev-btn");
    const theoryNextBtn = document.getElementById("theory-next-btn");
    const theoryPracticeBtn = document.getElementById("theory-practice-btn");
    const theorySideTag = document.getElementById("theory-side-tag");
    const theorySideTitle = document.getElementById("theory-side-title");
    const theorySideSubtitle = document.getElementById("theory-side-subtitle");
    const theoryInspector = document.getElementById("theory-inspector");

    // Практика DOM
    const practiceTaskList = document.getElementById("practice-task-list");
    const practiceToolsDivider = document.getElementById("practice-tools-divider");
    const practiceToolsBox = document.getElementById("practice-tools-box");
    const practiceToolButtons = Array.from(document.querySelectorAll("[data-ptool]"));
    const practiceWeightBox = document.getElementById("practice-weight-box");
    const practiceWeightInput = document.getElementById("practice-weight-input");
    const pWeightDec = document.getElementById("p-weight-dec");
    const pWeightInc = document.getElementById("p-weight-inc");

    const practiceTopBanner = document.getElementById("practice-top-banner");
    const practiceBannerTag = document.getElementById("practice-banner-tag");
    const practiceBannerTitle = document.getElementById("practice-banner-title");
    const practiceBannerStatus = document.getElementById("practice-banner-status");
    const practiceSideTag = document.getElementById("practice-side-tag");
    const practiceSideTitle = document.getElementById("practice-side-title");
    const practiceSidePrompt = document.getElementById("practice-side-prompt");
    const practiceLiveBox = document.getElementById("practice-live-box");
    const practiceFeedback = document.getElementById("practice-feedback");
    const practiceCheckBtn = document.getElementById("practice-check-btn");
    const practiceHintBtn = document.getElementById("practice-hint-btn");
    const practiceResetBtn = document.getElementById("practice-reset-btn");
    const practiceGotoTheoryBtn = document.getElementById("practice-goto-theory-btn");
    const practiceNextTheoryBtn = document.getElementById("practice-next-theory-btn");
    const practiceNextTaskBtn = document.getElementById("practice-next-task-btn");

    // =========================================================
    // ПРОГРЕСС (LOCALSTORAGE)
    // =========================================================
    function loadProgress() {
        try {
            const raw = localStorage.getItem(PROGRESS_KEY);
            if (!raw) return { completedTheory: [], solvedPractice: [] };
            const parsed = JSON.parse(raw);
            return {
                completedTheory: Array.isArray(parsed.completedTheory) ? parsed.completedTheory : [],
                solvedPractice: Array.isArray(parsed.solvedPractice) ? parsed.solvedPractice : [],
            };
        } catch (e) {
            return { completedTheory: [], solvedPractice: [] };
        }
    }

    function saveProgress() {
        try {
            localStorage.setItem(PROGRESS_KEY, JSON.stringify(state.progress));
        } catch (e) {
            // игнорируем ошибки квоты
        }
        updateProgressUI();
    }

    function markTheoryDone(lessonId) {
        if (!state.progress.completedTheory.includes(lessonId)) {
            state.progress.completedTheory.push(lessonId);
            saveProgress();
            renderTheoryTopicList();
        }
    }

    function markPracticeSolved(taskId) {
        if (!state.progress.solvedPractice.includes(taskId)) {
            state.progress.solvedPractice.push(taskId);
            saveProgress();
            renderPracticeTaskList();
        }
    }

    function updateProgressUI() {
        const tCount = state.progress.completedTheory.length;
        const pCount = state.progress.solvedPractice.length;
        const totalT = LEARNING_DATA.THEORY_LESSONS.length || 5;
        const totalP = LEARNING_DATA.PRACTICE_TASKS.length || 5;
        if (topbarProgress) {
            topbarProgress.textContent = `Темы: ${tCount}/${totalT} · Задачи: ${pCount}/${totalP}`;
        }
    }

    // =========================================================
    // ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ГРАФА И КАМЕРЫ
    // =========================================================
    function getThemePalette() {
        return {
            canvasBg: "#13161B",
            gridMinor: "rgba(255, 255, 255, 0.035)",
            gridMajor: "rgba(255, 255, 255, 0.085)",
            nodeFill: "#1E222A",
            nodeStroke: "#94A3B8",
            nodeText: "#F1F5F9",
            currentText: "#FFFFFF",
            edgeStroke: "#7D8596",
            edgeHover: "#60A5FA",
            edgeLabelBg: "#1E222A",
            edgeLabelBorder: "#3B4252",
            edgeLabelText: "#F1F5F9",
            selectedStroke: "#60A5FA",
            visitedFill: "#1E3A5F",
            visitedStroke: "#60A5FA",
            currentFill: "#3B82F6",
            currentStroke: "#BFDBFE",
            activeEdge: "#FACC15",
            warnFill: "#423711",
            warnStroke: "#FACC15",
            pathFill: "#143B28",
            pathStroke: "#4ADE80",
            pathEdge: "#4ADE80",
            mutedText: "#9BA3B0",
            badgeBg: "#252A34",
            badgeText: "#F1F5F9",
        };
    }

    function getActiveGraph() {
        if (state.workspace === "theory") {
            const lesson = LEARNING_DATA.THEORY_LESSONS[state.theory.lessonIndex];
            const step = lesson ? lesson.steps[state.theory.stepIndex] : null;
            return {
                nodes: step ? step.nodes : [],
                edges: step ? step.edges : [],
            };
        }
        if (state.workspace === "practice") {
            return {
                nodes: state.practice.nodes,
                edges: state.practice.edges,
            };
        }
        return {
            nodes: state.nodes,
            edges: state.edges,
        };
    }

    function generateNextNodeId() {
        const used = new Set(state.nodes.map((n) => n.id));
        const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        for (let i = 0; i < letters.length; i++) {
            if (!used.has(letters[i])) return letters[i];
        }
        let suffix = 1;
        while (true) {
            for (let i = 0; i < letters.length; i++) {
                const candidate = letters[i] + suffix;
                if (!used.has(candidate)) return candidate;
            }
            suffix++;
        }
    }

    function screenToWorld(sx, sy) {
        const rect = canvas.getBoundingClientRect();
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        return {
            x: (sx - cx) / state.camera.zoom + state.camera.x,
            y: (sy - cy) / state.camera.zoom + state.camera.y,
        };
    }

    function worldToScreen(wx, wy) {
        const rect = canvas.getBoundingClientRect();
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        return {
            x: (wx - state.camera.x) * state.camera.zoom + cx,
            y: (wy - state.camera.y) * state.camera.zoom + cy,
        };
    }

    function cloneGraphSnapshot() {
        return {
            nodes: state.nodes.map((n) => ({ id: n.id, x: n.x, y: n.y })),
            edges: state.edges.map((e) => ({
                id: e.id,
                source: e.source,
                target: e.target,
                weight: e.weight,
                directed: Boolean(e.directed),
            })),
            nextEdgeNum: state.nextEdgeNum,
        };
    }

    function updateUndoButton() {
        if (undoBtn) {
            undoBtn.disabled = state.undoStack.length === 0;
        }
    }

    function pushSandboxUndo(customSnapshot) {
        const snap = customSnapshot || cloneGraphSnapshot();
        state.undoStack.push(snap);
        if (state.undoStack.length > 30) {
            state.undoStack.shift();
        }
        updateUndoButton();
    }

    function undoSandbox() {
        if (state.workspace !== "sandbox" || state.undoStack.length === 0) return;
        closePopover();
        const snap = state.undoStack.pop();
        state.nodes = snap.nodes;
        state.edges = snap.edges;
        state.nextEdgeNum = snap.nextEdgeNum;
        state.selectedNodeId = null;
        updateUndoButton();
        onGraphMutated();
    }

    function getNodeById(id, nodesList) {
        const list = nodesList || getActiveGraph().nodes;
        return list.find((n) => n.id === id) || null;
    }

    function findNodeAt(wx, wy, nodesList) {
        const list = nodesList || getActiveGraph().nodes;
        for (let i = list.length - 1; i >= 0; i--) {
            const n = list[i];
            const dx = wx - n.x;
            const dy = wy - n.y;
            if (dx * dx + dy * dy <= (NODE_RADIUS + 4) * (NODE_RADIUS + 4)) {
                return n;
            }
        }
        return null;
    }

    function hasOppositeDirectedEdge(edge, edgesList) {
        if (!edge.directed) return false;
        const list = edgesList || getActiveGraph().edges;
        return list.some(
            (e) =>
                e.id !== edge.id &&
                e.directed &&
                e.source === edge.target &&
                e.target === edge.source
        );
    }

    function getEdgeGeometry(edge, nodesList, edgesList) {
        const src = getNodeById(edge.source, nodesList);
        const tgt = getNodeById(edge.target, nodesList);
        if (!src || !tgt) return null;

        const dx = tgt.x - src.x;
        const dy = tgt.y - src.y;
        const dist = Math.hypot(dx, dy) || 1;
        const nx = -dy / dist;
        const ny = dx / dist;

        const curved = hasOppositeDirectedEdge(edge, edgesList);
        const offset = curved ? 22 : 0;

        const midX = (src.x + tgt.x) / 2 + nx * offset;
        const midY = (src.y + tgt.y) / 2 + ny * offset;

        const ctrlX = (src.x + tgt.x) / 2 + nx * offset * 2;
        const ctrlY = (src.y + tgt.y) / 2 + ny * offset * 2;

        return {
            src,
            tgt,
            dx,
            dy,
            dist,
            curved,
            ctrlX,
            ctrlY,
            labelX: midX,
            labelY: midY,
        };
    }

    function pointToSegmentDist(px, py, x1, y1, x2, y2) {
        const l2 = (x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1);
        if (l2 === 0) return Math.hypot(px - x1, py - y1);
        let t = ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / l2;
        t = Math.max(0, Math.min(1, t));
        return Math.hypot(px - (x1 + t * (x2 - x1)), py - (y1 + t * (y2 - y1)));
    }

    function pointToQuadraticBezierDist(px, py, x0, y0, cx, cy, x1, y1) {
        let minDist = Infinity;
        const steps = 20;
        let prevX = x0;
        let prevY = y0;
        for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            const inv = 1 - t;
            const x = inv * inv * x0 + 2 * inv * t * cx + t * t * x1;
            const y = inv * inv * y0 + 2 * inv * t * cy + t * t * y1;
            const d = pointToSegmentDist(px, py, prevX, prevY, x, y);
            if (d < minDist) minDist = d;
            prevX = x;
            prevY = y;
        }
        return minDist;
    }

    function findEdgeAt(wx, wy, nodesList, edgesList) {
        const g = getActiveGraph();
        const nodes = nodesList || g.nodes;
        const edges = edgesList || g.edges;
        const threshold = 10 / state.camera.zoom + 4;
        for (let i = edges.length - 1; i >= 0; i--) {
            const edge = edges[i];
            const geom = getEdgeGeometry(edge, nodes, edges);
            if (!geom) continue;
            if (Math.hypot(wx - geom.labelX, wy - geom.labelY) <= 15) {
                return edge;
            }
            const d = geom.curved
                ? pointToQuadraticBezierDist(
                      wx,
                      wy,
                      geom.src.x,
                      geom.src.y,
                      geom.ctrlX,
                      geom.ctrlY,
                      geom.tgt.x,
                      geom.tgt.y
                  )
                : pointToSegmentDist(
                      wx,
                      wy,
                      geom.src.x,
                      geom.src.y,
                      geom.tgt.x,
                      geom.tgt.y
                  );
            if (d <= threshold) return edge;
        }
        return null;
    }

    function formatDist(val) {
        if (val === null || val === undefined || val === Infinity) return "∞";
        return Number.isInteger(val) ? String(val) : String(Math.round(val * 100) / 100);
    }

    function centerCameraOnNodes(nodesList) {
        const list = nodesList || getActiveGraph().nodes;
        if (!list || list.length === 0) {
            state.camera = { x: 0, y: 0, zoom: 1 };
            draw();
            return;
        }

        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        list.forEach((n) => {
            if (n.x < minX) minX = n.x;
            if (n.x > maxX) maxX = n.x;
            if (n.y < minY) minY = n.y;
            if (n.y > maxY) maxY = n.y;
        });

        const rect = canvas.getBoundingClientRect();
        const spanX = Math.max(140, maxX - minX + 160);
        const spanY = Math.max(140, maxY - minY + 160);
        const w = Math.max(300, rect.width || 600);
        const h = Math.max(240, rect.height || 400);
        const zoom = Math.max(0.55, Math.min(1.25, Math.min(w / spanX, h / spanY)));

        state.camera = {
            x: (minX + maxX) / 2,
            y: (minY + maxY) / 2,
            zoom,
        };
        draw();
    }

    // =========================================================
    // АНАЛИЗ ГРАФА (РЕНТГЕН / СТЕПЕНИ / ЦИКЛЫ / СВЯЗНОСТЬ)
    // =========================================================
    function analyzeGraph(nodesList, edgesList) {
        const nodes = nodesList || state.nodes;
        const edges = edgesList || state.edges;
        const nodeIds = nodes.map((n) => n.id);
        const degrees = {};
        const inDeg = {};
        const outDeg = {};
        const undirAdj = {};

        nodeIds.forEach((id) => {
            degrees[id] = 0;
            inDeg[id] = 0;
            outDeg[id] = 0;
            undirAdj[id] = [];
        });

        let hasDirected = false;
        edges.forEach((e) => {
            if (!undirAdj[e.source] || !undirAdj[e.target]) return;
            undirAdj[e.source].push(e.target);
            undirAdj[e.target].push(e.source);
            degrees[e.source] += 1;
            degrees[e.target] += 1;
            if (e.directed) {
                hasDirected = true;
                outDeg[e.source] += 1;
                inDeg[e.target] += 1;
            } else {
                outDeg[e.source] += 1;
                inDeg[e.source] += 1;
                outDeg[e.target] += 1;
                inDeg[e.target] += 1;
            }
        });

        const compIndex = {};
        let componentsCount = 0;
        const visited = new Set();

        for (const id of nodeIds) {
            if (visited.has(id)) continue;
            const queue = [id];
            visited.add(id);
            while (queue.length > 0) {
                const u = queue.shift();
                compIndex[u] = componentsCount;
                for (const v of undirAdj[u]) {
                    if (!visited.has(v)) {
                        visited.add(v);
                        queue.push(v);
                    }
                }
            }
            componentsCount++;
        }

        let hasCycle = false;
        if (!hasDirected) {
            if (nodeIds.length > 0 && edges.length > nodeIds.length - componentsCount) {
                hasCycle = true;
            }
        } else {
            const dirAdj = {};
            nodeIds.forEach((id) => (dirAdj[id] = []));
            edges.forEach((e) => {
                if (!dirAdj[e.source] || !dirAdj[e.target]) return;
                dirAdj[e.source].push({ to: e.target, id: e.id });
                if (!e.directed) {
                    dirAdj[e.target].push({ to: e.source, id: e.id });
                }
            });
            const color = {};
            nodeIds.forEach((id) => (color[id] = 0));

            function dfsDir(u, parentEdgeId) {
                color[u] = 1;
                for (const item of dirAdj[u]) {
                    if (item.id === parentEdgeId) continue;
                    if (color[item.to] === 1) return true;
                    if (color[item.to] === 0 && dfsDir(item.to, item.id)) return true;
                }
                color[u] = 2;
                return false;
            }

            for (const id of nodeIds) {
                if (color[id] === 0 && dfsDir(id, null)) {
                    hasCycle = true;
                    break;
                }
            }
        }

        return {
            degrees,
            inDeg,
            outDeg,
            hasDirected,
            compIndex,
            componentsCount,
            hasCycle,
        };
    }

    // Локальный расчет кратчайшего пути (используется в т.ч. для проверки ручного прохождения)
    function computeShortestDijkstraLocal(nodes, edges, start, end) {
        const adj = {};
        const dist = {};
        const prev = {};
        const prevEdge = {};
        const visited = new Set();

        nodes.forEach((n) => {
            adj[n.id] = [];
            dist[n.id] = Infinity;
            prev[n.id] = null;
            prevEdge[n.id] = null;
        });

        edges.forEach((e) => {
            if (!(e.source in adj) || !(e.target in adj)) return;
            adj[e.source].push({ to: e.target, weight: Number(e.weight), id: e.id });
            if (!e.directed) {
                adj[e.target].push({ to: e.source, weight: Number(e.weight), id: e.id });
            }
        });

        if (!(start in dist) || !(end in dist)) {
            return { found: false, totalDistance: null, pathNodes: [], pathEdges: [] };
        }

        dist[start] = 0;

        while (true) {
            let u = null;
            let best = Infinity;
            for (const n of nodes) {
                if (!visited.has(n.id) && dist[n.id] < best) {
                    best = dist[n.id];
                    u = n.id;
                }
            }
            if (u === null || u === end) break;
            visited.add(u);

            for (const edge of adj[u]) {
                if (visited.has(edge.to)) continue;
                const cand = dist[u] + edge.weight;
                if (cand < dist[edge.to]) {
                    dist[edge.to] = cand;
                    prev[edge.to] = u;
                    prevEdge[edge.to] = edge.id;
                }
            }
        }

        if (dist[end] === Infinity) {
            return { found: false, totalDistance: null, pathNodes: [], pathEdges: [] };
        }

        const pathNodes = [];
        const pathEdges = [];
        let curr = end;
        while (curr !== null) {
            pathNodes.push(curr);
            if (prevEdge[curr]) pathEdges.push(prevEdge[curr]);
            curr = prev[curr];
        }
        pathNodes.reverse();
        pathEdges.reverse();

        return {
            found: true,
            totalDistance: Math.round(dist[end] * 100) / 100,
            pathNodes,
            pathEdges,
        };
    }

    // =========================================================
    // ОБНОВЛЕНИЕ ИНТЕРФЕЙСА ПЕСОЧНИЦЫ (SELECTS, MATRIX, FOOTER)
    // =========================================================
    function updateNodeSelects(preferredStart, preferredEnd) {
        const prevStart = preferredStart || startSelect.value;
        const prevEnd = preferredEnd || endSelect.value;

        const sorted = [...state.nodes].sort((a, b) => a.id.localeCompare(b.id, "ru"));
        startSelect.innerHTML = "";
        endSelect.innerHTML = "";

        if (sorted.length === 0) {
            startSelect.add(new Option("—", ""));
            endSelect.add(new Option("—", ""));
            return;
        }

        sorted.forEach((n) => {
            startSelect.add(new Option(n.id, n.id));
            endSelect.add(new Option(n.id, n.id));
        });

        startSelect.value = sorted.some((n) => n.id === prevStart) ? prevStart : sorted[0].id;
        endSelect.value = sorted.some((n) => n.id === prevEnd)
            ? prevEnd
            : sorted[sorted.length - 1].id;
    }

    function updateFooter() {
        const g = getActiveGraph();
        footerCounts.textContent = `Вершин: ${g.nodes.length} · Рёбер: ${g.edges.length}`;

        const showXray =
            (state.workspace === "sandbox" && state.xray) ||
            (state.workspace === "practice" &&
                LEARNING_DATA.PRACTICE_TASKS[state.practice.taskIndex]?.kind === "build-tree");

        if (!showXray || g.nodes.length === 0) {
            footerConnectivity.style.display = "none";
            footerCycles.style.display = "none";
            return;
        }

        const analysis = analyzeGraph(g.nodes, g.edges);
        footerConnectivity.style.display = "inline-block";
        footerCycles.style.display = "inline-block";

        if (analysis.componentsCount === 1) {
            footerConnectivity.textContent = "Связный граф";
            footerConnectivity.className = "status-chip ok";
        } else {
            footerConnectivity.textContent = `Компонент: ${analysis.componentsCount}`;
            footerConnectivity.className = "status-chip warn";
        }

        if (analysis.hasCycle) {
            footerCycles.textContent = "Есть циклы";
            footerCycles.className = "status-chip warn";
        } else {
            footerCycles.textContent = "Без циклов";
            footerCycles.className = "status-chip ok";
        }
    }

    function buildMatrixHtml(nodes, edges, highlightPairs) {
        if (!nodes || nodes.length === 0) {
            return '<div style="padding: 14px; font-size: 0.84rem; color: var(--text-muted);">Добавьте вершины на холст, чтобы увидеть матрицу смежности.</div>';
        }

        const sorted = [...nodes].sort((a, b) => a.id.localeCompare(b.id, "ru"));
        const cellMap = {};

        edges.forEach((e) => {
            const key1 = `${e.source}->${e.target}`;
            if (!cellMap[key1] || e.weight < cellMap[key1].weight) {
                cellMap[key1] = e;
            }
            if (!e.directed) {
                const key2 = `${e.target}->${e.source}`;
                if (!cellMap[key2] || e.weight < cellMap[key2].weight) {
                    cellMap[key2] = e;
                }
            }
        });

        const highlightSet = new Set(
            (highlightPairs || []).map((pair) => `${pair[0]}->${pair[1]}`)
        );

        let html = '<table class="matrix-table"><thead><tr><th></th>';
        sorted.forEach((n) => {
            html += `<th>${n.id}</th>`;
        });
        html += "</tr></thead><tbody>";

        sorted.forEach((rowNode) => {
            html += `<tr><th>${rowNode.id}</th>`;
            sorted.forEach((colNode) => {
                if (rowNode.id === colNode.id) {
                    html += '<td class="diag">—</td>';
                } else {
                    const pairKey = `${rowNode.id}->${colNode.id}`;
                    const hlClass = highlightSet.has(pairKey) ? " matrix-highlight" : "";
                    const edge = cellMap[pairKey];
                    if (edge) {
                        html += `<td class="has-edge${hlClass}" data-edge-id="${edge.id}">${formatDist(edge.weight)}</td>`;
                    } else {
                        html += `<td class="${hlClass.trim()}" style="color: var(--text-muted); opacity: 0.5;">·</td>`;
                    }
                }
            });
            html += "</tr>";
        });

        html += "</tbody></table>";
        return html;
    }

    function renderAdjacencyMatrix() {
        matrixContainer.innerHTML = buildMatrixHtml(state.nodes, state.edges);
        matrixContainer.querySelectorAll("td.has-edge").forEach((td) => {
            td.addEventListener("mouseenter", () => {
                state.matrixHoveredEdgeId = td.getAttribute("data-edge-id");
                draw();
            });
            td.addEventListener("mouseleave", () => {
                state.matrixHoveredEdgeId = null;
                draw();
            });
        });
    }

    function onGraphMutated(preferredStart, preferredEnd) {
        if (state.manual.active) {
            stopManualMode(true);
        }
        if (state.manualPath.active) {
            stopManualPathMode(true);
        }
        resetDijkstraResults(false);
        updateNodeSelects(preferredStart, preferredEnd);
        renderAdjacencyMatrix();
        updateFooter();
        draw();
    }

    // =========================================================
    // ПЕРЕКЛЮЧЕНИЕ ПРАВЫХ ВКЛАДОК (ДЕЙКСТРА / МАТРИЦА)
    // =========================================================
    function switchRightTab(tabName) {
        const target = tabName === "matrix" ? "matrix" : "dijkstra";
        rightTabButtons.forEach((b) =>
            b.classList.toggle("active", b.getAttribute("data-tab") === target)
        );
        tabDijkstra.classList.toggle("hidden", target !== "dijkstra");
        tabMatrix.classList.toggle("hidden", target !== "matrix");
    }

    // =========================================================
    // ДЕЙКСТРА: АВТОРАЗБОР (PYTHON API)
    // =========================================================
    function stopAutoPlayback() {
        state.dijkstra.playing = false;
        if (state.dijkstra.timerId !== null) {
            clearInterval(state.dijkstra.timerId);
            state.dijkstra.timerId = null;
        }
        playBtn.textContent = "▶";
    }

    function updatePlaybackButtons() {
        if (state.manualPath.active) {
            const mp = state.manualPath;
            prevBtn.disabled = mp.pathNodes.length <= 1;
            playBtn.disabled = true;
            nextBtn.disabled = true;
            resetBtn.disabled = mp.pathNodes.length <= 1 && !mp.finished;
            return;
        }
        if (state.manual.active) {
            const m = state.manual;
            prevBtn.disabled = m.history.length === 0;
            playBtn.disabled = true;
            nextBtn.disabled = m.finished;
            resetBtn.disabled = m.history.length === 0 && !m.finished;
            return;
        }
        const steps = state.dijkstra.steps;
        const idx = state.dijkstra.currentIndex;
        const hasSteps = steps.length > 0;

        prevBtn.disabled = !hasSteps || idx <= 0;
        nextBtn.disabled = !hasSteps || idx >= steps.length - 1;
        playBtn.disabled = !hasSteps;
        resetBtn.disabled = !hasSteps || idx <= 0;
    }

    function renderDistanceTable(distances, previous, visitedArr, currentId, pathNodes, tbodyEl, nodesList) {
        const targetBody = tbodyEl || distTableBody;
        const list = nodesList || state.nodes;
        const sorted = [...list].sort((a, b) => a.id.localeCompare(b.id, "ru"));
        if (sorted.length === 0 || !distances) {
            targetBody.innerHTML =
                '<tr><td colspan="4" style="color: var(--text-muted);">Нет данных расчета</td></tr>';
            return;
        }

        const visitedSet = new Set(visitedArr || []);
        const pathSet = new Set(pathNodes || []);

        targetBody.innerHTML = sorted
            .map((n) => {
                const dist = distances[n.id];
                const prev = previous ? previous[n.id] : null;
                let status = "Ожидает";
                let rowClass = "";

                if (pathSet.has(n.id)) {
                    status = "Путь";
                    rowClass = "row-path";
                } else if (n.id === currentId) {
                    status = "Текущая";
                    rowClass = "row-current";
                } else if (visitedSet.has(n.id)) {
                    status = "Посещена";
                }

                return `<tr class="${rowClass}">
                    <td><strong>${n.id}</strong></td>
                    <td>${formatDist(dist)}</td>
                    <td>${prev || "—"}</td>
                    <td>${status}</td>
                </tr>`;
            })
            .join("");
    }

    function applyDijkstraStep(index) {
        const steps = state.dijkstra.steps;
        if (!steps.length) return;
        const clamped = Math.max(0, Math.min(steps.length - 1, index));
        state.dijkstra.currentIndex = clamped;

        const step = steps[clamped];
        stepModeLabel.textContent = "Алгоритм Дейкстры";
        stepCounter.textContent = `${clamped + 1} / ${steps.length}`;
        stepMessage.textContent = step.message;
        manualShowBestBtn.classList.add("hidden");

        renderDistanceTable(
            step.distances,
            step.previous,
            step.visited,
            step.current,
            step.path_nodes
        );
        updatePlaybackButtons();
        draw();
    }

    function resetDijkstraResults(keepMessage) {
        stopAutoPlayback();
        state.dijkstra.steps = [];
        state.dijkstra.currentIndex = -1;
        manualShowBestBtn.classList.add("hidden");
        stepCounter.textContent = "0 / 0";
        if (!keepMessage) {
            stepModeLabel.textContent = "Пошаговый разбор";
            stepMessage.textContent =
                state.nodes.length === 0
                    ? "Кликните по полю, чтобы создать вершины, или выберите готовый пример в разделе «Примеры графов» слева."
                    : "Выберите «Старт» и «Финиш». Можно запустить авторазбор, проложить путь самому или пройти шаги Дейкстры вручную.";
        }
        renderDistanceTable(null);
        updatePlaybackButtons();
    }

    async function runDijkstraAuto(jumpToEnd) {
        if (state.manual.active) {
            stopManualMode(true);
        }
        if (state.manualPath.active) {
            stopManualPathMode(true);
        }
        if (state.nodes.length === 0) {
            stepMessage.textContent = "Добавьте хотя бы две вершины на холст.";
            return;
        }
        const start = startSelect.value;
        const end = endSelect.value;
        if (!start || !end) {
            stepMessage.textContent = "Выберите стартовую и конечную вершины.";
            return;
        }

        try {
            runDijkstraBtn.disabled = true;
            const response = await fetch("/api/dijkstra", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nodes: state.nodes.map((n) => ({ id: n.id })),
                    edges: state.edges.map((e) => ({
                        id: e.id,
                        source: e.source,
                        target: e.target,
                        weight: Number(e.weight),
                        directed: Boolean(e.directed),
                    })),
                    start,
                    end,
                }),
            });

            if (!response.ok) {
                const err = await response.json().catch(() => ({}));
                stepMessage.textContent = err.detail || "Ошибка при расчете алгоритма.";
                return;
            }

            const data = await response.json();
            state.dijkstra.steps = data.steps || [];
            applyDijkstraStep(jumpToEnd ? Math.max(0, state.dijkstra.steps.length - 1) : 0);
        } catch (err) {
            stepMessage.textContent = "Не удалось связаться с сервером для расчета.";
        } finally {
            runDijkstraBtn.disabled = false;
        }
    }

    // =========================================================
    // РЕЖИМ 1: ПРОЙТИ ПУТЬ САМОМУ (ПОИСК МАРШРУТА ПО РЕБРАМ)
    // =========================================================
    function getOutgoingNeighbors(nodeId, nodesList, edgesList) {
        const result = [];
        edgesList.forEach((e) => {
            let neighbor = null;
            if (e.source === nodeId) neighbor = e.target;
            else if (!e.directed && e.target === nodeId) neighbor = e.source;
            if (neighbor) {
                result.push({ neighbor, edge: e });
            }
        });
        return result;
    }

    function startManualPathMode() {
        if (state.manual.active) stopManualMode(true);
        resetDijkstraResults(true);

        if (state.nodes.length < 2) {
            stepMessage.textContent = "Чтобы пройти путь самому, добавьте минимум 2 вершины на холст.";
            return;
        }

        const start = startSelect.value;
        const end = endSelect.value;
        if (!start || !end) {
            stepMessage.textContent = "Выберите стартовую и конечную вершины.";
            return;
        }

        state.manualPath = {
            active: true,
            finished: start === end,
            start,
            end,
            pathNodes: [start],
            pathEdges: [],
            totalDist: 0,
            bestResult: null,
            showBest: false,
            message:
                start === end
                    ? `Старт и финиш совпадают (${start}): длина пути равна 0.`
                    : `Вы на старте ${start} (сумма = 0). Кликайте по подсвеченным соседним вершинам, чтобы добраться до ${end} самым коротким путём.`,
        };

        viewport.classList.add("manual-mode");
        manualPathBtn.classList.add("active-manual");
        manualPathLabel.textContent = "Завершить";
        stepModeLabel.textContent = "Мой маршрут";
        updateManualPathUI();
        draw();

        if (start === end) {
            evaluateManualPathResult();
        }
    }

    function stopManualPathMode(silent) {
        state.manualPath.active = false;
        state.manualPath.finished = false;
        viewport.classList.remove("manual-mode");
        manualPathBtn.classList.remove("active-manual");
        manualPathLabel.textContent = "Пройти самому";
        manualShowBestBtn.classList.add("hidden");
        if (!silent) {
            resetDijkstraResults(false);
            draw();
        }
    }

    function updateManualPathUI() {
        const mp = state.manualPath;
        stepCounter.textContent = `Сумма: ${formatDist(mp.totalDist)}`;
        stepMessage.textContent = mp.message;

        const distances = {};
        const previous = {};
        state.nodes.forEach((n) => {
            distances[n.id] = Infinity;
            previous[n.id] = null;
        });

        let acc = 0;
        mp.pathNodes.forEach((nid, idx) => {
            if (idx === 0) {
                distances[nid] = 0;
            } else {
                const edge = state.edges.find((e) => e.id === mp.pathEdges[idx - 1]);
                acc += edge ? Number(edge.weight) : 0;
                distances[nid] = acc;
                previous[nid] = mp.pathNodes[idx - 1];
            }
        });

        const current = mp.pathNodes[mp.pathNodes.length - 1];
        renderDistanceTable(distances, previous, mp.pathNodes.slice(0, -1), current, mp.finished ? mp.pathNodes : []);
        updatePlaybackButtons();
    }

    async function evaluateManualPathResult() {
        const mp = state.manualPath;
        let best = computeShortestDijkstraLocal(state.nodes, state.edges, mp.start, mp.end);

        // Также сверяемся с Python API, чтобы логика на 100% совпадала с сервером
        try {
            const resp = await fetch("/api/dijkstra", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nodes: state.nodes.map((n) => ({ id: n.id })),
                    edges: state.edges.map((e) => ({
                        id: e.id,
                        source: e.source,
                        target: e.target,
                        weight: Number(e.weight),
                        directed: Boolean(e.directed),
                    })),
                    start: mp.start,
                    end: mp.end,
                }),
            });
            if (resp.ok) {
                const apiData = await resp.json();
                best = {
                    found: apiData.found,
                    totalDistance: apiData.total_distance,
                    pathNodes: apiData.path_nodes,
                    pathEdges: apiData.path_edges,
                };
            }
        } catch (e) {
            // остаёмся на локальном расчёте
        }

        if (!state.manualPath.active) return;
        mp.bestResult = best;

        if (!best.found) {
            mp.message = `Путь из ${mp.start} в ${mp.end} в этом графе не существует.`;
            manualShowBestBtn.classList.add("hidden");
        } else if (Math.abs(mp.totalDist - best.totalDistance) < 1e-6) {
            mp.message = `Отлично! Вы нашли кратчайший путь: ${mp.pathNodes.join(" → ")} (длина ${formatDist(mp.totalDist)}).`;
            manualShowBestBtn.classList.add("hidden");
        } else {
            mp.message = `Вы дошли до ${mp.end} за ${formatDist(mp.totalDist)}, но есть путь короче — длиной ${formatDist(best.totalDistance)}! Нажмите ◀ чтобы вернуться назад, или сравните с ответом Дейкстры.`;
            manualShowBestBtn.classList.remove("hidden");
        }

        updateManualPathUI();
        draw();
    }

    function handleManualPathNodeClick(node) {
        const mp = state.manualPath;
        if (mp.finished) return;

        const curr = mp.pathNodes[mp.pathNodes.length - 1];
        if (node.id === curr) {
            mp.message = `Вы сейчас в вершине ${curr}. Выберите одного из подсвеченных соседей.`;
            updateManualPathUI();
            return;
        }

        // Клик по предыдущей вершине = шаг назад
        if (mp.pathNodes.length >= 2 && node.id === mp.pathNodes[mp.pathNodes.length - 2]) {
            stepBackManualPath();
            return;
        }

        if (mp.pathNodes.includes(node.id)) {
            mp.message = `Вершина ${node.id} уже есть в вашем пути (${mp.pathNodes.join(" → ")}). Возвращаться в круг не нужно — выберите соседа или нажмите ◀.`;
            updateManualPathUI();
            return;
        }

        const candidates = getOutgoingNeighbors(curr, state.nodes, state.edges).filter(
            (item) => item.neighbor === node.id
        );

        if (candidates.length === 0) {
            const reverseBlocked = state.edges.some(
                (e) => e.directed && e.source === node.id && e.target === curr
            );
            mp.message = reverseBlocked
                ? `По ребру ${node.id} → ${curr} нельзя пойти в обратную сторону — там одностороннее движение!`
                : `Из вершины ${curr} нет прямой дороги в ${node.id}. Выбирайте только соединённые вершины.`;
            updateManualPathUI();
            return;
        }

        candidates.sort((a, b) => Number(a.edge.weight) - Number(b.edge.weight));
        const chosen = candidates[0];

        mp.pathNodes.push(node.id);
        mp.pathEdges.push(chosen.edge.id);
        mp.totalDist += Number(chosen.edge.weight);

        if (node.id === mp.end) {
            mp.finished = true;
            mp.message = `Финиш ${mp.end} достигнут! Длина вашего пути: ${formatDist(mp.totalDist)}. Сверяем с алгоритмом Дейкстры...`;
            updateManualPathUI();
            draw();
            evaluateManualPathResult();
            return;
        }

        const nextNeighbors = getOutgoingNeighbors(node.id, state.nodes, state.edges).filter(
            (item) => !mp.pathNodes.includes(item.neighbor)
        );
        if (nextNeighbors.length === 0) {
            mp.message = `Вы перешли в ${node.id} (сумма = ${formatDist(mp.totalDist)}), но дальше идти некуда — тупик! Нажмите ◀ чтобы вернуться и выбрать другой маршрут.`;
        } else {
            mp.message = `Переход ${curr} → ${node.id} (+${formatDist(chosen.edge.weight)}, всего ${formatDist(mp.totalDist)}). Куда идём дальше?`;
        }

        updateManualPathUI();
        draw();
    }

    function stepBackManualPath() {
        const mp = state.manualPath;
        if (!mp.active || mp.pathNodes.length <= 1) return;
        const removedEdgeId = mp.pathEdges.pop();
        mp.pathNodes.pop();
        const edge = state.edges.find((e) => e.id === removedEdgeId);
        if (edge) mp.totalDist = Math.max(0, mp.totalDist - Number(edge.weight));
        mp.finished = false;
        mp.bestResult = null;
        mp.showBest = false;
        manualShowBestBtn.classList.add("hidden");
        const curr = mp.pathNodes[mp.pathNodes.length - 1];
        mp.message = `Шаг назад: вы снова в ${curr} (сумма = ${formatDist(mp.totalDist)}). Выберите следующий шаг.`;
        updateManualPathUI();
        draw();
    }

    // =========================================================
    // РЕЖИМ 2: ДЕЙКСТРА ВРУЧНУЮ (С ПОДСВЕТКОЙ РЕЛАКСАЦИИ И ОТМЕНОЙ)
    // =========================================================
    function startManualMode() {
        if (state.manualPath.active) stopManualPathMode(true);
        resetDijkstraResults(true);
        if (state.nodes.length < 2) {
            stepMessage.textContent = "Для ручного разбора нужно минимум 2 вершины на холсте.";
            return;
        }

        const start = startSelect.value;
        const end = endSelect.value;
        if (!start || !end) {
            stepMessage.textContent = "Выберите стартовую и конечную вершины.";
            return;
        }

        const distances = {};
        const previous = {};
        const previousEdge = {};
        state.nodes.forEach((n) => {
            distances[n.id] = Infinity;
            previous[n.id] = null;
            previousEdge[n.id] = null;
        });
        distances[start] = 0;

        state.manual = {
            active: true,
            finished: false,
            start,
            end,
            distances,
            previous,
            previousEdge,
            visited: new Set(),
            current: null,
            relaxedEdges: [],
            hintNodeId: null,
            pathNodes: [],
            pathEdges: [],
            history: [],
            message: `Правило Дейкстры: всегда выбирайте непосещённую вершину с самой маленькой меткой d. Начните со старта ${start} (d = 0).`,
        };

        viewport.classList.add("manual-mode");
        manualDijkstraBtn.classList.add("active-manual");
        manualBtnLabel.textContent = "Завершить";
        stepModeLabel.textContent = "Дейкстра вручную";
        updateManualDijkstraUI();
        draw();
    }

    function stopManualMode(silent) {
        state.manual.active = false;
        state.manual.finished = false;
        viewport.classList.remove("manual-mode");
        manualDijkstraBtn.classList.remove("active-manual");
        manualBtnLabel.textContent = "Шаги вручную";
        if (!silent) {
            resetDijkstraResults(false);
            draw();
        }
    }

    function updateManualDijkstraUI() {
        const m = state.manual;
        stepCounter.textContent = `${m.visited.size} / ${state.nodes.length}`;
        stepMessage.textContent = m.message;
        renderDistanceTable(
            m.distances,
            m.previous,
            Array.from(m.visited),
            m.current,
            m.pathNodes
        );
        updatePlaybackButtons();
    }

    function getManualNextCandidates(mObj) {
        const m = mObj || state.manual;
        let minDist = Infinity;
        const nodes = state.workspace === "practice" ? state.practice.nodes : state.nodes;
        nodes.forEach((n) => {
            if (!m.visited.has(n.id)) {
                const d = m.distances[n.id];
                if (d < minDist) minDist = d;
            }
        });
        if (minDist === Infinity) return { minDist: Infinity, candidates: [] };
        const candidates = nodes
            .filter((n) => !m.visited.has(n.id) && m.distances[n.id] === minDist)
            .map((n) => n.id);
        return { minDist, candidates };
    }

    function cloneManualSnapshot(m) {
        return {
            distances: { ...m.distances },
            previous: { ...m.previous },
            previousEdge: { ...m.previousEdge },
            visited: new Set(m.visited),
            current: m.current,
            relaxedEdges: [...m.relaxedEdges],
            finished: m.finished,
            pathNodes: [...m.pathNodes],
            pathEdges: [...m.pathEdges],
            message: m.message,
        };
    }

    function undoManualDijkstra() {
        const m = state.manual;
        if (!m.active || m.history.length === 0) return;
        const snap = m.history.pop();
        m.distances = snap.distances;
        m.previous = snap.previous;
        m.previousEdge = snap.previousEdge;
        m.visited = snap.visited;
        m.current = snap.current;
        m.relaxedEdges = snap.relaxedEdges;
        m.finished = snap.finished;
        m.pathNodes = snap.pathNodes;
        m.pathEdges = snap.pathEdges;
        m.hintNodeId = null;
        m.message = snap.message;
        updateManualDijkstraUI();
        draw();
    }

    function reconstructManualPath() {
        const m = state.manual;
        if (m.distances[m.end] === Infinity) {
            m.finished = true;
            m.pathNodes = [];
            m.pathEdges = [];
            m.message = `Достижимых вершин больше нет. Путь из ${m.start} в ${m.end} не существует.`;
            updateManualDijkstraUI();
            draw();
            return;
        }

        const pathNodes = [];
        const pathEdges = [];
        let curr = m.end;
        while (curr !== null) {
            pathNodes.push(curr);
            if (m.previousEdge[curr]) pathEdges.push(m.previousEdge[curr]);
            curr = m.previous[curr];
        }
        pathNodes.reverse();
        pathEdges.reverse();
        m.pathNodes = pathNodes;
        m.pathEdges = pathEdges;
        m.finished = true;
        m.relaxedEdges = [];
        m.hintNodeId = null;

        m.message = `Отлично! Кратчайший путь найден: ${pathNodes.join(" → ")} (длина ${formatDist(m.distances[m.end])}).`;
        updateManualDijkstraUI();
        draw();
    }

    function handleManualNodeClick(node) {
        const m = state.manual;
        if (m.finished) return;

        if (m.visited.has(node.id)) {
            m.message = `Вершина ${node.id} уже зафиксирована (посещена). Выберите непосещённую вершину с минимальной меткой d.`;
            updateManualDijkstraUI();
            return;
        }

        const { minDist, candidates } = getManualNextCandidates(m);
        if (minDist === Infinity) {
            reconstructManualPath();
            return;
        }

        if (!candidates.includes(node.id)) {
            const clickedDist = formatDist(m.distances[node.id]);
            m.message = `Неверный выбор: у ${node.id} метка d = ${clickedDist}, но Дейкстра всегда берёт непосещённую вершину с минимальной меткой — сейчас это ${candidates[0]} (d = ${formatDist(minDist)}).`;
            updateManualDijkstraUI();
            return;
        }

        m.history.push(cloneManualSnapshot(m));
        m.visited.add(node.id);
        m.current = node.id;
        m.hintNodeId = null;

        if (node.id === m.end) {
            reconstructManualPath();
            return;
        }

        const updates = [];
        const relaxedEdges = [];
        state.edges.forEach((e) => {
            let neighbor = null;
            if (e.source === node.id) neighbor = e.target;
            else if (!e.directed && e.target === node.id) neighbor = e.source;
            if (!neighbor || m.visited.has(neighbor)) return;

            const newDist = m.distances[node.id] + Number(e.weight);
            const oldDist = m.distances[neighbor];
            if (newDist < oldDist) {
                const oldStr = formatDist(oldDist);
                m.distances[neighbor] = newDist;
                m.previous[neighbor] = node.id;
                m.previousEdge[neighbor] = e.id;
                relaxedEdges.push(e.id);
                updates.push(
                    `${neighbor}: ${formatDist(m.distances[node.id])} + ${formatDist(e.weight)} = ${formatDist(newDist)} < ${oldStr}`
                );
            }
        });
        m.relaxedEdges = relaxedEdges;

        const nextInfo = getManualNextCandidates(m);
        if (nextInfo.minDist === Infinity) {
            reconstructManualPath();
            return;
        }

        const relaxText =
            updates.length > 0
                ? `Релаксация: ${updates.join("; ")}.`
                : "Через эту вершину коротких обходов нет.";
        m.message = `Фиксируем ${node.id} (d = ${formatDist(m.distances[node.id])}). ${relaxText} Теперь выберите непосещённую вершину с минимальным d.`;

        updateManualDijkstraUI();
        draw();
    }

    // =========================================================
    // ПЕРЕКЛЮЧЕНИЕ РАЗДЕЛОВ (ПЕСОЧНИЦА / ТЕОРИЯ / ПРАКТИКА)
    // =========================================================
    function setWorkspace(nextWs, updateUrl = true) {
        stopAutoPlayback();
        closePopover();
        state.workspace = nextWs;
        state.selectedNodeId = null;
        state.hoveredNodeId = null;
        state.hoveredEdgeId = null;
        state.matrixHoveredEdgeId = null;
        state.mouseWorld = null;

        wsTabs.forEach((btn) =>
            btn.classList.toggle("active", btn.getAttribute("data-workspace") === nextWs)
        );

        leftSandbox.classList.toggle("hidden", nextWs !== "sandbox");
        leftTheory.classList.toggle("hidden", nextWs !== "theory");
        leftPractice.classList.toggle("hidden", nextWs !== "practice");

        rightSandbox.classList.toggle("hidden", nextWs !== "sandbox");
        rightTheory.classList.toggle("hidden", nextWs !== "theory");
        rightPractice.classList.toggle("hidden", nextWs !== "practice");

        theoryCoachBar.classList.toggle("hidden", nextWs !== "theory");
        practiceTopBanner.classList.toggle("hidden", nextWs !== "practice");

        if (nextWs === "sandbox") {
            setMode(state.mode);
            if (state.manualPath.active || state.manual.active) {
                viewport.classList.add("manual-mode");
            } else {
                viewport.classList.remove("manual-mode");
            }
            updateFooter();
            draw();
        } else if (nextWs === "theory") {
            viewport.classList.remove("manual-mode");
            renderTheoryTopicList();
            applyTheoryStep();
        } else if (nextWs === "practice") {
            renderPracticeTaskList();
            loadPracticeTask(state.practice.taskIndex);
        }

        if (updateUrl && window.history && window.history.replaceState) {
            const targetPath =
                nextWs === "theory" ? "/theory" : nextWs === "practice" ? "/practice" : "/sandbox";
            window.history.replaceState({}, "", targetPath);
        }

        requestAnimationFrame(resizeCanvas);
    }

    // =========================================================
    // ТЕОРИЯ (DUOLINGO-СТИЛЬ ПОШАГОВОГО ОБЪЯСНЕНИЯ)
    // =========================================================
    function renderTheoryTopicList() {
        if (!theoryTopicList) return;
        theoryTopicList.innerHTML = LEARNING_DATA.THEORY_LESSONS.map((lesson, idx) => {
            const isActive = idx === state.theory.lessonIndex;
            const isDone = state.progress.completedTheory.includes(lesson.id);
            return `
                <button type="button" class="nav-topic-btn${isActive ? " active" : ""}" data-theory-idx="${idx}">
                    <div class="nav-topic-top">
                        <span>Тема ${lesson.num} · ${lesson.steps.length} шагов</span>
                        ${isDone ? '<span class="done-pill">✓</span>' : ""}
                    </div>
                    <div class="nav-topic-title">${lesson.title}</div>
                </button>
            `;
        }).join("");

        theoryTopicList.querySelectorAll("[data-theory-idx]").forEach((btn) => {
            btn.addEventListener("click", () => {
                state.theory.lessonIndex = Number(btn.getAttribute("data-theory-idx"));
                state.theory.stepIndex = 0;
                renderTheoryTopicList();
                applyTheoryStep();
            });
        });
    }

    function applyTheoryStep() {
        const lessons = LEARNING_DATA.THEORY_LESSONS;
        const lesson = lessons[state.theory.lessonIndex];
        if (!lesson) return;
        const stepIdx = Math.max(0, Math.min(lesson.steps.length - 1, state.theory.stepIndex));
        state.theory.stepIndex = stepIdx;
        const step = lesson.steps[stepIdx];

        const pct = Math.round(((stepIdx + 1) / lesson.steps.length) * 100);
        theoryProgressFill.style.width = pct + "%";
        theoryStepPill.textContent = `Шаг ${stepIdx + 1} из ${lesson.steps.length}`;
        theoryStepTitle.textContent = step.title;
        theoryStepText.textContent = step.text;

        if (step.tip) {
            theoryStepTip.textContent = "Подсказка: " + step.tip;
            theoryStepTip.classList.remove("hidden");
        } else {
            theoryStepTip.classList.add("hidden");
        }

        const isLast = stepIdx === lesson.steps.length - 1;
        theoryPrevBtn.disabled = stepIdx === 0;
        theoryNextBtn.classList.toggle("hidden", isLast);
        theoryPracticeBtn.classList.toggle("hidden", !isLast);

        if (isLast) {
            markTheoryDone(lesson.id);
        }

        theorySideTag.textContent = lesson.tag;
        theorySideTitle.textContent = lesson.title;
        theorySideSubtitle.textContent = lesson.subtitle;

        // Инспектор в правой панели теории
        let inspectorHtml = "";
        if (step.facts && step.facts.length > 0) {
            inspectorHtml += '<div class="fact-grid">';
            step.facts.forEach((f) => {
                inspectorHtml += `
                    <div class="fact-card">
                        <div class="fact-label">${f.label}</div>
                        <div class="fact-value">${f.value}</div>
                    </div>
                `;
            });
            inspectorHtml += "</div>";
        }

        if (step.showMatrix) {
            inspectorHtml += `
                <div class="frame-section">
                    <div class="frame-section-title">Матрица смежности</div>
                    <div class="dist-wrap">${buildMatrixHtml(step.nodes, step.edges, step.highlightMatrixPairs)}</div>
                </div>
            `;
        }

        if (step.distances) {
            inspectorHtml += `
                <div class="frame-section">
                    <div class="frame-section-title">Таблица расстояний Дейкстры</div>
                    <div class="dist-wrap">
                        <table class="dist-table">
                            <thead><tr><th>Узел</th><th>Дист.</th><th>Откуда</th><th>Статус</th></tr></thead>
                            <tbody id="theory-dist-tbody"></tbody>
                        </table>
                    </div>
                </div>
            `;
        }

        inspectorHtml += `
            <div class="legend-box">
                <div class="frame-section-title" style="padding:0;">Цвета на схеме</div>
                <div class="legend-row"><span class="legend-dot" style="background:#3B82F6;"></span><span>Синий — фокус или посещённая вершина</span></div>
                <div class="legend-row"><span class="legend-dot" style="background:#FACC15;"></span><span>Жёлтый — выделенные рёбра, цикл или релаксация</span></div>
                <div class="legend-row"><span class="legend-dot" style="background:#4ADE80;"></span><span>Зелёный — выгодный путь или дерево</span></div>
            </div>
        `;

        theoryInspector.innerHTML = inspectorHtml;

        if (step.distances) {
            const tbody = document.getElementById("theory-dist-tbody");
            if (tbody) {
                renderDistanceTable(
                    step.distances,
                    step.previous,
                    step.visited || [],
                    step.currentNode || null,
                    step.pathNodes || [],
                    tbody,
                    step.nodes
                );
            }
        }

        modeHint.textContent = `Теория: тема ${lesson.num} из ${lessons.length}. Нажмите «Далее», чтобы перейти к следующему объяснению.`;
        updateFooter();
        centerCameraOnNodes(step.nodes);
    }

    // =========================================================
    // ПРАКТИКА (5 ЗАДАЧ К 5 ТЕМАМ ТЕОРИИ)
    // =========================================================
    function renderPracticeTaskList() {
        if (!practiceTaskList) return;
        practiceTaskList.innerHTML = LEARNING_DATA.PRACTICE_TASKS.map((task, idx) => {
            const isActive = idx === state.practice.taskIndex;
            const isSolved = state.progress.solvedPractice.includes(task.id);
            return `
                <button type="button" class="nav-topic-btn${isActive ? " active" : ""}" data-task-idx="${idx}">
                    <div class="nav-topic-top">
                        <span>Задача ${task.num}</span>
                        ${isSolved ? '<span class="done-pill">Решено ✓</span>' : ""}
                    </div>
                    <div class="nav-topic-title">${task.title}</div>
                </button>
            `;
        }).join("");

        practiceTaskList.querySelectorAll("[data-task-idx]").forEach((btn) => {
            btn.addEventListener("click", () => {
                loadPracticeTask(Number(btn.getAttribute("data-task-idx")));
            });
        });
    }

    function setPracticeTool(toolName) {
        state.practice.tool = toolName;
        state.practice.selectedNodeId = null;
        practiceToolButtons.forEach((btn) =>
            btn.classList.toggle("active", btn.getAttribute("data-ptool") === toolName)
        );
        draw();
    }

    function setPracticeFeedback(type, text) {
        state.practice.feedbackType = type;
        state.practice.feedbackText = text;
        if (!text) {
            practiceFeedback.className = "practice-feedback hidden";
            practiceFeedback.textContent = "";
            return;
        }
        practiceFeedback.className = `practice-feedback ${type}`;
        practiceFeedback.textContent = text;
    }

    function loadPracticeTask(index) {
        const tasks = LEARNING_DATA.PRACTICE_TASKS;
        const clamped = Math.max(0, Math.min(tasks.length - 1, index));
        state.practice.taskIndex = clamped;
        const task = tasks[clamped];

        state.practice.nodes = task.initialNodes.map((n) => ({ id: n.id, x: n.x, y: n.y }));
        state.practice.nextEdgeNum = 1;
        state.practice.edges = task.initialEdges.map((e) => ({
            id: "pe" + state.practice.nextEdgeNum++,
            source: e.source,
            target: e.target,
            weight: e.weight,
            directed: Boolean(e.directed),
            hideWeight: Boolean(task.hideWeights),
        }));
        state.practice.selectedNodeId = null;
        state.practice.solved = state.progress.solvedPractice.includes(task.id);

        if (task.kind === "walk-directed") {
            state.practice.walkPathNodes = [task.start];
            state.practice.walkPathEdges = [];
            state.practice.walkDist = 0;
        } else {
            state.practice.walkPathNodes = [];
            state.practice.walkPathEdges = [];
            state.practice.walkDist = 0;
        }

        if (task.kind === "manual-dijkstra") {
            const dist = {};
            const prev = {};
            const prevEdge = {};
            state.practice.nodes.forEach((n) => {
                dist[n.id] = Infinity;
                prev[n.id] = null;
                prevEdge[n.id] = null;
            });
            dist[task.start] = 0;
            state.practice.dijkstraState = {
                start: task.start,
                end: task.end,
                distances: dist,
                previous: prev,
                previousEdge: prevEdge,
                visited: new Set(),
                current: null,
                relaxedEdges: [],
                pathNodes: [],
                pathEdges: [],
                finished: false,
            };
        } else {
            state.practice.dijkstraState = null;
        }

        // Настройка инструментов слева
        const hasBuildTools = task.allowEdge || task.allowDelete;
        practiceToolsDivider.classList.toggle("hidden", !hasBuildTools);
        practiceToolsBox.classList.toggle("hidden", !hasBuildTools);
        practiceWeightBox.classList.toggle("hidden", !task.allowWeight);
        if (task.defaultWeight) {
            practiceWeightInput.value = String(task.defaultWeight);
        }
        setPracticeTool("edge");

        if (task.kind === "walk-directed" || task.kind === "manual-dijkstra") {
            viewport.classList.add("manual-mode");
            practiceCheckBtn.classList.add("hidden");
        } else {
            viewport.classList.remove("manual-mode");
            practiceCheckBtn.classList.remove("hidden");
        }

        practiceBannerTag.textContent = `Задача ${task.num} из ${tasks.length}`;
        practiceBannerTitle.textContent = task.title;
        practiceSideTag.textContent = task.tag;
        practiceSideTitle.textContent = task.title;
        practiceSidePrompt.textContent = task.prompt;
        setPracticeFeedback("", "");
        practiceNextTaskBtn.classList.toggle("hidden", !state.practice.solved || clamped >= tasks.length - 1);
        if (practiceNextTheoryBtn) {
            practiceNextTheoryBtn.classList.toggle("hidden", clamped >= LEARNING_DATA.THEORY_LESSONS.length - 1);
        }

        renderPracticeTaskList();
        updatePracticeUI();
        updateFooter();
        centerCameraOnNodes(state.practice.nodes);
    }

    function updatePracticeUI() {
        const task = LEARNING_DATA.PRACTICE_TASKS[state.practice.taskIndex];
        if (!task) return;

        const isSolved = state.practice.solved;
        practiceBannerStatus.textContent = isSolved ? "Решено ✓" : "В процессе";
        practiceBannerStatus.className = isSolved ? "practice-banner-status solved" : "practice-banner-status";
        practiceNextTaskBtn.classList.toggle(
            "hidden",
            !isSolved || state.practice.taskIndex >= LEARNING_DATA.PRACTICE_TASKS.length - 1
        );
        if (practiceNextTheoryBtn) {
            practiceNextTheoryBtn.classList.toggle(
                "hidden",
                state.practice.taskIndex >= LEARNING_DATA.THEORY_LESSONS.length - 1
            );
        }

        if (task.kind === "build-degrees") {
            const analysis = analyzeGraph(state.practice.nodes, state.practice.edges);
            const rows = Object.keys(task.targetDegrees)
                .sort()
                .map((id) => {
                    const cur = analysis.degrees[id] || 0;
                    const tgt = task.targetDegrees[id];
                    const ok = cur === tgt;
                    return `<div class="checklist-row ${ok ? "ok" : "pending"}">
                        <span>Вершина <strong>${id}</strong></span>
                        <span>${cur} / ${tgt} ${ok ? "✓" : ""}</span>
                    </div>`;
                })
                .join("");
            practiceLiveBox.innerHTML = `<div class="checklist-box"><div class="frame-section-title" style="padding:0;">Текущие степени</div>${rows}</div>`;
            modeHint.textContent = "Практика: кликайте по двум вершинам, чтобы добавить ребро, или удаляйте лишние.";
        } else if (task.kind === "build-matrix") {
            const targetMockEdges = task.targetEdges.map((e, i) => ({
                id: "t" + i,
                source: e.source,
                target: e.target,
                weight: e.weight,
                directed: false,
            }));
            practiceLiveBox.innerHTML = `
                <div class="frame-section">
                    <div class="frame-section-title">Целевая матрица смежности</div>
                    <div class="dist-wrap">${buildMatrixHtml(state.practice.nodes, targetMockEdges)}</div>
                </div>
                <div class="checklist-box">
                    <div class="checklist-row ${state.practice.edges.length === task.targetEdges.length ? "ok" : "pending"}">
                        <span>Добавлено рёбер</span>
                        <span>${state.practice.edges.length} / ${task.targetEdges.length}</span>
                    </div>
                </div>
            `;
            modeHint.textContent = "Практика: выберите нужный вес слева и соединяйте вершины по таблице.";
        } else if (task.kind === "walk-directed") {
            const p = state.practice.walkPathNodes;
            const curr = p[p.length - 1];
            practiceLiveBox.innerHTML = `
                <div class="fact-grid">
                    <div class="fact-card">
                        <div class="fact-label">Текущая позиция</div>
                        <div class="fact-value">${curr} (финиш: ${task.end})</div>
                    </div>
                    <div class="fact-card">
                        <div class="fact-label">Длина маршрута</div>
                        <div class="fact-value">${formatDist(state.practice.walkDist)}</div>
                    </div>
                </div>
                <div class="checklist-box">
                    <div class="frame-section-title" style="padding:0;">Ваш маршрут</div>
                    <div style="font-size:0.86rem; font-weight:700;">${p.join(" → ")}</div>
                </div>
            `;
            modeHint.textContent = "Практика: кликайте по вершинам строго по направлению стрелок от A к E (клик по предыдущей — шаг назад).";
        } else if (task.kind === "build-tree") {
            const analysis = analyzeGraph(state.practice.nodes, state.practice.edges);
            const c1 = analysis.componentsCount === 1;
            const c2 = !analysis.hasCycle;
            const c3 = state.practice.edges.length === state.practice.nodes.length - 1;
            practiceLiveBox.innerHTML = `
                <div class="checklist-box">
                    <div class="frame-section-title" style="padding:0;">Условия дерева</div>
                    <div class="checklist-row ${c1 ? "ok" : "pending"}">
                        <span>1 компонента связности</span>
                        <span>${analysis.componentsCount} ${c1 ? "✓" : ""}</span>
                    </div>
                    <div class="checklist-row ${c2 ? "ok" : "pending"}">
                        <span>Нет циклов</span>
                        <span>${c2 ? "Нет ✓" : "Есть"}</span>
                    </div>
                    <div class="checklist-row ${c3 ? "ok" : "pending"}">
                        <span>Ровно N − 1 = 5 рёбер</span>
                        <span>${state.practice.edges.length} / 5 ${c3 ? "✓" : ""}</span>
                    </div>
                </div>
            `;
            modeHint.textContent = "Практика: переключитесь на «Удалить ребро», чтобы убрать циклы, и добавьте мостик между островками.";
        } else if (task.kind === "manual-dijkstra") {
            const ds = state.practice.dijkstraState;
            practiceLiveBox.innerHTML = `
                <div class="frame-section">
                    <div class="frame-section-title">Таблица расстояний (Старт ${task.start} → Финиш ${task.end})</div>
                    <div class="dist-wrap">
                        <table class="dist-table">
                            <thead><tr><th>Узел</th><th>Дист.</th><th>Откуда</th><th>Статус</th></tr></thead>
                            <tbody id="practice-dist-tbody"></tbody>
                        </table>
                    </div>
                </div>
            `;
            const tbody = document.getElementById("practice-dist-tbody");
            if (tbody && ds) {
                renderDistanceTable(
                    ds.distances,
                    ds.previous,
                    Array.from(ds.visited),
                    ds.current,
                    ds.pathNodes,
                    tbody,
                    state.practice.nodes
                );
            }
            modeHint.textContent = "Практика: кликайте по непосещённой вершине с самой маленькой меткой d.";
        }
    }

    function addOrUpdatePracticeEdge(srcId, tgtId) {
        if (srcId === tgtId) return;
        const task = LEARNING_DATA.PRACTICE_TASKS[state.practice.taskIndex];
        if (!task || !task.allowEdge) return;

        const rawW = parseFloat(practiceWeightInput.value);
        const weight = task.allowWeight
            ? Number.isFinite(rawW) && rawW > 0
                ? Math.min(999, rawW)
                : 1
            : task.defaultWeight || 1;

        const existing = state.practice.edges.find(
            (e) =>
                (e.source === srcId && e.target === tgtId) ||
                (e.source === tgtId && e.target === srcId)
        );
        if (existing) {
            existing.weight = weight;
        } else {
            state.practice.edges.push({
                id: "pe" + state.practice.nextEdgeNum++,
                source: srcId,
                target: tgtId,
                weight,
                directed: false,
                hideWeight: Boolean(task.hideWeights),
            });
        }
        setPracticeFeedback("", "");
        updatePracticeUI();
        updateFooter();
        draw();
    }

    function handlePracticeWalkClick(node) {
        const task = LEARNING_DATA.PRACTICE_TASKS[state.practice.taskIndex];
        if (state.practice.solved) return;
        const path = state.practice.walkPathNodes;
        const curr = path[path.length - 1];

        if (node.id === curr) return;
        if (path.length >= 2 && node.id === path[path.length - 2]) {
            const removedId = state.practice.walkPathEdges.pop();
            path.pop();
            const edge = state.practice.edges.find((e) => e.id === removedId);
            if (edge) state.practice.walkDist -= Number(edge.weight);
            setPracticeFeedback("", "");
            updatePracticeUI();
            draw();
            return;
        }

        if (path.includes(node.id)) {
            setPracticeFeedback("err", `Вершина ${node.id} уже пройдена! Кликните по предыдущей вершине или нажмите «Сбросить».`);
            return;
        }

        const forward = state.practice.edges.find(
            (e) => e.source === curr && e.target === node.id
        );
        if (!forward) {
            const backward = state.practice.edges.find(
                (e) => e.source === node.id && e.target === curr
            );
            setPracticeFeedback(
                "err",
                backward
                    ? `Нельзя идти из ${curr} в ${node.id} — стрелка направлена в обратную сторону (${node.id} → ${curr})!`
                    : `Из ${curr} нет прямой стрелки в ${node.id}.`
            );
            return;
        }

        path.push(node.id);
        state.practice.walkPathEdges.push(forward.id);
        state.practice.walkDist += Number(forward.weight);

        if (node.id === task.end) {
            if (state.practice.walkDist === task.optimalLength) {
                state.practice.solved = true;
                markPracticeSolved(task.id);
                setPracticeFeedback(
                    "ok",
                    `Верно! Вы нашли самый короткий путь по стрелкам: ${path.join(" → ")} (длина ${task.optimalLength}).`
                );
            } else {
                setPracticeFeedback(
                    "err",
                    `Вы добрались до ${task.end} за ${formatDist(state.practice.walkDist)}, но существует более короткий путь длиной ${task.optimalLength}! Нажмите «Сбросить» или кликните назад и найдите обход.`
                );
            }
        } else {
            setPracticeFeedback("", "");
        }

        updatePracticeUI();
        draw();
    }

    function handlePracticeDijkstraClick(node) {
        const task = LEARNING_DATA.PRACTICE_TASKS[state.practice.taskIndex];
        const ds = state.practice.dijkstraState;
        if (!ds || ds.finished) return;

        if (ds.visited.has(node.id)) {
            setPracticeFeedback("err", `Вершина ${node.id} уже посещена. Выберите непосещённую с минимальной меткой d.`);
            return;
        }

        let minDist = Infinity;
        state.practice.nodes.forEach((n) => {
            if (!ds.visited.has(n.id) && ds.distances[n.id] < minDist) {
                minDist = ds.distances[n.id];
            }
        });
        const candidates = state.practice.nodes
            .filter((n) => !ds.visited.has(n.id) && ds.distances[n.id] === minDist)
            .map((n) => n.id);

        if (!candidates.includes(node.id)) {
            setPracticeFeedback(
                "err",
                `Ошибка: у вершины ${node.id} метка ${formatDist(ds.distances[node.id])}, но есть непосещённая вершина ${candidates[0]} с меньшей меткой (${formatDist(minDist)})!`
            );
            return;
        }

        ds.visited.add(node.id);
        ds.current = node.id;

        if (node.id === ds.end) {
            const pathNodes = [];
            const pathEdges = [];
            let curr = ds.end;
            while (curr !== null) {
                pathNodes.push(curr);
                if (ds.previousEdge[curr]) pathEdges.push(ds.previousEdge[curr]);
                curr = ds.previous[curr];
            }
            pathNodes.reverse();
            pathEdges.reverse();
            ds.pathNodes = pathNodes;
            ds.pathEdges = pathEdges;
            ds.relaxedEdges = [];
            ds.finished = true;
            state.practice.solved = true;
            markPracticeSolved(task.id);
            setPracticeFeedback(
                "ok",
                `Задача решена! Кратчайший путь по Дейкстре: ${pathNodes.join(" → ")} (длина ${formatDist(ds.distances[ds.end])}).`
            );
            updatePracticeUI();
            draw();
            return;
        }

        const updates = [];
        const relaxed = [];
        state.practice.edges.forEach((e) => {
            let neighbor = null;
            if (e.source === node.id) neighbor = e.target;
            else if (!e.directed && e.target === node.id) neighbor = e.source;
            if (!neighbor || ds.visited.has(neighbor)) return;

            const cand = ds.distances[node.id] + Number(e.weight);
            if (cand < ds.distances[neighbor]) {
                ds.distances[neighbor] = cand;
                ds.previous[neighbor] = node.id;
                ds.previousEdge[neighbor] = e.id;
                relaxed.push(e.id);
                updates.push(`${neighbor} = ${formatDist(cand)}`);
            }
        });
        ds.relaxedEdges = relaxed;

        const msg =
            updates.length > 0
                ? `Верно! Выбрана вершина ${node.id}. Обновлены метки: ${updates.join(", ")}. Выберите следующий минимум.`
                : `Верно! Выбрана вершина ${node.id}. Метки соседей не улучшились. Выберите следующий минимум.`;
        setPracticeFeedback("hint", msg);
        updatePracticeUI();
        draw();
    }

    function checkPracticeSolution() {
        const task = LEARNING_DATA.PRACTICE_TASKS[state.practice.taskIndex];
        if (!task) return;

        if (task.kind === "build-degrees") {
            const analysis = analyzeGraph(state.practice.nodes, state.practice.edges);
            const mismatches = [];
            Object.keys(task.targetDegrees)
                .sort()
                .forEach((id) => {
                    const cur = analysis.degrees[id] || 0;
                    const tgt = task.targetDegrees[id];
                    if (cur !== tgt) mismatches.push(`${id}: сейчас ${cur}, нужно ${tgt}`);
                });

            if (mismatches.length === 0) {
                state.practice.solved = true;
                markPracticeSolved(task.id);
                setPracticeFeedback("ok", "Верно! Все компьютеры подключены точно с нужными степенями.");
            } else {
                setPracticeFeedback("err", "Пока не совпадает: " + mismatches.join("; ") + ".");
            }
        } else if (task.kind === "build-matrix") {
            const missing = [];
            const wrongWeight = [];
            const matchedIds = new Set();

            task.targetEdges.forEach((t) => {
                const found = state.practice.edges.find(
                    (e) =>
                        !e.directed &&
                        ((e.source === t.source && e.target === t.target) ||
                            (e.source === t.target && e.target === t.source))
                );
                if (!found) {
                    missing.push(`${t.source}–${t.target} (${t.weight})`);
                } else {
                    matchedIds.add(found.id);
                    if (Number(found.weight) !== Number(t.weight)) {
                        wrongWeight.push(`${t.source}–${t.target}: у вас ${found.weight}, надо ${t.weight}`);
                    }
                }
            });

            const extra = state.practice.edges
                .filter((e) => !matchedIds.has(e.id))
                .map((e) => `${e.source}–${e.target}`);

            if (missing.length === 0 && wrongWeight.length === 0 && extra.length === 0) {
                state.practice.solved = true;
                markPracticeSolved(task.id);
                setPracticeFeedback("ok", "Отлично! Граф полностью соответствует матрице смежности.");
            } else {
                const parts = [];
                if (missing.length) parts.push("не хватает: " + missing.join(", "));
                if (wrongWeight.length) parts.push("неверный вес: " + wrongWeight.join(", "));
                if (extra.length) parts.push("лишние: " + extra.join(", "));
                setPracticeFeedback("err", "Проверьте таблицу: " + parts.join("; ") + ".");
            }
        } else if (task.kind === "build-tree") {
            const analysis = analyzeGraph(state.practice.nodes, state.practice.edges);
            const problems = [];
            if (analysis.componentsCount !== 1) {
                problems.push(`граф распадается на ${analysis.componentsCount} части (нужна 1)`);
            }
            if (analysis.hasCycle) {
                problems.push("в графе всё ещё есть цикл");
            }
            if (state.practice.edges.length !== state.practice.nodes.length - 1) {
                problems.push(`сейчас рёбер ${state.practice.edges.length}, а в дереве из 6 вершин должно быть 5`);
            }

            if (problems.length === 0) {
                state.practice.solved = true;
                markPracticeSolved(task.id);
                setPracticeFeedback("ok", "Верно! Получилось связное дерево из 6 вершин и 5 рёбер без единого цикла.");
            } else {
                setPracticeFeedback("err", "Не совсем дерево: " + problems.join(", ") + ".");
            }
        }

        updatePracticeUI();
        draw();
    }

    // =========================================================
    // ОТРИСОВКА НА CANVAS (ЕДИНЫЙ РЕНДЕР ДЛЯ ВСЕХ 3 РЕЖИМОВ)
    // =========================================================
    function resizeCanvas() {
        const rect = viewport.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        const w = Math.max(1, Math.floor(rect.width));
        const h = Math.max(1, Math.floor(rect.height));
        if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
            canvas.width = Math.floor(w * dpr);
            canvas.height = Math.floor(h * dpr);
        }
        draw();
    }

    function drawArrowhead(x, y, angle, color) {
        const len = 11;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-len, -len * 0.48);
        ctx.lineTo(-len * 0.78, 0);
        ctx.lineTo(-len, len * 0.48);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
        ctx.restore();
    }

    function getVisualState() {
        if (state.workspace === "theory") {
            const lesson = LEARNING_DATA.THEORY_LESSONS[state.theory.lessonIndex];
            const step = lesson ? lesson.steps[state.theory.stepIndex] : null;
            return {
                active: Boolean(step && step.distances),
                current: step?.currentNode || null,
                visited: new Set(step?.visited || []),
                activeEdges: new Set(step?.activeEdges || []),
                focusEdges: new Set(step?.focusEdges || []),
                availableEdges: new Set(),
                availableNodes: new Set(),
                distances: step?.distances || null,
                pathNodes: new Set(step?.pathNodes || []),
                pathEdges: new Set(step?.pathEdges || []),
                focusNodes: new Set(step?.focusNodes || []),
                warnNodes: new Set(step?.warnNodes || []),
                dimNodes: new Set(step?.dimNodes || []),
                callouts: step?.callouts || {},
                xray: false,
            };
        }

        if (state.workspace === "practice") {
            const task = LEARNING_DATA.PRACTICE_TASKS[state.practice.taskIndex];
            if (task?.kind === "walk-directed") {
                const curr =
                    state.practice.walkPathNodes[state.practice.walkPathNodes.length - 1] || null;
                const availEdges = new Set();
                const availNodes = new Set();
                if (!state.practice.solved && curr) {
                    getOutgoingNeighbors(curr, state.practice.nodes, state.practice.edges).forEach(
                        (item) => {
                            if (!state.practice.walkPathNodes.includes(item.neighbor)) {
                                availEdges.add(item.edge.id);
                                availNodes.add(item.neighbor);
                            }
                        }
                    );
                }
                return {
                    active: false,
                    current: curr,
                    visited: new Set(state.practice.walkPathNodes),
                    activeEdges: new Set(),
                    focusEdges: new Set(),
                    availableEdges: availEdges,
                    availableNodes: availNodes,
                    distances: null,
                    pathNodes: new Set(state.practice.walkPathNodes),
                    pathEdges: new Set(state.practice.walkPathEdges),
                    focusNodes: new Set(),
                    warnNodes: new Set(),
                    dimNodes: new Set(),
                    callouts: {},
                    xray: false,
                };
            }
            if (task?.kind === "manual-dijkstra" && state.practice.dijkstraState) {
                const ds = state.practice.dijkstraState;
                return {
                    active: true,
                    current: ds.current,
                    visited: ds.visited,
                    activeEdges: new Set(ds.relaxedEdges || []),
                    focusEdges: new Set(),
                    availableEdges: new Set(),
                    availableNodes: new Set(),
                    distances: ds.distances,
                    pathNodes: new Set(ds.pathNodes),
                    pathEdges: new Set(ds.pathEdges),
                    focusNodes: new Set(),
                    warnNodes: new Set(),
                    dimNodes: new Set(),
                    callouts: {},
                    xray: false,
                };
            }
            if (task?.kind === "build-degrees") {
                const analysis = analyzeGraph(state.practice.nodes, state.practice.edges);
                const callouts = {};
                const pathNodes = new Set();
                const warnNodes = new Set();
                state.practice.nodes.forEach((n) => {
                    const cur = analysis.degrees[n.id] || 0;
                    const tgt = task.targetDegrees[n.id];
                    callouts[n.id] = `deg=${cur} (надо ${tgt})`;
                    if (cur === tgt) pathNodes.add(n.id);
                    else if (cur > tgt) warnNodes.add(n.id);
                });
                return {
                    active: false,
                    current: null,
                    visited: new Set(),
                    activeEdges: new Set(),
                    focusEdges: new Set(),
                    availableEdges: new Set(),
                    availableNodes: new Set(),
                    distances: null,
                    pathNodes,
                    pathEdges: new Set(),
                    focusNodes: new Set(),
                    warnNodes,
                    dimNodes: new Set(),
                    callouts,
                    xray: false,
                };
            }
            if (task?.kind === "build-tree") {
                return {
                    active: false,
                    current: null,
                    visited: new Set(),
                    activeEdges: new Set(),
                    focusEdges: new Set(),
                    availableEdges: new Set(),
                    availableNodes: new Set(),
                    distances: null,
                    pathNodes: new Set(),
                    pathEdges: new Set(),
                    focusNodes: new Set(),
                    warnNodes: new Set(),
                    dimNodes: new Set(),
                    callouts: {},
                    xray: true,
                };
            }
            return {
                active: false,
                current: null,
                visited: new Set(),
                activeEdges: new Set(),
                focusEdges: new Set(),
                availableEdges: new Set(),
                availableNodes: new Set(),
                distances: null,
                pathNodes: new Set(),
                pathEdges: new Set(),
                focusNodes: new Set(),
                warnNodes: new Set(),
                dimNodes: new Set(),
                callouts: {},
                xray: false,
            };
        }

        // Песочница
        if (state.manualPath.active) {
            const mp = state.manualPath;
            const curr = mp.pathNodes[mp.pathNodes.length - 1] || null;
            const availEdges = new Set();
            const availNodes = new Set();
            if (!mp.finished && curr) {
                getOutgoingNeighbors(curr, state.nodes, state.edges).forEach((item) => {
                    if (!mp.pathNodes.includes(item.neighbor)) {
                        availEdges.add(item.edge.id);
                        availNodes.add(item.neighbor);
                    }
                });
            }
            return {
                active: false,
                current: curr,
                visited: new Set(mp.pathNodes),
                activeEdges: new Set(),
                focusEdges: new Set(),
                availableEdges: availEdges,
                availableNodes: availNodes,
                distances: null,
                pathNodes: new Set(mp.pathNodes),
                pathEdges: new Set(mp.pathEdges),
                focusNodes: new Set(),
                warnNodes: new Set(),
                dimNodes: new Set(),
                callouts: curr ? { [curr]: `сумма = ${formatDist(mp.totalDist)}` } : {},
                xray: state.xray,
            };
        }

        if (state.manual.active) {
            const m = state.manual;
            return {
                active: true,
                current: m.current,
                visited: m.visited,
                activeEdges: new Set(m.relaxedEdges || []),
                focusEdges: new Set(),
                availableEdges: new Set(),
                availableNodes: new Set(),
                distances: m.distances,
                pathNodes: new Set(m.pathNodes),
                pathEdges: new Set(m.pathEdges),
                focusNodes: m.hintNodeId ? new Set([m.hintNodeId]) : new Set(),
                warnNodes: new Set(),
                dimNodes: new Set(),
                callouts: m.hintNodeId ? { [m.hintNodeId]: "подсказка!" } : {},
                xray: state.xray,
            };
        }

        if (state.dijkstra.steps.length > 0 && state.dijkstra.currentIndex >= 0) {
            const step = state.dijkstra.steps[state.dijkstra.currentIndex];
            return {
                active: true,
                current: step.current,
                visited: new Set(step.visited || []),
                activeEdges: step.active_edge ? new Set([step.active_edge]) : new Set(),
                focusEdges: new Set(),
                availableEdges: new Set(),
                availableNodes: new Set(),
                distances: step.distances || {},
                pathNodes: new Set(step.path_nodes || []),
                pathEdges: new Set(step.path_edges || []),
                focusNodes: new Set(),
                warnNodes: new Set(),
                dimNodes: new Set(),
                callouts: {},
                xray: state.xray,
            };
        }

        return {
            active: false,
            current: null,
            visited: new Set(),
            activeEdges: new Set(),
            focusEdges: new Set(),
            availableEdges: new Set(),
            availableNodes: new Set(),
            distances: null,
            pathNodes: new Set(),
            pathEdges: new Set(),
            focusNodes: new Set(),
            warnNodes: new Set(),
            dimNodes: new Set(),
            callouts: {},
            xray: state.xray,
        };
    }

    function updateZoomReadout() {
        if (zoomReadout) {
            zoomReadout.textContent = Math.round(state.camera.zoom * 100) + "%";
        }
    }

    function draw() {
        updateZoomReadout();
        const dpr = window.devicePixelRatio || 1;
        const width = canvas.width / dpr;
        const height = canvas.height / dpr;
        if (width <= 0 || height <= 0) return;

        const pal = getThemePalette();
        const g = getActiveGraph();
        const algo = getVisualState();
        const xrayAnalysis = algo.xray ? analyzeGraph(g.nodes, g.edges) : null;

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = pal.canvasBg;
        ctx.fillRect(0, 0, width, height);

        ctx.translate(width / 2, height / 2);
        ctx.scale(state.camera.zoom, state.camera.zoom);
        ctx.translate(-state.camera.x, -state.camera.y);

        // 0. Инженерная миллиметровая сетка
        const halfW = width / (2 * state.camera.zoom);
        const halfH = height / (2 * state.camera.zoom);
        const leftW = state.camera.x - halfW;
        const rightW = state.camera.x + halfW;
        const topW = state.camera.y - halfH;
        const bottomW = state.camera.y + halfH;

        const minorStep = 20;
        const majorStep = 100;

        if (minorStep * state.camera.zoom >= 7) {
            ctx.beginPath();
            const startX = Math.floor(leftW / minorStep) * minorStep;
            for (let x = startX; x <= rightW; x += minorStep) {
                ctx.moveTo(x, topW);
                ctx.lineTo(x, bottomW);
            }
            const startY = Math.floor(topW / minorStep) * minorStep;
            for (let y = startY; y <= bottomW; y += minorStep) {
                ctx.moveTo(leftW, y);
                ctx.lineTo(rightW, y);
            }
            ctx.strokeStyle = pal.gridMinor;
            ctx.lineWidth = 1 / state.camera.zoom;
            ctx.stroke();
        }

        ctx.beginPath();
        const startMajorX = Math.floor(leftW / majorStep) * majorStep;
        for (let x = startMajorX; x <= rightW; x += majorStep) {
            ctx.moveTo(x, topW);
            ctx.lineTo(x, bottomW);
        }
        const startMajorY = Math.floor(topW / majorStep) * majorStep;
        for (let y = startMajorY; y <= bottomW; y += majorStep) {
            ctx.moveTo(leftW, y);
            ctx.lineTo(rightW, y);
        }
        ctx.strokeStyle = pal.gridMajor;
        ctx.lineWidth = 1 / state.camera.zoom;
        ctx.stroke();

        // 1. Ребра
        g.edges.forEach((edge) => {
            const geom = getEdgeGeometry(edge, g.nodes, g.edges);
            if (!geom) return;

            const isPath = algo.pathEdges.has(edge.id);
            const isActive = algo.activeEdges.has(edge.id);
            const isFocus = algo.focusEdges.has(edge.id);
            const isAvail = algo.availableEdges.has(edge.id);
            const isHovered =
                state.hoveredEdgeId === edge.id || state.matrixHoveredEdgeId === edge.id;

            let stroke = pal.edgeStroke;
            let lineWidth = 2;

            if (isPath) {
                stroke = pal.pathEdge;
                lineWidth = 3.6;
            } else if (isActive) {
                stroke = pal.activeEdge;
                lineWidth = 3.2;
            } else if (isFocus) {
                stroke = pal.selectedStroke;
                lineWidth = 3.2;
            } else if (isAvail) {
                stroke = pal.selectedStroke;
                lineWidth = 2.6;
            } else if (isHovered) {
                stroke = pal.edgeHover;
                lineWidth = 3;
            }

            ctx.save();
            if (isAvail && !isPath && !isActive) {
                ctx.setLineDash([6, 4]);
            }
            ctx.beginPath();
            ctx.moveTo(geom.src.x, geom.src.y);
            if (geom.curved) {
                ctx.quadraticCurveTo(geom.ctrlX, geom.ctrlY, geom.tgt.x, geom.tgt.y);
            } else {
                ctx.lineTo(geom.tgt.x, geom.tgt.y);
            }
            ctx.strokeStyle = stroke;
            ctx.lineWidth = lineWidth;
            ctx.stroke();
            ctx.restore();

            if (edge.directed) {
                const endAngle = geom.curved
                    ? Math.atan2(geom.tgt.y - geom.ctrlY, geom.tgt.x - geom.ctrlX)
                    : Math.atan2(geom.tgt.y - geom.src.y, geom.tgt.x - geom.src.x);
                const tipX = geom.tgt.x - Math.cos(endAngle) * (NODE_RADIUS + 3);
                const tipY = geom.tgt.y - Math.sin(endAngle) * (NODE_RADIUS + 3);
                drawArrowhead(tipX, tipY, endAngle, stroke);
            }

            if (!edge.hideWeight) {
                const label = formatDist(edge.weight);
                ctx.font = '600 12px "IBM Plex Mono", ui-monospace, Menlo, monospace';
                const textW = ctx.measureText(label).width;
                const pillW = Math.max(22, textW + 10);
                const pillH = 20;

                ctx.beginPath();
                ctx.roundRect(
                    geom.labelX - pillW / 2,
                    geom.labelY - pillH / 2,
                    pillW,
                    pillH,
                    3
                );
                ctx.fillStyle = pal.edgeLabelBg;
                ctx.fill();
                ctx.lineWidth = 1;
                ctx.strokeStyle =
                    isPath || isActive || isFocus || isAvail || isHovered
                        ? stroke
                        : pal.edgeLabelBorder;
                ctx.stroke();

                ctx.fillStyle = pal.edgeLabelText;
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText(label, geom.labelX, geom.labelY + 0.5);
            }
        });

        // 1.5. Резиновая линия предпросмотра при соединении вершин
        const previewSourceId =
            state.workspace === "sandbox" && state.mode === "edge" && !state.manual.active && !state.manualPath.active
                ? state.selectedNodeId
                : state.workspace === "practice" && state.practice.tool === "edge"
                    ? state.practice.selectedNodeId
                    : null;
        if (previewSourceId && state.mouseWorld) {
            const pSrc = getNodeById(previewSourceId, g.nodes);
            if (pSrc) {
                ctx.save();
                ctx.beginPath();
                ctx.setLineDash([6, 5]);
                ctx.moveTo(pSrc.x, pSrc.y);
                ctx.lineTo(state.mouseWorld.x, state.mouseWorld.y);
                ctx.strokeStyle = pal.selectedStroke;
                ctx.lineWidth = 2;
                ctx.stroke();
                ctx.restore();
                if (state.workspace === "sandbox" && directedInput.checked) {
                    const ang = Math.atan2(state.mouseWorld.y - pSrc.y, state.mouseWorld.x - pSrc.x);
                    drawArrowhead(state.mouseWorld.x, state.mouseWorld.y, ang, pal.selectedStroke);
                }
            }
        }

        // 2. Чертежные вершины
        const activeSelectedId =
            state.workspace === "practice" ? state.practice.selectedNodeId : state.selectedNodeId;

        g.nodes.forEach((node) => {
            const isSelected = activeSelectedId === node.id;
            const isHovered = state.hoveredNodeId === node.id;
            const isPath = algo.pathNodes.has(node.id);
            const isCurrent = algo.current === node.id;
            const isVisited = algo.visited.has(node.id);
            const isFocus = algo.focusNodes.has(node.id);
            const isWarn = algo.warnNodes.has(node.id);
            const isAvail = algo.availableNodes.has(node.id);
            const isDim = algo.dimNodes.has(node.id);

            let fill = pal.nodeFill;
            let stroke = pal.nodeStroke;
            let textColor = pal.nodeText;
            let lineWidth = 2;

            if (isPath) {
                fill = pal.pathFill;
                stroke = pal.pathStroke;
                lineWidth = 2.5;
            } else if (isWarn) {
                fill = pal.warnFill;
                stroke = pal.warnStroke;
                lineWidth = 2.5;
            } else if (isCurrent) {
                fill = pal.currentFill;
                stroke = pal.currentStroke;
                textColor = pal.currentText;
                lineWidth = 2.5;
            } else if (isFocus) {
                fill = pal.visitedFill;
                stroke = pal.selectedStroke;
                lineWidth = 2.5;
            } else if (isVisited) {
                fill = pal.visitedFill;
                stroke = pal.visitedStroke;
                lineWidth = 2.2;
            } else if (isSelected) {
                stroke = pal.selectedStroke;
                lineWidth = 2.8;
            } else if (isAvail) {
                stroke = pal.selectedStroke;
                lineWidth = 2.2;
            } else if (isHovered) {
                stroke = pal.edgeHover;
                lineWidth = 2.5;
            }

            ctx.save();
            if (isDim) ctx.globalAlpha = 0.4;

            if (xrayAnalysis) {
                const compColor =
                    COMPONENT_COLORS[xrayAnalysis.compIndex[node.id] % COMPONENT_COLORS.length];
                ctx.beginPath();
                ctx.arc(node.x, node.y, NODE_RADIUS + 5, 0, Math.PI * 2);
                ctx.strokeStyle = compColor;
                ctx.lineWidth = 1.8;
                ctx.setLineDash([4, 3]);
                ctx.stroke();
                ctx.setLineDash([]);
            } else if (isAvail && !isCurrent) {
                ctx.beginPath();
                ctx.arc(node.x, node.y, NODE_RADIUS + 5, 0, Math.PI * 2);
                ctx.strokeStyle = pal.selectedStroke;
                ctx.lineWidth = 1.6;
                ctx.setLineDash([4, 3]);
                ctx.stroke();
                ctx.setLineDash([]);
            }

            ctx.beginPath();
            ctx.arc(node.x, node.y, NODE_RADIUS, 0, Math.PI * 2);
            ctx.fillStyle = fill;
            ctx.fill();
            ctx.lineWidth = lineWidth;
            ctx.strokeStyle = stroke;
            ctx.stroke();

            ctx.fillStyle = textColor;
            ctx.font = '700 14px "Manrope", -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif';
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(node.id, node.x, node.y + 0.5);

            if (algo.active && algo.distances && node.id in algo.distances) {
                const dText = "d=" + formatDist(algo.distances[node.id]);
                ctx.font = '600 11px "IBM Plex Mono", ui-monospace, Menlo, monospace';
                const tw = ctx.measureText(dText).width + 10;
                const by = node.y - NODE_RADIUS - 14;

                ctx.beginPath();
                ctx.roundRect(node.x - tw / 2, by - 9, tw, 18, 3);
                ctx.fillStyle = pal.badgeBg;
                ctx.fill();
                ctx.lineWidth = 1;
                ctx.strokeStyle = stroke;
                ctx.stroke();

                ctx.fillStyle = pal.badgeText;
                ctx.fillText(dText, node.x, by + 0.5);
            }

            if (algo.callouts && algo.callouts[node.id]) {
                const cText = algo.callouts[node.id];
                ctx.font = '600 11px "IBM Plex Mono", ui-monospace, Menlo, monospace';
                const tw = ctx.measureText(cText).width + 12;
                const by = node.y + NODE_RADIUS + 15;

                ctx.beginPath();
                ctx.roundRect(node.x - tw / 2, by - 10, tw, 20, 3);
                ctx.fillStyle = pal.badgeBg;
                ctx.fill();
                ctx.lineWidth = 1;
                ctx.strokeStyle = stroke;
                ctx.stroke();

                ctx.fillStyle = pal.badgeText;
                ctx.fillText(cText, node.x, by + 0.5);
            } else if (xrayAnalysis) {
                const degText = xrayAnalysis.hasDirected
                    ? `in:${xrayAnalysis.inDeg[node.id]} out:${xrayAnalysis.outDeg[node.id]}`
                    : `deg=${xrayAnalysis.degrees[node.id]}`;
                ctx.font = '600 11px "IBM Plex Mono", ui-monospace, Menlo, monospace';
                const tw = ctx.measureText(degText).width + 10;
                const by = node.y + NODE_RADIUS + 14;

                ctx.beginPath();
                ctx.roundRect(node.x - tw / 2, by - 9, tw, 18, 3);
                ctx.fillStyle = pal.edgeLabelBg;
                ctx.fill();
                ctx.lineWidth = 1;
                ctx.strokeStyle = pal.edgeLabelBorder;
                ctx.stroke();

                ctx.fillStyle = pal.mutedText;
                ctx.fillText(degText, node.x, by + 0.5);
            }

            ctx.restore();
        });

        ctx.restore();
    }

    // =========================================================
    // ПЕСОЧНИЦА: РЕЖИМЫ РИСОВАНИЯ И ПРИМЕРЫ
    // =========================================================
    function setMode(newMode) {
        state.mode = newMode;
        state.selectedNodeId = null;

        modeButtons.forEach((btn) => {
            btn.classList.toggle("active", btn.getAttribute("data-mode") === newMode);
        });
        edgeControls.classList.toggle("hidden", newMode !== "edge");

        if (state.workspace === "sandbox") {
            if (newMode === "node") {
                modeHint.textContent =
                    "Вершины: клик — создать, перетаскивание — сдвиг, двойной клик — переименовать (Ctrl+Z — отмена).";
            } else if (newMode === "edge") {
                modeHint.textContent =
                    "Рёбра: кликните по двум вершинам, чтобы соединить. Двойной клик по ребру — изменить вес.";
            } else if (newMode === "delete") {
                modeHint.textContent =
                    "Удалить: кликните по вершине или по ребру (Ctrl+Z отменит удаление).";
            }
        }
        draw();
    }

    function createOrUpdateEdge(sourceId, targetId) {
        if (sourceId === targetId) return;
        pushSandboxUndo();
        const rawWeight = parseFloat(weightInput.value);
        const weight = Number.isFinite(rawWeight) && rawWeight > 0 ? Math.min(999, rawWeight) : 1;
        const directed = Boolean(directedInput.checked);

        const existing = state.edges.find((e) => {
            if (directed) {
                return e.directed && e.source === sourceId && e.target === targetId;
            }
            return (
                !e.directed &&
                ((e.source === sourceId && e.target === targetId) ||
                    (e.source === targetId && e.target === sourceId))
            );
        });

        if (existing) {
            existing.weight = weight;
        } else {
            state.edges.push({
                id: "e" + state.nextEdgeNum++,
                source: sourceId,
                target: targetId,
                weight,
                directed,
            });
        }

        onGraphMutated();
    }

    function loadPreset(preset) {
        if (state.nodes.length > 0 || state.edges.length > 0) {
            pushSandboxUndo();
        }
        closePopover();
        state.nodes = preset.nodes.map((n) => ({ id: n.id, x: n.x, y: n.y }));
        state.nextEdgeNum = 1;
        state.edges = preset.edges.map((e) => ({
            id: "e" + state.nextEdgeNum++,
            source: e.source,
            target: e.target,
            weight: e.weight,
            directed: Boolean(e.directed),
        }));
        state.selectedNodeId = null;

        onGraphMutated(preset.defaultStart, preset.defaultEnd);
        centerCameraOnNodes(state.nodes);
        closePresetsModal();
    }

    function renderPresetsModal() {
        presetsGrid.innerHTML = GRAPH_PRESETS.map(
            (p) => `
            <button type="button" class="select-card" data-preset-id="${p.id}">
                <div class="select-card-top">
                    <span class="select-card-meta">${p.tag}</span>
                    <span class="select-card-status">${p.badge}</span>
                </div>
                <div class="select-card-title">${p.title}</div>
                <div class="select-card-desc">${p.desc}</div>
            </button>
        `
        ).join("");

        presetsGrid.querySelectorAll("[data-preset-id]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const id = btn.getAttribute("data-preset-id");
                const preset = GRAPH_PRESETS.find((p) => p.id === id);
                if (preset) loadPreset(preset);
            });
        });
    }

    function openPresetsModal() {
        presetsModal.classList.add("open");
    }

    function closePresetsModal() {
        presetsModal.classList.remove("open");
    }

    // =========================================================
    // СОБЫТИЯ МЫШИ НА ХОЛСТЕ (ДЛЯ ВСЕХ 3 РЕЖИМОВ)
    // =========================================================
    canvas.addEventListener("mousedown", (evt) => {
        const rect = canvas.getBoundingClientRect();
        const sx = evt.clientX - rect.left;
        const sy = evt.clientY - rect.top;
        const world = screenToWorld(sx, sy);

        if (evt.button === 1) {
            evt.preventDefault();
            state.drag = {
                active: true,
                type: "pan",
                nodeId: null,
                startScreenX: sx,
                startScreenY: sy,
                startWorldX: world.x,
                startWorldY: world.y,
                startCamX: state.camera.x,
                startCamY: state.camera.y,
                moved: false,
            };
            viewport.classList.add("panning");
            return;
        }

        if (evt.button !== 0) return;

        const g = getActiveGraph();
        const hitNode = findNodeAt(world.x, world.y, g.nodes);

        if (state.workspace === "theory") {
            state.drag = {
                active: true,
                type: "pan",
                nodeId: null,
                startScreenX: sx,
                startScreenY: sy,
                startWorldX: world.x,
                startWorldY: world.y,
                startCamX: state.camera.x,
                startCamY: state.camera.y,
                moved: false,
            };
            return;
        }

        if (state.workspace === "practice") {
            const task = LEARNING_DATA.PRACTICE_TASKS[state.practice.taskIndex];
            if (hitNode && (task.kind === "walk-directed" || task.kind === "manual-dijkstra")) {
                if (task.kind === "walk-directed") handlePracticeWalkClick(hitNode);
                else handlePracticeDijkstraClick(hitNode);
                return;
            }
            if (!hitNode) {
                state.drag = {
                    active: true,
                    type: "pan",
                    nodeId: null,
                    startScreenX: sx,
                    startScreenY: sy,
                    startWorldX: world.x,
                    startWorldY: world.y,
                    startCamX: state.camera.x,
                    startCamY: state.camera.y,
                    moved: false,
                };
            }
            return;
        }

        // Режим «Песочница»
        if (state.manualPath.active) {
            if (hitNode) {
                handleManualPathNodeClick(hitNode);
                return;
            }
            state.drag = {
                active: true,
                type: "pan",
                nodeId: null,
                startScreenX: sx,
                startScreenY: sy,
                startWorldX: world.x,
                startWorldY: world.y,
                startCamX: state.camera.x,
                startCamY: state.camera.y,
                moved: false,
            };
            viewport.classList.add("panning");
            return;
        }

        if (state.manual.active) {
            if (hitNode) {
                handleManualNodeClick(hitNode);
                return;
            }
            state.drag = {
                active: true,
                type: "pan",
                nodeId: null,
                startScreenX: sx,
                startScreenY: sy,
                startWorldX: world.x,
                startWorldY: world.y,
                startCamX: state.camera.x,
                startCamY: state.camera.y,
                moved: false,
            };
            viewport.classList.add("panning");
            return;
        }

        if (state.mode === "node" && hitNode) {
            state.dragSnapshot = cloneGraphSnapshot();
            state.drag = {
                active: true,
                type: "node",
                nodeId: hitNode.id,
                startScreenX: sx,
                startScreenY: sy,
                startWorldX: hitNode.x,
                startWorldY: hitNode.y,
                startCamX: state.camera.x,
                startCamY: state.camera.y,
                moved: false,
            };
            return;
        }

        if (!hitNode) {
            state.drag = {
                active: true,
                type: "pan",
                nodeId: null,
                startScreenX: sx,
                startScreenY: sy,
                startWorldX: world.x,
                startWorldY: world.y,
                startCamX: state.camera.x,
                startCamY: state.camera.y,
                moved: false,
            };
        }
    });

    window.addEventListener("mousemove", (evt) => {
        const rect = canvas.getBoundingClientRect();
        const sx = evt.clientX - rect.left;
        const sy = evt.clientY - rect.top;

        if (state.drag.active) {
            const dx = sx - state.drag.startScreenX;
            const dy = sy - state.drag.startScreenY;
            if (Math.hypot(dx, dy) > 4) {
                state.drag.moved = true;
            }

            if (state.drag.type === "node" && state.drag.nodeId && state.workspace === "sandbox") {
                const node = getNodeById(state.drag.nodeId, state.nodes);
                if (node) {
                    node.x = state.drag.startWorldX + dx / state.camera.zoom;
                    node.y = state.drag.startWorldY + dy / state.camera.zoom;
                    draw();
                }
            } else if (state.drag.type === "pan") {
                if (state.drag.moved) {
                    viewport.classList.add("panning");
                }
                state.camera.x = state.drag.startCamX - dx / state.camera.zoom;
                state.camera.y = state.drag.startCamY - dy / state.camera.zoom;
                draw();
            }
            return;
        }

        if (
            evt.clientX >= rect.left &&
            evt.clientX <= rect.right &&
            evt.clientY >= rect.top &&
            evt.clientY <= rect.bottom
        ) {
            const g = getActiveGraph();
            const world = screenToWorld(sx, sy);
            state.mouseWorld = world;
            const hitNode = findNodeAt(world.x, world.y, g.nodes);
            const hitEdge = hitNode ? null : findEdgeAt(world.x, world.y, g.nodes, g.edges);
            const nextNodeId = hitNode ? hitNode.id : null;
            const nextEdgeId = hitEdge ? hitEdge.id : null;

            const isPreviewing =
                (state.workspace === "sandbox" && state.mode === "edge" && state.selectedNodeId) ||
                (state.workspace === "practice" && state.practice.tool === "edge" && state.practice.selectedNodeId);
            if (nextNodeId !== state.hoveredNodeId || nextEdgeId !== state.hoveredEdgeId || isPreviewing) {
                state.hoveredNodeId = nextNodeId;
                state.hoveredEdgeId = nextEdgeId;
                draw();
            }
        }
    });

    window.addEventListener("mouseup", (evt) => {
        const rect = canvas.getBoundingClientRect();
        const sx = evt.clientX - rect.left;
        const sy = evt.clientY - rect.top;
        const world = screenToWorld(sx, sy);

        const wasDrag = state.drag.active;
        const dragMoved = state.drag.moved;
        const dragType = state.drag.type;

        state.drag.active = false;
        state.drag.type = null;
        state.drag.nodeId = null;
        viewport.classList.remove("panning");

        if (evt.button !== 0) return;
        if (wasDrag && dragMoved) {
            if (dragType === "node" && state.dragSnapshot) {
                pushSandboxUndo(state.dragSnapshot);
            }
            state.dragSnapshot = null;
            return;
        }
        state.dragSnapshot = null;
        if (presetsModal.classList.contains("open") || state.popover.open) return;

        if (
            evt.clientX < rect.left ||
            evt.clientX > rect.right ||
            evt.clientY < rect.top ||
            evt.clientY > rect.bottom
        ) {
            return;
        }

        if (state.workspace === "theory") return;

        if (state.workspace === "practice") {
            const task = LEARNING_DATA.PRACTICE_TASKS[state.practice.taskIndex];
            if (!task || (!task.allowEdge && !task.allowDelete)) return;

            const hitNode = findNodeAt(world.x, world.y, state.practice.nodes);
            const hitEdge = hitNode
                ? null
                : findEdgeAt(world.x, world.y, state.practice.nodes, state.practice.edges);

            if (state.practice.tool === "edge") {
                if (hitNode) {
                    if (!state.practice.selectedNodeId) {
                        state.practice.selectedNodeId = hitNode.id;
                        draw();
                    } else if (state.practice.selectedNodeId === hitNode.id) {
                        state.practice.selectedNodeId = null;
                        draw();
                    } else {
                        const srcId = state.practice.selectedNodeId;
                        state.practice.selectedNodeId = null;
                        addOrUpdatePracticeEdge(srcId, hitNode.id);
                    }
                } else {
                    state.practice.selectedNodeId = null;
                    draw();
                }
            } else if (state.practice.tool === "delete") {
                if (hitEdge) {
                    state.practice.edges = state.practice.edges.filter((e) => e.id !== hitEdge.id);
                    setPracticeFeedback("", "");
                    updatePracticeUI();
                    updateFooter();
                    draw();
                }
            }
            return;
        }

        // Песочница
        if (state.manual.active || state.manualPath.active) return;

        const hitNode = findNodeAt(world.x, world.y, state.nodes);
        const hitEdge = hitNode ? null : findEdgeAt(world.x, world.y, state.nodes, state.edges);

        if (state.mode === "node") {
            if (!hitNode && dragType === "pan") {
                pushSandboxUndo();
                const newNode = {
                    id: generateNextNodeId(),
                    x: Math.round(world.x),
                    y: Math.round(world.y),
                };
                state.nodes.push(newNode);
                onGraphMutated();
            }
        } else if (state.mode === "edge") {
            if (hitNode) {
                if (!state.selectedNodeId) {
                    state.selectedNodeId = hitNode.id;
                    draw();
                } else if (state.selectedNodeId === hitNode.id) {
                    state.selectedNodeId = null;
                    draw();
                } else {
                    const srcId = state.selectedNodeId;
                    state.selectedNodeId = null;
                    createOrUpdateEdge(srcId, hitNode.id);
                }
            } else {
                state.selectedNodeId = null;
                draw();
            }
        } else if (state.mode === "delete") {
            if (hitNode) {
                pushSandboxUndo();
                state.nodes = state.nodes.filter((n) => n.id !== hitNode.id);
                state.edges = state.edges.filter(
                    (e) => e.source !== hitNode.id && e.target !== hitNode.id
                );
                onGraphMutated();
            } else if (hitEdge) {
                pushSandboxUndo();
                state.edges = state.edges.filter((e) => e.id !== hitEdge.id);
                onGraphMutated();
            }
        }
    });

    canvas.addEventListener(
        "wheel",
        (evt) => {
            evt.preventDefault();
            const rect = canvas.getBoundingClientRect();
            const sx = evt.clientX - rect.left;
            const sy = evt.clientY - rect.top;
            const before = screenToWorld(sx, sy);

            const factor = evt.deltaY < 0 ? 1.1 : 0.9;
            const nextZoom = Math.max(0.4, Math.min(2.5, state.camera.zoom * factor));
            state.camera.zoom = nextZoom;

            const after = screenToWorld(sx, sy);
            state.camera.x += before.x - after.x;
            state.camera.y += before.y - after.y;
            draw();
        },
        { passive: false }
    );

    // =========================================================
    // ОБРАБОТЧИКИ UI-ЭЛЕМЕНТОВ
    // =========================================================
    wsTabs.forEach((btn) => {
        btn.addEventListener("click", () => {
            const ws = btn.getAttribute("data-workspace");
            if (ws) setWorkspace(ws);
        });
    });

    modeButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (state.manual.active) stopManualMode(true);
            if (state.manualPath.active) stopManualPathMode(true);
            setMode(btn.getAttribute("data-mode"));
        });
    });

    weightDecBtn.addEventListener("click", () => {
        const val = parseInt(weightInput.value, 10) || 1;
        weightInput.value = String(Math.max(1, val - 1));
    });

    weightIncBtn.addEventListener("click", () => {
        const val = parseInt(weightInput.value, 10) || 1;
        weightInput.value = String(Math.min(999, val + 1));
    });

    xrayToggle.addEventListener("change", () => {
        state.xray = xrayToggle.checked;
        updateFooter();
        draw();
    });

    function closePopover() {
        state.popover = { open: false, type: null, targetId: null, workspace: null };
        if (canvasPopover) canvasPopover.classList.add("hidden");
        if (popoverError) popoverError.classList.add("hidden");
    }

    function positionPopoverAtWorld(wx, wy) {
        const pos = worldToScreen(wx, wy);
        const vpRect = viewport.getBoundingClientRect();
        const popW = 224;
        const popH = 175;
        const left = Math.max(10, Math.min(vpRect.width - popW - 10, pos.x - popW / 2));
        const top = Math.max(10, Math.min(vpRect.height - popH - 10, pos.y + 16));
        canvasPopover.style.left = left + "px";
        canvasPopover.style.top = top + "px";
    }

    function openNodePopover(node) {
        state.popover = { open: true, type: "node", targetId: node.id, workspace: state.workspace };
        popoverKindTitle.textContent = `Вершина ${node.id}`;
        popoverEdgeFields.classList.add("hidden");
        popoverNodeFields.classList.remove("hidden");
        popoverError.classList.add("hidden");
        popoverNodeInput.value = node.id;
        popoverDeleteBtn.classList.remove("hidden");
        canvasPopover.classList.remove("hidden");
        positionPopoverAtWorld(node.x, node.y);
        popoverNodeInput.focus();
        popoverNodeInput.select();
    }

    function openEdgePopover(edge, nodesList, edgesList) {
        const geom = getEdgeGeometry(edge, nodesList, edgesList);
        const task = state.workspace === "practice" ? LEARNING_DATA.PRACTICE_TASKS[state.practice.taskIndex] : null;
        state.popover = { open: true, type: "edge", targetId: edge.id, workspace: state.workspace };
        popoverKindTitle.textContent = `Ребро ${edge.source}–${edge.target}`;
        popoverNodeFields.classList.add("hidden");
        popoverEdgeFields.classList.remove("hidden");
        popoverError.classList.add("hidden");
        popoverWeightInput.value = String(edge.weight);

        if (state.workspace === "practice") {
            popoverDirectedRow.classList.add("hidden");
            popoverDeleteBtn.classList.toggle("hidden", !(task && task.allowDelete));
        } else {
            popoverDirectedRow.classList.remove("hidden");
            popoverDirectedInput.checked = Boolean(edge.directed);
            popoverDeleteBtn.classList.remove("hidden");
        }

        canvasPopover.classList.remove("hidden");
        if (geom) {
            positionPopoverAtWorld(geom.labelX, geom.labelY);
        }
        popoverWeightInput.focus();
        popoverWeightInput.select();
    }

    function savePopover() {
        if (!state.popover.open) return;
        const { type, targetId, workspace } = state.popover;

        if (type === "node" && workspace === "sandbox") {
            const newId = popoverNodeInput.value.trim();
            if (!newId) {
                popoverError.textContent = "Введите имя вершины.";
                popoverError.classList.remove("hidden");
                return;
            }
            if (newId !== targetId && state.nodes.some((n) => n.id === newId)) {
                popoverError.textContent = `Вершина «${newId}» уже есть.`;
                popoverError.classList.remove("hidden");
                return;
            }
            if (newId !== targetId) {
                pushSandboxUndo();
                const node = state.nodes.find((n) => n.id === targetId);
                if (node) node.id = newId;
                state.edges.forEach((e) => {
                    if (e.source === targetId) e.source = newId;
                    if (e.target === targetId) e.target = newId;
                });
                const nextStart = startSelect.value === targetId ? newId : startSelect.value;
                const nextEnd = endSelect.value === targetId ? newId : endSelect.value;
                closePopover();
                onGraphMutated(nextStart, nextEnd);
                return;
            }
            closePopover();
            return;
        }

        if (type === "edge") {
            const w = parseFloat(popoverWeightInput.value);
            if (!Number.isFinite(w) || w <= 0 || w > 999) {
                popoverError.textContent = "Вес должен быть от 1 до 999.";
                popoverError.classList.remove("hidden");
                return;
            }
            if (workspace === "sandbox") {
                const edge = state.edges.find((e) => e.id === targetId);
                if (edge) {
                    pushSandboxUndo();
                    edge.weight = Math.round(w * 100) / 100;
                    edge.directed = Boolean(popoverDirectedInput.checked);
                    onGraphMutated();
                }
            } else if (workspace === "practice") {
                const edge = state.practice.edges.find((e) => e.id === targetId);
                if (edge) {
                    edge.weight = Math.round(w * 100) / 100;
                    setPracticeFeedback("", "");
                    updatePracticeUI();
                    updateFooter();
                    draw();
                }
            }
            closePopover();
        }
    }

    function deleteFromPopover() {
        if (!state.popover.open) return;
        const { type, targetId, workspace } = state.popover;
        if (workspace === "sandbox") {
            pushSandboxUndo();
            if (type === "node") {
                state.nodes = state.nodes.filter((n) => n.id !== targetId);
                state.edges = state.edges.filter((e) => e.source !== targetId && e.target !== targetId);
            } else if (type === "edge") {
                state.edges = state.edges.filter((e) => e.id !== targetId);
            }
            closePopover();
            onGraphMutated();
        } else if (workspace === "practice" && type === "edge") {
            state.practice.edges = state.practice.edges.filter((e) => e.id !== targetId);
            closePopover();
            setPracticeFeedback("", "");
            updatePracticeUI();
            updateFooter();
            draw();
        }
    }

    canvas.addEventListener("dblclick", (evt) => {
        if (state.workspace === "theory") return;
        if (state.workspace === "sandbox" && (state.manual.active || state.manualPath.active)) return;

        const rect = canvas.getBoundingClientRect();
        const world = screenToWorld(evt.clientX - rect.left, evt.clientY - rect.top);
        const g = getActiveGraph();
        const hitNode = findNodeAt(world.x, world.y, g.nodes);

        if (state.workspace === "sandbox") {
            if (hitNode) {
                openNodePopover(hitNode);
                return;
            }
            const hitEdge = findEdgeAt(world.x, world.y, g.nodes, g.edges);
            if (hitEdge) {
                openEdgePopover(hitEdge, g.nodes, g.edges);
            }
            return;
        }

        if (state.workspace === "practice") {
            const task = LEARNING_DATA.PRACTICE_TASKS[state.practice.taskIndex];
            if (!task || !task.allowWeight || hitNode) return;
            const hitEdge = findEdgeAt(world.x, world.y, g.nodes, g.edges);
            if (hitEdge) {
                openEdgePopover(hitEdge, g.nodes, g.edges);
            }
        }
    });

    popoverCloseBtn.addEventListener("click", closePopover);
    popoverSaveBtn.addEventListener("click", savePopover);
    popoverDeleteBtn.addEventListener("click", deleteFromPopover);
    [popoverWeightInput, popoverNodeInput].forEach((inp) => {
        inp.addEventListener("keydown", (evt) => {
            if (evt.key === "Enter") {
                evt.preventDefault();
                savePopover();
            } else if (evt.key === "Escape") {
                evt.preventDefault();
                closePopover();
            }
        });
    });

    openPresetsBtn.addEventListener("click", openPresetsModal);
    undoBtn.addEventListener("click", undoSandbox);
    presetsCloseBtn.addEventListener("click", closePresetsModal);
    presetsModal.addEventListener("click", (evt) => {
        if (evt.target === presetsModal) closePresetsModal();
    });

    resetViewBtn.addEventListener("click", () => centerCameraOnNodes(getActiveGraph().nodes));

    function applyZoomStep(factor) {
        state.camera.zoom = Math.max(0.4, Math.min(2.5, state.camera.zoom * factor));
        draw();
    }

    zoomInBtn.addEventListener("click", () => applyZoomStep(1.18));
    zoomOutBtn.addEventListener("click", () => applyZoomStep(0.85));
    zoomCenterBtn.addEventListener("click", () => centerCameraOnNodes(getActiveGraph().nodes));

    copyMatrixBtn.addEventListener("click", () => {
        if (state.nodes.length === 0) return;
        const sorted = [...state.nodes].sort((a, b) => a.id.localeCompare(b.id, "ru"));
        const cellMap = {};
        state.edges.forEach((e) => {
            const k1 = `${e.source}->${e.target}`;
            if (!cellMap[k1] || e.weight < cellMap[k1].weight) cellMap[k1] = e;
            if (!e.directed) {
                const k2 = `${e.target}->${e.source}`;
                if (!cellMap[k2] || e.weight < cellMap[k2].weight) cellMap[k2] = e;
            }
        });
        const lines = ["	" + sorted.map((n) => n.id).join("	")];
        sorted.forEach((r) => {
            const cells = sorted.map((c) => {
                if (r.id === c.id) return "—";
                const edge = cellMap[`${r.id}->${c.id}`];
                return edge ? formatDist(edge.weight) : "·";
            });
            lines.push(r.id + "	" + cells.join("	"));
        });
        const text = lines.join("\n");
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).catch(() => {});
        }
        const orig = copyMatrixBtn.textContent;
        copyMatrixBtn.textContent = "Скопировано ✓";
        setTimeout(() => {
            copyMatrixBtn.textContent = orig;
        }, 1400);
    });

    clearGraphBtn.addEventListener("click", () => {
        if (state.nodes.length > 0 || state.edges.length > 0) {
            pushSandboxUndo();
        }
        closePopover();
        state.nodes = [];
        state.edges = [];
        state.selectedNodeId = null;
        state.hoveredNodeId = null;
        state.hoveredEdgeId = null;
        state.matrixHoveredEdgeId = null;
        state.camera = { x: 0, y: 0, zoom: 1 };
        onGraphMutated();
    });

    window.addEventListener("keydown", (evt) => {
        const tag = document.activeElement ? document.activeElement.tagName : "";
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

        if (evt.key === "Escape") {
            if (state.popover.open) closePopover();
            if (presetsModal.classList.contains("open")) closePresetsModal();
            if (state.selectedNodeId) {
                state.selectedNodeId = null;
                draw();
            }
            if (state.practice.selectedNodeId) {
                state.practice.selectedNodeId = null;
                draw();
            }
            return;
        }

        if ((evt.ctrlKey || evt.metaKey) && evt.key.toLowerCase() === "z") {
            if (state.workspace === "sandbox" && !state.manual.active && !state.manualPath.active) {
                evt.preventDefault();
                undoSandbox();
            }
            return;
        }

        if (state.workspace === "sandbox" && !state.manual.active && !state.manualPath.active) {
            if (evt.key === "1") setMode("node");
            else if (evt.key === "2") setMode("edge");
            else if (evt.key === "3") setMode("delete");
        }
    });

    rightTabButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            switchRightTab(btn.getAttribute("data-tab"));
        });
    });

    function onEndpointChange() {
        if (state.manual.active) stopManualMode(true);
        if (state.manualPath.active) stopManualPathMode(true);
        resetDijkstraResults(false);
        draw();
    }

    startSelect.addEventListener("change", onEndpointChange);
    endSelect.addEventListener("change", onEndpointChange);

    runDijkstraBtn.addEventListener("click", () => runDijkstraAuto(false));

    manualPathBtn.addEventListener("click", () => {
        if (state.manualPath.active) {
            stopManualPathMode(false);
        } else {
            startManualPathMode();
        }
    });

    manualDijkstraBtn.addEventListener("click", () => {
        if (state.manual.active) {
            stopManualMode(false);
        } else {
            startManualMode();
        }
    });

    manualShowBestBtn.addEventListener("click", () => {
        runDijkstraAuto(true);
    });

    prevBtn.addEventListener("click", () => {
        if (state.manualPath.active) {
            stepBackManualPath();
            return;
        }
        if (state.manual.active) {
            undoManualDijkstra();
            return;
        }
        stopAutoPlayback();
        applyDijkstraStep(state.dijkstra.currentIndex - 1);
    });

    nextBtn.addEventListener("click", () => {
        if (state.manual.active) {
            const { minDist, candidates } = getManualNextCandidates(state.manual);
            if (candidates.length > 0) {
                state.manual.hintNodeId = candidates[0];
                state.manual.message = `Подсказка: сейчас самая маленькая метка среди непосещённых у вершины ${candidates[0]} (d = ${formatDist(minDist)}). Кликните по ней!`;
                updateManualDijkstraUI();
                draw();
            }
            return;
        }
        stopAutoPlayback();
        applyDijkstraStep(state.dijkstra.currentIndex + 1);
    });

    resetBtn.addEventListener("click", () => {
        if (state.manualPath.active) {
            startManualPathMode();
            return;
        }
        if (state.manual.active) {
            startManualMode();
            return;
        }
        stopAutoPlayback();
        applyDijkstraStep(0);
    });

    playBtn.addEventListener("click", () => {
        if (state.dijkstra.steps.length === 0) return;
        if (state.dijkstra.playing) {
            stopAutoPlayback();
            return;
        }
        if (state.dijkstra.currentIndex >= state.dijkstra.steps.length - 1) {
            applyDijkstraStep(0);
        }
        state.dijkstra.playing = true;
        playBtn.textContent = "⏸";
        state.dijkstra.timerId = setInterval(() => {
            if (state.dijkstra.currentIndex >= state.dijkstra.steps.length - 1) {
                stopAutoPlayback();
                return;
            }
            applyDijkstraStep(state.dijkstra.currentIndex + 1);
        }, 900);
    });

    // Обработчики Теории
    theoryPrevBtn.addEventListener("click", () => {
        if (state.theory.stepIndex > 0) {
            state.theory.stepIndex--;
            applyTheoryStep();
        }
    });

    theoryNextBtn.addEventListener("click", () => {
        const lesson = LEARNING_DATA.THEORY_LESSONS[state.theory.lessonIndex];
        if (lesson && state.theory.stepIndex < lesson.steps.length - 1) {
            state.theory.stepIndex++;
            applyTheoryStep();
        }
    });

    theoryPracticeBtn.addEventListener("click", () => {
        const lesson = LEARNING_DATA.THEORY_LESSONS[state.theory.lessonIndex];
        const tIdx = LEARNING_DATA.PRACTICE_TASKS.findIndex((t) => t.lessonId === lesson?.id);
        state.practice.taskIndex = tIdx >= 0 ? tIdx : 0;
        setWorkspace("practice");
    });

    // Обработчики Практики
    practiceToolButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            setPracticeTool(btn.getAttribute("data-ptool"));
        });
    });

    pWeightDec.addEventListener("click", () => {
        const val = parseInt(practiceWeightInput.value, 10) || 1;
        practiceWeightInput.value = String(Math.max(1, val - 1));
    });

    pWeightInc.addEventListener("click", () => {
        const val = parseInt(practiceWeightInput.value, 10) || 1;
        practiceWeightInput.value = String(Math.min(999, val + 1));
    });

    practiceCheckBtn.addEventListener("click", checkPracticeSolution);

    practiceHintBtn.addEventListener("click", () => {
        const task = LEARNING_DATA.PRACTICE_TASKS[state.practice.taskIndex];
        if (task) setPracticeFeedback("hint", "Подсказка: " + task.hint);
    });

    practiceResetBtn.addEventListener("click", () => {
        loadPracticeTask(state.practice.taskIndex);
    });

    practiceGotoTheoryBtn.addEventListener("click", () => {
        const task = LEARNING_DATA.PRACTICE_TASKS[state.practice.taskIndex];
        const lIdx = LEARNING_DATA.THEORY_LESSONS.findIndex((l) => l.id === task?.lessonId);
        if (lIdx >= 0) {
            state.theory.lessonIndex = lIdx;
            state.theory.stepIndex = 0;
            setWorkspace("theory");
        }
    });

    if (practiceNextTheoryBtn) {
        practiceNextTheoryBtn.addEventListener("click", () => {
            const nextIdx = state.practice.taskIndex + 1;
            if (nextIdx < LEARNING_DATA.THEORY_LESSONS.length) {
                state.theory.lessonIndex = nextIdx;
                state.theory.stepIndex = 0;
                setWorkspace("theory");
            }
        });
    }

    practiceNextTaskBtn.addEventListener("click", () => {
        if (state.practice.taskIndex < LEARNING_DATA.PRACTICE_TASKS.length - 1) {
            loadPracticeTask(state.practice.taskIndex + 1);
        }
    });

    if (typeof ResizeObserver !== "undefined") {
        const ro = new ResizeObserver(resizeCanvas);
        ro.observe(viewport);
    } else {
        window.addEventListener("resize", resizeCanvas);
    }

    // =========================================================
    // ИНИЦИАЛИЗАЦИЯ
    // =========================================================
    renderPresetsModal();
    updateUndoButton();
    updateProgressUI();
    updateNodeSelects();
    renderAdjacencyMatrix();
    updateFooter();

    const initialWs =
        (sandboxFrame && sandboxFrame.getAttribute("data-initial-workspace")) || "sandbox";
    setWorkspace(initialWs, false);
    resizeCanvas();
})();
