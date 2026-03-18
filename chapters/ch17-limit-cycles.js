window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch17',
    number: 17,
    title: 'Limit Cycles & Poincaré-Bendixson',
    subtitle: 'Self-sustained oscillations and the topology of the plane',
    sections: [

        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Motivation</h2>

<div class="env-block intuition">
    <div class="env-title">Oscillations That Sustain Themselves</div>
    <div class="env-body">
        <p>A pendulum, once set in motion, gradually loses energy and spirals toward rest. A forced pendulum, driven by an external oscillation, eventually locks onto the driving frequency. But some systems oscillate <em>on their own</em>, at a fixed amplitude and period determined entirely by the system's internal dynamics, not by initial conditions or external forcing. The beating heart, the firing neuron, the breathing rhythm: these are all examples of <strong>self-sustained oscillations</strong>.</p>
        <p>Mathematically, self-sustained oscillations correspond to <strong>isolated closed orbits</strong> in the phase plane, called <em>limit cycles</em>. Understanding when they exist, and when they cannot, is one of the central achievements of qualitative ODE theory.</p>
    </div>
</div>

<p>In Chapters 15 and 16 we studied equilibria of planar systems \\(\\dot{x} = f(x,y),\\; \\dot{y} = g(x,y)\\). We classified them (nodes, spirals, saddles, centers) and analyzed stability. But equilibria are only one type of long-run behavior. Trajectories in the plane can also:</p>

<ul>
    <li>approach a <strong>closed orbit</strong> (limit cycle) as \\(t \\to \\infty\\),</li>
    <li>connect saddle points via <strong>heteroclinic orbits</strong>, or</li>
    <li>exhibit more complex recurrent behavior.</li>
</ul>

<p>The remarkable Poincaré-Bendixson theorem tells us that in the plane, the options are actually quite limited. Once we rule out equilibria, the only possibility is a closed orbit. This topological rigidity makes two-dimensional dynamics far more tractable than higher-dimensional systems, where chaos can occur.</p>

<h3>Two Fundamental Problems</h3>

<ol>
    <li><strong>Existence:</strong> How do we prove a limit cycle exists? (Poincaré-Bendixson trapping argument)</li>
    <li><strong>Non-existence:</strong> How do we prove a limit cycle cannot exist? (Bendixson and Dulac criteria)</li>
</ol>

<p>By the end of this chapter we will have tools for both, anchored by the canonical example of the Van der Pol oscillator.</p>

<div class="env-block remark">
    <div class="env-title">Historical Context</div>
    <div class="env-body">
        <p>Henri Poincaré introduced limit cycles in his 1881-1886 memoirs on curves defined by differential equations, inventing the qualitative theory of ODEs in the process. Ivar Bendixson's 1901 paper added the negative criterion and the theorem now bearing both names. Balthasar van der Pol, a Dutch engineer at Philips, discovered his eponymous oscillator while studying vacuum tube circuits in the 1920s. His 1926 paper in the <em>Philosophical Magazine</em> described self-sustained relaxation oscillations and noted (in a footnote) that he heard irregular noise in certain parameter regimes — an early observation of what we now call chaos in forced nonlinear oscillators.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Limit Cycles
        // ================================================================
        {
            id: 'sec-limit-cycles',
            title: 'Limit Cycles',
            content: `
<h2>Limit Cycles</h2>

<p>A <strong>closed orbit</strong> (periodic orbit) of \\(\\dot{\\mathbf{x}} = \\mathbf{f}(\\mathbf{x})\\) is a trajectory that is itself a closed curve in the phase plane, corresponding to a periodic solution \\(\\mathbf{x}(t+T) = \\mathbf{x}(t)\\) for some period \\(T > 0\\).</p>

<div class="env-block definition">
    <div class="env-title">Definition (Limit Cycle)</div>
    <div class="env-body">
        <p>A <strong>limit cycle</strong> is an isolated closed orbit. "Isolated" means there is a neighborhood of the closed orbit containing no other closed orbits.</p>
        <p>A limit cycle \\(\\Gamma\\) is:</p>
        <ul>
            <li><strong>Stable</strong> (attracting): nearby trajectories spiral toward \\(\\Gamma\\) as \\(t \\to +\\infty\\).</li>
            <li><strong>Unstable</strong> (repelling): nearby trajectories spiral away from \\(\\Gamma\\) as \\(t \\to +\\infty\\) (toward \\(\\Gamma\\) as \\(t \\to -\\infty\\)).</li>
            <li><strong>Semi-stable</strong>: attracting from one side, repelling from the other.</li>
        </ul>
    </div>
</div>

<p>Contrast a limit cycle with a <em>center</em>: a center is surrounded by a family of concentric closed orbits (all nearby points are also on closed orbits). This is a non-isolated configuration. A limit cycle sits alone; nearby trajectories are not closed but spiral toward or away from it.</p>

<h3>Why "Limit"?</h3>

<p>A stable limit cycle is the \\(\\omega\\)-limit set of nearby trajectories. The <strong>\\(\\omega\\)-limit set</strong> of a trajectory \\(\\mathbf{x}(t)\\) is the set of all accumulation points as \\(t \\to +\\infty\\):</p>
\\[
\\omega(\\mathbf{x}_0) = \\{\\mathbf{p} : \\exists\\, t_n \\to +\\infty \\text{ with } \\mathbf{x}(t_n) \\to \\mathbf{p}\\}.
\\]
<p>If \\(\\Gamma\\) is a stable limit cycle and \\(\\mathbf{x}_0\\) is in its basin of attraction, then \\(\\omega(\\mathbf{x}_0) = \\Gamma\\).</p>

<h3>A Simple Example</h3>

<p>Consider the system in polar coordinates:</p>
\\[
\\dot{r} = r(1 - r^2), \\quad \\dot{\\theta} = 1.
\\]
<p>The unit circle \\(r = 1\\) is invariant: \\(\\dot{r} = 0\\) there. For \\(r < 1\\), \\(\\dot{r} > 0\\) (trajectories move outward). For \\(r > 1\\), \\(\\dot{r} < 0\\) (trajectories move inward). So \\(r = 1\\) is a <strong>stable limit cycle</strong>. The origin is an unstable equilibrium.</p>

<p>Converting to Cartesian coordinates: \\(\\dot{x} = x - y - x(x^2+y^2)\\), \\(\\dot{y} = y + x - y(x^2+y^2)\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.1 (Stability via Characteristic Exponent)</div>
    <div class="env-body">
        <p>Let \\(\\Gamma\\) be a closed orbit with period \\(T\\). Define the <strong>characteristic exponent</strong></p>
        \\[
        \\sigma = \\frac{1}{T} \\int_0^T \\left(\\frac{\\partial f}{\\partial x} + \\frac{\\partial g}{\\partial y}\\right)\\Bigg|_{\\mathbf{x}(t)}\\, dt
        = \\frac{1}{T} \\oint_\\Gamma \\nabla \\cdot \\mathbf{f}\\, dt.
        \\]
        <p>If \\(\\sigma < 0\\), the cycle is stable. If \\(\\sigma > 0\\), it is unstable.</p>
    </div>
</div>

<p>This is the continuous-time analog of the Floquet multiplier for periodic orbits.</p>

<div class="viz-placeholder" data-viz="viz-limit-cycle"></div>
<div class="viz-placeholder" data-viz="viz-unstable-limit-cycle"></div>
`,
            visualizations: [
                {
                    id: 'viz-limit-cycle',
                    title: 'Stable Limit Cycle',
                    description: 'Trajectories spiral in from outside and out from inside toward the unit circle r = 1. The system is ṙ = r(1 − r²), θ̇ = 1.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 480, scale: 80 });

                        var t = 0;
                        var trails = [];
                        var numTrails = 8;

                        // Initial conditions: inside and outside the limit cycle
                        function initTrails() {
                            trails = [];
                            var radii = [0.3, 0.5, 0.7, 0.9, 1.3, 1.6, 1.9, 2.1];
                            var angles = [0, Math.PI/4, Math.PI/2, 3*Math.PI/4, Math.PI, 5*Math.PI/4, 3*Math.PI/2, 7*Math.PI/4];
                            for (var i = 0; i < numTrails; i++) {
                                var r0 = radii[i];
                                var th0 = angles[i];
                                trails.push({
                                    x: r0 * Math.cos(th0),
                                    y: r0 * Math.sin(th0),
                                    history: [],
                                    color: r0 < 1 ? viz.colors.teal : viz.colors.orange
                                });
                            }
                        }
                        initTrails();

                        function rk4Step(x, y, dt) {
                            function dxdt(x, y) { var r2 = x*x+y*y; return x - y - x*r2; }
                            function dydt(x, y) { var r2 = x*x+y*y; return y + x - y*r2; }
                            var k1x = dxdt(x, y), k1y = dydt(x, y);
                            var k2x = dxdt(x+0.5*dt*k1x, y+0.5*dt*k1y), k2y = dydt(x+0.5*dt*k1x, y+0.5*dt*k1y);
                            var k3x = dxdt(x+0.5*dt*k2x, y+0.5*dt*k2y), k3y = dydt(x+0.5*dt*k2x, y+0.5*dt*k2y);
                            var k4x = dxdt(x+dt*k3x, y+dt*k3y), k4y = dydt(x+dt*k3x, y+dt*k3y);
                            return [x + dt*(k1x+2*k2x+2*k3x+k4x)/6, y + dt*(k1y+2*k2y+2*k3y+k4y)/6];
                        }

                        var playing = true;
                        var playBtn = VizEngine.createButton(controls, 'Pause', function() {
                            playing = !playing;
                            playBtn.textContent = playing ? 'Pause' : 'Play';
                        });
                        VizEngine.createButton(controls, 'Reset', function() {
                            t = 0; initTrails();
                        });

                        var maxHistory = 300;

                        viz.animate(function(ts) {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            // Draw limit cycle
                            viz.drawCircle(0, 0, 1, null, viz.colors.blue + 'cc', 2.5);
                            viz.drawText('Γ (r = 1)', 0.72, 0.72, viz.colors.blue, 12);

                            // Draw origin equilibrium
                            viz.drawPoint(0, 0, viz.colors.red, null, 5);
                            viz.drawText('unstable\nequil.', 0, -0.25, viz.colors.red, 10);

                            if (playing) {
                                var dt = 0.025;
                                for (var i = 0; i < trails.length; i++) {
                                    var tr = trails[i];
                                    tr.history.push([tr.x, tr.y]);
                                    if (tr.history.length > maxHistory) tr.history.shift();
                                    var nxt = rk4Step(tr.x, tr.y, dt);
                                    tr.x = nxt[0]; tr.y = nxt[1];
                                }
                                t += dt;
                            }

                            // Draw trails
                            var ctx = viz.ctx;
                            for (var i = 0; i < trails.length; i++) {
                                var tr = trails[i];
                                var hist = tr.history;
                                if (hist.length < 2) continue;
                                ctx.strokeStyle = tr.color;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (var j = 0; j < hist.length; j++) {
                                    var s = viz.toScreen(hist[j][0], hist[j][1]);
                                    j === 0 ? ctx.moveTo(s[0], s[1]) : ctx.lineTo(s[0], s[1]);
                                }
                                ctx.stroke();
                                // Arrow head at current position
                                var s = viz.toScreen(tr.x, tr.y);
                                ctx.fillStyle = tr.color;
                                ctx.beginPath(); ctx.arc(s[0], s[1], 4, 0, Math.PI*2); ctx.fill();
                            }

                            // Legend
                            viz.screenText('Teal: start inside  |  Orange: start outside', viz.width/2, viz.height - 16, viz.colors.text, 11);
                        });
                        return viz;
                    }
                },
                {
                    id: 'viz-unstable-limit-cycle',
                    title: 'Unstable Limit Cycle',
                    description: 'Trajectories are repelled from the cycle r = 1. System: ṙ = r(r² − 1), θ̇ = 1. Inside, orbits collapse to the stable origin; outside, orbits escape.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 480, scale: 80 });

                        var trails = [];

                        function initTrails() {
                            trails = [];
                            var radii = [0.6, 0.75, 0.88, 0.95, 1.05, 1.15, 1.3, 1.5];
                            var angles = [0, Math.PI/3, 2*Math.PI/3, Math.PI, 4*Math.PI/3, 5*Math.PI/3, Math.PI/6, 5*Math.PI/6];
                            for (var i = 0; i < radii.length; i++) {
                                var r0 = radii[i];
                                trails.push({
                                    x: r0 * Math.cos(angles[i]),
                                    y: r0 * Math.sin(angles[i]),
                                    history: [],
                                    color: r0 < 1 ? viz.colors.teal : viz.colors.orange
                                });
                            }
                        }
                        initTrails();

                        function rk4Step(x, y, dt) {
                            function dxdt(x, y) { var r2 = x*x+y*y; return x*(r2-1) - y; }
                            function dydt(x, y) { var r2 = x*x+y*y; return y*(r2-1) + x; }
                            var k1x = dxdt(x, y), k1y = dydt(x, y);
                            var k2x = dxdt(x+0.5*dt*k1x, y+0.5*dt*k1y), k2y = dydt(x+0.5*dt*k1x, y+0.5*dt*k1y);
                            var k3x = dxdt(x+0.5*dt*k2x, y+0.5*dt*k2y), k3y = dydt(x+0.5*dt*k2x, y+0.5*dt*k2y);
                            var k4x = dxdt(x+dt*k3x, y+dt*k3y), k4y = dydt(x+dt*k3x, y+dt*k3y);
                            return [x + dt*(k1x+2*k2x+2*k3x+k4x)/6, y + dt*(k1y+2*k2y+2*k3y+k4y)/6];
                        }

                        var playing = true;
                        var playBtn = VizEngine.createButton(controls, 'Pause', function() {
                            playing = !playing;
                            playBtn.textContent = playing ? 'Pause' : 'Play';
                        });
                        VizEngine.createButton(controls, 'Reset', function() { initTrails(); });

                        var maxHistory = 250;

                        viz.animate(function() {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            // Unstable limit cycle
                            viz.drawCircle(0, 0, 1, null, viz.colors.red + 'cc', 2.5);
                            viz.drawText('Γ (unstable)', 0.72, 0.72, viz.colors.red, 12);
                            // Stable origin
                            viz.drawPoint(0, 0, viz.colors.green, null, 6);
                            viz.drawText('stable', 0, -0.22, viz.colors.green, 10);

                            if (playing) {
                                var dt = 0.02;
                                for (var i = 0; i < trails.length; i++) {
                                    var tr = trails[i];
                                    var r2 = tr.x*tr.x + tr.y*tr.y;
                                    if (r2 > 9) continue; // out of view
                                    tr.history.push([tr.x, tr.y]);
                                    if (tr.history.length > maxHistory) tr.history.shift();
                                    var nxt = rk4Step(tr.x, tr.y, dt);
                                    tr.x = nxt[0]; tr.y = nxt[1];
                                }
                            }

                            var ctx = viz.ctx;
                            for (var i = 0; i < trails.length; i++) {
                                var tr = trails[i];
                                var hist = tr.history;
                                if (hist.length < 2) continue;
                                ctx.strokeStyle = tr.color;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (var j = 0; j < hist.length; j++) {
                                    var s = viz.toScreen(hist[j][0], hist[j][1]);
                                    j === 0 ? ctx.moveTo(s[0], s[1]) : ctx.lineTo(s[0], s[1]);
                                }
                                ctx.stroke();
                                var s = viz.toScreen(tr.x, tr.y);
                                var r2 = tr.x*tr.x + tr.y*tr.y;
                                if (r2 < 9) {
                                    ctx.fillStyle = tr.color;
                                    ctx.beginPath(); ctx.arc(s[0], s[1], 4, 0, Math.PI*2); ctx.fill();
                                }
                            }
                            viz.screenText('Teal: inside (→ origin)  |  Orange: outside (→ infinity)', viz.width/2, viz.height-16, viz.colors.text, 11);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the system \\(\\dot{r} = r(1-r^2)\\), \\(\\dot{\\theta} = 1\\), verify that \\(r=1\\) is a limit cycle by showing (a) \\(r=1\\) is invariant, (b) trajectories with \\(r<1\\) move outward, and (c) trajectories with \\(r>1\\) move inward.',
                    hint: 'Evaluate \\(\\dot{r}\\) for \\(r<1\\), \\(r=1\\), and \\(r>1\\).',
                    solution: '(a) At \\(r=1\\): \\(\\dot{r} = 1(1-1)=0\\), so \\(r\\) does not change — the circle is invariant. (b) For \\(0 < r < 1\\): \\(1-r^2 > 0\\) so \\(\\dot{r} > 0\\), trajectories move outward. (c) For \\(r > 1\\): \\(1-r^2 < 0\\) so \\(\\dot{r} < 0\\), trajectories move inward. Thus all nearby trajectories approach \\(r=1\\), confirming it is a stable limit cycle.'
                },
                {
                    question: 'Compute the characteristic exponent \\(\\sigma\\) for the limit cycle \\(r=1\\) of the system \\(\\dot{x} = x - y - x(x^2+y^2)\\), \\(\\dot{y} = y + x - y(x^2+y^2)\\). Is the cycle stable?',
                    hint: 'Compute \\(\\partial f/\\partial x + \\partial g/\\partial y\\) and integrate around \\(r=1\\) over one period \\(T = 2\\pi\\).',
                    solution: '\\(\\frac{\\partial f}{\\partial x} = 1 - 3x^2 - y^2\\), \\(\\frac{\\partial g}{\\partial y} = 1 - x^2 - 3y^2\\). On \\(r=1\\): \\(\\nabla\\cdot\\mathbf{f} = 2 - 4(x^2+y^2) = 2-4 = -2\\). The integral over one period \\(T=2\\pi\\) gives \\(\\sigma = \\frac{1}{2\\pi}\\int_0^{2\\pi}(-2)\\,dt = -2 < 0\\). The cycle is stable.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Van der Pol Oscillator
        // ================================================================
        {
            id: 'sec-van-der-pol',
            title: 'Van der Pol Oscillator',
            content: `
<h2>Van der Pol Oscillator</h2>

<p>The Van der Pol oscillator is the prototype nonlinear oscillator with a self-sustained limit cycle. It arises from a harmonic oscillator with a nonlinear damping term:</p>

\\[
\\ddot{x} - \\mu(1 - x^2)\\dot{x} + x = 0, \\quad \\mu > 0.
\\]

<p>The term \\(-\\mu(1-x^2)\\dot{x}\\) acts as negative damping (energy injection) when \\(|x| < 1\\) and positive damping (energy dissipation) when \\(|x| > 1\\). This self-regulating mechanism drives the system toward a unique periodic orbit regardless of initial conditions.</p>

<h3>Phase Plane Form</h3>

<p>Set \\(y = \\dot{x}\\), yielding the planar system:</p>
\\[
\\dot{x} = y, \\quad \\dot{y} = \\mu(1-x^2)y - x.
\\]

<p>The origin is the only equilibrium. Its Jacobian at \\((0,0)\\) is</p>
\\[
J = \\begin{pmatrix} 0 & 1 \\\\ -1 & \\mu \\end{pmatrix},
\\]
with trace \\(\\mu > 0\\), so the origin is an unstable spiral (or node for large \\(\\mu\\)). The phase portrait must contain a stable limit cycle surrounding the origin, by Poincaré-Bendixson (which we prove in the next section).</p>

<h3>Two Regimes</h3>

<p><strong>Small \\(\\mu\\):</strong> The limit cycle is nearly circular with radius \\(\\approx 2\\). The oscillation is close to sinusoidal: \\(x(t) \\approx 2\\cos(t)\\).</p>

<p><strong>Large \\(\\mu\\):</strong> The system exhibits <strong>relaxation oscillations</strong>. The trajectory spends most of its time moving slowly along the cubic nullcline \\(y = x - x^3/3\\) (the \\(\\dot{y}=0\\) curve in Liénard coordinates) punctuated by rapid jumps. The period scales as \\(T \\approx (3 - 2\\ln 2)\\mu \\approx 1.614\\mu\\).</p>

<h3>Liénard Form</h3>

<p>The substitution \\(y = \\dot{x} - \\mu(x - x^3/3)\\) transforms the equation into <strong>Liénard form</strong>:</p>
\\[
\\dot{x} = y - \\mu F(x), \\quad \\dot{y} = -x,
\\]
where \\(F(x) = x^3/3 - x\\). The Liénard plane makes the relaxation structure transparent: the \\(\\dot{x}=0\\) nullcline is the cubic \\(y = \\mu F(x)\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.2 (Liénard's Theorem)</div>
    <div class="env-body">
        <p>Consider \\(\\ddot{x} + f(x)\\dot{x} + g(x) = 0\\) where \\(f, g\\) are \\(C^1\\), \\(g(x)x > 0\\) for \\(x \\neq 0\\), \\(f(-x) = f(x)\\) (even), \\(g(-x) = -g(x)\\) (odd), and \\(F(x) = \\int_0^x f(s)\\,ds\\) has exactly one positive zero \\(x^*\\) with \\(F(x) < 0\\) for \\(0 < x < x^*\\) and \\(F(x) \\to +\\infty\\) as \\(x \\to \\infty\\).</p>
        <p>Then the system has exactly one limit cycle, which is stable.</p>
    </div>
</div>

<p>The Van der Pol equation satisfies Liénard's conditions with \\(f(x) = \\mu(x^2-1)\\) and \\(g(x) = x\\).</p>

<div class="viz-placeholder" data-viz="viz-van-der-pol"></div>
<div class="viz-placeholder" data-viz="viz-relaxation"></div>
`,
            visualizations: [
                {
                    id: 'viz-van-der-pol',
                    title: 'Van der Pol Oscillator',
                    description: 'Phase portrait with μ slider. Watch the limit cycle transition from a nearly circular orbit (small μ) to a relaxation oscillation shape (large μ).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 500, scale: 55 });
                        var mu = 1.0;
                        var trails = [];

                        VizEngine.createSlider(controls, 'μ', 0.1, 4.0, mu, 0.1, function(v) {
                            mu = v; initTrails();
                        });

                        function initTrails() {
                            trails = [];
                            var starts = [
                                [0.3, 0.0], [0.8, 0.5], [0.1, -0.3],  // inside
                                [4.0, 0.0], [-3.5, 1.0], [2.5, -3.5]  // outside
                            ];
                            var cols = [viz.colors.teal, viz.colors.teal, viz.colors.teal,
                                        viz.colors.orange, viz.colors.orange, viz.colors.orange];
                            for (var i = 0; i < starts.length; i++) {
                                trails.push({ x: starts[i][0], y: starts[i][1], history: [], color: cols[i] });
                            }
                        }
                        initTrails();

                        function rk4Step(x, y, dt) {
                            function dx(x, y) { return y; }
                            function dy(x, y) { return mu*(1-x*x)*y - x; }
                            var k1x = dx(x,y), k1y = dy(x,y);
                            var k2x = dx(x+0.5*dt*k1x, y+0.5*dt*k1y), k2y = dy(x+0.5*dt*k1x, y+0.5*dt*k1y);
                            var k3x = dx(x+0.5*dt*k2x, y+0.5*dt*k2y), k3y = dy(x+0.5*dt*k2x, y+0.5*dt*k2y);
                            var k4x = dx(x+dt*k3x, y+dt*k3y), k4y = dy(x+dt*k3x, y+dt*k3y);
                            return [x+dt*(k1x+2*k2x+2*k3x+k4x)/6, y+dt*(k1y+2*k2y+2*k3y+k4y)/6];
                        }

                        var playing = true;
                        var playBtn = VizEngine.createButton(controls, 'Pause', function() {
                            playing = !playing;
                            playBtn.textContent = playing ? 'Pause' : 'Play';
                        });
                        VizEngine.createButton(controls, 'Reset', function() { initTrails(); });

                        var maxHistory = 400;

                        viz.animate(function() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Label
                            viz.screenText('μ = ' + mu.toFixed(1), viz.width - 70, 20, viz.colors.yellow, 13);
                            viz.drawText('ẋ = y', -4.2, 3.8, viz.colors.text, 11);
                            viz.drawText('ẏ = μ(1−x²)y − x', -4.2, 3.4, viz.colors.text, 11);

                            viz.drawPoint(0, 0, viz.colors.red, null, 5);

                            if (playing) {
                                var dt = 0.018;
                                for (var i = 0; i < trails.length; i++) {
                                    var tr = trails[i];
                                    var r2 = tr.x*tr.x + tr.y*tr.y;
                                    if (r2 > 100) continue;
                                    tr.history.push([tr.x, tr.y]);
                                    if (tr.history.length > maxHistory) tr.history.shift();
                                    var nxt = rk4Step(tr.x, tr.y, dt);
                                    tr.x = nxt[0]; tr.y = nxt[1];
                                }
                            }

                            var ctx = viz.ctx;
                            for (var i = 0; i < trails.length; i++) {
                                var tr = trails[i];
                                var hist = tr.history;
                                if (hist.length < 2) continue;
                                ctx.strokeStyle = tr.color;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (var j = 0; j < hist.length; j++) {
                                    var s = viz.toScreen(hist[j][0], hist[j][1]);
                                    j === 0 ? ctx.moveTo(s[0], s[1]) : ctx.lineTo(s[0], s[1]);
                                }
                                ctx.stroke();
                                var s = viz.toScreen(tr.x, tr.y);
                                var r2cur = tr.x*tr.x + tr.y*tr.y;
                                if (r2cur < 100) {
                                    ctx.fillStyle = tr.color;
                                    ctx.beginPath(); ctx.arc(s[0], s[1], 4, 0, Math.PI*2); ctx.fill();
                                }
                            }

                            viz.screenText('Teal: inner starts  |  Orange: outer starts', viz.width/2, viz.height-16, viz.colors.text, 11);
                        });
                        return viz;
                    }
                },
                {
                    id: 'viz-relaxation',
                    title: 'Relaxation Oscillations (Large μ)',
                    description: 'For large μ, the Van der Pol orbit follows the cubic nullcline (slow manifold) with rapid jumps. The Liénard plane makes the slow-fast structure visible.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 500, scale: 45 });
                        var mu = 3.0;

                        VizEngine.createSlider(controls, 'μ', 1.0, 5.0, mu, 0.5, function(v) {
                            mu = v; initOrbit();
                        });

                        var orbitPath = [];

                        function initOrbit() {
                            // Integrate in Lienard form: dx = y - mu*F(x), dy = -x
                            // F(x) = x^3/3 - x
                            orbitPath = [];
                            var x = 0.01, y = -2.0;
                            for (var i = 0; i < 8000; i++) {
                                var dt = 0.006;
                                function F(x) { return x*x*x/3 - x; }
                                function dx(x, y) { return y - mu*F(x); }
                                function dy2(x, y) { return -x; }
                                var k1x = dx(x,y), k1y = dy2(x,y);
                                var k2x = dx(x+0.5*dt*k1x, y+0.5*dt*k1y), k2y = dy2(x+0.5*dt*k1x, y+0.5*dt*k1y);
                                var k3x = dx(x+0.5*dt*k2x, y+0.5*dt*k2y), k3y = dy2(x+0.5*dt*k2x, y+0.5*dt*k2y);
                                var k4x = dx(x+dt*k3x, y+dt*k3y), k4y = dy2(x+dt*k3x, y+dt*k3y);
                                x += dt*(k1x+2*k2x+2*k3x+k4x)/6;
                                y += dt*(k1y+2*k2y+2*k3y+k4y)/6;
                                if (i > 2000) orbitPath.push([x, y]);
                            }
                        }
                        initOrbit();

                        var animT = 0;
                        var playing = true;
                        var playBtn = VizEngine.createButton(controls, 'Pause', function() {
                            playing = !playing;
                            playBtn.textContent = playing ? 'Pause' : 'Play';
                        });

                        viz.animate(function() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            viz.screenText('μ = ' + mu.toFixed(1) + '  (Liénard plane: u = ẋ − μF(x))', viz.width/2, 18, viz.colors.yellow, 12);

                            // Draw slow manifold: u = 0 => y = mu*F(x)
                            var ctx = viz.ctx;
                            ctx.strokeStyle = viz.colors.purple;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([5, 4]);
                            ctx.beginPath();
                            var started = false;
                            for (var xi = -3.5; xi <= 3.5; xi += 0.02) {
                                var yNullcline = mu * (xi*xi*xi/3 - xi);
                                if (Math.abs(yNullcline) > 6) { started = false; continue; }
                                var s = viz.toScreen(xi, yNullcline);
                                started ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]);
                                started = true;
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);
                            viz.drawText('slow manifold', 2.5, -4.8, viz.colors.purple, 11);

                            // Full orbit
                            if (orbitPath.length > 1) {
                                ctx.strokeStyle = viz.colors.teal + '55';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                for (var j = 0; j < orbitPath.length; j++) {
                                    var s = viz.toScreen(orbitPath[j][0], orbitPath[j][1]);
                                    j === 0 ? ctx.moveTo(s[0], s[1]) : ctx.lineTo(s[0], s[1]);
                                }
                                ctx.stroke();
                            }

                            // Animated point
                            if (playing) animT = (animT + 3) % orbitPath.length;
                            if (orbitPath.length > 0) {
                                var tail = 120;
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                for (var k = Math.max(0, animT - tail); k <= animT; k++) {
                                    var s = viz.toScreen(orbitPath[k][0], orbitPath[k][1]);
                                    k === Math.max(0, animT - tail) ? ctx.moveTo(s[0], s[1]) : ctx.lineTo(s[0], s[1]);
                                }
                                ctx.stroke();
                                var sp = viz.toScreen(orbitPath[animT][0], orbitPath[animT][1]);
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath(); ctx.arc(sp[0], sp[1], 5, 0, Math.PI*2); ctx.fill();
                            }

                            viz.drawPoint(0, 0, viz.colors.red, null, 4);
                            viz.screenText('Purple dashed: slow manifold y = μF(x)', viz.width/2, viz.height-16, viz.colors.text, 11);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the origin is the only equilibrium of the Van der Pol system \\(\\dot{x}=y\\), \\(\\dot{y}=\\mu(1-x^2)y-x\\). Classify it for \\(\\mu > 0\\) small.',
                    hint: 'Set \\(\\dot{x}=\\dot{y}=0\\) and solve. Then linearize.',
                    solution: 'Setting \\(\\dot{x}=y=0\\) and \\(\\dot{y}=-x=0\\) gives \\((x,y)=(0,0)\\). The Jacobian is \\(J = \\begin{pmatrix}0&1\\\\-1&\\mu\\end{pmatrix}\\). Trace \\(=\\mu>0\\), determinant \\(=1>0\\), discriminant \\(=\\mu^2-4<0\\) for \\(\\mu<2\\). So for \\(0<\\mu<2\\) the origin is an unstable spiral; for \\(\\mu>2\\), an unstable node.'
                },
                {
                    question: 'For the Van der Pol equation with small \\(\\mu\\), use the energy argument to explain why the amplitude of oscillation converges to 2. (Consider the energy function \\(E = \\frac{1}{2}x^2 + \\frac{1}{2}y^2\\) for the unperturbed \\(\\mu=0\\) system.)',
                    hint: 'Compute \\(\\dot{E}\\) for the Van der Pol system and integrate over one unperturbed orbit \\(x = 2\\cos t, y = -2\\sin t\\).',
                    solution: '\\(\\dot{E} = x\\dot{x} + y\\dot{y} = y[\\mu(1-x^2)y-x] + xy = \\mu(1-x^2)y^2\\). On the circle \\(x=2\\cos t, y=-2\\sin t\\): \\(\\dot{E} = \\mu(1-4\\cos^2 t)\\cdot 4\\sin^2 t\\). Averaging over \\([0,2\\pi]\\): \\(\\langle\\dot{E}\\rangle = \\frac{4\\mu}{2\\pi}\\int_0^{2\\pi}(1-4\\cos^2 t)\\sin^2 t\\,dt = 0\\). The energy neither grows nor decays on \\(r=2\\), consistent with a limit cycle at radius \\(r\\approx 2\\) for small \\(\\mu\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Poincaré-Bendixson Theorem
        // ================================================================
        {
            id: 'sec-poincare-bendixson',
            title: 'Poincaré-Bendixson Theorem',
            content: `
<h2>Poincaré-Bendixson Theorem</h2>

<p>The Poincaré-Bendixson theorem is the cornerstone result in the qualitative theory of planar ODEs. It says that if a trajectory is trapped in a bounded region and cannot approach an equilibrium, then it must approach a periodic orbit.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.3 (Poincaré-Bendixson)</div>
    <div class="env-body">
        <p>Let \\(\\dot{\\mathbf{x}} = \\mathbf{f}(\\mathbf{x})\\) with \\(\\mathbf{f} \\in C^1(\\mathbb{R}^2)\\). Let \\(\\mathbf{x}(t)\\) be a solution that remains in a <strong>compact</strong> (closed and bounded) region \\(R\\) for all \\(t \\geq t_0\\). If \\(R\\) contains no equilibrium points, then:</p>
        <ol>
            <li>The \\(\\omega\\)-limit set \\(\\omega(\\mathbf{x}_0)\\) is a closed orbit.</li>
            <li>If \\(\\mathbf{x}(t)\\) is itself a closed orbit, then \\(\\omega(\\mathbf{x}_0) = \\{\\mathbf{x}(t) : t \\geq 0\\}\\).</li>
        </ol>
    </div>
</div>

<p>The key geometric idea behind the proof is the <strong>Jordan curve theorem</strong>: any simple closed curve in the plane divides it into an inside and an outside. A solution curve cannot cross itself (by uniqueness of ODEs), so if it enters an annular region with no equilibria, it must spiral toward the inner or outer boundary — and the only invariant sets are periodic orbits.</p>

<h3>Using the Theorem: Trapping Regions</h3>

<p>In practice, we apply Poincaré-Bendixson by constructing a <strong>trapping region</strong>:</p>

<div class="env-block definition">
    <div class="env-title">Definition (Trapping Region)</div>
    <div class="env-body">
        <p>A compact set \\(R\\) is a <strong>trapping region</strong> (or positively invariant set) if the vector field \\(\\mathbf{f}\\) points inward (or tangentially) on all of \\(\\partial R\\). That is, for every boundary point \\(\\mathbf{p} \\in \\partial R\\):</p>
        \\[\\mathbf{f}(\\mathbf{p}) \\cdot \\hat{n}(\\mathbf{p}) \\leq 0,\\]
        <p>where \\(\\hat{n}\\) is the outward unit normal.</p>
    </div>
</div>

<p><strong>Strategy for proving existence of a limit cycle:</strong></p>
<ol>
    <li>Find a compact, positively invariant annular region \\(R\\) (outer boundary minus a hole around any equilibria).</li>
    <li>Verify \\(R\\) contains no equilibria.</li>
    <li>Conclude: every trajectory entering \\(R\\) converges to a periodic orbit in \\(R\\).</li>
</ol>

<h3>Application to Van der Pol</h3>

<p>For the Van der Pol oscillator with \\(\\mu > 0\\):</p>
<ul>
    <li><strong>Inner boundary:</strong> The origin is an unstable spiral, so a small circle around it is repelling — trajectories leave a small disk.</li>
    <li><strong>Outer boundary:</strong> For large \\(R\\), the energy function \\(E = x^2/2 + y^2/2\\) satisfies \\(\\dot{E} = \\mu(1-x^2)y^2 < 0\\) on the outer boundary (when \\(x^2 > 1\\) dominates), so trajectories enter a large disk.</li>
</ul>
<p>The annular region between a small circle and a large circle is a trapping region with no equilibria, so Poincaré-Bendixson guarantees a limit cycle exists.</p>

<div class="env-block remark">
    <div class="env-title">Why Only in the Plane?</div>
    <div class="env-body">
        <p>The Poincaré-Bendixson theorem is fundamentally two-dimensional. In \\(\\mathbb{R}^3\\), a bounded trajectory with no equilibria in its \\(\\omega\\)-limit set can exhibit <strong>chaotic</strong> behavior (the Lorenz attractor being the classic example). The Jordan curve theorem that constrains planar dynamics has no analog in higher dimensions.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-poincare-bendixson"></div>
`,
            visualizations: [
                {
                    id: 'viz-poincare-bendixson',
                    title: 'Trapping Region: Poincaré-Bendixson',
                    description: 'An annular trapping region with no equilibria forces trajectories to approach a limit cycle. The inner disk excludes the unstable origin; the outer circle traps trajectories inward.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 500, scale: 58 });
                        var rInner = 0.5;
                        var rOuter = 3.5;
                        var mu = 1.5;
                        var trails = [];
                        var showRegion = true;

                        function initTrails() {
                            trails = [];
                            var configs = [
                                { r: 0.6,  angle: 0 },
                                { r: 0.8,  angle: Math.PI/2 },
                                { r: 0.55, angle: Math.PI },
                                { r: 0.7,  angle: 3*Math.PI/2 },
                                { r: 3.2,  angle: Math.PI/6 },
                                { r: 3.4,  angle: 2*Math.PI/3 },
                                { r: 3.1,  angle: 4*Math.PI/3 },
                            ];
                            for (var i = 0; i < configs.length; i++) {
                                var c = configs[i];
                                trails.push({
                                    x: c.r * Math.cos(c.angle),
                                    y: c.r * Math.sin(c.angle),
                                    history: [],
                                    color: c.r < 2 ? viz.colors.teal : viz.colors.orange
                                });
                            }
                        }
                        initTrails();

                        function rk4Step(x, y, dt) {
                            function dx(x, y) { return y; }
                            function dy(x, y) { return mu*(1-x*x)*y - x; }
                            var k1x = dx(x,y), k1y = dy(x,y);
                            var k2x = dx(x+0.5*dt*k1x, y+0.5*dt*k1y), k2y = dy(x+0.5*dt*k1x, y+0.5*dt*k1y);
                            var k3x = dx(x+0.5*dt*k2x, y+0.5*dt*k2y), k3y = dy(x+0.5*dt*k2x, y+0.5*dt*k2y);
                            var k4x = dx(x+dt*k3x, y+dt*k3y), k4y = dy(x+dt*k3x, y+dt*k3y);
                            return [x+dt*(k1x+2*k2x+2*k3x+k4x)/6, y+dt*(k1y+2*k2y+2*k3y+k4y)/6];
                        }

                        var playing = true;
                        var playBtn = VizEngine.createButton(controls, 'Pause', function() {
                            playing = !playing;
                            playBtn.textContent = playing ? 'Pause' : 'Play';
                        });
                        VizEngine.createButton(controls, 'Toggle region', function() { showRegion = !showRegion; });
                        VizEngine.createButton(controls, 'Reset', function() { initTrails(); });

                        var maxHistory = 500;

                        viz.animate(function() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Trapping region
                            if (showRegion) {
                                var ctx = viz.ctx;
                                var [ox, oy] = viz.toScreen(0, 0);
                                ctx.save();
                                ctx.beginPath();
                                ctx.arc(ox, oy, rOuter * viz.scale, 0, Math.PI*2, false);
                                ctx.arc(ox, oy, rInner * viz.scale, 0, Math.PI*2, true);
                                ctx.fillStyle = viz.colors.blue + '18';
                                ctx.fill();
                                ctx.restore();

                                viz.drawCircle(0, 0, rOuter, null, viz.colors.blue + '99', 2);
                                viz.drawCircle(0, 0, rInner, null, viz.colors.yellow + '99', 2);
                                viz.drawText('outer boundary', 0, rOuter + 0.2, viz.colors.blue, 10);
                                viz.drawText('inner boundary', 0, rInner + 0.2, viz.colors.yellow, 10);
                            }

                            // Arrows on boundaries showing flow direction
                            if (showRegion) {
                                // Outer: inward arrows
                                for (var a = 0; a < 2*Math.PI; a += Math.PI/3) {
                                    var bx = rOuter*Math.cos(a), by = rOuter*Math.sin(a);
                                    var nxt = rk4Step(bx, by, 0.3);
                                    viz.drawVector(bx, by, nxt[0], nxt[1], viz.colors.blue + 'cc', null, 1.5);
                                }
                                // Inner: outward arrows
                                for (var a = 0; a < 2*Math.PI; a += Math.PI/3) {
                                    var bx = rInner*Math.cos(a), by = rInner*Math.sin(a);
                                    var nxt = rk4Step(bx, by, 0.3);
                                    viz.drawVector(bx, by, nxt[0], nxt[1], viz.colors.yellow + 'cc', null, 1.5);
                                }
                            }

                            if (playing) {
                                var dt = 0.02;
                                for (var i = 0; i < trails.length; i++) {
                                    var tr = trails[i];
                                    tr.history.push([tr.x, tr.y]);
                                    if (tr.history.length > maxHistory) tr.history.shift();
                                    var nxt = rk4Step(tr.x, tr.y, dt);
                                    tr.x = nxt[0]; tr.y = nxt[1];
                                }
                            }

                            var ctx = viz.ctx;
                            for (var i = 0; i < trails.length; i++) {
                                var tr = trails[i];
                                if (tr.history.length < 2) continue;
                                ctx.strokeStyle = tr.color;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (var j = 0; j < tr.history.length; j++) {
                                    var s = viz.toScreen(tr.history[j][0], tr.history[j][1]);
                                    j === 0 ? ctx.moveTo(s[0], s[1]) : ctx.lineTo(s[0], s[1]);
                                }
                                ctx.stroke();
                                var s = viz.toScreen(tr.x, tr.y);
                                ctx.fillStyle = tr.color;
                                ctx.beginPath(); ctx.arc(s[0], s[1], 4, 0, Math.PI*2); ctx.fill();
                            }

                            viz.drawPoint(0, 0, viz.colors.red, 'unstable eq.', 5);
                            viz.screenText('Shaded annulus: trapping region R (no equilibria inside)', viz.width/2, viz.height-16, viz.colors.text, 11);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'State what additional hypothesis Poincaré-Bendixson needs beyond "trajectory stays in a compact region." Why is this hypothesis necessary?',
                    hint: 'Think about what can happen if there is a stable equilibrium inside the region.',
                    solution: 'The additional hypothesis is that the compact region contains no equilibrium points. This is necessary because if the region contains a stable equilibrium, a trajectory could converge to it instead of a periodic orbit. For example, in the system \\(\\dot{x}=-x, \\dot{y}=-y\\), every trajectory in any bounded region converges to the origin, not to a periodic orbit.'
                },
                {
                    question: 'Consider the system \\(\\dot{r} = r(2-r)(r-1)\\), \\(\\dot{\\theta} = 1\\). Identify all limit cycles and classify their stability.',
                    hint: 'Find the zeros of \\(\\dot{r}\\) and analyze the sign of \\(\\dot{r}\\) between them.',
                    solution: '\\(\\dot{r} = 0\\) when \\(r=0, r=1,\\) or \\(r=2\\). For \\(0 < r < 1\\): \\(\\dot{r} = r(2-r)(r-1) < 0\\) (inward). For \\(1 < r < 2\\): \\(\\dot{r} > 0\\) (outward). For \\(r > 2\\): \\(\\dot{r} < 0\\) (inward). So \\(r=1\\) is unstable (repels from both sides... wait: inside it goes inward toward origin, outside it goes outward toward \\(r=2\\)). \\(r=1\\) is semi-stable. \\(r=2\\) is stable (trajectories approach from both sides).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Dulac's Criterion & Bendixson's Negative Criterion
        // ================================================================
        {
            id: 'sec-dulac',
            title: "Dulac's Criterion & Bendixson's Negative Criterion",
            content: `
<h2>Dulac's Criterion &amp; Bendixson's Negative Criterion</h2>

<p>Poincaré-Bendixson tells us when closed orbits <em>must</em> exist. Now we turn to the complementary problem: when do they <em>not</em> exist?</p>

<h3>Bendixson's Negative Criterion</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.4 (Bendixson's Negative Criterion)</div>
    <div class="env-body">
        <p>Let \\(D \\subset \\mathbb{R}^2\\) be a simply connected open region. If the divergence \\(\\nabla \\cdot \\mathbf{f} = \\partial f/\\partial x + \\partial g/\\partial y\\) is <strong>not identically zero</strong> and <strong>does not change sign</strong> in \\(D\\), then the system \\(\\dot{x}=f, \\dot{y}=g\\) has no closed orbit lying entirely in \\(D\\).</p>
    </div>
</div>

<p><strong>Proof sketch.</strong> Suppose \\(\\Gamma\\) is a closed orbit in \\(D\\) enclosing a region \\(A\\). By Green's theorem:</p>
\\[
\\iint_A \\left(\\frac{\\partial f}{\\partial x} + \\frac{\\partial g}{\\partial y}\\right)\\, dA = \\oint_\\Gamma (f\\, dy - g\\, dx) = \\oint_\\Gamma (f(-\\dot{y}) + g\\dot{x})\\,\\frac{dt}{|\\mathbf{f}|} \\cdot |\\mathbf{f}|.
\\]
<p>On \\(\\Gamma\\), \\((f, g)\\) is tangent to the orbit, so \\((f, g) \\cdot (-g, f) = 0\\), giving the right-hand side \\(= 0\\). But if \\(\\nabla \\cdot \\mathbf{f}\\) has constant sign and is not identically zero, the left-hand integral is nonzero — contradiction. Hence no closed orbit exists.</p>

<h3>Dulac's Criterion</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.5 (Dulac's Criterion)</div>
    <div class="env-body">
        <p>Let \\(D \\subset \\mathbb{R}^2\\) be simply connected and \\(B(x,y) \\in C^1(D)\\) with \\(B \\neq 0\\) in \\(D\\). If</p>
        \\[
        \\frac{\\partial (Bf)}{\\partial x} + \\frac{\\partial (Bg)}{\\partial y}
        \\]
        <p>does not change sign and is not identically zero in \\(D\\), then the system has no closed orbit in \\(D\\).</p>
    </div>
</div>

<p>Dulac's criterion is a generalization of Bendixson's: setting \\(B \\equiv 1\\) recovers Bendixson. The function \\(B\\) is called a <strong>Dulac function</strong> or multiplier. A clever choice of \\(B\\) can often reveal non-existence where \\(B=1\\) fails.</p>

<h3>Examples</h3>

<div class="env-block example">
    <div class="env-title">Example: Lotka-Volterra</div>
    <div class="env-body">
        <p>The Lotka-Volterra system \\(\\dot{x} = x(a - by)\\), \\(\\dot{y} = y(-c + dx)\\) on \\(\\{x>0, y>0\\}\\). Choose \\(B = 1/(xy)\\):</p>
        \\[
        \\frac{\\partial(Bf)}{\\partial x} + \\frac{\\partial(Bg)}{\\partial y} = \\frac{\\partial}{{\\partial x}}\\frac{a-by}{y} + \\frac{\\partial}{\\partial y}\\frac{-c+dx}{x} = 0 + 0 = 0.
        \\]
        <p>The expression is identically zero, so Dulac's criterion is inconclusive here. (In fact, Lotka-Volterra <em>does</em> have closed orbits — they are centers, not limit cycles.)</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: No Limit Cycles via Bendixson</div>
    <div class="env-body">
        <p>Consider \\(\\dot{x} = y\\), \\(\\dot{y} = -x + y(1 - 2x^2 - 3y^2)\\). Then \\(\\nabla \\cdot \\mathbf{f} = 0 + (1-2x^2-9y^2)\\). Wait — this changes sign. Bendixson fails globally. But restrict to \\(D = \\{(x,y) : 2x^2 + 9y^2 > 1\\}\\): there \\(\\nabla \\cdot \\mathbf{f} < 0\\). Any limit cycle in \\(D\\) is ruled out.</p>
    </div>
</div>

<h3>Summary of Tools</h3>

<table>
<thead><tr><th>Goal</th><th>Tool</th><th>Key condition</th></tr></thead>
<tbody>
<tr><td>Prove limit cycle exists</td><td>Poincaré-Bendixson</td><td>Trapping region with no equilibria</td></tr>
<tr><td>Rule out limit cycles</td><td>Bendixson</td><td>\\(\\nabla\\cdot\\mathbf{f}\\) one-signed in \\(D\\)</td></tr>
<tr><td>Rule out limit cycles</td><td>Dulac</td><td>\\(\\nabla\\cdot(B\\mathbf{f})\\) one-signed for some \\(B>0\\)</td></tr>
</tbody>
</table>

<div class="viz-placeholder" data-viz="viz-dulac"></div>
`,
            visualizations: [
                {
                    id: 'viz-dulac',
                    title: "Dulac's Criterion: Divergence Sign Rules Out Limit Cycles",
                    description: 'A heatmap of div(f) for a system where divergence is one-signed in a region. When div(f) < 0 everywhere in D, no closed orbit can lie in D.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 500, scale: 55 });

                        // System: dx = -y + x*(1 - x^2 - y^2), dy = x + y*(1 - x^2 - y^2)
                        // div = (1 - 3x^2 - y^2) + (1 - x^2 - 3y^2) = 2 - 4(x^2+y^2)
                        // div < 0 when r^2 > 1/2, i.e. r > 1/sqrt(2)
                        // Has a limit cycle at r=1.

                        var showDiv = true;
                        var showOrbits = true;
                        VizEngine.createButton(controls, 'Toggle div heatmap', function() { showDiv = !showDiv; });
                        VizEngine.createButton(controls, 'Toggle orbits', function() { showOrbits = !showOrbits; });

                        var trails = [];
                        function initTrails() {
                            trails = [];
                            var configs = [
                                [0.3, 0.0], [0.5, 0.3], [1.8, 0.0], [0.0, 1.7], [-1.5, 1.0]
                            ];
                            var cols = [viz.colors.teal, viz.colors.teal, viz.colors.orange, viz.colors.orange, viz.colors.orange];
                            for (var i = 0; i < configs.length; i++) {
                                trails.push({ x: configs[i][0], y: configs[i][1], history: [], color: cols[i] });
                            }
                        }
                        initTrails();

                        function rk4Step(x, y, dt) {
                            function dx2(x, y) { var r2=x*x+y*y; return -y + x*(1-r2); }
                            function dy2(x, y) { var r2=x*x+y*y; return x + y*(1-r2); }
                            var k1x = dx2(x,y), k1y = dy2(x,y);
                            var k2x = dx2(x+0.5*dt*k1x, y+0.5*dt*k1y), k2y = dy2(x+0.5*dt*k1x, y+0.5*dt*k1y);
                            var k3x = dx2(x+0.5*dt*k2x, y+0.5*dt*k2y), k3y = dy2(x+0.5*dt*k2x, y+0.5*dt*k2y);
                            var k4x = dx2(x+dt*k3x, y+dt*k3y), k4y = dy2(x+dt*k3x, y+dt*k3y);
                            return [x+dt*(k1x+2*k2x+2*k3x+k4x)/6, y+dt*(k1y+2*k2y+2*k3y+k4y)/6];
                        }

                        var playing = true;
                        var playBtn = VizEngine.createButton(controls, 'Pause', function() {
                            playing = !playing;
                            playBtn.textContent = playing ? 'Pause' : 'Play';
                        });
                        VizEngine.createButton(controls, 'Reset', function() { initTrails(); });

                        var maxHistory = 400;

                        viz.animate(function() {
                            viz.clear();

                            // Draw divergence heatmap
                            if (showDiv) {
                                var ctx = viz.ctx;
                                var W = viz.width, H = viz.height;
                                var step = 4;
                                for (var px = 0; px < W; px += step) {
                                    for (var py = 0; py < H; py += step) {
                                        var [mx, my] = viz.toMath(px + step/2, py + step/2);
                                        var divVal = 2 - 4*(mx*mx + my*my);
                                        var t = Math.max(0, Math.min(1, (divVal + 2) / 4));
                                        if (divVal > 0) {
                                            // Positive divergence: red
                                            ctx.fillStyle = 'rgba(248,81,73,' + (0.15 + 0.4 * divVal/2) + ')';
                                        } else {
                                            // Negative divergence: blue
                                            ctx.fillStyle = 'rgba(88,166,255,' + (0.1 + 0.4 * Math.min(1, -divVal/3)) + ')';
                                        }
                                        ctx.fillRect(px, py, step, step);
                                    }
                                }
                            }

                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Circle r = 1/sqrt(2): boundary where div = 0
                            viz.drawCircle(0, 0, 1/Math.sqrt(2), null, viz.colors.yellow + 'aa', 2);
                            viz.drawText('div=0', 1/Math.sqrt(2)+0.1, 0.15, viz.colors.yellow, 10);

                            // Limit cycle at r=1
                            viz.drawCircle(0, 0, 1, null, viz.colors.white + 'aa', 2);
                            viz.drawText('limit cycle r=1', 0.72, 0.72, viz.colors.white, 10);

                            if (showOrbits) {
                                if (playing) {
                                    var dt = 0.02;
                                    for (var i = 0; i < trails.length; i++) {
                                        var tr = trails[i];
                                        tr.history.push([tr.x, tr.y]);
                                        if (tr.history.length > maxHistory) tr.history.shift();
                                        var nxt = rk4Step(tr.x, tr.y, dt);
                                        tr.x = nxt[0]; tr.y = nxt[1];
                                    }
                                }

                                var ctx = viz.ctx;
                                for (var i = 0; i < trails.length; i++) {
                                    var tr = trails[i];
                                    if (tr.history.length < 2) continue;
                                    ctx.strokeStyle = tr.color;
                                    ctx.lineWidth = 1.5;
                                    ctx.beginPath();
                                    for (var j = 0; j < tr.history.length; j++) {
                                        var s = viz.toScreen(tr.history[j][0], tr.history[j][1]);
                                        j === 0 ? ctx.moveTo(s[0], s[1]) : ctx.lineTo(s[0], s[1]);
                                    }
                                    ctx.stroke();
                                    var s = viz.toScreen(tr.x, tr.y);
                                    ctx.fillStyle = tr.color;
                                    ctx.beginPath(); ctx.arc(s[0], s[1], 4, 0, Math.PI*2); ctx.fill();
                                }
                            }

                            viz.drawPoint(0, 0, viz.colors.red, null, 4);
                            viz.screenText('Red: div > 0  |  Blue: div < 0  |  Yellow: div = 0 boundary', viz.width/2, viz.height-16, viz.colors.text, 11);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use Bendixson\'s criterion to show the linear system \\(\\dot{x} = ax+by\\), \\(\\dot{y} = cx+dy\\) with \\(a+d \\neq 0\\) has no closed orbits in \\(\\mathbb{R}^2\\).',
                    hint: 'Compute the divergence of the vector field.',
                    solution: '\\(\\nabla \\cdot \\mathbf{f} = a + d = \\text{tr}(A)\\). If \\(a+d \\neq 0\\), this is a nonzero constant, which trivially does not change sign (and is not identically zero) in \\(\\mathbb{R}^2\\). By Bendixson, no closed orbit exists. This confirms that closed orbits of linear systems can only occur at centers (where \\(\\text{tr}(A) = 0\\)).'
                },
                {
                    question: 'Show that the system \\(\\dot{x} = x + y^3\\), \\(\\dot{y} = y + x^3\\) has no limit cycles in \\(\\mathbb{R}^2\\).',
                    hint: 'Compute \\(\\nabla \\cdot \\mathbf{f}\\).',
                    solution: '\\(\\nabla \\cdot \\mathbf{f} = \\partial(x+y^3)/\\partial x + \\partial(y+x^3)/\\partial y = 1 + 1 = 2 > 0\\) everywhere. Since the divergence is positive and constant, Bendixson\'s criterion rules out all closed orbits in \\(\\mathbb{R}^2\\).'
                },
                {
                    question: 'For the predator-prey system \\(\\dot{x} = x(2-y)\\), \\(\\dot{y} = y(x-3)\\) on \\(\\{x > 0, y > 0\\}\\), apply Dulac\'s criterion with \\(B = 1/(xy)\\). What does this tell you?',
                    hint: 'Compute \\(\\partial(Bf)/\\partial x + \\partial(Bg)/\\partial y\\).',
                    solution: '\\(Bf = (2-y)/y\\), \\(Bg = (x-3)/x\\). Then \\(\\partial(Bf)/\\partial x = 0\\) and \\(\\partial(Bg)/\\partial y = 0\\). The expression is identically zero — Dulac\'s criterion is inconclusive. Indeed, this system has a center at \\((3,2)\\) with closed orbits (not limit cycles), so the inability to rule them out is correct.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Looking Ahead',
            content: `
<h2>Looking Ahead</h2>

<p>In this chapter we mastered the topology of the phase plane: limit cycles as isolated periodic orbits, the Poincaré-Bendixson theorem as the fundamental existence result, and Bendixson/Dulac criteria for non-existence. Together these tools give a nearly complete qualitative picture of long-run behavior for planar autonomous systems.</p>

<h3>What the Poincaré Map Buys Us</h3>

<p>The Poincaré (return) map — which we visualize below — reduces the study of a periodic orbit to the study of a one-dimensional fixed point. This reduction is the key to:</p>
<ul>
    <li><strong>Stability analysis of limit cycles:</strong> The derivative of the Poincaré map at the fixed point gives the Floquet multiplier, which determines whether the cycle is stable or unstable.</li>
    <li><strong>Bifurcations of limit cycles:</strong> As a parameter varies, fixed points of the Poincaré map can be created, destroyed, or change stability — giving rise to limit cycle bifurcations (Hopf bifurcation, saddle-node of cycles, period-doubling).</li>
</ul>

<div class="viz-placeholder" data-viz="viz-poincare-map"></div>

<h3>Beyond the Plane</h3>

<p>Poincaré-Bendixson is a theorem about topology in \\(\\mathbb{R}^2\\). When we move to three or more dimensions:</p>
<ul>
    <li>Bounded trajectories with no equilibria are no longer forced to be periodic. The Lorenz system provides the iconic example: the strange attractor is bounded, contains no equilibria, yet is not a limit cycle.</li>
    <li>The Poincaré map becomes two-dimensional, and its dynamics can be chaotic.</li>
    <li>New phenomena appear: quasi-periodic motion on tori, homoclinic tangles, Shilnikov chaos.</li>
</ul>

<p>Chapter 18 will introduce the concept of <strong>bifurcations</strong>: how limit cycles, equilibria, and other structures are created or destroyed as parameters change. The <strong>Hopf bifurcation</strong> — in which a stable spiral loses stability and gives birth to a small limit cycle — is the most important mechanism for the emergence of oscillations in applications.</p>

<h3>Applications You Can Now Analyze</h3>

<p>With the tools of Chapters 15-17 you can now approach:</p>
<ul>
    <li><strong>Neuroscience:</strong> The FitzHugh-Nagumo model of neural excitability, where limit cycles correspond to repetitive firing and the Poincaré-Bendixson theorem guarantees their existence.</li>
    <li><strong>Ecology:</strong> Predator-prey systems where oscillations are forced to be non-isolated (centers, as Dulac shows) or represent genuine limit cycles in more realistic models.</li>
    <li><strong>Engineering:</strong> Electronic oscillators (Colpitts, Hartley) and mechanical systems with dry friction, where self-sustained oscillations are the operational mode.</li>
    <li><strong>Biochemistry:</strong> The Sel\'kov model of glycolytic oscillations, the Brusselator, and circadian clock models — all analyzed via trapping regions and Liénard theory.</li>
</ul>
`,
            visualizations: [
                {
                    id: 'viz-poincare-map',
                    title: 'Poincaré Return Map',
                    description: 'A transversal cross-section (Poincaré section) of the Van der Pol limit cycle. The return map plots where the trajectory intersects the section after one full loop. The fixed point of this map is the limit cycle.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 500, scale: 55 });
                        var mu = 1.0;

                        VizEngine.createSlider(controls, 'μ', 0.2, 3.0, mu, 0.1, function(v) {
                            mu = v; recompute();
                        });

                        // Compute Poincaré map: cross section at x = 0, y > 0
                        var returnPoints = [];  // [y_in, y_out] pairs
                        var orbitSegments = []; // one orbit per starting y

                        function integrateToSection(y0, maxSteps) {
                            var x = 0.001, y = y0;
                            var dt = 0.015;
                            var path = [[x, y]];
                            var crossings = [];
                            for (var i = 0; i < maxSteps; i++) {
                                var xPrev = x;
                                var k1x = y, k1y = mu*(1-x*x)*y - x;
                                var xm = x + 0.5*dt*k1x, ym = y + 0.5*dt*k1y;
                                var k2x = ym, k2y = mu*(1-xm*xm)*ym - xm;
                                xm = x + 0.5*dt*k2x; ym = y + 0.5*dt*k2y;
                                var k3x = ym, k3y = mu*(1-xm*xm)*ym - xm;
                                var xn = x + dt*k3x, yn = y + dt*k3y;
                                var k4x = yn, k4y = mu*(1-xn*xn)*yn - xn;
                                x += dt*(k1x+2*k2x+2*k3x+k4x)/6;
                                y += dt*(k1y+2*k2y+2*k3y+k4y)/6;
                                path.push([x, y]);
                                // Detect crossing x=0 going from negative to positive (x>0 side)
                                if (xPrev < 0 && x >= 0 && y > 0 && i > 50) {
                                    var t_cross = -xPrev / (x - xPrev);
                                    var y_cross = (y - path[path.length-2][1]) * t_cross + path[path.length-2][1];
                                    crossings.push(y_cross);
                                    if (crossings.length >= 2) break;
                                }
                            }
                            return { path: path, crossings: crossings };
                        }

                        function recompute() {
                            returnPoints = [];
                            orbitSegments = [];
                            var ys = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0];
                            for (var i = 0; i < ys.length; i++) {
                                var result = integrateToSection(ys[i], 6000);
                                if (result.crossings.length >= 2) {
                                    returnPoints.push([result.crossings[0], result.crossings[1]]);
                                }
                                orbitSegments.push(result.path);
                            }
                        }
                        recompute();

                        var showMap = false;
                        VizEngine.createButton(controls, 'Toggle: phase / return map', function() { showMap = !showMap; });

                        viz.animate(function() {
                            viz.clear();

                            if (!showMap) {
                                // Phase portrait view
                                viz.drawGrid(1);
                                viz.drawAxes();
                                viz.screenText('Phase plane: Poincaré section at x=0, y>0', viz.width/2, 18, viz.colors.white, 12);

                                // Draw Poincaré section line
                                var ctx = viz.ctx;
                                ctx.strokeStyle = viz.colors.yellow + 'aa';
                                ctx.lineWidth = 2;
                                ctx.setLineDash([6, 4]);
                                var s1 = viz.toScreen(0, 0.3), s2 = viz.toScreen(0, 5);
                                ctx.beginPath(); ctx.moveTo(s1[0], s1[1]); ctx.lineTo(s2[0], s2[1]); ctx.stroke();
                                ctx.setLineDash([]);
                                viz.drawText('Section', 0.6, 4.3, viz.colors.yellow, 11);

                                // Draw orbits
                                var cols = [viz.colors.teal, viz.colors.blue, viz.colors.purple, viz.colors.green,
                                            viz.colors.orange, viz.colors.red, viz.colors.pink, viz.colors.white];
                                for (var i = 0; i < orbitSegments.length; i++) {
                                    var seg = orbitSegments[i];
                                    if (seg.length < 2) continue;
                                    ctx.strokeStyle = cols[i % cols.length] + 'aa';
                                    ctx.lineWidth = 1.5;
                                    ctx.beginPath();
                                    for (var j = 0; j < seg.length; j++) {
                                        var s = viz.toScreen(seg[j][0], seg[j][1]);
                                        j === 0 ? ctx.moveTo(s[0], s[1]) : ctx.lineTo(s[0], s[1]);
                                    }
                                    ctx.stroke();
                                    // Mark starting point on section
                                    if (returnPoints[i]) {
                                        var sp = viz.toScreen(0, returnPoints[i][0]);
                                        ctx.fillStyle = cols[i % cols.length];
                                        ctx.beginPath(); ctx.arc(sp[0], sp[1], 4, 0, Math.PI*2); ctx.fill();
                                    }
                                }
                                viz.drawPoint(0, 0, viz.colors.red, null, 4);

                            } else {
                                // Return map view
                                var ctx = viz.ctx;
                                // Custom axes for return map
                                var mapViz = {
                                    marginLeft: 60, marginBottom: 50, marginTop: 30, marginRight: 20
                                };
                                var W = viz.width - mapViz.marginLeft - mapViz.marginRight;
                                var H = viz.height - mapViz.marginTop - mapViz.marginBottom;

                                viz.screenText('Poincaré Return Map  (μ = ' + mu.toFixed(1) + ')', viz.width/2, 18, viz.colors.white, 13);
                                viz.screenText('y₀ (current intersection)', viz.width/2, viz.height - 10, viz.colors.text, 11);

                                // Compute range
                                var allY = [];
                                for (var i = 0; i < returnPoints.length; i++) {
                                    allY.push(returnPoints[i][0], returnPoints[i][1]);
                                }
                                if (allY.length === 0) {
                                    viz.screenText('Computing...', viz.width/2, viz.height/2, viz.colors.text, 14);
                                    return;
                                }
                                var yMin = Math.min.apply(null, allY) - 0.3;
                                var yMax = Math.max.apply(null, allY) + 0.3;
                                var range = yMax - yMin;

                                function toMapScreen(y0, y1) {
                                    var px = mapViz.marginLeft + (y0 - yMin) / range * W;
                                    var py = mapViz.marginTop + H - (y1 - yMin) / range * H;
                                    return [px, py];
                                }

                                // Axes
                                ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.moveTo(mapViz.marginLeft, mapViz.marginTop);
                                ctx.lineTo(mapViz.marginLeft, mapViz.marginTop + H);
                                ctx.lineTo(mapViz.marginLeft + W, mapViz.marginTop + H);
                                ctx.stroke();

                                // Diagonal y1 = y0
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 1;
                                ctx.setLineDash([4, 4]);
                                ctx.beginPath();
                                ctx.moveTo(mapViz.marginLeft, mapViz.marginTop + H);
                                ctx.lineTo(mapViz.marginLeft + W, mapViz.marginTop);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                viz.screenText('y₁ = y₀ (fixed pt = limit cycle)', mapViz.marginLeft + W - 10, mapViz.marginTop + 10, viz.colors.grid, 10, 'right');

                                // Plot return map
                                ctx.fillStyle = viz.colors.blue;
                                for (var i = 0; i < returnPoints.length; i++) {
                                    var pt = toMapScreen(returnPoints[i][0], returnPoints[i][1]);
                                    ctx.beginPath(); ctx.arc(pt[0], pt[1], 5, 0, Math.PI*2); ctx.fill();
                                }

                                // Fit and draw a smooth curve through points
                                if (returnPoints.length >= 3) {
                                    var sortedPts = returnPoints.slice().sort(function(a,b) { return a[0]-b[0]; });
                                    ctx.strokeStyle = viz.colors.blue;
                                    ctx.lineWidth = 2;
                                    ctx.beginPath();
                                    for (var i = 0; i < sortedPts.length; i++) {
                                        var pt = toMapScreen(sortedPts[i][0], sortedPts[i][1]);
                                        i === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1]);
                                    }
                                    ctx.stroke();
                                }

                                // Mark fixed point region
                                var fixedY = null;
                                for (var i = 0; i < returnPoints.length - 1; i++) {
                                    var rp = returnPoints;
                                    if ((rp[i][1] - rp[i][0]) * (rp[i+1][1] - rp[i+1][0]) < 0) {
                                        fixedY = (rp[i][0] + rp[i+1][0]) / 2;
                                        break;
                                    }
                                }
                                if (fixedY !== null) {
                                    var fpt = toMapScreen(fixedY, fixedY);
                                    ctx.fillStyle = viz.colors.orange;
                                    ctx.beginPath(); ctx.arc(fpt[0], fpt[1], 7, 0, Math.PI*2); ctx.fill();
                                    viz.screenText('Fixed point', fpt[0] + 12, fpt[1] - 8, viz.colors.orange, 11, 'left');
                                    viz.screenText('(= limit cycle)', fpt[0] + 12, fpt[1] + 6, viz.colors.orange, 10, 'left');
                                }

                                // Axis labels
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'right';
                                for (var yi = Math.ceil(yMin); yi <= Math.floor(yMax); yi++) {
                                    var pt = toMapScreen(yMin, yi);
                                    ctx.fillText(yi, mapViz.marginLeft - 4, pt[1] + 4);
                                }
                                ctx.textAlign = 'center';
                                for (var yi = Math.ceil(yMin); yi <= Math.floor(yMax); yi++) {
                                    var pt = toMapScreen(yi, yMin);
                                    ctx.fillText(yi, pt[0], mapViz.marginTop + H + 16);
                                }

                                viz.screenText('y₁ (next intersection)', mapViz.marginLeft - 30, viz.height/2, viz.colors.text, 11);
                            }
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Explain why the Poincaré-Bendixson theorem fails in \\(\\mathbb{R}^3\\). Specifically, give an example of a bounded trajectory in \\(\\mathbb{R}^3\\) whose \\(\\omega\\)-limit set is neither an equilibrium nor a periodic orbit.',
                    hint: 'Think about the Lorenz system or a trajectory winding around a torus.',
                    solution: 'The theorem relies on the Jordan curve theorem: a simple closed curve in \\(\\mathbb{R}^2\\) divides the plane into two disjoint regions, forcing a trapped trajectory to approach its boundary (a limit cycle). In \\(\\mathbb{R}^3\\) no such topological constraint holds. The Lorenz system \\(\\dot{x}=\\sigma(y-x), \\dot{y}=x(\\rho-z)-y, \\dot{z}=xy-\\beta z\\) with \\(\\sigma=10, \\rho=28, \\beta=8/3\\) has all trajectories trapped in a bounded ellipsoid, yet the \\(\\omega\\)-limit set is the Lorenz strange attractor — a fractal set that is neither a point nor a periodic orbit.'
                }
            ]
        }

    ]  // end sections
});
