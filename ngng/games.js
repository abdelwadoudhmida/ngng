/* NGNG★67 - games.js : tabs + Tic-Tac-Toe, Memory, Snake, Rock-Paper-Scissors */
document.addEventListener('DOMContentLoaded', function () {
    'use strict';
    if (!window.NGNG || !document.getElementById('gametabs')) { return; }
    var t = window.NGNG.t;
    var $ = function (s) { return document.querySelector(s); };
    var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
    var fmt = function (key, o) {
        var s = t(key);
        Object.keys(o).forEach(function (k) { s = s.replace('{' + k + '}', o[k]); });
        return s;
    };
    var refreshers = [];

    /* ================= tabs ================= */
    var tabs = document.querySelectorAll('[data-tab]');
    var panels = document.querySelectorAll('[data-game]');
    var stopSnake;
    function showGame(name) {
        panels.forEach(function (p) { p.hidden = p.getAttribute('data-game') !== name; });
        tabs.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-tab') === name ? 'true' : 'false'); });
        if (name !== 'snake' && stopSnake) { stopSnake(); }
    }
    tabs.forEach(function (b) { b.addEventListener('click', function () { showGame(b.getAttribute('data-tab')); }); });

    /* ================= Tic-Tac-Toe ================= */
    (function () {
        var LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
        var boardEl = $('#tttBoard'), statusEl = $('#tttStatus'), scoreEl = $('#tttScore');
        var b, over, busy, resultKey, winLine, score = { w: 0, l: 0, d: 0 };

        function result(bd) {
            for (var i = 0; i < LINES.length; i++) {
                var l = LINES[i];
                if (bd[l[0]] && bd[l[0]] === bd[l[1]] && bd[l[0]] === bd[l[2]]) { return { w: bd[l[0]], line: l }; }
            }
            return bd.every(Boolean) ? { w: 'D' } : null;
        }
        function mm(bd, turn) {
            var r = result(bd);
            if (r) { return r.w === 'O' ? 1 : r.w === 'X' ? -1 : 0; }
            var best = turn === 'O' ? -2 : 2, i, v;
            for (i = 0; i < 9; i++) {
                if (bd[i]) { continue; }
                bd[i] = turn; v = mm(bd, turn === 'O' ? 'X' : 'O'); bd[i] = '';
                best = turn === 'O' ? Math.max(best, v) : Math.min(best, v);
            }
            return best;
        }
        function cpuMove() {
            var empt = [], i;
            for (i = 0; i < 9; i++) { if (!b[i]) { empt.push(i); } }
            if (Math.random() < 0.25) { return pick(empt); }   /* sometimes it blunders, so you can win */
            var best = -2, mv = [], v;
            empt.forEach(function (e) {
                b[e] = 'O'; v = mm(b, 'X'); b[e] = '';
                if (v > best) { best = v; mv = [e]; } else if (v === best) { mv.push(e); }
            });
            return pick(mv);
        }
        function render() {
            boardEl.innerHTML = '';
            b.forEach(function (v, i) {
                var el = document.createElement('button');
                el.type = 'button';
                el.className = (v === 'X' ? 'x' : v === 'O' ? 'o' : '') + (winLine && winLine.indexOf(i) >= 0 ? ' win' : '');
                el.textContent = v === 'X' ? '✕' : v === 'O' ? '○' : '';
                el.addEventListener('click', function () { play(i); });
                boardEl.appendChild(el);
            });
            refresh();
        }
        function refresh() {
            statusEl.textContent = t(over ? resultKey : busy ? 'ttt_cpu' : 'ttt_you');
            scoreEl.textContent = fmt('ttt_score', score);
        }
        function finish() {
            var r = result(b);
            if (!r) { return false; }
            over = true; winLine = r.line || null;
            if (r.w === 'X') { resultKey = 'ttt_win'; score.w++; }
            else if (r.w === 'O') { resultKey = 'ttt_lose'; score.l++; }
            else { resultKey = 'ttt_draw'; score.d++; }
            return true;
        }
        function play(i) {
            if (over || busy || b[i]) { return; }
            b[i] = 'X';
            if (finish()) { render(); return; }
            busy = true; render();
            setTimeout(function () {
                b[cpuMove()] = 'O';
                busy = false;
                finish();
                render();
            }, 350);
        }
        function newGame() { b = ['', '', '', '', '', '', '', '', '']; over = false; busy = false; winLine = null; render(); }
        $('#tttNew').addEventListener('click', newGame);
        refreshers.push(refresh);
        newGame();
    })();

    /* ================= Memory ================= */
    (function () {
        var ICONS = ['🍓', '🎀', '💖', '⭐', '🐰', '🍭', '💎', '🦋'];
        var boardEl = $('#memBoard'), statusEl = $('#memStatus');
        var cards, open, moves, lock;

        function shuffle(a) {
            for (var i = a.length - 1; i > 0; i--) {
                var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x;
            }
            return a;
        }
        function refresh() {
            var all = cards.every(function (c) { return c.done; });
            statusEl.textContent = all ? fmt('mem_win', { n: moves }) : fmt('mem_moves', { n: moves });
        }
        function render() {
            boardEl.innerHTML = '';
            cards.forEach(function (c, i) {
                var el = document.createElement('button');
                el.type = 'button';
                var shown = c.up || c.done;
                el.className = c.done ? 'done' : shown ? '' : 'back';
                el.textContent = shown ? c.v : '★';
                el.addEventListener('click', function () { flip(i); });
                boardEl.appendChild(el);
            });
            refresh();
        }
        function flip(i) {
            var c = cards[i];
            if (lock || c.up || c.done) { return; }
            c.up = true; open.push(i);
            if (open.length === 2) {
                moves++;
                var a = cards[open[0]], d = cards[open[1]];
                if (a.v === d.v) { a.done = d.done = true; a.up = d.up = false; open = []; }
                else {
                    lock = true;
                    setTimeout(function () { a.up = d.up = false; open = []; lock = false; render(); }, 750);
                }
            }
            render();
        }
        function newGame() {
            cards = shuffle(ICONS.concat(ICONS)).map(function (v) { return { v: v, up: false, done: false }; });
            open = []; moves = 0; lock = false; render();
        }
        $('#memNew').addEventListener('click', newGame);
        refreshers.push(refresh);
        newGame();
    })();

    /* ================= Snake ================= */
    (function () {
        var N = 20, CELL = 15;
        var cv = $('#snakeCv'), ctx = cv.getContext('2d'), statusEl = $('#snakeStatus'), startBtn = $('#snakeStart');
        var panel = $('[data-game="snake"]');
        var snake, dir, nd, food, score, state = 'idle', timer = null, best = 0;
        try { best = parseInt(localStorage.getItem('ngng67-snake-best'), 10) || 0; } catch (e) { best = 0; }

        function placeFood() {
            do { food = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) }; }
            while (snake.some(function (s) { return s.x === food.x && s.y === food.y; }));
        }
        function reset() {
            snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
            dir = { x: 1, y: 0 }; nd = dir; score = 0; placeFood();
        }
        function draw() {
            ctx.fillStyle = '#effcff'; ctx.fillRect(0, 0, 300, 300);
            ctx.fillStyle = 'rgba(66,201,237,0.18)';
            for (var x = 0; x < N; x++) { for (var y = 0; y < N; y++) { if ((x + y) % 2) { ctx.fillRect(x * CELL, y * CELL, CELL, CELL); } } }
            ctx.font = '14px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillStyle = '#ff9a2e'; ctx.fillText('★', food.x * CELL + CELL / 2, food.y * CELL + CELL / 2 + 1);
            snake.forEach(function (s, i) {
                ctx.fillStyle = i === 0 ? '#d9167f' : (i % 2 ? '#ff3fa4' : '#ff7cc4');
                ctx.fillRect(s.x * CELL + 1, s.y * CELL + 1, CELL - 2, CELL - 2);
            });
        }
        function refresh() {
            statusEl.textContent = state === 'idle' ? t('snake_ready') : fmt(state === 'over' ? 'snake_over' : 'snake_score', { s: score, b: best });
        }
        function stopTimer() { if (timer) { clearTimeout(timer); timer = null; } }
        function over() {
            state = 'over'; stopTimer();
            if (score > best) { best = score; try { localStorage.setItem('ngng67-snake-best', best); } catch (e) { /* ignore */ } }
            refresh();
        }
        function step() {
            dir = nd;
            var h = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
            if (h.x < 0 || h.y < 0 || h.x >= N || h.y >= N || snake.some(function (s) { return s.x === h.x && s.y === h.y; })) { over(); return; }
            snake.unshift(h);
            if (h.x === food.x && h.y === food.y) { score++; placeFood(); } else { snake.pop(); }
            draw(); refresh();
            timer = setTimeout(step, Math.max(60, 130 - score * 3));
        }
        function start() {
            stopTimer(); reset(); state = 'run'; draw(); refresh();
            timer = setTimeout(step, 130);
        }
        function setDir(x, y) {
            if (state !== 'run') { return; }
            if (x === -dir.x && y === -dir.y) { return; }
            nd = { x: x, y: y };
        }
        stopSnake = function () { if (state === 'run') { stopTimer(); state = 'idle'; reset(); draw(); refresh(); } };

        document.addEventListener('keydown', function (ev) {
            if (panel.hidden) { return; }
            var map = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0], W: [0, -1], S: [0, 1], A: [-1, 0], D: [1, 0] };
            var m = map[ev.key];
            if (!m) { return; }
            if (state === 'run') { ev.preventDefault(); }
            setDir(m[0], m[1]);
        });
        $('#sUp').addEventListener('click', function () { setDir(0, -1); });
        $('#sDown').addEventListener('click', function () { setDir(0, 1); });
        $('#sLeft').addEventListener('click', function () { setDir(-1, 0); });
        $('#sRight').addEventListener('click', function () { setDir(1, 0); });

        var sx = 0, sy = 0;
        cv.addEventListener('touchstart', function (ev) { sx = ev.touches[0].clientX; sy = ev.touches[0].clientY; }, { passive: true });
        cv.addEventListener('touchend', function (ev) {
            var dx = ev.changedTouches[0].clientX - sx, dy = ev.changedTouches[0].clientY - sy;
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) { return; }
            if (Math.abs(dx) > Math.abs(dy)) { setDir(dx > 0 ? 1 : -1, 0); } else { setDir(0, dy > 0 ? 1 : -1); }
        }, { passive: true });

        startBtn.addEventListener('click', start);
        refreshers.push(refresh);
        reset(); draw(); refresh();
    })();

    /* ================= Rock-Paper-Scissors ================= */
    (function () {
        var ICON = { rock: '✊', paper: '✋', scissors: '✌️' };
        var BEATS = { rock: 'scissors', paper: 'rock', scissors: 'paper' };
        var statusEl = $('#rpsStatus'), vsEl = $('#rpsVs'), scoreEl = $('#rpsScore');
        var a = 0, b = 0, last = null;

        function refresh() {
            statusEl.textContent = last ? t(last.res) : t('rps_pick');
            vsEl.textContent = last ? fmt('rps_vs', { y: ICON[last.y], c: ICON[last.c] }) : '';
            scoreEl.textContent = fmt('rps_score', { a: a, b: b });
        }
        document.querySelectorAll('[data-rps]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var y = btn.getAttribute('data-rps'), c = pick(['rock', 'paper', 'scissors']), res;
                if (y === c) { res = 'rps_tie'; }
                else if (BEATS[y] === c) { res = 'rps_win'; a++; }
                else { res = 'rps_lose'; b++; }
                last = { y: y, c: c, res: res };
                refresh();
            });
        });
        refreshers.push(refresh);
        refresh();
    })();

    window.NGNG.listeners.push(function () { refreshers.forEach(function (f) { f(); }); });
    showGame('chess');
});