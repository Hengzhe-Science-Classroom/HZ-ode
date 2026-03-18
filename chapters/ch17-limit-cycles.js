window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch17',
    number: 17,
    title: 'Limit Cycles & Poincaré-Bendixson',
    subtitle: 'Self-sustained oscillations and the topology of the plane',
    sections: [
        // ================================================================
        // SECTION 1: Motivation — Why Limit Cycles?
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Why Limit Cycles?',
            content: `
<h2>Why Limit Cycles?</h2>

<div class="env-block intuition">
    <div class="env-title">From Fixed Points to Oscillations</div>
    <div class="env-body">
        <p>In earlier chapters we classified equilibria of planar systems: nodes, spirals, saddles, centers. A center produces closed orbits, but these are <em>structurally fragile</em>: the slightest perturbation turns them into spirals. Nature, however, is full of robust, self-sustained oscillations: heartbeats, predator-prey cycles, electronic oscillators. What dynamical structure supports oscillations that persist under perturbation?</p>
        <p>The answer is the <strong>limit cycle</strong>: an isolated closed orbit that attracts (or repels) nearby trajectories. Unlike the concentric rings of a center, a limit cycle is structurally stable. Perturb it, and neighboring trajectories still spiral toward (or away from) essentially the same closed curve.</p>
    </div>
</div>

<p>Recall that for a linear system \\(\\dot{\\mathbf{x}} = A\\mathbf{x}\\), the only way to get closed orbits is a center (purely imaginary eigenvalues \\(\\lambda = \\pm i\\beta\\)). But centers have no attraction or repulsion; every orbit is closed. This is a non-generic situation: any perturbation of \\(A\\) shifts the eigenvalues off the imaginary axis, destroying all closed orbits at once.</p>

<p>Limit cycles are inherently <strong>nonlinear</strong> phenomena. They cannot occur in linear systems. This chapter develops the theory needed to find them, prove they exist, and prove they do not exist.</p>

<h3>Motivating Examples</h3>

<div class="env-block example">
    <div class="env-title">Example: The Unit Circle as a Limit Cycle</div>
    <div class="env-body">
        <p>Consider the system in polar coordinates:</p>
        \\[\\dot{r} = r(1 - r), \\qquad \\dot{\\theta} = 1.\\]
        <p>When \\(r < 1\\), we have \\(\\dot{r} > 0\\), so trajectories spiral outward. When \\(r > 1\\), \\(\\dot{r} < 0\\), so trajectories spiral inward. The unit circle \\(r = 1\\) is an <em>attracting</em> closed orbit: every trajectory (except the origin) spirals toward it. In Cartesian coordinates this system becomes:</p>
        \\[\\dot{x} = x - y - x(x^2 + y^2), \\qquad \\dot{y} = x + y - y(x^2 + y^2).\\]
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Van der Pol Oscillator (Preview)</div>
    <div class="env-body">
        <p>The Van der Pol equation \\(\\ddot{x} - \\mu(1 - x^2)\\dot{x} + x = 0\\) models a nonlinear oscillator with state-dependent damping. For \\(\\mu > 0\\), small oscillations are amplified (negative damping near \\(x = 0\\)) while large oscillations are suppressed (positive damping for \\(|x| > 1\\)). This self-regulation produces a unique stable limit cycle. We will study this system in detail in Section 3.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-limit-cycle"></div>
`,
            visualizations: [
                {
                    id: 'viz-limit-cycle',
                    title: 'Stable Limit Cycle: Trajectories Spiral In and Out',
                    description: 'The system \\(\\dot{r} = r(1-r), \\; \\dot{\\theta}=1\\) has a stable limit cycle at \\(r=1\\). Trajectories starting inside spiral outward; trajectories starting outside spiral inward. Drag the initial point to explore.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 480, scale: 80 });

                        var drag = viz.addDraggable('p0', 0.3, 0.3, viz.colors.green, 8);

                        function rk4Step(x, y, dt) {
                            function fx(x, y) {
                                var r2 = x*x + y*y, r = Math.sqrt(r2);
                                return x - y - x * r2;
                            }
                            function fy(x, y) {
                                var r2 = x*x + y*y;
                                return x + y - y * r2;
                            }
                            var k1x = fx(x, y), k1y = fy(x, y);
                            var k2x = fx(x + dt/2*k1x, y + dt/2*k1y), k2y = fy(x + dt/2*k1x, y + dt/2*k1y);
                            var k3x = fx(x + dt/2*k2x, y + dt/2*k2y), k3y = fy(x + dt/2*k2x, y + dt/2*k2y);
                            var k4x = fx(x + dt*k3x, y + dt*k3y), k4y = fy(x + dt*k3x, y + dt*k3y);
                            return [x + dt/6*(k1x + 2*k2x + 2*k3x + k4x), y + dt/6*(k1y + 2*k2y + 2*k3y + k4y)];
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Draw the limit cycle r=1
                            viz.drawCircle(0, 0, 1, null, viz.colors.yellow + 'aa', 2.5);
                            viz.drawText('r = 1', 0.85, -0.85, viz.colors.yellow, 12);

                            // Draw multiple trajectories from different initial conditions
                            var starts = [
                                [drag.x, drag.y],
                                [0.1, 0.0], [1.8, 0.0], [0.0, 0.5], [0.0, -2.2],
                                [-1.5, 1.0], [0.4, -0.2]
                            ];
                            var colors = [viz.colors.green, viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.pink, viz.colors.red];

                            for (var s = 0; s < starts.length; s++) {
                                var px = starts[s][0], py = starts[s][1];
                                var r0 = Math.sqrt(px*px + py*py);
                                if (r0 < 0.02) continue;
                                var ctx = viz.ctx;
                                ctx.strokeStyle = colors[s % colors.length];
                                ctx.lineWidth = s === 0 ? 2.5 : 1.2;
                                ctx.globalAlpha = s === 0 ? 1.0 : 0.5;
                                ctx.beginPath();
                                var first = true;
                                for (var i = 0; i < 2000; i++) {
                                    var sp = viz.toScreen(px, py);
                                    if (first) { ctx.moveTo(sp[0], sp[1]); first = false; }
                                    else { ctx.lineTo(sp[0], sp[1]); }
                                    var next = rk4Step(px, py, 0.01);
                                    px = next[0]; py = next[1];
                                    if (px*px + py*py > 100) break;
                                }
                                ctx.stroke();
                                ctx.globalAlpha = 1.0;
                            }

                            // Draw origin (unstable equilibrium)
                            viz.drawPoint(0, 0, viz.colors.red, 'unstable', 4);
                            viz.drawDraggables();

                            viz.screenText('Drag green point to set initial condition', viz.width/2, viz.height - 16, viz.colors.text, 11);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Convert the polar system \\(\\dot{r} = r(1-r), \\; \\dot{\\theta} = 1\\) to Cartesian coordinates and verify the result given in the text.',
                    hint: 'Use \\(x = r\\cos\\theta, \\; y = r\\sin\\theta\\). Then \\(\\dot{x} = \\dot{r}\\cos\\theta - r\\dot{\\theta}\\sin\\theta\\) and \\(\\dot{y} = \\dot{r}\\sin\\theta + r\\dot{\\theta}\\cos\\theta\\). Substitute \\(\\dot{r} = r(1-r)\\) and \\(\\dot{\\theta} = 1\\).',
                    solution: 'We have \\(\\dot{x} = r(1-r)\\cos\\theta - r\\sin\\theta = x(1 - \\sqrt{x^2+y^2}) - y\\). Since \\(r = \\sqrt{x^2+y^2}\\), this gives \\(\\dot{x} = x - y - x(x^2+y^2)\\). Similarly \\(\\dot{y} = x + y - y(x^2+y^2)\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Limit Cycles — Stable, Unstable, and Semi-Stable
        // ================================================================
        {
            id: 'sec-limit-cycles',
            title: 'Limit Cycles',
            content: `
<h2>Limit Cycles: Stable, Unstable, and Semi-Stable</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Limit Cycle)</div>
    <div class="env-body">
        <p>A <strong>limit cycle</strong> is an isolated periodic orbit \\(\\Gamma\\) of the planar system \\(\\dot{\\mathbf{x}} = \\mathbf{f}(\\mathbf{x})\\). "Isolated" means there is a neighborhood of \\(\\Gamma\\) that contains no other periodic orbit.</p>
    </div>
</div>

<p>The word "isolated" is crucial. The concentric closed orbits of a linear center are periodic but not isolated (every neighborhood of one contains another). Limit cycles, by contrast, stand alone.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Stability Types)</div>
    <div class="env-body">
        <p>A limit cycle \\(\\Gamma\\) is:</p>
        <ul>
            <li><strong>Stable (attracting)</strong> if all trajectories starting sufficiently close to \\(\\Gamma\\) approach it as \\(t \\to \\infty\\), from both sides.</li>
            <li><strong>Unstable (repelling)</strong> if all nearby trajectories move away from \\(\\Gamma\\) as \\(t \\to \\infty\\) (equivalently, they approach \\(\\Gamma\\) as \\(t \\to -\\infty\\)).</li>
            <li><strong>Semi-stable</strong> if trajectories approach \\(\\Gamma\\) from one side and recede from the other.</li>
        </ul>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Unstable Limit Cycle</div>
    <div class="env-body">
        <p>The system \\(\\dot{r} = r(r-1)(2-r), \\; \\dot{\\theta} = 1\\) has limit cycles at \\(r = 1\\) and \\(r = 2\\). Analyzing the sign of \\(\\dot{r}\\):</p>
        <ul>
            <li>\\(0 < r < 1\\): \\(\\dot{r} < 0\\) (spirals inward toward the origin)</li>
            <li>\\(1 < r < 2\\): \\(\\dot{r} > 0\\) (spirals outward)</li>
            <li>\\(r > 2\\): \\(\\dot{r} < 0\\) (spirals inward)</li>
        </ul>
        <p>So \\(r = 1\\) is <em>unstable</em> (trajectories move away on both sides) and \\(r = 2\\) is <em>stable</em> (trajectories approach from both sides).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.1 (Limit Cycles Are Nonlinear)</div>
    <div class="env-body">
        <p>A linear system \\(\\dot{\\mathbf{x}} = A\\mathbf{x}\\) in \\(\\mathbb{R}^2\\) has no limit cycles.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>If a linear system has a closed orbit, the eigenvalues of \\(A\\) must be purely imaginary \\(\\pm i\\beta\\), giving a center. But then every orbit (except the origin) is closed, so no closed orbit is isolated.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block remark">
    <div class="env-title">Topological Constraint</div>
    <div class="env-body">
        <p>By the Jordan Curve Theorem, a limit cycle \\(\\Gamma\\) divides \\(\\mathbb{R}^2\\) into an interior and an exterior. The interior must contain at least one equilibrium point (otherwise the Poincar&eacute; index of \\(\\Gamma\\) would be zero, contradicting the index theorem for closed orbits).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-unstable-limit-cycle"></div>
`,
            visualizations: [
                {
                    id: 'viz-unstable-limit-cycle',
                    title: 'Unstable and Stable Limit Cycles Coexisting',
                    description: 'The system \\(\\dot{r} = r(r-1)(2-r)\\) has an unstable limit cycle at \\(r=1\\) (dashed) and a stable limit cycle at \\(r=2\\) (solid). Trajectories between them flow outward from \\(r=1\\) to \\(r=2\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 480, scale: 55 });

                        var drag = viz.addDraggable('p0', 1.5, 0.0, viz.colors.green, 8);

                        function rk4Step(x, y, dt) {
                            function rdot(r) { return r * (r - 1) * (2 - r); }
                            function fx(x, y) {
                                var r = Math.sqrt(x*x + y*y);
                                if (r < 1e-8) return 0;
                                var rd = rdot(r);
                                return rd * x / r - y;
                            }
                            function fy(x, y) {
                                var r = Math.sqrt(x*x + y*y);
                                if (r < 1e-8) return 0;
                                var rd = rdot(r);
                                return rd * y / r + x;
                            }
                            var k1x = fx(x, y), k1y = fy(x, y);
                            var k2x = fx(x+dt/2*k1x, y+dt/2*k1y), k2y = fy(x+dt/2*k1x, y+dt/2*k1y);
                            var k3x = fx(x+dt/2*k2x, y+dt/2*k2y), k3y = fy(x+dt/2*k2x, y+dt/2*k2y);
                            var k4x = fx(x+dt*k3x, y+dt*k3y), k4y = fy(x+dt*k3x, y+dt*k3y);
                            return [x+dt/6*(k1x+2*k2x+2*k3x+k4x), y+dt/6*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Draw the two limit cycles
                            var ctx = viz.ctx;

                            // Unstable at r=1 (dashed)
                            ctx.strokeStyle = viz.colors.red + 'bb';
                            ctx.lineWidth = 2;
                            ctx.setLineDash([8, 5]);
                            var sc1 = viz.toScreen(0, 0);
                            ctx.beginPath();
                            ctx.arc(sc1[0], sc1[1], 1 * viz.scale, 0, Math.PI * 2);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Stable at r=2 (solid)
                            viz.drawCircle(0, 0, 2, null, viz.colors.yellow + 'bb', 2.5);

                            viz.drawText('r=1 (unstable)', 0.3, -0.7, viz.colors.red, 11);
                            viz.drawText('r=2 (stable)', 1.0, -1.8, viz.colors.yellow, 11);

                            // Draw trajectories
                            var starts = [
                                [drag.x, drag.y],
                                [0.5, 0], [0, 0.8], [1.3, 0], [0, 1.5],
                                [2.5, 0], [0, -2.8], [-3.0, 0.5]
                            ];
                            var colors = [viz.colors.green, viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.pink, viz.colors.blue, viz.colors.teal];

                            for (var s = 0; s < starts.length; s++) {
                                var px = starts[s][0], py = starts[s][1];
                                var r0 = Math.sqrt(px*px + py*py);
                                if (r0 < 0.05) continue;
                                ctx.strokeStyle = colors[s % colors.length];
                                ctx.lineWidth = s === 0 ? 2.5 : 1.0;
                                ctx.globalAlpha = s === 0 ? 1.0 : 0.45;
                                ctx.beginPath();
                                var first = true;
                                for (var i = 0; i < 3000; i++) {
                                    var sp = viz.toScreen(px, py);
                                    if (first) { ctx.moveTo(sp[0], sp[1]); first = false; }
                                    else { ctx.lineTo(sp[0], sp[1]); }
                                    var next = rk4Step(px, py, 0.008);
                                    px = next[0]; py = next[1];
                                    if (px*px + py*py > 50) break;
                                }
                                ctx.stroke();
                                ctx.globalAlpha = 1.0;
                            }

                            viz.drawPoint(0, 0, viz.colors.blue, 'stable eq.', 4);
                            viz.drawDraggables();
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the system \\(\\dot{r} = r(1 - r^2), \\; \\dot{\\theta} = 1\\), find all limit cycles and determine their stability.',
                    hint: 'Set \\(\\dot{r} = 0\\) to find closed orbits. Then check the sign of \\(\\dot{r}\\) on either side.',
                    solution: '\\(\\dot{r} = r(1-r^2) = r(1-r)(1+r)\\). For \\(r > 0\\), the zeros are \\(r = 0\\) (equilibrium) and \\(r = 1\\) (limit cycle). For \\(0 < r < 1\\), \\(\\dot{r} > 0\\); for \\(r > 1\\), \\(\\dot{r} < 0\\). So the limit cycle at \\(r = 1\\) is stable (attracting from both sides).'
                },
                {
                    question: 'Explain why a semi-stable limit cycle is structurally unstable (it breaks under small perturbations).',
                    hint: 'Think about what happens when you slightly modify \\(\\dot{r}\\) near the limit cycle. A semi-stable cycle has \\(\\dot{r}\\) tangent to zero from one side.',
                    solution: 'At a semi-stable limit cycle, \\(\\dot{r}\\) has a double zero (it touches zero without changing sign from one side). A small perturbation either splits this into two simple zeros (creating a stable and an unstable limit cycle) or eliminates it entirely. Thus semi-stable limit cycles are non-generic, analogous to saddle-node bifurcations for equilibria.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: The Van der Pol Oscillator
        // ================================================================
        {
            id: 'sec-van-der-pol',
            title: 'Van der Pol Oscillator',
            content: `
<h2>The Van der Pol Oscillator</h2>

<div class="env-block intuition">
    <div class="env-title">Self-Regulation Through Nonlinear Damping</div>
    <div class="env-body">
        <p>Balthasar van der Pol (1927) studied vacuum tube circuits and discovered a nonlinear oscillator that spontaneously settles into a periodic motion. The key insight: the damping coefficient is <em>state-dependent</em>. Small oscillations experience negative damping (energy injection), while large oscillations experience positive damping (energy dissipation). The system self-regulates to a unique amplitude.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">The Van der Pol Equation</div>
    <div class="env-body">
        <p>The Van der Pol oscillator is governed by:</p>
        \\[\\ddot{x} - \\mu(1 - x^2)\\dot{x} + x = 0, \\qquad \\mu > 0.\\]
        <p>As a first-order system with \\(y = \\dot{x}\\):</p>
        \\[\\dot{x} = y, \\qquad \\dot{y} = \\mu(1 - x^2)y - x.\\]
    </div>
</div>

<p>The damping term \\(-\\mu(1 - x^2)\\dot{x}\\) switches sign at \\(|x| = 1\\):</p>
<ul>
    <li>For \\(|x| < 1\\): the coefficient \\(\\mu(1-x^2) > 0\\) acts as <em>negative</em> damping, pumping energy into the system.</li>
    <li>For \\(|x| > 1\\): the coefficient becomes negative, providing <em>positive</em> damping that removes energy.</li>
</ul>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.2 (Van der Pol Limit Cycle)</div>
    <div class="env-body">
        <p>For every \\(\\mu > 0\\), the Van der Pol system has a unique limit cycle, and it is stable. The origin is the only equilibrium and it is unstable (an unstable focus for small \\(\\mu\\), an unstable node for large \\(\\mu\\)).</p>
    </div>
</div>

<h3>The Role of \\(\\mu\\)</h3>

<p>The parameter \\(\\mu\\) controls the strength of the nonlinearity:</p>
<ul>
    <li><strong>Small \\(\\mu\\)</strong> (\\(\\mu \\ll 1\\)): Nearly sinusoidal oscillations. The limit cycle is approximately circular with radius 2 in the \\((x, y)\\) plane.</li>
    <li><strong>Large \\(\\mu\\)</strong> (\\(\\mu \\gg 1\\)): <em>Relaxation oscillations</em>. The waveform develops sharp transitions and flat plateaus. The system alternates between slow drift along the cubic nullcline \\(y = \\frac{x^3}{3} - x\\) (in Li&eacute;nard coordinates) and fast jumps between branches.</li>
</ul>

<h3>Li&eacute;nard Form</h3>

<p>The substitution \\(w = y - \\mu(x^3/3 - x)\\) transforms the Van der Pol equation into the Li&eacute;nard plane:</p>
\\[\\dot{x} = w + \\mu\\left(x - \\frac{x^3}{3}\\right), \\qquad \\dot{w} = -\\frac{x}{\\mu}.\\]
<p>In this form, the cubic curve \\(w = 0\\) (equivalently \\(\\dot{x} = \\mu(x - x^3/3)\\)) is the <em>slow manifold</em>. Relaxation oscillations follow this cubic closely, with fast transitions near the fold points \\(x = \\pm 1\\).</p>

<div class="viz-placeholder" data-viz="viz-van-der-pol"></div>
<div class="viz-placeholder" data-viz="viz-relaxation"></div>
`,
            visualizations: [
                {
                    id: 'viz-van-der-pol',
                    title: 'Van der Pol Phase Portrait',
                    description: 'Adjust \\(\\mu\\) from 0.1 (nearly sinusoidal) to 4.0 (relaxation oscillations). Watch how the limit cycle shape changes as nonlinearity increases.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 480, scale: 50 });

                        var mu = 1.0;
                        VizEngine.createSlider(controls, '\u03BC', 0.1, 4.0, mu, 0.1, function(v) {
                            mu = v;
                        });

                        function rk4Step(x, y, dt) {
                            function fx(x, y) { return y; }
                            function fy(x, y) { return mu * (1 - x*x) * y - x; }
                            var k1x = fx(x,y), k1y = fy(x,y);
                            var k2x = fx(x+dt/2*k1x, y+dt/2*k1y), k2y = fy(x+dt/2*k1x, y+dt/2*k1y);
                            var k3x = fx(x+dt/2*k2x, y+dt/2*k2y), k3y = fy(x+dt/2*k2x, y+dt/2*k2y);
                            var k4x = fx(x+dt*k3x, y+dt*k3y), k4y = fy(x+dt*k3x, y+dt*k3y);
                            return [x+dt/6*(k1x+2*k2x+2*k3x+k4x), y+dt/6*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        // Precompute limit cycle
                        function computeLimitCycle() {
                            var px = 0.1, py = 0.1;
                            // Transient
                            for (var i = 0; i < 20000; i++) {
                                var n = rk4Step(px, py, 0.005);
                                px = n[0]; py = n[1];
                            }
                            var pts = [];
                            for (var i = 0; i < 8000; i++) {
                                pts.push([px, py]);
                                var n = rk4Step(px, py, 0.005);
                                px = n[0]; py = n[1];
                            }
                            return pts;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var ctx = viz.ctx;

                            // Draw vector field
                            for (var gx = -3; gx <= 3; gx += 0.7) {
                                for (var gy = -4; gy <= 4; gy += 0.9) {
                                    var dx = gy;
                                    var dy = mu * (1 - gx*gx) * gy - gx;
                                    var mag = Math.sqrt(dx*dx + dy*dy);
                                    if (mag < 0.01) continue;
                                    var sc = Math.min(0.3, 0.3 / Math.sqrt(mag));
                                    var sx = viz.toScreen(gx, gy);
                                    var ex = viz.toScreen(gx + dx*sc, gy + dy*sc);
                                    ctx.strokeStyle = viz.colors.text + '33';
                                    ctx.lineWidth = 0.8;
                                    ctx.beginPath();
                                    ctx.moveTo(sx[0], sx[1]);
                                    ctx.lineTo(ex[0], ex[1]);
                                    ctx.stroke();
                                }
                            }

                            // Limit cycle
                            var lc = computeLimitCycle();
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i < lc.length; i++) {
                                var sp = viz.toScreen(lc[i][0], lc[i][1]);
                                if (i === 0) ctx.moveTo(sp[0], sp[1]);
                                else ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.stroke();

                            // Trajectories spiraling in from outside
                            var outer = [[3.0, 0], [-3.0, 0]];
                            for (var s = 0; s < outer.length; s++) {
                                var px = outer[s][0], py = outer[s][1];
                                ctx.strokeStyle = viz.colors.teal + '88';
                                ctx.lineWidth = 1.2;
                                ctx.beginPath();
                                var first = true;
                                for (var i = 0; i < 5000; i++) {
                                    var sp = viz.toScreen(px, py);
                                    if (first) { ctx.moveTo(sp[0], sp[1]); first = false; }
                                    else ctx.lineTo(sp[0], sp[1]);
                                    var n = rk4Step(px, py, 0.005);
                                    px = n[0]; py = n[1];
                                }
                                ctx.stroke();
                            }

                            // Trajectory spiraling out from inside
                            var px = 0.1, py = 0.1;
                            ctx.strokeStyle = viz.colors.blue + '88';
                            ctx.lineWidth = 1.2;
                            ctx.beginPath();
                            var sp0 = viz.toScreen(px, py);
                            ctx.moveTo(sp0[0], sp0[1]);
                            for (var i = 0; i < 5000; i++) {
                                var n = rk4Step(px, py, 0.005);
                                px = n[0]; py = n[1];
                                var sp = viz.toScreen(px, py);
                                ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.stroke();

                            viz.drawPoint(0, 0, viz.colors.red, 'unstable', 4);

                            viz.screenText('\u03BC = ' + mu.toFixed(1), viz.width - 60, 25, viz.colors.white, 14);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                },
                {
                    id: 'viz-relaxation',
                    title: 'Relaxation Oscillations and the Cubic Nullcline',
                    description: 'For large \\(\\mu\\), the Van der Pol oscillator exhibits slow-fast dynamics. The trajectory follows the cubic nullcline (slow manifold) and makes fast jumps at the folds. Shown in Li\\u00e9nard coordinates.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 480, scale: 55 });

                        var mu = 3.0;
                        VizEngine.createSlider(controls, '\u03BC', 1.0, 6.0, mu, 0.1, function(v) {
                            mu = v;
                        });

                        function rk4Step(x, w, dt) {
                            // Lienard: dx/dt = w + mu*(x - x^3/3), dw/dt = -x/mu
                            function fx(x, w) { return w + mu*(x - x*x*x/3); }
                            function fw(x, w) { return -x / mu; }
                            var k1x = fx(x,w), k1w = fw(x,w);
                            var k2x = fx(x+dt/2*k1x, w+dt/2*k1w), k2w = fw(x+dt/2*k1x, w+dt/2*k1w);
                            var k3x = fx(x+dt/2*k2x, w+dt/2*k2w), k3w = fw(x+dt/2*k2x, w+dt/2*k2w);
                            var k4x = fx(x+dt*k3x, w+dt*k3w), k4w = fw(x+dt*k3x, w+dt*k3w);
                            return [x+dt/6*(k1x+2*k2x+2*k3x+k4x), w+dt/6*(k1w+2*k2w+2*k3w+k4w)];
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var ctx = viz.ctx;

                            // Draw the cubic nullcline w = -mu*(x - x^3/3) => w = mu*(x^3/3 - x)
                            // Actually dx/dt = 0 when w = -mu*(x - x^3/3) = mu*(x^3/3 - x)
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var first = true;
                            for (var xx = -3.5; xx <= 3.5; xx += 0.02) {
                                var ww = -mu * (xx - xx*xx*xx/3);
                                var sp = viz.toScreen(xx, ww);
                                if (sp[1] < -10 || sp[1] > viz.height + 10) { first = true; continue; }
                                if (first) { ctx.moveTo(sp[0], sp[1]); first = false; }
                                else ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.stroke();
                            viz.drawText('slow manifold', 2.2, 2.5, viz.colors.orange, 11);

                            // Draw fold points at x = +/-1
                            var w1 = -mu*(1 - 1/3);
                            var w2 = -mu*(-1 + 1/3);
                            viz.drawPoint(1, w1, viz.colors.orange, 'fold', 4);
                            viz.drawPoint(-1, w2, viz.colors.orange, 'fold', 4);

                            // Compute and draw limit cycle
                            var px = 0.1, pw = 0.1;
                            for (var i = 0; i < 40000; i++) {
                                var n = rk4Step(px, pw, 0.003);
                                px = n[0]; pw = n[1];
                            }
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            first = true;
                            for (var i = 0; i < 15000; i++) {
                                var sp = viz.toScreen(px, pw);
                                if (first) { ctx.moveTo(sp[0], sp[1]); first = false; }
                                else ctx.lineTo(sp[0], sp[1]);
                                var n = rk4Step(px, pw, 0.003);
                                px = n[0]; pw = n[1];
                            }
                            ctx.stroke();

                            // Mark slow and fast segments
                            viz.screenText('SLOW', viz.width/2 + 60, viz.height/2 - 80, viz.colors.teal, 10);
                            viz.screenText('FAST', viz.width/2 + 90, viz.height/2, viz.colors.red, 10);

                            viz.drawPoint(0, 0, viz.colors.red, null, 4);

                            viz.screenText('\u03BC = ' + mu.toFixed(1) + ' (Li\u00e9nard plane)', viz.width/2, viz.height - 16, viz.colors.text, 11);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Linearize the Van der Pol system at the origin and show that the origin is an unstable spiral for \\(0 < \\mu < 2\\) and an unstable node for \\(\\mu \\geq 2\\).',
                    hint: 'The Jacobian at the origin is \\(\\begin{pmatrix} 0 & 1 \\\\ -1 & \\mu \\end{pmatrix}\\). Find its eigenvalues.',
                    solution: 'The Jacobian at \\((0,0)\\) is \\(J = \\begin{pmatrix} 0 & 1 \\\\ -1 & \\mu \\end{pmatrix}\\). Eigenvalues: \\(\\lambda = \\frac{\\mu \\pm \\sqrt{\\mu^2 - 4}}{2}\\). For \\(0 < \\mu < 2\\), the discriminant is negative, giving complex eigenvalues with positive real part \\(\\mu/2 > 0\\): an unstable spiral. For \\(\\mu \\geq 2\\), both eigenvalues are real and positive: an unstable node.'
                },
                {
                    question: 'For the Van der Pol oscillator with \\(\\mu = 0\\), what does the phase portrait look like? Why is \\(\\mu > 0\\) essential for a limit cycle?',
                    hint: 'When \\(\\mu = 0\\), the equation becomes \\(\\ddot{x} + x = 0\\).',
                    solution: 'For \\(\\mu = 0\\), the system is a simple harmonic oscillator \\(\\ddot{x} + x = 0\\) with center at the origin. All orbits are closed (concentric ellipses), none is isolated. There is no limit cycle. The nonlinearity \\(\\mu > 0\\) is essential to break the degeneracy and create an isolated attracting orbit.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: The Poincaré-Bendixson Theorem
        // ================================================================
        {
            id: 'sec-poincare-bendixson',
            title: 'Poincaré-Bendixson Theorem',
            content: `
<h2>The Poincar&eacute;-Bendixson Theorem</h2>

<div class="env-block intuition">
    <div class="env-title">Trapping and Topology</div>
    <div class="env-body">
        <p>In three or more dimensions, a trajectory in a bounded region can wander forever without settling on an equilibrium or a periodic orbit (think of chaotic motion on a strange attractor). In the plane, topology is more restrictive. The Jordan Curve Theorem forces trajectories to be more orderly: if a trajectory is trapped in a bounded region with no equilibria, it <em>must</em> approach a periodic orbit. This is the content of the Poincar&eacute;-Bendixson theorem, one of the deepest results in planar dynamical systems.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.3 (Poincar&eacute;-Bendixson)</div>
    <div class="env-body">
        <p>Let \\(R\\) be a closed, bounded region in the plane, and let \\(\\dot{\\mathbf{x}} = \\mathbf{f}(\\mathbf{x})\\) be a continuously differentiable vector field. Suppose:</p>
        <ol>
            <li>There exists a trajectory \\(\\gamma\\) that remains in \\(R\\) for all \\(t \\geq t_0\\).</li>
            <li>\\(R\\) contains no equilibrium points.</li>
        </ol>
        <p>Then \\(\\gamma\\) approaches a closed orbit (a limit cycle) contained in \\(R\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">The General Version</div>
    <div class="env-body">
        <p>If \\(R\\) contains equilibria, the theorem still provides information: the \\(\\omega\\)-limit set of \\(\\gamma\\) is either an equilibrium, a periodic orbit, or a connected union of equilibria and trajectories connecting them (a heteroclinic/homoclinic cycle). In practice, one checks for the absence of equilibria in \\(R\\) to conclude that a periodic orbit exists.</p>
    </div>
</div>

<h3>Constructing a Trapping Region</h3>

<p>The main practical challenge is to find a suitable trapping region \\(R\\). A common strategy is to construct an <strong>annular trapping region</strong>: find two closed curves \\(C_{\\text{inner}}\\) and \\(C_{\\text{outer}}\\) such that:</p>
<ul>
    <li>On \\(C_{\\text{outer}}\\), the flow points inward.</li>
    <li>On \\(C_{\\text{inner}}\\), the flow points outward.</li>
    <li>The annular region between them contains no equilibria.</li>
</ul>

<div class="env-block example">
    <div class="env-title">Example: Proving the Van der Pol Limit Cycle</div>
    <div class="env-body">
        <p>For the Van der Pol system, one can verify:</p>
        <ol>
            <li>The origin is the only equilibrium, and it is unstable (trajectories move outward near it), so the inner boundary can be taken as a small circle around the origin.</li>
            <li>For a sufficiently large circle \\(x^2 + y^2 = R^2\\), the energy \\(V = \\frac{1}{2}(x^2 + y^2)\\) satisfies \\(\\dot{V} < 0\\), so trajectories point inward on the outer boundary.</li>
            <li>The annular region between these circles contains no equilibria.</li>
        </ol>
        <p>By Poincar&eacute;-Bendixson, there exists at least one limit cycle in the annulus. (Uniqueness requires additional analysis via Li&eacute;nard theory.)</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Only in \\(\\mathbb{R}^2\\)!</div>
    <div class="env-body">
        <p>The Poincar&eacute;-Bendixson theorem is fundamentally a 2D result. In \\(\\mathbb{R}^3\\) and higher dimensions, bounded trajectories can be chaotic. This is why the Lorenz attractor (a 3D system) can exist, and why chaos is impossible in planar autonomous systems.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-poincare-bendixson"></div>
`,
            visualizations: [
                {
                    id: 'viz-poincare-bendixson',
                    title: 'Trapping Annulus for Poincaré-Bendixson',
                    description: 'A trapping region (blue annulus) for the system \\(\\dot{r}=r(1-r), \\; \\dot{\\theta}=1\\). On the inner boundary the flow points outward; on the outer boundary it points inward. Any trajectory entering the annulus is trapped and must approach the limit cycle.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 480, scale: 80 });

                        var rInner = 0.4;
                        var rOuter = 1.8;

                        VizEngine.createSlider(controls, 'r_inner', 0.1, 0.9, rInner, 0.05, function(v) { rInner = v; });
                        VizEngine.createSlider(controls, 'r_outer', 1.1, 2.5, rOuter, 0.05, function(v) { rOuter = v; });

                        function rk4Step(x, y, dt) {
                            function fx(x, y) {
                                var r2 = x*x + y*y;
                                return x - y - x * r2;
                            }
                            function fy(x, y) {
                                var r2 = x*x + y*y;
                                return x + y - y * r2;
                            }
                            var k1x = fx(x,y), k1y = fy(x,y);
                            var k2x = fx(x+dt/2*k1x, y+dt/2*k1y), k2y = fy(x+dt/2*k1x, y+dt/2*k1y);
                            var k3x = fx(x+dt/2*k2x, y+dt/2*k2y), k3y = fy(x+dt/2*k2x, y+dt/2*k2y);
                            var k4x = fx(x+dt*k3x, y+dt*k3y), k4y = fy(x+dt*k3x, y+dt*k3y);
                            return [x+dt/6*(k1x+2*k2x+2*k3x+k4x), y+dt/6*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var ctx = viz.ctx;

                            // Draw annulus
                            var sc = viz.toScreen(0, 0);
                            ctx.save();
                            ctx.beginPath();
                            ctx.arc(sc[0], sc[1], rOuter * viz.scale, 0, Math.PI * 2);
                            ctx.arc(sc[0], sc[1], rInner * viz.scale, 0, Math.PI * 2, true);
                            ctx.closePath();
                            ctx.fillStyle = viz.colors.blue + '15';
                            ctx.fill();
                            ctx.restore();

                            // Inner boundary
                            ctx.strokeStyle = viz.colors.blue + 'aa';
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.arc(sc[0], sc[1], rInner * viz.scale, 0, Math.PI * 2);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Outer boundary
                            ctx.strokeStyle = viz.colors.blue + 'aa';
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.arc(sc[0], sc[1], rOuter * viz.scale, 0, Math.PI * 2);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Limit cycle
                            viz.drawCircle(0, 0, 1, null, viz.colors.yellow + 'cc', 2.5);

                            // Draw flow arrows on boundaries
                            var nArrows = 12;
                            for (var i = 0; i < nArrows; i++) {
                                var angle = 2 * Math.PI * i / nArrows;
                                var cos = Math.cos(angle), sin = Math.sin(angle);

                                // Inner: flow points outward (rdot > 0)
                                var xi = rInner * cos, yi = rInner * sin;
                                var rdotI = rInner * (1 - rInner);
                                var arrowLen = 0.15 * Math.sign(rdotI);
                                viz.drawVector(xi, yi, xi + arrowLen * cos, yi + arrowLen * sin, viz.colors.green, null, 1.5);

                                // Outer: flow points inward (rdot < 0)
                                var xo = rOuter * cos, yo = rOuter * sin;
                                var rdotO = rOuter * (1 - rOuter);
                                var arrowLenO = 0.15 * Math.sign(rdotO);
                                viz.drawVector(xo, yo, xo + arrowLenO * cos, yo + arrowLenO * sin, viz.colors.red, null, 1.5);
                            }

                            // Draw one trapped trajectory
                            var px = rInner * 1.1, py = 0.15;
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            var sp0 = viz.toScreen(px, py);
                            ctx.moveTo(sp0[0], sp0[1]);
                            for (var i = 0; i < 3000; i++) {
                                var n = rk4Step(px, py, 0.008);
                                px = n[0]; py = n[1];
                                var sp = viz.toScreen(px, py);
                                ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.stroke();

                            viz.drawText('trapping region', 0, rOuter + 0.2, viz.colors.blue, 11);
                            viz.drawText('outward', rInner + 0.25, 0.15, viz.colors.green, 10);
                            viz.drawText('inward', rOuter + 0.15, 0.15, viz.colors.red, 10);

                            viz.drawPoint(0, 0, viz.colors.red, null, 3);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the system \\(\\dot{x} = x - y - x(x^2 + y^2), \\; \\dot{y} = x + y - y(x^2 + y^2)\\) satisfies the hypotheses of the Poincar\\u00e9-Bendixson theorem on the annulus \\(0.5 \\leq r \\leq 1.5\\).',
                    hint: 'Compute \\(\\dot{r}\\) using \\(r\\dot{r} = x\\dot{x} + y\\dot{y}\\). Show \\(\\dot{r} > 0\\) at \\(r = 0.5\\) and \\(\\dot{r} < 0\\) at \\(r = 1.5\\). Check that no equilibrium lies in the annulus.',
                    solution: '\\(r\\dot{r} = x(x - y - x(x^2+y^2)) + y(x + y - y(x^2+y^2)) = x^2 + y^2 - (x^2+y^2)^2 = r^2 - r^4\\). So \\(\\dot{r} = r - r^3 = r(1-r^2)\\). At \\(r = 0.5\\): \\(\\dot{r} = 0.5(1-0.25) = 0.375 > 0\\). At \\(r = 1.5\\): \\(\\dot{r} = 1.5(1-2.25) = -1.875 < 0\\). The only equilibrium is the origin (\\(r=0\\)), which is outside the annulus. By Poincar\\u00e9-Bendixson, there is a limit cycle in the annulus.'
                },
                {
                    question: 'Why does the Poincar\\u00e9-Bendixson theorem fail in \\(\\mathbb{R}^3\\)? Give a specific counterexample.',
                    hint: 'Think of the Lorenz system or any system with a strange attractor.',
                    solution: 'In \\(\\mathbb{R}^3\\), a trajectory confined to a bounded region without equilibria need not approach a periodic orbit: it can wander chaotically. The Lorenz system \\(\\dot{x} = 10(y-x), \\; \\dot{y} = 28x - y - xz, \\; \\dot{z} = xy - 8z/3\\) has a bounded invariant set (the Lorenz attractor) that is neither an equilibrium nor a periodic orbit. The Jordan Curve Theorem, which is the topological engine behind Poincar\\u00e9-Bendixson, does not generalize to higher dimensions.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Dulac's Criterion (Bendixson Negative Criterion)
        // ================================================================
        {
            id: 'sec-dulac',
            title: "Dulac's Criterion",
            content: `
<h2>Ruling Out Limit Cycles: Dulac's Criterion</h2>

<div class="env-block intuition">
    <div class="env-title">Using Divergence to Forbid Closed Orbits</div>
    <div class="env-body">
        <p>The Poincar&eacute;-Bendixson theorem tells us when limit cycles <em>must</em> exist. But how do we prove that limit cycles <em>cannot</em> exist? The key tool is the divergence of the vector field, combined with Green's theorem. If the divergence does not change sign, no closed orbit can exist in that region.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.4 (Bendixson's Criterion)</div>
    <div class="env-body">
        <p>Let \\(\\dot{x} = f(x, y), \\; \\dot{y} = g(x, y)\\) be a \\(C^1\\) system on a simply connected domain \\(D \\subseteq \\mathbb{R}^2\\). If the divergence</p>
        \\[\\nabla \\cdot \\mathbf{F} = \\frac{\\partial f}{\\partial x} + \\frac{\\partial g}{\\partial y}\\]
        <p>is not identically zero and does not change sign in \\(D\\), then there are no closed orbits in \\(D\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Suppose for contradiction that \\(\\Gamma\\) is a closed orbit in \\(D\\), enclosing a region \\(R\\). By Green's theorem:</p>
        \\[\\oint_\\Gamma (f \\, dy - g \\, dx) = \\iint_R \\left(\\frac{\\partial f}{\\partial x} + \\frac{\\partial g}{\\partial y}\\right) dA.\\]
        <p>But on \\(\\Gamma\\), the flow is tangent: \\(dx = f \\, dt, \\; dy = g \\, dt\\). So the left side becomes:</p>
        \\[\\oint_\\Gamma (fg - gf) \\, dt = 0.\\]
        <p>The right side is a double integral of a function that is either everywhere positive or everywhere negative (by hypothesis). A non-zero integral of a sign-definite function over a region of positive area cannot be zero. Contradiction.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.5 (Dulac's Criterion, Generalization)</div>
    <div class="env-body">
        <p>If there exists a \\(C^1\\) function \\(B(x,y)\\) (a <strong>Dulac function</strong>) such that \\(\\nabla \\cdot (B\\mathbf{F}) = \\frac{\\partial(Bf)}{\\partial x} + \\frac{\\partial(Bg)}{\\partial y}\\) does not change sign and is not identically zero on a simply connected domain \\(D\\), then there are no closed orbits in \\(D\\).</p>
    </div>
</div>

<p>Dulac's criterion generalizes Bendixson's by multiplying the vector field by a "weight" function \\(B\\). A clever choice of \\(B\\) can make the divergence sign-definite even when the original divergence changes sign.</p>

<div class="env-block example">
    <div class="env-title">Example: Glycolysis Model</div>
    <div class="env-body">
        <p>Consider \\(\\dot{x} = -x + ay + x^2 y, \\; \\dot{y} = b - ay - x^2 y\\) where \\(a, b > 0\\). The divergence is:</p>
        \\[\\nabla \\cdot \\mathbf{F} = -1 + 2xy + (-a - x^2) = -(1 + a) + 2xy - x^2.\\]
        <p>This can change sign. However, with Dulac function \\(B = 1\\), the divergence in the first quadrant where \\(x, y > 0\\) needs more careful analysis, and other choices of \\(B\\) may be needed.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: A Simple Application</div>
    <div class="env-body">
        <p>For \\(\\dot{x} = y, \\; \\dot{y} = -x - y + x^2\\), the divergence is \\(\\frac{\\partial}{\\partial x}(y) + \\frac{\\partial}{\\partial y}(-x - y + x^2) = 0 + (-1) = -1 < 0\\) everywhere. By Bendixson's criterion, there are no closed orbits in any simply connected region (hence none at all in \\(\\mathbb{R}^2\\)).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-dulac"></div>
`,
            visualizations: [
                {
                    id: 'viz-dulac',
                    title: 'Divergence Heatmap',
                    description: 'The divergence \\(\\nabla \\cdot \\mathbf{F}\\) of a planar vector field. When the divergence is everywhere negative (blue) or everywhere positive (red), Bendixson\\'s criterion guarantees no closed orbits exist. Toggle between systems to see sign-definite vs sign-changing divergence.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 480, scale: 50 });

                        var systemIdx = 0;
                        var systems = [
                            {
                                name: 'No limit cycles (div < 0)',
                                f: function(x, y) { return y; },
                                g: function(x, y) { return -x - y + x*x; },
                                div: function(x, y) { return -1; }
                            },
                            {
                                name: 'Has limit cycle (div changes sign)',
                                f: function(x, y) { return x - y - x*(x*x+y*y); },
                                g: function(x, y) { return x + y - y*(x*x+y*y); },
                                div: function(x, y) { return 2 - 4*(x*x+y*y); }
                            },
                            {
                                name: 'Gradient system (div < 0)',
                                f: function(x, y) { return -2*x; },
                                g: function(x, y) { return -4*y; },
                                div: function(x, y) { return -6; }
                            }
                        ];

                        VizEngine.createButton(controls, 'Next System', function() {
                            systemIdx = (systemIdx + 1) % systems.length;
                        });

                        function draw() {
                            var sys = systems[systemIdx];

                            // Draw divergence heatmap
                            var xRange = [-3.5, 3.5];
                            var yRange = [-3.5, 3.5];
                            viz.drawHeatmap(function(x, y) {
                                return sys.div(x, y);
                            }, xRange, yRange, 'coolwarm');

                            viz.drawAxes();

                            var ctx = viz.ctx;

                            // Overlay vector field
                            for (var gx = -3; gx <= 3; gx += 0.8) {
                                for (var gy = -3; gy <= 3; gy += 0.8) {
                                    var dx = sys.f(gx, gy);
                                    var dy = sys.g(gx, gy);
                                    var mag = Math.sqrt(dx*dx + dy*dy);
                                    if (mag < 0.01) continue;
                                    var sc = Math.min(0.3, 0.5 / Math.sqrt(mag));
                                    var sp = viz.toScreen(gx, gy);
                                    var ep = viz.toScreen(gx + dx*sc, gy + dy*sc);
                                    ctx.strokeStyle = '#ffffffaa';
                                    ctx.lineWidth = 1;
                                    ctx.beginPath();
                                    ctx.moveTo(sp[0], sp[1]);
                                    ctx.lineTo(ep[0], ep[1]);
                                    ctx.stroke();
                                }
                            }

                            // Labels
                            ctx.fillStyle = '#000000aa';
                            ctx.fillRect(0, 0, viz.width, 36);
                            viz.screenText(sys.name, viz.width/2, 18, viz.colors.white, 13);

                            // Color legend
                            ctx.fillStyle = '#000000aa';
                            ctx.fillRect(0, viz.height - 30, viz.width, 30);
                            viz.screenText('Blue: div < 0 (contracting)    Red: div > 0 (expanding)', viz.width/2, viz.height - 14, viz.colors.text, 10);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use Bendixson\'s criterion to show that \\(\\dot{x} = -y + x\\sin(x), \\; \\dot{y} = x + y\\cos(y)\\) has no closed orbits when restricted to \\(\\{(x,y) : |x| < \\pi/2, |y| < \\pi/2\\}\\).',
                    hint: 'Compute \\(\\frac{\\partial f}{\\partial x} + \\frac{\\partial g}{\\partial y}\\) and check its sign on the given domain.',
                    solution: '\\(\\frac{\\partial f}{\\partial x} = \\sin(x) + x\\cos(x)\\), \\(\\frac{\\partial g}{\\partial y} = \\cos(y) - y\\sin(y)\\). The divergence is \\(\\sin(x) + x\\cos(x) + \\cos(y) - y\\sin(y)\\). On \\(|x| < \\pi/2\\) and \\(|y| < \\pi/2\\): \\(\\cos(x) > 0\\) and \\(\\cos(y) > 0\\). Note \\(\\sin(x) + x\\cos(x) = \\frac{d}{dx}(x\\sin(x))\\) and the function \\(x\\sin(x) > 0\\) for \\(0 < |x| < \\pi\\). Together with \\(\\cos(y) - y\\sin(y) = \\frac{d}{dy}(y\\cos(y))\\) which is positive on this domain, the divergence is positive. By Bendixson, no closed orbits exist.'
                },
                {
                    question: 'For the system \\(\\dot{x} = x(2 - x - y), \\; \\dot{y} = y(4x - x^2 - 3)\\) in the first quadrant, try the Dulac function \\(B(x,y) = \\frac{1}{xy}\\) and determine what you can conclude.',
                    hint: 'Compute \\(\\frac{\\partial(Bf)}{\\partial x} + \\frac{\\partial(Bg)}{\\partial y}\\) where \\(Bf = \\frac{2-x-y}{y}\\) and \\(Bg = \\frac{4x-x^2-3}{x}\\).',
                    solution: '\\(Bf = \\frac{2-x-y}{y}\\) so \\(\\frac{\\partial(Bf)}{\\partial x} = \\frac{-1}{y}\\). \\(Bg = \\frac{4x-x^2-3}{x} = 4 - x - 3/x\\) so \\(\\frac{\\partial(Bg)}{\\partial y} = 0\\). Thus \\(\\nabla \\cdot (B\\mathbf{F}) = -1/y < 0\\) for \\(y > 0\\). By Dulac\'s criterion, there are no closed orbits in the open first quadrant \\(\\{x > 0, y > 0\\}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge to Bifurcation Theory
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge: From Cycles to Bifurcations',
            content: `
<h2>From Limit Cycles to Bifurcation Theory</h2>

<div class="env-block intuition">
    <div class="env-title">Limit Cycles Are Born and Die</div>
    <div class="env-body">
        <p>We have developed tools for proving that limit cycles exist (Poincar&eacute;-Bendixson) and tools for proving they do not (Dulac/Bendixson). A natural next question: as a parameter varies, when do limit cycles appear or disappear? This is the domain of <strong>bifurcation theory</strong>, the subject of Chapter 18.</p>
    </div>
</div>

<h3>The Poincar&eacute; Map</h3>

<p>The <strong>Poincar&eacute; (first return) map</strong> is a fundamental tool for analyzing limit cycles quantitatively. Choose a cross-section \\(\\Sigma\\) (a line segment) transverse to the flow, and define \\(P: \\Sigma \\to \\Sigma\\) by following trajectories from one crossing of \\(\\Sigma\\) to the next.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Poincar&eacute; Map)</div>
    <div class="env-body">
        <p>Let \\(\\Sigma\\) be a local cross-section transverse to the flow of \\(\\dot{\\mathbf{x}} = \\mathbf{f}(\\mathbf{x})\\), parameterized by a coordinate \\(s\\). The <strong>Poincar&eacute; map</strong> \\(P(s)\\) maps the point where a trajectory hits \\(\\Sigma\\) to the point where it next hits \\(\\Sigma\\).</p>
        <p>A limit cycle corresponds to a fixed point \\(s^*\\) of \\(P\\): \\(P(s^*) = s^*\\). The limit cycle is:</p>
        <ul>
            <li><strong>Stable</strong> if \\(|P'(s^*)| < 1\\).</li>
            <li><strong>Unstable</strong> if \\(|P'(s^*)| > 1\\).</li>
        </ul>
    </div>
</div>

<p>The Poincar&eacute; map reduces the study of a periodic orbit (a continuous-time object) to the study of a fixed point of a discrete map. This dimension reduction is extremely powerful.</p>

<h3>How Limit Cycles Bifurcate</h3>

<p>The most common scenarios for the birth of a limit cycle are:</p>

<div class="env-block definition">
    <div class="env-title">Hopf Bifurcation (Preview)</div>
    <div class="env-body">
        <p>As a parameter \\(\\mu\\) passes through a critical value, a pair of complex conjugate eigenvalues of an equilibrium crosses the imaginary axis. The equilibrium changes from stable to unstable (or vice versa), and a limit cycle is born (or destroyed). This is the <strong>Hopf bifurcation</strong>, the most important mechanism for the onset of oscillations.</p>
        <ul>
            <li><strong>Supercritical Hopf:</strong> A stable limit cycle emerges from a destabilized equilibrium. The cycle grows smoothly from zero amplitude.</li>
            <li><strong>Subcritical Hopf:</strong> An unstable limit cycle shrinks to zero as it is absorbed into the equilibrium, which becomes stable. This can cause abrupt transitions.</li>
        </ul>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Other Bifurcation Mechanisms</div>
    <div class="env-body">
        <p>Limit cycles can also appear through:</p>
        <ul>
            <li><strong>Saddle-node bifurcation of cycles:</strong> A stable and unstable limit cycle collide and annihilate (analogous to the saddle-node bifurcation for equilibria).</li>
            <li><strong>Infinite-period (homoclinic) bifurcation:</strong> A limit cycle's period grows to infinity as it approaches a homoclinic orbit (a trajectory that connects a saddle point to itself).</li>
        </ul>
        <p>We develop these ideas systematically in Chapter 18.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-poincare-map"></div>
`,
            visualizations: [
                {
                    id: 'viz-poincare-map',
                    title: 'Poincaré Return Map',
                    description: 'The Poincaré map sends each point on a cross-section to its first return. For the system \\(\\dot{r}=r(1-r), \\; \\dot{\\theta}=1\\), the cross-section is the positive \\(x\\)-axis. The fixed point \\(r^*=1\\) of the map corresponds to the limit cycle. The cobweb diagram on the right shows convergence.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 480,
                            originX: 0, originY: 0, scale: 1
                        });

                        var r0 = 0.3;
                        VizEngine.createSlider(controls, 'r\u2080', 0.05, 2.5, r0, 0.05, function(v) { r0 = v; });

                        function poincareMap(r) {
                            // For rdot = r(1-r), thetadot = 1, we integrate for one full turn (theta from 0 to 2pi)
                            var rr = r;
                            var dt = 0.002;
                            var steps = Math.round(2 * Math.PI / dt);
                            for (var i = 0; i < steps; i++) {
                                var k1 = rr * (1 - rr);
                                var k2 = (rr + dt/2*k1) * (1 - (rr + dt/2*k1));
                                var k3 = (rr + dt/2*k2) * (1 - (rr + dt/2*k2));
                                var k4 = (rr + dt*k3) * (1 - (rr + dt*k3));
                                rr = rr + dt/6*(k1 + 2*k2 + 2*k3 + k4);
                                if (rr < 1e-6) rr = 1e-6;
                                if (rr > 10) return 10;
                            }
                            return rr;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Left panel: phase portrait
                            var leftW = 240;
                            var centerX = 120, centerY = 240;
                            var pscale = 80;

                            // Draw limit cycle
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(centerX, centerY, pscale, 0, Math.PI * 2);
                            ctx.stroke();

                            // Draw cross-section (positive x-axis)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(centerX + 10, centerY);
                            ctx.lineTo(centerX + pscale * 2.2, centerY);
                            ctx.stroke();
                            viz.screenText('\u03A3', centerX + pscale * 2.2 + 10, centerY, viz.colors.blue, 12);

                            // Simulate trajectory from r0
                            var rr = r0;
                            var theta = 0;
                            var dt = 0.005;
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            var sx = centerX + rr * pscale * Math.cos(theta);
                            var sy = centerY - rr * pscale * Math.sin(theta);
                            ctx.moveTo(sx, sy);

                            var crossings = [r0];
                            var prevTheta = 0;

                            for (var i = 0; i < 20000; i++) {
                                var rdot = rr * (1 - rr);
                                rr += dt * rdot;
                                theta += dt;
                                if (rr < 1e-6) break;
                                if (rr > 3) break;

                                sx = centerX + rr * pscale * Math.cos(theta);
                                sy = centerY - rr * pscale * Math.sin(theta);
                                ctx.lineTo(sx, sy);

                                // Check for crossing of theta = 2*pi*n
                                if (theta - prevTheta >= 2 * Math.PI) {
                                    crossings.push(rr);
                                    prevTheta = theta;
                                    if (crossings.length >= 10) break;
                                }
                            }
                            ctx.stroke();

                            // Mark start
                            var sx0 = centerX + r0 * pscale;
                            ctx.fillStyle = viz.colors.green;
                            ctx.beginPath();
                            ctx.arc(sx0, centerY, 5, 0, Math.PI * 2);
                            ctx.fill();

                            // Right panel: cobweb diagram of Poincare map
                            var rPanelL = 280;
                            var rPanelR = 540;
                            var rPanelT = 40;
                            var rPanelB = 440;
                            var rPanelW = rPanelR - rPanelL;
                            var rPanelH = rPanelB - rPanelT;
                            var rMax = 2.5;

                            // Background
                            ctx.fillStyle = '#0e0e25';
                            ctx.fillRect(rPanelL - 5, rPanelT - 5, rPanelW + 10, rPanelH + 40);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(rPanelL, rPanelB);
                            ctx.lineTo(rPanelR, rPanelB);
                            ctx.moveTo(rPanelL, rPanelB);
                            ctx.lineTo(rPanelL, rPanelT);
                            ctx.stroke();

                            function toPanel(r, pr) {
                                return [rPanelL + (r / rMax) * rPanelW, rPanelB - (pr / rMax) * rPanelH];
                            }

                            // Identity line
                            ctx.strokeStyle = viz.colors.text + '66';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            var idS = toPanel(0, 0);
                            var idE = toPanel(rMax, rMax);
                            ctx.moveTo(idS[0], idS[1]);
                            ctx.lineTo(idE[0], idE[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Poincare map curve
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var first = true;
                            for (var rr = 0.05; rr <= rMax; rr += 0.02) {
                                var pr = poincareMap(rr);
                                var pp = toPanel(rr, pr);
                                if (first) { ctx.moveTo(pp[0], pp[1]); first = false; }
                                else ctx.lineTo(pp[0], pp[1]);
                            }
                            ctx.stroke();

                            // Cobweb
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            var cr = r0;
                            var cp = toPanel(cr, 0);
                            ctx.moveTo(cp[0], cp[1]);
                            for (var i = 0; i < 8; i++) {
                                var pr = poincareMap(cr);
                                var p1 = toPanel(cr, pr);
                                ctx.lineTo(p1[0], p1[1]);
                                var p2 = toPanel(pr, pr);
                                ctx.lineTo(p2[0], p2[1]);
                                cr = pr;
                            }
                            ctx.stroke();

                            // Fixed point
                            var fp = toPanel(1, 1);
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.beginPath();
                            ctx.arc(fp[0], fp[1], 5, 0, Math.PI * 2);
                            ctx.fill();

                            // Labels
                            viz.screenText('Phase portrait', centerX, 20, viz.colors.white, 12);
                            viz.screenText('Poincar\u00e9 return map', (rPanelL + rPanelR)/2, 20, viz.colors.white, 12);
                            viz.screenText('r\u2099', (rPanelL + rPanelR)/2, rPanelB + 18, viz.colors.text, 11);
                            viz.screenText('P(r\u2099)', rPanelL - 3, (rPanelT + rPanelB)/2, viz.colors.text, 11, 'right');
                            viz.screenText('r* = 1', fp[0] + 12, fp[1] - 12, viz.colors.yellow, 10);
                            viz.screenText('P(r)', rPanelR - 20, rPanelT + 15, viz.colors.orange, 10);
                            viz.screenText('r = r', rPanelR - 8, idE[1] + 15, viz.colors.text, 10);

                            viz.screenText('r\u2080 = ' + r0.toFixed(2), viz.width/2, viz.height - 16, viz.colors.green, 11);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the system \\(\\dot{r} = r(1-r), \\; \\dot{\\theta} = 1\\), derive the Poincar\\u00e9 map analytically on the cross-section \\(\\theta = 0\\) (positive \\(x\\)-axis).',
                    hint: 'The \\(r\\)-equation \\(\\dot{r} = r(1-r)\\) is a logistic equation. Solve it with initial condition \\(r(0) = r_0\\), then evaluate at \\(t = 2\\pi\\).',
                    solution: 'The logistic ODE \\(\\dot{r} = r(1-r)\\) has solution \\(r(t) = \\frac{r_0 e^t}{1 - r_0 + r_0 e^t}\\). The Poincar\\u00e9 map (one full revolution, \\(t = 2\\pi\\)) is \\(P(r_0) = \\frac{r_0 e^{2\\pi}}{1 - r_0 + r_0 e^{2\\pi}}\\). Setting \\(P(r_0) = r_0\\) gives \\(r_0 = 1\\), confirming the limit cycle. And \\(P\'(1) = e^{-2\\pi} < 1\\), confirming stability.'
                },
                {
                    question: 'Explain the connection between the Hopf bifurcation and the Van der Pol oscillator. At what value of \\(\\mu\\) does the bifurcation occur?',
                    hint: 'Check the eigenvalues of the Jacobian at the origin as a function of \\(\\mu\\). When do they cross the imaginary axis?',
                    solution: 'The Jacobian at the origin has eigenvalues \\(\\lambda = \\frac{\\mu \\pm \\sqrt{\\mu^2 - 4}}{2}\\). At \\(\\mu = 0\\), the eigenvalues are \\(\\pm i\\) (purely imaginary). For \\(\\mu > 0\\), the real part is \\(\\mu/2 > 0\\) (unstable). So the Hopf bifurcation occurs at \\(\\mu = 0\\): as \\(\\mu\\) increases through 0, the origin becomes unstable and a stable limit cycle is born. It is a supercritical Hopf bifurcation because the limit cycle is stable.'
                },
                {
                    question: 'Consider the system \\(\\dot{r} = \\mu r + r^3 - r^5, \\; \\dot{\\theta} = 1\\). For what values of \\(\\mu\\) does a limit cycle exist? What happens at the transitions?',
                    hint: 'Set \\(\\dot{r} = 0\\) and solve \\(\\mu + r^2 - r^4 = 0\\) (a quadratic in \\(u = r^2\\)). Analyze the bifurcation diagram.',
                    solution: 'Setting \\(\\dot{r} = 0\\): \\(r(\\mu + r^2 - r^4) = 0\\). For \\(r > 0\\): \\(r^4 - r^2 - \\mu = 0\\). Let \\(u = r^2\\): \\(u^2 - u - \\mu = 0\\) gives \\(u = \\frac{1 \\pm \\sqrt{1 + 4\\mu}}{2}\\). For \\(\\mu > 0\\): one positive root, one limit cycle. At \\(\\mu = 0\\): the limit cycle shrinks to the origin (Hopf). For \\(-1/4 < \\mu < 0\\): two positive roots, giving two limit cycles (inner unstable, outer stable). At \\(\\mu = -1/4\\): the two cycles merge (saddle-node of cycles). For \\(\\mu < -1/4\\): no limit cycles.'
                }
            ]
        }
    ]
});
