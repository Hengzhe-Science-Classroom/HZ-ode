window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch12',
    number: 12,
    title: 'Systems of Linear ODEs',
    subtitle: 'From scalar to vector: eigenvalues meet differential equations',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Why Systems?',
            content: `
<h2>Why Systems?</h2>

<div class="env-block intuition">
    <div class="env-title">A Two-Tank Problem</div>
    <div class="env-body">
        <p>Two tanks are connected by pipes. Tank 1 holds salt water that flows into Tank 2 at rate \\(r\\), and Tank 2 drains at the same rate. Let \\(x_1(t)\\) and \\(x_2(t)\\) be the amounts of salt in each tank. Then:</p>
        \\[x_1' = -r\\,x_1, \\qquad x_2' = r\\,x_1 - r\\,x_2.\\]
        <p>These two equations are coupled: \\(x_2'\\) depends on \\(x_1\\). You cannot solve them one at a time. You need the machinery of <em>systems</em>.</p>
    </div>
</div>

<p>A single scalar ODE \\(y' = f(t, y)\\) tracks one quantity. Real-world phenomena routinely involve many quantities evolving together, each influencing the others. Population dynamics (predators and prey), electrical circuits (voltages and currents), mechanical systems (positions and momenta), epidemic models (susceptible, infected, recovered) — all generate coupled ODEs.</p>

<h3>Three Sources of Systems</h3>

<ol>
    <li><strong>Inherently multi-state models.</strong> A pendulum's state is a pair \\((\\theta, \\omega)\\); a predator-prey ecosystem requires two populations.</li>
    <li><strong>Higher-order equations rewritten.</strong> Any scalar ODE of order \\(n\\) can be converted into a first-order system of \\(n\\) equations. The second-order spring equation \\(mx'' + cx' + kx = 0\\) becomes a two-dimensional first-order system. This conversion is the key computational trick of the chapter.</li>
    <li><strong>Discretized PDEs.</strong> Partial differential equations on a grid produce large systems of ODEs — the foundation of numerical simulation.</li>
</ol>

<h3>The Linear Case</h3>

<p>When the coupling is linear, the system takes a beautifully compact form. Let \\(\\mathbf{x}(t) = (x_1(t), \\ldots, x_n(t))^T\\) be a vector of unknowns. A <em>linear system</em> is:</p>

\\[\\mathbf{x}' = A\\mathbf{x}\\]

<p>where \\(A\\) is an \\(n \\times n\\) matrix of constants. This is the vector analogue of the scalar ODE \\(y' = ay\\), whose solution is \\(y(t) = e^{at}y_0\\). As we will see, the solution to \\(\\mathbf{x}' = A\\mathbf{x}\\) is controlled by the <em>eigenvalues</em> of \\(A\\).</p>

<div class="env-block remark">
    <div class="env-title">Road Map</div>
    <div class="env-body">
        <p>The chapter proceeds in a logical arc. We first learn to <em>write</em> systems (Section 2). Then we discover the <em>eigenvalue method</em> — the universal solver (Section 3). The remaining three sections handle the three possible eigenvalue types: real distinct (Section 4), complex (Section 5), and repeated (Section 6). Section 7 connects back to scalar higher-order ODEs.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-2d-system"></div>
`,
            visualizations: [
                {
                    id: 'viz-2d-system',
                    title: 'Phase Portrait of x\u2032 = Ax',
                    description: 'Drag the initial condition (white dot) to launch trajectories. Adjust matrix entries with sliders to watch the phase portrait transform. Eigenvalues update live.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 620, height: 420, scale: 55 });

                        var A = [[1, -2], [1, -1]];
                        var ic = { x: 1.5, y: 0.5 };
                        var trails = [];
                        var maxTrails = 8;

                        function eigenInfo(M) {
                            var tr = M[0][0] + M[1][1];
                            var det = M[0][0]*M[1][1] - M[0][1]*M[1][0];
                            var disc = tr*tr - 4*det;
                            return { tr: tr, det: det, disc: disc };
                        }

                        function rkStep(x, y, dt) {
                            function f(x, y) { return A[0][0]*x + A[0][1]*y; }
                            function g(x, y) { return A[1][0]*x + A[1][1]*y; }
                            var k1x = f(x, y), k1y = g(x, y);
                            var k2x = f(x+dt/2*k1x, y+dt/2*k1y), k2y = g(x+dt/2*k1x, y+dt/2*k1y);
                            var k3x = f(x+dt/2*k2x, y+dt/2*k2y), k3y = g(x+dt/2*k2x, y+dt/2*k2y);
                            var k4x = f(x+dt*k3x, y+dt*k3y), k4y = g(x+dt*k3x, y+dt*k3y);
                            return [x + dt/6*(k1x+2*k2x+2*k3x+k4x), y + dt/6*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        function computeTrail(x0, y0, forward) {
                            var pts = [[x0, y0]];
                            var x = x0, y = y0;
                            var dt = forward ? 0.025 : -0.025;
                            for (var i = 0; i < 300; i++) {
                                var r = rkStep(x, y, dt);
                                x = r[0]; y = r[1];
                                if (!isFinite(x) || !isFinite(y)) break;
                                if (Math.abs(x) > 6 || Math.abs(y) > 6) break;
                                pts.push([x, y]);
                            }
                            return pts;
                        }

                        function drawVectorField() {
                            var ctx = viz.ctx;
                            var step = 0.8;
                            for (var xi = -4; xi <= 4; xi += step) {
                                for (var yi = -3.5; yi <= 3.5; yi += step) {
                                    var dx = A[0][0]*xi + A[0][1]*yi;
                                    var dy = A[1][0]*xi + A[1][1]*yi;
                                    var len = Math.sqrt(dx*dx + dy*dy);
                                    if (len < 1e-6) continue;
                                    var scale = 0.28 / (1 + len * 0.2);
                                    var ex = xi + dx * scale;
                                    var ey = yi + dy * scale;
                                    var alpha = Math.min(1, 0.25 + len * 0.08);
                                    ctx.strokeStyle = 'rgba(88,166,255,' + alpha + ')';
                                    ctx.lineWidth = 1;
                                    viz.drawSegment(xi, yi, ex, ey, 'rgba(88,166,255,' + alpha + ')', 1);
                                    var [sx2, sy2] = viz.toScreen(ex, ey);
                                    var [sx1, sy1] = viz.toScreen(xi, yi);
                                    var adx = sx2-sx1, ady = sy2-sy1;
                                    var alen = Math.sqrt(adx*adx+ady*ady);
                                    if (alen < 2) continue;
                                    var ang = Math.atan2(ady, adx);
                                    ctx.fillStyle = 'rgba(88,166,255,' + alpha + ')';
                                    ctx.beginPath();
                                    ctx.moveTo(sx2, sy2);
                                    ctx.lineTo(sx2 - 6*Math.cos(ang-0.4), sy2 - 6*Math.sin(ang-0.4));
                                    ctx.lineTo(sx2 - 6*Math.cos(ang+0.4), sy2 - 6*Math.sin(ang+0.4));
                                    ctx.closePath(); ctx.fill();
                                }
                            }
                        }

                        function drawEigenvectors() {
                            var info = eigenInfo(A);
                            if (info.disc < 0) return;
                            var s = Math.sqrt(info.disc);
                            var lam1 = (info.tr + s) / 2;
                            var lam2 = (info.tr - s) / 2;
                            var v1 = VizEngine.eigenvector2(A, lam1);
                            var v2 = VizEngine.eigenvector2(A, lam2);
                            var col1 = lam1 < 0 ? viz.colors.teal : viz.colors.orange;
                            var col2 = lam2 < 0 ? viz.colors.teal : viz.colors.orange;
                            viz.drawLine(0, 0, v1[0], v1[1], col1 + '88', 1.5, true);
                            viz.drawLine(0, 0, v2[0], v2[1], col2 + '88', 1.5, true);
                        }

                        function drawTrail(pts, color) {
                            if (pts.length < 2) return;
                            var ctx = viz.ctx;
                            ctx.strokeStyle = color; ctx.lineWidth = 1.8;
                            ctx.beginPath();
                            var [sx, sy] = viz.toScreen(pts[0][0], pts[0][1]);
                            ctx.moveTo(sx, sy);
                            for (var i = 1; i < pts.length; i++) {
                                var [sx2, sy2] = viz.toScreen(pts[i][0], pts[i][1]);
                                ctx.lineTo(sx2, sy2);
                            }
                            ctx.stroke();
                        }

                        function getTypeLabel(info) {
                            if (info.det < 0) return 'Saddle (\\u03bb real, opposite signs)';
                            if (info.disc > 1e-8) {
                                if (info.tr < 0) return 'Stable Node';
                                if (info.tr > 0) return 'Unstable Node';
                                return 'Non-isolated equilibria';
                            }
                            if (info.disc < -1e-8) {
                                if (Math.abs(info.tr) < 1e-8) return 'Center (pure imaginary \\u03bb)';
                                if (info.tr < 0) return 'Stable Spiral';
                                return 'Unstable Spiral';
                            }
                            return 'Repeated eigenvalue (\\u03bb = ' + (info.tr/2).toFixed(2) + ')';
                        }

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            drawVectorField();
                            drawEigenvectors();

                            var trailColors = [viz.colors.purple, viz.colors.green, viz.colors.yellow,
                                               viz.colors.red, viz.colors.pink, viz.colors.orange,
                                               viz.colors.teal, viz.colors.blue];
                            trails.forEach(function(t, i) {
                                drawTrail(t.fwd, trailColors[i % trailColors.length]);
                                drawTrail(t.bwd, trailColors[i % trailColors.length]);
                            });

                            // Current IC trajectory (animated)
                            var fwd = computeTrail(ic.x, ic.y, true);
                            var bwd = computeTrail(ic.x, ic.y, false);
                            drawTrail(fwd, viz.colors.white);
                            drawTrail(bwd, viz.colors.white);

                            viz.draggables = viz.draggables.filter(function(d) { return d.id !== 'ic'; });
                            viz.addDraggable('ic', ic.x, ic.y, viz.colors.white, 8, function(wx, wy) {
                                ic.x = wx; ic.y = wy;
                            });
                            viz.drawDraggables();

                            // Info overlay
                            var info = eigenInfo(A);
                            var label = getTypeLabel(info);
                            viz.screenText('Type: ' + label, viz.width/2, viz.height - 22, viz.colors.teal, 12);
                            viz.screenText('A = [[' + A[0][0].toFixed(1)+', '+A[0][1].toFixed(1)+'],['+A[1][0].toFixed(1)+', '+A[1][1].toFixed(1)+']]',
                                           viz.width/2, viz.height - 8, viz.colors.text, 10);

                            // Axis labels
                            viz.screenText('x\u2081', viz.width - 12, viz.originY - 12, viz.colors.axis, 12);
                            viz.screenText('x\u2082', viz.originX + 8, 12, viz.colors.axis, 12);
                        }

                        // Sliders for matrix entries
                        var sliders = [
                            ['a\u2081\u2081', -3, 3, A[0][0], 0.1, function(v) { A[0][0] = v; trails = []; }],
                            ['a\u2081\u2082', -3, 3, A[0][1], 0.1, function(v) { A[0][1] = v; trails = []; }],
                            ['a\u2082\u2081', -3, 3, A[1][0], 0.1, function(v) { A[1][0] = v; trails = []; }],
                            ['a\u2082\u2082', -3, 3, A[1][1], 0.1, function(v) { A[1][1] = v; trails = []; }],
                        ];
                        sliders.forEach(function(s) {
                            VizEngine.createSlider(controls, s[0], s[1], s[2], s[3], s[4], s[5]);
                        });

                        VizEngine.createButton(controls, 'Drop Trail', function() {
                            if (trails.length >= maxTrails) trails.shift();
                            trails.push({
                                fwd: computeTrail(ic.x, ic.y, true),
                                bwd: computeTrail(ic.x, ic.y, false)
                            });
                        });
                        VizEngine.createButton(controls, 'Clear Trails', function() { trails = []; });

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Write the system \\(x_1\\' = 2x_1 - x_2,\\; x_2\\' = x_1 + 3x_2\\) in matrix form \\(\\mathbf{x}\\' = A\\mathbf{x}\\). Identify the matrix \\(A\\).',
                    hint: 'Stack the right-hand sides and read off the coefficients row by row.',
                    solution: '\\(A = \\begin{pmatrix} 2 & -1 \\\\ 1 & 3 \\end{pmatrix}\\). The first row gives \\(x_1\\' = 2x_1 + (-1)x_2\\), the second gives \\(x_2\\' = 1\\cdot x_1 + 3x_2\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Writing Systems
        // ================================================================
        {
            id: 'sec-systems',
            title: 'Writing Systems',
            content: `
<h2>Writing Systems</h2>

<p>Before we can solve a system, we must be fluent in the language of systems. This section covers two skills: reading a physical model as a first-order system, and converting a higher-order scalar ODE into one.</p>

<h3>The Standard Form: \\(\\mathbf{x}' = A\\mathbf{x}\\)</h3>

<p>A <em>first-order linear homogeneous system with constant coefficients</em> has the form</p>

\\[\\mathbf{x}' = A\\mathbf{x}, \\qquad \\mathbf{x}(t_0) = \\mathbf{x}_0\\]

<p>where \\(A\\) is an \\(n \\times n\\) constant matrix, \\(\\mathbf{x}(t) \\in \\mathbb{R}^n\\) is the unknown vector-valued function, and \\(\\mathbf{x}_0\\) is the initial condition. Written out in full for \\(n=2\\):</p>

\\[\\begin{pmatrix} x_1' \\\\ x_2' \\end{pmatrix} = \\begin{pmatrix} a_{11} & a_{12} \\\\ a_{21} & a_{22} \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix}.\\]

<div class="env-block example">
    <div class="env-title">Example: Radioactive Decay Chain</div>
    <div class="env-body">
        <p>Element A decays into B at rate \\(k_1\\); B decays into stable C at rate \\(k_2\\). Let \\(x_1 = \\text{amount of A}\\), \\(x_2 = \\text{amount of B}\\). Then:</p>
        \\[x_1' = -k_1 x_1, \\qquad x_2' = k_1 x_1 - k_2 x_2.\\]
        <p>In matrix form: \\(A = \\begin{pmatrix} -k_1 & 0 \\\\ k_1 & -k_2 \\end{pmatrix}\\). This is a <em>lower triangular</em> matrix, which we can solve by back-substitution even without eigenvalues.</p>
    </div>
</div>

<h3>Converting Higher-Order Equations to First-Order Systems</h3>

<p>The conversion trick: introduce new variables for successive derivatives. For the \\(n\\)-th order equation</p>

\\[y^{(n)} + a_{n-1}y^{(n-1)} + \\cdots + a_1 y' + a_0 y = 0,\\]

<p>let \\(x_1 = y,\\; x_2 = y',\\; x_3 = y'', \\ldots, x_n = y^{(n-1)}\\). Then:</p>

\\[x_1' = x_2, \\quad x_2' = x_3, \\quad \\ldots, \\quad x_{n-1}' = x_n, \\quad x_n' = -a_0 x_1 - a_1 x_2 - \\cdots - a_{n-1} x_n.\\]

<p>The matrix is the <em>companion matrix</em>:</p>

\\[A = \\begin{pmatrix} 0 & 1 & 0 & \\cdots & 0 \\\\ 0 & 0 & 1 & \\cdots & 0 \\\\ \\vdots & & & \\ddots & \\vdots \\\\ 0 & 0 & 0 & \\cdots & 1 \\\\ -a_0 & -a_1 & -a_2 & \\cdots & -a_{n-1} \\end{pmatrix}.\\]

<div class="env-block example">
    <div class="env-title">Example: Harmonic Oscillator</div>
    <div class="env-body">
        <p>The equation \\(y'' + 2y' + 5y = 0\\) (damped oscillator with \\(\\omega_0^2 = 5,\\, c = 2\\)) becomes:</p>
        \\[\\begin{pmatrix} x_1' \\\\ x_2' \\end{pmatrix} = \\begin{pmatrix} 0 & 1 \\\\ -5 & -2 \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix}.\\]
        <p>Here \\(x_1 = y\\) (position) and \\(x_2 = y'\\) (velocity). The trace is \\(-2 < 0\\) and determinant is \\(5 > 0\\), so both eigenvalues have negative real part: the origin is a stable spiral.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.1 (Superposition)</div>
    <div class="env-body">
        <p>If \\(\\mathbf{x}_1(t)\\) and \\(\\mathbf{x}_2(t)\\) are solutions of \\(\\mathbf{x}' = A\\mathbf{x}\\), then so is \\(c_1\\mathbf{x}_1(t) + c_2\\mathbf{x}_2(t)\\) for any constants \\(c_1, c_2\\). The general solution is:</p>
        \\[\\mathbf{x}(t) = c_1\\mathbf{x}_1(t) + c_2\\mathbf{x}_2(t) + \\cdots + c_n\\mathbf{x}_n(t)\\]
        <p>provided \\(\\mathbf{x}_1, \\ldots, \\mathbf{x}_n\\) are linearly independent (i.e., the <em>fundamental matrix</em> \\(\\Phi(t) = [\\mathbf{x}_1 \\mid \\cdots \\mid \\mathbf{x}_n]\\) has nonzero Wronskian).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-convert-to-system"></div>
`,
            visualizations: [
                {
                    id: 'viz-convert-to-system',
                    title: 'Second-Order ODE to 2D System',
                    description: 'Watch a scalar second-order oscillator equation convert into a 2D phase-plane system. Adjust damping \\u03b3 and frequency \\u03c9\u2080 to reshape the companion matrix and see the resulting phase portrait.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 620, height: 400, scale: 60 });
                        var gamma = 0.5, omega2 = 4.0;
                        var ic = { x: 1.5, y: 0.0 };
                        var time = 0;
                        var trail = [];

                        function getA() { return [[0, 1], [-omega2, -gamma]]; }

                        function rkStep(x, y, dt) {
                            var A = getA();
                            function f(x, y) { return A[0][0]*x + A[0][1]*y; }
                            function g(x, y) { return A[1][0]*x + A[1][1]*y; }
                            var k1x = f(x,y), k1y = g(x,y);
                            var k2x = f(x+dt/2*k1x, y+dt/2*k1y), k2y = g(x+dt/2*k1x, y+dt/2*k1y);
                            var k3x = f(x+dt/2*k2x, y+dt/2*k2y), k3y = g(x+dt/2*k2x, y+dt/2*k2y);
                            var k4x = f(x+dt*k3x, y+dt*k3y), k4y = g(x+dt*k3x, y+dt*k3y);
                            return [x+dt/6*(k1x+2*k2x+2*k3x+k4x), y+dt/6*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        VizEngine.createSlider(controls, '\u03b3 (damping)', 0, 3, gamma, 0.05, function(v) {
                            gamma = v; trail = []; time = 0; ic = { x: 1.5, y: 0.0 };
                        });
                        VizEngine.createSlider(controls, '\u03c9\u2080\u00b2', 0.5, 9, omega2, 0.5, function(v) {
                            omega2 = v; trail = []; time = 0; ic = { x: 1.5, y: 0.0 };
                        });

                        var dt = 0.02;
                        viz.animate(function(t) {
                            var A = getA();
                            var r = rkStep(ic.x, ic.y, dt);
                            ic.x = r[0]; ic.y = r[1]; time += dt;
                            trail.push([ic.x, ic.y]);
                            if (trail.length > 600) trail.shift();

                            viz.clear(); viz.drawGrid(); viz.drawAxes();

                            // Vector field
                            var step = 0.7;
                            for (var xi = -3.5; xi <= 3.5; xi += step) {
                                for (var yi = -3; yi <= 3; yi += step) {
                                    var dx = A[0][0]*xi + A[0][1]*yi;
                                    var dy = A[1][0]*xi + A[1][1]*yi;
                                    var len = Math.sqrt(dx*dx+dy*dy);
                                    if (len < 1e-6) continue;
                                    var sc = 0.22/(1+len*0.15);
                                    var alpha = Math.min(1, 0.2 + len*0.05);
                                    var ex = xi+dx*sc, ey = yi+dy*sc;
                                    viz.drawSegment(xi, yi, ex, ey, 'rgba(88,166,255,' + alpha + ')', 1);
                                }
                            }

                            // Trail
                            if (trail.length > 1) {
                                var ctx = viz.ctx;
                                ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                                ctx.beginPath();
                                trail.forEach(function(p, i) {
                                    var [sx, sy] = viz.toScreen(p[0], p[1]);
                                    i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                                });
                                ctx.stroke();
                            }

                            viz.drawPoint(ic.x, ic.y, viz.colors.yellow, null, 6);

                            // Equation label
                            var tr = A[0][0] + A[1][1];
                            var det = A[0][0]*A[1][1] - A[0][1]*A[1][0];
                            var disc = tr*tr - 4*det;
                            var typeStr = disc > 1e-6 ? (tr < 0 ? 'Stable node' : 'Unstable node') :
                                          (disc < -1e-6 ? (tr < 0 ? 'Stable spiral' : (Math.abs(tr) < 1e-6 ? 'Center' : 'Unstable spiral')) : 'Repeated eigenvalue');

                            viz.screenText('y\u2032\u2032 + ' + gamma.toFixed(2) + 'y\u2032 + ' + omega2.toFixed(1) + 'y = 0', viz.width/2, 18, viz.colors.white, 13);
                            viz.screenText('A = [[0, 1], [-' + omega2.toFixed(1) + ', -' + gamma.toFixed(2) + ']]', viz.width/2, 36, viz.colors.teal, 11);
                            viz.screenText(typeStr, viz.width/2, viz.height - 14, viz.colors.yellow, 12);
                            viz.screenText('y = x\u2081,  y\u2032 = x\u2082', 90, viz.height - 30, viz.colors.text, 11);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Convert \\(y\\'\\' - 5y\\' + 6y = 0\\) into a first-order system \\(\\mathbf{x}\\' = A\\mathbf{x}\\). Write down the companion matrix \\(A\\).',
                    hint: 'Set \\(x_1 = y,\\; x_2 = y\\'\\). What is \\(x_2\\'\\) in terms of \\(x_1, x_2\\)?',
                    solution: '\\(x_1\\' = x_2\\) and \\(x_2\\' = y\\'\\' = 5y\\' - 6y = -6x_1 + 5x_2\\). So \\(A = \\begin{pmatrix} 0 & 1 \\\\ -6 & 5 \\end{pmatrix}\\). Note: \\(\\det A = 6 > 0\\) and \\(\\text{tr}A = 5 > 0\\), so both eigenvalues have positive real part.'
                },
                {
                    question: 'The SIR epidemic model gives (linearized near disease-free equilibrium): \\(S\\' = -\\beta S,\\; I\\' = \\beta S - \\gamma I\\). Write the matrix \\(A\\) and describe its lower-triangular structure.',
                    hint: 'Read off the coefficient of each variable in each equation.',
                    solution: '\\(A = \\begin{pmatrix} -\\beta & 0 \\\\ \\beta & -\\gamma \\end{pmatrix}\\). This is lower triangular: the equation for \\(S\\) is decoupled (depends only on \\(S\\)), while \\(I\\) depends on \\(S\\). We can solve \\(S\\' = -\\beta S\\) first to get \\(S(t) = S_0 e^{-\\beta t}\\), then substitute into the \\(I\\) equation.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: The Eigenvalue Method
        // ================================================================
        {
            id: 'sec-eigenvalue-method',
            title: 'The Eigenvalue Method',
            content: `
<h2>The Eigenvalue Method</h2>

<div class="env-block intuition">
    <div class="env-title">The Key Analogy</div>
    <div class="env-body">
        <p>For the scalar ODE \\(y' = ay\\), the solution is \\(y = Ce^{at}\\). The number \\(a\\) controls the growth or decay. For the <em>vector</em> ODE \\(\\mathbf{x}' = A\\mathbf{x}\\), we seek special directions \\(\\mathbf{v}\\) in which the solution simply scales: \\(\\mathbf{x}(t) = e^{\\lambda t}\\mathbf{v}\\). These special directions are the <em>eigenvectors</em> of \\(A\\), and \\(\\lambda\\) is the corresponding eigenvalue.</p>
    </div>
</div>

<h3>Derivation</h3>

<p>Suppose \\(\\mathbf{x}(t) = e^{\\lambda t}\\mathbf{v}\\) is a solution (with \\(\\mathbf{v} \\neq \\mathbf{0}\\) a constant vector). Substituting:</p>

\\[\\lambda e^{\\lambda t}\\mathbf{v} = A\\, e^{\\lambda t}\\mathbf{v} \\implies A\\mathbf{v} = \\lambda\\mathbf{v}.\\]

<p>This is precisely the <em>eigenvalue equation</em>. A nonzero solution \\(\\mathbf{v}\\) exists if and only if \\(\\det(A - \\lambda I) = 0\\), which gives the <em>characteristic equation</em>.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Characteristic Equation)</div>
    <div class="env-body">
        <p>For a \\(2 \\times 2\\) matrix \\(A\\), the characteristic equation is</p>
        \\[\\lambda^2 - (\\text{tr}\\,A)\\lambda + (\\det A) = 0,\\]
        <p>where \\(\\text{tr}\\,A = a_{11} + a_{22}\\) and \\(\\det A = a_{11}a_{22} - a_{12}a_{21}\\).</p>
    </div>
</div>

<p>The roots of the characteristic equation are the eigenvalues \\(\\lambda_1, \\lambda_2\\). For each \\(\\lambda_k\\), we find a corresponding eigenvector \\(\\mathbf{v}_k\\) by solving \\((A - \\lambda_k I)\\mathbf{v}_k = \\mathbf{0}\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.2 (General Solution by Eigenvalue Method)</div>
    <div class="env-body">
        <p>Let \\(A\\) be a \\(2 \\times 2\\) matrix with two linearly independent eigenpairs \\((\\lambda_1, \\mathbf{v}_1)\\) and \\((\\lambda_2, \\mathbf{v}_2)\\). The general solution of \\(\\mathbf{x}' = A\\mathbf{x}\\) is</p>
        \\[\\mathbf{x}(t) = c_1 e^{\\lambda_1 t}\\mathbf{v}_1 + c_2 e^{\\lambda_2 t}\\mathbf{v}_2.\\]
        <p>The constants \\(c_1, c_2\\) are determined by the initial condition \\(\\mathbf{x}(0) = \\mathbf{x}_0\\).</p>
    </div>
</div>

<h3>Applying Initial Conditions</h3>

<p>At \\(t = 0\\):</p>

\\[\\mathbf{x}_0 = c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 = \\begin{pmatrix} | & | \\\\ \\mathbf{v}_1 & \\mathbf{v}_2 \\\\ | & | \\end{pmatrix} \\begin{pmatrix} c_1 \\\\ c_2 \\end{pmatrix}.\\]

<p>Since the eigenvectors are linearly independent, the matrix \\([\\mathbf{v}_1 \\mid \\mathbf{v}_2]\\) is invertible, so we can solve for \\(c_1, c_2\\) uniquely.</p>

<div class="env-block example">
    <div class="env-title">Example: A 2×2 System</div>
    <div class="env-body">
        <p>Solve \\(\\mathbf{x}' = \\begin{pmatrix} 1 & 1 \\\\ 4 & 1 \\end{pmatrix}\\mathbf{x}\\) with \\(\\mathbf{x}(0) = (1, 0)^T\\).</p>
        <p><strong>Step 1.</strong> Characteristic equation: \\(\\lambda^2 - 2\\lambda - 3 = 0 \\Rightarrow (\\lambda-3)(\\lambda+1) = 0\\). Eigenvalues: \\(\\lambda_1 = 3,\\; \\lambda_2 = -1\\).</p>
        <p><strong>Step 2.</strong> Eigenvectors: For \\(\\lambda_1 = 3\\): \\((A-3I)\\mathbf{v} = \\mathbf{0}\\) gives \\(\\mathbf{v}_1 = (1,2)^T\\). For \\(\\lambda_2 = -1\\): \\(\\mathbf{v}_2 = (1,-2)^T\\).</p>
        <p><strong>Step 3.</strong> General solution: \\(\\mathbf{x}(t) = c_1 e^{3t}\\begin{pmatrix}1\\\\2\\end{pmatrix} + c_2 e^{-t}\\begin{pmatrix}1\\\\-2\\end{pmatrix}\\).</p>
        <p><strong>Step 4.</strong> Initial condition: \\(c_1 + c_2 = 1,\\; 2c_1 - 2c_2 = 0 \\Rightarrow c_1 = c_2 = 1/2\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-eigenvalue-plane"></div>
`,
            visualizations: [
                {
                    id: 'viz-eigenvalue-plane',
                    title: 'Eigenvalues in the Complex Plane',
                    description: 'Shows eigenvalues of A (adjustable via sliders) in the complex plane. Color-coded regions indicate system type. The real parts determine stability; the imaginary parts determine oscillation.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 580, height: 400, scale: 60, originX: 290, originY: 200 });
                        var A = [[1, 1], [4, 1]];

                        function getEigenvalues(M) {
                            var tr = M[0][0]+M[1][1], det = M[0][0]*M[1][1]-M[0][1]*M[1][0];
                            var disc = tr*tr - 4*det;
                            if (disc >= 0) {
                                var s = Math.sqrt(disc);
                                return [{ re: (tr+s)/2, im: 0 }, { re: (tr-s)/2, im: 0 }];
                            } else {
                                var s = Math.sqrt(-disc);
                                return [{ re: tr/2, im: s/2 }, { re: tr/2, im: -s/2 }];
                            }
                        }

                        function draw() {
                            viz.clear();

                            // Shade half-planes
                            var ctx = viz.ctx;
                            // Left half (stable) - faint green
                            var [sx0] = viz.toScreen(0, 0);
                            ctx.fillStyle = '#3fb95015';
                            ctx.fillRect(0, 0, sx0, viz.height);
                            // Right half (unstable) - faint red
                            ctx.fillStyle = '#f8514915';
                            ctx.fillRect(sx0, 0, viz.width - sx0, viz.height);

                            viz.drawGrid(); viz.drawAxes();

                            // Imaginary axis label
                            viz.screenText('Re(\u03bb)', viz.width - 30, viz.originY - 14, viz.colors.axis, 11);
                            viz.screenText('Im(\u03bb)', viz.originX + 8, 14, viz.colors.axis, 11);
                            viz.screenText('STABLE', 60, 20, viz.colors.teal + 'aa', 11);
                            viz.screenText('UNSTABLE', viz.width - 60, 20, viz.colors.red + 'aa', 11);

                            var eigs = getEigenvalues(A);
                            eigs.forEach(function(e, i) {
                                var col = e.re < -1e-8 ? viz.colors.teal : (e.re > 1e-8 ? viz.colors.red : viz.colors.yellow);
                                viz.drawPoint(e.re, e.im, col, null, 9);
                                // Dashed lines to axes
                                viz.drawSegment(e.re, e.im, e.re, 0, col + '55', 1, true);
                                viz.drawSegment(e.re, e.im, 0, e.im, col + '55', 1, true);

                                var label = '\u03bb' + (i+1) + ' = ' + e.re.toFixed(2) + (Math.abs(e.im) > 1e-6 ? (e.im >= 0 ? ' + ' : ' - ') + Math.abs(e.im).toFixed(2) + 'i' : '');
                                viz.screenText(label, viz.toScreen(e.re, e.im)[0] + 12, viz.toScreen(e.re, e.im)[1] - 12, col, 11, 'left');
                            });

                            // System type label
                            var tr = A[0][0]+A[1][1], det = A[0][0]*A[1][1]-A[0][1]*A[1][0];
                            var disc = tr*tr-4*det;
                            var type = det < 0 ? 'Saddle point' :
                                       (disc > 1e-8 ? (tr < 0 ? 'Stable node' : tr > 0 ? 'Unstable node' : 'Boundary') :
                                       (disc < -1e-8 ? (Math.abs(tr) < 1e-8 ? 'Center' : tr < 0 ? 'Stable spiral' : 'Unstable spiral') : 'Degenerate node'));
                            viz.screenText('System type: ' + type, viz.width/2, viz.height - 16, viz.colors.white, 12);
                            viz.screenText('tr = ' + tr.toFixed(2) + ',  det = ' + det.toFixed(2) + ',  disc = ' + disc.toFixed(2), viz.width/2, viz.height - 4, viz.colors.text, 10);
                        }

                        [['a\u2081\u2081', -3, 3, A[0][0]], ['a\u2081\u2082', -3, 3, A[0][1]],
                         ['a\u2082\u2081', -3, 3, A[1][0]], ['a\u2082\u2082', -3, 3, A[1][1]]].forEach(function(s, i) {
                            VizEngine.createSlider(controls, s[0], s[1], s[2], s[3], 0.1, function(v) {
                                if (i===0) A[0][0]=v; else if (i===1) A[0][1]=v;
                                else if (i===2) A[1][0]=v; else A[1][1]=v;
                                draw();
                            });
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the eigenvalues of \\(A = \\begin{pmatrix} 3 & -2 \\\\ 1 & 0 \\end{pmatrix}\\) using the characteristic equation.',
                    hint: 'The characteristic equation for a 2\\(\\times\\)2 matrix is \\(\\lambda^2 - (\\text{tr}\\,A)\\lambda + \\det A = 0\\).',
                    solution: '\\(\\text{tr}\\,A = 3,\\; \\det A = 0 - (-2) = 2\\). Characteristic equation: \\(\\lambda^2 - 3\\lambda + 2 = 0 \\Rightarrow (\\lambda-1)(\\lambda-2)=0\\). Eigenvalues: \\(\\lambda_1 = 2,\\; \\lambda_2 = 1\\). Both positive \\(\\Rightarrow\\) unstable node.'
                },
                {
                    question: 'For \\(A = \\begin{pmatrix} -1 & 2 \\\\ -2 & -1 \\end{pmatrix}\\), compute the eigenvalues. What type of equilibrium is the origin?',
                    hint: 'Compute trace and determinant, then check the discriminant.',
                    solution: '\\(\\text{tr}\\,A = -2,\\; \\det A = 1+4 = 5\\). Characteristic equation: \\(\\lambda^2 + 2\\lambda + 5 = 0\\). Discriminant: \\(4 - 20 = -16 < 0\\). Eigenvalues: \\(\\lambda = -1 \\pm 2i\\). Real part \\(-1 < 0 \\Rightarrow\\) stable spiral (trajectories spiral inward).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Real Distinct Eigenvalues
        // ================================================================
        {
            id: 'sec-real-distinct',
            title: 'Real Distinct Eigenvalues',
            content: `
<h2>Real Distinct Eigenvalues</h2>

<p>The simplest case: \\(A\\) has two real eigenvalues \\(\\lambda_1 \\neq \\lambda_2\\) with eigenvectors \\(\\mathbf{v}_1, \\mathbf{v}_2\\). The general solution is</p>

\\[\\mathbf{x}(t) = c_1 e^{\\lambda_1 t}\\mathbf{v}_1 + c_2 e^{\\lambda_2 t}\\mathbf{v}_2.\\]

<p>The phase portrait depends on the signs of \\(\\lambda_1\\) and \\(\\lambda_2\\).</p>

<h3>Nodes</h3>

<p>When both eigenvalues have the same sign, the origin is a <em>node</em>.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Stable and Unstable Nodes)</div>
    <div class="env-body">
        <ul>
            <li><strong>Stable node:</strong> \\(\\lambda_1 < \\lambda_2 < 0\\). All trajectories approach the origin as \\(t \\to +\\infty\\). As \\(t \\to +\\infty\\), the \\(e^{\\lambda_1 t}\\) term decays faster (since \\(\\lambda_1\\) is more negative), so <em>almost all</em> trajectories become tangent to the \\(\\mathbf{v}_2\\)-direction (the slower eigendirection).</li>
            <li><strong>Unstable node:</strong> \\(0 < \\lambda_1 < \\lambda_2\\). All trajectories move away from the origin as \\(t \\to +\\infty\\). Now \\(e^{\\lambda_2 t}\\) grows faster, so trajectories become tangent to \\(\\mathbf{v}_2\\) as \\(t \\to +\\infty\\).</li>
        </ul>
    </div>
</div>

<h3>Saddle Points</h3>

<p>When \\(\\lambda_1 < 0 < \\lambda_2\\), the eigenvalues have opposite signs and the origin is a <em>saddle point</em>. Along \\(\\mathbf{v}_1\\), solutions decay to zero; along \\(\\mathbf{v}_2\\), they grow. Generic trajectories (not on either eigendirection) escape to infinity.</p>

<div class="env-block example">
    <div class="env-title">Example: Saddle</div>
    <div class="env-body">
        <p>Let \\(A = \\begin{pmatrix} 2 & 0 \\\\ 0 & -1 \\end{pmatrix}\\). Eigenvalues \\(\\lambda_1 = 2,\\; \\lambda_2 = -1\\). The \\(x_1\\)-axis is the unstable manifold; the \\(x_2\\)-axis is the stable manifold. The general solution is</p>
        \\[\\mathbf{x}(t) = c_1 e^{2t}\\begin{pmatrix}1\\\\0\\end{pmatrix} + c_2 e^{-t}\\begin{pmatrix}0\\\\1\\end{pmatrix}.\\]
        <p>Eliminating \\(t\\): \\(x_1 = c_1 e^{2t}\\), \\(x_2 = c_2 e^{-t}\\). So \\(x_2 = c_2/(c_1 x_1)^{1/2}\\) (for \\(c_1 \\neq 0\\)) — hyperbolic trajectories.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">The Slow-Fast Decomposition</div>
    <div class="env-body">
        <p>If \\(|\\lambda_1| \\ll |\\lambda_2|\\), the system has a "fast" direction (along \\(\\mathbf{v}_2\\)) that equilibrates quickly, and a "slow" direction (along \\(\\mathbf{v}_1\\)) on which dynamics persist. This slow-fast structure underlies many model reductions in physics and biology (quasi-steady-state approximations, center manifold reductions).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-real-node"></div>
`,
            visualizations: [
                {
                    id: 'viz-real-node',
                    title: 'Stable/Unstable Node and Saddle',
                    description: 'Interactive phase portrait showing all three real-eigenvalue cases. Drag the sliders to tune \\u03bb\u2081 and \\u03bb\u2082. Eigenvector directions are shown as dashed lines. Click \u201cDrop Trail\u201d to leave permanent trajectories.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 620, height: 420, scale: 55 });
                        var lam1 = -2, lam2 = -0.5;
                        // Use orthogonal eigenvectors for clarity; v1=(1,0.5), v2=(-0.5,1)
                        // We'll build A from eigendecomp: A = P * diag(lam1,lam2) * P^-1
                        // For simplicity, pick fixed eigenvectors
                        var v1 = [1, 1], v2 = [1, -1]; // normalized later
                        var trails = [];
                        var ic = { x: 1.5, y: 0.5 };

                        function buildA() {
                            // P = [v1 | v2], P^-1 = inv(P)
                            var a = v1[0], b = v2[0], c = v1[1], d = v2[1];
                            var det = a*d - b*c;
                            if (Math.abs(det) < 1e-10) det = 1e-10;
                            var Pinv = [[d/det, -b/det], [-c/det, a/det]];
                            // A = P * D * Pinv
                            // P * D = [[a*lam1, b*lam2],[c*lam1,d*lam2]]
                            var PD = [[a*lam1, b*lam2], [c*lam1, d*lam2]];
                            return [
                                [PD[0][0]*Pinv[0][0]+PD[0][1]*Pinv[1][0], PD[0][0]*Pinv[0][1]+PD[0][1]*Pinv[1][1]],
                                [PD[1][0]*Pinv[0][0]+PD[1][1]*Pinv[1][0], PD[1][0]*Pinv[0][1]+PD[1][1]*Pinv[1][1]]
                            ];
                        }

                        function rkStep(A, x, y, dt) {
                            function f(x,y){return A[0][0]*x+A[0][1]*y;}
                            function g(x,y){return A[1][0]*x+A[1][1]*y;}
                            var k1x=f(x,y),k1y=g(x,y);
                            var k2x=f(x+dt/2*k1x,y+dt/2*k1y),k2y=g(x+dt/2*k1x,y+dt/2*k1y);
                            var k3x=f(x+dt/2*k2x,y+dt/2*k2y),k3y=g(x+dt/2*k2x,y+dt/2*k2y);
                            var k4x=f(x+dt*k3x,y+dt*k3y),k4y=g(x+dt*k3x,y+dt*k3y);
                            return [x+dt/6*(k1x+2*k2x+2*k3x+k4x),y+dt/6*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        function computeTrail(A, x0, y0, fwd) {
                            var pts = [[x0,y0]], x=x0, y=y0, dt=fwd?0.025:-0.025;
                            for (var i=0;i<400;i++){
                                var r=rkStep(A,x,y,dt); x=r[0]; y=r[1];
                                if (!isFinite(x)||!isFinite(y)||Math.abs(x)>7||Math.abs(y)>7) break;
                                pts.push([x,y]);
                            }
                            return pts;
                        }

                        VizEngine.createSlider(controls, '\u03bb\u2081', -4, 4, lam1, 0.1, function(v) { lam1 = v; trails = []; });
                        VizEngine.createSlider(controls, '\u03bb\u2082', -4, 4, lam2, 0.1, function(v) { lam2 = v; trails = []; });
                        VizEngine.createButton(controls, 'Drop Trail', function() {
                            var A = buildA();
                            if (trails.length >= 8) trails.shift();
                            trails.push({ fwd: computeTrail(A, ic.x, ic.y, true), bwd: computeTrail(A, ic.x, ic.y, false) });
                        });
                        VizEngine.createButton(controls, 'Clear', function() { trails = []; });

                        var cols = [viz.colors.purple,viz.colors.green,viz.colors.yellow,viz.colors.red,
                                    viz.colors.pink,viz.colors.orange,viz.colors.teal,viz.colors.blue];

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            var A = buildA();

                            // Vector field
                            for (var xi=-3.5;xi<=3.5;xi+=0.75){
                                for(var yi=-3;yi<=3;yi+=0.75){
                                    var dx=A[0][0]*xi+A[0][1]*yi, dy=A[1][0]*xi+A[1][1]*yi;
                                    var len=Math.sqrt(dx*dx+dy*dy);
                                    if(len<1e-6) continue;
                                    var sc=0.28/(1+len*0.18);
                                    var alpha=Math.min(0.9,0.2+len*0.06);
                                    viz.drawSegment(xi,yi,xi+dx*sc,yi+dy*sc,'rgba(88,166,255,'+alpha+')',1);
                                }
                            }

                            // Eigenvector lines
                            viz.drawLine(0,0,v1[0],v1[1],viz.colors.teal+'99',1.5,true);
                            viz.drawLine(0,0,v2[0],v2[1],viz.colors.orange+'99',1.5,true);

                            // Permanent trails
                            trails.forEach(function(t,i){
                                var c=cols[i%cols.length];
                                function draw_trail(pts){
                                    if(pts.length<2) return;
                                    viz.ctx.strokeStyle=c; viz.ctx.lineWidth=1.8;
                                    viz.ctx.beginPath();
                                    pts.forEach(function(p,j){ var[sx,sy]=viz.toScreen(p[0],p[1]); j===0?viz.ctx.moveTo(sx,sy):viz.ctx.lineTo(sx,sy); });
                                    viz.ctx.stroke();
                                }
                                draw_trail(t.fwd); draw_trail(t.bwd);
                            });

                            // Active trail
                            var af=computeTrail(A,ic.x,ic.y,true), ab=computeTrail(A,ic.x,ic.y,false);
                            [af,ab].forEach(function(pts){
                                if(pts.length<2){ return; }
                                viz.ctx.strokeStyle=viz.colors.white; viz.ctx.lineWidth=2;
                                viz.ctx.beginPath();
                                pts.forEach(function(p,j){ var[sx,sy]=viz.toScreen(p[0],p[1]); j===0?viz.ctx.moveTo(sx,sy):viz.ctx.lineTo(sx,sy); });
                                viz.ctx.stroke();
                            });

                            viz.draggables=viz.draggables.filter(function(d){return d.id!=='ic';});
                            viz.addDraggable('ic',ic.x,ic.y,viz.colors.white,8,function(wx,wy){ic.x=wx;ic.y=wy;});
                            viz.drawDraggables();

                            var type = lam1<0&&lam2<0?'Stable Node': lam1>0&&lam2>0?'Unstable Node':'Saddle Point';
                            viz.screenText('\u03bb\u2081 = '+lam1.toFixed(2)+',  \u03bb\u2082 = '+lam2.toFixed(2)+'   \u2192  '+type,
                                           viz.width/2, viz.height-14, viz.colors.teal, 12);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Classify the equilibrium at the origin for \\(A = \\begin{pmatrix} -3 & 0 \\\\ 0 & -1 \\end{pmatrix}\\). Write the general solution and describe trajectories.',
                    hint: 'This is already diagonal. Read the eigenvalues directly.',
                    solution: 'Eigenvalues \\(\\lambda_1 = -3,\\; \\lambda_2 = -1\\). Both negative \\(\\Rightarrow\\) stable node. General solution: \\(\\mathbf{x}(t) = c_1 e^{-3t}(1,0)^T + c_2 e^{-t}(0,1)^T\\). As \\(t\\to\\infty\\), the \\(e^{-3t}\\) term dies faster, so trajectories become tangent to the \\(x_2\\)-axis (the slow eigendirection).'
                },
                {
                    question: 'For the saddle \\(A = \\begin{pmatrix} 1 & 0 \\\\ 0 & -2 \\end{pmatrix}\\), identify the stable and unstable manifolds. Which initial conditions lead to trajectories that approach the origin?',
                    hint: 'The stable manifold consists of points where the coefficient of the growing mode is zero.',
                    solution: 'Eigenvalues \\(\\lambda_1 = 1,\\; \\lambda_2 = -2\\). Eigenvectors: \\((1,0)^T\\) (unstable) and \\((0,1)^T\\) (stable). General solution: \\(\\mathbf{x}(t) = c_1 e^t(1,0)^T + c_2 e^{-2t}(0,1)^T\\). Trajectories approach the origin only if \\(c_1 = 0\\), i.e., only for initial conditions on the \\(x_2\\)-axis (the stable manifold \\(x_1 = 0\\)).'
                },
                {
                    question: 'Solve \\(\\mathbf{x}\\' = \\begin{pmatrix} 1 & 1 \\\\ 4 & 1 \\end{pmatrix}\\mathbf{x}\\) with \\(\\mathbf{x}(0) = (2,0)^T\\). (Eigenvalues are \\(\\pm 1\\cdot\\text{something}\\) — find them.)',
                    hint: 'Compute tr = 2, det = -3. Use the quadratic formula.',
                    solution: 'tr = 2, det = 1 - 4 = -3. Eigenvalues: \\(\\lambda = 1 \\pm 2 \\Rightarrow \\lambda_1 = 3,\\; \\lambda_2 = -1\\). Eigenvectors: \\(\\mathbf{v}_1 = (1,2)^T,\\; \\mathbf{v}_2 = (1,-2)^T\\). From ICs: \\(c_1 + c_2 = 2,\\; 2c_1 - 2c_2 = 0\\), so \\(c_1 = c_2 = 1\\). Solution: \\(\\mathbf{x}(t) = e^{3t}(1,2)^T + e^{-t}(1,-2)^T\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Complex Eigenvalues
        // ================================================================
        {
            id: 'sec-complex',
            title: 'Complex Eigenvalues',
            content: `
<h2>Complex Eigenvalues</h2>

<p>When the discriminant \\(\\text{tr}^2 - 4\\det < 0\\), the eigenvalues are complex conjugates:</p>

\\[\\lambda_{1,2} = \\alpha \\pm \\beta i, \\qquad \\alpha = \\frac{\\text{tr}\\,A}{2}, \\quad \\beta = \\frac{\\sqrt{4\\det A - \\text{tr}^2\\,A}}{2}.\\]

<p>The eigenvectors are also complex conjugates: \\(\\mathbf{v}, \\bar{\\mathbf{v}} \\in \\mathbb{C}^2\\). Rather than work with complex-valued solutions, we extract two real solutions via Euler's formula.</p>

<h3>Deriving Real Solutions</h3>

<p>Write \\(\\mathbf{v} = \\mathbf{a} + i\\mathbf{b}\\) (real and imaginary parts). The complex solution \\(e^{(\\alpha+i\\beta)t}(\\mathbf{a}+i\\mathbf{b})\\) expands as:</p>

\\[e^{\\alpha t}(\\cos\\beta t + i\\sin\\beta t)(\\mathbf{a}+i\\mathbf{b}).\\]

<p>Real and imaginary parts are each real solutions:</p>

\\[\\mathbf{x}_1(t) = e^{\\alpha t}(\\mathbf{a}\\cos\\beta t - \\mathbf{b}\\sin\\beta t), \\qquad \\mathbf{x}_2(t) = e^{\\alpha t}(\\mathbf{a}\\sin\\beta t + \\mathbf{b}\\cos\\beta t).\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 12.3 (Complex Eigenvalue Solutions)</div>
    <div class="env-body">
        <p>If \\(\\lambda = \\alpha + i\\beta\\) (\\(\\beta \\neq 0\\)) is an eigenvalue of \\(A\\) with eigenvector \\(\\mathbf{v} = \\mathbf{a} + i\\mathbf{b}\\), then the general solution of \\(\\mathbf{x}' = A\\mathbf{x}\\) is</p>
        \\[\\mathbf{x}(t) = e^{\\alpha t}\\bigl[c_1(\\mathbf{a}\\cos\\beta t - \\mathbf{b}\\sin\\beta t) + c_2(\\mathbf{a}\\sin\\beta t + \\mathbf{b}\\cos\\beta t)\\bigr].\\]
        <p>The behavior is:</p>
        <ul>
            <li>\\(\\alpha < 0\\): stable spiral (trajectories spiral inward to the origin).</li>
            <li>\\(\\alpha > 0\\): unstable spiral (trajectories spiral outward).</li>
            <li>\\(\\alpha = 0\\): center (closed elliptical orbits, no damping).</li>
        </ul>
    </div>
</div>

<h3>Example: Damped Oscillator</h3>

<div class="env-block example">
    <div class="env-title">Example: \\(y\\'\\'+ 2y\\' + 5y = 0\\)</div>
    <div class="env-body">
        <p>Matrix: \\(A = \\begin{pmatrix} 0 & 1 \\\\ -5 & -2 \\end{pmatrix}\\). Characteristic equation: \\(\\lambda^2 + 2\\lambda + 5 = 0\\), eigenvalues \\(\\lambda = -1 \\pm 2i\\).</p>
        <p>Eigenvector for \\(\\lambda = -1 + 2i\\): \\((A - \\lambda I)\\mathbf{v} = \\mathbf{0}\\) gives \\(\\mathbf{v} = \\begin{pmatrix}1\\\\ -1+2i\\end{pmatrix} = \\underbrace{\\begin{pmatrix}1\\\\-1\\end{pmatrix}}_{\\mathbf{a}} + i\\underbrace{\\begin{pmatrix}0\\\\2\\end{pmatrix}}_{\\mathbf{b}}\\).</p>
        <p>General solution:</p>
        \\[\\mathbf{x}(t) = e^{-t}\\left[c_1\\begin{pmatrix}\\cos 2t \\\\ -\\cos 2t - 2\\sin 2t\\end{pmatrix} + c_2\\begin{pmatrix}\\sin 2t \\\\ -\\sin 2t + 2\\cos 2t\\end{pmatrix}\\right].\\]
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-spiral"></div>
<div class="viz-placeholder" data-viz="viz-center"></div>
`,
            visualizations: [
                {
                    id: 'viz-spiral',
                    title: 'Stable and Unstable Spirals',
                    description: 'Animated spiral trajectories. Adjust \\u03b1 (real part) and \\u03b2 (imaginary part) of the eigenvalue. Negative \\u03b1 gives stable spiral; positive gives unstable. The spiral period is 2\\u03c0/\\u03b2.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 600, height: 400, scale: 55 });
                        var alpha = -0.5, beta = 2.0;
                        var trail = [];
                        var pos = { x: 2.0, y: 0.0 };

                        function buildA(al, be) {
                            // eigenvalues al +/- be*i, with standard form
                            // A = [[al, -be],[be, al]]
                            return [[al, -be], [be, al]];
                        }

                        function rkStep(x, y, dt) {
                            var A = buildA(alpha, beta);
                            function f(x,y){return A[0][0]*x+A[0][1]*y;}
                            function g(x,y){return A[1][0]*x+A[1][1]*y;}
                            var k1x=f(x,y),k1y=g(x,y);
                            var k2x=f(x+dt/2*k1x,y+dt/2*k1y),k2y=g(x+dt/2*k1x,y+dt/2*k1y);
                            var k3x=f(x+dt/2*k2x,y+dt/2*k2y),k3y=g(x+dt/2*k2x,y+dt/2*k2y);
                            var k4x=f(x+dt*k3x,y+dt*k3y),k4y=g(x+dt*k3x,y+dt*k3y);
                            return [x+dt/6*(k1x+2*k2x+2*k3x+k4x),y+dt/6*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        VizEngine.createSlider(controls, '\u03b1 (real part)', -2, 2, alpha, 0.05, function(v) {
                            alpha = v; trail = []; pos = { x: 2.0, y: 0.0 };
                        });
                        VizEngine.createSlider(controls, '\u03b2 (imaginary part)', 0.5, 4, beta, 0.1, function(v) {
                            beta = v; trail = []; pos = { x: 2.0, y: 0.0 };
                        });

                        viz.animate(function() {
                            var maxLen = Math.abs(alpha) < 0.01 ? 600 : 500;
                            var dt = 0.022;
                            var r = rkStep(pos.x, pos.y, dt);
                            pos.x = r[0]; pos.y = r[1];
                            trail.push([pos.x, pos.y]);
                            if (trail.length > maxLen) trail.shift();
                            if (Math.abs(pos.x) > 7 || Math.abs(pos.y) > 7) {
                                pos = { x: 2.0, y: 0.0 }; trail = [];
                            }

                            viz.clear(); viz.drawGrid(); viz.drawAxes();

                            if (trail.length > 1) {
                                var ctx = viz.ctx;
                                for (var i = 1; i < trail.length; i++) {
                                    var t = i / trail.length;
                                    var col = alpha < 0 ? 'rgba(63,185,160,' + (0.2 + 0.8*t) + ')' : 'rgba(248,81,73,' + (0.2+0.8*t) + ')';
                                    ctx.strokeStyle = col; ctx.lineWidth = 1.8;
                                    ctx.beginPath();
                                    var [sx1, sy1] = viz.toScreen(trail[i-1][0], trail[i-1][1]);
                                    var [sx2, sy2] = viz.toScreen(trail[i][0], trail[i][1]);
                                    ctx.moveTo(sx1, sy1); ctx.lineTo(sx2, sy2); ctx.stroke();
                                }
                            }

                            viz.drawPoint(pos.x, pos.y, viz.colors.yellow, null, 7);
                            viz.drawPoint(0, 0, alpha < -0.01 ? viz.colors.teal : alpha > 0.01 ? viz.colors.red : viz.colors.yellow, null, 6);

                            var type = alpha < -0.01 ? 'Stable Spiral' : alpha > 0.01 ? 'Unstable Spiral' : 'Center';
                            viz.screenText('\u03bb = ' + alpha.toFixed(2) + ' \u00b1 ' + beta.toFixed(2) + 'i   \u2192  ' + type,
                                           viz.width/2, viz.height - 18, alpha < 0 ? viz.colors.teal : alpha > 0 ? viz.colors.red : viz.colors.yellow, 12);
                            viz.screenText('Period = 2\u03c0/\u03b2 \u2248 ' + (2*Math.PI/beta).toFixed(2), viz.width/2, viz.height - 4, viz.colors.text, 10);
                        });
                        return viz;
                    }
                },
                {
                    id: 'viz-center',
                    title: 'Center: Pure Imaginary Eigenvalues',
                    description: 'When \\u03b1 = 0, trajectories are closed ellipses. Adjust the off-diagonal entries to reshape the ellipses. The period is 2\\u03c0/\\u03b2.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 580, height: 380, scale: 55 });
                        var beta = 2.0;
                        var ics = [[2,0],[1.5,0],[1,0],[0.5,0],[2.5,0]];
                        var trails = ics.map(function(p) { return [[p[0], p[1]]]; });
                        var tval = 0;

                        function rkStep(x, y, dt) {
                            // Pure center: A = [[0,-beta],[beta,0]]
                            function f(x,y){return -beta*y;}
                            function g(x,y){return beta*x;}
                            var k1x=f(x,y),k1y=g(x,y);
                            var k2x=f(x+dt/2*k1x,y+dt/2*k1y),k2y=g(x+dt/2*k1x,y+dt/2*k1y);
                            var k3x=f(x+dt/2*k2x,y+dt/2*k2y),k3y=g(x+dt/2*k2x,y+dt/2*k2y);
                            var k4x=f(x+dt*k3x,y+dt*k3y),k4y=g(x+dt*k3x,y+dt*k3y);
                            return [x+dt/6*(k1x+2*k2x+2*k3x+k4x),y+dt/6*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        VizEngine.createSlider(controls, '\u03b2 (frequency)', 0.5, 4, beta, 0.1, function(v) {
                            beta = v;
                            trails = ics.map(function(p) { return [[p[0], p[1]]]; });
                            tval = 0;
                        });

                        var dt = 0.02;
                        var colors = [viz.colors.blue, viz.colors.teal, viz.colors.green, viz.colors.yellow, viz.colors.orange];

                        viz.animate(function() {
                            tval += dt;
                            trails = trails.map(function(trail) {
                                var last = trail[trail.length-1];
                                var r = rkStep(last[0], last[1], dt);
                                trail.push(r);
                                if (trail.length > 500) trail.shift();
                                return trail;
                            });

                            viz.clear(); viz.drawGrid(); viz.drawAxes();

                            trails.forEach(function(trail, i) {
                                if (trail.length < 2) return;
                                var ctx = viz.ctx;
                                ctx.strokeStyle = colors[i % colors.length]; ctx.lineWidth = 2;
                                ctx.beginPath();
                                trail.forEach(function(p, j) {
                                    var [sx, sy] = viz.toScreen(p[0], p[1]);
                                    j === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                                });
                                ctx.stroke();
                                // Dot at current position
                                var last = trail[trail.length-1];
                                viz.drawPoint(last[0], last[1], colors[i%colors.length], null, 5);
                            });

                            viz.drawPoint(0, 0, viz.colors.white, null, 5);
                            viz.screenText('\u03bb = \u00b1' + beta.toFixed(2) + 'i  \u2192  Center (closed orbits)', viz.width/2, viz.height - 18, viz.colors.yellow, 12);
                            viz.screenText('Period T = 2\u03c0/\u03b2 \u2248 ' + (2*Math.PI/beta).toFixed(2), viz.width/2, viz.height - 4, viz.colors.text, 10);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the general (real) solution of \\(\\mathbf{x}\\' = \\begin{pmatrix} 0 & -3 \\\\ 3 & 0 \\end{pmatrix}\\mathbf{x}\\). What type of equilibrium is the origin?',
                    hint: 'This matrix has the form \\(\\begin{pmatrix}0 & -\\beta \\\\ \\beta & 0\\end{pmatrix}\\). The eigenvalues are \\(\\pm\\beta i\\).',
                    solution: 'Eigenvalues \\(\\lambda = \\pm 3i\\) (pure imaginary). Eigenvector for \\(3i\\): \\((A-3iI)\\mathbf{v}=0\\) gives \\(-3i v_1 - 3v_2 = 0\\), so \\(\\mathbf{v} = (1, -i)^T = (1,0)^T + i(0,-1)^T\\). General solution: \\(\\mathbf{x}(t) = c_1(\\cos 3t, -\\sin 3t)^T + c_2(\\sin 3t, \\cos 3t)^T\\). The origin is a center: closed elliptical orbits with period \\(2\\pi/3\\).'
                },
                {
                    question: 'The matrix \\(A = \\begin{pmatrix} -1 & -4 \\\\ 1 & -1 \\end{pmatrix}\\) has eigenvalues \\(-1 \\pm 2i\\). Describe the long-run behavior of all solutions.',
                    hint: 'The real part of the eigenvalue governs amplitude; the imaginary part governs oscillation frequency.',
                    solution: 'Since \\(\\alpha = -1 < 0\\), all solutions spiral into the origin as \\(t \\to +\\infty\\): the origin is a stable spiral. The oscillation frequency is \\(\\beta = 2\\) rad/unit time, giving period \\(\\pi\\). The amplitude decays like \\(e^{-t}\\), halving every \\(\\ln 2 \\approx 0.69\\) time units.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Repeated Eigenvalues
        // ================================================================
        {
            id: 'sec-repeated',
            title: 'Repeated Eigenvalues',
            content: `
<h2>Repeated Eigenvalues</h2>

<p>When the discriminant equals zero, \\(\\text{tr}^2 = 4\\det A\\), the characteristic equation has a <em>double root</em> \\(\\lambda_1 = \\lambda_2 = \\lambda = \\text{tr}\\,A / 2\\). There are two sub-cases.</p>

<h3>Case 1: Non-Deficient (Diagonalizable)</h3>

<p>If \\(A = \\lambda I\\) (a scalar multiple of the identity), then <em>every</em> nonzero vector is an eigenvector. We have two linearly independent eigenvectors and the general solution is</p>

\\[\\mathbf{x}(t) = e^{\\lambda t}(c_1\\mathbf{e}_1 + c_2\\mathbf{e}_2) = e^{\\lambda t}\\mathbf{c}.\\]

<p>Trajectories are straight rays from the origin (star node): all directions are eigendirections.</p>

<h3>Case 2: Deficient (Non-Diagonalizable)</h3>

<p>When \\(A \\neq \\lambda I\\) but \\(\\lambda\\) is a double eigenvalue, there is only <em>one</em> linearly independent eigenvector \\(\\mathbf{v}\\). We need a second solution. The trick: try \\(\\mathbf{x}_2(t) = e^{\\lambda t}(t\\mathbf{v} + \\mathbf{w})\\) where \\(\\mathbf{w}\\) is a <em>generalized eigenvector</em> satisfying:</p>

\\[(A - \\lambda I)\\mathbf{w} = \\mathbf{v}.\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 12.4 (Repeated Eigenvalue Solution)</div>
    <div class="env-body">
        <p>If \\(\\lambda\\) is a double eigenvalue of \\(A\\) with a single eigenvector \\(\\mathbf{v}\\), let \\(\\mathbf{w}\\) satisfy \\((A-\\lambda I)\\mathbf{w} = \\mathbf{v}\\). The general solution is</p>
        \\[\\mathbf{x}(t) = e^{\\lambda t}\\bigl[c_1\\mathbf{v} + c_2(t\\mathbf{v} + \\mathbf{w})\\bigr].\\]
        <p>The term \\(te^{\\lambda t}\\) is the hallmark of a deficient system. Such equilibria are called <em>improper (degenerate) nodes</em>.</p>
    </div>
</div>

<h3>Why Does \\((A-\\lambda I)\\mathbf{w} = \\mathbf{v}\\) Work?</h3>

<p>Differentiating \\(\\mathbf{x}_2 = e^{\\lambda t}(t\\mathbf{v} + \\mathbf{w})\\):</p>

\\[\\mathbf{x}_2' = \\lambda e^{\\lambda t}(t\\mathbf{v}+\\mathbf{w}) + e^{\\lambda t}\\mathbf{v}.\\]

<p>For \\(A\\mathbf{x}_2 = \\mathbf{x}_2'\\): \\(e^{\\lambda t}(tA\\mathbf{v} + A\\mathbf{w}) = e^{\\lambda t}(t\\lambda\\mathbf{v} + \\lambda\\mathbf{w} + \\mathbf{v})\\). Since \\(A\\mathbf{v} = \\lambda\\mathbf{v}\\), this reduces to \\(A\\mathbf{w} = \\lambda\\mathbf{w} + \\mathbf{v}\\), i.e., \\((A-\\lambda I)\\mathbf{w} = \\mathbf{v}\\). \\(\\checkmark\\)</p>

<div class="env-block example">
    <div class="env-title">Example</div>
    <div class="env-body">
        <p>Solve \\(\\mathbf{x}' = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}\\mathbf{x}\\).</p>
        <p>Characteristic equation: \\((\\lambda-2)^2 = 0\\), so \\(\\lambda = 2\\) (double). \\(A - 2I = \\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\). Eigenvector: \\(\\mathbf{v} = (1,0)^T\\).</p>
        <p>Generalized eigenvector: solve \\(\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\mathbf{w} = (1,0)^T\\). This gives \\(w_2 = 1\\), \\(w_1\\) free; take \\(\\mathbf{w} = (0,1)^T\\).</p>
        <p>General solution: \\(\\mathbf{x}(t) = e^{2t}\\left[c_1\\begin{pmatrix}1\\\\0\\end{pmatrix} + c_2\\left(t\\begin{pmatrix}1\\\\0\\end{pmatrix} + \\begin{pmatrix}0\\\\1\\end{pmatrix}\\right)\\right]\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-repeated-eigenvalue"></div>
`,
            visualizations: [
                {
                    id: 'viz-repeated-eigenvalue',
                    title: 'Repeated Eigenvalue: Deficient vs Star Node',
                    description: 'Toggle between the deficient case (single eigenvector, \\u201cimproper node\\u201d with the characteristic \\u201chook\\u201d shape) and the non-deficient case (scalar matrix, star node). Adjust \\u03bb to see stability.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 620, height: 420, scale: 55 });
                        var lam = -1.0;
                        var deficient = true;
                        var trails = [];
                        var ic = { x: 2, y: 0.5 };

                        function getA() {
                            if (deficient) return [[lam, 1], [0, lam]];
                            return [[lam, 0], [0, lam]]; // scalar = star node
                        }

                        function rkStep(A, x, y, dt) {
                            function f(x,y){return A[0][0]*x+A[0][1]*y;}
                            function g(x,y){return A[1][0]*x+A[1][1]*y;}
                            var k1x=f(x,y),k1y=g(x,y);
                            var k2x=f(x+dt/2*k1x,y+dt/2*k1y),k2y=g(x+dt/2*k1x,y+dt/2*k1y);
                            var k3x=f(x+dt/2*k2x,y+dt/2*k2y),k3y=g(x+dt/2*k2x,y+dt/2*k2y);
                            var k4x=f(x+dt*k3x,y+dt*k3y),k4y=g(x+dt*k3x,y+dt*k3y);
                            return [x+dt/6*(k1x+2*k2x+2*k3x+k4x),y+dt/6*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        function computeTrail(x0, y0, fwd) {
                            var A = getA();
                            var pts=[[x0,y0]],x=x0,y=y0,dt=fwd?0.03:-0.03;
                            for(var i=0;i<350;i++){
                                var r=rkStep(A,x,y,dt); x=r[0]; y=r[1];
                                if(!isFinite(x)||!isFinite(y)||Math.abs(x)>7||Math.abs(y)>7) break;
                                pts.push([x,y]);
                            }
                            return pts;
                        }

                        VizEngine.createSlider(controls, '\u03bb (eigenvalue)', -3, 3, lam, 0.1, function(v) {
                            lam = v; trails = [];
                        });

                        var modeBtn = VizEngine.createButton(controls, 'Mode: Deficient', function() {
                            deficient = !deficient;
                            modeBtn.textContent = 'Mode: ' + (deficient ? 'Deficient' : 'Star Node');
                            trails = [];
                        });
                        VizEngine.createButton(controls, 'Drop Trail', function() {
                            if (trails.length >= 8) trails.shift();
                            trails.push({ fwd: computeTrail(ic.x, ic.y, true), bwd: computeTrail(ic.x, ic.y, false) });
                        });
                        VizEngine.createButton(controls, 'Clear', function() { trails = []; });

                        var cols = [viz.colors.purple,viz.colors.teal,viz.colors.orange,viz.colors.green,
                                    viz.colors.red,viz.colors.pink,viz.colors.yellow,viz.colors.blue];

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            var A = getA();

                            // Vector field
                            for (var xi=-3.5;xi<=3.5;xi+=0.75){
                                for(var yi=-3;yi<=3;yi+=0.75){
                                    var dx=A[0][0]*xi+A[0][1]*yi, dy=A[1][0]*xi+A[1][1]*yi;
                                    var len=Math.sqrt(dx*dx+dy*dy);
                                    if(len<1e-6) continue;
                                    var sc=0.28/(1+len*0.18);
                                    var alpha=Math.min(0.9,0.2+len*0.06);
                                    viz.drawSegment(xi,yi,xi+dx*sc,yi+dy*sc,'rgba(88,166,255,'+alpha+')',1);
                                }
                            }

                            // Eigenvector line (deficient: only one direction)
                            if (deficient) {
                                viz.drawLine(0,0,1,0,viz.colors.orange+'99',1.5,true);
                                viz.screenText('Only one eigenvector: (1, 0)', viz.width/2, 22, viz.colors.orange, 11);
                            } else {
                                viz.screenText('Every direction is an eigenvector (star node)', viz.width/2, 22, viz.colors.yellow, 11);
                            }

                            trails.forEach(function(t,i){
                                var c=cols[i%cols.length];
                                [t.fwd,t.bwd].forEach(function(pts){
                                    if(pts.length<2) return;
                                    viz.ctx.strokeStyle=c; viz.ctx.lineWidth=1.8;
                                    viz.ctx.beginPath();
                                    pts.forEach(function(p,j){ var[sx,sy]=viz.toScreen(p[0],p[1]); j===0?viz.ctx.moveTo(sx,sy):viz.ctx.lineTo(sx,sy); });
                                    viz.ctx.stroke();
                                });
                            });

                            var af=computeTrail(ic.x,ic.y,true), ab=computeTrail(ic.x,ic.y,false);
                            [af,ab].forEach(function(pts){
                                if(pts.length<2) return;
                                viz.ctx.strokeStyle=viz.colors.white; viz.ctx.lineWidth=2;
                                viz.ctx.beginPath();
                                pts.forEach(function(p,j){ var[sx,sy]=viz.toScreen(p[0],p[1]); j===0?viz.ctx.moveTo(sx,sy):viz.ctx.lineTo(sx,sy); });
                                viz.ctx.stroke();
                            });

                            viz.draggables=viz.draggables.filter(function(d){return d.id!=='ic';});
                            viz.addDraggable('ic',ic.x,ic.y,viz.colors.white,8,function(wx,wy){ic.x=wx;ic.y=wy;});
                            viz.drawDraggables();

                            var stability = lam < 0 ? 'Stable' : lam > 0 ? 'Unstable' : 'Neutral';
                            var type = deficient ? 'Improper Node (' + stability + ')' : 'Star Node (' + stability + ')';
                            viz.screenText('\u03bb = '+lam.toFixed(2)+',  '+type, viz.width/2, viz.height-14, lam<0?viz.colors.teal:viz.colors.red, 12);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(\\mathbf{x}\\' = \\begin{pmatrix} 3 & 1 \\\\ 0 & 3 \\end{pmatrix}\\mathbf{x}\\) with \\(\\mathbf{x}(0) = (1, 2)^T\\).',
                    hint: 'The matrix is upper triangular with a repeated eigenvalue \\(\\lambda = 3\\). Find the eigenvector, then the generalized eigenvector.',
                    solution: 'Eigenvalue \\(\\lambda = 3\\) (double). \\(A - 3I = \\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\), eigenvector \\(\\mathbf{v} = (1,0)^T\\). Generalized eigenvector: \\((A-3I)\\mathbf{w} = (1,0)^T\\) gives \\(w_2 = 1\\), take \\(\\mathbf{w} = (0,1)^T\\). General solution: \\(\\mathbf{x}(t) = e^{3t}[c_1(1,0)^T + c_2(t(1,0)^T + (0,1)^T)]\\). At \\(t=0\\): \\(c_1 = 1,\\; c_2 = 2\\). Solution: \\(\\mathbf{x}(t) = e^{3t}(1+2t, 2)^T\\).'
                },
                {
                    question: 'Verify directly that \\(\\mathbf{x}_2(t) = e^{\\lambda t}(t\\mathbf{v} + \\mathbf{w})\\) satisfies \\(\\mathbf{x}\\' = A\\mathbf{x}\\) when \\(A\\mathbf{v} = \\lambda\\mathbf{v}\\) and \\((A-\\lambda I)\\mathbf{w} = \\mathbf{v}\\).',
                    hint: 'Differentiate \\(\\mathbf{x}_2\\) using the product rule, then compute \\(A\\mathbf{x}_2\\) and check they match.',
                    solution: '\\(\\mathbf{x}_2\\' = \\lambda e^{\\lambda t}(t\\mathbf{v}+\\mathbf{w}) + e^{\\lambda t}\\mathbf{v}\\). Also \\(A\\mathbf{x}_2 = e^{\\lambda t}(tA\\mathbf{v}+A\\mathbf{w}) = e^{\\lambda t}(t\\lambda\\mathbf{v} + \\lambda\\mathbf{w}+\\mathbf{v})\\) (using \\(A\\mathbf{v}=\\lambda\\mathbf{v}\\) and \\(A\\mathbf{w}=\\lambda\\mathbf{w}+\\mathbf{v}\\)). These match. \\(\\checkmark\\)'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Connections and Next Steps',
            content: `
<h2>Connections and Next Steps</h2>

<p>We have assembled the complete toolkit for \\(2 \\times 2\\) (and by extension \\(n \\times n\\)) linear systems. Before moving forward, it is worth stepping back to see the full picture.</p>

<h3>The Classification Diagram</h3>

<p>For \\(\\mathbf{x}' = A\\mathbf{x}\\) with \\(A\\) a \\(2 \\times 2\\) real matrix, the type of equilibrium at the origin is completely determined by \\(\\text{tr}\\,A\\) and \\(\\det A\\):</p>

<table style="width:100%;border-collapse:collapse;margin:1em 0;font-size:0.9em;">
<tr style="border-bottom:1px solid #30363d;color:#8b949e;">
    <th style="padding:8px;text-align:left;">Eigenvalue type</th>
    <th style="padding:8px;text-align:left;">Condition</th>
    <th style="padding:8px;text-align:left;">Equilibrium type</th>
    <th style="padding:8px;text-align:left;">Stability</th>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px 8px;">Real, same sign</td>
    <td style="padding:6px 8px;">\\(\\det A > 0,\\; \\text{disc} > 0\\)</td>
    <td style="padding:6px 8px;">Node</td>
    <td style="padding:6px 8px;">Stable if tr &lt; 0; unstable if tr &gt; 0</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px 8px;">Real, opposite signs</td>
    <td style="padding:6px 8px;">\\(\\det A < 0\\)</td>
    <td style="padding:6px 8px;">Saddle</td>
    <td style="padding:6px 8px;">Always unstable</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px 8px;">Complex (non-real)</td>
    <td style="padding:6px 8px;">\\(\\det A > 0,\\; \\text{disc} < 0,\\; \\text{tr} \\neq 0\\)</td>
    <td style="padding:6px 8px;">Spiral</td>
    <td style="padding:6px 8px;">Stable if tr &lt; 0; unstable if tr &gt; 0</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px 8px;">Pure imaginary</td>
    <td style="padding:6px 8px;">\\(\\det A > 0,\\; \\text{tr} = 0\\)</td>
    <td style="padding:6px 8px;">Center</td>
    <td style="padding:6px 8px;">Neutral (not asymptotically stable)</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px 8px;">Repeated (deficient)</td>
    <td style="padding:6px 8px;">\\(\\text{disc} = 0,\\; A \\neq \\lambda I\\)</td>
    <td style="padding:6px 8px;">Improper node</td>
    <td style="padding:6px 8px;">Stable if \\(\\lambda < 0\\); unstable if \\(\\lambda > 0\\)</td>
</tr>
<tr>
    <td style="padding:6px 8px;">Repeated (star)</td>
    <td style="padding:6px 8px;">\\(A = \\lambda I\\)</td>
    <td style="padding:6px 8px;">Star node</td>
    <td style="padding:6px 8px;">Stable if \\(\\lambda < 0\\); unstable if \\(\\lambda > 0\\)</td>
</tr>
</table>

<h3>Connecting to Scalar Higher-Order ODEs</h3>

<p>The companion matrix conversion (Section 2) shows that every linear \\(n\\)-th order scalar ODE is equivalent to a \\(2 \\times 2\\) (or \\(n \\times n\\)) system. The characteristic polynomial of the companion matrix is precisely the characteristic equation of the original scalar ODE. The eigenvalue method for systems <em>subsumes</em> the method of characteristic roots from Chapter 4.</p>

<div class="env-block remark">
    <div class="env-title">Trace-Determinant Plane</div>
    <div class="env-body">
        <p>The classification is elegantly visualized in the <em>trace-determinant plane</em>: a 2D parameter space with axes \\(p = \\text{tr}\\,A\\) and \\(q = \\det A\\). The parabola \\(p^2 = 4q\\) (\\(\\text{disc}=0\\)) separates nodes from spirals. The \\(q\\)-axis (\\(p = 0\\)) separates stability. This picture is the starting point for Chapter 13 (Phase Portraits and Classification).</p>
    </div>
</div>

<h3>What Comes Next</h3>

<ul>
    <li><strong>Chapter 13</strong> (Phase Portraits): A systematic geometric tour of all equilibrium types in the trace-determinant plane.</li>
    <li><strong>Chapter 14</strong> (Matrix Exponentials): The formula \\(\\mathbf{x}(t) = e^{At}\\mathbf{x}_0\\) unifies all cases, including repeated eigenvalues, through the Jordan normal form.</li>
    <li><strong>Chapter 15</strong> (Nonlinear Systems): Linearization — approximating a nonlinear system \\(\\mathbf{x}' = \\mathbf{f}(\\mathbf{x})\\) near an equilibrium by its Jacobian, then applying everything from this chapter.</li>
</ul>

<div class="viz-placeholder" data-viz="viz-trace-det-plane"></div>
`,
            visualizations: [
                {
                    id: 'viz-trace-det-plane',
                    title: 'Trace-Determinant Classification Plane',
                    description: 'The complete phase portrait classification in (tr, det) space. Click anywhere to place a matrix with those trace/det values and see the corresponding phase portrait thumbnail. The parabola p\u00b2 = 4q separates nodes from spirals.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 620, height: 440, scale: 55, originX: 310, originY: 220 });

                        var markedPoint = { tr: 1, det: 3 };

                        function draw() {
                            viz.clear(); viz.drawGrid(1); viz.drawAxes();

                            var ctx = viz.ctx;

                            // Shade regions
                            // Saddle: det < 0 (entire bottom)
                            var [, sy0] = viz.toScreen(0, 0);
                            ctx.fillStyle = '#f8514912';
                            ctx.fillRect(0, sy0, viz.width, viz.height - sy0);

                            // Stable region: tr < 0, det > 0 (above x-axis, left)
                            ctx.fillStyle = '#3fb95010';
                            ctx.fillRect(0, 0, viz.originX, sy0);

                            // Unstable region: tr > 0, det > 0
                            ctx.fillStyle = '#f8514910';
                            ctx.fillRect(viz.originX, 0, viz.width - viz.originX, sy0);

                            // Parabola p^2 = 4q
                            ctx.strokeStyle = viz.colors.yellow; ctx.lineWidth = 2;
                            ctx.beginPath();
                            var started = false;
                            for (var tr = -4; tr <= 4; tr += 0.02) {
                                var det = tr * tr / 4;
                                var [sx, sy] = viz.toScreen(tr, det);
                                if (!started) { ctx.moveTo(sx, sy); started = true; } else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke();

                            // Labels for regions
                            viz.screenText('SADDLE', viz.width/2, viz.height - 20, viz.colors.red, 12);
                            viz.screenText('Stable Node / Spiral', 60, 50, viz.colors.teal, 11);
                            viz.screenText('Unstable Node / Spiral', viz.width - 90, 50, viz.colors.orange, 11);
                            viz.screenText('Nodes (real \u03bb)', viz.width/2, 75, viz.colors.text, 10);
                            viz.screenText('Spirals (complex \u03bb)', viz.width/2, 95, viz.colors.text, 10);
                            viz.screenText('p\u00b2 = 4q', viz.toScreen(3.8, 3.6)[0]-20, viz.toScreen(3.8, 3.6)[1]-10, viz.colors.yellow, 11);

                            // Center line tr=0, det>0
                            var [sx0] = viz.toScreen(0, 0);
                            ctx.strokeStyle = viz.colors.purple + '88'; ctx.lineWidth = 1.5;
                            ctx.setLineDash([5, 4]);
                            ctx.beginPath(); ctx.moveTo(sx0, 0); ctx.lineTo(sx0, sy0); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('Centers', sx0 + 6, 110, viz.colors.purple, 10);

                            // Marked point
                            var tr = markedPoint.tr, det = markedPoint.det;
                            viz.drawPoint(tr, det, viz.colors.white, null, 8);

                            // Classify
                            var disc = tr*tr - 4*det;
                            var type, col;
                            if (det < 0) { type = 'Saddle'; col = viz.colors.red; }
                            else if (disc > 1e-6) { type = tr < 0 ? 'Stable Node' : 'Unstable Node'; col = tr < 0 ? viz.colors.teal : viz.colors.orange; }
                            else if (disc < -1e-6) { type = Math.abs(tr) < 1e-6 ? 'Center' : tr < 0 ? 'Stable Spiral' : 'Unstable Spiral'; col = tr < 0 ? viz.colors.teal : Math.abs(tr) < 1e-6 ? viz.colors.purple : viz.colors.orange; }
                            else { type = tr < 0 ? 'Stable Improper Node' : 'Unstable Improper Node'; col = tr < 0 ? viz.colors.teal : viz.colors.orange; }

                            viz.screenText('Selected: tr = ' + tr.toFixed(2) + ', det = ' + det.toFixed(2) + '  \u2192  ' + type,
                                           viz.width/2, viz.height - 6, col, 12);

                            viz.screenText('p = tr A', viz.width - 24, viz.originY - 14, viz.colors.axis, 11);
                            viz.screenText('q = det A', viz.originX + 8, 14, viz.colors.axis, 11);
                        }

                        // Click to place point
                        viz.canvas.addEventListener('click', function(e) {
                            var r = viz.canvas.getBoundingClientRect();
                            var cx = e.clientX - r.left, cy = e.clientY - r.top;
                            var [mx, my] = viz.toMath(cx, cy);
                            markedPoint.tr = mx; markedPoint.det = my;
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Without computing eigenvalues, classify the equilibrium of \\(A = \\begin{pmatrix} -2 & 3 \\\\ -3 & -2 \\end{pmatrix}\\) using only tr and det.',
                    hint: 'Compute \\(p = \\text{tr}\\,A\\) and \\(q = \\det A\\). Check the sign of \\(p^2 - 4q\\).',
                    solution: '\\(p = -4,\\; q = 4 + 9 = 13\\). Discriminant: \\(p^2 - 4q = 16 - 52 = -36 < 0\\). So eigenvalues are complex. Since \\(p < 0\\) (negative trace), real parts are negative \\(\\Rightarrow\\) stable spiral. No need to compute eigenvalues explicitly.'
                },
                {
                    question: 'A 2D system has tr \\(A = 0\\) and det \\(A = 9\\). What type of equilibrium is the origin? Write down a specific \\(A\\) realizing this and find its eigenvalues.',
                    hint: 'tr = 0 and det > 0 with disc < 0 gives what type?',
                    solution: 'Discriminant: \\(0 - 4(9) = -36 < 0\\), tr = 0 \\(\\Rightarrow\\) center. Example: \\(A = \\begin{pmatrix}0 & -3 \\\\ 3 & 0\\end{pmatrix}\\), eigenvalues \\(\\pm 3i\\). Trajectories are closed ellipses with period \\(2\\pi/3\\).'
                },
                {
                    question: 'In the trace-determinant plane, describe the curve that separates stable spirals from stable nodes. What happens exactly on this curve?',
                    hint: 'This is the boundary where the discriminant equals zero.',
                    solution: 'The curve \\(p^2 = 4q\\) (i.e., \\(\\text{tr}^2 = 4\\det A\\)) with \\(p < 0\\) separates stable spirals (disc < 0) from stable nodes (disc > 0). On this curve, \\(\\lambda\\) is a negative repeated eigenvalue. If the matrix is deficient, the equilibrium is a stable improper node (degenerate node); if \\(A = \\lambda I\\), it is a stable star node.'
                },
                {
                    question: 'A community ecology model has \\(x_1\\' = -0.1 x_1 - x_2\\) and \\(x_2\\' = x_1 - 0.1 x_2\\). Classify the equilibrium at the origin and describe the ecological interpretation.',
                    hint: 'Write the matrix, compute tr and det, classify.',
                    solution: '\\(A = \\begin{pmatrix}-0.1 & -1 \\\\ 1 & -0.1\\end{pmatrix}\\). tr \\(= -0.2\\), det \\(= 0.01 + 1 = 1.01\\). Discriminant: \\(0.04 - 4.04 < 0\\), tr \\(< 0 \\Rightarrow\\) stable spiral. Ecologically: the two populations oscillate (predator-prey cycle) while the oscillations damp out over time, converging to a stable coexistence equilibrium at the origin.'
                }
            ]
        }
    ]
});
