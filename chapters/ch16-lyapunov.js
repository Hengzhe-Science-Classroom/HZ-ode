// === Chapter 16: Lyapunov Stability ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch16',
    number: 16,
    title: 'Lyapunov Stability',
    subtitle: 'Stability without solving: the energy method',
    sections: [
        // ================================================================
        // SECTION 1: Motivation — Why Not Just Solve?
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why Not Just Solve?</h2>

<div class="env-block intuition">
    <div class="env-title">The Central Question</div>
    <div class="env-body">
        <p>You push a ball slightly away from the bottom of a bowl. It rolls back. You push a ball off the top of a hill. It rolls away. In both cases you know what happens without computing the exact trajectory. Can we do the same for differential equations?</p>
    </div>
</div>

<p>Throughout the previous chapters we developed tools for solving ODEs: separation, integrating factors, matrix exponentials, power series. For linear systems \\(\\mathbf{x}' = A\\mathbf{x}\\), eigenvalues determine everything. But most real systems are nonlinear, and most nonlinear equations cannot be solved in closed form.</p>

<p>In Chapter 15 we saw that linearization gives local information near equilibria. But linearization has blind spots: when the Jacobian has eigenvalues on the imaginary axis, the nonlinear terms decide stability, and linearization is inconclusive.</p>

<p>Aleksandr Mikhailovich Lyapunov (1857-1918) discovered a different approach in his 1892 doctoral thesis. The idea is beautifully physical: instead of finding the trajectory, find a <strong>quantity that decreases along every trajectory</strong>. If such a quantity exists and behaves like "energy," the system must be approaching equilibrium, just as a ball in a bowl must settle to the bottom when friction dissipates energy.</p>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>Lyapunov's 1892 thesis "The General Problem of the Stability of Motion" was originally in Russian. It was translated into French in 1907 and not widely available in English until the 1960s. His methods became foundational in control theory, aerospace engineering, and nonlinear dynamics.</p>
    </div>
</div>

<h3>The Energy Analogy</h3>

<p>Consider a damped pendulum with angle \\(\\theta\\) and angular velocity \\(\\omega\\):</p>

\\[
\\theta' = \\omega, \\qquad \\omega' = -\\frac{g}{\\ell}\\sin\\theta - \\gamma\\omega.
\\]

<p>The total energy is \\(E = \\tfrac{1}{2}\\omega^2 + \\tfrac{g}{\\ell}(1 - \\cos\\theta)\\). Computing its time derivative:</p>

\\[
\\frac{dE}{dt} = \\omega\\omega' + \\frac{g}{\\ell}\\sin\\theta \\cdot \\theta' = \\omega\\bigl(-\\tfrac{g}{\\ell}\\sin\\theta - \\gamma\\omega\\bigr) + \\frac{g}{\\ell}\\sin\\theta \\cdot \\omega = -\\gamma\\omega^2 \\le 0.
\\]

<p>Energy never increases. Since \\(E \\ge 0\\) and \\(\\dot{E} \\le 0\\), the system cannot wander forever; it must approach a state where \\(\\dot{E} = 0\\). We deduced stability without ever solving the nonlinear equation. This is the Lyapunov method.</p>

<div class="viz-placeholder" data-viz="viz-stability-types"></div>
`,
            visualizations: [
                {
                    id: 'viz-stability-types',
                    title: 'Three Types of Stability',
                    description: 'Compare stable, asymptotically stable, and unstable equilibria. Trajectories are launched from nearby initial conditions. Drag the initial point to explore.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 380, scale: 55, originX: 280, originY: 200 });
                        var mode = 0; // 0=stable, 1=asymp stable, 2=unstable
                        var labels = ['Stable (center)', 'Asymptotically Stable (spiral sink)', 'Unstable (spiral source)'];
                        var modeBtn = VizEngine.createButton(controls, labels[0], function() {
                            mode = (mode + 1) % 3;
                            modeBtn.textContent = labels[mode];
                            trails = []; initTrails();
                        });

                        var trails = [];
                        var nTrails = 8;

                        function field(x, y) {
                            if (mode === 0) return [-y, x]; // center
                            if (mode === 1) return [-0.15 * x - y, x - 0.15 * y]; // spiral sink
                            return [0.15 * x - y, x + 0.15 * y]; // spiral source
                        }

                        function initTrails() {
                            trails = [];
                            for (var i = 0; i < nTrails; i++) {
                                var ang = 2 * Math.PI * i / nTrails;
                                var r0 = 1.5;
                                trails.push({ pts: [{ x: r0 * Math.cos(ang), y: r0 * Math.sin(ang) }] });
                            }
                        }
                        initTrails();

                        function step(trail) {
                            var last = trail.pts[trail.pts.length - 1];
                            var dt = 0.02;
                            var f = field(last.x, last.y);
                            var nx = last.x + f[0] * dt;
                            var ny = last.y + f[1] * dt;
                            if (Math.abs(nx) > 5 || Math.abs(ny) > 5) return;
                            trail.pts.push({ x: nx, y: ny });
                            if (trail.pts.length > 600) trail.pts.shift();
                        }

                        viz.animate(function() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // draw flow arrows in background
                            var ctx = viz.ctx;
                            for (var gx = -4; gx <= 4; gx += 1) {
                                for (var gy = -3; gy <= 3; gy += 1) {
                                    if (gx === 0 && gy === 0) continue;
                                    var f = field(gx, gy);
                                    var len = Math.sqrt(f[0] * f[0] + f[1] * f[1]);
                                    if (len < 0.001) continue;
                                    var sc = 0.3 / len;
                                    var ax = gx, ay = gy;
                                    var bx = gx + f[0] * sc, by = gy + f[1] * sc;
                                    var sa = viz.toScreen(ax, ay), sb = viz.toScreen(bx, by);
                                    ctx.strokeStyle = viz.colors.text + '44';
                                    ctx.lineWidth = 1;
                                    ctx.beginPath(); ctx.moveTo(sa[0], sa[1]); ctx.lineTo(sb[0], sb[1]); ctx.stroke();
                                    // arrowhead
                                    var angle = Math.atan2(sb[1] - sa[1], sb[0] - sa[0]);
                                    ctx.fillStyle = viz.colors.text + '44';
                                    ctx.beginPath();
                                    ctx.moveTo(sb[0], sb[1]);
                                    ctx.lineTo(sb[0] - 5 * Math.cos(angle - 0.4), sb[1] - 5 * Math.sin(angle - 0.4));
                                    ctx.lineTo(sb[0] - 5 * Math.cos(angle + 0.4), sb[1] - 5 * Math.sin(angle + 0.4));
                                    ctx.closePath(); ctx.fill();
                                }
                            }

                            // advance trails
                            for (var t = 0; t < trails.length; t++) {
                                for (var s = 0; s < 3; s++) step(trails[t]);
                            }

                            // draw trails
                            var trailColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green,
                                               viz.colors.purple, viz.colors.pink, viz.colors.yellow, viz.colors.red];
                            for (var t = 0; t < trails.length; t++) {
                                var pts = trails[t].pts;
                                if (pts.length < 2) continue;
                                ctx.strokeStyle = trailColors[t % trailColors.length];
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                var sp = viz.toScreen(pts[0].x, pts[0].y);
                                ctx.moveTo(sp[0], sp[1]);
                                for (var j = 1; j < pts.length; j++) {
                                    sp = viz.toScreen(pts[j].x, pts[j].y);
                                    ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();
                                // head dot
                                var head = pts[pts.length - 1];
                                viz.drawPoint(head.x, head.y, trailColors[t % trailColors.length], null, 4);
                            }

                            viz.drawPoint(0, 0, viz.colors.white, null, 6);
                            viz.screenText(labels[mode], viz.width / 2, 20, viz.colors.white, 14);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the undamped pendulum (\\(\\gamma = 0\\)), compute \\(dE/dt\\) where \\(E = \\frac{1}{2}\\omega^2 + \\frac{g}{\\ell}(1-\\cos\\theta)\\). What does this tell you about stability versus asymptotic stability?',
                    hint: 'Repeat the chain rule calculation from the section, but set \\(\\gamma = 0\\).',
                    solution: 'With \\(\\gamma = 0\\): \\(\\dot{E} = \\omega(-\\frac{g}{\\ell}\\sin\\theta) + \\frac{g}{\\ell}\\sin\\theta \\cdot \\omega = 0\\). Energy is exactly conserved, so trajectories stay on level curves of \\(E\\). The origin is stable (nearby trajectories stay nearby on closed orbits) but not asymptotically stable (they never converge to the origin).'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Definitions of Stability
        // ================================================================
        {
            id: 'sec-definitions',
            title: 'Stability Definitions',
            content: `
<h2>Definitions: Stable, Asymptotically Stable, Unstable</h2>

<p>Consider the autonomous system \\(\\mathbf{x}' = \\mathbf{f}(\\mathbf{x})\\) with an equilibrium at the origin: \\(\\mathbf{f}(\\mathbf{0}) = \\mathbf{0}\\). (Any equilibrium can be shifted to the origin by a change of coordinates.)</p>

<div class="env-block definition">
    <div class="env-title">Definition 16.1 (Stability in the sense of Lyapunov)</div>
    <div class="env-body">
        <p>The equilibrium \\(\\mathbf{x}^* = \\mathbf{0}\\) is <strong>stable</strong> if for every \\(\\varepsilon > 0\\), there exists \\(\\delta > 0\\) such that</p>
        \\[
        \\|\\mathbf{x}(0)\\| < \\delta \\implies \\|\\mathbf{x}(t)\\| < \\varepsilon \\quad \\text{for all } t \\ge 0.
        \\]
    </div>
</div>

<p>In words: trajectories starting close enough to the origin stay close forever. This is the \\(\\varepsilon\\)-\\(\\delta\\) game from analysis, now applied to solution trajectories rather than function values.</p>

<div class="env-block definition">
    <div class="env-title">Definition 16.2 (Asymptotic stability)</div>
    <div class="env-body">
        <p>The equilibrium \\(\\mathbf{0}\\) is <strong>asymptotically stable</strong> if it is stable and additionally there exists \\(\\delta > 0\\) such that</p>
        \\[
        \\|\\mathbf{x}(0)\\| < \\delta \\implies \\lim_{t \\to \\infty} \\mathbf{x}(t) = \\mathbf{0}.
        \\]
    </div>
</div>

<p>Asymptotic stability = stability + convergence. The trajectory not only stays close but actually approaches the equilibrium.</p>

<div class="env-block definition">
    <div class="env-title">Definition 16.3 (Instability)</div>
    <div class="env-body">
        <p>The equilibrium \\(\\mathbf{0}\\) is <strong>unstable</strong> if it is not stable: there exists \\(\\varepsilon > 0\\) such that for every \\(\\delta > 0\\), some trajectory starting within distance \\(\\delta\\) eventually reaches distance \\(\\varepsilon\\).</p>
    </div>
</div>

<h3>The Hierarchy</h3>

<p>The relationship is strict:</p>
\\[
\\text{asymptotically stable} \\implies \\text{stable} \\implies \\text{not unstable}.
\\]
<p>The converses fail. A center (like the undamped pendulum) is stable but not asymptotically stable. An equilibrium can be unstable in dramatically different ways (saddle, source, or degenerate cases).</p>

<div class="env-block example">
    <div class="env-title">Example: Linear Systems</div>
    <div class="env-body">
        <p>For \\(\\mathbf{x}' = A\\mathbf{x}\\):</p>
        <ul>
            <li><strong>Asymptotically stable</strong> iff all eigenvalues have \\(\\operatorname{Re}(\\lambda) < 0\\).</li>
            <li><strong>Stable</strong> (not asymp.) iff all eigenvalues have \\(\\operatorname{Re}(\\lambda) \\le 0\\) and those with \\(\\operatorname{Re}(\\lambda) = 0\\) have simple elementary divisors (e.g., centers).</li>
            <li><strong>Unstable</strong> iff any eigenvalue has \\(\\operatorname{Re}(\\lambda) > 0\\).</li>
        </ul>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Global vs. Local</div>
    <div class="env-body">
        <p>The definitions above are <em>local</em>: they concern trajectories starting near the equilibrium. When \\(\\delta\\) can be taken arbitrarily large (all trajectories converge), we say the equilibrium is <strong>globally asymptotically stable</strong>. Proving global stability is much harder and requires Lyapunov functions valid on all of \\(\\mathbb{R}^n\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-lyapunov-function"></div>
`,
            visualizations: [
                {
                    id: 'viz-lyapunov-function',
                    title: 'Lyapunov Function as a 3D Surface',
                    description: 'The Lyapunov function \\(V(x,y) = x^2 + y^2\\) forms a bowl over the phase plane. Trajectories of a stable system descend along the surface. The heatmap shows \\(V\\); trajectories move toward lower values.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 400, scale: 70, originX: 280, originY: 200 });

                        var damping = 0.3;
                        VizEngine.createSlider(controls, 'Damping', 0, 1, damping, 0.05, function(v) {
                            damping = v; trails = []; initTrails();
                        });

                        var trails = [];
                        function initTrails() {
                            trails = [];
                            for (var i = 0; i < 6; i++) {
                                var ang = 2 * Math.PI * i / 6;
                                var r0 = 2.5;
                                trails.push([{ x: r0 * Math.cos(ang), y: r0 * Math.sin(ang) }]);
                            }
                        }
                        initTrails();

                        function field(x, y) {
                            return [-damping * x - y, x - damping * y];
                        }

                        viz.animate(function() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // draw V as heatmap (manual)
                            var range = 3.5;
                            var step = 4;
                            for (var px = 0; px < viz.width; px += step) {
                                for (var py = 0; py < viz.height; py += step) {
                                    var mx = (px - viz.originX) / viz.scale;
                                    var my = (viz.originY - py) / viz.scale;
                                    var V = mx * mx + my * my;
                                    var t = Math.min(1, V / (range * range));
                                    // dark blue to teal gradient
                                    var r = Math.round(12 + t * 30);
                                    var g = Math.round(12 + t * 80);
                                    var b = Math.round(32 + t * 100);
                                    ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
                                    ctx.fillRect(px, py, step, step);
                                }
                            }

                            // level curves of V
                            ctx.strokeStyle = viz.colors.text + '33';
                            ctx.lineWidth = 0.7;
                            for (var lv = 0.5; lv <= 3; lv += 0.5) {
                                var rad = Math.sqrt(lv);
                                var sc = viz.toScreen(0, 0);
                                ctx.beginPath();
                                ctx.arc(sc[0], sc[1], rad * viz.scale, 0, 2 * Math.PI);
                                ctx.stroke();
                            }

                            viz.drawAxes();

                            // advance and draw trails
                            var trailColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange,
                                               viz.colors.green, viz.colors.purple, viz.colors.pink];
                            for (var t = 0; t < trails.length; t++) {
                                var tr = trails[t];
                                var last = tr[tr.length - 1];
                                var dt = 0.02;
                                for (var s = 0; s < 3; s++) {
                                    var f = field(last.x, last.y);
                                    var nx = last.x + f[0] * dt;
                                    var ny = last.y + f[1] * dt;
                                    if (Math.abs(nx) < 10 && Math.abs(ny) < 10) {
                                        tr.push({ x: nx, y: ny });
                                        last = tr[tr.length - 1];
                                    }
                                    if (tr.length > 800) tr.shift();
                                }

                                ctx.strokeStyle = trailColors[t % trailColors.length];
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                var sp = viz.toScreen(tr[0].x, tr[0].y);
                                ctx.moveTo(sp[0], sp[1]);
                                for (var j = 1; j < tr.length; j++) {
                                    sp = viz.toScreen(tr[j].x, tr[j].y);
                                    ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();

                                var head = tr[tr.length - 1];
                                viz.drawPoint(head.x, head.y, trailColors[t % trailColors.length], null, 4);
                            }

                            viz.drawPoint(0, 0, viz.colors.white, null, 5);
                            viz.screenText('V(x,y) = x\u00B2 + y\u00B2', viz.width / 2, 20, viz.colors.white, 13);
                            var Vdot = damping > 0.001 ? '\u1E7E < 0 (asymp. stable)' : '\u1E7E = 0 (stable)';
                            viz.screenText(Vdot, viz.width / 2, viz.height - 15, viz.colors.teal, 12);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that for \\(\\mathbf{x}\' = A\\mathbf{x}\\) where \\(A = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}\\), the origin is stable but not asymptotically stable. What are the eigenvalues?',
                    hint: 'Find the eigenvalues of \\(A\\). Recall that purely imaginary eigenvalues give a center.',
                    solution: 'The eigenvalues are \\(\\lambda = \\pm i\\). Trajectories are circles: \\(x(t) = r\\cos(t+\\phi)\\), \\(y(t) = r\\sin(t+\\phi)\\). Every trajectory stays at constant distance \\(r\\) from the origin, so the origin is stable. But no trajectory converges to \\(\\mathbf{0}\\), so it is not asymptotically stable.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Lyapunov Functions
        // ================================================================
        {
            id: 'sec-lyapunov-functions',
            title: 'Lyapunov Functions',
            content: `
<h2>Lyapunov Functions</h2>

<p>A Lyapunov function is a "generalized energy" that certifies stability. The idea: find a scalar function that acts like a bowl around the equilibrium and does not increase along trajectories.</p>

<div class="env-block definition">
    <div class="env-title">Definition 16.4 (Positive definite function)</div>
    <div class="env-body">
        <p>A continuously differentiable function \\(V: D \\to \\mathbb{R}\\) defined on an open set \\(D\\) containing the origin is <strong>positive definite</strong> if:</p>
        <ol>
            <li>\\(V(\\mathbf{0}) = 0\\), and</li>
            <li>\\(V(\\mathbf{x}) > 0\\) for all \\(\\mathbf{x} \\in D \\setminus \\{\\mathbf{0}\\}\\).</li>
        </ol>
        <p>It is <strong>positive semidefinite</strong> if condition 2 is relaxed to \\(V(\\mathbf{x}) \\ge 0\\).</p>
    </div>
</div>

<p>Similarly, \\(V\\) is <strong>negative definite</strong> if \\(-V\\) is positive definite, and <strong>negative semidefinite</strong> if \\(-V\\) is positive semidefinite.</p>

<h3>The Orbital Derivative</h3>

<p>Given the system \\(\\mathbf{x}' = \\mathbf{f}(\\mathbf{x})\\), the <strong>orbital derivative</strong> (or Lie derivative) of \\(V\\) along trajectories is:</p>

\\[
\\dot{V}(\\mathbf{x}) = \\nabla V(\\mathbf{x}) \\cdot \\mathbf{f}(\\mathbf{x}) = \\sum_{i=1}^{n} \\frac{\\partial V}{\\partial x_i} f_i(\\mathbf{x}).
\\]

<p>This is computed without solving the ODE. It tells us how \\(V\\) changes along solution curves using only the vector field \\(\\mathbf{f}\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.1 (Lyapunov's Stability Theorem)</div>
    <div class="env-body">
        <p>Let \\(\\mathbf{x}' = \\mathbf{f}(\\mathbf{x})\\) have an equilibrium at \\(\\mathbf{0}\\). Suppose there exists a continuously differentiable, positive definite function \\(V: D \\to \\mathbb{R}\\) on a neighborhood \\(D\\) of \\(\\mathbf{0}\\) such that:</p>
        <ol>
            <li>If \\(\\dot{V}(\\mathbf{x}) \\le 0\\) for all \\(\\mathbf{x} \\in D\\), then \\(\\mathbf{0}\\) is <strong>stable</strong>.</li>
            <li>If \\(\\dot{V}(\\mathbf{x}) < 0\\) for all \\(\\mathbf{x} \\in D \\setminus \\{\\mathbf{0}\\}\\), then \\(\\mathbf{0}\\) is <strong>asymptotically stable</strong>.</li>
        </ol>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Why This Works</div>
    <div class="env-body">
        <p>Think of \\(V\\) as altitude on a topographic map. The level curves \\(\\{V = c\\}\\) are the contour lines. If \\(\\dot{V} \\le 0\\), trajectories never cross from lower to higher contour lines; they can only go downhill or stay level. If \\(\\dot{V} < 0\\), they strictly descend, eventually reaching the bottom at \\(\\mathbf{0}\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.2 (Lyapunov's Instability Theorem)</div>
    <div class="env-body">
        <p>If there exists a function \\(V\\) with \\(V(\\mathbf{0}) = 0\\) and \\(\\dot{V}\\) positive definite in every neighborhood of \\(\\mathbf{0}\\), and \\(V\\) takes positive values arbitrarily close to \\(\\mathbf{0}\\), then \\(\\mathbf{0}\\) is <strong>unstable</strong>.</p>
    </div>
</div>

<h3>Common Lyapunov Function Candidates</h3>

<p>There is no algorithm for finding Lyapunov functions (it is an art). Common starting points:</p>
<ul>
    <li><strong>Quadratic forms</strong>: \\(V(\\mathbf{x}) = \\mathbf{x}^T P \\mathbf{x}\\) where \\(P\\) is positive definite. For linear systems \\(\\mathbf{x}' = A\\mathbf{x}\\), this works when \\(A^T P + PA = -Q\\) for some positive definite \\(Q\\) (the Lyapunov equation).</li>
    <li><strong>Physical energy</strong>: kinetic + potential energy for mechanical systems.</li>
    <li><strong>Sum of squares</strong>: \\(V = x_1^2 + x_2^2 + \\cdots\\) is always positive definite; check if \\(\\dot{V}\\) has the right sign.</li>
    <li><strong>Modified energy</strong>: physical energy plus cross-terms to make \\(\\dot{V}\\) strictly negative.</li>
</ul>

<div class="env-block example">
    <div class="env-title">Example: A Nonlinear System</div>
    <div class="env-body">
        <p>Consider \\(x' = -x + 2x^2 y\\), \\(y' = -y\\). Try \\(V = x^2 + y^2\\):</p>
        \\[
        \\dot{V} = 2x(-x + 2x^2 y) + 2y(-y) = -2x^2 + 4x^3 y - 2y^2.
        \\]
        <p>Near the origin where \\(|x|, |y|\\) are small, the cubic term \\(4x^3 y\\) is negligible compared to \\(-2x^2 - 2y^2\\), so \\(\\dot{V} < 0\\) in a neighborhood of \\(\\mathbf{0}\\). The origin is asymptotically stable.</p>
        <p>More precisely: \\(|4x^3 y| \\le 4|x|^3|y| \\le 2(x^4 + y^2 x^2)\\) by AM-GM. For \\(\\|\\mathbf{x}\\| < r\\) small enough, \\(\\dot{V} < 0\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-level-curves-lyapunov"></div>
`,
            visualizations: [
                {
                    id: 'viz-level-curves-lyapunov',
                    title: 'Level Curves and the Vector Field',
                    description: 'Level curves of \\(V = x^2 + y^2\\). When \\(\\dot{V} < 0\\), the vector field points inward through every level curve. Adjust damping to see the transition from \\(\\dot{V} = 0\\) (tangent to level curves) to \\(\\dot{V} < 0\\) (crossing inward).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 400, scale: 60, originX: 280, originY: 200 });

                        var damping = 0.3;
                        VizEngine.createSlider(controls, 'Damping \u03b3', 0, 1, damping, 0.05, function(v) { damping = v; });

                        function field(x, y) {
                            return [-damping * x - y, x - damping * y];
                        }

                        viz.animate(function() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // level curves of V = x^2 + y^2
                            ctx.strokeStyle = viz.colors.teal + '55';
                            ctx.lineWidth = 1;
                            for (var lv = 0.5; lv <= 4; lv += 0.5) {
                                var rad = Math.sqrt(lv);
                                var sc = viz.toScreen(0, 0);
                                ctx.beginPath();
                                ctx.arc(sc[0], sc[1], rad * viz.scale, 0, 2 * Math.PI);
                                ctx.stroke();
                            }

                            viz.drawAxes();

                            // vector field arrows with color indicating dot(V)
                            for (var gx = -3.5; gx <= 3.5; gx += 0.7) {
                                for (var gy = -2.5; gy <= 2.5; gy += 0.7) {
                                    var f = field(gx, gy);
                                    var len = Math.sqrt(f[0] * f[0] + f[1] * f[1]);
                                    if (len < 0.001) continue;
                                    var sc = 0.25 / Math.max(len, 0.5);
                                    var bx = gx + f[0] * sc, by = gy + f[1] * sc;
                                    // Vdot = 2x*fx + 2y*fy
                                    var Vdot = 2 * gx * f[0] + 2 * gy * f[1];
                                    var col;
                                    if (Vdot < -0.01) col = viz.colors.teal;
                                    else if (Vdot > 0.01) col = viz.colors.red;
                                    else col = viz.colors.yellow;

                                    var sa = viz.toScreen(gx, gy), sb = viz.toScreen(bx, by);
                                    ctx.strokeStyle = col + 'aa';
                                    ctx.lineWidth = 1.5;
                                    ctx.beginPath(); ctx.moveTo(sa[0], sa[1]); ctx.lineTo(sb[0], sb[1]); ctx.stroke();
                                    var angle = Math.atan2(sb[1] - sa[1], sb[0] - sa[0]);
                                    ctx.fillStyle = col + 'aa';
                                    ctx.beginPath();
                                    ctx.moveTo(sb[0], sb[1]);
                                    ctx.lineTo(sb[0] - 5 * Math.cos(angle - 0.4), sb[1] - 5 * Math.sin(angle - 0.4));
                                    ctx.lineTo(sb[0] - 5 * Math.cos(angle + 0.4), sb[1] - 5 * Math.sin(angle + 0.4));
                                    ctx.closePath(); ctx.fill();
                                }
                            }

                            viz.drawPoint(0, 0, viz.colors.white, null, 5);
                            viz.screenText('Level curves: V = x\u00B2 + y\u00B2', viz.width / 2, 16, viz.colors.white, 13);

                            // Legend
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.teal; ctx.fillRect(10, viz.height - 50, 10, 10);
                            ctx.fillText('\u1E7E < 0 (inward)', 24, viz.height - 41);
                            ctx.fillStyle = viz.colors.yellow; ctx.fillRect(10, viz.height - 35, 10, 10);
                            ctx.fillText('\u1E7E \u2248 0 (tangent)', 24, viz.height - 26);
                            ctx.fillStyle = viz.colors.red; ctx.fillRect(10, viz.height - 20, 10, 10);
                            ctx.fillText('\u1E7E > 0 (outward)', 24, viz.height - 11);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the system \\(x\' = -x^3\\), \\(y\' = -y^3\\), show that \\(V = x^2 + y^2\\) is a Lyapunov function proving asymptotic stability of the origin.',
                    hint: 'Compute \\(\\dot{V} = 2x \\cdot x\' + 2y \\cdot y\'\\) and check the sign.',
                    solution: '\\(\\dot{V} = 2x(-x^3) + 2y(-y^3) = -2x^4 - 2y^4 < 0\\) for \\((x,y) \\neq (0,0)\\). Since \\(V > 0\\) and \\(\\dot{V} < 0\\) away from the origin, the origin is asymptotically stable by Lyapunov\'s theorem.'
                },
                {
                    question: 'For the linear system \\(\\mathbf{x}\' = A\\mathbf{x}\\) with \\(A = \\begin{pmatrix} -1 & 2 \\\\ 0 & -3 \\end{pmatrix}\\), try \\(V = x^2 + y^2\\). Compute \\(\\dot{V}\\). Is \\(\\dot{V}\\) negative definite?',
                    hint: 'Use \\(\\dot{V} = 2x(-x+2y) + 2y(-3y) = -2x^2 + 4xy - 6y^2\\). Check if this quadratic form is negative definite.',
                    solution: '\\(\\dot{V} = -2x^2 + 4xy - 6y^2\\). The associated matrix is \\(\\begin{pmatrix} -2 & 2 \\\\ 2 & -6 \\end{pmatrix}\\). Eigenvalues: trace \\(= -8 < 0\\), det \\(= 12 - 4 = 8 > 0\\), so both eigenvalues are negative. Hence \\(\\dot{V}\\) is negative definite, proving asymptotic stability. (Consistent with eigenvalues of \\(A\\) being \\(-1, -3\\), both negative.)'
                }
            ]
        },

        // ================================================================
        // SECTION 4: LaSalle's Invariance Principle
        // ================================================================
        {
            id: 'sec-lasalle',
            title: "LaSalle's Invariance Principle",
            content: `
<h2>LaSalle's Invariance Principle</h2>

<p>Lyapunov's theorem requires \\(\\dot{V} < 0\\) everywhere (except the origin) for asymptotic stability. But many natural Lyapunov functions only give \\(\\dot{V} \\le 0\\), with \\(\\dot{V} = 0\\) on a set larger than just the origin. The damped pendulum is a perfect example: \\(\\dot{E} = -\\gamma\\omega^2 = 0\\) whenever \\(\\omega = 0\\), regardless of \\(\\theta\\).</p>

<p>Does \\(\\dot{V} = 0\\) on a set mean we cannot conclude asymptotic stability? Not necessarily. LaSalle's invariance principle shows that what matters is not where \\(\\dot{V} = 0\\) pointwise, but what trajectories can stay entirely within that set.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.3 (LaSalle's Invariance Principle)</div>
    <div class="env-body">
        <p>Let \\(V: D \\to \\mathbb{R}\\) be continuously differentiable and positive definite, and let \\(\\Omega = \\{\\mathbf{x} \\in D : V(\\mathbf{x}) \\le c\\}\\) be a compact level set contained in \\(D\\). Suppose \\(\\dot{V}(\\mathbf{x}) \\le 0\\) on \\(\\Omega\\). Define</p>
        \\[
        S = \\{\\mathbf{x} \\in \\Omega : \\dot{V}(\\mathbf{x}) = 0\\}
        \\]
        <p>and let \\(M\\) be the largest invariant set contained in \\(S\\). Then every trajectory starting in \\(\\Omega\\) approaches \\(M\\) as \\(t \\to \\infty\\).</p>
    </div>
</div>

<p>The key step is identifying the <strong>largest invariant set</strong> in \\(S\\). A set is invariant if any trajectory starting in it stays in it for all time (both forward and backward).</p>

<div class="env-block example">
    <div class="env-title">Example: Damped Pendulum</div>
    <div class="env-body">
        <p>For the damped pendulum near the downward equilibrium: \\(V = \\frac{1}{2}\\omega^2 + \\frac{g}{\\ell}(1-\\cos\\theta)\\), \\(\\dot{V} = -\\gamma\\omega^2\\).</p>
        <p>\\(S = \\{(\\theta,\\omega) : \\omega = 0\\}\\), the \\(\\theta\\)-axis. But if a trajectory stays in \\(S\\) for all time, then \\(\\omega(t) = 0\\) for all \\(t\\), so \\(\\omega'(t) = 0\\). The equation \\(\\omega' = -\\frac{g}{\\ell}\\sin\\theta - \\gamma\\omega\\) gives \\(\\sin\\theta = 0\\), meaning \\(\\theta = 0\\) (or \\(\\theta = \\pi\\), the unstable upward position).</p>
        <p>The largest invariant set in \\(S\\) near the origin is \\(M = \\{(0,0)\\}\\). By LaSalle's principle, the origin is asymptotically stable.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">The Power of LaSalle</div>
    <div class="env-body">
        <p>LaSalle's principle greatly expands the applicability of Lyapunov theory. Without it, the damped pendulum energy function only proves stability (since \\(\\dot{V} = 0\\) on the \\(\\theta\\)-axis, not just the origin). With LaSalle, we recover asymptotic stability by showing no trajectory can linger in \\(S\\) except at the equilibrium.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-lasalle"></div>
`,
            visualizations: [
                {
                    id: 'viz-lasalle',
                    title: "LaSalle's Invariance Principle",
                    description: 'Trajectories approach the largest invariant set \\(M\\) within \\(S = \\{\\dot{V} = 0\\}\\). For the damped pendulum, \\(S\\) is the \\(\\theta\\)-axis (yellow line) but \\(M\\) is just the origin. Watch trajectories pass through \\(S\\) without stopping, converging to \\(M\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 400, scale: 50, originX: 280, originY: 200 });

                        var gamma = 0.3;
                        var gOverL = 1.0;
                        VizEngine.createSlider(controls, 'Friction \u03b3', 0.05, 1.0, gamma, 0.05, function(v) {
                            gamma = v; trails = []; initTrails();
                        });

                        var trails = [];
                        function initTrails() {
                            trails = [];
                            var ics = [
                                [2.5, 1.5], [-2.0, 2.0], [1.0, -2.5], [-2.5, -1.0],
                                [0.5, 3.0], [-1.5, -2.5], [3.0, 0.5], [-0.5, 2.8]
                            ];
                            for (var i = 0; i < ics.length; i++) {
                                trails.push([{ x: ics[i][0], y: ics[i][1] }]);
                            }
                        }
                        initTrails();

                        function field(theta, omega) {
                            return [omega, -gOverL * Math.sin(theta) - gamma * omega];
                        }

                        viz.animate(function() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // highlight S = {omega = 0} (the theta-axis)
                            var sy = viz.toScreen(0, 0)[1];
                            ctx.strokeStyle = viz.colors.yellow + '88';
                            ctx.lineWidth = 3;
                            ctx.setLineDash([8, 4]);
                            ctx.beginPath();
                            ctx.moveTo(0, sy);
                            ctx.lineTo(viz.width, sy);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // label S and M
                            viz.screenText('S = {\u03c9 = 0}', viz.width - 70, sy - 12, viz.colors.yellow, 11);
                            viz.drawPoint(0, 0, viz.colors.red, 'M = {origin}', 6);

                            // axis labels
                            viz.screenText('\u03b8', viz.width - 15, sy + 14, viz.colors.text, 12);
                            viz.screenText('\u03c9', viz.toScreen(0, 0)[0] + 14, 12, viz.colors.text, 12);

                            // advance and draw trails
                            var trailColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green,
                                               viz.colors.purple, viz.colors.pink, viz.colors.blue, viz.colors.teal];
                            for (var t = 0; t < trails.length; t++) {
                                var tr = trails[t];
                                var last = tr[tr.length - 1];
                                var dt = 0.015;
                                for (var s = 0; s < 4; s++) {
                                    var f = field(last.x, last.y);
                                    // RK2
                                    var mx = last.x + f[0] * dt * 0.5;
                                    var my = last.y + f[1] * dt * 0.5;
                                    var f2 = field(mx, my);
                                    var nx = last.x + f2[0] * dt;
                                    var ny = last.y + f2[1] * dt;
                                    if (Math.abs(nx) < 8 && Math.abs(ny) < 8) {
                                        tr.push({ x: nx, y: ny });
                                        last = tr[tr.length - 1];
                                    }
                                    if (tr.length > 1200) tr.shift();
                                }

                                ctx.strokeStyle = trailColors[t % trailColors.length];
                                ctx.lineWidth = 1.8;
                                ctx.beginPath();
                                var sp = viz.toScreen(tr[0].x, tr[0].y);
                                ctx.moveTo(sp[0], sp[1]);
                                for (var j = 1; j < tr.length; j++) {
                                    sp = viz.toScreen(tr[j].x, tr[j].y);
                                    ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();

                                var head = tr[tr.length - 1];
                                viz.drawPoint(head.x, head.y, trailColors[t % trailColors.length], null, 3);
                            }

                            viz.screenText("LaSalle: trajectories \u2192 M \u2286 S", viz.width / 2, viz.height - 12, viz.colors.white, 12);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: "Consider \\(x' = y\\), \\(y' = -\\sin x - y^3\\). Use \\(V = \\frac{1}{2}y^2 + (1 - \\cos x)\\) and LaSalle's principle to prove asymptotic stability of the origin.",
                    hint: 'Compute \\(\\dot{V}\\) and identify the set \\(S = \\{\\dot{V} = 0\\}\\). Then find the largest invariant set in \\(S\\).',
                    solution: '\\(\\dot{V} = y(-\\sin x - y^3) + \\sin x \\cdot y = -y^4 \\le 0\\). So \\(S = \\{y = 0\\}\\). On \\(S\\): \\(y = 0\\) for all \\(t\\), so \\(y\' = 0\\), giving \\(-\\sin x = 0\\), hence \\(x = 0\\) near the origin. The largest invariant set is \\(M = \\{(0,0)\\}\\). By LaSalle, the origin is asymptotically stable.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Examples — Pendulum and Gradient Systems
        // ================================================================
        {
            id: 'sec-examples',
            title: 'Examples',
            content: `
<h2>Examples: Pendulum with Friction and Gradient Systems</h2>

<h3>The Damped Pendulum (Detailed)</h3>

<p>The damped pendulum \\(\\theta'' + \\gamma\\theta' + \\frac{g}{\\ell}\\sin\\theta = 0\\) is the paradigmatic example. Written as a system:</p>
\\[
\\theta' = \\omega, \\qquad \\omega' = -\\frac{g}{\\ell}\\sin\\theta - \\gamma\\omega.
\\]

<p>The natural energy function is</p>
\\[
V(\\theta, \\omega) = \\frac{1}{2}\\omega^2 + \\frac{g}{\\ell}(1 - \\cos\\theta).
\\]

<p>This is positive definite near \\((0,0)\\) (for \\(|\\theta| < \\pi\\)): the kinetic energy \\(\\frac{1}{2}\\omega^2 \\ge 0\\) and the potential energy \\(\\frac{g}{\\ell}(1-\\cos\\theta) \\ge 0\\), with equality only at the origin.</p>

\\[
\\dot{V} = \\omega\\bigl(-\\tfrac{g}{\\ell}\\sin\\theta - \\gamma\\omega\\bigr) + \\frac{g}{\\ell}\\sin\\theta \\cdot \\omega = -\\gamma\\omega^2 \\le 0.
\\]

<p>By Lyapunov's theorem: the origin is stable. By LaSalle (as shown in the previous section): it is asymptotically stable when \\(\\gamma > 0\\).</p>

<div class="viz-placeholder" data-viz="viz-energy-pendulum"></div>

<h3>Gradient Systems</h3>

<p>A <strong>gradient system</strong> has the form</p>
\\[
\\mathbf{x}' = -\\nabla U(\\mathbf{x})
\\]
<p>where \\(U: \\mathbb{R}^n \\to \\mathbb{R}\\) is a smooth potential function. The flow always moves in the direction of steepest descent of \\(U\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.4 (Stability of Gradient Systems)</div>
    <div class="env-body">
        <p>If \\(\\mathbf{x}^*\\) is a strict local minimum of \\(U\\) (i.e., \\(U(\\mathbf{x}^*) < U(\\mathbf{x})\\) for all \\(\\mathbf{x}\\) near \\(\\mathbf{x}^*\\)), then \\(\\mathbf{x}^*\\) is an asymptotically stable equilibrium of \\(\\mathbf{x}' = -\\nabla U(\\mathbf{x})\\).</p>
    </div>
</div>

<p><em>Proof sketch:</em> Take \\(V(\\mathbf{x}) = U(\\mathbf{x}) - U(\\mathbf{x}^*)\\). Then \\(V\\) is positive definite near \\(\\mathbf{x}^*\\), and</p>
\\[
\\dot{V} = \\nabla U \\cdot \\mathbf{x}' = \\nabla U \\cdot (-\\nabla U) = -\\|\\nabla U\\|^2 \\le 0.
\\]
<p>Moreover, \\(\\dot{V} = 0\\) only where \\(\\nabla U = 0\\), i.e., at critical points. If \\(\\mathbf{x}^*\\) is an isolated minimum, LaSalle gives asymptotic stability.</p>

<div class="env-block example">
    <div class="env-title">Example: Double-Well Potential</div>
    <div class="env-body">
        <p>Let \\(U(x) = \\frac{1}{4}x^4 - \\frac{1}{2}x^2\\). Then \\(x' = -U'(x) = x - x^3\\). The equilibria are \\(x = 0, \\pm 1\\). Since \\(U''(\\pm 1) = 2 > 0\\), \\(x = \\pm 1\\) are local minima and hence asymptotically stable. Since \\(U''(0) = -1 < 0\\), \\(x = 0\\) is a local max of \\(U\\), hence unstable.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-gradient-system"></div>
`,
            visualizations: [
                {
                    id: 'viz-energy-pendulum',
                    title: 'Pendulum Energy Dissipation',
                    description: 'Watch the total energy \\(E = \\frac{1}{2}\\omega^2 + \\frac{g}{\\ell}(1-\\cos\\theta)\\) decrease along a trajectory of the damped pendulum. The left panel shows the phase portrait; the right panel shows energy vs. time.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 380, scale: 40, originX: 160, originY: 190 });

                        var gamma = 0.25;
                        var gOverL = 1.0;
                        VizEngine.createSlider(controls, 'Friction \u03b3', 0, 0.8, gamma, 0.05, function(v) { gamma = v; reset(); });
                        var resetBtn = VizEngine.createButton(controls, 'Reset', function() { reset(); });

                        var theta = 2.5, omega = 1.0;
                        var hist = [];
                        var tNow = 0;

                        function reset() {
                            theta = 2.5; omega = 1.0; hist = []; tNow = 0;
                        }

                        function energy(th, om) {
                            return 0.5 * om * om + gOverL * (1 - Math.cos(th));
                        }

                        viz.animate(function() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // step
                            var dt = 0.02;
                            for (var s = 0; s < 3; s++) {
                                var dth = omega;
                                var dom = -gOverL * Math.sin(theta) - gamma * omega;
                                var th2 = theta + dth * dt * 0.5;
                                var om2 = omega + dom * dt * 0.5;
                                var dth2 = om2;
                                var dom2 = -gOverL * Math.sin(th2) - gamma * om2;
                                theta += dth2 * dt;
                                omega += dom2 * dt;
                                tNow += dt;
                                hist.push({ t: tNow, E: energy(theta, omega) });
                                if (hist.length > 2000) hist.shift();
                            }

                            // LEFT: phase portrait
                            // level curves of V
                            ctx.strokeStyle = viz.colors.teal + '22';
                            ctx.lineWidth = 0.7;
                            for (var lv = 0.5; lv <= 3; lv += 0.5) {
                                // approx circle for small angles
                                var r = Math.sqrt(2 * lv / gOverL);
                                var sc = viz.toScreen(0, 0);
                                ctx.beginPath();
                                // draw ellipse since V = 0.5*w^2 + gOverL*(1-cos(th)) ~ 0.5*w^2 + 0.5*gOverL*th^2
                                for (var a = 0; a <= 2 * Math.PI + 0.1; a += 0.05) {
                                    var pth = Math.sqrt(2 * lv / gOverL) * Math.cos(a);
                                    var pom = Math.sqrt(2 * lv) * Math.sin(a);
                                    var sp = viz.toScreen(pth, pom);
                                    if (a < 0.01) ctx.moveTo(sp[0], sp[1]);
                                    else ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();
                            }

                            viz.drawAxes();
                            viz.screenText('\u03b8', 310, viz.originY + 14, viz.colors.text, 11);
                            viz.screenText('\u03c9', viz.originX + 12, 10, viz.colors.text, 11);

                            // trajectory on phase plane
                            if (hist.length > 1) {
                                // recompute phase points
                                var pth = 2.5, pom = 1.0;
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                var first = true;
                                var pTheta = 2.5, pOmega = 1.0;
                                // simple replay from history is wasteful; just use current state
                            }
                            // just draw the current point
                            viz.drawPoint(theta, omega, viz.colors.blue, null, 5);

                            // RIGHT: energy vs time plot
                            var plotL = 340, plotR = 550, plotT = 30, plotB = 350;
                            ctx.strokeStyle = viz.colors.text + '44';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(plotL, plotT); ctx.lineTo(plotL, plotB);
                            ctx.lineTo(plotR, plotB);
                            ctx.stroke();

                            viz.screenText('Energy E(t)', (plotL + plotR) / 2, 16, viz.colors.orange, 12);
                            viz.screenText('t', plotR + 5, plotB + 2, viz.colors.text, 10, 'left');
                            viz.screenText('E', plotL - 5, plotT, viz.colors.text, 10, 'right');

                            if (hist.length > 1) {
                                var Emax = 0;
                                for (var i = 0; i < hist.length; i++) {
                                    if (hist[i].E > Emax) Emax = hist[i].E;
                                }
                                Emax = Math.max(Emax, 0.5);
                                var tMin = hist[0].t;
                                var tMax = hist[hist.length - 1].t;
                                var tRange = Math.max(tMax - tMin, 1);

                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var i = 0; i < hist.length; i++) {
                                    var px = plotL + (hist[i].t - tMin) / tRange * (plotR - plotL);
                                    var py = plotB - (hist[i].E / Emax) * (plotB - plotT);
                                    if (i === 0) ctx.moveTo(px, py);
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            }
                        });
                        return viz;
                    }
                },
                {
                    id: 'viz-gradient-system',
                    title: 'Gradient System: Potential Landscape',
                    description: "For \\(x' = -\\nabla U\\), trajectories flow downhill on the potential surface. Stable equilibria sit at local minima. Drag the initial point to see where the flow takes it.",
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 380, scale: 55, originX: 280, originY: 300 });

                        var potentialType = 0;
                        var potLabels = ['Double well: U = x\u2074/4 - x\u00B2/2', 'Single well: U = x\u2074/4', 'Tilted: U = x\u2074/4 - x\u00B2/2 + 0.3x'];
                        var potBtn = VizEngine.createButton(controls, potLabels[0], function() {
                            potentialType = (potentialType + 1) % 3;
                            potBtn.textContent = potLabels[potentialType];
                            resetParticles();
                        });

                        function U(x) {
                            if (potentialType === 0) return 0.25 * x * x * x * x - 0.5 * x * x;
                            if (potentialType === 1) return 0.25 * x * x * x * x;
                            return 0.25 * x * x * x * x - 0.5 * x * x + 0.3 * x;
                        }
                        function dU(x) {
                            if (potentialType === 0) return x * x * x - x;
                            if (potentialType === 1) return x * x * x;
                            return x * x * x - x + 0.3;
                        }

                        var particles = [];
                        function resetParticles() {
                            particles = [];
                            for (var i = 0; i < 12; i++) {
                                particles.push({ x: -2.5 + 5 * i / 11, trail: [] });
                            }
                        }
                        resetParticles();

                        viz.animate(function() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // draw potential U(x)
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var px = 0; px < viz.width; px += 2) {
                                var x = (px - viz.originX) / viz.scale;
                                var y = U(x);
                                if (Math.abs(y) > 10) { started = false; continue; }
                                var sp = viz.toScreen(x, y);
                                if (!started) { ctx.moveTo(sp[0], sp[1]); started = true; }
                                else ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.stroke();

                            // axes
                            viz.drawAxes();
                            viz.screenText('x', viz.width - 15, viz.originY + 14, viz.colors.text, 11);
                            viz.screenText('U(x)', viz.originX + 30, 10, viz.colors.text, 11);

                            // particles sliding on potential
                            var dt = 0.03;
                            for (var i = 0; i < particles.length; i++) {
                                var p = particles[i];
                                for (var s = 0; s < 2; s++) {
                                    var grad = dU(p.x);
                                    p.x -= grad * dt;
                                    if (Math.abs(p.x) > 4) p.x = Math.sign(p.x) * 4;
                                }
                                var yp = U(p.x);
                                p.trail.push({ x: p.x, y: yp });
                                if (p.trail.length > 80) p.trail.shift();

                                // draw trail
                                if (p.trail.length > 1) {
                                    ctx.strokeStyle = viz.colors.orange + '44';
                                    ctx.lineWidth = 1;
                                    ctx.beginPath();
                                    var sp = viz.toScreen(p.trail[0].x, p.trail[0].y);
                                    ctx.moveTo(sp[0], sp[1]);
                                    for (var j = 1; j < p.trail.length; j++) {
                                        sp = viz.toScreen(p.trail[j].x, p.trail[j].y);
                                        ctx.lineTo(sp[0], sp[1]);
                                    }
                                    ctx.stroke();
                                }

                                viz.drawPoint(p.x, yp, viz.colors.orange, null, 4);
                            }

                            viz.screenText(potLabels[potentialType], viz.width / 2, 16, viz.colors.white, 12);
                            viz.screenText("x' = -U'(x): particles flow to minima", viz.width / 2, viz.height - 12, viz.colors.teal, 11);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the gradient system \\(x\' = -U\'(x)\\) with \\(U(x) = x^2 e^{-x^2}\\), find all equilibria, classify them as stable or unstable, and identify the Lyapunov function for each stable equilibrium.',
                    hint: 'Set \\(U\'(x) = 0\\) and solve. Use \\(U\'\'\\) at each critical point. Minima are stable, maxima are unstable.',
                    solution: '\\(U\'(x) = 2xe^{-x^2} - 2x^3 e^{-x^2} = 2x(1-x^2)e^{-x^2}\\). Equilibria: \\(x = 0, \\pm 1\\). \\(U\'\'(0) = 2 > 0\\) (local min, stable). \\(U\'\'(\\pm 1) = -4e^{-1} < 0\\) (local max, unstable). Near \\(x = 0\\), the Lyapunov function is \\(V(x) = U(x) - U(0) = x^2 e^{-x^2} \\ge 0\\), with \\(\\dot{V} = -[U\'(x)]^2 \\le 0\\).'
                },
                {
                    question: 'Prove that gradient systems \\(\\mathbf{x}\' = -\\nabla U(\\mathbf{x})\\) cannot have periodic orbits.',
                    hint: 'If \\(\\mathbf{x}(t)\\) is periodic with period \\(T\\), what is \\(\\int_0^T \\dot{V}\\, dt\\)?',
                    solution: 'Suppose \\(\\mathbf{x}(t)\\) is periodic with period \\(T > 0\\). Then \\(U(\\mathbf{x}(T)) = U(\\mathbf{x}(0))\\). But \\(U(\\mathbf{x}(T)) - U(\\mathbf{x}(0)) = \\int_0^T \\dot{U}\\, dt = \\int_0^T (-\\|\\nabla U\\|^2)\\, dt \\le 0\\). Equality requires \\(\\nabla U = 0\\) along the entire orbit, meaning the orbit is an equilibrium point, contradicting \\(T > 0\\). So no non-trivial periodic orbits exist.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge — Looking Ahead
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge',
            content: `
<h2>Bridge: From Stability to Oscillations</h2>

<p>In this chapter we developed a powerful methodology: certify stability properties of equilibria without solving the ODE, by finding a scalar function \\(V\\) that decreases (or at least does not increase) along trajectories.</p>

<h3>What We Established</h3>

<ul>
    <li><strong>Three types of stability</strong>: stable, asymptotically stable, unstable, distinguished by the \\(\\varepsilon\\)-\\(\\delta\\) behavior of trajectories.</li>
    <li><strong>Lyapunov functions</strong>: positive definite functions whose orbital derivative \\(\\dot{V} = \\nabla V \\cdot \\mathbf{f}\\) reveals stability without solving equations.</li>
    <li><strong>LaSalle's invariance principle</strong>: even when \\(\\dot{V} = 0\\) on a set, asymptotic stability follows if no trajectory can stay in that set except at the equilibrium.</li>
    <li><strong>Gradient systems</strong>: \\(\\mathbf{x}' = -\\nabla U\\) always flow to minima and cannot oscillate.</li>
</ul>

<h3>The Limit of the Method</h3>

<p>Lyapunov theory is fundamentally about convergence to equilibria. But many dynamical systems exhibit behavior that is not convergence to a point:</p>

<div class="env-block intuition">
    <div class="env-title">What Happens When Trajectories Don't Converge?</div>
    <div class="env-body">
        <p>Consider the Van der Pol oscillator: \\(x'' - \\mu(1 - x^2)x' + x = 0\\). For \\(\\mu > 0\\), the origin is an unstable equilibrium (energy is pumped in for small oscillations), yet trajectories don't escape to infinity. Instead, they settle onto a <strong>limit cycle</strong>, a closed periodic orbit that attracts all nearby trajectories.</p>
        <p>Lyapunov functions cannot directly detect limit cycles. A new tool is needed.</p>
    </div>
</div>

<p>In <strong>Chapter 17: Limit Cycles and Poincar&eacute;-Bendixson</strong>, we will study what happens when trajectories are bounded but don't converge to an equilibrium. The Poincar&eacute;-Bendixson theorem tells us that in the plane, the only remaining possibility is a periodic orbit. We will learn:</p>

<ul>
    <li>How to prove the <em>existence</em> of limit cycles using trapping regions</li>
    <li>Why limit cycles can only exist in nonlinear systems (not linear ones)</li>
    <li>Bendixson's criterion for ruling out periodic orbits</li>
    <li>The relationship between Lyapunov stability and the onset of oscillation</li>
</ul>

<div class="env-block remark">
    <div class="env-title">Connection to Applications</div>
    <div class="env-body">
        <p>Lyapunov theory is the mathematical backbone of modern control engineering. When you design a controller for a robot, aircraft, or power grid, the proof that the system will behave correctly is typically a Lyapunov argument. The "energy" \\(V\\) may be artificial (a "control Lyapunov function"), designed specifically to certify the controller's correctness. LaSalle's principle is used constantly in adaptive control, where exact energy decay cannot be guaranteed.</p>
    </div>
</div>

<p>The progression from linearization (Chapter 15) through Lyapunov stability (this chapter) to limit cycles (Chapter 17) and bifurcations (Chapter 18) tells a unified story: as we move from local to global, from equilibria to oscillations, from fixed behavior to qualitative change, we need increasingly sophisticated tools. Lyapunov's method was the first step beyond linearization; Poincar&eacute;-Bendixson will be the next.</p>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'For the system \\(x\' = -x + y^2\\), \\(y\' = -y\\), find a Lyapunov function proving asymptotic stability of the origin. (Hint: try \\(V = ax^2 + by^2\\) and choose \\(a, b\\) so that \\(\\dot{V} < 0\\) near the origin.)',
                    hint: 'Compute \\(\\dot{V} = 2ax(-x+y^2) + 2by(-y)\\) and group terms. You need the negative terms to dominate the \\(2axy^2\\) cross-term near the origin.',
                    solution: 'Take \\(V = x^2 + y^2\\). Then \\(\\dot{V} = 2x(-x+y^2) + 2y(-y) = -2x^2 + 2xy^2 - 2y^2\\). For \\(\\|\\mathbf{x}\\| < 1\\): \\(|2xy^2| \\le 2|x|y^2 \\le 2\\|\\mathbf{x}\\|^3 \\le 2\\|\\mathbf{x}\\| \\cdot \\|\\mathbf{x}\\|^2\\). Since \\(-2x^2 - 2y^2 = -2\\|\\mathbf{x}\\|^2\\), we have \\(\\dot{V} \\le -2\\|\\mathbf{x}\\|^2 + 2\\|\\mathbf{x}\\|^3 = -2\\|\\mathbf{x}\\|^2(1 - \\|\\mathbf{x}\\|) < 0\\) for \\(0 < \\|\\mathbf{x}\\| < 1\\). The origin is asymptotically stable.'
                }
            ]
        }
    ]
});
