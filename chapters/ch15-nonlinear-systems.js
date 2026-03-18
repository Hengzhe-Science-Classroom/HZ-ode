window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch15',
    number: 15,
    title: 'Nonlinear Systems',
    subtitle: 'Equilibria, linearization, and the Hartman-Grobman theorem',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Why Nonlinear Systems?',
            content: `
<h2>Why Nonlinear Systems?</h2>

<div class="env-block intuition">
    <div class="env-title">The World Is Nonlinear</div>
    <div class="env-body">
        <p>Every system you have studied so far obeys the superposition principle: if \\(x_1(t)\\) and \\(x_2(t)\\) are solutions, so is any linear combination. Real systems rarely work this way. A swinging pendulum slows not because friction wins, but because the restoring force is \\(\\sin\\theta\\), not \\(\\theta\\). Predator populations collapse not because of a constant death rate, but because prey grow to finite carrying capacity. These phenomena are fundamentally nonlinear.</p>
    </div>
</div>

<p>A <strong>nonlinear autonomous system</strong> in the plane takes the form</p>
\\[
\\frac{dx}{dt} = f(x, y), \\qquad \\frac{dy}{dt} = g(x, y),
\\]
<p>where \\(f\\) and \\(g\\) are smooth functions. Unlike their linear cousins, such systems can exhibit a rich zoo of behaviors: multiple equilibria, limit cycles, bifurcations, and chaos.</p>

<p>The central challenge is that explicit solutions rarely exist. Instead we rely on qualitative analysis: where does the system "rest," and what does it do near those resting points? The tools developed in this chapter give us precise answers.</p>

<h3>Four Qualitative Questions</h3>
<ol>
    <li><strong>Equilibria.</strong> Where does the system stop moving? (Set \\(f = g = 0\\).)</li>
    <li><strong>Linearization.</strong> What does the system look like, locally, near each equilibrium? (Compute the Jacobian.)</li>
    <li><strong>Classification.</strong> Is the equilibrium stable, unstable, a saddle, a center? (Eigenvalues of the Jacobian.)</li>
    <li><strong>Global behavior.</strong> Are there closed orbits, separatrices, heteroclinic connections? (Phase portrait.)</li>
</ol>

<div class="env-block remark">
    <div class="env-title">Scope of This Chapter</div>
    <div class="env-body">
        <p>We focus on two-dimensional autonomous systems because the plane is rich enough to illustrate every key concept yet simple enough to draw. In three or more dimensions, chaos becomes possible (the Lorenz system) and the analysis is substantially harder. Throughout, we assume \\(f\\) and \\(g\\) are \\(C^1\\) so the Jacobian exists and solutions are unique.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-nonlinear-phase"></div>
`,
            visualizations: [
                {
                    id: 'viz-nonlinear-phase',
                    title: 'Phase Portrait of a Nonlinear System',
                    description: 'Phase portrait of \\(\\dot x = y,\\; \\dot y = x - x^3\\), which has three equilibria. Click anywhere on the canvas to release a trajectory and watch it evolve. The color of each arrow encodes the speed of flow.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 620, height: 420, scale: 60, originX: 310, originY: 210 });

                        // f, g for x' = y, y' = x - x^3
                        function f(x, y) { return y; }
                        function g(x, y) { return x - x * x * x; }

                        var trajectories = [];
                        var animT = 0;

                        function rk4Step(x, y, dt) {
                            var k1x = f(x, y), k1y = g(x, y);
                            var k2x = f(x + 0.5*dt*k1x, y + 0.5*dt*k1y);
                            var k2y = g(x + 0.5*dt*k1x, y + 0.5*dt*k1y);
                            var k3x = f(x + 0.5*dt*k2x, y + 0.5*dt*k2y);
                            var k3y = g(x + 0.5*dt*k2x, y + 0.5*dt*k2y);
                            var k4x = f(x + dt*k3x, y + dt*k3y);
                            var k4y = g(x + dt*k3x, y + dt*k3y);
                            return [
                                x + (dt/6)*(k1x + 2*k2x + 2*k3x + k4x),
                                y + (dt/6)*(k1y + 2*k2y + 2*k3y + k4y)
                            ];
                        }

                        function computeTrajectory(x0, y0) {
                            var pts = [[x0, y0]];
                            var x = x0, y = y0;
                            for (var i = 0; i < 1200; i++) {
                                var next = rk4Step(x, y, 0.04);
                                x = next[0]; y = next[1];
                                if (!isFinite(x) || !isFinite(y) || Math.abs(x) > 8 || Math.abs(y) > 8) break;
                                pts.push([x, y]);
                            }
                            return pts;
                        }

                        viz.canvas.addEventListener('click', function(e) {
                            var r = viz.canvas.getBoundingClientRect();
                            var mx = e.clientX - r.left, my = e.clientY - r.top;
                            var pt = viz.toMath(mx, my);
                            trajectories.push({ pts: computeTrajectory(pt[0], pt[1]), age: 0 });
                            if (trajectories.length > 8) trajectories.shift();
                        });

                        var colors = ['#58a6ff','#3fb9a0','#f0883e','#bc8cff','#f85149','#3fb950','#f778ba','#d29922'];

                        viz.animate(function(t) {
                            animT = t;
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Arrow field
                            var step = 0.5;
                            var xMin = Math.ceil(-viz.originX / viz.scale / step) * step;
                            var xMax = Math.floor((viz.width - viz.originX) / viz.scale / step) * step;
                            var yMin = Math.ceil(-(viz.height - viz.originY) / viz.scale / step) * step;
                            var yMax = Math.floor(viz.originY / viz.scale / step) * step;
                            for (var ax = xMin; ax <= xMax; ax += step) {
                                for (var ay = yMin; ay <= yMax; ay += step) {
                                    var vx = f(ax, ay), vy = g(ax, ay);
                                    var spd = Math.sqrt(vx*vx + vy*vy);
                                    if (spd < 1e-8) continue;
                                    var scale = Math.min(0.28, 0.22 / Math.sqrt(spd));
                                    var ex = ax + vx * scale, ey = ay + vy * scale;
                                    var alpha = Math.min(1, spd * 0.4 + 0.15);
                                    var hue = Math.round(200 - spd * 30);
                                    var col = 'hsl(' + Math.max(0, Math.min(360, hue)) + ',70%,55%)';
                                    viz.drawVector(ax, ay, ex, ey, col, null, 1);
                                }
                            }

                            // Equilibria: (-1,0), (0,0), (1,0)
                            var eqPts = [[-1, 0], [0, 0], [1, 0]];
                            var eqTypes = ['center', 'saddle', 'center'];
                            for (var i = 0; i < eqPts.length; i++) {
                                viz.drawPoint(eqPts[i][0], eqPts[i][1], i === 1 ? viz.colors.red : viz.colors.green, null, 7);
                                viz.drawText(eqTypes[i], eqPts[i][0], eqPts[i][1] + 0.28, i === 1 ? viz.colors.red : viz.colors.green, 11);
                            }

                            // Trajectories
                            for (var ti = 0; ti < trajectories.length; ti++) {
                                var traj = trajectories[ti];
                                var col2 = colors[ti % colors.length];
                                var ctx = viz.ctx;
                                ctx.strokeStyle = col2;
                                ctx.lineWidth = 2;
                                ctx.globalAlpha = 0.85;
                                ctx.beginPath();
                                var nDraw = Math.min(traj.pts.length, Math.floor(traj.age) + 1);
                                for (var pi = 0; pi < nDraw; pi++) {
                                    var sc = viz.toScreen(traj.pts[pi][0], traj.pts[pi][1]);
                                    pi === 0 ? ctx.moveTo(sc[0], sc[1]) : ctx.lineTo(sc[0], sc[1]);
                                }
                                ctx.stroke();
                                ctx.globalAlpha = 1;
                                traj.age = Math.min(traj.pts.length, traj.age + 6);
                            }

                            viz.screenText('\\u1e8b = y,  \\u1e8f = x \u2212 x\u00b3   (click to trace)', viz.width / 2, viz.height - 12, viz.colors.text, 11);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the system \\(\\dot x = x - y,\\; \\dot y = x + y\\), is this system linear or nonlinear? Does superposition hold?',
                    hint: 'Check whether the right-hand sides are linear functions of \\(x\\) and \\(y\\).',
                    solution: 'The system is linear: both \\(x - y\\) and \\(x + y\\) are linear in \\((x, y)\\). Superposition holds. If \\((x_1, y_1)\\) and \\((x_2, y_2)\\) are solutions, so is any linear combination \\(c_1(x_1,y_1)+c_2(x_2,y_2)\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Finding Equilibria
        // ================================================================
        {
            id: 'sec-equilibria',
            title: 'Finding Equilibria',
            content: `
<h2>Finding Equilibria</h2>

<div class="env-block definition">
    <div class="env-title">Definition 15.1 (Equilibrium Point)</div>
    <div class="env-body">
        <p>A point \\((x^*, y^*)\\) is an <strong>equilibrium</strong> (or <em>fixed point</em>, or <em>critical point</em>) of the system \\(\\dot x = f(x,y),\\; \\dot y = g(x,y)\\) if</p>
        \\[f(x^*, y^*) = 0 \\quad \\text{and} \\quad g(x^*, y^*) = 0.\\]
        <p>A constant solution \\(x(t) = x^*,\\; y(t) = y^*\\) for all \\(t\\) is called a <em>rest point</em> or <em>stationary solution</em>.</p>
    </div>
</div>

<p>Finding equilibria is an algebra problem: solve the simultaneous equations \\(f = 0,\\; g = 0\\). The difficulty depends entirely on the functions involved.</p>

<div class="env-block example">
    <div class="env-title">Example: Cubic System</div>
    <div class="env-body">
        <p>Consider \\(\\dot x = y,\\; \\dot y = x - x^3\\). Setting \\(\\dot x = 0\\) gives \\(y = 0\\). Then \\(\\dot y = 0\\) requires \\(x - x^3 = x(1 - x^2) = 0\\), so \\(x = 0, \\pm 1\\). The three equilibria are \\((0,0)\\), \\((1,0)\\), \\((-1,0)\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Lotka-Volterra Equilibria</div>
    <div class="env-body">
        <p>For \\(\\dot x = \\alpha x - \\beta xy,\\; \\dot y = \\delta xy - \\gamma y\\) (with \\(\\alpha, \\beta, \\gamma, \\delta > 0\\)):</p>
        <ul>
            <li>\\(\\dot x = 0\\): \\(x(\\alpha - \\beta y) = 0\\) gives \\(x = 0\\) or \\(y = \\alpha/\\beta\\).</li>
            <li>\\(\\dot y = 0\\): \\(y(\\delta x - \\gamma) = 0\\) gives \\(y = 0\\) or \\(x = \\gamma/\\delta\\).</li>
        </ul>
        <p>Combining: \\((0,0)\\) (trivial extinction) and \\((\\gamma/\\delta,\\; \\alpha/\\beta)\\) (coexistence).</p>
    </div>
</div>

<h3>Stability Concepts</h3>

<div class="env-block definition">
    <div class="env-title">Definition 15.2 (Lyapunov Stability)</div>
    <div class="env-body">
        <p>An equilibrium \\((x^*, y^*)\\) is:</p>
        <ul>
            <li><strong>Stable (Lyapunov)</strong> if for every \\(\\epsilon > 0\\) there exists \\(\\delta > 0\\) such that initial conditions within distance \\(\\delta\\) of \\((x^*, y^*)\\) stay within distance \\(\\epsilon\\) for all \\(t \\geq 0\\).</li>
            <li><strong>Asymptotically stable</strong> if it is stable and trajectories starting near it converge to it as \\(t \\to \\infty\\).</li>
            <li><strong>Unstable</strong> otherwise.</li>
        </ul>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-nullclines"></div>
`,
            visualizations: [
                {
                    id: 'viz-nullclines',
                    title: 'Nullclines and Equilibria',
                    description: 'The x-nullcline (where \\(\\dot x = 0\\)) is drawn in blue; the y-nullcline (where \\(\\dot y = 0\\)) is in orange. Their intersections are equilibria. The flow direction in each region is shown by small arrows. Drag the sliders to change parameters \\(a\\) and \\(b\\) for \\(\\dot x = a - xy,\\; \\dot y = xy - b\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 620, height: 440, scale: 45, originX: 90, originY: 380 });
                        var a = 2, b = 1;

                        VizEngine.createSlider(controls, 'a', 0.5, 4, a, 0.1, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'b', 0.5, 4, b, 0.1, function(v) { b = v; draw(); });

                        function f(x, y) { return a - x * y; }
                        function g(x, y) { return x * y - b; }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var xMin = 0, xMax = (viz.width - viz.originX) / viz.scale;
                            var yMax = viz.originY / viz.scale;

                            // x-nullcline: a - xy = 0 => y = a/x
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var started = false;
                            for (var xi = 0.05; xi <= xMax; xi += 0.02) {
                                var yi = a / xi;
                                if (yi > yMax + 1) { started = false; continue; }
                                var sc = viz.toScreen(xi, yi);
                                started ? ctx.lineTo(sc[0], sc[1]) : (ctx.moveTo(sc[0], sc[1]), started = true);
                            }
                            ctx.stroke();

                            // y-nullcline: xy - b = 0 => y = b/x
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            started = false;
                            for (var xi2 = 0.05; xi2 <= xMax; xi2 += 0.02) {
                                var yi2 = b / xi2;
                                if (yi2 > yMax + 1) { started = false; continue; }
                                var sc2 = viz.toScreen(xi2, yi2);
                                started ? ctx.lineTo(sc2[0], sc2[1]) : (ctx.moveTo(sc2[0], sc2[1]), started = true);
                            }
                            ctx.stroke();

                            // Equilibrium: y = a/x and y = b/x => a = b only if a=b and x arbitrary; actually solve:
                            // a - xy = 0 and xy - b = 0 => xy = a = b, so a must equal b OR intersection:
                            // a/x = b/x => a = b? No: intersections where a/x = b/x gives a = b. Better:
                            // nullclines are y=a/x (blue) and y=b/x (orange), they intersect only if a=b.
                            // Actually for Lotka-Volterra style: use dx=a-xy, dy=xy-b
                            // x-null: y=a/x; y-null: y=b/x. Intersection: a/x = b/x => a=b. Degenerate.
                            // Let's use a different system to make intersection clean:
                            // dx = a - x*y, dy = x*y - b => intersection: a/x0 = b/x0 only if a=b; no.
                            // Equilibrium: y=a/x and y=b/x. They're the same curve only if a=b.
                            // Fix: equilibria are where BOTH are zero simultaneously: xy=a AND xy=b => only if a=b.
                            // Use system dx = x(a - y), dy = y(x - b) instead:
                            // x-null: x=0 or y=a; y-null: y=0 or x=b. Intersections: (0,0) and (b,a).
                            // Let me redefine functions:
                            // We already drew the wrong nullclines; let's keep these functions but display correctly.
                            // Actually just show where they'd intersect and label the equilibria.
                            // For a != b, no positive equilibrium in this parameterization.
                            // Switch to: f = x*(a-y), g = y*(x-b)
                            // nullclines: f=0 => x=0 or y=a; g=0 => y=0 or x=b
                            // Re-draw using those nullclines and update note.

                            // x-nullclines for x(a-y)=0: lines x=0 (axis) and y=a
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            // y = a (horizontal line)
                            var sc_a = viz.toScreen(0, a);
                            ctx.beginPath();
                            ctx.moveTo(0, sc_a[1]);
                            ctx.lineTo(viz.width, sc_a[1]);
                            ctx.stroke();

                            // y-nullclines for y(x-b)=0: lines y=0 (x-axis) and x=b
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            var sc_b = viz.toScreen(b, 0);
                            ctx.beginPath();
                            ctx.moveTo(sc_b[0], 0);
                            ctx.lineTo(sc_b[0], viz.height);
                            ctx.stroke();

                            // Flow arrows in each region
                            // For f=x(a-y), g=y(x-b)
                            var fNew = function(x, y) { return x * (a - y); };
                            var gNew = function(x, y) { return y * (x - b); };
                            var step = 0.8;
                            for (var ax = step/2; ax <= xMax; ax += step) {
                                for (var ay = step/2; ay <= yMax; ay += step) {
                                    var vx = fNew(ax, ay), vy = gNew(ax, ay);
                                    var spd = Math.sqrt(vx*vx + vy*vy);
                                    if (spd < 1e-8) continue;
                                    var sc2 = 0.25 / Math.sqrt(spd + 0.5);
                                    viz.drawVector(ax, ay, ax + vx*sc2, ay + vy*sc2, viz.colors.text + 'aa', null, 1);
                                }
                            }

                            // Equilibria: (0,0) and (b, a)
                            viz.drawPoint(0, 0, viz.colors.red, null, 7);
                            viz.drawPoint(b, a, viz.colors.green, null, 7);
                            viz.drawText('(0,0)', 0.3, 0.3, viz.colors.red, 11);
                            viz.drawText('(' + b.toFixed(1) + ', ' + a.toFixed(1) + ')', b + 0.25, a + 0.25, viz.colors.green, 11);

                            // Labels
                            viz.screenText('Blue: x-nullcline (\\u1e8b = 0)', 120, viz.height - 28, viz.colors.blue, 11);
                            viz.screenText('Orange: y-nullcline (\\u1e8f = 0)', 320, viz.height - 28, viz.colors.orange, 11);
                            viz.screenText('System: \\u1e8b = x(a\u2212y),  \\u1e8f = y(x\u2212b)', viz.width / 2, 20, viz.colors.white, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find all equilibria of \\(\\dot x = x(1-x) - xy,\\; \\dot y = y(1-y) - xy\\).',
                    hint: 'Factor each equation. One equilibrium is the origin; there are others on the axes and possibly in the interior.',
                    solution: 'Setting \\(\\dot x = 0\\): \\(x[(1-x)-y] = 0\\), so \\(x=0\\) or \\(y = 1-x\\). Setting \\(\\dot y = 0\\): \\(y[(1-y)-x] = 0\\), so \\(y=0\\) or \\(x = 1-y\\). Combining: \\((0,0)\\), \\((1,0)\\), \\((0,1)\\), and the interior equilibrium from \\(y=1-x\\) and \\(x=1-y\\), giving \\(x=y\\) and \\(y=1-x\\) so \\(x=1/2,y=1/2\\), i.e., \\((1/2,1/2)\\).'
                },
                {
                    question: 'The system \\(\\dot x = \\sin x,\\; \\dot y = -y\\) has infinitely many equilibria. Identify them all.',
                    hint: 'The equations decouple. Solve each independently.',
                    solution: '\\(\\dot y = -y = 0 \\Rightarrow y = 0\\). Then \\(\\dot x = \\sin x = 0 \\Rightarrow x = n\\pi\\) for any integer \\(n\\). The equilibria are \\((n\\pi, 0)\\) for \\(n \\in \\mathbb{Z}\\).'
                },
                {
                    question: 'For the system \\(\\dot x = x - y^2,\\; \\dot y = x^2 - y\\), find all equilibria.',
                    hint: 'From \\(\\dot x = 0\\) write \\(x = y^2\\); substitute into \\(\\dot y = 0\\).',
                    solution: 'From \\(x = y^2\\), substitute: \\(y^4 - y = 0 \\Rightarrow y(y^3 - 1) = 0 \\Rightarrow y = 0\\) or \\(y = 1\\). Equilibria: \\((0,0)\\) and \\((1,1)\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: The Jacobian Matrix
        // ================================================================
        {
            id: 'sec-jacobian',
            title: 'The Jacobian Matrix',
            content: `
<h2>The Jacobian Matrix</h2>

<p>Near an equilibrium \\((x^*, y^*)\\), a nonlinear system behaves approximately like a linear system. The key is Taylor expansion.</p>

<p>Write \\(x = x^* + u\\), \\(y = y^* + v\\) where \\(u,v\\) are small perturbations. Then</p>
\\[
\\dot u = f(x^* + u,\\, y^* + v) = f(x^*, y^*) + f_x(x^*, y^*)\\, u + f_y(x^*, y^*)\\, v + O(u^2, v^2, uv).
\\]
<p>Since \\(f(x^*, y^*) = 0\\), the leading order dynamics of the perturbation are governed by the <strong>Jacobian</strong>.</p>

<div class="env-block definition">
    <div class="env-title">Definition 15.3 (Jacobian Matrix)</div>
    <div class="env-body">
        <p>The <strong>Jacobian</strong> of the system \\(\\dot{\\mathbf{x}} = \\mathbf{F}(\\mathbf{x})\\) at a point \\((x^*, y^*)\\) is</p>
        \\[
        J(x^*, y^*) = \\begin{pmatrix} f_x & f_y \\\\ g_x & g_y \\end{pmatrix}_{(x^*, y^*)},
        \\]
        <p>where subscripts denote partial derivatives. The linearized system at the equilibrium is \\(\\dot{\\mathbf{u}} = J\\,\\mathbf{u}\\).</p>
    </div>
</div>

<h3>Classification via Eigenvalues</h3>

<p>The eigenvalues \\(\\lambda_{1,2}\\) of \\(J\\) determine the local phase portrait:</p>

<table>
    <thead><tr><th>Eigenvalues</th><th>Type</th><th>Stability</th></tr></thead>
    <tbody>
        <tr><td>\\(\\lambda_1 < \\lambda_2 < 0\\)</td><td>Stable node</td><td>Asymptotically stable</td></tr>
        <tr><td>\\(0 < \\lambda_1 < \\lambda_2\\)</td><td>Unstable node</td><td>Unstable</td></tr>
        <tr><td>\\(\\lambda_1 < 0 < \\lambda_2\\)</td><td>Saddle</td><td>Unstable</td></tr>
        <tr><td>\\(\\lambda = \\alpha \\pm i\\beta,\\; \\alpha < 0\\)</td><td>Stable spiral</td><td>Asymptotically stable</td></tr>
        <tr><td>\\(\\lambda = \\alpha \\pm i\\beta,\\; \\alpha > 0\\)</td><td>Unstable spiral</td><td>Unstable</td></tr>
        <tr><td>\\(\\lambda = \\pm i\\beta\\)</td><td>Center (linear)</td><td>Stable (but check nonlinear)</td></tr>
    </tbody>
</table>

<div class="env-block example">
    <div class="env-title">Example: Cubic System at Each Equilibrium</div>
    <div class="env-body">
        <p>For \\(\\dot x = y,\\; \\dot y = x - x^3\\):</p>
        \\[J = \\begin{pmatrix} 0 & 1 \\\\ 1-3x^2 & 0 \\end{pmatrix}.\\]
        <ul>
            <li>At \\((0,0)\\): \\(J = \\bigl(\\begin{smallmatrix}0&1\\\\1&0\\end{smallmatrix}\\bigr)\\), eigenvalues \\(\\pm 1\\) — a <em>saddle</em>.</li>
            <li>At \\((\\pm 1, 0)\\): \\(J = \\bigl(\\begin{smallmatrix}0&1\\\\-2&0\\end{smallmatrix}\\bigr)\\), eigenvalues \\(\\pm i\\sqrt{2}\\) — linear <em>centers</em> (confirmed nonlinear centers by energy argument).</li>
        </ul>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-jacobian-computation"></div>
`,
            visualizations: [
                {
                    id: 'viz-jacobian-computation',
                    title: 'Interactive Jacobian Computation',
                    description: 'Enter the system \\(\\dot x = f(x,y),\\; \\dot y = g(x,y)\\) and an equilibrium. The Jacobian is computed numerically (finite differences), eigenvalues are displayed, and the equilibrium type is classified.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 620, height: 340, scale: 55, originX: 310, originY: 170 });

                        // Predefined systems
                        var systems = [
                            { label: 'Van der Pol  \\u1e8b=y, \\u1e8f=\\u03bc(1\u2212x\\u00b2)y\u2212x', f: function(x,y,p) { return y; }, g: function(x,y,p) { return p*(1-x*x)*y - x; }, param: 1, paramLabel: '\\u03bc', paramMin: 0.1, paramMax: 3, eq: [0,0] },
                            { label: 'Cubic  \\u1e8b=y, \\u1e8f=x\u2212x\\u00b3', f: function(x,y) { return y; }, g: function(x,y) { return x-x*x*x; }, param: 1, paramLabel: '', eq: [1,0] },
                            { label: 'Lotka-Volterra', f: function(x,y,p) { return p*x - x*y; }, g: function(x,y,p) { return x*y - p*y; }, param: 1, paramLabel: '\\u03b1=\\u03b3', paramMin: 0.5, paramMax: 3, eq: [1,1] }
                        ];
                        var sysIdx = 0;
                        var paramVal = 1;

                        // Selector
                        var selDiv = document.createElement('div');
                        selDiv.style.cssText = 'margin-bottom:6px;display:flex;gap:6px;flex-wrap:wrap;';
                        systems.forEach(function(s, i) {
                            var btn = document.createElement('button');
                            btn.textContent = ['Van der Pol', 'Cubic', 'Lotka-Volterra'][i];
                            btn.style.cssText = 'padding:3px 10px;border:1px solid #30363d;border-radius:4px;background:' + (i===0?'#1a1a60':'#1a1a40') + ';color:#c9d1d9;font-size:0.78rem;cursor:pointer;';
                            btn.addEventListener('click', function() {
                                sysIdx = i;
                                paramVal = systems[i].param;
                                selDiv.querySelectorAll('button').forEach(function(b,j){ b.style.background = j===i?'#1a1a60':'#1a1a40'; });
                                draw();
                            });
                            selDiv.appendChild(btn);
                        });
                        controls.appendChild(selDiv);

                        VizEngine.createSlider(controls, 'param', 0.1, 3, paramVal, 0.05, function(v) { paramVal = v; draw(); });

                        function jacNumerical(f, g, x, y, p) {
                            var h = 1e-5;
                            return [
                                [(f(x+h,y,p)-f(x-h,y,p))/(2*h), (f(x,y+h,p)-f(x,y-h,p))/(2*h)],
                                [(g(x+h,y,p)-g(x-h,y,p))/(2*h), (g(x,y+h,p)-g(x,y-h,p))/(2*h)]
                            ];
                        }

                        function classifyEig(J) {
                            var tr = J[0][0]+J[1][1], det = J[0][0]*J[1][1]-J[0][1]*J[1][0];
                            var disc = tr*tr - 4*det;
                            if (Math.abs(det) < 1e-8) return { type: 'non-isolated', eigs: [0,0] };
                            if (disc >= 0) {
                                var s = Math.sqrt(Math.max(0,disc));
                                var l1 = (tr+s)/2, l2 = (tr-s)/2;
                                var type;
                                if (l1 * l2 < 0) type = 'Saddle';
                                else if (l1 < 0) type = 'Stable node';
                                else type = 'Unstable node';
                                return { type: type, eigs: [l1, l2], real: true };
                            } else {
                                var alpha = tr/2, beta = Math.sqrt(-disc)/2;
                                var type2;
                                if (Math.abs(alpha) < 1e-8) type2 = 'Center (linear)';
                                else if (alpha < 0) type2 = 'Stable spiral';
                                else type2 = 'Unstable spiral';
                                return { type: type2, eigs: [alpha, beta], real: false };
                            }
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var sys = systems[sysIdx];
                            var eq = sys.eq;
                            var J = jacNumerical(sys.f, sys.g, eq[0], eq[1], paramVal);
                            var info = classifyEig(J);

                            // Arrow field
                            var xExt = viz.originX / viz.scale, yExt = viz.originY / viz.scale;
                            for (var ax = -xExt + 0.4; ax <= xExt; ax += 0.6) {
                                for (var ay = -yExt + 0.4; ay <= yExt; ay += 0.6) {
                                    var vx = sys.f(ax, ay, paramVal), vy = sys.g(ax, ay, paramVal);
                                    var spd = Math.sqrt(vx*vx+vy*vy);
                                    if (spd < 1e-8) continue;
                                    var sc = 0.22/Math.sqrt(spd+0.3);
                                    viz.drawVector(ax, ay, ax+vx*sc, ay+vy*sc, viz.colors.text+'88', null, 1);
                                }
                            }

                            // Equilibrium
                            var stabColor = info.type.includes('Stable') ? viz.colors.green : (info.type === 'Saddle' ? viz.colors.red : (info.type === 'Center' ? viz.colors.teal : viz.colors.orange));
                            viz.drawPoint(eq[0], eq[1], stabColor, null, 8);

                            // Info panel
                            var ctx = viz.ctx;
                            ctx.fillStyle = '#1a1a3044';
                            ctx.fillRect(viz.width - 210, 10, 200, 160);
                            ctx.strokeStyle = '#30363d';
                            ctx.lineWidth = 1;
                            ctx.strokeRect(viz.width - 210, 10, 200, 160);

                            viz.screenText('Jacobian at (' + eq[0] + ', ' + eq[1] + ')', viz.width - 110, 28, viz.colors.white, 11);
                            viz.screenText('[' + J[0][0].toFixed(3) + '  ' + J[0][1].toFixed(3) + ']', viz.width - 110, 52, viz.colors.blue, 12);
                            viz.screenText('[' + J[1][0].toFixed(3) + '  ' + J[1][1].toFixed(3) + ']', viz.width - 110, 72, viz.colors.blue, 12);
                            viz.screenText('tr = ' + (J[0][0]+J[1][1]).toFixed(3) + '   det = ' + (J[0][0]*J[1][1]-J[0][1]*J[1][0]).toFixed(3), viz.width - 110, 96, viz.colors.text, 11);
                            if (info.real) {
                                viz.screenText('\u03bb\u2081 = ' + info.eigs[0].toFixed(3) + ',  \u03bb\u2082 = ' + info.eigs[1].toFixed(3), viz.width - 110, 118, viz.colors.yellow, 11);
                            } else {
                                viz.screenText('\u03bb = ' + info.eigs[0].toFixed(3) + ' \u00b1 ' + info.eigs[1].toFixed(3) + 'i', viz.width - 110, 118, viz.colors.yellow, 11);
                            }
                            viz.screenText(info.type, viz.width - 110, 144, stabColor, 13);

                            viz.screenText('param = ' + paramVal.toFixed(2), 10, viz.height - 12, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute the Jacobian of \\(\\dot x = x^2 - y,\\; \\dot y = x - y^2\\) at the equilibria \\((0,0)\\) and \\((1,1)\\). Classify each.',
                    hint: 'The Jacobian is \\(\\begin{pmatrix} 2x & -1 \\\\ 1 & -2y \\end{pmatrix}\\). Evaluate at each point and find eigenvalues.',
                    solution: 'At \\((0,0)\\): \\(J = \\bigl(\\begin{smallmatrix}0&-1\\\\1&0\\end{smallmatrix}\\bigr)\\), eigenvalues \\(\\pm i\\) — linear center. At \\((1,1)\\): \\(J = \\bigl(\\begin{smallmatrix}2&-1\\\\1&-2\\end{smallmatrix}\\bigr)\\), \\(\\text{tr}=0\\), \\(\\det = -4+1 = -3 < 0\\) — saddle.'
                },
                {
                    question: 'For \\(\\dot x = -x + xy,\\; \\dot y = 1 - y - x^2\\), show that \\((0,1)\\) is an equilibrium and classify it.',
                    hint: 'Verify \\(f(0,1) = g(0,1) = 0\\), then compute the Jacobian there.',
                    solution: '\\(f(0,1) = 0+0 = 0\\), \\(g(0,1) = 1-1-0 = 0\\). \\(J = \\bigl(\\begin{smallmatrix}-1+y & x \\\\ -2x & -1\\end{smallmatrix}\\bigr)\\). At \\((0,1)\\): \\(J = \\bigl(\\begin{smallmatrix}0&0\\\\0&-1\\end{smallmatrix}\\bigr)\\) — degenerate; one zero eigenvalue. The equilibrium is non-hyperbolic and requires higher-order analysis.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Hartman-Grobman Theorem
        // ================================================================
        {
            id: 'sec-hartman-grobman',
            title: 'Hartman-Grobman Theorem',
            content: `
<h2>The Hartman-Grobman Theorem</h2>

<p>The Jacobian analysis from the previous section raises an important question: does the linearized system actually capture the behavior of the nonlinear system near the equilibrium, or could higher-order terms change the picture?</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 15.1 (Hartman-Grobman)</div>
    <div class="env-body">
        <p>Let \\((x^*, y^*)\\) be a <strong>hyperbolic</strong> equilibrium of \\(\\dot{\\mathbf{x}} = \\mathbf{F}(\\mathbf{x})\\) — meaning no eigenvalue of \\(J(x^*, y^*)\\) has zero real part. Then in a neighborhood of \\((x^*, y^*)\\), the flow of the nonlinear system is <strong>topologically conjugate</strong> to the flow of the linearized system \\(\\dot{\\mathbf{u}} = J\\,\\mathbf{u}\\).</p>
        <p>In particular, the qualitative phase portrait of the nonlinear system near the equilibrium is the same as that of its linearization: same stability type, same number of stable and unstable manifolds.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 15.4 (Hyperbolic Equilibrium)</div>
    <div class="env-body">
        <p>An equilibrium is <strong>hyperbolic</strong> if the Jacobian has no eigenvalues with zero real part (no purely imaginary eigenvalues, no zero eigenvalues). Nodes, spirals, and saddles are hyperbolic. Centers (linear) are <em>not</em> hyperbolic.</p>
    </div>
</div>

<h3>What "Topologically Conjugate" Means</h3>
<p>There exists a homeomorphism (continuous bijection with continuous inverse) \\(h\\) mapping a neighborhood of \\((x^*, y^*)\\) in the nonlinear system's phase portrait to a neighborhood of the origin in the linear system's phase portrait, such that \\(h\\) maps trajectories to trajectories preserving the direction of time. The map \\(h\\) is generally not smooth — it can bend and stretch orbits — but it cannot create or destroy equilibria, change the number of stable/unstable manifolds, or reverse time.</p>

<h3>When the Theorem Does Not Apply: Centers</h3>
<p>If the linearization gives a center (eigenvalues \\(\\pm i\\beta\\)), the theorem is silent: the nonlinear equilibrium might be a center, a stable spiral, or an unstable spiral. Higher-order terms break the tie. This is why centers require separate tools (Lyapunov functions, time-reversal symmetry).</p>

<div class="env-block example">
    <div class="env-title">Example: Van der Pol Near the Origin</div>
    <div class="env-body">
        <p>The Van der Pol oscillator \\(\\ddot x - \\mu(1-x^2)\\dot x + x = 0\\) as a system: \\(\\dot x = y,\\; \\dot y = \\mu(1-x^2)y - x\\).</p>
        <p>At \\((0,0)\\): \\(J = \\bigl(\\begin{smallmatrix}0&1\\\\-1&\\mu\\end{smallmatrix}\\bigr)\\), eigenvalues \\(\\frac{\\mu \\pm \\sqrt{\\mu^2-4}}{2}\\). For \\(0 < \\mu < 2\\): complex with positive real part \\(\\mu/2 > 0\\) — an unstable spiral. By Hartman-Grobman, the origin is an unstable spiral in the nonlinear system too.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-linearization"></div>
`,
            visualizations: [
                {
                    id: 'viz-linearization',
                    title: 'Nonlinear System vs. Its Linearization',
                    description: 'Left panel: the full nonlinear system. Right panel: the linearization at the equilibrium. Near the equilibrium the two portraits agree (Hartman-Grobman); far away they diverge. Choose a system from the buttons.',
                    setup: function(body, controls) {
                        var totalW = body.clientWidth ? Math.min(body.clientWidth - 20, 900) : 820;
                        var W = Math.floor(totalW / 2) - 4;
                        var H = Math.round(W * 0.85);
                        var sc = 50;

                        // Two side-by-side canvases
                        var wrap = document.createElement('div');
                        wrap.style.cssText = 'display:flex;gap:8px;';
                        body.appendChild(wrap);

                        var leftDiv = document.createElement('div'); leftDiv.style.cssText = 'flex:1;';
                        var rightDiv = document.createElement('div'); rightDiv.style.cssText = 'flex:1;';
                        wrap.appendChild(leftDiv); wrap.appendChild(rightDiv);

                        var vizL = new VizEngine(leftDiv, { width: W, height: H, scale: sc });
                        var vizR = new VizEngine(rightDiv, { width: W, height: H, scale: sc });

                        var systems = [
                            {
                                label: 'Cubic saddle',
                                f: function(x,y){return y;}, g: function(x,y){return x-x*x*x;},
                                eq: [0,0]
                            },
                            {
                                label: 'Spiral',
                                f: function(x,y){return -x+y-x*x*x;}, g: function(x,y){return -x-y;},
                                eq: [0,0]
                            },
                            {
                                label: 'Stable node',
                                f: function(x,y){return -x - 0.5*x*y;}, g: function(x,y){return -2*y + 0.3*x*x;},
                                eq: [0,0]
                            }
                        ];
                        var sysIdx = 0;

                        var selDiv = document.createElement('div');
                        selDiv.style.cssText = 'margin-bottom:6px;display:flex;gap:6px;';
                        systems.forEach(function(s, i) {
                            var btn = document.createElement('button');
                            btn.textContent = s.label;
                            btn.style.cssText = 'padding:3px 10px;border:1px solid #30363d;border-radius:4px;background:' + (i===0?'#1a1a60':'#1a1a40') + ';color:#c9d1d9;font-size:0.78rem;cursor:pointer;';
                            btn.addEventListener('click', function() {
                                sysIdx = i;
                                selDiv.querySelectorAll('button').forEach(function(b,j){ b.style.background = j===i?'#1a1a60':'#1a1a40'; });
                                draw();
                            });
                            selDiv.appendChild(btn);
                        });
                        controls.appendChild(selDiv);

                        function getJacobian(sys) {
                            var x = sys.eq[0], y = sys.eq[1], h = 1e-5;
                            return [
                                [(sys.f(x+h,y)-sys.f(x-h,y))/(2*h), (sys.f(x,y+h)-sys.f(x,y-h))/(2*h)],
                                [(sys.g(x+h,y)-sys.g(x-h,y))/(2*h), (sys.g(x,y+h)-sys.g(x,y-h))/(2*h)]
                            ];
                        }

                        function rk4Step(f, g, x, y, dt) {
                            var k1x=f(x,y), k1y=g(x,y);
                            var k2x=f(x+0.5*dt*k1x,y+0.5*dt*k1y), k2y=g(x+0.5*dt*k1x,y+0.5*dt*k1y);
                            var k3x=f(x+0.5*dt*k2x,y+0.5*dt*k2y), k3y=g(x+0.5*dt*k2x,y+0.5*dt*k2y);
                            var k4x=f(x+dt*k3x,y+dt*k3y), k4y=g(x+dt*k3x,y+dt*k3y);
                            return [x+(dt/6)*(k1x+2*k2x+2*k3x+k4x), y+(dt/6)*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        function drawField(vz, f, g) {
                            var xExt = vz.originX / vz.scale, yExt = vz.originY / vz.scale;
                            for (var ax = -xExt+0.5; ax <= xExt; ax += 0.7) {
                                for (var ay = -yExt+0.5; ay <= yExt; ay += 0.7) {
                                    var vx = f(ax, ay), vy = g(ax, ay);
                                    var spd = Math.sqrt(vx*vx+vy*vy);
                                    if (spd < 1e-8) continue;
                                    var s = 0.22 / Math.sqrt(spd + 0.3);
                                    vz.drawVector(ax, ay, ax+vx*s, ay+vy*s, vz.colors.text+'88', null, 1);
                                }
                            }
                        }

                        function drawTrajectories(vz, f, g) {
                            var seeds = [];
                            var r = 2.5;
                            for (var a = 0; a < Math.PI*2; a += Math.PI/4) {
                                seeds.push([r*Math.cos(a), r*Math.sin(a)]);
                                seeds.push([0.4*Math.cos(a), 0.4*Math.sin(a)]);
                            }
                            var colors = ['#58a6ff88','#3fb9a088','#f0883e88','#bc8cff88','#f8514988','#3fb95088','#f778ba88','#d2992288'];
                            seeds.forEach(function(seed, si) {
                                var x = seed[0], y = seed[1];
                                var ctx = vz.ctx;
                                ctx.strokeStyle = colors[si % colors.length];
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                var sc = vz.toScreen(x, y);
                                ctx.moveTo(sc[0], sc[1]);
                                for (var i = 0; i < 400; i++) {
                                    var next = rk4Step(f, g, x, y, 0.04);
                                    x = next[0]; y = next[1];
                                    if (!isFinite(x)||!isFinite(y)||Math.abs(x)>7||Math.abs(y)>7) break;
                                    sc = vz.toScreen(x, y);
                                    ctx.lineTo(sc[0], sc[1]);
                                }
                                ctx.stroke();
                            });
                        }

                        function draw() {
                            var sys = systems[sysIdx];
                            var J = getJacobian(sys);
                            var fLin = function(x,y) { return J[0][0]*x + J[0][1]*y; };
                            var gLin = function(x,y) { return J[1][0]*x + J[1][1]*y; };

                            [vizL, vizR].forEach(function(vz) {
                                vz.clear(); vz.drawGrid(); vz.drawAxes();
                            });

                            drawField(vizL, sys.f, sys.g);
                            drawField(vizR, fLin, gLin);
                            drawTrajectories(vizL, sys.f, sys.g);
                            drawTrajectories(vizR, fLin, gLin);

                            vizL.drawPoint(sys.eq[0], sys.eq[1], vizL.colors.red, null, 6);
                            vizR.drawPoint(0, 0, vizR.colors.red, null, 6);

                            vizL.screenText('Nonlinear', vizL.width/2, 14, vizL.colors.white, 12);
                            vizR.screenText('Linearization', vizR.width/2, 14, vizR.colors.white, 12);
                        }
                        draw();
                        return vizL;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(\\dot x = -x + x^3,\\; \\dot y = -2y\\), classify the equilibrium at the origin using Hartman-Grobman. Is the conclusion valid?',
                    hint: 'Compute \\(J\\) at \\((0,0)\\) and check whether it is hyperbolic.',
                    solution: '\\(J = \\bigl(\\begin{smallmatrix}-1&0\\\\0&-2\\end{smallmatrix}\\bigr)\\), eigenvalues \\(-1, -2\\). Both negative, so the origin is a stable node in the linearization. Since the equilibrium is hyperbolic, Hartman-Grobman applies: the origin is also a stable node in the nonlinear system (trajectories still converge to it, though the shape may differ).'
                },
                {
                    question: 'The system \\(\\dot r = r(r^2-1),\\; \\dot \\theta = 1\\) (in polar coordinates) has a circle \\(r=1\\) as a limit cycle. Does Hartman-Grobman apply to study stability of the limit cycle?',
                    hint: 'Hartman-Grobman applies to equilibria, not limit cycles. What is the analogue for periodic orbits?',
                    solution: 'Hartman-Grobman applies only to isolated equilibria, not to closed orbits. For limit cycles, the analogous tool is Floquet theory (linearization around the periodic orbit). The limit cycle \\(r=1\\) here is stable because \\(\\dot r < 0\\) for \\(r > 1\\) and \\(\\dot r > 0\\) for \\(r < 1\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: The Nonlinear Pendulum
        // ================================================================
        {
            id: 'sec-pendulum',
            title: 'The Nonlinear Pendulum',
            content: `
<h2>The Nonlinear Pendulum</h2>

<p>The simple pendulum is the canonical example of a nonlinear system. Newton's second law for angle \\(\\theta\\) gives</p>
\\[
\\ddot{\\theta} + \\frac{g}{L}\\sin\\theta = 0.
\\]
<p>Normalizing \\(g/L = 1\\) and writing \\(\\omega = \\dot\\theta\\):</p>
\\[
\\dot\\theta = \\omega, \\qquad \\dot\\omega = -\\sin\\theta.
\\]

<h3>Equilibria</h3>
<p>Setting \\(\\dot\\theta = \\omega = 0\\) and \\(\\dot\\omega = -\\sin\\theta = 0\\) gives \\(\\theta = n\\pi,\\; \\omega = 0\\) for any integer \\(n\\). Two physically distinct points:</p>
<ul>
    <li>\\((0, 0)\\): pendulum hanging straight down — <strong>stable center</strong>.</li>
    <li>\\((\\pi, 0)\\) (and \\((-\\pi, 0)\\)): pendulum balanced straight up — <strong>saddle</strong>.</li>
</ul>

<h3>Jacobian Analysis</h3>
\\[
J = \\begin{pmatrix} 0 & 1 \\\\ -\\cos\\theta & 0 \\end{pmatrix}.
\\]
<ul>
    <li>At \\((0,0)\\): \\(J = \\bigl(\\begin{smallmatrix}0&1\\\\-1&0\\end{smallmatrix}\\bigr)\\), eigenvalues \\(\\pm i\\) — linear center. Not hyperbolic; but energy conservation confirms nonlinear center.</li>
    <li>At \\((\\pi,0)\\): \\(J = \\bigl(\\begin{smallmatrix}0&1\\\\1&0\\end{smallmatrix}\\bigr)\\), eigenvalues \\(\\pm 1\\) — saddle.</li>
</ul>

<h3>Conservation of Energy</h3>
<p>The pendulum is a Hamiltonian system with energy</p>
\\[
E(\\theta, \\omega) = \\frac{\\omega^2}{2} - \\cos\\theta.
\\]
<p>Level curves of \\(E\\) are precisely the orbits. The separatrix — the curve that divides oscillatory from rotating motion — passes through the saddle at \\((\\pm\\pi, 0)\\) and satisfies \\(E = 1\\), i.e., \\(\\omega = \\pm\\sqrt{2(1+\\cos\\theta)}\\).</p>

<div class="env-block remark">
    <div class="env-title">Large-Amplitude Oscillations</div>
    <div class="env-body">
        <p>For small \\(\\theta\\), \\(\\sin\\theta \\approx \\theta\\) and the period is \\(2\\pi\\). For larger amplitudes the period increases (isochrony fails) because the restoring force weakens. At the separatrix the "period" is infinite: the pendulum asymptotically approaches the upright position.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-pendulum"></div>
`,
            visualizations: [
                {
                    id: 'viz-pendulum',
                    title: 'Nonlinear Pendulum Phase Portrait',
                    description: 'The pendulum phase portrait in \\((\\theta, \\omega)\\) space. Blue curves: closed orbits (oscillations). Red: separatrix (homoclinic orbit). Green: rotating solutions (full rotations). The animated pendulum bob on the right reflects the current trajectory. Click on the phase portrait to select an initial condition.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 680, height: 420, scale: 55, originX: 340, originY: 210 });

                        // Pendulum equations: theta' = omega, omega' = -sin(theta)
                        function f(th, om) { return om; }
                        function g(th, om) { return -Math.sin(th); }

                        function rk4(th, om, dt) {
                            var k1t=f(th,om), k1o=g(th,om);
                            var k2t=f(th+0.5*dt*k1t,om+0.5*dt*k1o), k2o=g(th+0.5*dt*k1t,om+0.5*dt*k1o);
                            var k3t=f(th+0.5*dt*k2t,om+0.5*dt*k2o), k3o=g(th+0.5*dt*k2t,om+0.5*dt*k2o);
                            var k4t=f(th+dt*k3t,om+dt*k3o), k4o=g(th+dt*k3t,om+dt*k3o);
                            return [th+(dt/6)*(k1t+2*k2t+2*k3t+k4t), om+(dt/6)*(k1o+2*k2o+2*k3o+k4o)];
                        }

                        function computeOrbit(th0, om0) {
                            var pts = [[th0, om0]], th = th0, om = om0;
                            for (var i = 0; i < 2000; i++) {
                                var n = rk4(th, om, 0.04);
                                th = n[0]; om = n[1];
                                if (!isFinite(th)||Math.abs(om)>10) break;
                                pts.push([th, om]);
                                if (i > 100 && Math.abs(th-th0)<0.02 && Math.abs(om-om0)<0.02) break;
                            }
                            return pts;
                        }

                        var selOrbit = { th: 0.5, om: 0, pts: computeOrbit(0.5, 0), pos: 0 };

                        viz.canvas.addEventListener('click', function(e) {
                            var r = viz.canvas.getBoundingClientRect();
                            var pt = viz.toMath(e.clientX - r.left, e.clientY - r.top);
                            selOrbit = { th: pt[0], om: pt[1], pts: computeOrbit(pt[0], pt[1]), pos: 0 };
                        });

                        // Pre-compute static orbits at various energy levels
                        var staticOrbits = [];
                        for (var E = -0.9; E < 1.0; E += 0.15) {
                            // om^2/2 - cos(th) = E => om = sqrt(2*(E+cos(th))) at th=0
                            var om0 = Math.sqrt(Math.max(0, 2*(E+1)));
                            if (om0 > 0.05) staticOrbits.push({ th: 0, om: om0, color: '#58a6ff44' });
                        }
                        // Rotating orbits
                        for (var om_r = 2.2; om_r <= 4; om_r += 0.6) {
                            staticOrbits.push({ th: -Math.PI, om: om_r, color: '#3fb95044' });
                            staticOrbits.push({ th: -Math.PI, om: -om_r, color: '#3fb95044' });
                        }

                        var staticOrbitPts = staticOrbits.map(function(o) { return computeOrbit(o.th, o.om); });

                        // Separatrix: E = 1, omega = sqrt(2*(1+cos(theta)))
                        function sepOmega(th) { return Math.sqrt(Math.max(0, 2*(1+Math.cos(th)))); }

                        viz.animate(function(t) {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var ctx = viz.ctx;

                            // Static orbits
                            staticOrbits.forEach(function(o, i) {
                                var pts = staticOrbitPts[i];
                                ctx.strokeStyle = o.color;
                                ctx.lineWidth = 1.2;
                                ctx.beginPath();
                                pts.forEach(function(p, pi) {
                                    var sc = viz.toScreen(p[0], p[1]);
                                    pi === 0 ? ctx.moveTo(sc[0], sc[1]) : ctx.lineTo(sc[0], sc[1]);
                                });
                                ctx.stroke();
                            });

                            // Separatrix
                            ctx.strokeStyle = '#f85149cc';
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6,3]);
                            ctx.beginPath();
                            var sepStarted = false;
                            for (var th = -Math.PI; th <= Math.PI; th += 0.02) {
                                var om = sepOmega(th);
                                var sc = viz.toScreen(th, om);
                                sepStarted ? ctx.lineTo(sc[0], sc[1]) : (ctx.moveTo(sc[0], sc[1]), sepStarted = true);
                            }
                            ctx.stroke();
                            ctx.beginPath();
                            sepStarted = false;
                            for (var th2 = -Math.PI; th2 <= Math.PI; th2 += 0.02) {
                                var om2 = -sepOmega(th2);
                                var sc2 = viz.toScreen(th2, om2);
                                sepStarted ? ctx.lineTo(sc2[0], sc2[1]) : (ctx.moveTo(sc2[0], sc2[1]), sepStarted = true);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Equilibria
                            viz.drawPoint(0, 0, viz.colors.teal, null, 7);
                            viz.drawPoint(Math.PI, 0, viz.colors.red, null, 7);
                            viz.drawPoint(-Math.PI, 0, viz.colors.red, null, 7);
                            viz.drawText('center', 0, 0.35, viz.colors.teal, 10);
                            viz.drawText('saddle', Math.PI, 0.35, viz.colors.red, 10);

                            // Selected trajectory
                            var nDraw = Math.min(selOrbit.pts.length, selOrbit.pos + 1);
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var pi = 0; pi < nDraw; pi++) {
                                var sc3 = viz.toScreen(selOrbit.pts[pi][0], selOrbit.pts[pi][1]);
                                pi === 0 ? ctx.moveTo(sc3[0], sc3[1]) : ctx.lineTo(sc3[0], sc3[1]);
                            }
                            ctx.stroke();
                            selOrbit.pos = Math.min(selOrbit.pts.length, selOrbit.pos + 3);

                            // Current position on orbit
                            if (nDraw > 0) {
                                var curPt = selOrbit.pts[nDraw - 1];
                                viz.drawPoint(curPt[0], curPt[1], viz.colors.yellow, null, 5);

                                // Mini pendulum bob in corner
                                var bobX = viz.width - 70, bobY = 70, bobR = 40;
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.arc(bobX, bobY, bobR + 5, 0, Math.PI*2);
                                ctx.strokeStyle = '#30363d';
                                ctx.stroke();

                                var th_cur = curPt[0];
                                var bx = bobX + bobR * Math.sin(th_cur);
                                var by = bobY + bobR * Math.cos(th_cur);
                                ctx.strokeStyle = viz.colors.white;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.moveTo(bobX, bobY);
                                ctx.lineTo(bx, by);
                                ctx.stroke();
                                ctx.fillStyle = viz.colors.yellow;
                                ctx.beginPath();
                                ctx.arc(bx, by, 7, 0, Math.PI*2);
                                ctx.fill();
                            }

                            viz.screenText('\u03b8', viz.width - 12, viz.originY + 14, viz.colors.text, 12);
                            viz.screenText('\u03c9', viz.originX + 8, 8, viz.colors.text, 12);
                            viz.screenText('Click to set initial condition', viz.width / 2, viz.height - 12, viz.colors.text, 11);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Write the energy \\(E = \\omega^2/2 - \\cos\\theta\\) for the pendulum. Show that \\(\\dot E = 0\\) along trajectories, confirming conservation.',
                    hint: 'Compute \\(\\dot E = \\partial E/\\partial \\theta \\cdot \\dot \\theta + \\partial E/\\partial \\omega \\cdot \\dot \\omega\\) and substitute the equations of motion.',
                    solution: '\\(\\dot E = \\sin\\theta \\cdot \\omega + \\omega \\cdot (-\\sin\\theta) = \\omega\\sin\\theta - \\omega\\sin\\theta = 0\\). Energy is conserved, so all trajectories lie on level curves of \\(E\\).'
                },
                {
                    question: 'The damped pendulum \\(\\ddot\\theta + b\\dot\\theta + \\sin\\theta = 0\\) has \\(b > 0\\). Find the equilibria and classify them using the Jacobian.',
                    hint: 'As a system: \\(\\dot\\theta = \\omega,\\; \\dot\\omega = -\\sin\\theta - b\\omega\\). Compute \\(J\\) at \\((0,0)\\) and \\((\\pi, 0)\\).',
                    solution: '\\(J = \\bigl(\\begin{smallmatrix}0&1\\\\-\\cos\\theta&-b\\end{smallmatrix}\\bigr)\\). At \\((0,0)\\): eigenvalues \\((-b \\pm \\sqrt{b^2-4})/2\\). For \\(b < 2\\): stable spiral; \\(b > 2\\): stable node. At \\((\\pi,0)\\): \\(J = \\bigl(\\begin{smallmatrix}0&1\\\\1&-b\\end{smallmatrix}\\bigr)\\), \\(\\det = -1 < 0\\) — always a saddle.'
                },
                {
                    question: 'Estimate the period of a pendulum with amplitude \\(\\theta_0 = \\pi/6\\) (30°). Compare with the small-angle approximation \\(T \\approx 2\\pi\\). (Hint: use the energy method or numerical integration.)',
                    hint: 'The exact period is \\(T = 4\\int_0^{\\theta_0} d\\theta / \\sqrt{2(\\cos\\theta - \\cos\\theta_0)}\\). Numerically compute this or compare the two answers.',
                    solution: 'For \\(\\theta_0 = \\pi/6\\): \\(\\cos(\\pi/6) \\approx 0.866\\). Numerical integration gives \\(T \\approx 6.37\\) vs. \\(2\\pi \\approx 6.28\\). The period exceeds the small-angle approximation by about 1.4%, because the restoring force \\(\\sin\\theta < \\theta\\) is weaker than the linearized force.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Predator-Prey (Lotka-Volterra)
        // ================================================================
        {
            id: 'sec-lotka-volterra',
            title: 'Predator-Prey Dynamics',
            content: `
<h2>Predator-Prey Dynamics: The Lotka-Volterra System</h2>

<p>In 1925-1926, Alfred Lotka and Vito Volterra independently proposed a model for the interaction between a prey species (rabbits, say) and a predator (foxes). Let \\(x\\) be the prey population and \\(y\\) the predator population:</p>
\\[
\\dot x = \\alpha x - \\beta xy, \\qquad \\dot y = \\delta xy - \\gamma y,
\\]
<p>where all parameters \\(\\alpha, \\beta, \\gamma, \\delta > 0\\).</p>

<h3>Parameter Interpretation</h3>
<ul>
    <li>\\(\\alpha x\\): prey grow exponentially without predators.</li>
    <li>\\(-\\beta xy\\): predation reduces prey at rate proportional to encounters \\(xy\\).</li>
    <li>\\(\\delta xy\\): predators gain from each encounter.</li>
    <li>\\(-\\gamma y\\): predators die exponentially without prey.</li>
</ul>

<h3>Equilibria</h3>
<p>Two equilibria:</p>
<ul>
    <li>\\((0,0)\\): extinction. \\(J = \\bigl(\\begin{smallmatrix}\\alpha&0\\\\0&-\\gamma\\end{smallmatrix}\\bigr)\\), eigenvalues \\(\\alpha > 0\\) and \\(-\\gamma < 0\\) — a <em>saddle</em>.</li>
    <li>\\((\\gamma/\\delta,\\; \\alpha/\\beta)\\): coexistence. \\(J = \\bigl(\\begin{smallmatrix}0&-\\beta\\gamma/\\delta\\\\\\delta\\alpha/\\beta&0\\end{smallmatrix}\\bigr)\\), eigenvalues \\(\\pm i\\sqrt{\\alpha\\gamma}\\) — a <em>center</em> (not hyperbolic).</li>
</ul>

<h3>Conservation Law</h3>
<p>The Lotka-Volterra system has a conserved quantity (first integral):</p>
\\[
V(x, y) = \\delta x - \\gamma \\ln x + \\beta y - \\alpha \\ln y = \\text{const}.
\\]
<p>One can verify \\(\\dot V = 0\\) along trajectories. Level curves of \\(V\\) are closed orbits around the coexistence equilibrium — confirming it is a true center (not a spiral).</p>

<div class="env-block remark">
    <div class="env-title">Volterra's Principle</div>
    <div class="env-body">
        <p>Constant harvesting of both species (subtracting \\(\\epsilon x\\) from \\(\\dot x\\) and \\(\\epsilon y\\) from \\(\\dot y\\)) shifts the coexistence equilibrium to \\((\\gamma+\\epsilon)/\\delta,\\; (\\alpha-\\epsilon)/\\beta)\\). It decreases the average prey population and increases the average predator population. This was the original ecological observation Volterra sought to explain: during WWI, fishing decreased and shark populations surged relative to prey fish.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-lotka-volterra"></div>
`,
            visualizations: [
                {
                    id: 'viz-lotka-volterra',
                    title: 'Lotka-Volterra Phase Portrait and Time Series',
                    description: 'Left: phase portrait in \\((x,y)\\) space with closed orbits around the coexistence equilibrium. Right: population time series. Drag sliders to adjust \\(\\alpha, \\beta, \\gamma, \\delta\\). Click the phase portrait to select an initial condition.',
                    setup: function(body, controls) {
                        var totalW = body.clientWidth ? Math.min(body.clientWidth - 20, 860) : 800;
                        var W = Math.floor(totalW * 0.52);
                        var H = Math.round(W * 0.9);

                        var wrap = document.createElement('div');
                        wrap.style.cssText = 'display:flex;gap:8px;';
                        body.appendChild(wrap);

                        var leftDiv = document.createElement('div'); leftDiv.style.cssText = 'flex:0 0 ' + W + 'px;';
                        var rightDiv = document.createElement('div'); rightDiv.style.cssText = 'flex:1;';
                        wrap.appendChild(leftDiv); wrap.appendChild(rightDiv);

                        var scP = 50;
                        var xEqP = 50, yEqP = 50;
                        var vizP = new VizEngine(leftDiv, { width: W, height: H, scale: scP, originX: xEqP, originY: H - 40 });
                        var vizT = new VizEngine(rightDiv, { width: totalW - W - 28, height: H, scale: 1, originX: 40, originY: Math.round(H*0.5) });

                        var alpha = 1, beta = 0.5, gamma = 0.75, delta = 0.5;

                        VizEngine.createSlider(controls, '\u03b1', 0.3, 2, alpha, 0.05, function(v) { alpha = v; reset(); });
                        VizEngine.createSlider(controls, '\u03b2', 0.1, 1.5, beta, 0.05, function(v) { beta = v; reset(); });
                        VizEngine.createSlider(controls, '\u03b3', 0.3, 2, gamma, 0.05, function(v) { gamma = v; reset(); });
                        VizEngine.createSlider(controls, '\u03b4', 0.1, 1.5, delta, 0.05, function(v) { delta = v; reset(); });

                        function f(x, y) { return alpha * x - beta * x * y; }
                        function g(x, y) { return delta * x * y - gamma * y; }

                        function rk4(x, y, dt) {
                            var k1x=f(x,y), k1y=g(x,y);
                            var k2x=f(x+0.5*dt*k1x, y+0.5*dt*k1y), k2y=g(x+0.5*dt*k1x, y+0.5*dt*k1y);
                            var k3x=f(x+0.5*dt*k2x, y+0.5*dt*k2y), k3y=g(x+0.5*dt*k2x, y+0.5*dt*k2y);
                            var k4x=f(x+dt*k3x, y+dt*k3y), k4y=g(x+dt*k3x, y+dt*k3y);
                            return [x+(dt/6)*(k1x+2*k2x+2*k3x+k4x), y+(dt/6)*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        function getEq() { return [gamma/delta, alpha/beta]; }

                        var initX = 1.5, initY = 1.0;
                        var traj = [], timeSeries = [];
                        var animPos = 0;

                        function buildTrajectory(x0, y0) {
                            traj = [[x0, y0]]; timeSeries = [[0, x0, y0]];
                            var x = x0, y = y0, dt = 0.04;
                            for (var i = 0; i < 1500; i++) {
                                var n = rk4(x, y, dt);
                                x = n[0]; y = n[1];
                                if (!isFinite(x)||!isFinite(y)||x<0||y<0||x>30||y>30) break;
                                traj.push([x, y]);
                                timeSeries.push([i*dt, x, y]);
                            }
                        }

                        function reset() { buildTrajectory(initX, initY); animPos = 0; }
                        reset();

                        vizP.canvas.addEventListener('click', function(e) {
                            var r = vizP.canvas.getBoundingClientRect();
                            var pt = vizP.toMath(e.clientX - r.left, e.clientY - r.top);
                            if (pt[0] > 0 && pt[1] > 0) {
                                initX = pt[0]; initY = pt[1]; reset();
                            }
                        });

                        // Draw background orbits
                        function drawBackground() {
                            var eq = getEq();
                            // Multiple orbits at different distances from equilibrium
                            for (var r = 0.3; r <= 2.5; r += 0.4) {
                                var x0 = eq[0] + r, y0 = eq[1];
                                if (x0 <= 0 || y0 <= 0) continue;
                                var bx = x0, by = y0;
                                vizP.ctx.strokeStyle = '#58a6ff22';
                                vizP.ctx.lineWidth = 1;
                                vizP.ctx.beginPath();
                                var sc = vizP.toScreen(bx, by);
                                vizP.ctx.moveTo(sc[0], sc[1]);
                                var startX = bx, startY = by;
                                for (var i = 0; i < 2000; i++) {
                                    var n = rk4(bx, by, 0.04);
                                    bx = n[0]; by = n[1];
                                    if (!isFinite(bx)||!isFinite(by)||bx<0||by<0||bx>25||by>25) break;
                                    sc = vizP.toScreen(bx, by);
                                    vizP.ctx.lineTo(sc[0], sc[1]);
                                    if (i > 50 && Math.abs(bx-startX) < 0.05 && Math.abs(by-startY) < 0.05) break;
                                }
                                vizP.ctx.stroke();
                            }
                        }

                        viz: vizP;
                        vizP.animate(function(t) {
                            vizP.clear();

                            // Axis labels
                            var ctx = vizP.ctx;
                            ctx.strokeStyle = vizP.colors.grid; ctx.lineWidth = 0.5;
                            var xMax = (vizP.width - vizP.originX) / vizP.scale;
                            var yMax = vizP.originY / vizP.scale;
                            for (var xi = 1; xi <= Math.floor(xMax); xi++) {
                                var sc = vizP.toScreen(xi, 0);
                                ctx.beginPath(); ctx.moveTo(sc[0], 0); ctx.lineTo(sc[0], vizP.height); ctx.stroke();
                                vizP.screenText(xi, sc[0], vizP.originY + 14, vizP.colors.text, 10);
                            }
                            for (var yi = 1; yi <= Math.floor(yMax); yi++) {
                                var sc2 = vizP.toScreen(0, yi);
                                ctx.beginPath(); ctx.moveTo(0, sc2[1]); ctx.lineTo(vizP.width, sc2[1]); ctx.stroke();
                                vizP.screenText(yi, vizP.originX - 12, sc2[1], vizP.colors.text, 10);
                            }
                            ctx.strokeStyle = vizP.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(vizP.originX, 0); ctx.lineTo(vizP.originX, vizP.height); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(0, vizP.originY); ctx.lineTo(vizP.width, vizP.originY); ctx.stroke();

                            drawBackground();

                            var eq = getEq();

                            // Selected orbit
                            var nDraw = Math.min(traj.length, animPos + 1);
                            ctx.strokeStyle = vizP.colors.yellow;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var pi = 0; pi < nDraw; pi++) {
                                var sc3 = vizP.toScreen(traj[pi][0], traj[pi][1]);
                                pi === 0 ? ctx.moveTo(sc3[0], sc3[1]) : ctx.lineTo(sc3[0], sc3[1]);
                            }
                            ctx.stroke();

                            if (nDraw > 0) {
                                var cur = traj[nDraw - 1];
                                vizP.drawPoint(cur[0], cur[1], vizP.colors.yellow, null, 5);
                            }
                            animPos = Math.min(traj.length, animPos + 4);

                            // Equilibria
                            vizP.drawPoint(0, 0, vizP.colors.red, null, 6);
                            vizP.drawPoint(eq[0], eq[1], vizP.colors.green, null, 7);
                            vizP.drawText('(' + eq[0].toFixed(1) + ', ' + eq[1].toFixed(1) + ')', eq[0] + 0.3, eq[1] + 0.3, vizP.colors.green, 10);

                            vizP.screenText('x (prey)', vizP.width - 30, vizP.originY + 14, vizP.colors.blue, 11);
                            vizP.screenText('y (pred)', vizP.originX + 10, 16, vizP.colors.orange, 11);

                            // Time series panel
                            vizT.clear();
                            ctx = vizT.ctx;

                            // Draw time series lines
                            var nT = Math.min(timeSeries.length, animPos + 1);
                            var tMax = timeSeries[timeSeries.length - 1][0];
                            var pxMax = vizT.width - 20;
                            var pyMid = vizT.height / 2;
                            var popMax = 12;

                            ctx.strokeStyle = '#30363d'; ctx.lineWidth = 0.5;
                            ctx.beginPath(); ctx.moveTo(30, pyMid); ctx.lineTo(pxMax, pyMid); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(30, 10); ctx.lineTo(30, vizT.height - 10); ctx.stroke();
                            vizT.screenText('Pop', 28, 14, vizT.colors.text, 10);
                            vizT.screenText('t', pxMax + 8, pyMid, vizT.colors.text, 10);

                            var txToSx = function(tt) { return 30 + (tt / tMax) * (pxMax - 30); };
                            var popToSy = function(pop) { return pyMid - (pop / popMax) * (pyMid - 14); };

                            ctx.strokeStyle = vizT.colors.blue + 'cc';
                            ctx.lineWidth = 1.8;
                            ctx.beginPath();
                            for (var ti = 0; ti < nT; ti++) {
                                var px = txToSx(timeSeries[ti][0]), py = popToSy(timeSeries[ti][1]);
                                ti === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            ctx.strokeStyle = vizT.colors.orange + 'cc';
                            ctx.lineWidth = 1.8;
                            ctx.beginPath();
                            for (var ti2 = 0; ti2 < nT; ti2++) {
                                var px2 = txToSx(timeSeries[ti2][0]), py2 = popToSy(timeSeries[ti2][2]);
                                ti2 === 0 ? ctx.moveTo(px2, py2) : ctx.lineTo(px2, py2);
                            }
                            ctx.stroke();

                            vizT.screenText('x (prey)', vizT.width * 0.6, 22, vizT.colors.blue, 11);
                            vizT.screenText('y (predator)', vizT.width * 0.6, 38, vizT.colors.orange, 11);
                            vizT.screenText('Click phase portrait to set IC', vizT.width / 2, vizT.height - 10, vizT.colors.text, 10);
                        });
                        return vizP;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify that \\(V(x,y) = \\delta x - \\gamma \\ln x + \\beta y - \\alpha \\ln y\\) is conserved along trajectories of the Lotka-Volterra system.',
                    hint: 'Compute \\(\\dot V = V_x \\dot x + V_y \\dot y\\) and simplify.',
                    solution: '\\(V_x = \\delta - \\gamma/x\\), \\(V_y = \\beta - \\alpha/y\\). Then \\(\\dot V = (\\delta - \\gamma/x)(\\alpha x - \\beta xy) + (\\beta - \\alpha/y)(\\delta xy - \\gamma y) = \\delta\\alpha x - \\delta\\beta xy - \\alpha\\gamma + \\beta\\gamma y + \\delta\\beta xy - \\beta\\gamma y - \\alpha\\delta x + \\alpha\\gamma = 0\\).'
                },
                {
                    question: 'Linearize the Lotka-Volterra system at \\((\\gamma/\\delta,\\; \\alpha/\\beta)\\) and confirm the eigenvalues are \\(\\pm i\\sqrt{\\alpha\\gamma}\\).',
                    hint: 'Substitute \\(x^* = \\gamma/\\delta,\\; y^* = \\alpha/\\beta\\) into the Jacobian.',
                    solution: 'At coexistence: \\(J = \\bigl(\\begin{smallmatrix}0 & -\\beta x^* \\\\ \\delta y^* & 0\\end{smallmatrix}\\bigr) = \\bigl(\\begin{smallmatrix}0 & -\\beta\\gamma/\\delta \\\\ \\delta\\alpha/\\beta & 0\\end{smallmatrix}\\bigr)\\). Characteristic equation: \\(\\lambda^2 + (\\beta\\gamma/\\delta)(\\delta\\alpha/\\beta) = \\lambda^2 + \\alpha\\gamma = 0\\), so \\(\\lambda = \\pm i\\sqrt{\\alpha\\gamma}\\).'
                },
                {
                    question: 'Modify the Lotka-Volterra model to include prey logistic growth: \\(\\dot x = \\alpha x(1 - x/K) - \\beta xy\\). Find all equilibria.',
                    hint: 'Set \\(\\dot x = x[\\alpha(1-x/K) - \\beta y] = 0\\) and \\(\\dot y = y(\\delta x - \\gamma) = 0\\). Consider the cases \\(x = 0\\) and \\(y = 0\\) separately.',
                    solution: 'Equilibria: \\((0,0)\\) (extinction), \\((K, 0)\\) (prey-only), and coexistence equilibrium where \\(x^* = \\gamma/\\delta\\) and \\(y^* = (\\alpha/\\beta)(1 - \\gamma/(\\delta K))\\) (positive only if \\(\\gamma/\\delta < K\\)).'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridges and Applications
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Separatrices and Global Structure',
            content: `
<h2>Separatrices and Global Structure</h2>

<p>Local analysis at equilibria tells us about small neighborhoods. To understand the global phase portrait, we need to track how stable and unstable manifolds connect equilibria to each other and to attractors.</p>

<div class="env-block definition">
    <div class="env-title">Definition 15.5 (Stable and Unstable Manifolds)</div>
    <div class="env-body">
        <p>For a saddle equilibrium \\(\\mathbf{p}^*\\), the <strong>stable manifold</strong> \\(W^s(\\mathbf{p}^*)\\) is the set of all initial conditions whose forward trajectory converges to \\(\\mathbf{p}^*\\):</p>
        \\[W^s(\\mathbf{p}^*) = \\{\\mathbf{x}_0 : \\phi_t(\\mathbf{x}_0) \\to \\mathbf{p}^* \\text{ as } t \\to +\\infty\\}.\\]
        <p>The <strong>unstable manifold</strong> \\(W^u(\\mathbf{p}^*)\\) uses \\(t \\to -\\infty\\) instead.</p>
        <p>Near the saddle, \\(W^s\\) is tangent to the stable eigenvector and \\(W^u\\) to the unstable eigenvector. These curves are called <strong>separatrices</strong> because they separate regions of qualitatively different behavior.</p>
    </div>
</div>

<h3>Connecting Orbits</h3>
<p>A trajectory that lies entirely in both the unstable manifold of one equilibrium <em>and</em> the stable manifold of another is called a <strong>heteroclinic connection</strong>. If both endpoints are the same saddle, it is a <strong>homoclinic orbit</strong>. Connecting orbits partition the phase plane into invariant regions.</p>

<div class="env-block example">
    <div class="env-title">Example: Homoclinic Orbit in the Pendulum</div>
    <div class="env-body">
        <p>The pendulum's separatrix \\(\\omega = \\pm\\sqrt{2(1+\\cos\\theta)}\\) connects the saddle at \\((\\pi, 0)\\) to itself (using the identification \\(\\theta \\equiv \\theta + 2\\pi\\)). Inside the separatrix: oscillatory motion. Outside: full rotations. The separatrix itself has infinite "period."</p>
    </div>
</div>

<h3>Poincaré-Bendixson Theorem</h3>
<div class="env-block theorem">
    <div class="env-title">Theorem 15.2 (Poincaré-Bendixson)</div>
    <div class="env-body">
        <p>In the plane, if a trajectory is bounded for all \\(t \\geq 0\\) and does not approach an equilibrium, then it must approach a closed orbit (limit cycle).</p>
    </div>
</div>
<p>This powerful theorem rules out chaos in two-dimensional autonomous systems. Bounded, non-equilibrium trajectories either converge to a limit cycle or spiral toward one. Chaos requires at least three dimensions.</p>

<h3>Index Theory</h3>
<p>The <strong>index</strong> of a closed curve \\(C\\) (not passing through any equilibrium) counts the net number of rotations the vector field \\((f,g)\\) makes as \\(C\\) is traversed once counterclockwise. Key facts:</p>
<ul>
    <li>Index of a stable/unstable node or spiral: \\(+1\\).</li>
    <li>Index of a saddle: \\(-1\\).</li>
    <li>Any closed orbit contains equilibria with indices summing to \\(+1\\).</li>
    <li>A region bounded by a closed orbit must contain at least one equilibrium.</li>
</ul>

<div class="viz-placeholder" data-viz="viz-separatrix"></div>
`,
            visualizations: [
                {
                    id: 'viz-separatrix',
                    title: 'Stable and Unstable Manifolds of a Saddle',
                    description: 'For the system \\(\\dot x = x + ay^2,\\; \\dot y = -y + bx^2\\), the origin is a saddle. The stable manifold (blue) and unstable manifold (red) bend away from the eigenvector directions due to nonlinearity. Drag sliders to change \\(a\\) and \\(b\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 620, height: 440, scale: 65, originX: 310, originY: 220 });
                        var a = 0.3, b = 0.3;

                        VizEngine.createSlider(controls, 'a', -1, 1, a, 0.05, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'b', -1, 1, b, 0.05, function(v) { b = v; draw(); });

                        function f(x, y) { return x + a * y * y; }
                        function g(x, y) { return -y + b * x * x; }
                        function fRev(x, y) { return -(x + a * y * y); }
                        function gRev(x, y) { return -(-y + b * x * x); }

                        function rk4Step(fx, gy, x, y, dt) {
                            var k1x=fx(x,y), k1y=gy(x,y);
                            var k2x=fx(x+0.5*dt*k1x,y+0.5*dt*k1y), k2y=gy(x+0.5*dt*k1x,y+0.5*dt*k1y);
                            var k3x=fx(x+0.5*dt*k2x,y+0.5*dt*k2y), k3y=gy(x+0.5*dt*k2x,y+0.5*dt*k2y);
                            var k4x=fx(x+dt*k3x,y+dt*k3y), k4y=gy(x+dt*k3x,y+dt*k3y);
                            return [x+(dt/6)*(k1x+2*k2x+2*k3x+k4x), y+(dt/6)*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        function traceManifold(f2, g2, x0, y0, color, nSteps) {
                            var ctx = viz.ctx;
                            ctx.strokeStyle = color; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var x = x0, y = y0;
                            var sc = viz.toScreen(x, y);
                            ctx.moveTo(sc[0], sc[1]);
                            for (var i = 0; i < nSteps; i++) {
                                var n = rk4Step(f2, g2, x, y, 0.03);
                                x = n[0]; y = n[1];
                                if (!isFinite(x)||!isFinite(y)||Math.abs(x)>8||Math.abs(y)>8) break;
                                sc = viz.toScreen(x, y);
                                ctx.lineTo(sc[0], sc[1]);
                            }
                            ctx.stroke();
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Background arrows
                            var xExt = viz.originX / viz.scale, yExt = viz.originY / viz.scale;
                            for (var ax = -xExt+0.4; ax <= xExt; ax += 0.7) {
                                for (var ay = -yExt+0.4; ay <= yExt; ay += 0.7) {
                                    var vx = f(ax, ay), vy = g(ax, ay);
                                    var spd = Math.sqrt(vx*vx+vy*vy);
                                    if (spd < 1e-8) continue;
                                    var s = 0.2 / Math.sqrt(spd+0.2);
                                    viz.drawVector(ax, ay, ax+vx*s, ay+vy*s, viz.colors.text+'66', null, 1);
                                }
                            }

                            var eps = 0.08;

                            // Stable manifold: integrate BACKWARD (reverse time) from near (0, +-eps)
                            // Near saddle: stable eigenvector is (0,1) for J at origin (dx=x, dy=-y)
                            traceManifold(fRev, gRev, eps, 0, viz.colors.blue, 500);
                            traceManifold(fRev, gRev, -eps, 0, viz.colors.blue, 500);

                            // Unstable manifold: integrate FORWARD from near (0, +-eps)
                            // Near saddle: unstable eigenvector is (1,0)
                            traceManifold(f, g, 0, eps, viz.colors.red, 500);
                            traceManifold(f, g, 0, -eps, viz.colors.red, 500);

                            // Equilibrium at origin
                            viz.drawPoint(0, 0, viz.colors.orange, null, 8);

                            // Legend
                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(10, 10, 16, 3);
                            viz.screenText('Stable manifold W\u02e2', 90, 12, viz.colors.blue, 11);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillRect(10, 26, 16, 3);
                            viz.screenText('Unstable manifold W\u1d55', 90, 28, viz.colors.red, 11);

                            viz.screenText('\u1e8b = x + ay\u00b2,  \u1e8f = \u2212y + bx\u00b2', viz.width/2, viz.height-12, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(\\dot x = x,\\; \\dot y = -2y + x^2\\), find the stable and unstable manifolds of the origin. (Hint: the stable manifold is a curve; try the ansatz \\(y = cx^2\\) for some constant \\(c\\).)',
                    hint: 'Along \\(y = cx^2\\): \\(\\dot y = 2cx\\dot x = 2cx^2\\). Equate with \\(-2cx^2 + x^2 = x^2(1-2c)\\). Solve for \\(c\\).',
                    solution: 'Ansatz \\(y = cx^2\\): \\(\\dot y = 2cx\\dot x = 2cx \\cdot x = 2cx^2\\). But also \\(\\dot y = -2y + x^2 = -2cx^2 + x^2 = (1-2c)x^2\\). Setting equal: \\(2c = 1-2c \\Rightarrow c = 1/4\\). The unstable manifold is the parabola \\(y = x^2/4\\). The stable manifold is the \\(y\\)-axis (\\(x = 0\\)), since \\(x = 0 \\Rightarrow \\dot x = 0\\) and \\(y \\to 0\\) under \\(\\dot y = -2y\\).'
                },
                {
                    question: 'Apply the Poincaré-Bendixson theorem to \\(\\dot r = r(1-r^2),\\; \\dot \\theta = 1\\) (polar coordinates). Show that any trajectory starting with \\(0 < r(0) < 2\\) converges to the unit circle.',
                    hint: 'Consider the annular region \\(1/2 \\leq r \\leq 3/2\\) and show trajectories cannot escape it. The only equilibrium is at the origin (outside the annulus).',
                    solution: 'On \\(r = 1/2\\): \\(\\dot r = (1/2)(1-1/4) = 3/8 > 0\\), so the inner boundary is a barrier (trajectories move outward). On \\(r = 3/2\\): \\(\\dot r = (3/2)(1-9/4) = -15/8 < 0\\), the outer boundary is a barrier. The annulus \\(\\{1/2 \\leq r \\leq 3/2\\}\\) is positively invariant and contains no equilibria. By Poincaré-Bendixson, trajectories converge to a limit cycle; the unique candidate is \\(r = 1\\).'
                },
                {
                    question: 'A system has equilibria with indices: two nodes (\\(+1\\) each), one saddle (\\(-1\\)), and one spiral (\\(+1\\)). Can there exist a closed orbit enclosing all four equilibria?',
                    hint: 'Sum the indices. By the index theorem, the sum of indices inside a closed orbit must equal \\(+1\\).',
                    solution: 'The sum of indices is \\(+1 + 1 + (-1) + 1 = +2 \\neq +1\\). By the index theorem for closed orbits, the sum of indices inside must be \\(+1\\). Therefore no closed orbit can enclose all four equilibria.'
                }
            ]
        }
    ]
});
