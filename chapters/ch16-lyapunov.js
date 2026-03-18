window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch16',
    number: 16,
    title: 'Lyapunov Stability',
    subtitle: 'Stability without solving: the energy method',
    sections: [
        // ================================================================
        // SECTION 1: Motivation — Stability Without Solutions
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Stability Without Solutions',
            content: `
<h2>Stability Without Solutions</h2>

<div class="env-block intuition">
    <div class="env-title">The Central Idea</div>
    <div class="env-body">
        <p>A pendulum at rest is stable: small pushes produce small swings. A pencil balanced on its tip is unstable: the slightest nudge causes it to fall. But to <em>prove</em> these statements rigorously, do we need to solve the differential equation first?</p>
        <p>Lyapunov's answer, published in 1892, is a resounding <strong>no</strong>. His method uses an auxiliary function — an energy-like quantity — to certify stability without ever finding the solution.</p>
    </div>
</div>

<p>Consider a nonlinear system \\(\\dot{x} = f(x)\\) with an equilibrium at the origin \\(f(0) = 0\\). Solving this system explicitly is often impossible. Yet questions about what happens <em>near</em> the origin are fundamental to engineering, physics, and control theory.</p>

<h3>Why Classical Linearization Is Not Enough</h3>

<p>Chapter 15 showed that the Jacobian at an equilibrium determines local behavior when eigenvalues have nonzero real part. But linearization fails in two important cases:</p>
<ul>
    <li><strong>Center case:</strong> if eigenvalues are purely imaginary, the linearization cannot distinguish a stable center from a spiraling attractor.</li>
    <li><strong>Global behavior:</strong> the Jacobian only captures an infinitesimally small neighborhood; Lyapunov's method can certify stability over a large region.</li>
</ul>

<h3>The Energy Analogy</h3>

<p>The physical intuition is simple. If a mechanical system has a total energy \\(E(x)\\) that is always <em>decreasing</em> along solutions, the system must be approaching the equilibrium where \\(E = 0\\). Lyapunov's stroke of genius was to generalize "energy" to any function with the right properties, freeing the method from any physical interpretation.</p>

<div class="env-block example">
    <div class="env-title">Motivating Example: Damped Oscillator</div>
    <div class="env-body">
        <p>The damped pendulum (small angle) satisfies</p>
        \\[\\ddot{\\theta} + b\\dot{\\theta} + \\theta = 0, \\quad b > 0.\\]
        <p>As a system with \\(x_1 = \\theta, x_2 = \\dot{\\theta}\\):</p>
        \\[\\dot{x}_1 = x_2, \\qquad \\dot{x}_2 = -x_1 - bx_2.\\]
        <p>The total mechanical energy is \\(E = \\tfrac{1}{2}x_1^2 + \\tfrac{1}{2}x_2^2\\). Computing \\(\\dot{E}\\) along trajectories:</p>
        \\[\\dot{E} = x_1\\dot{x}_1 + x_2\\dot{x}_2 = x_1 x_2 + x_2(-x_1 - bx_2) = -bx_2^2 \\leq 0.\\]
        <p>Energy is non-increasing! This alone certifies stability without solving the ODE.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-stability-types"></div>
`,
            visualizations: [
                {
                    id: 'viz-stability-types',
                    title: 'Three Types of Stability',
                    description: 'Compare stable (orbits remain close), asymptotically stable (orbits converge), and unstable (orbits escape) equilibria. Press Play to animate trajectories from the same initial conditions.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 600, height: 380, originX: 300, originY: 190, scale: 60 });

                        var t = 0;
                        var playing = false;
                        var type = 'stable';

                        var typeBtn = VizEngine.createButton(controls, 'Stable', function() {
                            type = 'stable'; typeBtn.textContent = 'Stable'; asymBtn.style.background = '#1a1a40'; unstBtn.style.background = '#1a1a40'; typeBtn.style.background = '#2a2a60';
                            t = 0;
                        });
                        var asymBtn = VizEngine.createButton(controls, 'Asymp. Stable', function() {
                            type = 'asym'; asymBtn.textContent = 'Asymp. Stable'; typeBtn.style.background = '#1a1a40'; unstBtn.style.background = '#1a1a40'; asymBtn.style.background = '#2a2a60';
                            t = 0;
                        });
                        var unstBtn = VizEngine.createButton(controls, 'Unstable', function() {
                            type = 'unstable'; unstBtn.textContent = 'Unstable'; typeBtn.style.background = '#1a1a40'; asymBtn.style.background = '#1a1a40'; unstBtn.style.background = '#2a2a60';
                            t = 0;
                        });
                        var playBtn = VizEngine.createButton(controls, 'Play', function() {
                            playing = !playing; playBtn.textContent = playing ? 'Pause' : 'Play';
                        });
                        typeBtn.style.background = '#2a2a60';

                        // Runge-Kutta step
                        function rk4(f, x, dt) {
                            var k1 = f(x);
                            var k2 = f([x[0] + dt/2*k1[0], x[1] + dt/2*k1[1]]);
                            var k3 = f([x[0] + dt/2*k2[0], x[1] + dt/2*k2[1]]);
                            var k4 = f([x[0] + dt*k3[0], x[1] + dt*k3[1]]);
                            return [x[0] + dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]),
                                    x[1] + dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1])];
                        }

                        function getSystem(tp) {
                            if (tp === 'stable')   return function(x) { return [-x[1], x[0]]; };          // pure rotation
                            if (tp === 'asym')     return function(x) { return [-x[0]-0.4*x[1], x[0]-0.4*x[1]]; }; // spiral in
                            if (tp === 'unstable') return function(x) { return [x[0]+0.2*x[1], -0.2*x[0]+x[1]]; }; // spiral out
                        }

                        // Pre-compute background trajectories
                        function trailFor(tp, x0, steps) {
                            var f = getSystem(tp);
                            var pts = [x0.slice()];
                            var x = x0.slice();
                            for (var i = 0; i < steps; i++) {
                                x = rk4(f, x, 0.04);
                                if (!isFinite(x[0]) || !isFinite(x[1]) || Math.sqrt(x[0]*x[0]+x[1]*x[1]) > 5) break;
                                pts.push(x.slice());
                            }
                            return pts;
                        }

                        var inits = [[0.8, 0.2], [-0.6, 0.6], [0.3, -0.7]];
                        var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange];
                        var maxSteps = 120;

                        function draw(ts) {
                            if (playing) t += 0.5;
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            var f = getSystem(type);
                            var stepShow = Math.min(Math.floor(t), maxSteps);

                            // Draw full faint trail
                            for (var ci = 0; ci < inits.length; ci++) {
                                var trail = trailFor(type, inits[ci], maxSteps);
                                if (trail.length < 2) continue;
                                var ctx = viz.ctx;
                                ctx.strokeStyle = colors[ci] + '33';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                for (var pi = 0; pi < trail.length; pi++) {
                                    var sc = viz.toScreen(trail[pi][0], trail[pi][1]);
                                    if (pi === 0) ctx.moveTo(sc[0], sc[1]); else ctx.lineTo(sc[0], sc[1]);
                                }
                                ctx.stroke();
                            }

                            // Draw animated portion
                            for (var ci = 0; ci < inits.length; ci++) {
                                var trail = trailFor(type, inits[ci], stepShow);
                                if (trail.length < 2) continue;
                                var ctx = viz.ctx;
                                ctx.strokeStyle = colors[ci];
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var pi = 0; pi < trail.length; pi++) {
                                    var sc = viz.toScreen(trail[pi][0], trail[pi][1]);
                                    if (pi === 0) ctx.moveTo(sc[0], sc[1]); else ctx.lineTo(sc[0], sc[1]);
                                }
                                ctx.stroke();
                                // head dot
                                var last = trail[trail.length - 1];
                                viz.drawPoint(last[0], last[1], colors[ci], null, 5);
                                // initial dot
                                viz.drawPoint(inits[ci][0], inits[ci][1], colors[ci] + '88', null, 4);
                            }

                            // Equilibrium
                            viz.drawPoint(0, 0, viz.colors.white, null, 6);

                            // Label
                            var label = type === 'stable' ? 'Stable (orbits stay close)' :
                                        type === 'asym'   ? 'Asymptotically Stable (converge)' :
                                                            'Unstable (escape)';
                            var col = type === 'stable' ? viz.colors.blue :
                                      type === 'asym'   ? viz.colors.teal : viz.colors.red;
                            viz.screenText(label, viz.width/2, 22, col, 14);
                            viz.screenText('Equilibrium at origin', viz.originX + 10, viz.originY - 10, viz.colors.text, 11, 'left');
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Consider \\(\\dot{x} = -x^3\\). Is the origin stable, asymptotically stable, or unstable? Explain informally using the sign of \\(\\dot{x}\\).',
                    hint: 'Check: when \\(x > 0\\) is \\(\\dot{x}\\) positive or negative? What about \\(x < 0\\)?',
                    solution: 'When \\(x > 0\\), \\(\\dot{x} = -x^3 < 0\\), so solutions decrease toward zero. When \\(x < 0\\), \\(\\dot{x} = -x^3 > 0\\), so solutions increase toward zero. Hence the origin is asymptotically stable. (A Lyapunov function \\(V = x^2\\) confirms this: \\(\\dot{V} = 2x(-x^3) = -2x^4 < 0\\) for \\(x \\neq 0\\).)'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Stability Definitions
        // ================================================================
        {
            id: 'sec-definitions',
            title: 'Stability Definitions',
            content: `
<h2>Stability Definitions</h2>

<p>We work with the autonomous system</p>
\\[\\dot{x} = f(x), \\quad x \\in \\mathbb{R}^n,\\]
<p>where \\(f: D \\to \\mathbb{R}^n\\) is continuously differentiable on an open set \\(D\\) containing the origin, and \\(f(0) = 0\\). We write \\(\\phi(t; x_0)\\) for the solution starting at \\(x_0\\).</p>

<div class="env-block definition">
    <div class="env-title">Definition 16.1 (Stable in the Sense of Lyapunov)</div>
    <div class="env-body">
        <p>The equilibrium \\(x = 0\\) is <strong>stable in the sense of Lyapunov</strong> (simply, <em>stable</em>) if for every \\(\\varepsilon > 0\\) there exists \\(\\delta > 0\\) such that</p>
        \\[\\|x_0\\| < \\delta \\implies \\|\\phi(t; x_0)\\| < \\varepsilon \\text{ for all } t \\geq 0.\\]
        <p>Informally: trajectories starting close stay close.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 16.2 (Asymptotically Stable)</div>
    <div class="env-body">
        <p>The equilibrium \\(x = 0\\) is <strong>asymptotically stable</strong> if it is stable <em>and</em> there exists \\(\\delta_0 > 0\\) such that</p>
        \\[\\|x_0\\| < \\delta_0 \\implies \\lim_{t \\to \\infty} \\phi(t; x_0) = 0.\\]
        <p>Informally: trajectories starting close stay close <em>and</em> eventually converge to the origin.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 16.3 (Unstable)</div>
    <div class="env-body">
        <p>The equilibrium \\(x = 0\\) is <strong>unstable</strong> if it is not stable: there exists \\(\\varepsilon > 0\\) such that for every \\(\\delta > 0\\) there is some \\(x_0\\) with \\(\\|x_0\\| < \\delta\\) and some \\(t^* \\geq 0\\) with</p>
        \\[\\|\\phi(t^*; x_0)\\| \\geq \\varepsilon.\\]
    </div>
</div>

<h3>Hierarchy of Stability</h3>

<p>The three notions are strictly ordered:</p>
\\[\\text{asymptotically stable} \\implies \\text{stable} \\implies \\text{not unstable}.\\]
<p>A <strong>center</strong> (purely imaginary eigenvalues in linear systems) is stable but <em>not</em> asymptotically stable: orbits remain on fixed curves and never converge.</p>

<div class="env-block remark">
    <div class="env-title">Global vs. Local</div>
    <div class="env-body">
        <p>Asymptotic stability is a <em>local</em> concept unless further qualified. The equilibrium is <strong>globally asymptotically stable</strong> (GAS) if \\(\\delta_0\\) can be taken to be \\(+\\infty\\) — every trajectory converges to the origin regardless of initial condition.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Linear Classification Revisited</div>
    <div class="env-body">
        <p>For \\(\\dot{x} = Ax\\), the stability of the origin depends on the eigenvalues of \\(A\\):</p>
        <ul>
            <li>All eigenvalues have negative real part: asymptotically stable.</li>
            <li>All eigenvalues have non-positive real part, purely imaginary ones are non-defective: stable (but not asymptotically stable if any imaginary eigenvalue exists).</li>
            <li>Any eigenvalue has positive real part: unstable.</li>
        </ul>
        <p>Lyapunov theory extends these ideas to nonlinear systems.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'For the linear system \\(\\dot{x}_1 = -2x_1,\\ \\dot{x}_2 = -3x_2\\), classify the origin. What is the explicit solution \\(\\phi(t;x_0)\\)?',
                    hint: 'The system is decoupled. Each equation is a scalar linear ODE.',
                    solution: 'The solution is \\(x_1(t) = x_{10}e^{-2t},\\ x_2(t) = x_{20}e^{-3t}\\). Since both components decay exponentially to zero for any initial condition, the origin is globally asymptotically stable. Eigenvalues are \\(-2\\) and \\(-3\\), both negative.'
                },
                {
                    question: 'For the center \\(\\dot{x}_1 = -x_2,\\ \\dot{x}_2 = x_1\\), show that \\(x_1(t)^2 + x_2(t)^2\\) is constant. What does this imply for stability?',
                    hint: 'Differentiate \\(r^2 = x_1^2 + x_2^2\\) with respect to \\(t\\) using the given equations.',
                    solution: '\\(\\frac{d}{dt}(x_1^2+x_2^2) = 2x_1\\dot{x}_1 + 2x_2\\dot{x}_2 = 2x_1(-x_2)+2x_2(x_1) = 0\\). So \\(r^2\\) is constant: every trajectory stays on a circle. Given \\(\\varepsilon > 0\\) choose \\(\\delta = \\varepsilon\\); then \\(\\|x_0\\| < \\delta\\) implies \\(\\|\\phi(t;x_0)\\| = \\|x_0\\| < \\varepsilon\\) for all \\(t\\). The origin is <em>stable</em>. But \\(r^2\\) never decreases, so the origin is <em>not</em> asymptotically stable.'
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

<p>The key idea: find a scalar function \\(V: D \\to \\mathbb{R}\\) that acts like a generalized energy. Its time derivative along solutions of \\(\\dot{x} = f(x)\\) is</p>
\\[\\dot{V}(x) = \\frac{d}{dt}V(\\phi(t;x)) \\Big|_{t=0} = \\nabla V(x) \\cdot f(x) = \\sum_{i=1}^n \\frac{\\partial V}{\\partial x_i} f_i(x).\\]
<p>No integration or solving is needed: \\(\\dot{V}\\) is computed purely algebraically.</p>

<div class="env-block definition">
    <div class="env-title">Definition 16.4 (Lyapunov Function)</div>
    <div class="env-body">
        <p>A continuously differentiable function \\(V: D \\to \\mathbb{R}\\) is a <strong>Lyapunov function</strong> on a neighborhood \\(U \\subset D\\) of the origin if:</p>
        <ol>
            <li>\\(V(0) = 0\\) and \\(V(x) > 0\\) for all \\(x \\in U \\setminus \\{0\\}\\)   (positive definite)</li>
            <li>\\(\\dot{V}(x) \\leq 0\\) for all \\(x \\in U\\)   (non-increasing along trajectories)</li>
        </ol>
        <p>If additionally \\(\\dot{V}(x) < 0\\) for \\(x \\neq 0\\), then \\(V\\) is a <em>strict</em> Lyapunov function.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.1 (Lyapunov Stability Theorem)</div>
    <div class="env-body">
        <p>Let \\(V\\) be a Lyapunov function on a neighborhood \\(U\\) of the origin for the system \\(\\dot{x} = f(x)\\).</p>
        <ul>
            <li>If \\(\\dot{V}(x) \\leq 0\\) on \\(U\\), then the origin is <strong>stable</strong>.</li>
            <li>If \\(\\dot{V}(x) < 0\\) on \\(U \\setminus \\{0\\}\\), then the origin is <strong>asymptotically stable</strong>.</li>
        </ul>
    </div>
</div>

<p><strong>Proof sketch (stability case).</strong> Given \\(\\varepsilon > 0\\), let \\(c = \\min_{\\|x\\| = \\varepsilon} V(x) > 0\\) (minimum on the \\(\\varepsilon\\)-sphere). By continuity of \\(V\\) and \\(V(0)=0\\), choose \\(\\delta\\) so that \\(\\|x\\| < \\delta\\) implies \\(V(x) < c\\). Since \\(\\dot{V} \\leq 0\\), the level sets \\(\\{V \\leq c\\}\\) are positively invariant. A trajectory starting inside \\(\\{V < c\\}\\) stays there, hence inside \\(\\{\\|x\\| < \\varepsilon\\}\\). \\(\\square\\)</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.2 (Global Asymptotic Stability)</div>
    <div class="env-body">
        <p>If \\(V: \\mathbb{R}^n \\to \\mathbb{R}\\) satisfies \\(V(0)=0\\), \\(V(x)>0\\) for \\(x \\neq 0\\), \\(\\dot{V}(x) < 0\\) for \\(x \\neq 0\\), and \\(V(x) \\to \\infty\\) as \\(\\|x\\| \\to \\infty\\) (radially unbounded), then the origin is <strong>globally asymptotically stable</strong>.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Nonlinear System</div>
    <div class="env-body">
        <p>Consider \\(\\dot{x}_1 = -x_1 + 2x_1^2 x_2,\\ \\dot{x}_2 = -x_2\\). Try \\(V = x_1^2 + x_2^2\\).</p>
        \\[\\dot{V} = 2x_1\\dot{x}_1 + 2x_2\\dot{x}_2 = 2x_1(-x_1+2x_1^2 x_2)+2x_2(-x_2)\\]
        \\[= -2x_1^2 + 4x_1^3 x_2 - 2x_2^2.\\]
        <p>Near the origin, the cubic term \\(4x_1^3 x_2\\) is negligible relative to \\(-2x_1^2 - 2x_2^2\\), so \\(\\dot{V} < 0\\) in a sufficiently small ball. The origin is locally asymptotically stable.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">There Is No Algorithm</div>
    <div class="env-body">
        <p>Constructing a Lyapunov function is an art. Common candidates: \\(V = x^TAx\\) (quadratic), \\(V = \\sum |x_i|^p\\), energy functions from physics, and sum-of-squares (SOS) polynomials computed via semidefinite programming. The converse theorems of Massera and Kurzweil guarantee that a smooth Lyapunov function <em>exists</em> for any asymptotically stable equilibrium, but do not say how to find it.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-lyapunov-function"></div>
<div class="viz-placeholder" data-viz="viz-level-curves-lyapunov"></div>
`,
            visualizations: [
                {
                    id: 'viz-lyapunov-function',
                    title: 'Lyapunov Function as a 3D Surface',
                    description: 'The Lyapunov function V(x,y) = x\u00b2 + y\u00b2 is a bowl. Trajectories of the damped system descend this bowl. Drag the slider to change the damping coefficient.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 420, originX: 280, originY: 210, scale: 1 });
                        var b = 0.5;
                        VizEngine.createSlider(controls, 'Damping b', 0.05, 2, b, 0.05, function(v) { b = v; });

                        // Isometric 3D projection
                        function proj3D(x, y, z) {
                            var px = 180 + (x - y) * 55;
                            var py = 210 - z * 38 + (x + y) * 22;
                            return [px, py];
                        }

                        function V(x, y) { return x*x + y*y; }

                        function draw(ts) {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw surface grid
                            var N = 20, range = 1.8;
                            // Columns back to front (painter's algorithm: i from N to 0)
                            for (var col = 0; col < 2; col++) {
                                for (var i = N; i >= 0; i--) {
                                    for (var j = (col === 0 ? N : 0); col === 0 ? j >= 0 : j <= N; col === 0 ? j-- : j++) {
                                        break; // We'll do it differently
                                    }
                                }
                            }
                            // Simple: draw quads sorted by depth
                            var quads = [];
                            for (var i = 0; i < N; i++) {
                                for (var j = 0; j < N; j++) {
                                    var x0 = -range + i*(2*range/N);
                                    var y0 = -range + j*(2*range/N);
                                    var x1 = x0 + 2*range/N, y1 = y0 + 2*range/N;
                                    var cx = (x0+x1)/2, cy = (y0+y1)/2;
                                    var depth = cx + cy;
                                    quads.push({x0,y0,x1,y1,depth});
                                }
                            }
                            quads.sort(function(a,b){ return a.depth - b.depth; });

                            quads.forEach(function(q) {
                                var z00 = Math.min(V(q.x0,q.y0), 5);
                                var z10 = Math.min(V(q.x1,q.y0), 5);
                                var z11 = Math.min(V(q.x1,q.y1), 5);
                                var z01 = Math.min(V(q.x0,q.y1), 5);
                                var p00 = proj3D(q.x0, q.y0, z00);
                                var p10 = proj3D(q.x1, q.y0, z10);
                                var p11 = proj3D(q.x1, q.y1, z11);
                                var p01 = proj3D(q.x0, q.y1, z01);
                                var avgV = (z00+z10+z11+z01)/4;
                                var t = Math.min(1, avgV / 4);
                                var r = Math.round(12 + t * 80), g = Math.round(60 + t*40), bl = Math.round(120 - t*60);
                                ctx.fillStyle = 'rgb('+r+','+g+','+bl+')';
                                ctx.strokeStyle = '#1a1a40';
                                ctx.lineWidth = 0.4;
                                ctx.beginPath();
                                ctx.moveTo(p00[0], p00[1]);
                                ctx.lineTo(p10[0], p10[1]);
                                ctx.lineTo(p11[0], p11[1]);
                                ctx.lineTo(p01[0], p01[1]);
                                ctx.closePath();
                                ctx.fill();
                                ctx.stroke();
                            });

                            // Animate a trajectory descending the bowl
                            var phase = (ts / 2000) % (2 * Math.PI);
                            var traj = [];
                            var px = 1.4 * Math.cos(phase), py = 1.0 * Math.sin(phase);
                            for (var k = 0; k < 60; k++) {
                                traj.push([px, py]);
                                // Euler step for damped system: x1'=-x1, x2'=-b*x2
                                var dt = 0.08;
                                var nx = px + dt*(-px - b*py);
                                var ny = py + dt*(px - b*py);
                                px = nx; py = ny;
                            }

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var k = 0; k < traj.length; k++) {
                                var z = Math.min(V(traj[k][0], traj[k][1]) + 0.05, 5.2);
                                var pp = proj3D(traj[k][0], traj[k][1], z);
                                if (k === 0) ctx.moveTo(pp[0], pp[1]); else ctx.lineTo(pp[0], pp[1]);
                            }
                            ctx.stroke();
                            var last = traj[traj.length-1];
                            var lz = Math.min(V(last[0],last[1])+0.05, 5.2);
                            var lp = proj3D(last[0], last[1], lz);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath(); ctx.arc(lp[0], lp[1], 5, 0, Math.PI*2); ctx.fill();

                            viz.screenText('V(x,y) = x\u00b2 + y\u00b2 (Lyapunov surface)', viz.width/2, 16, viz.colors.white, 13);
                            viz.screenText('Orange trajectory descends the bowl \u2192 asymptotically stable', viz.width/2, viz.height - 12, viz.colors.text, 11);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                },
                {
                    id: 'viz-level-curves-lyapunov',
                    title: 'Level Curves and Trajectory Flow',
                    description: 'Level curves of V(x,y) = x\u00b2 + y\u00b2 form circles. Trajectories of the damped spiral cross each level curve inward, certifying asymptotic stability. Drag the damping slider.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 400, originX: 280, originY: 200, scale: 70 });
                        var b = 0.5;
                        VizEngine.createSlider(controls, 'Damping b', 0.05, 2, b, 0.05, function(v) { b = v; });

                        function rk4(x, dt) {
                            function f(s) { return [-s[0] - b*s[1], s[0] - b*s[1]]; }
                            var k1 = f(x);
                            var k2 = f([x[0]+dt/2*k1[0], x[1]+dt/2*k1[1]]);
                            var k3 = f([x[0]+dt/2*k2[0], x[1]+dt/2*k2[1]]);
                            var k4 = f([x[0]+dt*k3[0], x[1]+dt*k3[1]]);
                            return [x[0]+dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]),
                                    x[1]+dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1])];
                        }

                        var t = 0;
                        var traj = [];

                        function draw(ts) {
                            t += 0.016;
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            // Draw level curves V = c for several c
                            var levels = [0.25, 0.5, 1.0, 1.5, 2.0, 2.5];
                            var lcolors = [viz.colors.purple, viz.colors.blue, viz.colors.teal, viz.colors.green, viz.colors.yellow, viz.colors.orange];
                            levels.forEach(function(c, ci) {
                                var r = Math.sqrt(c);
                                viz.drawCircle(0, 0, r, null, lcolors[ci] + '55', 1.5);
                                viz.screenText('V='+c, viz.originX + r*viz.scale + 4, viz.originY - 4, lcolors[ci], 10, 'left');
                            });

                            // Compute and draw trajectory
                            var steps = Math.floor(t / 0.05);
                            var x = [1.8, 0.5];
                            var pts = [x.slice()];
                            for (var k = 0; k < Math.min(steps, 300); k++) {
                                x = rk4(x, 0.05);
                                if (Math.sqrt(x[0]*x[0]+x[1]*x[1]) < 0.02) break;
                                pts.push(x.slice());
                            }

                            if (pts.length > 1) {
                                var ctx = viz.ctx;
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                for (var k = 0; k < pts.length; k++) {
                                    var sc = viz.toScreen(pts[k][0], pts[k][1]);
                                    if (k === 0) ctx.moveTo(sc[0], sc[1]); else ctx.lineTo(sc[0], sc[1]);
                                }
                                ctx.stroke();

                                var last = pts[pts.length-1];
                                viz.drawPoint(last[0], last[1], viz.colors.orange, null, 5);
                            }

                            // Initial dot
                            viz.drawPoint(1.8, 0.5, viz.colors.white, 'x\u2080', 5);
                            viz.drawPoint(0, 0, viz.colors.white, null, 6);

                            // V-dot annotation
                            viz.screenText('\u1E7B = \u2207V\u00b7f = -2bx\u00b2 - 2by\u00b2 = -2b(x\u00b2+y\u00b2) < 0', viz.width/2, viz.height - 18, viz.colors.teal, 12);

                            if (t > 15) t = 0; // loop
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the system \\(\\dot{x}_1 = -x_1^3,\\ \\dot{x}_2 = -x_2^3\\), use \\(V = x_1^2 + x_2^2\\) to prove asymptotic stability.',
                    hint: 'Compute \\(\\dot{V} = 2x_1\\dot{x}_1 + 2x_2\\dot{x}_2\\) and determine its sign.',
                    solution: '\\(\\dot{V} = 2x_1(-x_1^3) + 2x_2(-x_2^3) = -2x_1^4 - 2x_2^4\\). This is strictly negative for \\((x_1, x_2) \\neq (0,0)\\), and \\(V\\) is radially unbounded. By Theorem 16.2, the origin is globally asymptotically stable.'
                },
                {
                    question: 'For \\(\\dot{x}_1 = x_2,\\ \\dot{x}_2 = -x_1 - x_2^3\\), try \\(V = x_1^2 + x_2^2\\). Compute \\(\\dot{V}\\) and classify the origin.',
                    hint: 'Note that \\(\\dot{V}\\) may vanish on part of the phase plane. Which theorem applies?',
                    solution: '\\(\\dot{V} = 2x_1 x_2 + 2x_2(-x_1 - x_2^3) = 2x_1 x_2 - 2x_1 x_2 - 2x_2^4 = -2x_2^4 \\leq 0\\). Since \\(\\dot{V} = 0\\) only on the \\(x_1\\)-axis (\\(x_2 = 0\\)) rather than at the origin alone, this gives stability but not immediately asymptotic stability from Theorem 16.1. LaSalle\'s invariance principle (next section) closes the gap.'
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

<p>Theorem 16.1 requires \\(\\dot{V} < 0\\) strictly for asymptotic stability. But in many physical systems, \\(\\dot{V} = 0\\) on a set of positive measure (e.g., a damped system where dissipation vanishes when velocity is zero). LaSalle's principle handles precisely this case.</p>

<div class="env-block definition">
    <div class="env-title">Definition 16.5 (Positively Invariant Set)</div>
    <div class="env-body">
        <p>A set \\(S \\subset D\\) is <strong>positively invariant</strong> for \\(\\dot{x} = f(x)\\) if for every \\(x_0 \\in S\\), the solution \\(\\phi(t; x_0) \\in S\\) for all \\(t \\geq 0\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.3 (LaSalle's Invariance Principle)</div>
    <div class="env-body">
        <p>Let \\(\\Omega \\subset D\\) be a compact positively invariant set. Let \\(V: D \\to \\mathbb{R}\\) be continuously differentiable with \\(\\dot{V}(x) \\leq 0\\) on \\(\\Omega\\). Define</p>
        \\[E = \\{x \\in \\Omega : \\dot{V}(x) = 0\\}\\]
        <p>and let \\(M\\) be the largest positively invariant set contained in \\(E\\). Then every solution starting in \\(\\Omega\\) converges to \\(M\\) as \\(t \\to \\infty\\).</p>
    </div>
</div>

<p><strong>Key insight:</strong> \\(\\dot{V} \\leq 0\\) means the trajectory cannot escape the level set it starts on. The trajectory is "trapped" and must converge to the largest invariant subset of the place where \\(\\dot{V} = 0\\). If that set is just \\(\\{0\\}\\), asymptotic stability follows even though \\(\\dot{V}\\) is not strictly negative.</p>

<div class="env-block example">
    <div class="env-title">Example: Damped Pendulum (Revisited)</div>
    <div class="env-body">
        <p>System: \\(\\dot{x}_1 = x_2,\\ \\dot{x}_2 = -\\sin x_1 - bx_2\\) (\\(b > 0\\)) near \\((0,0)\\). Use \\(V = \\frac{1}{2}x_2^2 + 1 - \\cos x_1\\) (total energy).</p>
        \\[\\dot{V} = x_2\\dot{x}_2 + \\sin x_1 \\cdot \\dot{x}_1 = x_2(-\\sin x_1 - bx_2) + \\sin x_1 \\cdot x_2 = -bx_2^2.\\]
        <p>So \\(\\dot{V} = 0\\) when \\(x_2 = 0\\). Set \\(E = \\{(x_1, x_2) : x_2 = 0\\}\\). On this set, \\(\\dot{x}_2 = -\\sin x_1\\). For \\(\\phi(t)\\) to stay in \\(E\\) we need \\(x_2 \\equiv 0\\) and \\(\\dot{x}_2 \\equiv 0\\), so \\(\\sin x_1 = 0\\). Near the origin the only solution is \\(x_1 = 0\\). Thus \\(M = \\{(0,0)\\}\\), and by LaSalle, the origin is asymptotically stable.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">LaSalle Does Not Require V Positive Definite</div>
    <div class="env-body">
        <p>LaSalle's principle identifies the omega-limit set; it does not require \\(V\\) to be a Lyapunov function in the strict sense. However, to get convergence to the origin, the invariance argument for \\(M\\) must reduce \\(M\\) to \\(\\{0\\}\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-lasalle"></div>
`,
            visualizations: [
                {
                    id: 'viz-lasalle',
                    title: "LaSalle's Invariance Principle",
                    description: 'Trajectories approach the largest invariant set M within E = {x : V-dot = 0}. Here V = x\u00b2+y\u00b2 for the system x\u0307=-x+y\u00b2, y\u0307=-y. The set E is the y-axis (x=0), and the only invariant subset there is the origin.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 400, originX: 280, originY: 200, scale: 65 });

                        // System: x' = -x, y' = -y + x (converges to origin; V-dot = 0 on x=0 but only origin invariant)
                        function f(s) { return [-s[0], -s[1] + s[0]*s[0]]; }
                        function rk4(x, dt) {
                            var k1 = f(x), k2 = f([x[0]+dt/2*k1[0], x[1]+dt/2*k1[1]]);
                            var k3 = f([x[0]+dt/2*k2[0], x[1]+dt/2*k2[1]]);
                            var k4 = f([x[0]+dt*k3[0], x[1]+dt*k3[1]]);
                            return [x[0]+dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]),
                                    x[1]+dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1])];
                        }

                        var inits = [[1.8, 1.0], [-1.5, 0.8], [2.0, -1.2], [-1.8, -0.5]];
                        var tcolors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple];
                        var t = 0;

                        function draw(ts) {
                            t += 0.02;
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            // Shade E: the y-axis (x=0) region where V-dot=0
                            // V-dot = 2x*(-x) + 2y*(-y+x^2) = -2x^2 - 2y^2 + 2yx^2 ~ 0 near axis
                            // For simplicity: shade narrow band near x=0
                            var ctx = viz.ctx;
                            var [sx0] = viz.toScreen(-0.08, 0), [sx1] = viz.toScreen(0.08, 0);
                            ctx.fillStyle = viz.colors.yellow + '22';
                            ctx.fillRect(sx0, 0, sx1-sx0, viz.height);
                            ctx.strokeStyle = viz.colors.yellow + '77';
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([5,4]);
                            ctx.beginPath(); ctx.moveTo(sx0, 0); ctx.lineTo(sx0, viz.height); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(sx1, 0); ctx.lineTo(sx1, viz.height); ctx.stroke();
                            ctx.setLineDash([]);

                            var steps = Math.floor(t / 0.05);
                            inits.forEach(function(ic, ci) {
                                var x = ic.slice();
                                var pts = [x.slice()];
                                for (var k = 0; k < Math.min(steps, 400); k++) {
                                    x = rk4(x, 0.05);
                                    if (Math.sqrt(x[0]*x[0]+x[1]*x[1]) < 0.02) break;
                                    pts.push(x.slice());
                                }
                                if (pts.length < 2) return;
                                ctx.strokeStyle = tcolors[ci];
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                pts.forEach(function(p, i) {
                                    var sc = viz.toScreen(p[0], p[1]);
                                    if (i === 0) ctx.moveTo(sc[0], sc[1]); else ctx.lineTo(sc[0], sc[1]);
                                });
                                ctx.stroke();
                                var last = pts[pts.length-1];
                                viz.drawPoint(last[0], last[1], tcolors[ci], null, 4);
                                viz.drawPoint(ic[0], ic[1], tcolors[ci]+'88', null, 4);
                            });

                            viz.drawPoint(0, 0, viz.colors.white, null, 6);
                            viz.screenText('Yellow band: E = {\u1E7B = 0}', viz.width/2, 18, viz.colors.yellow, 12);
                            viz.screenText('All trajectories converge to M = {0} inside E', viz.width/2, viz.height - 14, viz.colors.text, 11);

                            if (t > 20) t = 0;
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: "For \\(\\dot{x}_1 = x_2,\\ \\dot{x}_2 = -x_1^3 - x_2\\), use \\(V = \\frac{1}{4}x_1^4 + \\frac{1}{2}x_2^2\\). Compute \\(\\dot{V}\\), identify \\(E\\), and apply LaSalle's principle.",
                    hint: 'Compute \\(\\nabla V = (x_1^3, x_2)\\) and dot with \\(f\\). Then check what invariant solutions can stay in \\(E\\).',
                    solution: '\\(\\dot{V} = x_1^3 x_2 + x_2(-x_1^3 - x_2) = -x_2^2 \\leq 0\\). So \\(E = \\{x_2 = 0\\}\\). On \\(E\\): \\(\\dot{x}_1 = x_2 = 0\\), so \\(x_1\\) is constant. Then \\(\\dot{x}_2 = -x_1^3\\). For the trajectory to stay in \\(E\\) we need \\(\\dot{x}_2 = 0\\), so \\(x_1 = 0\\). Thus \\(M = \\{0\\}\\). By LaSalle, every bounded trajectory converges to the origin — asymptotically stable.'
                },
                {
                    question: "State precisely what LaSalle's principle guarantees when \\(M\\) is not a single point but a closed orbit.",
                    hint: 'Think about a limit cycle: a closed curve that is itself an invariant set.',
                    solution: "If \\(M\\) is a closed orbit, LaSalle's principle says every trajectory starting in \\(\\Omega\\) converges to that closed orbit — the system has a limit cycle as its attractor, not a point equilibrium. The principle is powerful precisely because it identifies non-trivial attractors, not just equilibria."
                }
            ]
        },

        // ================================================================
        // SECTION 5: Applications
        // ================================================================
        {
            id: 'sec-examples',
            title: 'Applications',
            content: `
<h2>Applications</h2>

<h3>Application 1: Pendulum with Friction</h3>

<p>The nonlinear pendulum with friction:</p>
\\[\\dot{\\theta} = \\omega, \\qquad \\dot{\\omega} = -\\frac{g}{L}\\sin\\theta - \\frac{b}{m}\\omega,\\]
<p>with \\(b, g, L, m > 0\\). The total mechanical energy is</p>
\\[E(\\theta, \\omega) = \\underbrace{\\tfrac{1}{2}m L^2 \\omega^2}_{\\text{kinetic}} + \\underbrace{mgL(1-\\cos\\theta)}_{\\text{potential}}.\\]
<p>Note \\(E \\geq 0\\) with \\(E(0,0) = 0\\). Computing \\(\\dot{E}\\):</p>
\\[\\dot{E} = mL^2 \\omega \\dot{\\omega} + mgL\\sin\\theta \\cdot \\dot{\\theta}\\]
\\[= mL^2\\omega\\left(-\\frac{g}{L}\\sin\\theta - \\frac{b}{m}\\omega\\right) + mgL\\sin\\theta \\cdot \\omega\\]
\\[= -bL^2\\omega^2 \\leq 0.\\]
<p>Energy dissipates whenever \\(\\omega \\neq 0\\). The set \\(E_0 = \\{\\omega = 0\\}\\) is where \\(\\dot{E} = 0\\). On \\(E_0\\), requiring the motion to stay there forces \\(\\dot{\\omega} = -\\frac{g}{L}\\sin\\theta = 0\\), hence \\(\\theta = 0\\) near the origin. By LaSalle, the origin \\((\\theta, \\omega) = (0,0)\\) is asymptotically stable.</p>

<h3>Application 2: Gradient Systems</h3>

<p>A <strong>gradient system</strong> takes the form</p>
\\[\\dot{x} = -\\nabla V(x),\\]
<p>where \\(V: \\mathbb{R}^n \\to \\mathbb{R}\\) is a smooth potential. This says the system always moves in the direction of steepest descent of \\(V\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.4 (Gradient Systems are Globally Convergent)</div>
    <div class="env-body">
        <p>For a gradient system \\(\\dot{x} = -\\nabla V(x)\\), \\(V\\) itself is a Lyapunov function:</p>
        \\[\\dot{V} = \\nabla V \\cdot \\dot{x} = \\nabla V \\cdot (-\\nabla V) = -\\|\\nabla V\\|^2 \\leq 0.\\]
        <p>Moreover \\(\\dot{V} = 0\\) only at critical points of \\(V\\). If \\(V\\) has a unique global minimum at \\(x^*\\) and is radially unbounded, then every trajectory converges to \\(x^*\\).</p>
    </div>
</div>

<p>This is the mathematical foundation of <em>gradient descent</em> in optimization. Neural network training is, geometrically, a gradient system on a loss landscape.</p>

<div class="env-block example">
    <div class="env-title">Example: Double-Well Potential</div>
    <div class="env-body">
        <p>Let \\(V(x) = (x^2 - 1)^2\\). Then \\(\\dot{x} = -V'(x) = -4x(x^2-1)\\). Equilibria: \\(x = 0, \\pm 1\\). The origin is <em>unstable</em> (\\(V''(0) < 0\\)), while \\(\\pm 1\\) are stable (local minima). Each trajectory converges to whichever minimum its initial condition leads toward.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-energy-pendulum"></div>
<div class="viz-placeholder" data-viz="viz-gradient-system"></div>
`,
            visualizations: [
                {
                    id: 'viz-energy-pendulum',
                    title: 'Energy as Lyapunov Function: Damped Pendulum',
                    description: 'The total energy E = (1/2)\u03c9\u00b2 + (1-cos\u03b8) decreases along trajectories of the damped pendulum. Watch the energy time series decrease to zero.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 600, height: 420, originX: 300, originY: 210, scale: 55 });
                        var b = 0.5;
                        VizEngine.createSlider(controls, 'Damping b', 0.05, 2.0, b, 0.05, function(v) { b = v; t = 0; pts = null; });

                        function f(s) {
                            // theta=s[0], omega=s[1]
                            return [s[1], -Math.sin(s[0]) - b*s[1]];
                        }
                        function rk4(x, dt) {
                            var k1 = f(x), k2 = f([x[0]+dt/2*k1[0], x[1]+dt/2*k1[1]]);
                            var k3 = f([x[0]+dt/2*k2[0], x[1]+dt/2*k2[1]]);
                            var k4 = f([x[0]+dt*k3[0], x[1]+dt*k3[1]]);
                            return [x[0]+dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]),
                                    x[1]+dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1])];
                        }
                        function E(s) { return 0.5*s[1]*s[1] + (1 - Math.cos(s[0])); }

                        var t = 0, pts = null;
                        var ic = [2.0, 0.5];

                        function buildTraj() {
                            pts = [];
                            var x = ic.slice();
                            for (var k = 0; k < 400; k++) {
                                pts.push({ th: x[0], om: x[1], E: E(x), t: k*0.05 });
                                x = rk4(x, 0.05);
                            }
                        }
                        buildTraj();

                        var playing = true;
                        VizEngine.createButton(controls, 'Reset', function() { t = 0; });
                        VizEngine.createButton(controls, 'Play/Pause', function() { playing = !playing; });

                        function draw(ts) {
                            if (playing) t += 0.3;
                            if (t > pts.length - 1) t = pts.length - 1;

                            viz.clear();

                            // Left panel: phase portrait (theta, omega)
                            var ctx = viz.ctx;
                            // Divider
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(viz.width/2, 0); ctx.lineTo(viz.width/2, viz.height); ctx.stroke();

                            // Phase portrait axes (left half)
                            var lOx = viz.width/4, lOy = viz.height/2;
                            var sc = 50;
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.2;
                            ctx.beginPath(); ctx.moveTo(20, lOy); ctx.lineTo(viz.width/2-10, lOy); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(lOx, 20); ctx.lineTo(lOx, viz.height-20); ctx.stroke();

                            // Draw phase trajectory
                            var showN = Math.floor(t);
                            ctx.strokeStyle = viz.colors.blue + '55';
                            ctx.lineWidth = 1; ctx.beginPath();
                            for (var k = 0; k < pts.length; k++) {
                                var px = lOx + pts[k].th * sc;
                                var py = lOy - pts[k].om * sc;
                                if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2; ctx.beginPath();
                            for (var k = 0; k <= showN && k < pts.length; k++) {
                                var px = lOx + pts[k].th * sc;
                                var py = lOy - pts[k].om * sc;
                                if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            if (showN < pts.length) {
                                var hp = pts[showN];
                                ctx.fillStyle = viz.colors.blue;
                                ctx.beginPath(); ctx.arc(lOx + hp.th*sc, lOy - hp.om*sc, 5, 0, Math.PI*2); ctx.fill();
                            }

                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('\u03b8 (angle)', lOx, viz.height - 8);
                            ctx.save(); ctx.translate(14, lOy); ctx.rotate(-Math.PI/2);
                            ctx.fillText('\u03c9 (angular velocity)', 0, 0); ctx.restore();
                            ctx.fillStyle = viz.colors.white; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('Phase Portrait', lOx, 16);

                            // Right panel: energy vs time
                            var rLeft = viz.width/2 + 15, rRight = viz.width - 15;
                            var rBottom = viz.height - 40, rTop = 40;
                            var tMax = pts[pts.length-1].t;
                            var eMax = pts[0].E + 0.1;

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.2;
                            ctx.beginPath(); ctx.moveTo(rLeft, rBottom); ctx.lineTo(rRight, rBottom); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(rLeft, rBottom); ctx.lineTo(rLeft, rTop); ctx.stroke();

                            // Full faint E curve
                            ctx.strokeStyle = viz.colors.teal + '44'; ctx.lineWidth = 1; ctx.beginPath();
                            for (var k = 0; k < pts.length; k++) {
                                var px = rLeft + (pts[k].t/tMax)*(rRight-rLeft);
                                var py = rBottom - (pts[k].E/eMax)*(rBottom-rTop);
                                if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Animated E curve
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2.5; ctx.beginPath();
                            for (var k = 0; k <= showN && k < pts.length; k++) {
                                var px = rLeft + (pts[k].t/tMax)*(rRight-rLeft);
                                var py = rBottom - (pts[k].E/eMax)*(rBottom-rTop);
                                if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            if (showN < pts.length) {
                                var ep = pts[showN];
                                var epx = rLeft + (ep.t/tMax)*(rRight-rLeft);
                                var epy = rBottom - (ep.E/eMax)*(rBottom-rTop);
                                ctx.fillStyle = viz.colors.teal;
                                ctx.beginPath(); ctx.arc(epx, epy, 5, 0, Math.PI*2); ctx.fill();
                            }

                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('time t', (rLeft+rRight)/2, viz.height - 8);
                            ctx.fillStyle = viz.colors.white; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('Energy E(t) \u2192 0', (rLeft+rRight)/2, 16);
                            ctx.fillStyle = viz.colors.teal; ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('\u1E0A = -b\u03c9\u00b2 \u2264 0', (rLeft+rRight)/2, 30);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                },
                {
                    id: 'viz-gradient-system',
                    title: 'Gradient Systems: Descent on a Potential Landscape',
                    description: 'The system x\u0307 = -\u2207V(x) flows downhill on V. Trajectories always cross level curves inward. Drag the starting point to explore the landscape.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 580, height: 420, originX: 290, originY: 210, scale: 80 });

                        // V(x,y) = (x^2-1)^2 + y^2 (double well in x, parabola in y)
                        function V(x, y) { return (x*x - 1)*(x*x - 1) + y*y; }
                        function dVdx(x, y) { return 4*x*(x*x - 1); }
                        function dVdy(x, y) { return 2*y; }
                        function f(s) { return [-dVdx(s[0], s[1]), -dVdy(s[0], s[1])]; }

                        function rk4(x, dt) {
                            var k1 = f(x), k2 = f([x[0]+dt/2*k1[0], x[1]+dt/2*k1[1]]);
                            var k3 = f([x[0]+dt/2*k2[0], x[1]+dt/2*k2[1]]);
                            var k4 = f([x[0]+dt*k3[0], x[1]+dt*k3[1]]);
                            return [x[0]+dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]),
                                    x[1]+dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1])];
                        }

                        var pt = viz.addDraggable('start', 1.5, 1.0, viz.colors.orange, 9, null);

                        // Heatmap parameters
                        var heatDirty = true;
                        var heatCache = null;

                        function buildHeatmap() {
                            var pw = viz.canvas.width, ph = viz.canvas.height;
                            var imgData = viz.ctx.createImageData(pw, ph);
                            var data = imgData.data;
                            var xRange = [-2.5, 2.5], yRange = [-2.5, 2.5];
                            var vMin = 0, vMax = 4;
                            for (var py = 0; py < ph; py++) {
                                for (var px = 0; px < pw; px++) {
                                    var x = xRange[0] + (xRange[1]-xRange[0])*px/pw;
                                    var y = yRange[1] - (yRange[1]-yRange[0])*py/ph;
                                    var v = Math.min(V(x,y), vMax);
                                    var t = (v - vMin)/(vMax - vMin);
                                    // Cool-to-warm colormap
                                    var r = Math.round(10 + 60*t);
                                    var g = Math.round(20 + 50*t);
                                    var bl = Math.round(40 + 80*(1-t));
                                    var idx = (py*pw+px)*4;
                                    data[idx]=r; data[idx+1]=g; data[idx+2]=bl; data[idx+3]=255;
                                }
                            }
                            heatCache = imgData;
                        }

                        function draw(ts) {
                            viz.clear();

                            // Draw heatmap background
                            if (!heatCache) buildHeatmap();
                            var ctx = viz.ctx;
                            ctx.save(); ctx.setTransform(1,0,0,1,0,0);
                            ctx.putImageData(heatCache, 0, 0);
                            ctx.restore();

                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            // Level curves via contour-like circles (approximate)
                            [0.5, 1.0, 2.0, 3.5].forEach(function(c) {
                                // Draw contour by tracing
                                var ctx2 = viz.ctx;
                                ctx2.strokeStyle = '#ffffff22';
                                ctx2.lineWidth = 1;
                                // Draw as heatmap already shows structure; add labeled dashes for key levels
                                ctx2.setLineDash([3,5]);
                                // Approximate level as ellipses near minima for simplicity
                                ctx2.beginPath();
                                for (var angle = 0; angle <= 2*Math.PI + 0.1; angle += 0.05) {
                                    var rx = Math.sqrt(c)*0.7 + 0.05, ry = Math.sqrt(c);
                                    // Two wells at (1,0) and (-1,0)
                                    [[1,0],[-1,0]].forEach(function(ctr, ci) {
                                        var x = ctr[0] + rx*Math.cos(angle);
                                        var y = ctr[1] + ry*Math.sin(angle);
                                        var sc = viz.toScreen(x, y);
                                        if (angle < 0.06) ctx2.moveTo(sc[0], sc[1]); else ctx2.lineTo(sc[0], sc[1]);
                                    });
                                }
                                ctx2.stroke();
                                ctx2.setLineDash([]);
                            });

                            // Draw trajectory from drag point
                            var x = [pt.x, pt.y];
                            var pts_arr = [x.slice()];
                            for (var k = 0; k < 300; k++) {
                                x = rk4(x, 0.04);
                                var norm = Math.sqrt((x[0]*x[0])*(x[0]*x[0]) + x[1]*x[1]);
                                if (!isFinite(x[0]) || Math.abs(x[0])>3 || Math.abs(x[1])>3) break;
                                pts_arr.push(x.slice());
                                if (Math.sqrt(dVdx(x[0],x[1])**2 + dVdy(x[0],x[1])**2) < 0.01) break;
                            }

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            pts_arr.forEach(function(p, i) {
                                var sc = viz.toScreen(p[0], p[1]);
                                if (i === 0) ctx.moveTo(sc[0], sc[1]); else ctx.lineTo(sc[0], sc[1]);
                            });
                            ctx.stroke();

                            var last = pts_arr[pts_arr.length-1];
                            viz.drawPoint(last[0], last[1], viz.colors.yellow, null, 5);

                            // Minima
                            viz.drawPoint(1, 0, viz.colors.green, 'min', 7);
                            viz.drawPoint(-1, 0, viz.colors.green, 'min', 7);
                            viz.drawPoint(0, 0, viz.colors.red, 'saddle', 6);

                            viz.drawDraggables();
                            viz.screenText('V(x,y) = (x\u00b2-1)\u00b2 + y\u00b2   |   \u1E8B = -\u2207V', viz.width/2, 16, viz.colors.white, 13);
                            viz.screenText('Drag orange point to explore', viz.width/2, viz.height-12, viz.colors.text, 11);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the gradient system \\(\\dot{x} = -\\nabla V\\) with \\(V(x,y) = x^2 + 2y^2\\), find the equilibrium and show that every trajectory converges to it.',
                    hint: 'Compute \\(\\nabla V\\), write the system, and use Theorem 16.4.',
                    solution: '\\(\\nabla V = (2x, 4y)\\), so the system is \\(\\dot{x} = -2x, \\dot{y} = -4y\\). Unique equilibrium: origin. \\(\\dot{V} = 2x(-2x) + 4y(-4y) = -4x^2 - 16y^2 < 0\\) for \\((x,y) \\neq (0,0)\\). Since \\(V \\to \\infty\\), the origin is globally asymptotically stable.'
                },
                {
                    question: 'Show that for any gradient system \\(\\dot{x} = -\\nabla V\\), the trajectory is always orthogonal to the level curves of \\(V\\).',
                    hint: 'The level curve \\(V(x) = c\\) has tangent direction \\(v\\) satisfying \\(\\nabla V \\cdot v = 0\\). What direction does \\(\\dot{x}\\) point?',
                    solution: 'The velocity vector is \\(\\dot{x} = -\\nabla V\\). The tangent to any level curve \\(V(x) = c\\) is any vector \\(v\\) perpendicular to \\(\\nabla V\\), i.e., \\(\\nabla V \\cdot v = 0\\). The velocity \\(-\\nabla V\\) is parallel to \\(\\nabla V\\), hence perpendicular to \\(v\\). So trajectories are always orthogonal to level curves — they follow the lines of steepest descent.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge to Nonlinear Control
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Looking Forward',
            content: `
<h2>Looking Forward: Lyapunov in Nonlinear Control</h2>

<p>Lyapunov's method is the cornerstone of modern nonlinear control theory. The ideas from this chapter extend in several powerful directions.</p>

<h3>Control Lyapunov Functions</h3>

<p>In control systems \\(\\dot{x} = f(x, u)\\), a <strong>Control Lyapunov Function (CLF)</strong> \\(V\\) satisfies: for every \\(x \\neq 0\\), there exists a control \\(u\\) such that \\(\\dot{V}(x,u) < 0\\). The existence of a CLF guarantees that the system can be stabilized, and the CLF directly suggests how to design the control law.</p>

<h3>Stability of Limit Cycles</h3>

<p>Chapter 17 will analyze <em>limit cycles</em> — isolated closed orbits. Lyapunov-like functions (or Poincare maps) certify that nearby trajectories spiral onto the limit cycle. The Poincare-Bendixson theorem, combined with LaSalle's principle, pins down when such cycles must exist.</p>

<h3>Input-to-State Stability</h3>

<p>For systems driven by external inputs, <strong>Input-to-State Stability (ISS)</strong> generalizes Lyapunov stability: the state is bounded by a function of the input's magnitude. ISS is certified by an ISS-Lyapunov function satisfying \\(\\dot{V} \\leq -\\alpha(\\|x\\|) + \\gamma(\\|u\\|)\\) for appropriate class-\\(\\mathcal{K}\\) functions \\(\\alpha, \\gamma\\).</p>

<h3>Lyapunov Exponents and Chaos</h3>

<p>Chapter 19 will encounter <strong>Lyapunov exponents</strong> — the average exponential rates at which nearby trajectories diverge. Positive Lyapunov exponents characterize chaotic behavior. This is Lyapunov's idea turned on its head: instead of bounding divergence (stability), we measure it (chaos).</p>

<div class="env-block remark">
    <div class="env-title">Converse Lyapunov Theorems</div>
    <div class="env-body">
        <p>A deep result in the theory (Massera, 1956; Kurzweil, 1956) says: if the origin is asymptotically stable, then a smooth Lyapunov function <em>necessarily exists</em>. This means Lyapunov's method is not merely sufficient — for autonomous systems with continuous right-hand sides, it is also necessary. The practical challenge remains finding the function explicitly.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Computational Tools</div>
    <div class="env-body">
        <p>Modern software (DSOS/SDSOS in MATLAB/Python, Julia's SumOfSquares.jl) searches for polynomial Lyapunov functions by solving convex optimization problems. Sum-of-squares (SOS) programming can automatically certify stability of polynomial vector fields by finding quadratic, quartic, or higher-degree \\(V\\) satisfying the necessary sign conditions.</p>
    </div>
</div>

<h3>Summary of Chapter 16</h3>
<ul>
    <li><strong>Stability</strong> is defined via \\(\\varepsilon\\)-\\(\\delta\\) conditions on trajectories; asymptotic stability adds convergence.</li>
    <li>A <strong>Lyapunov function</strong> \\(V > 0\\) with \\(\\dot{V} \\leq 0\\) certifies stability without solving the ODE.</li>
    <li>Strict \\(\\dot{V} < 0\\) gives asymptotic stability; radial unboundedness gives global results.</li>
    <li><strong>LaSalle's principle</strong> handles \\(\\dot{V} \\leq 0\\) when the set \\(\\{\\dot{V}=0\\}\\) contains no full trajectory other than the equilibrium.</li>
    <li>Physical energy is often a natural Lyapunov function; gradient systems automatically descend their potential.</li>
</ul>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Explain in one paragraph why the existence of a Lyapunov function proves stability without any explicit knowledge of the solution \\(\\phi(t; x_0)\\).',
                    hint: 'Think about level sets of \\(V\\) as "barriers" for the trajectory.',
                    solution: 'A Lyapunov function \\(V\\) with \\(\\dot{V} \\leq 0\\) means \\(V(\\phi(t;x_0))\\) is non-increasing in time. The sublevel sets \\(\\{V \\leq c\\}\\) are therefore positively invariant: once a trajectory enters such a set, it cannot leave. By choosing \\(c\\) small enough (using continuity of \\(V\\) at 0), we guarantee that a trajectory starting in \\(\\{V < c\\} \\subset \\{\\|x\\| < \\varepsilon\\}\\) remains there forever. No formula for \\(\\phi\\) is needed; the geometry of \\(V\\)\'s level sets does all the work.'
                },
                {
                    question: 'For the system \\(\\dot{x} = -x + y^2,\\ \\dot{y} = -y\\), use \\(V = x^2 + y^2\\). Compute \\(\\dot{V}\\) and determine whether it certifies asymptotic stability directly or whether LaSalle is needed.',
                    hint: 'Complete the computation of \\(\\dot{V}\\) and determine its sign near the origin.',
                    solution: '\\(\\dot{V} = 2x(-x+y^2)+2y(-y) = -2x^2+2xy^2-2y^2\\). Factor: \\(= -2(x^2+y^2) + 2xy^2\\). Near the origin, \\(|2xy^2| \\leq |y|^2(1+x^2)\\) is small relative to \\(2(x^2+y^2)\\), so \\(\\dot{V} < 0\\) in a small ball. Theorem 16.1 directly certifies local asymptotic stability — no need for LaSalle here.'
                },
                {
                    question: '(Challenge) A function \\(V: \\mathbb{R}^n \\to \\mathbb{R}\\) is called positive semi-definite if \\(V(x) \\geq 0\\) for all \\(x\\) but \\(V(x) = 0\\) may hold for \\(x \\neq 0\\). Explain why a positive semi-definite \\(V\\) with \\(\\dot{V} \\leq 0\\) does not, by itself, certify stability.',
                    hint: 'Construct or imagine a counterexample: a trajectory that escapes while \\(V\\) stays small.',
                    solution: 'If \\(V(x) = 0\\) for \\(x \\neq 0\\), then the level set \\(\\{V \\leq c\\}\\) for any \\(c > 0\\) may include points arbitrarily far from the origin. A trajectory can stay in \\(\\{V \\leq c\\}\\) (so \\(V\\) is non-increasing) yet drift to infinity through the "flat" region where \\(V = 0\\). The positive definite requirement — \\(V(x) > 0\\) for \\(x \\neq 0\\) — ensures that small values of \\(V\\) actually correspond to small \\(\\|x\\|\\), so the sublevel sets \\(\\{V \\leq c\\}\\) are bounded near the origin.'
                }
            ]
        }
    ]
});
