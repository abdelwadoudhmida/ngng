/* NGNG★67 - chess.js
   Full chess rules (castling, en passant, promotion, check/mate/stalemate, 50-move,
   basic insufficient material) + a small alpha-beta computer opponent. */
document.addEventListener('DOMContentLoaded', function () {
    'use strict';

    var boardEl = document.getElementById('board');
    if (!boardEl || !window.NGNG) { return; }
    var t = window.NGNG.t;

    var statusEl = document.getElementById('status');
    var promoEl = document.getElementById('promo');
    var modeSel = document.getElementById('mode');
    var levelSel = document.getElementById('level');
    var sideSel = document.getElementById('side');

    /* Pieces are drawn as inline SVG so they look the same on every device/font. */
    var SHAPES = {
        P: '<circle cx="22.5" cy="13" r="5.5"/><path d="M15 35c0-7 3-10 7.5-10s7.500 3 7.500 10z"/><rect x="12" y="35" width="21" height="4" rx="1.5"/>',
        R: '<rect x="11" y="35" width="23" height="4" rx="1.5"/><path d="M14 35V21h17v14z"/><path d="M12 21V11h4.5v3.5h3.500V11h5v3.500h3.500V11H33v10z"/>',
        N: '<path d="M13 39c0-9 1-15 7-21-2-1-3-3-5-1l-4 4c-2 1-3-1-1-3 3-4 6-7 7-11 5 1 8 3 11 7 5 5 6 16 5 25z"/><circle cx="20" cy="13" r="1.300" fill="DET" stroke="none"/>',
        B: '<rect x="12" y="35.500" width="21" height="3.500" rx="1.500"/><path d="M15 35.500c0-6 3-9 7.500-12 4.500 3 7.500 6 7.500 12z"/><ellipse cx="22.500" cy="16" rx="5" ry="7"/><circle cx="22.500" cy="7.500" r="2.300"/><path d="M19.500 16h6M22.500 13v6" stroke="DET" fill="none"/>',
        Q: '<rect x="12" y="35.500" width="21" height="3.500" rx="1.500"/><path d="M13 35.500L10 14l5 10 1.500-14 3.500 12.500 2.500-14.500 2.500 14.500 3.500-12.500L30 24l5-10-3 21.500z"/><circle cx="10" cy="13.500" r="2"/><circle cx="16.500" cy="9.500" r="2"/><circle cx="22.500" cy="7.500" r="2"/><circle cx="28.500" cy="9.500" r="2"/><circle cx="35" cy="13.500" r="2"/>',
        K: '<rect x="12" y="35.500" width="21" height="3.500" rx="1.500"/><path d="M13 35.500C12 28 16 24 22.500 22c6.500 2 10.500 6 9.500 13.500z"/><ellipse cx="22.500" cy="19.500" rx="7.500" ry="4.500"/><path d="M22.500 4v11M18 8.500h9" stroke-width="2.600" fill="none"/>'
    };
    function pieceSvg(color, type) {
        var w = color === 'w';
        return '<svg class="pcs" viewBox="0 0 45 45" aria-hidden="true" fill="' + (w ? '#ffffff' : '#4a2263') +
            '" stroke="' + (w ? '#2b1238' : '#14061c') + '" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">' +
            SHAPES[type].replace(/DET/g, w ? '#2b1238' : '#ffffff') + '</svg>';
    }
    var VAL = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 0 };
    var N_OFF = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    var K_OFF = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
    var DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
    var ORTH = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    /* ---------- state ---------- */
    function startState() {
        var b = [], back = 'RNBQKBNR', i;
        for (i = 0; i < 64; i++) { b[i] = ''; }
        for (i = 0; i < 8; i++) {
            b[i] = 'b' + back[i];
            b[8 + i] = 'bP';
            b[48 + i] = 'wP';
            b[56 + i] = 'w' + back[i];
        }
        return { b: b, turn: 'w', cast: { wK: true, wQ: true, bK: true, bQ: true }, ep: -1, half: 0 };
    }

    function opp(c) { return c === 'w' ? 'b' : 'w'; }
    function inb(r, c) { return r >= 0 && r < 8 && c >= 0 && c < 8; }

    function attacked(b, sq, by) {
        var r = sq >> 3, c = sq & 7, i, k, rr, cc, p, d;
        var pr = by === 'w' ? r + 1 : r - 1;
        if (pr >= 0 && pr < 8) {
            if (c > 0 && b[pr * 8 + c - 1] === by + 'P') { return true; }
            if (c < 7 && b[pr * 8 + c + 1] === by + 'P') { return true; }
        }
        for (i = 0; i < 8; i++) {
            rr = r + N_OFF[i][0]; cc = c + N_OFF[i][1];
            if (inb(rr, cc) && b[rr * 8 + cc] === by + 'N') { return true; }
            rr = r + K_OFF[i][0]; cc = c + K_OFF[i][1];
            if (inb(rr, cc) && b[rr * 8 + cc] === by + 'K') { return true; }
        }
        for (k = 0; k < 2; k++) {
            var dirs = k === 0 ? DIAG : ORTH, slider = k === 0 ? 'B' : 'R';
            for (d = 0; d < 4; d++) {
                rr = r + dirs[d][0]; cc = c + dirs[d][1];
                while (inb(rr, cc)) {
                    p = b[rr * 8 + cc];
                    if (p) {
                        if (p[0] === by && (p[1] === 'Q' || p[1] === slider)) { return true; }
                        break;
                    }
                    rr += dirs[d][0]; cc += dirs[d][1];
                }
            }
        }
        return false;
    }

    function pseudo(s, color) {
        var b = s.b, out = [], i, j, p, type, r, c, rr, cc, to, d, dirs;

        function addPawn(from, toSq, promoRow) {
            if ((toSq >> 3) === promoRow) {
                ['Q', 'R', 'B', 'N'].forEach(function (pt) { out.push({ from: from, to: toSq, promo: pt }); });
            } else {
                out.push({ from: from, to: toSq });
            }
        }

        for (i = 0; i < 64; i++) {
            p = b[i];
            if (!p || p[0] !== color) { continue; }
            type = p[1]; r = i >> 3; c = i & 7;

            if (type === 'P') {
                d = color === 'w' ? -1 : 1;
                var startRow = color === 'w' ? 6 : 1, promoRow = color === 'w' ? 0 : 7;
                rr = r + d;
                if (rr < 0 || rr > 7) { continue; }
                if (!b[rr * 8 + c]) {
                    addPawn(i, rr * 8 + c, promoRow);
                    if (r === startRow && !b[(r + 2 * d) * 8 + c]) { out.push({ from: i, to: (r + 2 * d) * 8 + c }); }
                }
                for (j = -1; j <= 1; j += 2) {
                    cc = c + j;
                    if (cc < 0 || cc > 7) { continue; }
                    to = rr * 8 + cc;
                    if (b[to] && b[to][0] !== color) { addPawn(i, to, promoRow); }
                    else if (!b[to] && to === s.ep) { out.push({ from: i, to: to, ep: true }); }
                }
            } else if (type === 'N' || type === 'K') {
                var offs = type === 'N' ? N_OFF : K_OFF;
                for (j = 0; j < 8; j++) {
                    rr = r + offs[j][0]; cc = c + offs[j][1];
                    if (!inb(rr, cc)) { continue; }
                    to = rr * 8 + cc;
                    if (!b[to] || b[to][0] !== color) { out.push({ from: i, to: to }); }
                }
            } else {
                dirs = type === 'B' ? DIAG : type === 'R' ? ORTH : DIAG.concat(ORTH);
                for (j = 0; j < dirs.length; j++) {
                    rr = r + dirs[j][0]; cc = c + dirs[j][1];
                    while (inb(rr, cc)) {
                        to = rr * 8 + cc;
                        if (!b[to]) { out.push({ from: i, to: to }); }
                        else { if (b[to][0] !== color) { out.push({ from: i, to: to }); } break; }
                        rr += dirs[j][0]; cc += dirs[j][1];
                    }
                }
            }
        }
        return out;
    }

    function apply(s, m) {
        var b = s.b.slice(), p = b[m.from], color = p[0], type = p[1], cap = b[m.to];
        var cast = { wK: s.cast.wK, wQ: s.cast.wQ, bK: s.cast.bK, bQ: s.cast.bQ };
        b[m.to] = p; b[m.from] = '';
        if (m.ep) { b[m.to + (color === 'w' ? 8 : -8)] = ''; }
        if (m.promo) { b[m.to] = color + m.promo; }
        if (m.castle === 'K') { b[m.to - 1] = b[m.to + 1]; b[m.to + 1] = ''; }
        if (m.castle === 'Q') { b[m.to + 1] = b[m.to - 2]; b[m.to - 2] = ''; }
        if (type === 'K') { cast[color + 'K'] = false; cast[color + 'Q'] = false; }
        [m.from, m.to].forEach(function (sq) {
            if (sq === 63) { cast.wK = false; }
            if (sq === 56) { cast.wQ = false; }
            if (sq === 7) { cast.bK = false; }
            if (sq === 0) { cast.bQ = false; }
        });
        return {
            b: b, turn: opp(color), cast: cast,
            ep: (type === 'P' && Math.abs(m.to - m.from) === 16) ? (m.from + m.to) / 2 : -1,
            half: (type === 'P' || cap || m.ep) ? 0 : s.half + 1
        };
    }

    function legal(s) {
        var color = s.turn, o = opp(color), ps = pseudo(s, color), home = color === 'w' ? 60 : 4, b = s.b, res = [], i;
        if (b[home] === color + 'K' && !attacked(b, home, o)) {
            if (s.cast[color + 'K'] && !b[home + 1] && !b[home + 2] && b[home + 3] === color + 'R' && !attacked(b, home + 1, o)) {
                ps.push({ from: home, to: home + 2, castle: 'K' });
            }
            if (s.cast[color + 'Q'] && !b[home - 1] && !b[home - 2] && !b[home - 3] && b[home - 4] === color + 'R' && !attacked(b, home - 1, o)) {
                ps.push({ from: home, to: home - 2, castle: 'Q' });
            }
        }
        for (i = 0; i < ps.length; i++) {
            var ns = apply(s, ps[i]);
            if (!attacked(ns.b, ns.b.indexOf(color + 'K'), o)) { res.push(ps[i]); }
        }
        return res;
    }

    function inCheck(s) { return attacked(s.b, s.b.indexOf(s.turn + 'K'), opp(s.turn)); }

    /* ---------- computer ---------- */
    function evaluate(s) {
        var score = 0, i, p, r, c, v, cb;
        for (i = 0; i < 64; i++) {
            p = s.b[i];
            if (!p) { continue; }
            r = i >> 3; c = i & 7;
            v = VAL[p[1]];
            cb = 3.5 - Math.max(Math.abs(r - 3.5), Math.abs(c - 3.5));
            if (p[1] === 'P') { v += (p[0] === 'w' ? 6 - r : r - 1) * 6 + cb * 4; }
            else if (p[1] === 'N' || p[1] === 'B') { v += cb * 10; }
            score += p[0] === 'w' ? v : -v;
        }
        return score;
    }

    function order(ms, s) {
        ms.forEach(function (m) {
            var cap = s.b[m.to], sc = 0;
            if (cap) { sc += 10 * VAL[cap[1]] - VAL[s.b[m.from][1]]; }
            if (m.promo) { sc += 800; }
            m.sc = sc;
        });
        ms.sort(function (a, z) { return z.sc - a.sc; });
    }

    function negamax(s, depth, alpha, beta, ply) {
        if (depth === 0) { return (s.turn === 'w' ? 1 : -1) * evaluate(s); }
        if (s.half >= 100) { return 0; }
        var ms = legal(s);
        if (!ms.length) { return inCheck(s) ? -99000 + ply : 0; }
        order(ms, s);
        var best = -Infinity, i, v;
        for (i = 0; i < ms.length; i++) {
            v = -negamax(apply(s, ms[i]), depth - 1, -beta, -alpha, ply + 1);
            if (v > best) { best = v; }
            if (best > alpha) { alpha = best; }
            if (alpha >= beta) { break; }
        }
        return best;
    }

    function chooseMove(s, level) {
        var ms = legal(s), best = null, bestV = -Infinity, alpha = -Infinity, i, v;
        order(ms, s);
        for (i = 0; i < ms.length; i++) {
            if (ms[i].promo && ms[i].promo !== 'Q') { continue; }
            v = -negamax(apply(s, ms[i]), level - 1, -Infinity, -alpha, 1);
            if (level === 1) { v += Math.random() * 90; }
            if (v > bestV) { bestV = v; best = ms[i]; }
            if (level > 1 && v > alpha) { alpha = v; }
        }
        return best || ms[0];
    }

    /* ---------- game / UI ---------- */
    var state, hist, selected, moves, flipped, human, over, busy, pending, overKind;

    function file(i) { return 'abcdefgh'[i & 7]; }
    function rank(i) { return 8 - (i >> 3); }
    function vsCpu() { return modeSel.value === 'cpu'; }

    function insufficient(s) {
        var others = s.b.filter(function (p) { return p && p[1] !== 'K'; });
        return others.length === 0 || (others.length === 1 && (others[0][1] === 'B' || others[0][1] === 'N'));
    }

    function computeOver() {
        over = false; overKind = '';
        if (!moves.length) {
            over = true;
            overKind = inCheck(state) ? (state.turn === 'w' ? 'st_mate_b' : 'st_mate_w') : 'st_stalemate';
        } else if (state.half >= 100) { over = true; overKind = 'st_50'; }
        else if (insufficient(state)) { over = true; overKind = 'st_mat'; }
    }

    function updateStatus() {
        var txt;
        if (busy) { txt = t('st_think'); }
        else if (over) { txt = t(overKind); }
        else { txt = t(state.turn === 'w' ? 'st_w' : 'st_b') + (inCheck(state) ? t('st_check') : ''); }
        statusEl.textContent = txt;
        var pb = promoEl.querySelector('span');
        if (pb) { pb.textContent = t('st_promo'); }
    }

    function render() {
        var last = hist.length ? hist[hist.length - 1].m : null;
        var kingSq = inCheck(state) ? state.b.indexOf(state.turn + 'K') : -1;
        var targets = {}, frag = document.createDocumentFragment(), v, idx, p, el, r, c;
        if (selected >= 0) {
            moves.forEach(function (m) { if (m.from === selected) { targets[m.to] = true; } });
        }
        boardEl.innerHTML = '';
        for (v = 0; v < 64; v++) {
            idx = flipped ? 63 - v : v;
            r = idx >> 3; c = idx & 7;
            p = state.b[idx];
            el = document.createElement('div');
            el.className = 'sq ' + (((r + c) % 2 === 0) ? 'l' : 'd');
            el.setAttribute('role', 'button');
            el.setAttribute('tabindex', '0');
            el.setAttribute('aria-label', file(idx) + rank(idx) + (p ? ' ' + p : ''));
            el.dataset.i = idx;
            if (last && (last.from === idx || last.to === idx)) { el.classList.add('last'); }
            if (idx === selected) { el.classList.add('sel'); }
            if (idx === kingSq) { el.classList.add('chk'); }
            if (targets[idx]) { el.classList.add('tgt'); if (p) { el.classList.add('has'); } }
            if (p) { el.insertAdjacentHTML('afterbegin', pieceSvg(p[0], p[1])); }
            if ((v >> 3) === 7) { var f = document.createElement('span'); f.className = 'co f'; f.textContent = file(idx); el.appendChild(f); }
            if ((v & 7) === 0) { var rk = document.createElement('span'); rk.className = 'co r'; rk.textContent = rank(idx); el.appendChild(rk); }
            frag.appendChild(el);
        }
        boardEl.appendChild(frag);
        updateStatus();
    }

    function hidePromo() { promoEl.hidden = true; promoEl.innerHTML = ''; pending = null; }

    function afterMove() {
        moves = legal(state);
        computeOver();
        busy = false;
        render();
        if (!over && vsCpu() && state.turn !== human) {
            busy = true;
            updateStatus();
            setTimeout(function () {
                var m = chooseMove(state, parseInt(levelSel.value, 10));
                busy = false;
                doMove(m);
            }, 60);
        }
    }

    function doMove(m) {
        hist.push({ s: state, m: m });
        state = apply(state, m);
        selected = -1;
        hidePromo();
        afterMove();
    }

    function showPromo(list) {
        pending = list;
        promoEl.innerHTML = '';
        var lab = document.createElement('span');
        lab.textContent = t('st_promo');
        promoEl.appendChild(lab);
        ['Q', 'R', 'B', 'N'].forEach(function (pt) {
            var b = document.createElement('button');
            b.type = 'button';
            b.innerHTML = pieceSvg(human && vsCpu() ? human : state.turn, pt);
            b.addEventListener('click', function () {
                var m = pending.filter(function (x) { return x.promo === pt; })[0];
                doMove(m);
            });
            promoEl.appendChild(b);
        });
        promoEl.hidden = false;
    }

    function onSquare(idx) {
        if (over || busy) { return; }
        if (vsCpu() && state.turn !== human) { return; }
        hidePromo();
        if (selected >= 0) {
            var list = moves.filter(function (m) { return m.from === selected && m.to === idx; });
            if (list.length) {
                if (list.length > 1) { render(); showPromo(list); } else { doMove(list[0]); }
                return;
            }
        }
        var p = state.b[idx];
        selected = (p && p[0] === state.turn) ? idx : -1;
        render();
    }

    boardEl.addEventListener('click', function (ev) {
        var el = ev.target.closest('.sq');
        if (el) { onSquare(parseInt(el.dataset.i, 10)); }
    });
    boardEl.addEventListener('keydown', function (ev) {
        if (ev.key !== 'Enter' && ev.key !== ' ') { return; }
        var el = ev.target.closest('.sq');
        if (el) { ev.preventDefault(); onSquare(parseInt(el.dataset.i, 10)); }
    });

    function newGame() {
        state = startState();
        hist = []; selected = -1; busy = false; pending = null;
        human = sideSel.value;
        flipped = vsCpu() && human === 'b';
        hidePromo();
        afterMove();
    }

    function undo() {
        if (busy || !hist.length) { return; }
        var e = hist.pop();
        state = e.s;
        if (vsCpu()) {
            while (state.turn !== human && hist.length) { e = hist.pop(); state = e.s; }
        }
        selected = -1;
        hidePromo();
        afterMove();
    }

    document.getElementById('newGame').addEventListener('click', newGame);
    document.getElementById('undo').addEventListener('click', undo);
    document.getElementById('flip').addEventListener('click', function () { flipped = !flipped; render(); });
    modeSel.addEventListener('change', function () { sideSel.disabled = !vsCpu(); levelSel.disabled = !vsCpu(); newGame(); });
    levelSel.addEventListener('change', function () { /* applies from the next computer move */ });
    sideSel.addEventListener('change', newGame);

    window.NGNG.listeners.push(updateStatus);
    newGame();
});