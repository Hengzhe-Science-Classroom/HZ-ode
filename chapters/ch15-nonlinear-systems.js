window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch15',
    number: 15,
    title: 'Nonlinear Systems & Linearization',
    subtitle: 'Equilibria, linearization, and the Hartman-Grobman theorem',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why Nonlinear Systems?</h2>

<div class="env-block intuition">
    <div class="env-title">The World Is Nonlinear</div>
    <div class="env-body">
        <p>Every linear system we have studied so far is an idealization. Real pendulums swing through large angles where \\(\\sin\\theta \\neq \\theta\\). Real populations compete and saturate. Real chemical reactions have rate laws that are products of concentrations. The moment we write down a faithful model of almost any physical, biological, or economic process, we leave the world of linear ODEs.</p>
    </div>
</div>

<p>A <strong>nonlinear autonomous system</strong> in \\(\\mathbb{R}^2\\) takes the form</p>

\\[
\\begin{cases}
x' = f(x, y), \\\\
y' = g(x, y),
\\end{cases}
\\]

<p>where \\(f\\) and \\(g\\) are (generally nonlinear) smooth functions. We write this compactly as \\(\\mathbf{x}' = \\mathbf{F}(\\mathbf{x})\\) with \\(\\mathbf{x} = (x,y)^T\\) and \\(\\mathbf{F} = (f,g)^T\\).</p>

<p>The key difficulty: <strong>superposition fails</strong>. If \\(\\mathbf{x}_1(t)\\) and \\(\\mathbf{x}_2(t)\\) are solutions, their sum \\(\\mathbf{x}_1 + \\mathbf{x}_2\\) is generally not a solution. We cannot build the general solution from eigenvectors and exponentials as we did for linear systems.</p>

<h3>What Can We Still Do?</h3>

<p>We shift our goals from finding explicit solution formulas to understanding <strong>qualitative behavior</strong>:</p>
<ul>
    <li>Where are the <strong>equilibria</strong> (fixed points)?</li>
    <li>Are they <strong>stable</strong> or <strong>unstable</strong>?</li>
    <li>What does the <strong>phase portrait</strong> look like near each equilibrium?</li>
    <li>Are there <strong>periodic orbits</strong>, separatrices, or other global structures?</li>
</ul>

<p>The central tool for answering the first three questions is <strong>linearization</strong>: approximate the nonlinear system near each equilibrium by a linear system, then use our complete classification of linear phase portraits (Chapter 13) to infer local behavior.</p>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>This program was initiated by Henri Poincar&eacute; in his 1881 M&eacute;moire and developed by Aleksandr Lyapunov in his 1892 doctoral thesis. The rigorous justification (the Hartman-Grobman theorem) came much later, in 1960.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-nonlinear-phase"></div>
`,
            visualizations: [
                {
                    id: 'viz-nonlinear-phase',
                    title: 'Nonlinear Phase Portrait Explorer',
                    description: 'A nonlinear system with multiple equilibria. Click anywhere to trace a trajectory from that initial condition. The vector field shows the direction of flow at each point.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            scale: 50, originX: 280, originY: 210
                        });
                        var ctx = viz.ctx;
                        var traces = [];
                        var systemIdx = 0;

                        var systems = [
                            {
                                name: 'x\' = x - x\u00B3, y\' = -2y',
                                f: function(x, y) { return x - x*x*x; },
                                g: function(x, y) { return -2*y; },
                                eqs: [[0,0],[-1,0],[1,0]],
                                range: 2.5
                            },
                            {
                                name: 'x\' = y, y\' = x - x\u00B3',
                                f: function(x, y) { return y; },
                                g: function(x, y) { return x - x*x*x; },
                                eqs: [[0,0],[-1,0],[1,0]],
                                range: 2.5
                            },
                            {
                                name: 'x\' = sin(x), y\' = -y',
                                f: function(x, y) { return Math.sin(x); },
                                g: function(x, y) { return -y; },
                                eqs: [[-Math.PI,0],[0,0],[Math.PI,0]],
                                range: 4
                            }
                        ];

                        VizEngine.createButton(controls, 'Next System', function() {
                            systemIdx = (systemIdx + 1) % systems.length;
                            traces = [];
                            draw();
                        });
                        VizEngine.createButton(controls, 'Clear Traces', function() {
                            traces = [];
                            draw();
                        });

                        function rk4(x, y, dt, sys) {
                            var k1x = sys.f(x, y), k1y = sys.g(x, y);
                            var k2x = sys.f(x + 0.5*dt*k1x, y + 0.5*dt*k1y);
                            var k2y = sys.g(x + 0.5*dt*k1x, y + 0.5*dt*k1y);
                            var k3x = sys.f(x + 0.5*dt*k2x, y + 0.5*dt*k2y);
                            var k3y = sys.g(x + 0.5*dt*k2x, y + 0.5*dt*k2y);
                            var k4x = sys.f(x + dt*k3x, y + dt*k3y);
                            var k4y = sys.g(x + dt*k3x, y + dt*k3y);
                            return [x + dt/6*(k1x + 2*k2x + 2*k3x + k4x),
                                    y + dt/6*(k1y + 2*k2y + 2*k3y + k4y)];
                        }

                        function computeTrace(x0, y0) {
                            var sys = systems[systemIdx];
                            var pts = [[x0, y0]];
                            var x = x0, y = y0;
                            var dt = 0.02;
                            var R = sys.range * 1.5;
                            for (var i = 0; i < 600; i++) {
                                var next = rk4(x, y, dt, sys);
                                x = next[0]; y = next[1];
                                if (Math.abs(x) > R || Math.abs(y) > R) break;
                                pts.push([x, y]);
                            }
                            return pts;
                        }

                        viz.canvas.addEventListener('click', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            var mx = e.clientX - rect.left;
                            var my = e.clientY - rect.top;
                            var pt = viz.toMath(mx, my);
                            var tr = computeTrace(pt[0], pt[1]);
                            traces.push(tr);
                            draw();
                        });

                        function draw() {
                            var sys = systems[systemIdx];
                            var R = sys.range;
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Vector field
                            var step = R / 8;
                            for (var x = -R; x <= R; x += step) {
                                for (var y = -R; y <= R; y += step) {
                                    var fx = sys.f(x, y), fy = sys.g(x, y);
                                    var mag = Math.sqrt(fx*fx + fy*fy);
                                    if (mag < 1e-10) continue;
                                    var sc = Math.min(step * 0.4, mag * 0.3) / mag;
                                    var sx1 = viz.toScreen(x, y);
                                    var sx2 = viz.toScreen(x + fx*sc, y + fy*sc);
                                    ctx.strokeStyle = viz.colors.text + '55';
                                    ctx.lineWidth = 1;
                                    ctx.beginPath(); ctx.moveTo(sx1[0], sx1[1]); ctx.lineTo(sx2[0], sx2[1]); ctx.stroke();
                                    // arrowhead
                                    var angle = Math.atan2(sy2 = sx1[1] - sx2[1], sx2[0] - sx1[0]);
                                    var angle2 = Math.atan2(-(sx2[1] - sx1[1]), sx2[0] - sx1[0]);
                                    ctx.fillStyle = viz.colors.text + '55';
                                    ctx.beginPath();
                                    ctx.moveTo(sx2[0], sx2[1]);
                                    ctx.lineTo(sx2[0] - 4*Math.cos(angle2 - 0.5), sx2[1] + 4*Math.sin(angle2 - 0.5));
                                    ctx.lineTo(sx2[0] - 4*Math.cos(angle2 + 0.5), sx2[1] + 4*Math.sin(angle2 + 0.5));
                                    ctx.closePath(); ctx.fill();
                                }
                            }

                            // Traces
                            var trColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange,
                                            viz.colors.purple, viz.colors.green, viz.colors.pink,
                                            viz.colors.yellow, viz.colors.red];
                            for (var t = 0; t < traces.length; t++) {
                                var tr = traces[t];
                                var col = trColors[t % trColors.length];
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (var i = 0; i < tr.length; i++) {
                                    var sp = viz.toScreen(tr[i][0], tr[i][1]);
                                    if (i === 0) ctx.moveTo(sp[0], sp[1]);
                                    else ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();
                                // start point
                                viz.drawPoint(tr[0][0], tr[0][1], col, null, 4);
                            }

                            // Equilibria
                            for (var e = 0; e < sys.eqs.length; e++) {
                                viz.drawPoint(sys.eqs[e][0], sys.eqs[e][1], viz.colors.red, null, 6);
                            }

                            // Title
                            viz.screenText(sys.name, viz.width / 2, 16, viz.colors.white, 13);
                            viz.screenText('Click to trace trajectories', viz.width / 2, viz.height - 12, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Equilibria
        // ================================================================
        {
            id: 'sec-equilibria',
            title: 'Equilibria',
            content: `
<h2>Equilibrium Points</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Equilibrium Point)</div>
    <div class="env-body">
        <p>A point \\(\\mathbf{x}^* = (x^*, y^*)\\) is an <strong>equilibrium</strong> (or <strong>fixed point</strong>, <strong>critical point</strong>, <strong>rest point</strong>) of the system \\(\\mathbf{x}' = \\mathbf{F}(\\mathbf{x})\\) if</p>
        \\[
        \\mathbf{F}(\\mathbf{x}^*) = \\mathbf{0}, \\quad \\text{i.e.,} \\quad f(x^*, y^*) = 0 \\;\\text{ and }\\; g(x^*, y^*) = 0.
        \\]
        <p>At an equilibrium, the velocity vector vanishes: a trajectory starting at \\(\\mathbf{x}^*\\) stays there for all time.</p>
    </div>
</div>

<p>Finding equilibria means solving a system of (generally nonlinear) algebraic equations. This can range from trivial to impossibly hard, depending on \\(f\\) and \\(g\\).</p>

<h3>Geometric Interpretation: Nullclines</h3>

<p>A powerful graphical tool for locating equilibria:</p>

<div class="env-block definition">
    <div class="env-title">Definition (Nullclines)</div>
    <div class="env-body">
        <p>The <strong>\\(x\\)-nullcline</strong> is the set \\(\\{(x,y) : f(x,y) = 0\\}\\). On this curve, \\(x' = 0\\), so the flow is purely vertical.</p>
        <p>The <strong>\\(y\\)-nullcline</strong> is the set \\(\\{(x,y) : g(x,y) = 0\\}\\). On this curve, \\(y' = 0\\), so the flow is purely horizontal.</p>
        <p>Equilibria occur at <strong>intersections</strong> of the \\(x\\)- and \\(y\\)-nullclines.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: A Competing Species Model</div>
    <div class="env-body">
        <p>Consider \\(x' = x(3 - x - 2y)\\), \\(y' = y(2 - y - x)\\). The \\(x\\)-nullcline is \\(x = 0\\) or \\(x + 2y = 3\\). The \\(y\\)-nullcline is \\(y = 0\\) or \\(x + y = 2\\). The equilibria are:</p>
        \\[(0, 0), \\quad (3, 0), \\quad (0, 2), \\quad (1, 1).\\]
        <p>The last one, \\((1,1)\\), is the coexistence equilibrium found by solving \\(x + 2y = 3\\) and \\(x + y = 2\\) simultaneously.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Nullclines Partition the Phase Plane</div>
    <div class="env-body">
        <p>Between nullclines, the signs of \\(x'\\) and \\(y'\\) are constant. This lets us place arrows (up/down, left/right) in each region, giving a rough picture of the flow without solving any ODE.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-nullclines"></div>
`,
            visualizations: [
                {
                    id: 'viz-nullclines',
                    title: 'Nullclines and Equilibria',
                    description: 'The \\(x\\)-nullcline (blue, where \\(x\'=0\\)) and \\(y\\)-nullcline (orange, where \\(y\'=0\\)) partition the plane. Their intersections (red dots) are the equilibria. Arrows in each region show the qualitative flow direction.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            scale: 70, originX: 80, originY: 340
                        });
                        var ctx = viz.ctx;

                        var sysIdx = 0;
                        var sysList = [
                            {
                                name: 'Competing Species: x\'=x(3-x-2y), y\'=y(2-y-x)',
                                f: function(x,y){ return x*(3-x-2*y); },
                                g: function(x,y){ return y*(2-y-x); },
                                xr: [-0.5, 4], yr: [-0.5, 3],
                                eqs: [[0,0],[3,0],[0,2],[1,1]]
                            },
                            {
                                name: 'Gradient System: x\'=2x-x\u00B3, y\'=-y',
                                f: function(x,y){ return 2*x - x*x*x; },
                                g: function(x,y){ return -y; },
                                xr: [-2.5, 2.5], yr: [-2, 2],
                                eqs: [[0,0],[-Math.sqrt(2),0],[Math.sqrt(2),0]]
                            }
                        ];

                        VizEngine.createButton(controls, 'Next System', function() {
                            sysIdx = (sysIdx + 1) % sysList.length;
                            draw();
                        });

                        function draw() {
                            var sys = sysList[sysIdx];
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var pw = viz.width, ph = viz.height;
                            var res = 3;

                            // Draw nullclines by scanning sign changes
                            for (var px = 0; px < pw; px += res) {
                                for (var py = 0; py < ph; py += res) {
                                    var pt = viz.toMath(px, py);
                                    var fv = sys.f(pt[0], pt[1]);
                                    // Check neighbors for sign change in f (x-nullcline)
                                    var ptR = viz.toMath(px + res, py);
                                    var ptD = viz.toMath(px, py + res);
                                    var fR = sys.f(ptR[0], ptR[1]);
                                    var fD = sys.f(ptD[0], ptD[1]);
                                    if (fv * fR < 0 || fv * fD < 0) {
                                        ctx.fillStyle = viz.colors.blue;
                                        ctx.fillRect(px, py, res, res);
                                    }
                                    // Check sign change in g (y-nullcline)
                                    var gv = sys.g(pt[0], pt[1]);
                                    var gR = sys.g(ptR[0], ptR[1]);
                                    var gD = sys.g(ptD[0], ptD[1]);
                                    if (gv * gR < 0 || gv * gD < 0) {
                                        ctx.fillStyle = viz.colors.orange;
                                        ctx.fillRect(px, py, res, res);
                                    }
                                }
                            }

                            // Direction arrows in regions
                            var step = 0.5;
                            var xr = sys.xr, yr = sys.yr;
                            for (var x = xr[0] + step/2; x < xr[1]; x += step) {
                                for (var y = yr[0] + step/2; y < yr[1]; y += step) {
                                    var fx = sys.f(x, y), fy = sys.g(x, y);
                                    var mag = Math.sqrt(fx*fx + fy*fy);
                                    if (mag < 0.01) continue;
                                    var sc = Math.min(step*0.35, mag*0.15) / mag;
                                    var s1 = viz.toScreen(x, y);
                                    var s2 = viz.toScreen(x + fx*sc, y + fy*sc);
                                    ctx.strokeStyle = viz.colors.text + '44';
                                    ctx.lineWidth = 1;
                                    ctx.beginPath(); ctx.moveTo(s1[0], s1[1]); ctx.lineTo(s2[0], s2[1]); ctx.stroke();
                                }
                            }

                            // Equilibria
                            for (var i = 0; i < sys.eqs.length; i++) {
                                viz.drawPoint(sys.eqs[i][0], sys.eqs[i][1], viz.colors.red, null, 6);
                            }

                            // Legend
                            viz.screenText(sys.name, viz.width / 2, 16, viz.colors.white, 12);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(20, viz.height - 30, 12, 12);
                            viz.screenText('x-nullcline', 80, viz.height - 23, viz.colors.blue, 11, 'center', 'middle');
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(140, viz.height - 30, 12, 12);
                            viz.screenText('y-nullcline', 200, viz.height - 23, viz.colors.orange, 11, 'center', 'middle');
                            ctx.fillStyle = viz.colors.red;
                            ctx.beginPath(); ctx.arc(270, viz.height - 24, 5, 0, Math.PI*2); ctx.fill();
                            viz.screenText('equilibria', 320, viz.height - 23, viz.colors.red, 11, 'center', 'middle');
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find all equilibrium points of the system \\(x\' = x(1 - x - y)\\), \\(y\' = y(2 - 3y - x)\\).',
                    hint: 'Set each equation to zero. The first equation gives \\(x = 0\\) or \\(1 - x - y = 0\\). The second gives \\(y = 0\\) or \\(2 - 3y - x = 0\\). Find all four combinations.',
                    solution: 'From \\(x\' = 0\\): \\(x = 0\\) or \\(x + y = 1\\). From \\(y\' = 0\\): \\(y = 0\\) or \\(x + 3y = 2\\). Combining: (1) \\(x=0, y=0 \\Rightarrow (0,0)\\); (2) \\(x=0, 3y=2 \\Rightarrow (0, 2/3)\\); (3) \\(y=0, x=1 \\Rightarrow (1,0)\\); (4) \\(x+y=1\\) and \\(x+3y=2 \\Rightarrow 2y=1 \\Rightarrow y=1/2, x=1/2 \\Rightarrow (1/2, 1/2)\\). The four equilibria are \\((0,0)\\), \\((0, 2/3)\\), \\((1, 0)\\), and \\((1/2, 1/2)\\).'
                },
            ]
        },

        // ================================================================
        // SECTION 3: The Jacobian and Linearization
        // ================================================================
        {
            id: 'sec-jacobian',
            title: 'The Jacobian',
            content: `
<h2>Linearization via the Jacobian Matrix</h2>

<div class="env-block intuition">
    <div class="env-title">Zooming In</div>
    <div class="env-body">
        <p>If you zoom into a smooth surface at a point, it looks flat. Similarly, if you zoom into a smooth nonlinear vector field near an equilibrium, it looks linear. The Jacobian matrix captures this "best linear approximation."</p>
    </div>
</div>

<p>Let \\(\\mathbf{x}^*\\) be an equilibrium of \\(\\mathbf{x}' = \\mathbf{F}(\\mathbf{x})\\). Write \\(\\mathbf{u} = \\mathbf{x} - \\mathbf{x}^*\\) for the deviation from equilibrium. Taylor expanding:</p>

\\[
\\mathbf{u}' = \\mathbf{F}(\\mathbf{x}^* + \\mathbf{u}) = \\underbrace{\\mathbf{F}(\\mathbf{x}^*)}_{= \\mathbf{0}} + D\\mathbf{F}(\\mathbf{x}^*)\\,\\mathbf{u} + O(\\|\\mathbf{u}\\|^2).
\\]

<p>Dropping the higher-order terms, we obtain the <strong>linearization</strong>:</p>

\\[
\\mathbf{u}' \\approx J\\,\\mathbf{u}, \\qquad J = D\\mathbf{F}(\\mathbf{x}^*).
\\]

<div class="env-block definition">
    <div class="env-title">Definition (Jacobian Matrix)</div>
    <div class="env-body">
        <p>The <strong>Jacobian matrix</strong> of \\(\\mathbf{F} = (f, g)^T\\) at \\(\\mathbf{x}^* = (x^*, y^*)\\) is</p>
        \\[
        J = D\\mathbf{F}(\\mathbf{x}^*) = \\begin{pmatrix} \\frac{\\partial f}{\\partial x} & \\frac{\\partial f}{\\partial y} \\\\ \\frac{\\partial g}{\\partial x} & \\frac{\\partial g}{\\partial y} \\end{pmatrix}_{(x^*, y^*)}.
        \\]
        <p>The eigenvalues of \\(J\\) determine the local behavior of trajectories near \\(\\mathbf{x}^*\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Linearizing a Competing Species Model</div>
    <div class="env-body">
        <p>For \\(x' = x(3 - x - 2y)\\), \\(y' = y(2 - y - x)\\), the Jacobian is</p>
        \\[
        J = \\begin{pmatrix} 3 - 2x - 2y & -2x \\\\ -y & 2 - 2y - x \\end{pmatrix}.
        \\]
        <p>At the coexistence equilibrium \\((1, 1)\\):</p>
        \\[
        J_{(1,1)} = \\begin{pmatrix} -1 & -2 \\\\ -1 & -1 \\end{pmatrix}.
        \\]
        <p>The eigenvalues are \\(\\lambda = -1 \\pm \\sqrt{2}\\), so \\(\\lambda_1 \\approx 0.414 > 0\\) and \\(\\lambda_2 \\approx -2.414 < 0\\). This is a <strong>saddle point</strong>, meaning coexistence is unstable.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 15.1 (Linearization Principle)</div>
    <div class="env-body">
        <p>If all eigenvalues of the Jacobian \\(J\\) at an equilibrium \\(\\mathbf{x}^*\\) have nonzero real part (\\(\\mathbf{x}^*\\) is a <strong>hyperbolic</strong> equilibrium), then the nonlinear system and its linearization have qualitatively the same phase portrait near \\(\\mathbf{x}^*\\).</p>
        <p>Specifically:</p>
        <ul>
            <li>If all eigenvalues have \\(\\text{Re}(\\lambda) < 0\\): the equilibrium is <strong>asymptotically stable</strong> (sink).</li>
            <li>If all eigenvalues have \\(\\text{Re}(\\lambda) > 0\\): the equilibrium is <strong>unstable</strong> (source).</li>
            <li>If eigenvalues have opposite-sign real parts: <strong>saddle point</strong> (unstable).</li>
        </ul>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-jacobian-computation"></div>
`,
            visualizations: [
                {
                    id: 'viz-jacobian-computation',
                    title: 'Jacobian Computation',
                    description: 'Enter a system and an equilibrium point. The Jacobian, its eigenvalues, and the stability classification are computed automatically.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 0, originY: 0, scale: 1
                        });
                        var ctx = viz.ctx;

                        var exIdx = 0;
                        var examples = [
                            {
                                name: 'x\'=x(3-x-2y), y\'=y(2-y-x) at (1,1)',
                                J: [[-1, -2], [-1, -1]],
                                eq: [1, 1]
                            },
                            {
                                name: 'x\'=x(3-x-2y), y\'=y(2-y-x) at (0,0)',
                                J: [[3, 0], [0, 2]],
                                eq: [0, 0]
                            },
                            {
                                name: 'x\'=x(3-x-2y), y\'=y(2-y-x) at (3,0)',
                                J: [[-3, -6], [0, -1]],
                                eq: [3, 0]
                            },
                            {
                                name: 'x\'=-y+x(1-x\u00B2-y\u00B2), y\'=x+y(1-x\u00B2-y\u00B2) at (0,0)',
                                J: [[1, -1], [1, 1]],
                                eq: [0, 0]
                            },
                            {
                                name: 'Pendulum: \u03B8\'=\u03C9, \u03C9\'=-sin\u03B8 at (0,0)',
                                J: [[0, 1], [-1, 0]],
                                eq: [0, 0]
                            },
                            {
                                name: 'Pendulum: \u03B8\'=\u03C9, \u03C9\'=-sin\u03B8 at (\u03C0,0)',
                                J: [[0, 1], [1, 0]],
                                eq: [Math.PI, 0]
                            }
                        ];

                        VizEngine.createButton(controls, 'Next Example', function() {
                            exIdx = (exIdx + 1) % examples.length;
                            draw();
                        });

                        function classify(J) {
                            var tr = J[0][0] + J[1][1];
                            var det = J[0][0]*J[1][1] - J[0][1]*J[1][0];
                            var disc = tr*tr - 4*det;
                            var l1, l2, isComplex = false;
                            if (disc >= 0) {
                                l1 = (tr + Math.sqrt(disc)) / 2;
                                l2 = (tr - Math.sqrt(disc)) / 2;
                            } else {
                                isComplex = true;
                                l1 = tr / 2;
                                l2 = Math.sqrt(-disc) / 2;
                            }
                            var type = '';
                            if (isComplex) {
                                if (l1 > 0.001) type = 'Unstable spiral (source)';
                                else if (l1 < -0.001) type = 'Stable spiral (sink)';
                                else type = 'Center (nonhyperbolic)';
                            } else {
                                if (l1 > 0.001 && l2 > 0.001) type = 'Unstable node (source)';
                                else if (l1 < -0.001 && l2 < -0.001) type = 'Stable node (sink)';
                                else if (l1 * l2 < -0.001) type = 'Saddle point';
                                else type = 'Nonhyperbolic (borderline)';
                            }
                            return { tr: tr, det: det, disc: disc, l1: l1, l2: l2, isComplex: isComplex, type: type };
                        }

                        function draw() {
                            viz.clear();
                            var ex = examples[exIdx];
                            var J = ex.J;
                            var info = classify(J);

                            var lx = 40, ly = 30;
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('System: ' + ex.name, lx, ly);
                            ly += 30;

                            ctx.fillStyle = viz.colors.teal; ctx.font = '14px -apple-system,sans-serif';
                            ctx.fillText('Jacobian J =', lx, ly);
                            ly += 24;

                            // Draw matrix
                            ctx.fillStyle = viz.colors.white; ctx.font = '16px -apple-system,sans-serif';
                            ctx.fillText('[  ' + J[0][0].toFixed(2) + '    ' + J[0][1].toFixed(2) + '  ]', lx + 20, ly);
                            ly += 22;
                            ctx.fillText('[  ' + J[1][0].toFixed(2) + '    ' + J[1][1].toFixed(2) + '  ]', lx + 20, ly);
                            ly += 32;

                            ctx.fillStyle = viz.colors.text; ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('tr(J) = ' + info.tr.toFixed(3) + ',    det(J) = ' + info.det.toFixed(3) +
                                         ',    \u0394 = tr\u00B2 - 4det = ' + info.disc.toFixed(3), lx, ly);
                            ly += 26;

                            ctx.fillStyle = viz.colors.blue; ctx.font = '14px -apple-system,sans-serif';
                            if (info.isComplex) {
                                ctx.fillText('Eigenvalues: \u03BB = ' + info.l1.toFixed(3) + ' \u00B1 ' + info.l2.toFixed(3) + 'i', lx, ly);
                            } else {
                                ctx.fillText('Eigenvalues: \u03BB\u2081 = ' + info.l1.toFixed(3) + ',  \u03BB\u2082 = ' + info.l2.toFixed(3), lx, ly);
                            }
                            ly += 30;

                            // Classification
                            var typeColor = viz.colors.green;
                            if (info.type.indexOf('Unstable') >= 0 || info.type.indexOf('Saddle') >= 0) typeColor = viz.colors.red;
                            else if (info.type.indexOf('Center') >= 0 || info.type.indexOf('Nonhyperbolic') >= 0) typeColor = viz.colors.yellow;
                            ctx.fillStyle = typeColor; ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.fillText('Classification: ' + info.type, lx, ly);
                            ly += 30;

                            // Stability
                            var stable = info.type.indexOf('Stable') >= 0 || info.type.indexOf('sink') >= 0;
                            var unstable = info.type.indexOf('Unstable') >= 0 || info.type.indexOf('Saddle') >= 0 || info.type.indexOf('source') >= 0;
                            ctx.fillStyle = viz.colors.text; ctx.font = '13px -apple-system,sans-serif';
                            if (stable) {
                                ctx.fillText('The equilibrium is asymptotically stable. Nearby trajectories converge.', lx, ly);
                            } else if (unstable) {
                                ctx.fillText('The equilibrium is unstable. Nearby trajectories diverge (at least in some direction).', lx, ly);
                            } else {
                                ctx.fillText('Linearization is inconclusive. Higher-order terms determine stability.', lx, ly);
                            }

                            // Counter
                            viz.screenText('Example ' + (exIdx + 1) + ' / ' + examples.length, viz.width - 80, viz.height - 16, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute the Jacobian of \\(f(x,y) = x^2 - y\\), \\(g(x,y) = x - y^3\\) and evaluate it at \\((1, 1)\\). Classify the equilibrium.',
                    hint: 'Compute all four partial derivatives, evaluate at \\((1,1)\\), then find eigenvalues of the resulting \\(2 \\times 2\\) matrix.',
                    solution: '\\(J = \\begin{pmatrix} 2x & -1 \\\\ 1 & -3y^2 \\end{pmatrix}\\). At \\((1,1)\\): \\(J = \\begin{pmatrix} 2 & -1 \\\\ 1 & -3 \\end{pmatrix}\\). Eigenvalues: \\(\\lambda^2 + \\lambda - 5 = 0\\), so \\(\\lambda = \\frac{-1 \\pm \\sqrt{21}}{2}\\). Since \\(\\lambda_1 > 0\\) and \\(\\lambda_2 < 0\\), this is a saddle point.'
                },
                {
                    question: 'For the system \\(x\' = -x + y^2\\), \\(y\' = -2y\\), find the equilibrium at the origin and determine its stability using linearization.',
                    hint: 'Compute the Jacobian at \\((0,0)\\). The nonlinear term \\(y^2\\) vanishes at the origin, so the linearization may be simpler than you expect.',
                    solution: '\\(J_{(0,0)} = \\begin{pmatrix} -1 & 0 \\\\ 0 & -2 \\end{pmatrix}\\). Eigenvalues are \\(-1\\) and \\(-2\\), both negative. The origin is an asymptotically stable node.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: The Hartman-Grobman Theorem
        // ================================================================
        {
            id: 'sec-hartman-grobman',
            title: 'Hartman-Grobman',
            content: `
<h2>The Hartman-Grobman Theorem</h2>

<div class="env-block intuition">
    <div class="env-title">When Does Linearization Work?</div>
    <div class="env-body">
        <p>We have been claiming that the linearized system \\(\\mathbf{u}' = J\\mathbf{u}\\) tells us the truth about the nonlinear system near a hyperbolic equilibrium. The Hartman-Grobman theorem makes this precise: there is a continuous (though not necessarily smooth) change of coordinates that transforms the nonlinear flow into the linear one, locally near the equilibrium.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Hyperbolic Equilibrium)</div>
    <div class="env-body">
        <p>An equilibrium \\(\\mathbf{x}^*\\) is <strong>hyperbolic</strong> if every eigenvalue of the Jacobian \\(J = D\\mathbf{F}(\\mathbf{x}^*)\\) has nonzero real part. Equivalently, no eigenvalue lies on the imaginary axis.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 15.2 (Hartman-Grobman, 1960)</div>
    <div class="env-body">
        <p>Let \\(\\mathbf{x}^*\\) be a hyperbolic equilibrium of \\(\\mathbf{x}' = \\mathbf{F}(\\mathbf{x})\\), where \\(\\mathbf{F}\\) is \\(C^1\\). Then there exists a neighborhood \\(U\\) of \\(\\mathbf{x}^*\\) and a homeomorphism \\(h: U \\to V\\) (with \\(V\\) a neighborhood of the origin) such that \\(h\\) maps trajectories of the nonlinear system to trajectories of the linearized system \\(\\mathbf{u}' = J\\mathbf{u}\\), preserving the direction of time.</p>
    </div>
</div>

<p>Key consequences:</p>
<ul>
    <li>At a hyperbolic equilibrium, the <strong>topological type</strong> (node, saddle, spiral) is correctly determined by the linearization.</li>
    <li>The theorem says nothing about <strong>nonhyperbolic</strong> equilibria (eigenvalues with zero real part: centers, nonlinear centers, etc.). For those, the linearization may give the wrong answer.</li>
</ul>

<div class="env-block example">
    <div class="env-title">Example: When Linearization Fails</div>
    <div class="env-body">
        <p>The system \\(x' = -y + x(x^2 + y^2)\\), \\(y' = x + y(x^2 + y^2)\\) has the Jacobian at the origin:</p>
        \\[J_{(0,0)} = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix},\\]
        <p>whose eigenvalues are \\(\\pm i\\). The linearization predicts a center, but in polar coordinates \\(r' = r^3 > 0\\), so trajectories actually spiral outward. The origin is an <strong>unstable</strong> spiral, not a center. Linearization failed because the equilibrium is nonhyperbolic.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">What the Theorem Does Not Give</div>
    <div class="env-body">
        <p>The homeomorphism \\(h\\) is generally only continuous, not differentiable. So while <em>topological</em> features (stability type, number of approaching/departing directions) are preserved, <em>quantitative</em> features (rates of convergence, angles) may not match exactly.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-linearization"></div>
`,
            visualizations: [
                {
                    id: 'viz-linearization',
                    title: 'Nonlinear vs Linearized Phase Portrait',
                    description: 'Side-by-side comparison of a nonlinear system (left) and its linearization (right) near an equilibrium. Near the equilibrium they agree; far away they diverge.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 0, originY: 0, scale: 1
                        });
                        var ctx = viz.ctx;

                        var exIdx = 0;
                        var examples = [
                            {
                                name: 'Saddle: x\'=x-x\u00B3, y\'=-2y',
                                eq: [0, 0],
                                f: function(x,y){ return x - x*x*x; },
                                g: function(x,y){ return -2*y; },
                                fL: function(x,y){ return x; },
                                gL: function(x,y){ return -2*y; },
                                range: 2
                            },
                            {
                                name: 'Stable spiral: x\'=-x-y+x\u00B2, y\'=x-y',
                                eq: [0, 0],
                                f: function(x,y){ return -x - y + x*x; },
                                g: function(x,y){ return x - y; },
                                fL: function(x,y){ return -x - y; },
                                gL: function(x,y){ return x - y; },
                                range: 2
                            },
                            {
                                name: 'Center vs spiral: x\'=-y+x(x\u00B2+y\u00B2), y\'=x+y(x\u00B2+y\u00B2)',
                                eq: [0, 0],
                                f: function(x,y){ return -y + x*(x*x+y*y); },
                                g: function(x,y){ return x + y*(x*x+y*y); },
                                fL: function(x,y){ return -y; },
                                gL: function(x,y){ return x; },
                                range: 1.5
                            }
                        ];

                        VizEngine.createButton(controls, 'Next Example', function() {
                            exIdx = (exIdx + 1) % examples.length;
                            draw();
                        });

                        function rk4(x, y, dt, fFn, gFn) {
                            var k1x = fFn(x,y), k1y = gFn(x,y);
                            var k2x = fFn(x+0.5*dt*k1x, y+0.5*dt*k1y), k2y = gFn(x+0.5*dt*k1x, y+0.5*dt*k1y);
                            var k3x = fFn(x+0.5*dt*k2x, y+0.5*dt*k2y), k3y = gFn(x+0.5*dt*k2x, y+0.5*dt*k2y);
                            var k4x = fFn(x+dt*k3x, y+dt*k3y), k4y = gFn(x+dt*k3x, y+dt*k3y);
                            return [x + dt/6*(k1x+2*k2x+2*k3x+k4x), y + dt/6*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        function drawPanel(ox, oy, pw, ph, fFn, gFn, label, range) {
                            var sc = Math.min(pw, ph) / (2 * range);
                            var cx = ox + pw / 2, cy = oy + ph / 2;

                            function toS(x, y) { return [cx + x * sc, cy - y * sc]; }

                            // Border
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 1;
                            ctx.strokeRect(ox, oy, pw, ph);

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.3;
                            for (var i = -Math.floor(range); i <= Math.floor(range); i++) {
                                var sx = cx + i * sc;
                                ctx.beginPath(); ctx.moveTo(sx, oy); ctx.lineTo(sx, oy + ph); ctx.stroke();
                                var sy = cy - i * sc;
                                ctx.beginPath(); ctx.moveTo(ox, sy); ctx.lineTo(ox + pw, sy); ctx.stroke();
                            }
                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(ox, cy); ctx.lineTo(ox + pw, cy); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(cx, oy); ctx.lineTo(cx, oy + ph); ctx.stroke();

                            // Vector field
                            var step = range / 6;
                            for (var x = -range + step/2; x < range; x += step) {
                                for (var y = -range + step/2; y < range; y += step) {
                                    var fx = fFn(x, y), fy = gFn(x, y);
                                    var mag = Math.sqrt(fx*fx + fy*fy);
                                    if (mag < 1e-10) continue;
                                    var s = Math.min(step*0.35, mag*0.2) / mag;
                                    var p1 = toS(x, y), p2 = toS(x + fx*s, y + fy*s);
                                    ctx.strokeStyle = viz.colors.text + '44'; ctx.lineWidth = 0.8;
                                    ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
                                }
                            }

                            // Trajectories
                            var ics = [];
                            for (var a = 0; a < 8; a++) {
                                var ang = a * Math.PI / 4;
                                ics.push([range * 0.7 * Math.cos(ang), range * 0.7 * Math.sin(ang)]);
                                ics.push([range * 0.3 * Math.cos(ang), range * 0.3 * Math.sin(ang)]);
                            }
                            var trColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple];
                            for (var t = 0; t < ics.length; t++) {
                                var x = ics[t][0], y = ics[t][1];
                                ctx.strokeStyle = trColors[t % trColors.length] + '99'; ctx.lineWidth = 1;
                                ctx.beginPath();
                                var p = toS(x, y);
                                ctx.moveTo(p[0], p[1]);
                                for (var i = 0; i < 300; i++) {
                                    var nxt = rk4(x, y, 0.02, fFn, gFn);
                                    x = nxt[0]; y = nxt[1];
                                    if (Math.abs(x) > range*1.5 || Math.abs(y) > range*1.5) break;
                                    p = toS(x, y);
                                    ctx.lineTo(p[0], p[1]);
                                }
                                ctx.stroke();
                            }

                            // Equilibrium
                            var ep = toS(0, 0);
                            ctx.fillStyle = viz.colors.red; ctx.beginPath(); ctx.arc(ep[0], ep[1], 5, 0, Math.PI*2); ctx.fill();

                            // Label
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText(label, ox + pw / 2, oy + 4);
                        }

                        function draw() {
                            viz.clear();
                            var ex = examples[exIdx];
                            var gap = 20;
                            var pw = (viz.width - 3 * gap) / 2;
                            var ph = viz.height - 50;
                            drawPanel(gap, 30, pw, ph, ex.f, ex.g, 'Nonlinear', ex.range);
                            drawPanel(2*gap + pw, 30, pw, ph, ex.fL, ex.gL, 'Linearized', ex.range);
                            viz.screenText(ex.name, viz.width / 2, 16, viz.colors.white, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'The system \\(x\' = -y + x(1-x^2-y^2)\\), \\(y\' = x + y(1-x^2-y^2)\\) has an equilibrium at the origin. Compute the Jacobian there and explain why the Hartman-Grobman theorem does not apply.',
                    hint: 'Compute the Jacobian and its eigenvalues. The theorem requires all eigenvalues to have nonzero real part.',
                    solution: '\\(J_{(0,0)} = \\begin{pmatrix} 1 & -1 \\\\ 1 & 1 \\end{pmatrix}\\). Eigenvalues: \\(\\lambda = 1 \\pm i\\). Since \\(\\text{Re}(\\lambda) = 1 \\neq 0\\), the equilibrium IS hyperbolic and Hartman-Grobman DOES apply. The origin is an unstable spiral. (If the coefficient were 0 instead of 1, then \\(J = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\) with \\(\\lambda = \\pm i\\), nonhyperbolic, and the theorem would not apply.)'
                },
            ]
        },

        // ================================================================
        // SECTION 5: The Nonlinear Pendulum
        // ================================================================
        {
            id: 'sec-pendulum',
            title: 'The Pendulum',
            content: `
<h2>The Nonlinear Pendulum</h2>

<div class="env-block intuition">
    <div class="env-title">Beyond Small Angles</div>
    <div class="env-body">
        <p>In Chapter 5 we studied the linearized pendulum \\(\\theta'' + \\theta = 0\\) (with the small-angle approximation \\(\\sin\\theta \\approx \\theta\\)). Now we study the full equation \\(\\theta'' + \\sin\\theta = 0\\), which is valid for all angles, including complete rotations over the top.</p>
    </div>
</div>

<p>The equation of a simple pendulum with unit length and gravitational constant is</p>

\\[
\\theta'' + \\sin\\theta = 0.
\\]

<p>As a first-order system with \\(x = \\theta\\), \\(y = \\theta'\\):</p>

\\[
\\begin{cases}
x' = y, \\\\
y' = -\\sin x.
\\end{cases}
\\]

<h3>Equilibria</h3>

<p>Setting \\(y = 0\\) and \\(\\sin x = 0\\) gives equilibria at \\((n\\pi, 0)\\) for all integers \\(n\\).</p>

<ul>
    <li><strong>At \\(x = 2k\\pi\\)</strong> (pendulum hanging down): \\(J = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}\\), eigenvalues \\(\\pm i\\). The linearization gives a <strong>center</strong>. (This is nonhyperbolic, but the system is Hamiltonian, so the center persists.)</li>
    <li><strong>At \\(x = (2k+1)\\pi\\)</strong> (pendulum balanced upright): \\(J = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}\\), eigenvalues \\(\\pm 1\\). This is a <strong>saddle point</strong>.</li>
</ul>

<h3>The Phase Portrait</h3>

<p>The phase portrait of the pendulum is one of the iconic images of dynamical systems theory. It features:</p>
<ul>
    <li><strong>Centers</strong> at \\((2k\\pi, 0)\\): surrounded by closed orbits (oscillations)</li>
    <li><strong>Saddles</strong> at \\(((2k+1)\\pi, 0)\\): connected by <strong>separatrices</strong> (heteroclinic orbits)</li>
    <li><strong>Separatrices</strong>: special trajectories that separate oscillation from rotation. They connect adjacent saddle points.</li>
    <li><strong>Rotation orbits</strong>: trajectories above or below the separatrices correspond to the pendulum going over the top.</li>
</ul>

<div class="env-block remark">
    <div class="env-title">Energy Conservation</div>
    <div class="env-body">
        <p>The total energy \\(E = \\frac{1}{2}y^2 - \\cos x\\) is conserved (\\(dE/dt = 0\\)). Each trajectory lies on a level curve of \\(E\\). The separatrices correspond to \\(E = 1\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-pendulum"></div>
`,
            visualizations: [
                {
                    id: 'viz-pendulum',
                    title: 'Nonlinear Pendulum Phase Portrait',
                    description: 'The full phase portrait of the simple pendulum. Centers (oscillations) are surrounded by closed orbits. Saddle points are connected by separatrices. Above the separatrices: rotation. The animated bob shows the motion for the selected trajectory.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            scale: 40, originX: 280, originY: 210
                        });
                        var ctx = viz.ctx;
                        var time = 0;
                        var selTheta = 0.5, selOmega = 0;
                        var trajPts = [];
                        var animTheta = selTheta, animOmega = selOmega;

                        var dampSlider;
                        var damping = 0;
                        dampSlider = VizEngine.createSlider(controls, 'Damping b', 0, 1, 0, 0.05, function(v) {
                            damping = v;
                        });

                        viz.canvas.addEventListener('click', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            var mx = e.clientX - rect.left;
                            var my = e.clientY - rect.top;
                            var pt = viz.toMath(mx, my);
                            selTheta = pt[0]; selOmega = pt[1];
                            animTheta = selTheta; animOmega = selOmega;
                            trajPts = [];
                        });

                        function rk4Step(th, om, dt) {
                            var f = function(th, om) { return om; };
                            var g = function(th, om) { return -Math.sin(th) - damping * om; };
                            var k1x = f(th, om), k1y = g(th, om);
                            var k2x = f(th+0.5*dt*k1x, om+0.5*dt*k1y), k2y = g(th+0.5*dt*k1x, om+0.5*dt*k1y);
                            var k3x = f(th+0.5*dt*k2x, om+0.5*dt*k2y), k3y = g(th+0.5*dt*k2x, om+0.5*dt*k2y);
                            var k4x = f(th+dt*k3x, om+dt*k3y), k4y = g(th+dt*k3x, om+dt*k3y);
                            return [th + dt/6*(k1x+2*k2x+2*k3x+k4x), om + dt/6*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        viz.animate(function(t) {
                            time = t * 0.001;
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Phase portrait: energy contours
                            var R = 7, Ry = 4;
                            for (var E = 0.2; E <= 3; E += 0.3) {
                                ctx.strokeStyle = (Math.abs(E - 1) < 0.15) ? viz.colors.red : viz.colors.blue + '55';
                                ctx.lineWidth = (Math.abs(E - 1) < 0.15) ? 2 : 0.8;
                                ctx.beginPath();
                                var started = false;
                                for (var th = -R; th <= R; th += 0.04) {
                                    var disc = 2 * (E + Math.cos(th));
                                    if (disc < 0) { started = false; continue; }
                                    var om = Math.sqrt(disc);
                                    var sp = viz.toScreen(th, om);
                                    if (!started) { ctx.moveTo(sp[0], sp[1]); started = true; }
                                    else ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();
                                // Lower branch
                                ctx.beginPath(); started = false;
                                for (var th = -R; th <= R; th += 0.04) {
                                    var disc = 2 * (E + Math.cos(th));
                                    if (disc < 0) { started = false; continue; }
                                    var om = -Math.sqrt(disc);
                                    var sp = viz.toScreen(th, om);
                                    if (!started) { ctx.moveTo(sp[0], sp[1]); started = true; }
                                    else ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();
                            }

                            // Equilibria
                            for (var k = -2; k <= 2; k++) {
                                viz.drawPoint(k * Math.PI, 0, (k % 2 === 0) ? viz.colors.green : viz.colors.red, null, 5);
                            }

                            // Selected trajectory
                            var dt = 0.03;
                            for (var i = 0; i < 5; i++) {
                                var nxt = rk4Step(animTheta, animOmega, dt);
                                animTheta = nxt[0]; animOmega = nxt[1];
                                trajPts.push([animTheta, animOmega]);
                                if (trajPts.length > 800) trajPts.shift();
                            }
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i < trajPts.length; i++) {
                                var sp = viz.toScreen(trajPts[i][0], trajPts[i][1]);
                                if (i === 0) ctx.moveTo(sp[0], sp[1]);
                                else ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.stroke();

                            // Current point
                            viz.drawPoint(animTheta, animOmega, viz.colors.teal, null, 5);

                            // Pendulum bob (top-right corner)
                            var bobCx = viz.width - 70, bobCy = 80;
                            var bobL = 45;
                            var bx = bobCx + bobL * Math.sin(animTheta);
                            var by = bobCy + bobL * Math.cos(animTheta);
                            ctx.strokeStyle = viz.colors.text; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(bobCx, bobCy); ctx.lineTo(bx, by); ctx.stroke();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath(); ctx.arc(bx, by, 8, 0, Math.PI*2); ctx.fill();
                            ctx.fillStyle = viz.colors.text + '44';
                            ctx.beginPath(); ctx.arc(bobCx, bobCy, 3, 0, Math.PI*2); ctx.fill();

                            // Labels
                            viz.screenText('\u03B8', viz.width - 10, viz.originY - 5, viz.colors.text, 12, 'right', 'middle');
                            viz.screenText("\u03B8'", viz.originX + 5, 10, viz.colors.text, 12, 'left', 'top');
                            viz.screenText('Click to set initial condition', viz.width / 2, viz.height - 10, viz.colors.text, 11);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that \\(E(\\theta, \\omega) = \\frac{1}{2}\\omega^2 - \\cos\\theta\\) is constant along solutions of \\(\\theta\'\' + \\sin\\theta = 0\\).',
                    hint: 'Compute \\(dE/dt\\) using the chain rule and substitute \\(\\theta\' = \\omega\\), \\(\\omega\' = -\\sin\\theta\\).',
                    solution: '\\(\\frac{dE}{dt} = \\omega \\omega\' + \\sin\\theta \\cdot \\theta\' = \\omega(-\\sin\\theta) + \\sin\\theta \\cdot \\omega = 0\\). So \\(E\\) is constant along trajectories.'
                },
                {
                    question: 'What is the energy \\(E\\) on the separatrix of the undamped pendulum? Find the equation of the separatrix in the phase plane.',
                    hint: 'The separatrix passes through the saddle point \\((\\pi, 0)\\). Use energy conservation.',
                    solution: 'At the saddle \\((\\pi, 0)\\): \\(E = \\frac{1}{2}(0)^2 - \\cos(\\pi) = 1\\). So the separatrix satisfies \\(\\frac{1}{2}\\omega^2 - \\cos\\theta = 1\\), i.e., \\(\\omega = \\pm\\sqrt{2(1 + \\cos\\theta)} = \\pm 2\\cos(\\theta/2)\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Lotka-Volterra
        // ================================================================
        {
            id: 'sec-lotka-volterra',
            title: 'Lotka-Volterra',
            content: `
<h2>The Lotka-Volterra Predator-Prey Model</h2>

<div class="env-block intuition">
    <div class="env-title">Foxes and Rabbits</div>
    <div class="env-body">
        <p>In an idealized ecosystem, rabbits (prey, \\(x\\)) reproduce exponentially when alone but are eaten by foxes. Foxes (predators, \\(y\\)) starve without rabbits but grow when prey is abundant. This interplay creates cycles: many rabbits attract many foxes, which eat the rabbits, then the foxes decline from starvation, and the cycle repeats.</p>
    </div>
</div>

<p>The classical Lotka-Volterra equations are:</p>

\\[
\\begin{cases}
x' = \\alpha x - \\beta x y, \\\\
y' = -\\gamma y + \\delta x y,
\\end{cases}
\\]

<p>where \\(\\alpha, \\beta, \\gamma, \\delta > 0\\). The terms have clear biological meaning:</p>
<ul>
    <li>\\(\\alpha x\\): prey reproduction (exponential without predators)</li>
    <li>\\(-\\beta xy\\): predation (proportional to encounters)</li>
    <li>\\(-\\gamma y\\): predator starvation (exponential decay without prey)</li>
    <li>\\(\\delta xy\\): predator reproduction (proportional to prey consumed)</li>
</ul>

<h3>Equilibria</h3>

<p>Setting both equations to zero: \\(x(\\alpha - \\beta y) = 0\\) and \\(y(-\\gamma + \\delta x) = 0\\). This gives:</p>
<ul>
    <li>\\((0, 0)\\): extinction of both species</li>
    <li>\\((\\gamma/\\delta, \\alpha/\\beta)\\): coexistence equilibrium</li>
</ul>

<h3>Analysis at Coexistence</h3>

<p>At \\((x^*, y^*) = (\\gamma/\\delta, \\alpha/\\beta)\\), the Jacobian is:</p>

\\[
J = \\begin{pmatrix} 0 & -\\beta x^* \\\\ \\delta y^* & 0 \\end{pmatrix} = \\begin{pmatrix} 0 & -\\beta\\gamma/\\delta \\\\ \\alpha\\delta/\\beta & 0 \\end{pmatrix}.
\\]

<p>The eigenvalues are \\(\\lambda = \\pm i\\sqrt{\\alpha\\gamma}\\), purely imaginary. The linearization predicts a <strong>center</strong>, which is nonhyperbolic. However, the Lotka-Volterra system has a conserved quantity (a first integral), which guarantees that the center persists in the nonlinear system. The orbits are closed curves: perpetual oscillation.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 15.3 (Lotka-Volterra First Integral)</div>
    <div class="env-body">
        <p>The function</p>
        \\[V(x, y) = \\delta x - \\gamma \\ln x + \\beta y - \\alpha \\ln y\\]
        <p>is constant along solutions of the Lotka-Volterra system. Hence all orbits in the positive quadrant are closed curves surrounding \\((\\gamma/\\delta, \\alpha/\\beta)\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-lotka-volterra"></div>
`,
            visualizations: [
                {
                    id: 'viz-lotka-volterra',
                    title: 'Lotka-Volterra Predator-Prey Dynamics',
                    description: 'Left: phase portrait showing closed orbits around the coexistence equilibrium. Right: population time series showing the characteristic quarter-cycle lag of predator behind prey. Adjust parameters to see how the dynamics change.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 0, originY: 0, scale: 1
                        });
                        var ctx = viz.ctx;

                        var alpha = 1.0, beta = 0.5, gamma = 0.8, delta = 0.3;
                        var x0 = 2, y0 = 1;

                        VizEngine.createSlider(controls, '\u03B1 (prey birth)', 0.2, 2, alpha, 0.1, function(v) { alpha = v; draw(); });
                        VizEngine.createSlider(controls, '\u03B3 (pred death)', 0.2, 2, gamma, 0.1, function(v) { gamma = v; draw(); });

                        function rk4(x, y, dt) {
                            var f = function(x,y){ return alpha*x - beta*x*y; };
                            var g = function(x,y){ return -gamma*y + delta*x*y; };
                            var k1x=f(x,y), k1y=g(x,y);
                            var k2x=f(x+.5*dt*k1x,y+.5*dt*k1y), k2y=g(x+.5*dt*k1x,y+.5*dt*k1y);
                            var k3x=f(x+.5*dt*k2x,y+.5*dt*k2y), k3y=g(x+.5*dt*k2x,y+.5*dt*k2y);
                            var k4x=f(x+dt*k3x,y+dt*k3y), k4y=g(x+dt*k3x,y+dt*k3y);
                            return [x+dt/6*(k1x+2*k2x+2*k3x+k4x), y+dt/6*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        function draw() {
                            viz.clear();

                            var xStar = gamma / delta, yStar = alpha / beta;
                            var pw = 240, ph = 300;
                            var phaseOx = 20, phaseOy = 40;
                            var tsOx = 300, tsOy = 40, tsW = 240, tsH = 300;

                            // Compute trajectory
                            var traj = [];
                            var x = x0, y = y0;
                            var dt = 0.05;
                            var nSteps = 1200;
                            for (var i = 0; i < nSteps; i++) {
                                traj.push([x, y, i * dt]);
                                var nxt = rk4(x, y, dt);
                                x = nxt[0]; y = nxt[1];
                                if (x < 0.001 || y < 0.001 || x > 50 || y > 50) break;
                            }

                            // Phase portrait
                            var maxX = 0, maxY = 0;
                            for (var i = 0; i < traj.length; i++) {
                                maxX = Math.max(maxX, traj[i][0]);
                                maxY = Math.max(maxY, traj[i][1]);
                            }
                            maxX = Math.max(maxX * 1.2, xStar * 2);
                            maxY = Math.max(maxY * 1.2, yStar * 2);
                            var scX = pw / maxX, scY = ph / maxY;

                            function toPhase(x, y) {
                                return [phaseOx + x * scX, phaseOy + ph - y * scY];
                            }

                            // Phase axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(phaseOx, phaseOy); ctx.lineTo(phaseOx, phaseOy + ph); ctx.lineTo(phaseOx + pw, phaseOy + ph); ctx.stroke();

                            // Phase trajectory
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var i = 0; i < traj.length; i++) {
                                var p = toPhase(traj[i][0], traj[i][1]);
                                if (i === 0) ctx.moveTo(p[0], p[1]);
                                else ctx.lineTo(p[0], p[1]);
                            }
                            ctx.stroke();

                            // Equilibrium
                            var ep = toPhase(xStar, yStar);
                            ctx.fillStyle = viz.colors.red; ctx.beginPath();
                            ctx.arc(ep[0], ep[1], 5, 0, Math.PI*2); ctx.fill();

                            // Start point
                            var sp = toPhase(traj[0][0], traj[0][1]);
                            ctx.fillStyle = viz.colors.green; ctx.beginPath();
                            ctx.arc(sp[0], sp[1], 4, 0, Math.PI*2); ctx.fill();

                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('Prey x', phaseOx + pw/2, phaseOy + ph + 4);
                            ctx.save(); ctx.translate(phaseOx - 8, phaseOy + ph/2);
                            ctx.rotate(-Math.PI/2);
                            ctx.fillText('Predator y', 0, 0);
                            ctx.restore();
                            viz.screenText('Phase Portrait', phaseOx + pw/2, phaseOy - 10, viz.colors.white, 12);

                            // Time series
                            var maxT = traj.length > 0 ? traj[traj.length-1][2] : 1;
                            var maxVal = Math.max(maxX, maxY);
                            var scT = tsW / maxT, scV = tsH / maxVal;

                            function toTS(t, v) {
                                return [tsOx + t * scT, tsOy + tsH - v * scV];
                            }

                            // TS axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(tsOx, tsOy); ctx.lineTo(tsOx, tsOy + tsH); ctx.lineTo(tsOx + tsW, tsOy + tsH); ctx.stroke();

                            // Prey time series
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var i = 0; i < traj.length; i++) {
                                var p = toTS(traj[i][2], traj[i][0]);
                                if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
                            }
                            ctx.stroke();

                            // Predator time series
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var i = 0; i < traj.length; i++) {
                                var p = toTS(traj[i][2], traj[i][1]);
                                if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('Time t', tsOx + tsW/2, tsOy + tsH + 4);
                            viz.screenText('Population vs Time', tsOx + tsW/2, tsOy - 10, viz.colors.white, 12);

                            // Legend
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(tsOx + 10, tsOy + 10, 12, 3);
                            ctx.fillStyle = viz.colors.blue; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
                            ctx.fillText('Prey x(t)', tsOx + 26, tsOy + 12);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(tsOx + 10, tsOy + 24, 12, 3);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Pred y(t)', tsOx + 26, tsOy + 26);

                            // System info
                            viz.screenText('x* = ' + xStar.toFixed(2) + ', y* = ' + yStar.toFixed(2), viz.width/2, viz.height - 10, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify that \\(V(x,y) = \\delta x - \\gamma \\ln x + \\beta y - \\alpha \\ln y\\) is constant along solutions of the Lotka-Volterra system.',
                    hint: 'Compute \\(dV/dt = V_x x\' + V_y y\'\\) and substitute the Lotka-Volterra equations.',
                    solution: '\\(V_x = \\delta - \\gamma/x\\), \\(V_y = \\beta - \\alpha/y\\). Then \\(dV/dt = (\\delta - \\gamma/x)(\\alpha x - \\beta xy) + (\\beta - \\alpha/y)(-\\gamma y + \\delta xy)\\). Expanding: \\(= \\delta\\alpha x - \\delta\\beta xy - \\alpha\\gamma + \\beta\\gamma y - \\beta\\gamma y + \\alpha\\delta xy + \\alpha\\gamma - \\delta\\alpha x = 0\\). So \\(V\\) is constant.'
                },
                {
                    question: 'In the Lotka-Volterra model, the average of \\(x(t)\\) over one full cycle equals \\(\\gamma/\\delta\\) and the average of \\(y(t)\\) equals \\(\\alpha/\\beta\\). Why is this ecologically significant?',
                    hint: 'These averages equal the coordinates of the coexistence equilibrium. What does this say about the long-run population levels?',
                    solution: 'From \\(x\'/x = \\alpha - \\beta y\\), integrating over one period \\(T\\): \\(\\frac{1}{T}\\int_0^T \\frac{x\'}{x}dt = 0 = \\alpha - \\beta \\bar{y}\\), so \\(\\bar{y} = \\alpha/\\beta\\). Similarly, \\(\\bar{x} = \\gamma/\\delta\\). The averages are the equilibrium values, regardless of the amplitude of oscillation. Ecologically: the long-run mean populations depend only on the other species\' parameters, not on initial conditions.'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge to Lyapunov Stability
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Beyond Linearization',
            content: `
<h2>Beyond Linearization: What Comes Next</h2>

<div class="env-block intuition">
    <div class="env-title">The Limits of the Jacobian</div>
    <div class="env-body">
        <p>Linearization is powerful, but it has clear limits. It tells us nothing about:</p>
        <ul>
            <li><strong>Nonhyperbolic equilibria</strong> (eigenvalues on the imaginary axis)</li>
            <li><strong>Global behavior</strong> (what happens far from equilibria)</li>
            <li><strong>Limit cycles</strong> (isolated periodic orbits)</li>
            <li><strong>Basins of attraction</strong> (which initial conditions converge to which equilibrium)</li>
        </ul>
    </div>
</div>

<h3>Stable and Unstable Manifolds</h3>

<p>At a saddle point, the linearization has two eigenspaces: one attracting, one repelling. These extend into the nonlinear system as smooth curves called <strong>manifolds</strong>.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Stable and Unstable Manifolds)</div>
    <div class="env-body">
        <p>At a hyperbolic equilibrium \\(\\mathbf{x}^*\\):</p>
        <ul>
            <li>The <strong>stable manifold</strong> \\(W^s(\\mathbf{x}^*)\\) is the set of all points \\(\\mathbf{x}_0\\) such that \\(\\mathbf{x}(t) \\to \\mathbf{x}^*\\) as \\(t \\to +\\infty\\).</li>
            <li>The <strong>unstable manifold</strong> \\(W^u(\\mathbf{x}^*)\\) is the set of all points \\(\\mathbf{x}_0\\) such that \\(\\mathbf{x}(t) \\to \\mathbf{x}^*\\) as \\(t \\to -\\infty\\).</li>
        </ul>
        <p>The Stable Manifold Theorem guarantees that \\(W^s\\) and \\(W^u\\) are smooth curves tangent to the corresponding eigenspaces at \\(\\mathbf{x}^*\\).</p>
    </div>
</div>

<p>Separatrices (like those in the pendulum) are examples of stable/unstable manifolds. They form the "skeleton" of the phase portrait, dividing the plane into regions with qualitatively different behavior.</p>

<h3>Looking Ahead</h3>

<p>The next three chapters develop the tools needed to handle what linearization cannot:</p>
<ul>
    <li><strong>Chapter 16 (Lyapunov Stability):</strong> A method based on energy-like functions ("Lyapunov functions") that can prove stability without computing eigenvalues, and that works for nonhyperbolic equilibria and gives global information.</li>
    <li><strong>Chapter 17 (Limit Cycles):</strong> The Poincar&eacute;-Bendixson theorem, which guarantees the existence of periodic orbits in certain regions of the plane.</li>
    <li><strong>Chapter 18 (Bifurcations):</strong> How equilibria and their stability change as parameters vary, including the birth and death of limit cycles.</li>
</ul>

<div class="env-block theorem">
    <div class="env-title">Theorem 15.4 (Stable Manifold Theorem)</div>
    <div class="env-body">
        <p>Let \\(\\mathbf{x}^*\\) be a hyperbolic equilibrium of \\(\\mathbf{x}' = \\mathbf{F}(\\mathbf{x})\\) with \\(\\mathbf{F} \\in C^r\\) (\\(r \\geq 1\\)). Then:</p>
        <ol>
            <li>\\(W^s(\\mathbf{x}^*)\\) and \\(W^u(\\mathbf{x}^*)\\) exist and are \\(C^r\\) manifolds.</li>
            <li>\\(W^s\\) is tangent at \\(\\mathbf{x}^*\\) to the stable eigenspace \\(E^s\\) of the linearization.</li>
            <li>\\(W^u\\) is tangent at \\(\\mathbf{x}^*\\) to the unstable eigenspace \\(E^u\\) of the linearization.</li>
        </ol>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-separatrix"></div>
`,
            visualizations: [
                {
                    id: 'viz-separatrix',
                    title: 'Stable and Unstable Manifolds',
                    description: 'The stable manifold (blue, trajectories approaching the saddle as t increases) and unstable manifold (red, trajectories departing the saddle) of a saddle equilibrium. They are tangent to the eigenvectors at the equilibrium and curve away from the eigenspaces further out.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            scale: 60, originX: 280, originY: 210
                        });
                        var ctx = viz.ctx;

                        var sysIdx = 0;
                        var sysList = [
                            {
                                name: 'x\'=x - x\u00B3, y\'=-2y (saddle at origin)',
                                f: function(x,y){ return x - x*x*x; },
                                g: function(x,y){ return -2*y; },
                                eq: [0, 0],
                                // Eigenvalues: 1 (unstable, e1=[1,0]), -2 (stable, e2=[0,1])
                                stableDir: [[0, 1], [0, -1]],
                                unstableDir: [[1, 0], [-1, 0]],
                                range: 2.5
                            },
                            {
                                name: 'Pendulum saddle at (\u03C0, 0)',
                                f: function(x,y){ return y; },
                                g: function(x,y){ return -Math.sin(x); },
                                eq: [Math.PI, 0],
                                stableDir: [[1, -1], [-1, 1]],
                                unstableDir: [[1, 1], [-1, -1]],
                                range: 3
                            }
                        ];

                        VizEngine.createButton(controls, 'Next System', function() {
                            sysIdx = (sysIdx + 1) % sysList.length;
                            draw();
                        });

                        function rk4(x, y, dt, sys) {
                            var k1x = sys.f(x,y), k1y = sys.g(x,y);
                            var k2x = sys.f(x+.5*dt*k1x, y+.5*dt*k1y), k2y = sys.g(x+.5*dt*k1x, y+.5*dt*k1y);
                            var k3x = sys.f(x+.5*dt*k2x, y+.5*dt*k2y), k3y = sys.g(x+.5*dt*k2x, y+.5*dt*k2y);
                            var k4x = sys.f(x+dt*k3x, y+dt*k3y), k4y = sys.g(x+dt*k3x, y+dt*k3y);
                            return [x+dt/6*(k1x+2*k2x+2*k3x+k4x), y+dt/6*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        function traceManifold(sys, dir, forward, nSteps) {
                            var eps = 0.01;
                            var dt = forward ? 0.01 : -0.01;
                            var x = sys.eq[0] + eps * dir[0];
                            var y = sys.eq[1] + eps * dir[1];
                            var pts = [[x, y]];
                            for (var i = 0; i < nSteps; i++) {
                                var nxt = rk4(x, y, dt, sys);
                                x = nxt[0]; y = nxt[1];
                                if (Math.abs(x - sys.eq[0]) > sys.range * 2 || Math.abs(y - sys.eq[1]) > sys.range * 2) break;
                                pts.push([x, y]);
                            }
                            return pts;
                        }

                        function drawCurve(pts, color) {
                            if (pts.length < 2) return;
                            ctx.strokeStyle = color; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i < pts.length; i++) {
                                var sp = viz.toScreen(pts[i][0], pts[i][1]);
                                if (i === 0) ctx.moveTo(sp[0], sp[1]);
                                else ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.stroke();
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var sys = sysList[sysIdx];

                            // Vector field
                            var step = sys.range / 7;
                            for (var x = sys.eq[0] - sys.range; x <= sys.eq[0] + sys.range; x += step) {
                                for (var y = sys.eq[1] - sys.range; y <= sys.eq[1] + sys.range; y += step) {
                                    var fx = sys.f(x, y), fy = sys.g(x, y);
                                    var mag = Math.sqrt(fx*fx + fy*fy);
                                    if (mag < 1e-10) continue;
                                    var sc = Math.min(step*0.35, mag*0.15) / mag;
                                    var s1 = viz.toScreen(x, y);
                                    var s2 = viz.toScreen(x+fx*sc, y+fy*sc);
                                    ctx.strokeStyle = viz.colors.text + '33'; ctx.lineWidth = 0.8;
                                    ctx.beginPath(); ctx.moveTo(s1[0], s1[1]); ctx.lineTo(s2[0], s2[1]); ctx.stroke();
                                }
                            }

                            // Stable manifolds (forward in time converges to saddle, so trace backward)
                            for (var d = 0; d < sys.stableDir.length; d++) {
                                var pts = traceManifold(sys, sys.stableDir[d], true, 800);
                                drawCurve(pts, viz.colors.blue);
                            }

                            // Unstable manifolds (backward in time converges to saddle, so trace forward)
                            for (var d = 0; d < sys.unstableDir.length; d++) {
                                var pts = traceManifold(sys, sys.unstableDir[d], false, 800);
                                drawCurve(pts, viz.colors.red);
                            }

                            // Some extra trajectories
                            var trColors = [viz.colors.teal + '77', viz.colors.purple + '77', viz.colors.orange + '77'];
                            var ics = [
                                [sys.eq[0] + 0.3, sys.eq[1] + 0.5],
                                [sys.eq[0] - 0.3, sys.eq[1] - 0.5],
                                [sys.eq[0] + 0.5, sys.eq[1] - 0.3]
                            ];
                            for (var t = 0; t < ics.length; t++) {
                                var x = ics[t][0], y = ics[t][1];
                                ctx.strokeStyle = trColors[t]; ctx.lineWidth = 1;
                                ctx.beginPath();
                                var sp = viz.toScreen(x, y);
                                ctx.moveTo(sp[0], sp[1]);
                                for (var i = 0; i < 500; i++) {
                                    var nxt = rk4(x, y, 0.02, sys);
                                    x = nxt[0]; y = nxt[1];
                                    if (Math.abs(x - sys.eq[0]) > sys.range*2 || Math.abs(y - sys.eq[1]) > sys.range*2) break;
                                    sp = viz.toScreen(x, y);
                                    ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();
                            }

                            // Equilibrium
                            viz.drawPoint(sys.eq[0], sys.eq[1], viz.colors.yellow, null, 6);

                            // Legend
                            viz.screenText(sys.name, viz.width / 2, 16, viz.colors.white, 12);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(20, viz.height - 28, 14, 3);
                            viz.screenText('W\u02E2 (stable)', 80, viz.height - 26, viz.colors.blue, 11, 'center', 'middle');
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillRect(140, viz.height - 28, 14, 3);
                            viz.screenText('W\u1D58 (unstable)', 210, viz.height - 26, viz.colors.red, 11, 'center', 'middle');
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the system \\(x\' = x - x^3\\), \\(y\' = -2y\\), find the stable and unstable manifolds of the origin analytically.',
                    hint: 'The \\(y\\)-axis has \\(x = 0\\) everywhere, so \\(x\\) stays 0 and \\(y\' = -2y \\to 0\\). For the \\(x\\)-axis, \\(y = 0\\) is invariant. Think about which direction is approaching and which is leaving.',
                    solution: 'The \\(y\\)-axis (\\(x = 0\\)) is the stable manifold \\(W^s\\): on it, \\(y(t) = y_0 e^{-2t} \\to 0\\). The \\(x\\)-axis (\\(y = 0\\)) is the unstable manifold \\(W^u\\): on it, \\(x\' = x - x^3\\) and trajectories move away from the origin (toward \\(\\pm 1\\)). This matches the eigenvalues: \\(\\lambda_1 = 1\\) (unstable, eigenvector \\((1,0)\\)), \\(\\lambda_2 = -2\\) (stable, eigenvector \\((0,1)\\)).'
                },
                {
                    question: 'Classify all equilibria of \\(x\' = y\\), \\(y\' = x - x^3\\) using linearization. Which are hyperbolic?',
                    hint: 'The equilibria are at \\((0,0)\\), \\((1,0)\\), \\((-1,0)\\). Compute the Jacobian at each.',
                    solution: 'The Jacobian is \\(J = \\begin{pmatrix} 0 & 1 \\\\ 1-3x^2 & 0 \\end{pmatrix}\\). At \\((0,0)\\): \\(J = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}\\), eigenvalues \\(\\pm 1\\), a hyperbolic saddle. At \\((\\pm 1, 0)\\): \\(J = \\begin{pmatrix} 0 & 1 \\\\ -2 & 0 \\end{pmatrix}\\), eigenvalues \\(\\pm i\\sqrt{2}\\), purely imaginary (centers in the linearization, nonhyperbolic). Since the system is Hamiltonian (\\(H = \\frac{1}{2}y^2 - \\frac{1}{2}x^2 + \\frac{1}{4}x^4\\)), the centers persist.'
                }
            ]
        }
    ]
});
