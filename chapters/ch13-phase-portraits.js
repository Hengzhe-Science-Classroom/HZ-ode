window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch13',
    number: 13,
    title: 'Phase Portraits & Classification',
    subtitle: 'The complete classification of 2D linear systems',
    sections: [

        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why Classify Linear Systems?</h2>

<div class="env-block intuition">
    <div class="env-title">A Tale of Two Pendulums</div>
    <div class="env-body">
        <p>Two pendulums: one perfectly frictionless, one lightly damped. The equations look almost identical. Yet the first swings forever, while the second spirals to rest. A single number — the trace of the coefficient matrix — makes the difference. This chapter is about reading qualitative behavior directly from the matrix, without solving anything.</p>
    </div>
</div>

<p>A <strong>2D linear autonomous system</strong> has the form</p>
\\[
\\frac{d\\mathbf{x}}{dt} = A\\mathbf{x}, \\qquad \\mathbf{x} = \\begin{pmatrix} x \\\\ y \\end{pmatrix},\\quad A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}.
\\]
<p>The solution starting from \\(\\mathbf{x}_0\\) traces a curve in the \\((x,y)\\)-plane called a <strong>trajectory</strong> or <strong>orbit</strong>. The picture of all trajectories is the <strong>phase portrait</strong>.</p>

<p>From Chapter 12 we know how to compute explicit solutions. But explicit formulas are local: they tell you where one trajectory goes. Phase portraits are global: they show the qualitative behavior of every trajectory at once. The key insight of this chapter is that this global picture depends only on two scalar invariants of \\(A\\):</p>

<div class="env-block definition">
    <div class="env-title">Definition (Trace and Determinant)</div>
    <div class="env-body">
        <p>For \\(A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}\\), define</p>
        \\[\\tau = \\operatorname{tr}(A) = a + d, \\qquad \\Delta = \\det(A) = ad - bc.\\]
        <p>The characteristic polynomial is \\(\\lambda^2 - \\tau\\lambda + \\Delta = 0\\), whose roots are the eigenvalues</p>
        \\[\\lambda = \\frac{\\tau \\pm \\sqrt{\\tau^2 - 4\\Delta}}{2}.\\]
    </div>
</div>

<p>The eigenvalues govern everything: their real parts control stability (do trajectories grow or decay?), and whether they are real or complex controls the shape (nodes vs. spirals).</p>

<h3>What a Phase Portrait Reveals</h3>

<p>A phase portrait encodes:</p>
<ul>
    <li><strong>Equilibria</strong>: points where \\(\\dot{\\mathbf{x}} = \\mathbf{0}\\) (for linear systems, only the origin when \\(\\Delta \\neq 0\\))</li>
    <li><strong>Stability</strong>: do nearby trajectories approach or flee the equilibrium?</li>
    <li><strong>Geometry</strong>: are trajectories straight lines, curves, or spirals?</li>
    <li><strong>Direction of time</strong>: arrows show which way the system evolves</li>
</ul>

<div class="env-block remark">
    <div class="env-title">Why Linear Systems First?</div>
    <div class="env-body">
        <p>Every smooth nonlinear system \\(\\dot{\\mathbf{x}} = \\mathbf{f}(\\mathbf{x})\\) looks like a linear system near each equilibrium (by linearization — Chapter 15). The complete catalog of linear phase portraits is therefore the key to understanding nonlinear dynamics. Mastering this chapter unlocks all of Part E.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-trace-det-diagram"></div>
`,
            visualizations: [
                {
                    id: 'viz-trace-det-diagram',
                    title: 'The Trace-Determinant Plane',
                    description: 'The master diagram: every 2D linear system lives at a point (tr A, det A). The regions encode the qualitative type. Click any region to see the corresponding phase portrait below.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 420, scale: 55, originX: 280, originY: 230 });
                        var canvas2 = document.createElement('canvas');
                        canvas2.style.cssText = 'display:block;margin:8px auto;border:1px solid #30363d;border-radius:6px;';
                        var W2 = 280, H2 = 220;
                        canvas2.width = W2; canvas2.height = H2;
                        body.appendChild(canvas2);
                        var ctx2 = canvas2.getContext('2d');

                        var selectedRegion = null;
                        var C = viz.colors;

                        function classifyPoint(tr, det) {
                            if (det < 0) return 'saddle';
                            if (det === 0) return 'degenerate';
                            var disc = tr * tr - 4 * det;
                            if (Math.abs(tr) < 0.02 && det > 0) return 'center';
                            if (disc > 0.01) return tr < 0 ? 'stable-node' : 'unstable-node';
                            if (disc < -0.01) return tr < 0 ? 'stable-spiral' : 'unstable-spiral';
                            return tr < 0 ? 'stable-star' : 'unstable-star';
                        }

                        var regionColors = {
                            'saddle':          '#f8514922',
                            'stable-node':     '#58a6ff22',
                            'unstable-node':   '#f0883e22',
                            'stable-spiral':   '#58a6ff44',
                            'unstable-spiral': '#f0883e44',
                            'center':          '#3fb9a044',
                            'degenerate':      '#bc8cff22',
                            'stable-star':     '#58a6ff33',
                            'unstable-star':   '#f0883e33'
                        };
                        var regionNames = {
                            'saddle':          'Saddle Point',
                            'stable-node':     'Stable Node',
                            'unstable-node':   'Unstable Node',
                            'stable-spiral':   'Stable Spiral',
                            'unstable-spiral': 'Unstable Spiral',
                            'center':          'Center',
                            'degenerate':      'Degenerate',
                            'stable-star':     'Stable Star/Node',
                            'unstable-star':   'Unstable Star/Node'
                        };

                        function drawDiagram() {
                            viz.clear();
                            var ctx = viz.ctx;
                            // Fill regions pixel by pixel (efficient: sample on a grid)
                            var step = 4;
                            for (var px = 0; px < viz.width; px += step) {
                                for (var py = 0; py < viz.height; py += step) {
                                    var [tr, det] = viz.toMath(px, py);
                                    var reg = classifyPoint(tr, det);
                                    ctx.fillStyle = regionColors[reg] || '#ffffff11';
                                    ctx.fillRect(px, py, step, step);
                                }
                            }
                            // Parabola boundary: det = tr²/4
                            ctx.strokeStyle = C.purple; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            var first = true;
                            for (var tr2 = -3.5; tr2 <= 3.5; tr2 += 0.05) {
                                var det2 = tr2 * tr2 / 4;
                                var [sx, sy] = viz.toScreen(tr2, det2);
                                if (sy < 0 || sy > viz.height) { first = true; continue; }
                                if (first) { ctx.moveTo(sx, sy); first = false; } else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke(); ctx.setLineDash([]);
                            // Axes
                            viz.drawAxes();
                            // Axis labels
                            viz.screenText('tr(A)', viz.width - 30, viz.originY - 14, C.text, 12);
                            viz.screenText('det(A)', viz.originX + 10, 14, C.text, 12);
                            // Region labels
                            viz.drawText('Saddle', 0, -1.2, C.red, 12);
                            viz.drawText('Stable Node', -2, 2.2, C.blue, 11);
                            viz.drawText('Unstable Node', 2, 2.2, C.orange, 11);
                            viz.drawText('Stable Spiral', -1.5, 1.2, C.blue, 10);
                            viz.drawText('Unstable Spiral', 1.6, 1.2, C.orange, 10);
                            viz.drawText('Center', 0, 0.5, C.teal, 11);
                            // Parabola label
                            viz.drawText('\u0394 = \u03C4\u00B2/4', 2.5, 1.7, C.purple, 10);
                            // Highlight selected
                            if (selectedRegion) {
                                var [stx, sty] = viz.toScreen(selectedRegion.tr, selectedRegion.det);
                                ctx.fillStyle = '#ffffff';
                                ctx.beginPath(); ctx.arc(stx, sty, 6, 0, Math.PI * 2); ctx.fill();
                                viz.screenText(regionNames[selectedRegion.type] || '', viz.width / 2, viz.height - 16, C.white, 12);
                            } else {
                                viz.screenText('Click to select a point', viz.width / 2, viz.height - 16, C.text, 11);
                            }
                        }

                        function drawMiniPortrait(tr, det) {
                            ctx2.fillStyle = '#0c0c20';
                            ctx2.fillRect(0, 0, W2, H2);
                            var cx = W2 / 2, cy = H2 / 2;
                            // grid
                            ctx2.strokeStyle = '#1a1a40'; ctx2.lineWidth = 0.5;
                            for (var gx = 0; gx < W2; gx += 28) { ctx2.beginPath(); ctx2.moveTo(gx, 0); ctx2.lineTo(gx, H2); ctx2.stroke(); }
                            for (var gy = 0; gy < H2; gy += 28) { ctx2.beginPath(); ctx2.moveTo(0, gy); ctx2.lineTo(W2, gy); ctx2.stroke(); }
                            ctx2.strokeStyle = '#4a4a7a'; ctx2.lineWidth = 1;
                            ctx2.beginPath(); ctx2.moveTo(0, cy); ctx2.lineTo(W2, cy); ctx2.stroke();
                            ctx2.beginPath(); ctx2.moveTo(cx, 0); ctx2.lineTo(cx, H2); ctx2.stroke();

                            // Draw ~16 trajectories via RK4
                            var sc = 22;
                            // A from tr and det: use companion form A = [[0,1],[-det,tr]] — eigenvalues match
                            // Better: use a = tr/2 + eps, d = tr/2 - eps, b = det related parametrically
                            // For display: use diagonal-like form if real eigenvalues, rotation if complex
                            var disc = tr * tr - 4 * det;
                            var A;
                            if (det < -0.01) {
                                // Saddle: real eigenvalues of opposite sign
                                var s = Math.sqrt(-det); A = [[tr / 2, s + tr / 2], [s - tr / 2, tr / 2]];
                                // simpler: use diagonal [[lam1,0],[0,lam2]]
                                var lam1 = (tr + Math.sqrt(disc)) / 2, lam2 = (tr - Math.sqrt(disc)) / 2;
                                A = [[lam1, 0], [0, lam2]];
                            } else if (Math.abs(tr) < 0.05 && det > 0.01) {
                                // Center: pure imaginary eigenvalues
                                var om = Math.sqrt(det);
                                A = [[0, -om], [om, 0]];
                            } else if (disc < -0.01) {
                                // Spiral: complex eigenvalues
                                var alpha = tr / 2, beta = Math.sqrt(Math.abs(disc)) / 2;
                                A = [[alpha, -beta], [beta, alpha]];
                            } else {
                                // Real eigenvalues
                                var lam1r = (tr + Math.sqrt(Math.max(0, disc))) / 2;
                                var lam2r = (tr - Math.sqrt(Math.max(0, disc))) / 2;
                                if (Math.abs(lam1r - lam2r) < 0.05) {
                                    A = [[lam1r, 1], [0, lam2r]];
                                } else {
                                    A = [[lam1r, 0], [0, lam2r]];
                                }
                            }

                            function rk4Step(x, y, dt) {
                                var k1x = A[0][0] * x + A[0][1] * y, k1y = A[1][0] * x + A[1][1] * y;
                                var k2x = A[0][0] * (x + dt / 2 * k1x) + A[0][1] * (y + dt / 2 * k1y);
                                var k2y = A[1][0] * (x + dt / 2 * k1x) + A[1][1] * (y + dt / 2 * k1y);
                                var k3x = A[0][0] * (x + dt / 2 * k2x) + A[0][1] * (y + dt / 2 * k2y);
                                var k3y = A[1][0] * (x + dt / 2 * k2x) + A[1][1] * (y + dt / 2 * k2y);
                                var k4x = A[0][0] * (x + dt * k3x) + A[0][1] * (y + dt * k3y);
                                var k4y = A[1][0] * (x + dt * k3x) + A[1][1] * (y + dt * k3y);
                                return [x + dt / 6 * (k1x + 2 * k2x + 2 * k3x + k4x),
                                        y + dt / 6 * (k1y + 2 * k2y + 2 * k3y + k4y)];
                            }

                            var ics = [];
                            var r0 = 2.5;
                            for (var k = 0; k < 12; k++) {
                                var ang = k * Math.PI * 2 / 12;
                                ics.push([r0 * Math.cos(ang), r0 * Math.sin(ang)]);
                            }

                            var type = classifyPoint(tr, det);
                            var paletteFwd = ['#58a6ff', '#3fb9a0', '#f0883e', '#bc8cff', '#f85149', '#d29922'];

                            ics.forEach(function(ic, ki) {
                                var col = paletteFwd[ki % paletteFwd.length];
                                ctx2.strokeStyle = col; ctx2.lineWidth = 1.2;
                                ctx2.beginPath();
                                var x = ic[0], y = ic[1];
                                var dt = 0.04;
                                var maxSteps = 200;
                                var toScreen = function(wx, wy) { return [cx + wx * sc, cy - wy * sc]; };
                                var [sx0, sy0] = toScreen(x, y);
                                ctx2.moveTo(sx0, sy0);
                                for (var step = 0; step < maxSteps; step++) {
                                    var [nx, ny] = rk4Step(x, y, dt);
                                    if (!isFinite(nx) || !isFinite(ny)) break;
                                    if (Math.sqrt(nx * nx + ny * ny) > 8) break;
                                    var [sx, sy] = toScreen(nx, ny);
                                    ctx2.lineTo(sx, sy);
                                    x = nx; y = ny;
                                }
                                ctx2.stroke();
                                // Arrow near start
                                var [ax, ay] = rk4Step(ic[0], ic[1], dt * 3);
                                var [sax, say] = toScreen(ax, ay);
                                var [sex, sey] = toScreen(ic[0], ic[1]);
                                var dx = sax - sex, dy = say - sey, len = Math.sqrt(dx * dx + dy * dy);
                                if (len > 2) {
                                    var ang2 = Math.atan2(dy, dx);
                                    ctx2.fillStyle = col;
                                    ctx2.beginPath();
                                    ctx2.moveTo(sax, say);
                                    ctx2.lineTo(sax - 8 * Math.cos(ang2 - Math.PI / 6), say - 8 * Math.sin(ang2 - Math.PI / 6));
                                    ctx2.lineTo(sax - 8 * Math.cos(ang2 + Math.PI / 6), say - 8 * Math.sin(ang2 + Math.PI / 6));
                                    ctx2.closePath(); ctx2.fill();
                                }
                            });

                            // Equilibrium dot
                            ctx2.fillStyle = '#ffffff';
                            ctx2.beginPath(); ctx2.arc(cx, cy, 4, 0, Math.PI * 2); ctx2.fill();

                            // Label
                            ctx2.fillStyle = '#c9d1d9'; ctx2.font = '11px -apple-system,sans-serif';
                            ctx2.textAlign = 'center'; ctx2.textBaseline = 'top';
                            var label = regionNames[type] || type;
                            ctx2.fillText(label + '  (\u03C4=' + tr.toFixed(2) + ', \u0394=' + det.toFixed(2) + ')', W2 / 2, 6);
                        }

                        viz.canvas.addEventListener('click', function(e) {
                            var r = viz.canvas.getBoundingClientRect();
                            var mx = e.clientX - r.left, my = e.clientY - r.top;
                            var [tr, det] = viz.toMath(mx, my);
                            var type = classifyPoint(tr, det);
                            selectedRegion = { tr: tr, det: det, type: type };
                            drawDiagram();
                            drawMiniPortrait(tr, det);
                        });

                        drawDiagram();
                        drawMiniPortrait(0.3, 0.8);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}\\), compute \\(\\tau\\) and \\(\\Delta\\). What type of equilibrium does the origin have?',
                    hint: 'Compute trace and determinant, then use the discriminant \\(\\tau^2 - 4\\Delta\\).',
                    solution: '\\(\\tau = 5\\), \\(\\Delta = 6\\). Discriminant \\(= 25 - 24 = 1 > 0\\). Both eigenvalues are real and positive (\\(\\lambda = 2, 3\\)). The origin is an <strong>unstable node</strong>.'
                },
                {
                    question: 'A system has \\(\\tau = 0\\) and \\(\\Delta = 4\\). What type of equilibrium is the origin? What are the eigenvalues?',
                    hint: 'Plug into the characteristic formula. What happens when the real part is zero?',
                    solution: 'Eigenvalues: \\(\\lambda = \\pm 2i\\) (purely imaginary). The origin is a <strong>center</strong>: trajectories are closed ellipses, neither attracting nor repelling.'
                },
                {
                    question: 'Explain why the straight line \\(\\Delta = \\tau^2/4\\) is a boundary in the trace-determinant plane. What changes as you cross it?',
                    hint: 'Look at the discriminant of the characteristic polynomial.',
                    solution: 'On \\(\\Delta = \\tau^2/4\\), the discriminant \\(\\tau^2 - 4\\Delta = 0\\), so there is a repeated eigenvalue. Above this curve, eigenvalues are complex (spirals/center); below, they are real (nodes). Crossing it, the phase portrait switches between spiral and nodal behavior.'
                }
            ]
        },

        // ================================================================
        // SECTION 2: The Trace-Determinant Plane
        // ================================================================
        {
            id: 'sec-trace-det',
            title: 'The Trace-Determinant Plane',
            content: `
<h2>The Trace-Determinant Plane</h2>

<div class="env-block intuition">
    <div class="env-title">One Picture, Every System</div>
    <div class="env-body">
        <p>Two numbers — \\(\\tau = \\operatorname{tr}(A)\\) and \\(\\Delta = \\det(A)\\) — locate every \\(2 \\times 2\\) linear system as a point in the \\((\\tau, \\Delta)\\)-plane. The plane is divided into regions, each corresponding to a distinct qualitative behavior. This is the <em>complete classification</em> of 2D linear systems.</p>
    </div>
</div>

<h3>The Classification Theorem</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 13.1 (Classification of 2D Linear Systems)</div>
    <div class="env-body">
        <p>Let \\(\\tau = \\operatorname{tr}(A)\\) and \\(\\Delta = \\det(A)\\). The nature of the equilibrium at the origin is determined as follows:</p>
        <table style="width:100%;border-collapse:collapse;font-size:0.9em;">
            <thead>
                <tr style="border-bottom:1px solid #30363d;">
                    <th style="padding:4px 8px;text-align:left;">Region</th>
                    <th style="padding:4px 8px;text-align:left;">Eigenvalues</th>
                    <th style="padding:4px 8px;text-align:left;">Type</th>
                    <th style="padding:4px 8px;text-align:left;">Stability</th>
                </tr>
            </thead>
            <tbody>
                <tr><td style="padding:4px 8px;">\\(\\Delta < 0\\)</td><td>Real, opposite signs</td><td>Saddle</td><td>Unstable</td></tr>
                <tr><td style="padding:4px 8px;">\\(\\Delta > 0, \\tau^2 > 4\\Delta, \\tau < 0\\)</td><td>Real, both negative</td><td>Stable Node</td><td>Asympt. stable</td></tr>
                <tr><td style="padding:4px 8px;">\\(\\Delta > 0, \\tau^2 > 4\\Delta, \\tau > 0\\)</td><td>Real, both positive</td><td>Unstable Node</td><td>Unstable</td></tr>
                <tr><td style="padding:4px 8px;">\\(\\Delta > 0, \\tau^2 < 4\\Delta, \\tau < 0\\)</td><td>Complex, Re &lt; 0</td><td>Stable Spiral</td><td>Asympt. stable</td></tr>
                <tr><td style="padding:4px 8px;">\\(\\Delta > 0, \\tau^2 < 4\\Delta, \\tau > 0\\)</td><td>Complex, Re &gt; 0</td><td>Unstable Spiral</td><td>Unstable</td></tr>
                <tr><td style="padding:4px 8px;">\\(\\Delta > 0, \\tau = 0\\)</td><td>Purely imaginary</td><td>Center</td><td>Neutrally stable</td></tr>
                <tr><td style="padding:4px 8px;">\\(\\Delta = 0\\)</td><td>At least one zero</td><td>Degenerate</td><td>Non-isolated equil.</td></tr>
                <tr><td style="padding:4px 8px;">\\(\\tau^2 = 4\\Delta > 0\\)</td><td>Repeated real</td><td>Star/Degenerate Node</td><td>Sign of \\(\\tau\\)</td></tr>
            </tbody>
        </table>
    </div>
</div>

<h3>The Parabola Boundary</h3>

<p>The parabola \\(\\Delta = \\tau^2/4\\) (equivalently, \\(\\tau^2 - 4\\Delta = 0\\)) is the boundary between real and complex eigenvalues. On this curve, the eigenvalue is repeated: \\(\\lambda = \\tau/2\\).</p>

<p>Above the parabola (\\(\\tau^2 < 4\\Delta\\)): complex eigenvalues, spirals or centers.</p>
<p>Below the parabola (\\(\\tau^2 > 4\\Delta\\)): distinct real eigenvalues, nodes or saddles.</p>

<h3>Stability Criterion</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 13.2 (Stability from Trace and Determinant)</div>
    <div class="env-body">
        <p>The origin is <strong>asymptotically stable</strong> (all trajectories converge to it) if and only if</p>
        \\[\\tau < 0 \\quad \\text{and} \\quad \\Delta > 0.\\]
        <p>This is equivalent to both eigenvalues having negative real parts.</p>
        <p>The origin is <strong>unstable</strong> if \\(\\tau > 0\\) or \\(\\Delta < 0\\). It is <strong>neutrally stable</strong> (but not asymptotically) only at centers (\\(\\tau = 0, \\Delta > 0\\)).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Reading a System from the Plane</div>
    <div class="env-body">
        <p>Consider the damped harmonic oscillator written as a system:</p>
        \\[\\ddot{x} + b\\dot{x} + kx = 0 \\implies A = \\begin{pmatrix} 0 & 1 \\\\ -k & -b \\end{pmatrix}.\\]
        <p>Here \\(\\tau = -b\\) and \\(\\Delta = k\\). For \\(b > 0\\) (damping) and \\(k > 0\\) (restoring force), we have \\(\\tau < 0\\) and \\(\\Delta > 0\\): asymptotically stable. If \\(b^2 < 4k\\) (underdamping), we are above the parabola: a stable spiral. If \\(b^2 > 4k\\) (overdamping): a stable node.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-interactive-2x2"></div>
`,
            visualizations: [
                {
                    id: 'viz-interactive-2x2',
                    title: 'Interactive 2x2 Matrix Explorer',
                    description: 'Drag the four sliders to change the entries of A. The phase portrait updates in real time, and eigenvalues are displayed. Watch the point move on the trace-det plane.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 380, scale: 48, originX: 280, originY: 190 });
                        var aVal = -1, bVal = -1, cVal = 2, dVal = -1;

                        VizEngine.createSlider(controls, 'a', -3, 3, aVal, 0.1, function(v) { aVal = v; draw(); });
                        VizEngine.createSlider(controls, 'b', -3, 3, bVal, 0.1, function(v) { bVal = v; draw(); });
                        VizEngine.createSlider(controls, 'c', -3, 3, cVal, 0.1, function(v) { cVal = v; draw(); });
                        VizEngine.createSlider(controls, 'd', -3, 3, dVal, 0.1, function(v) { dVal = v; draw(); });

                        function rk4(x, y, dt, A) {
                            var f = function(u, v) { return [A[0][0]*u+A[0][1]*v, A[1][0]*u+A[1][1]*v]; };
                            var [k1x,k1y]=f(x,y);
                            var [k2x,k2y]=f(x+dt/2*k1x,y+dt/2*k1y);
                            var [k3x,k3y]=f(x+dt/2*k2x,y+dt/2*k2y);
                            var [k4x,k4y]=f(x+dt*k3x,y+dt*k3y);
                            return [x+dt/6*(k1x+2*k2x+2*k3x+k4x), y+dt/6*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var A = [[aVal, bVal], [cVal, dVal]];
                            var tr = aVal + dVal, det = aVal * dVal - bVal * cVal;
                            var disc = tr * tr - 4 * det;
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple,
                                          viz.colors.green, viz.colors.yellow, viz.colors.pink, viz.colors.red,
                                          '#88ccff', '#ffaa44', '#66ffcc', '#ff66aa'];
                            var ics = [];
                            var r0 = 3;
                            for (var k = 0; k < 12; k++) {
                                ics.push([r0 * Math.cos(k * Math.PI * 2 / 12), r0 * Math.sin(k * Math.PI * 2 / 12)]);
                            }
                            ics.forEach(function(ic, ki) {
                                var col = colors[ki % colors.length];
                                viz.ctx.strokeStyle = col; viz.ctx.lineWidth = 1.2;
                                viz.ctx.beginPath();
                                var x = ic[0], y = ic[1];
                                var [sx0, sy0] = viz.toScreen(x, y);
                                viz.ctx.moveTo(sx0, sy0);
                                var dt = 0.04, maxSteps = 300;
                                for (var s = 0; s < maxSteps; s++) {
                                    var [nx, ny] = rk4(x, y, dt, A);
                                    if (!isFinite(nx) || !isFinite(ny) || Math.sqrt(nx*nx+ny*ny) > 7) break;
                                    var [sx, sy] = viz.toScreen(nx, ny);
                                    viz.ctx.lineTo(sx, sy);
                                    x = nx; y = ny;
                                }
                                viz.ctx.stroke();
                                // arrowhead
                                var [ax, ay] = rk4(ic[0], ic[1], dt * 4, A);
                                var [sax, say] = viz.toScreen(ax, ay);
                                var [sex, sey] = viz.toScreen(ic[0], ic[1]);
                                var ddx = sax-sex, ddy = say-sey, len = Math.sqrt(ddx*ddx+ddy*ddy);
                                if (len > 3) {
                                    var ang = Math.atan2(ddy, ddx);
                                    viz.ctx.fillStyle = col; viz.ctx.beginPath();
                                    viz.ctx.moveTo(sax, say);
                                    viz.ctx.lineTo(sax-10*Math.cos(ang-Math.PI/6), say-10*Math.sin(ang-Math.PI/6));
                                    viz.ctx.lineTo(sax-10*Math.cos(ang+Math.PI/6), say-10*Math.sin(ang+Math.PI/6));
                                    viz.ctx.closePath(); viz.ctx.fill();
                                }
                            });
                            // Eigenvectors if real
                            if (disc >= 0 && Math.abs(det) > 0.05) {
                                var lam1 = (tr + Math.sqrt(disc)) / 2, lam2 = (tr - Math.sqrt(disc)) / 2;
                                [[lam1, viz.colors.yellow], [lam2, viz.colors.pink]].forEach(function(pair) {
                                    var ev = VizEngine.eigenvector2(A, pair[0]);
                                    viz.drawVector(0, 0, ev[0] * 2.5, ev[1] * 2.5, pair[1], null, 2);
                                    viz.drawVector(0, 0, -ev[0] * 2.5, -ev[1] * 2.5, pair[1], null, 2);
                                });
                            }
                            // Equilibrium
                            viz.drawPoint(0, 0, '#ffffff', null, 5);
                            // Info panel
                            var ctx = viz.ctx;
                            ctx.fillStyle = '#0c0c2099';
                            ctx.fillRect(6, 6, 210, 80);
                            ctx.fillStyle = viz.colors.white; ctx.font = '12px monospace';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('A = [' + aVal.toFixed(1) + ', ' + bVal.toFixed(1) + ']', 14, 12);
                            ctx.fillText('    [' + cVal.toFixed(1) + ', ' + dVal.toFixed(1) + ']', 14, 28);
                            ctx.fillText('\u03C4 = ' + tr.toFixed(2) + '  \u0394 = ' + det.toFixed(2), 14, 46);
                            if (disc < 0) {
                                var alpha = tr / 2, beta = Math.sqrt(-disc) / 2;
                                ctx.fillText('\u03BB = ' + alpha.toFixed(2) + ' \u00B1 ' + beta.toFixed(2) + 'i', 14, 62);
                            } else {
                                var l1 = (tr + Math.sqrt(disc)) / 2, l2 = (tr - Math.sqrt(disc)) / 2;
                                ctx.fillText('\u03BB\u2081=' + l1.toFixed(2) + '  \u03BB\u2082=' + l2.toFixed(2), 14, 62);
                            }
                            // Type label
                            var type = '';
                            if (det < 0) type = 'Saddle';
                            else if (Math.abs(tr) < 0.05 && det > 0) type = 'Center';
                            else if (disc < 0) type = (tr < 0 ? 'Stable' : 'Unstable') + ' Spiral';
                            else if (Math.abs(disc) < 0.01) type = (tr < 0 ? 'Stable' : 'Unstable') + ' Star/Node';
                            else type = (tr < 0 ? 'Stable' : 'Unstable') + ' Node';
                            ctx.fillStyle = det > 0 && tr < 0 ? viz.colors.blue : (det < 0 ? viz.colors.red : viz.colors.orange);
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.fillText(type, 14, 78);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A spring-mass-damper system gives \\(A = \\begin{pmatrix} 0 & 1 \\\\ -5 & -2 \\end{pmatrix}\\). Identify \\(\\tau\\), \\(\\Delta\\), and classify the equilibrium.',
                    hint: 'Compute trace and determinant. Then check whether \\(\\tau^2\\) is greater or less than \\(4\\Delta\\).',
                    solution: '\\(\\tau = -2\\), \\(\\Delta = 5\\). Discriminant \\(= 4 - 20 = -16 < 0\\). Since \\(\\tau < 0\\) and \\(\\Delta > 0\\): <strong>stable spiral</strong>. Eigenvalues are \\(-1 \\pm 2i\\).'
                },
                {
                    question: 'What is the minimum value of \\(\\Delta\\) such that the system with \\(\\tau = -3\\) is a stable node (not a spiral)?',
                    hint: 'For a stable node you need \\(\\tau^2 \\geq 4\\Delta\\) and \\(\\tau < 0\\).',
                    solution: 'For a node, \\(\\Delta \\leq \\tau^2/4 = 9/4 = 2.25\\). For stability, \\(\\Delta > 0\\). So any \\(0 < \\Delta \\leq 9/4\\) gives a stable node. The boundary is \\(\\Delta = 9/4\\) (repeated eigenvalue \\(\\lambda = -3/2\\)).'
                },
                {
                    question: 'Show that if \\(\\det(A) \\neq 0\\) and both eigenvalues are real and equal to \\(\\lambda\\), then \\(\\tau = 2\\lambda\\) and \\(\\Delta = \\lambda^2\\). Verify these satisfy \\(\\Delta = \\tau^2/4\\).',
                    hint: 'Use Vieta\'s formulas: sum of eigenvalues is \\(\\tau\\), product is \\(\\Delta\\).',
                    solution: 'By Vieta\'s: \\(\\tau = \\lambda_1 + \\lambda_2 = 2\\lambda\\) and \\(\\Delta = \\lambda_1 \\lambda_2 = \\lambda^2\\). Then \\(\\tau^2/4 = 4\\lambda^2/4 = \\lambda^2 = \\Delta\\). \\(\\checkmark\\)'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Stable & Unstable Nodes
        // ================================================================
        {
            id: 'sec-stable-node',
            title: 'Stable & Unstable Nodes',
            content: `
<h2>Stable and Unstable Nodes</h2>

<div class="env-block intuition">
    <div class="env-title">Draining into a Sink</div>
    <div class="env-body">
        <p>A stable node is like water swirling into a drain, but without any rotation: trajectories curve in and arrive tangent to a single line (the slower eigenvector). The system has two negative eigenvalues, one "slower" and one "faster".</p>
    </div>
</div>

<h3>Geometry of Nodes</h3>

<p>When \\(\\Delta > 0\\) and \\(\\tau^2 > 4\\Delta\\), the eigenvalues \\(\\lambda_1 \\neq \\lambda_2\\) are both real. Without loss of generality, \\(|\\lambda_1| < |\\lambda_2|\\) (\\(\\lambda_1\\) is the <strong>slow</strong> eigenvalue).</p>

<p>The general solution is</p>
\\[
\\mathbf{x}(t) = c_1 e^{\\lambda_1 t} \\mathbf{v}_1 + c_2 e^{\\lambda_2 t} \\mathbf{v}_2,
\\]
<p>where \\(\\mathbf{v}_1, \\mathbf{v}_2\\) are the corresponding eigenvectors.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 13.3 (Tangency at a Node)</div>
    <div class="env-body">
        <p>Assume \\(|\\lambda_1| < |\\lambda_2|\\) and both have the same sign. As \\(t \\to +\\infty\\) (stable node) or \\(t \\to -\\infty\\) (unstable node), every trajectory except those on the \\(\\mathbf{v}_2\\)-eigenline approaches the origin tangent to \\(\\mathbf{v}_1\\) (the slow eigenvector). The \\(\\mathbf{v}_2\\)-eigenline itself is a straight-line trajectory.</p>
    </div>
</div>

<p>Intuitively: as \\(t \\to +\\infty\\), the \\(e^{\\lambda_2 t}\\) term decays much faster than \\(e^{\\lambda_1 t}\\), so \\(\\mathbf{x}(t) \\approx c_1 e^{\\lambda_1 t} \\mathbf{v}_1\\), which is tangent to \\(\\mathbf{v}_1\\).</p>

<h3>Stable vs. Unstable</h3>

<p><strong>Stable node</strong> (\\(\\lambda_1 < \\lambda_2 < 0\\), equivalently \\(\\tau < 0, \\Delta > 0, \\tau^2 > 4\\Delta\\)): All trajectories converge to the origin. The equilibrium is asymptotically stable.</p>

<p><strong>Unstable node</strong> (\\(0 < \\lambda_1 < \\lambda_2\\), equivalently \\(\\tau > 0, \\Delta > 0, \\tau^2 > 4\\Delta\\)): All trajectories (except the origin) diverge. The equilibrium is unstable.</p>

<div class="env-block example">
    <div class="env-title">Example: Stable Node</div>
    <div class="env-body">
        <p>\\(A = \\begin{pmatrix} -3 & 1 \\\\ 0 & -1 \\end{pmatrix}\\). Eigenvalues: \\(\\lambda_1 = -1, \\lambda_2 = -3\\). Both negative, so a stable node. The slow eigenvector (for \\(\\lambda_1 = -1\\)) is \\(\\mathbf{v}_1 = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}\\). All trajectories arrive tangent to this direction.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-stable-node"></div>
`,
            visualizations: [
                {
                    id: 'viz-stable-node',
                    title: 'Node Phase Portrait (Draggable)',
                    description: 'A stable node. Drag the initial condition dot and watch the trajectory converge along the slow eigendirection. Toggle to unstable node.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 400, scale: 50, originX: 280, originY: 200 });
                        var stable = true;

                        VizEngine.createButton(controls, 'Toggle Stable/Unstable', function() {
                            stable = !stable;
                            draw();
                        });

                        var ic = { x: 3, y: 1 };
                        viz.addDraggable('ic', ic.x, ic.y, viz.colors.yellow, 9, function(wx, wy) {
                            ic.x = wx; ic.y = wy; draw();
                        });

                        function getA() {
                            return stable ? [[-3, 1], [0, -1]] : [[3, -1], [0, 1]];
                        }

                        function rk4(x, y, dt, A) {
                            var f = function(u, v) { return [A[0][0]*u+A[0][1]*v, A[1][0]*u+A[1][1]*v]; };
                            var [k1x,k1y]=f(x,y), [k2x,k2y]=f(x+dt/2*k1x,y+dt/2*k1y);
                            var [k3x,k3y]=f(x+dt/2*k2x,y+dt/2*k2y), [k4x,k4y]=f(x+dt*k3x,y+dt*k3y);
                            return [x+dt/6*(k1x+2*k2x+2*k3x+k4x), y+dt/6*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        function drawTraj(A, x0, y0, col, lw, steps, dt) {
                            viz.ctx.strokeStyle = col; viz.ctx.lineWidth = lw || 1;
                            viz.ctx.beginPath();
                            var x = x0, y = y0;
                            var [sx, sy] = viz.toScreen(x, y);
                            viz.ctx.moveTo(sx, sy);
                            for (var s = 0; s < steps; s++) {
                                var [nx, ny] = rk4(x, y, dt, A);
                                if (!isFinite(nx) || !isFinite(ny) || Math.sqrt(nx*nx+ny*ny) > 8) break;
                                [sx, sy] = viz.toScreen(nx, ny);
                                viz.ctx.lineTo(sx, sy);
                                x = nx; y = ny;
                            }
                            viz.ctx.stroke();
                        }

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            var A = getA();
                            var tr = A[0][0]+A[1][1], det = A[0][0]*A[1][1]-A[0][1]*A[1][0];
                            var disc = tr*tr-4*det;
                            var lam1 = (tr+Math.sqrt(disc))/2, lam2 = (tr-Math.sqrt(disc))/2;
                            var ev1 = VizEngine.eigenvector2(A, lam1);
                            var ev2 = VizEngine.eigenvector2(A, lam2);
                            // Background trajectories
                            var r0 = 3;
                            for (var k = 0; k < 12; k++) {
                                var ang = k * Math.PI * 2 / 12;
                                drawTraj(A, r0*Math.cos(ang), r0*Math.sin(ang), viz.colors.teal+'66', 1, 400, stable ? 0.04 : -0.04);
                            }
                            // Eigenvector lines
                            viz.drawVector(0, 0, ev1[0]*3.5, ev1[1]*3.5, viz.colors.yellow, null, 2);
                            viz.drawVector(0, 0, -ev1[0]*3.5, -ev1[1]*3.5, viz.colors.yellow, null, 2);
                            viz.drawVector(0, 0, ev2[0]*3.5, ev2[1]*3.5, viz.colors.orange, null, 2);
                            viz.drawVector(0, 0, -ev2[0]*3.5, -ev2[1]*3.5, viz.colors.orange, null, 2);
                            // Selected trajectory
                            drawTraj(A, ic.x, ic.y, viz.colors.white, 2.5, 500, stable ? 0.04 : -0.04);
                            // Equilibrium and draggable
                            viz.drawPoint(0, 0, '#ffffff', null, 5);
                            viz.draggables[0].x = ic.x; viz.draggables[0].y = ic.y;
                            viz.drawDraggables();
                            // Labels
                            var ctx = viz.ctx;
                            ctx.fillStyle = '#0c0c2099'; ctx.fillRect(6, 6, 200, 60);
                            ctx.fillStyle = viz.colors.white; ctx.font = '12px monospace';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('\u03BB\u2081=' + lam1.toFixed(2) + ' (slow)', 12, 12);
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.fillText('\u03BB\u2082=' + lam2.toFixed(2) + ' (fast)', 12, 28);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillStyle = stable ? viz.colors.blue : viz.colors.red;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.fillText(stable ? 'Stable Node' : 'Unstable Node', 12, 46);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the stable node \\(A = \\begin{pmatrix} -4 & 0 \\\\ 0 & -1 \\end{pmatrix}\\), identify the slow and fast eigendirections. Which axis do all non-eigenline trajectories approach the origin tangent to?',
                    hint: 'The slow eigenvalue is the one closer to zero. The slow eigenvector is tangent at the origin.',
                    solution: 'Eigenvalues: \\(\\lambda_1 = -1\\) (slow) along \\(x=0\\) (the \\(y\\)-axis), and \\(\\lambda_2 = -4\\) (fast) along \\(y=0\\) (the \\(x\\)-axis). All trajectories (except those on the \\(x\\)-axis) arrive tangent to the \\(y\\)-axis, since the \\(x\\)-component decays as \\(e^{-4t}\\) much faster than the \\(y\\)-component \\(e^{-t}\\).'
                },
                {
                    question: 'Explain why a stable node and unstable node have identical phase portrait topology, just with time reversed. What does time-reversal do to \\(\\tau\\) and \\(\\Delta\\)?',
                    hint: 'Replacing \\(t \\to -t\\) replaces \\(A \\to -A\\). What happens to \\(\\tau\\) and \\(\\Delta\\)?',
                    solution: 'Reversing time sends \\(A \\to -A\\), so \\(\\tau \\to -\\tau\\) and \\(\\Delta \\to \\Delta\\) (determinant is unaffected by sign flip). A stable node (\\(\\tau < 0, \\Delta > 0\\)) becomes an unstable node (\\(\\tau > 0, \\Delta > 0\\)). The trajectories are the same curves, just traversed in opposite directions.'
                },
                {
                    question: 'A system has a stable node with eigenvalues \\(\\lambda_1 = -1\\) and \\(\\lambda_2 = -5\\). Estimate how many times faster the fast component decays compared to the slow component by time \\(t = 1\\).',
                    hint: 'Compare \\(e^{-t}\\) vs \\(e^{-5t}\\) at \\(t = 1\\).',
                    solution: 'At \\(t=1\\): slow component has magnitude proportional to \\(e^{-1} \\approx 0.368\\), fast component \\(e^{-5} \\approx 0.0067\\). Ratio: \\(e^{-1}/e^{-5} = e^4 \\approx 54.6\\). The fast component is about 55 times smaller after one time unit.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Saddle Points
        // ================================================================
        {
            id: 'sec-saddle',
            title: 'Saddle Points',
            content: `
<h2>Saddle Points</h2>

<div class="env-block intuition">
    <div class="env-title">A Mountain Pass</div>
    <div class="env-body">
        <p>A saddle point is like the pass between two mountains. Along one direction (downhill), trajectories converge to the pass. Along the perpendicular (uphill), they flee. Almost every trajectory ends up going away — even those that start close to the saddle will eventually be repelled unless they begin exactly on the stable manifold.</p>
    </div>
</div>

<h3>Conditions for a Saddle</h3>

<p>A saddle occurs when \\(\\Delta < 0\\): the determinant is negative. This forces the eigenvalues \\(\\lambda_1 > 0 > \\lambda_2\\) to have opposite signs. The origin is an unstable equilibrium.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Stable and Unstable Manifolds)</div>
    <div class="env-body">
        <p>At a saddle point:</p>
        <ul>
            <li>The <strong>stable manifold</strong> \\(W^s\\) is the set of initial conditions that converge to the origin as \\(t \\to +\\infty\\). For a linear saddle, \\(W^s\\) is the eigenvector line of \\(\\lambda_2 < 0\\).</li>
            <li>The <strong>unstable manifold</strong> \\(W^u\\) is the set of initial conditions that converge to the origin as \\(t \\to -\\infty\\). For a linear saddle, \\(W^u\\) is the eigenvector line of \\(\\lambda_1 > 0\\).</li>
        </ul>
    </div>
</div>

<p>The stable and unstable manifolds are straight lines (eigenlines). Every other trajectory approaches one manifold as \\(t \\to -\\infty\\) and the other as \\(t \\to +\\infty\\).</p>

<h3>Characteristic Hyperbolic Shape</h3>

<p>For the simplest case \\(A = \\begin{pmatrix} \\lambda_1 & 0 \\\\ 0 & \\lambda_2 \\end{pmatrix}\\) with \\(\\lambda_1 > 0 > \\lambda_2\\), the solution is</p>
\\[x(t) = x_0 e^{\\lambda_1 t}, \\quad y(t) = y_0 e^{\\lambda_2 t}.\\]
<p>Eliminating \\(t\\): \\(xy = x_0 y_0 e^{(\\lambda_1+\\lambda_2)t}\\) — in the special case \\(\\lambda_1 = -\\lambda_2 = \\lambda\\), this gives \\(xy = x_0 y_0 = \\text{const}\\): the famous rectangular hyperbolas.</p>

<div class="env-block remark">
    <div class="env-title">Saddle Points are Always Unstable</div>
    <div class="env-body">
        <p>A saddle point cannot be stable: the stable manifold \\(W^s\\) is a single line through the origin, a set of measure zero. Any perturbation off \\(W^s\\) leads to divergence. In applications, saddle points often appear as energy barriers (transition states in chemistry, decision thresholds in psychology).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-saddle"></div>
`,
            visualizations: [
                {
                    id: 'viz-saddle',
                    title: 'Saddle Point: Stable & Unstable Manifolds',
                    description: 'A saddle phase portrait with the stable manifold (blue) and unstable manifold (red) highlighted. Drag the initial condition to see how trajectories escape, except on the stable manifold.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 400, scale: 50, originX: 280, originY: 200 });
                        var lam1 = 1.5, lam2 = -1;
                        VizEngine.createSlider(controls, '\u03BB\u2081 (>0)', 0.3, 3, lam1, 0.1, function(v) { lam1 = v; draw(); });
                        VizEngine.createSlider(controls, '\u03BB\u2082 (<0)', -3, -0.3, lam2, 0.1, function(v) { lam2 = v; draw(); });

                        var ic = { x: 0.5, y: 2 };
                        viz.addDraggable('ic', ic.x, ic.y, viz.colors.yellow, 9, function(wx, wy) {
                            ic.x = wx; ic.y = wy; draw();
                        });

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            var A = [[lam1, 0], [0, lam2]];
                            function rk4(x, y, dt) {
                                var f=function(u,v){return[A[0][0]*u+A[0][1]*v,A[1][0]*u+A[1][1]*v];};
                                var [k1x,k1y]=f(x,y),[k2x,k2y]=f(x+dt/2*k1x,y+dt/2*k1y);
                                var [k3x,k3y]=f(x+dt/2*k2x,y+dt/2*k2y),[k4x,k4y]=f(x+dt*k3x,y+dt*k3y);
                                return [x+dt/6*(k1x+2*k2x+2*k3x+k4x),y+dt/6*(k1y+2*k2y+2*k3y+k4y)];
                            }
                            function drawTraj(x0,y0,col,lw,dt,steps) {
                                viz.ctx.strokeStyle=col; viz.ctx.lineWidth=lw||1;
                                viz.ctx.beginPath();
                                var x=x0,y=y0,[sx,sy]=viz.toScreen(x,y);
                                viz.ctx.moveTo(sx,sy);
                                for(var s=0;s<steps;s++){
                                    var [nx,ny]=rk4(x,y,dt);
                                    if(!isFinite(nx)||!isFinite(ny)||Math.sqrt(nx*nx+ny*ny)>7)break;
                                    [sx,sy]=viz.toScreen(nx,ny);
                                    viz.ctx.lineTo(sx,sy);x=nx;y=ny;
                                }
                                viz.ctx.stroke();
                            }
                            // Background hyperbolic trajectories
                            var starts = [[-3,3],[3,3],[-3,-3],[3,-3],[-3,1.5],[3,1.5],[-3,-1.5],[3,-1.5]];
                            starts.forEach(function(s) { drawTraj(s[0],s[1],viz.colors.teal+'55',1,0.04,400); });
                            // Stable manifold (y-axis, lam2 < 0): converges forward
                            [3, -3].forEach(function(y0) {
                                drawTraj(0.001, y0, viz.colors.blue, 2.5, 0.04, 500);
                                drawTraj(-0.001, y0, viz.colors.blue, 2.5, 0.04, 500);
                            });
                            // Unstable manifold (x-axis, lam1 > 0): converges backward
                            [3, -3].forEach(function(x0) {
                                drawTraj(x0, 0.001, viz.colors.red, 2.5, -0.04, 500);
                                drawTraj(x0, -0.001, viz.colors.red, 2.5, -0.04, 500);
                            });
                            // Selected trajectory
                            drawTraj(ic.x, ic.y, viz.colors.yellow, 2, 0.04, 600);
                            viz.drawPoint(0,0,'#ffffff',null,5);
                            viz.draggables[0].x=ic.x; viz.draggables[0].y=ic.y;
                            viz.drawDraggables();
                            // Legend
                            var ctx=viz.ctx;
                            ctx.fillStyle='#0c0c2099'; ctx.fillRect(6,6,220,72);
                            ctx.textAlign='left'; ctx.textBaseline='top'; ctx.font='12px -apple-system,sans-serif';
                            ctx.fillStyle=viz.colors.blue; ctx.fillText('Stable manifold W\u02E2 (\u03BB\u2082='+lam2.toFixed(1)+')',12,12);
                            ctx.fillStyle=viz.colors.red; ctx.fillText('Unstable manifold W\u1D58 (\u03BB\u2081='+lam1.toFixed(1)+')',12,30);
                            ctx.fillStyle=viz.colors.yellow; ctx.fillText('Selected trajectory',12,48);
                            ctx.fillStyle=viz.colors.red; ctx.font='bold 13px -apple-system,sans-serif';
                            ctx.fillText('Saddle Point  (\u0394='+( lam1*lam2).toFixed(2)+')',12,64);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(A = \\begin{pmatrix} 1 & 0 \\\\ 0 & -2 \\end{pmatrix}\\), find the stable and unstable manifolds. Write the general solution and show that trajectories are hyperbolas.',
                    hint: 'The system decouples: \\(\\dot{x} = x\\), \\(\\dot{y} = -2y\\). Solve each equation and eliminate \\(t\\).',
                    solution: '\\(x(t) = x_0 e^t\\), \\(y(t) = y_0 e^{-2t}\\). Stable manifold: \\(\\{x=0\\}\\) (\\(y\\)-axis). Unstable manifold: \\(\\{y=0\\}\\) (\\(x\\)-axis). Eliminating \\(t\\): \\(x = x_0 e^t \\Rightarrow t = \\ln(x/x_0)\\). So \\(y = y_0 e^{-2\\ln(x/x_0)} = y_0 (x/x_0)^{-2}\\), giving \\(yx^2 = y_0 x_0^2 = \\text{const}\\): rectangular hyperbolas.'
                },
                {
                    question: 'Why does a saddle point always have \\(\\det(A) < 0\\)? Explain using the relationship between \\(\\det(A)\\) and the eigenvalues.',
                    hint: 'The determinant equals the product of the eigenvalues.',
                    solution: '\\(\\det(A) = \\lambda_1 \\lambda_2\\). For a saddle, \\(\\lambda_1 > 0\\) and \\(\\lambda_2 < 0\\), so \\(\\det(A) = \\lambda_1 \\lambda_2 < 0\\). Conversely, \\(\\det(A) < 0\\) forces the eigenvalues to have opposite signs (one positive, one negative) by continuity. So \\(\\Delta < 0\\) is equivalent to a saddle.'
                },
                {
                    question: 'Consider a heteroclinic orbit: a trajectory connecting the stable manifold of one saddle to the unstable manifold of another. Explain why such connections are structurally fragile (they break under small perturbations of the system).',
                    hint: 'Think about how the stable and unstable manifolds of a saddle are 1-dimensional curves in 2D phase space.',
                    solution: 'Each stable and unstable manifold of a saddle is a 1D curve (a line for linear systems, a curve for nonlinear ones). For two such manifolds to connect, they must intersect: a codimension-1 condition in the 1-parameter family of the manifold. Generically, a small perturbation of any parameter shifts the manifolds so they no longer intersect. Heteroclinic connections require fine-tuning and are therefore structurally unstable (though they can be forced by symmetry or conserved quantities).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Spirals & Centers
        // ================================================================
        {
            id: 'sec-spirals',
            title: 'Spirals & Centers',
            content: `
<h2>Spirals and Centers</h2>

<div class="env-block intuition">
    <div class="env-title">Rotation with Decay or Growth</div>
    <div class="env-body">
        <p>When eigenvalues are complex, \\(\\lambda = \\alpha \\pm \\beta i\\), the solution combines rotation (at angular frequency \\(\\beta\\)) with exponential growth or decay (at rate \\(\\alpha\\)). The result: spirals. When \\(\\alpha = 0\\) exactly, the growth and decay cancel, giving closed elliptical orbits: a center.</p>
    </div>
</div>

<h3>Complex Eigenvalues</h3>

<p>When \\(\\tau^2 < 4\\Delta\\) (above the parabola in the trace-det plane), eigenvalues are complex conjugates</p>
\\[\\lambda_{1,2} = \\alpha \\pm \\beta i, \\quad \\alpha = \\frac{\\tau}{2}, \\quad \\beta = \\frac{\\sqrt{4\\Delta - \\tau^2}}{2}.\\]

<p>The general real solution is</p>
\\[\\mathbf{x}(t) = e^{\\alpha t}\\bigl[c_1 (\\mathbf{u}\\cos\\beta t - \\mathbf{w}\\sin\\beta t) + c_2(\\mathbf{u}\\sin\\beta t + \\mathbf{w}\\cos\\beta t)\\bigr],\\]
<p>where \\(\\mathbf{u} + i\\mathbf{w}\\) is a complex eigenvector for \\(\\lambda_1 = \\alpha + \\beta i\\). The factor \\(e^{\\alpha t}\\) gives the spiral's growth or decay, while \\(\\cos\\beta t, \\sin\\beta t\\) give the rotation.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 13.4 (Spirals and Centers)</div>
    <div class="env-body">
        <ul>
            <li>If \\(\\alpha < 0\\) (\\(\\tau < 0\\)): <strong>stable spiral</strong> — trajectories spiral inward to the origin.</li>
            <li>If \\(\\alpha > 0\\) (\\(\\tau > 0\\)): <strong>unstable spiral</strong> — trajectories spiral outward.</li>
            <li>If \\(\\alpha = 0\\) (\\(\\tau = 0\\)): <strong>center</strong> — trajectories are closed ellipses, neutrally stable.</li>
        </ul>
    </div>
</div>

<h3>Centers: Neutrally Stable</h3>

<p>A center is <em>stable but not asymptotically stable</em>: trajectories don't converge, but they stay bounded. Centers are common in conservative systems (Hamiltonians): the undamped pendulum (for small angles), ideal springs, planetary orbits in the linearized approximation.</p>

<div class="env-block remark">
    <div class="env-title">Centers are Fragile</div>
    <div class="env-body">
        <p>A center (\\(\\tau = 0\\)) is a borderline case. Any perturbation that makes \\(\\tau \\neq 0\\) converts it to a spiral. In applications, "undamped" is an idealization: real systems have either damping (\\(\\tau < 0\\)) or driving (\\(\\tau > 0\\)). This fragility matters for nonlinear systems: linearization may show a center, but the nonlinear system could be a spiral either way.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Undamped Harmonic Oscillator</div>
    <div class="env-body">
        <p>\\(\\ddot{x} + \\omega^2 x = 0\\) gives \\(A = \\begin{pmatrix} 0 & 1 \\\\ -\\omega^2 & 0 \\end{pmatrix}\\). Here \\(\\tau = 0\\) and \\(\\Delta = \\omega^2 > 0\\). The eigenvalues are \\(\\pm\\omega i\\). Trajectories are ellipses with period \\(T = 2\\pi/\\omega\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-spiral-gallery"></div>
`,
            visualizations: [
                {
                    id: 'viz-spiral-gallery',
                    title: 'Spiral Gallery: Stable, Unstable, Center (Animated)',
                    description: 'Switch between stable spiral, unstable spiral, and center. The animation shows trajectories evolving in real time. Note how the center closes on itself.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 400, scale: 48, originX: 280, originY: 200 });
                        var mode = 0; // 0=stable, 1=unstable, 2=center
                        var modes = ['Stable Spiral', 'Unstable Spiral', 'Center'];
                        var params = [
                            { alpha: -0.3, beta: 1.5 },
                            { alpha: 0.3,  beta: 1.5 },
                            { alpha: 0,    beta: 1.5 }
                        ];
                        var t = 0;
                        var btn = VizEngine.createButton(controls, 'Next: Unstable Spiral', function() {
                            mode = (mode + 1) % 3;
                            btn.textContent = 'Next: ' + modes[(mode + 1) % 3];
                            t = 0;
                        });

                        var numTrajs = 6;
                        var ics = [];
                        for (var k = 0; k < numTrajs; k++) {
                            var ang0 = k * Math.PI * 2 / numTrajs;
                            ics.push([2.5 * Math.cos(ang0), 2.5 * Math.sin(ang0)]);
                        }

                        function getPos(ic, tm, alpha, beta) {
                            return [
                                ic[0] * Math.exp(alpha * tm) * Math.cos(beta * tm) - ic[1] * Math.exp(alpha * tm) * Math.sin(beta * tm),
                                ic[0] * Math.exp(alpha * tm) * Math.sin(beta * tm) + ic[1] * Math.exp(alpha * tm) * Math.cos(beta * tm)
                            ];
                        }

                        var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.green, viz.colors.pink];

                        function drawFrame() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            var p = params[mode];
                            // Draw trails
                            for (var ki = 0; ki < numTrajs; ki++) {
                                var col = colors[ki];
                                viz.ctx.strokeStyle = col; viz.ctx.lineWidth = 1.5;
                                viz.ctx.beginPath();
                                var steps = 200;
                                var trailLen = mode === 2 ? 4.5 : 6;
                                for (var s = steps; s >= 0; s--) {
                                    var tm2 = t - (steps - s) * trailLen / steps;
                                    if (tm2 < 0) continue;
                                    var [px, py] = getPos(ics[ki], tm2, p.alpha, p.beta);
                                    if (!isFinite(px) || Math.sqrt(px*px+py*py) > 8) continue;
                                    var [sx, sy] = viz.toScreen(px, py);
                                    s === steps ? viz.ctx.moveTo(sx, sy) : viz.ctx.lineTo(sx, sy);
                                }
                                viz.ctx.stroke();
                                // Current dot
                                var [cpx, cpy] = getPos(ics[ki], t, p.alpha, p.beta);
                                if (isFinite(cpx) && Math.sqrt(cpx*cpx+cpy*cpy) < 7) {
                                    viz.drawPoint(cpx, cpy, col, null, 5);
                                }
                            }
                            viz.drawPoint(0, 0, '#ffffff', null, 5);
                            // Info
                            var ctx = viz.ctx;
                            ctx.fillStyle = '#0c0c2099'; ctx.fillRect(6, 6, 230, 52);
                            ctx.fillStyle = viz.colors.white; ctx.font = '12px monospace';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('\u03B1=' + p.alpha.toFixed(1) + '  \u03B2=' + p.beta.toFixed(1), 12, 10);
                            ctx.fillText('\u03BB = ' + p.alpha.toFixed(1) + ' \u00B1 ' + p.beta.toFixed(1) + 'i', 12, 28);
                            ctx.fillStyle = mode===0 ? viz.colors.blue : (mode===1 ? viz.colors.red : viz.colors.teal);
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText(modes[mode], 12, 46);
                            t += 0.04;
                            if (mode === 0 && t > 18) t = 0;
                            if (mode === 1 && t > 5) t = 0;
                            if (mode === 2) { /* runs forever */ }
                        }
                        viz.animate(drawFrame);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(A = \\begin{pmatrix} -1 & -3 \\\\ 3 & -1 \\end{pmatrix}\\), compute \\(\\tau\\), \\(\\Delta\\), the eigenvalues, and classify the equilibrium. What is the angular frequency of the spiral?',
                    hint: 'Compute \\(\\alpha = \\tau/2\\) and \\(\\beta = \\sqrt{\\Delta - \\tau^2/4}\\).',
                    solution: '\\(\\tau = -2\\), \\(\\Delta = 1 + 9 = 10\\). Eigenvalues: \\(\\lambda = -1 \\pm 3i\\). Since \\(\\alpha = -1 < 0\\): stable spiral. Angular frequency \\(\\beta = 3\\) rad/unit time. Period \\(T = 2\\pi/3 \\approx 2.09\\).'
                },
                {
                    question: 'Prove that if \\(\\tau = 0\\) and \\(\\Delta > 0\\), the trajectories are closed. What shape are they?',
                    hint: 'For \\(\\tau = 0\\), the solution simplifies to \\(e^{0 \\cdot t}\\) times trigonometric functions.',
                    solution: 'With \\(\\alpha = 0\\), the solution is \\(\\mathbf{x}(t) = c_1 \\mathbf{u}\\cos\\beta t + c_2 \\mathbf{w}\\sin\\beta t\\). This is a parametric ellipse (or circle in the symmetric case), periodic with period \\(2\\pi/\\beta\\). The amplitude \\(e^{0 \\cdot t} = 1\\) never grows or decays, confirming closure.'
                },
                {
                    question: 'Consider the competition system \\(A = \\begin{pmatrix} 0 & -2 \\\\ 2 & 0 \\end{pmatrix}\\). Show it is a center and find the conserved quantity (a first integral) for the system.',
                    hint: 'Write \\(\\dot{x} = -2y\\), \\(\\dot{y} = 2x\\). Try to find \\(H(x,y)\\) such that \\(\\dot{H} = 0\\).',
                    solution: '\\(\\tau = 0\\), \\(\\Delta = 4 > 0\\): a center with \\(\\omega = 2\\). To find \\(H\\): \\(\\dot{H} = H_x(-2y) + H_y(2x) = 0\\). Try \\(H = x^2 + y^2\\): then \\(\\dot{H} = 2x(-2y) + 2y(2x) = -4xy + 4xy = 0\\). So \\(H = x^2 + y^2 = \\text{const}\\) — trajectories are circles.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Degenerate Cases
        // ================================================================
        {
            id: 'sec-degenerate',
            title: 'Degenerate Cases',
            content: `
<h2>Degenerate Cases: Zero Eigenvalues and Lines of Equilibria</h2>

<div class="env-block intuition">
    <div class="env-title">When the Map Collapses</div>
    <div class="env-body">
        <p>A degenerate case is one where \\(\\det(A) = 0\\): the matrix collapses some directions to zero. Instead of a single isolated equilibrium, there is a whole line (or plane) of equilibria. Trajectories flow parallel to this line, converging onto it or simply translating along it.</p>
    </div>
</div>

<h3>Case 1: Simple Zero Eigenvalue</h3>

<p>If \\(\\Delta = 0\\) and \\(\\tau \\neq 0\\), one eigenvalue is zero and the other is \\(\\tau\\). The zero eigenvalue means \\(A\\) has a nontrivial null space: a whole line of equilibria.</p>

<p>In a suitable basis, the system looks like</p>
\\[\\dot{u} = 0, \\quad \\dot{v} = \\tau v.\\]
<p>Every point on the \\(u\\)-axis is an equilibrium. Trajectories are horizontal lines (constant \\(u\\)), and \\(v\\) grows or decays along them. This is sometimes called a <strong>line of equilibria</strong> or a <strong>non-isolated equilibrium</strong>.</p>

<h3>Case 2: Repeated Eigenvalue (Degenerate Node)</h3>

<p>If \\(\\tau^2 = 4\\Delta \\neq 0\\), there is a repeated eigenvalue \\(\\lambda = \\tau/2\\) with potentially only one linearly independent eigenvector.</p>

<p><strong>Star node</strong>: if \\(A = \\lambda I\\) (a scalar multiple of the identity), every direction is an eigenvector. Trajectories are straight rays to/from the origin.</p>

<p><strong>Degenerate node</strong> (improper node): if \\(A \\neq \\lambda I\\), there is only one eigenvector. The Jordan form is \\(\\begin{pmatrix} \\lambda & 1 \\\\ 0 & \\lambda \\end{pmatrix}\\). The solution is</p>
\\[x(t) = (x_0 + y_0 t)e^{\\lambda t}, \\quad y(t) = y_0 e^{\\lambda t}.\\]
<p>Trajectories resemble a parabola near the origin, tangent to the single eigenvector.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 13.5 (Degenerate Cases on the Boundary)</div>
    <div class="env-body">
        <ul>
            <li>On \\(\\Delta = 0\\) (but \\(\\tau \\neq 0\\)): non-isolated equilibria, a line of rest points.</li>
            <li>On \\(\\tau = 0, \\Delta = 0\\): zero matrix, all points are equilibria.</li>
            <li>On the parabola \\(\\tau^2 = 4\\Delta > 0\\): repeated real eigenvalue. Either a star node (\\(A = \\lambda I\\)) or a degenerate node (one Jordan block).</li>
        </ul>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Why Degenerate Cases Matter</div>
    <div class="env-body">
        <p>Degenerate cases lie on the boundaries between qualitatively distinct behaviors. In applications, parameters often sweep through these boundaries (e.g., a spring constant tuned to critical damping). Understanding these transitions is essential for bifurcation analysis (Chapter 18).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-degenerate-gallery"></div>
`,
            visualizations: [
                {
                    id: 'viz-degenerate-gallery',
                    title: 'Degenerate Case Gallery',
                    description: 'Cycle through zero eigenvalue, star node, and degenerate node. Each shows qualitatively different trajectory behavior at the boundary.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 400, scale: 48, originX: 280, originY: 200 });
                        var mode = 0;
                        var cases = [
                            { name: 'Line of Equilibria (\u03B4=0, \u03C4=-1)', A: [[-1, 0], [0, 0]] },
                            { name: 'Star Node (\u03BB=-1, all eigendirs)', A: [[-1, 0], [0, -1]] },
                            { name: 'Degenerate Node (Jordan)', A: [[-1, 1], [0, -1]] },
                            { name: 'Unstable Degenerate Node', A: [[1, 1], [0, 1]] }
                        ];

                        var btn = VizEngine.createButton(controls, 'Next Case', function() {
                            mode = (mode + 1) % cases.length;
                            btn.textContent = 'Next: ' + cases[(mode + 1) % cases.length].name.split(' ')[0] + '...';
                            draw();
                        });
                        btn.textContent = 'Next: ' + cases[1].name.split(' ')[0] + '...';

                        function rk4(x, y, dt, A) {
                            var f=function(u,v){return[A[0][0]*u+A[0][1]*v,A[1][0]*u+A[1][1]*v];};
                            var [k1x,k1y]=f(x,y),[k2x,k2y]=f(x+dt/2*k1x,y+dt/2*k1y);
                            var [k3x,k3y]=f(x+dt/2*k2x,y+dt/2*k2y),[k4x,k4y]=f(x+dt*k3x,y+dt*k3y);
                            return [x+dt/6*(k1x+2*k2x+2*k3x+k4x),y+dt/6*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            var c = cases[mode];
                            var A = c.A;
                            var isUnstable = mode === 3;
                            var dt = isUnstable ? -0.04 : 0.04;
                            var cols = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple,
                                        viz.colors.green, viz.colors.yellow, viz.colors.pink, viz.colors.red,
                                        '#88aaff', '#ffcc66', '#aaffcc', '#ff88aa'];
                            var ics;
                            if (mode === 0) {
                                // Line of equilibria: horizontal flow lines
                                ics = [[-3,2],[-3,1.5],[-3,1],[-3,0.5],[-3,-0.5],[-3,-1],[-3,-1.5],[-3,-2],
                                       [3,2],[3,1],[3,-1],[3,-2]];
                            } else {
                                var r0 = 3;
                                ics = [];
                                for (var k = 0; k < 12; k++) ics.push([r0*Math.cos(k*Math.PI*2/12), r0*Math.sin(k*Math.PI*2/12)]);
                            }
                            ics.forEach(function(ic, ki) {
                                var col = cols[ki % cols.length];
                                viz.ctx.strokeStyle = col; viz.ctx.lineWidth = 1.2;
                                viz.ctx.beginPath();
                                var x = ic[0], y = ic[1], [sx, sy] = viz.toScreen(x, y);
                                viz.ctx.moveTo(sx, sy);
                                for (var s = 0; s < 400; s++) {
                                    var [nx, ny] = rk4(x, y, dt, A);
                                    if (!isFinite(nx)||!isFinite(ny)||Math.sqrt(nx*nx+ny*ny)>8) break;
                                    [sx, sy] = viz.toScreen(nx, ny);
                                    viz.ctx.lineTo(sx, sy);
                                    x = nx; y = ny;
                                }
                                viz.ctx.stroke();
                            });
                            // Equilibrium (or line)
                            if (mode === 0) {
                                viz.ctx.strokeStyle = viz.colors.white; viz.ctx.lineWidth = 2;
                                var [sx1, sy1] = viz.toScreen(-5, 0), [sx2, sy2] = viz.toScreen(5, 0);
                                viz.ctx.beginPath(); viz.ctx.moveTo(sx1, sy1); viz.ctx.lineTo(sx2, sy2); viz.ctx.stroke();
                                viz.screenText('Line of equilibria', viz.width/2, 30, viz.colors.white, 12);
                            } else {
                                viz.drawPoint(0, 0, '#ffffff', null, 5);
                            }
                            var ctx = viz.ctx;
                            ctx.fillStyle = '#0c0c2099'; ctx.fillRect(6, 6, viz.width - 12, 28);
                            ctx.fillStyle = viz.colors.teal; ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText(c.name, viz.width/2, 20);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(A = \\begin{pmatrix} -2 & 0 \\\\ 0 & 0 \\end{pmatrix}\\), find all equilibria, solve the system explicitly, and describe the long-run behavior from any initial condition.',
                    hint: 'The system decouples: \\(\\dot{x} = -2x\\), \\(\\dot{y} = 0\\).',
                    solution: '\\(x(t) = x_0 e^{-2t} \\to 0\\), \\(y(t) = y_0\\) (constant). Equilibria: all points \\((0, y)\\) on the \\(y\\)-axis. From any \\((x_0, y_0)\\), the trajectory converges to \\((0, y_0)\\): horizontal motion toward the \\(y\\)-axis.'
                },
                {
                    question: 'Show that for the Jordan block \\(A = \\begin{pmatrix} \\lambda & 1 \\\\ 0 & \\lambda \\end{pmatrix}\\), the solution is \\(x(t) = (x_0 + y_0 t)e^{\\lambda t}\\), \\(y(t) = y_0 e^{\\lambda t}\\). What is the single eigenvector?',
                    hint: 'Solve \\(\\dot{y} = \\lambda y\\) first, then substitute into \\(\\dot{x} = \\lambda x + y\\).',
                    solution: 'Step 1: \\(\\dot{y} = \\lambda y \\Rightarrow y(t) = y_0 e^{\\lambda t}\\). Step 2: \\(\\dot{x} = \\lambda x + y_0 e^{\\lambda t}\\). Integrating factor \\(e^{-\\lambda t}\\): \\(\\frac{d}{dt}(e^{-\\lambda t}x) = y_0 \\Rightarrow e^{-\\lambda t}x = x_0 + y_0 t\\). So \\(x(t) = (x_0 + y_0 t)e^{\\lambda t}\\). The eigenvector: \\((A - \\lambda I)\\mathbf{v} = 0 \\Rightarrow \\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\mathbf{v} = 0 \\Rightarrow \\mathbf{v} = \\begin{pmatrix}1\\\\0\\end{pmatrix}\\).'
                },
                {
                    question: 'Explain why degenerate nodes (\\(\\tau^2 = 4\\Delta\\)) lie on the boundary in the trace-det plane between nodes and spirals. What does the phase portrait look like as you approach this boundary from the node side?',
                    hint: 'Think about what happens to the two distinct eigenvectors as \\(\\lambda_1 \\to \\lambda_2\\).',
                    solution: 'As \\(\\tau^2 \\to 4\\Delta^+\\) (from the node side), the two distinct eigenvalues \\(\\lambda_1, \\lambda_2\\) merge: \\(\\lambda_1 - \\lambda_2 = \\sqrt{\\tau^2 - 4\\Delta} \\to 0\\). The two eigenvector directions also merge into one. The phase portrait transitions from two distinct eigenline families to a single tangency direction — the degenerate node. From the spiral side (\\(\\tau^2 \\to 4\\Delta^-\\)), the imaginary part \\(\\beta \\to 0\\) and the spirals become tighter and tighter until they collapse onto the eigenline.'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge — Toward Nonlinear Systems
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge: Toward Nonlinear Systems',
            content: `
<h2>Bridge: From Linear to Nonlinear</h2>

<div class="env-block intuition">
    <div class="env-title">The Map Is Not the Territory</div>
    <div class="env-body">
        <p>Every smooth nonlinear system looks linear near each equilibrium. The classification we built in this chapter is the decoder ring. Given a nonlinear system, linearize at each equilibrium, look up the type in the trace-det plane, and you know the local behavior — usually. The word "usually" hides all the interesting exceptions.</p>
    </div>
</div>

<h3>Linearization at an Equilibrium</h3>

<p>For a nonlinear system \\(\\dot{\\mathbf{x}} = \\mathbf{f}(\\mathbf{x})\\) with equilibrium \\(\\mathbf{x}^*\\) (where \\(\\mathbf{f}(\\mathbf{x}^*) = \\mathbf{0}\\)), write \\(\\mathbf{x} = \\mathbf{x}^* + \\boldsymbol{\\xi}\\). For small \\(\\|\\boldsymbol{\\xi}\\|\\),</p>
\\[
\\dot{\\boldsymbol{\\xi}} = D\\mathbf{f}(\\mathbf{x}^*) \\boldsymbol{\\xi} + O(\\|\\boldsymbol{\\xi}\\|^2),
\\]
<p>where \\(D\\mathbf{f}\\) is the Jacobian matrix. The <strong>linearization</strong> is \\(\\dot{\\boldsymbol{\\xi}} = A\\boldsymbol{\\xi}\\) with \\(A = D\\mathbf{f}(\\mathbf{x}^*)\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 13.6 (Hartman-Grobman, Informal)</div>
    <div class="env-body">
        <p>If the linearization \\(A = D\\mathbf{f}(\\mathbf{x}^*)\\) has no eigenvalue with zero real part (<strong>hyperbolic equilibrium</strong>), then the nonlinear phase portrait near \\(\\mathbf{x}^*\\) is topologically equivalent to the linear portrait. Specifically:</p>
        <ul>
            <li>Saddles, stable nodes, unstable nodes, stable spirals, and unstable spirals are robust: the nonlinear system has the same type locally.</li>
            <li>Centers (\\(\\text{Re}(\\lambda) = 0\\)) are <em>not</em> protected: the nonlinear system may be a spiral.</li>
        </ul>
    </div>
</div>

<h3>What the Classification Table Does Not Capture</h3>

<p>The linear classification says nothing about:</p>
<ul>
    <li><strong>Global behavior</strong>: trajectories may connect different equilibria (heteroclinic/homoclinic orbits).</li>
    <li><strong>Limit cycles</strong>: closed orbits far from any equilibrium (Chapter 17).</li>
    <li><strong>Chaos</strong>: sensitive dependence on initial conditions in 3D+ systems (Chapter 19).</li>
    <li><strong>Bifurcations</strong>: how the qualitative type changes as parameters vary (Chapter 18).</li>
</ul>

<h3>The Complete Picture So Far</h3>

<p>We now have the complete linear dictionary:</p>

<table style="width:100%;border-collapse:collapse;font-size:0.88em;">
    <thead>
        <tr style="border-bottom:1px solid #30363d;">
            <th style="padding:5px 8px;text-align:left;">Type</th>
            <th style="padding:5px 8px;text-align:left;">Eigenvalues</th>
            <th style="padding:5px 8px;text-align:left;">Stability</th>
            <th style="padding:5px 8px;text-align:left;">Hartman-Grobman</th>
        </tr>
    </thead>
    <tbody>
        <tr><td style="padding:4px 8px;">Stable Node</td><td>Real, \\(\\lambda_1 < \\lambda_2 < 0\\)</td><td>Asympt. stable</td><td>Robust</td></tr>
        <tr><td style="padding:4px 8px;">Unstable Node</td><td>Real, \\(0 < \\lambda_1 < \\lambda_2\\)</td><td>Unstable</td><td>Robust</td></tr>
        <tr><td style="padding:4px 8px;">Saddle</td><td>Real, opposite signs</td><td>Unstable</td><td>Robust</td></tr>
        <tr><td style="padding:4px 8px;">Stable Spiral</td><td>Complex, Re\\(<0\\)</td><td>Asympt. stable</td><td>Robust</td></tr>
        <tr><td style="padding:4px 8px;">Unstable Spiral</td><td>Complex, Re\\(>0\\)</td><td>Unstable</td><td>Robust</td></tr>
        <tr><td style="padding:4px 8px;">Center</td><td>Purely imaginary</td><td>Neutral</td><td>Fragile</td></tr>
        <tr><td style="padding:4px 8px;">Degenerate</td><td>Zero or repeated</td><td>Varies</td><td>Fragile</td></tr>
    </tbody>
</table>

<div class="viz-placeholder" data-viz="viz-classification-quiz"></div>
`,
            visualizations: [
                {
                    id: 'viz-classification-quiz',
                    title: 'Classification Quiz',
                    description: 'A random 2x2 matrix A is shown. Click the correct equilibrium type. Track your score. Press New Problem for another challenge.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 400, scale: 48, originX: 280, originY: 200 });

                        var score = 0, total = 0;
                        var currentType = '';
                        var currentA = null;
                        var feedback = '';
                        var feedbackColor = viz.colors.white;
                        var types = ['Stable Node', 'Unstable Node', 'Saddle', 'Stable Spiral', 'Unstable Spiral', 'Center', 'Degenerate Node'];

                        function classify(A) {
                            var tr = A[0][0] + A[1][1];
                            var det = A[0][0]*A[1][1] - A[0][1]*A[1][0];
                            var disc = tr*tr - 4*det;
                            if (Math.abs(det) < 0.15) return 'Degenerate Node';
                            if (det < 0) return 'Saddle';
                            if (Math.abs(tr) < 0.15 && det > 0) return 'Center';
                            if (Math.abs(disc) < 0.15 && det > 0) return disc < 0 ? (tr < 0 ? 'Stable Spiral' : 'Unstable Spiral') : 'Degenerate Node';
                            if (disc > 0) return tr < 0 ? 'Stable Node' : 'Unstable Node';
                            return tr < 0 ? 'Stable Spiral' : 'Unstable Spiral';
                        }

                        function randomMatrix() {
                            var typeTarget = types[Math.floor(Math.random() * (types.length - 1))]; // exclude degenerate for cleanliness
                            var A;
                            var attempts = 0;
                            do {
                                var a = (Math.random() * 4 - 2), b = (Math.random() * 3 - 1.5);
                                var c = (Math.random() * 3 - 1.5), d = (Math.random() * 4 - 2);
                                A = [[Math.round(a * 10) / 10, Math.round(b * 10) / 10],
                                     [Math.round(c * 10) / 10, Math.round(d * 10) / 10]];
                                attempts++;
                            } while (classify(A) !== typeTarget && attempts < 50);
                            return A;
                        }

                        function newProblem() {
                            currentA = randomMatrix();
                            currentType = classify(currentA);
                            feedback = '';
                            drawQuestion();
                        }

                        function rk4(x, y, dt, A) {
                            var f=function(u,v){return[A[0][0]*u+A[0][1]*v,A[1][0]*u+A[1][1]*v];};
                            var [k1x,k1y]=f(x,y),[k2x,k2y]=f(x+dt/2*k1x,y+dt/2*k1y);
                            var [k3x,k3y]=f(x+dt/2*k2x,y+dt/2*k2y),[k4x,k4y]=f(x+dt*k3x,y+dt*k3y);
                            return [x+dt/6*(k1x+2*k2x+2*k3x+k4x),y+dt/6*(k1y+2*k2y+2*k3y+k4y)];
                        }

                        function drawQuestion() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            if (!currentA) return;
                            var A = currentA;
                            var tr = A[0][0]+A[1][1], det = A[0][0]*A[1][1]-A[0][1]*A[1][0];
                            // Draw phase portrait (blinded — no label)
                            var cols = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple,
                                        viz.colors.green, viz.colors.yellow, '#ff88aa', '#88aaff',
                                        '#aaffcc', '#ffcc66', '#ccaaff', '#ffaacc'];
                            for (var k = 0; k < 12; k++) {
                                var ang = k * Math.PI * 2 / 12, r0 = 3;
                                var x = r0*Math.cos(ang), y = r0*Math.sin(ang);
                                viz.ctx.strokeStyle = cols[k]; viz.ctx.lineWidth = 1.2;
                                viz.ctx.beginPath();
                                var [sx0, sy0] = viz.toScreen(x, y);
                                viz.ctx.moveTo(sx0, sy0);
                                for (var s = 0; s < 400; s++) {
                                    var [nx, ny] = rk4(x, y, 0.04, A);
                                    if (!isFinite(nx)||!isFinite(ny)||Math.sqrt(nx*nx+ny*ny)>8)break;
                                    var [sxn, syn] = viz.toScreen(nx, ny);
                                    viz.ctx.lineTo(sxn, syn);
                                    x = nx; y = ny;
                                }
                                viz.ctx.stroke();
                            }
                            viz.drawPoint(0, 0, '#ffffff', null, 5);
                            // Matrix display
                            var ctx = viz.ctx;
                            ctx.fillStyle = '#0c0c2099'; ctx.fillRect(6, 6, 220, 52);
                            ctx.fillStyle = viz.colors.white; ctx.font = '13px monospace';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('A = [' + A[0][0].toFixed(1) + '  ' + A[0][1].toFixed(1) + ']', 12, 10);
                            ctx.fillText('    [' + A[1][0].toFixed(1) + '  ' + A[1][1].toFixed(1) + ']', 12, 28);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('\u03C4=' + tr.toFixed(2) + '  \u0394=' + det.toFixed(2), 12, 46);
                            // Score
                            ctx.fillStyle = '#0c0c2099'; ctx.fillRect(viz.width - 120, 6, 114, 28);
                            ctx.fillStyle = viz.colors.teal; ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'right'; ctx.fillText('Score: ' + score + '/' + total, viz.width - 12, 22);
                            // Feedback
                            if (feedback) {
                                ctx.font = 'bold 15px -apple-system,sans-serif';
                                ctx.fillStyle = feedbackColor;
                                ctx.textAlign = 'center';
                                ctx.fillText(feedback, viz.width/2, viz.height - 20);
                            }
                        }

                        // Answer buttons
                        var btnGrid = document.createElement('div');
                        btnGrid.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin:6px 0;';
                        controls.appendChild(btnGrid);
                        types.forEach(function(t) {
                            var b = document.createElement('button');
                            b.style.cssText = 'padding:5px 10px;border:1px solid #30363d;border-radius:4px;background:#1a1a40;color:#c9d1d9;font-size:0.78rem;cursor:pointer;';
                            b.textContent = t;
                            b.addEventListener('click', function() {
                                if (!currentA) return;
                                total++;
                                if (t === currentType) {
                                    score++;
                                    feedback = 'Correct! ' + currentType;
                                    feedbackColor = viz.colors.green;
                                } else {
                                    feedback = 'Incorrect. Answer: ' + currentType;
                                    feedbackColor = viz.colors.red;
                                }
                                drawQuestion();
                                setTimeout(newProblem, 1800);
                            });
                            btnGrid.appendChild(b);
                        });
                        VizEngine.createButton(controls, 'New Problem', newProblem);

                        newProblem();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Consider the nonlinear system \\(\\dot{x} = y\\), \\(\\dot{y} = -\\sin x\\). Find all equilibria in \\([-2\\pi, 2\\pi]\\) and classify each by computing the Jacobian.',
                    hint: 'Equilibria: \\(y=0\\) and \\(\\sin x = 0\\). The Jacobian of \\(\\mathbf{f} = (y, -\\sin x)^T\\) is a \\(2\\times 2\\) matrix.',
                    solution: 'Equilibria: \\((n\\pi, 0)\\) for integer \\(n\\). Jacobian: \\(Df = \\begin{pmatrix} 0 & 1 \\\\ -\\cos x & 0 \\end{pmatrix}\\). At \\(x = 2k\\pi\\): \\(Df = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}\\), \\(\\tau=0, \\Delta=1\\): center (linearization). At \\(x = (2k+1)\\pi\\): \\(Df = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}\\), \\(\\tau=0, \\Delta=-1 < 0\\): saddle. The even multiples are (nonlinear) centers, the odd multiples are saddles.'
                },
                {
                    question: 'For a linear system with \\(A = \\begin{pmatrix} 0 & -\\omega \\\\ \\omega & 0 \\end{pmatrix}\\), linearization gives a center. Now add a small nonlinear term: \\(\\dot{x} = -\\omega y - \\varepsilon x(x^2+y^2)\\), \\(\\dot{y} = \\omega x - \\varepsilon y(x^2+y^2)\\). For \\(\\varepsilon > 0\\), is the origin a stable spiral or a center? What about \\(\\varepsilon < 0\\)?',
                    hint: 'Convert to polar coordinates \\(r, \\theta\\) and find \\(\\dot{r}\\).',
                    solution: 'In polar: \\(\\dot{r} = \\dot{x}x/r + \\dot{y}y/r = (-\\omega y - \\varepsilon x r^2)x/r + (\\omega x - \\varepsilon y r^2)y/r = -\\varepsilon r^3\\). So \\(\\dot{r} = -\\varepsilon r^3\\). For \\(\\varepsilon > 0\\): \\(\\dot{r} < 0\\) for \\(r > 0\\), spiraling in — <strong>stable spiral</strong>. For \\(\\varepsilon < 0\\): \\(\\dot{r} > 0\\), spiraling out — <strong>unstable spiral</strong>. This confirms that centers are fragile: infinitesimally small nonlinearity determines the stability.'
                },
                {
                    question: 'The Lorenz system (Chapter 19) has a Jacobian at the origin with \\(\\tau = -(\\sigma + 1)\\) and \\(\\Delta = \\sigma\\) (for a specific subsystem). For \\(\\sigma > 0\\), what type is the origin? What happens at \\(\\sigma = 0\\)?',
                    hint: 'Check the signs of \\(\\tau\\) and \\(\\Delta\\) and the discriminant.',
                    solution: 'For \\(\\sigma > 0\\): \\(\\tau = -(\\sigma+1) < 0\\) and \\(\\Delta = \\sigma > 0\\). The origin is a stable equilibrium (node or spiral depending on \\(\\tau^2\\) vs. \\(4\\Delta\\)). At \\(\\sigma = 0\\): \\(\\Delta = 0\\), so a zero eigenvalue appears: a degenerate case with a line of equilibria — a bifurcation point. This anticipates the rich bifurcation structure of the full Lorenz system.'
                }
            ]
        }
    ]
});
