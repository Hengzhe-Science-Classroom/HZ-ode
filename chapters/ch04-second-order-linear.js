window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch04',
    number: 4,
    title: 'Second-Order Linear Equations',
    subtitle: 'Superposition, Wronskians, and the structure of solution spaces',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why Second-Order Equations?</h2>

<div class="env-block intuition">
    <div class="env-title">A Mass on a Spring</div>
    <div class="env-body">
        <p>Attach a mass \\(m\\) to a spring with stiffness constant \\(k\\). Displace it from equilibrium and let go. Newton's second law says the net force equals mass times acceleration:</p>
        \\[m y'' = -k y.\\]
        <p>This is a second-order ODE. Its solutions are \\(y = A\\cos(\\omega t) + B\\sin(\\omega t)\\) where \\(\\omega = \\sqrt{k/m}\\). Two constants \\(A\\) and \\(B\\) appear because the equation is second-order. They are fixed by two initial conditions: the initial position and the initial velocity.</p>
    </div>
</div>

<p>First-order equations govern single-state systems: population size, temperature, account balance. Second-order equations govern systems with <em>two</em> degrees of freedom: position and velocity. Virtually all of classical mechanics lives here.</p>

<p>The general second-order linear ODE is:</p>
\\[y'' + p(x)\\,y' + q(x)\\,y = g(x).\\]

<p>When \\(g(x) = 0\\) the equation is <strong>homogeneous</strong>; otherwise it is <strong>nonhomogeneous</strong>. The word "linear" means the equation is linear in \\(y\\) and its derivatives: no terms like \\(y^2\\), \\((y')^3\\), or \\(y \\cdot y'\\).</p>

<h3>What Makes Linearity So Powerful?</h3>

<p>Linearity means that if \\(y_1\\) and \\(y_2\\) are solutions to the homogeneous equation, so is any linear combination \\(c_1 y_1 + c_2 y_2\\). This is the <strong>superposition principle</strong>, and it is the central structural fact of this chapter.</p>

<p>Armed with superposition, we can:</p>
<ol>
    <li>Find two "basis" solutions \\(y_1, y_2\\) to the homogeneous equation.</li>
    <li>Test whether they are truly independent (the Wronskian).</li>
    <li>Generate any homogeneous solution as \\(c_1 y_1 + c_2 y_2\\).</li>
    <li>Add one particular solution to handle the nonhomogeneous term.</li>
</ol>

<p>The chapter develops each of these ideas in turn.</p>

<div class="env-block remark">
    <div class="env-title">Physical Examples Everywhere</div>
    <div class="env-body">
        <p>Second-order linear equations model: oscillating springs and pendula, RLC electrical circuits (with \\(L q'' + R q' + q/C = V(t)\\)), acoustic vibrations, beam deflection, quantum mechanical wavefunctions (Schrödinger equation), and electromagnetic waves. The mathematical structure you learn here is reused throughout physics and engineering.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Homogeneous Equations
        // ================================================================
        {
            id: 'sec-homogeneous',
            title: 'Homogeneous Equations',
            content: `
<h2>Homogeneous Equations</h2>

<p>Consider the homogeneous second-order linear equation:</p>
\\[y'' + p(x)\\,y' + q(x)\\,y = 0.\\]

<p>The functions \\(p(x)\\) and \\(q(x)\\) are called the <strong>coefficient functions</strong>. When they are continuous on an interval \\(I\\), the existence-uniqueness theorem guarantees exactly one solution for any given initial conditions \\(y(x_0) = y_0\\), \\(y'(x_0) = y_1\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 4.1 (Existence and Uniqueness)</div>
    <div class="env-body">
        <p>If \\(p\\) and \\(q\\) are continuous on an open interval \\(I\\) and \\(x_0 \\in I\\), then for any values \\(y_0, y_1\\) there exists a unique solution \\(y\\) to</p>
        \\[y'' + p(x)\\,y' + q(x)\\,y = 0, \\quad y(x_0) = y_0, \\quad y'(x_0) = y_1,\\]
        <p>defined for all \\(x \\in I\\).</p>
    </div>
</div>

<h3>The Constant-Coefficient Case</h3>

<p>The most tractable case is constant coefficients:</p>
\\[y'' + ay' + by = 0, \\quad a,b \\in \\mathbb{R}.\\]

<p>We try \\(y = e^{rx}\\). Substituting: \\(r^2 e^{rx} + a r e^{rx} + b e^{rx} = 0\\), which gives the <strong>characteristic equation</strong>:</p>
\\[r^2 + ar + b = 0.\\]

<p>Let \\(\\Delta = a^2 - 4b\\) be the discriminant. Three cases arise:</p>

<div class="env-block definition">
    <div class="env-title">Cases for Constant-Coefficient Homogeneous Equations</div>
    <div class="env-body">
        <ul>
            <li><strong>Two real roots</strong> (\\(\\Delta > 0\\)): \\(r_1 \\ne r_2\\) real, general solution \\(y = c_1 e^{r_1 x} + c_2 e^{r_2 x}\\).</li>
            <li><strong>Repeated real root</strong> (\\(\\Delta = 0\\)): \\(r = -a/2\\), general solution \\(y = (c_1 + c_2 x)e^{rx}\\).</li>
            <li><strong>Complex conjugate roots</strong> (\\(\\Delta < 0\\)): \\(r = \\alpha \\pm \\beta i\\) where \\(\\alpha = -a/2\\), \\(\\beta = \\sqrt{4b - a^2}/2\\), general solution \\(y = e^{\\alpha x}(c_1 \\cos \\beta x + c_2 \\sin \\beta x)\\).</li>
        </ul>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Simple Harmonic Oscillator</div>
    <div class="env-body">
        <p>Solve \\(y'' + 4y = 0\\).</p>
        <p>Characteristic equation: \\(r^2 + 4 = 0\\), roots \\(r = \\pm 2i\\). So \\(\\alpha = 0\\), \\(\\beta = 2\\), and the general solution is:</p>
        \\[y = c_1 \\cos 2x + c_2 \\sin 2x.\\]
        <p>This represents pure oscillation with no growth or decay.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Overdamped Oscillator</div>
    <div class="env-body">
        <p>Solve \\(y'' + 5y' + 6y = 0\\).</p>
        <p>Characteristic equation: \\(r^2 + 5r + 6 = (r+2)(r+3) = 0\\), roots \\(r_1 = -2\\), \\(r_2 = -3\\). General solution:</p>
        \\[y = c_1 e^{-2x} + c_2 e^{-3x}.\\]
        <p>Both exponentials decay to zero; the system is overdamped.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-direction-field-2nd"></div>
`,
            visualizations: [
                {
                    id: 'viz-direction-field-2nd',
                    title: 'Phase Plane for Second-Order Equations',
                    description: 'The phase plane plots (y, y\') together. Each point encodes the full state of the system. Adjust damping and frequency to see how trajectories change between underdamped spirals, critically damped curves, and overdamped paths.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 420, originX: 280, originY: 210, scale: 55 });

                        var damping = 0.4;
                        var omega2 = 1.0;
                        VizEngine.createSlider(controls, 'Damping (a)', 0, 2, damping, 0.05, function(v) { damping = v; draw(); });
                        VizEngine.createSlider(controls, 'Freq\u00b2 (b)', 0.2, 4, omega2, 0.1, function(v) { omega2 = v; draw(); });

                        function rk4Step(y, yp, h) {
                            var f = function(yi, ypi) { return [-damping * ypi - omega2 * yi, ypi]; };
                            var k1 = f(y, yp);
                            var k2 = f(y + h/2*k1[0], yp + h/2*k1[1]);
                            var k3 = f(y + h/2*k2[0], yp + h/2*k2[1]);
                            var k4 = f(y + h*k3[0], yp + h*k3[1]);
                            return [
                                y  + h/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]),
                                yp + h/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1])
                            ];
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'top';

                            var disc = damping * damping - 4 * omega2;
                            var label = disc > 0.01 ? 'Overdamped' : (disc > -0.01 ? 'Critically damped' : 'Underdamped');
                            var labelColor = disc > 0.01 ? viz.colors.orange : (disc > -0.01 ? viz.colors.yellow : viz.colors.blue);

                            viz.screenText('y\'\u2192', viz.width - 20, viz.originY - 12, viz.colors.axis, 11);
                            viz.screenText('\u2191 y', viz.originX + 5, 8, viz.colors.axis, 11);
                            viz.screenText(label, 14, 14, labelColor, 13);

                            // Draw multiple trajectories from different ICs
                            var ics = [
                                [2.5, 0, viz.colors.blue],
                                [-2.5, 0, viz.colors.teal],
                                [0, 3, viz.colors.orange],
                                [0, -3, viz.colors.purple],
                                [1.5, 2, viz.colors.green],
                                [-1.5, -2, viz.colors.red]
                            ];

                            for (var k = 0; k < ics.length; k++) {
                                var y = ics[k][0], yp = ics[k][1], col = ics[k][2];
                                ctx.beginPath();
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 2;
                                var sx0 = viz.toScreen(yp, y);
                                ctx.moveTo(sx0[0], sx0[1]);

                                var maxSteps = 600;
                                var h = 0.04;
                                for (var i = 0; i < maxSteps; i++) {
                                    var next = rk4Step(y, yp, h);
                                    var ny = next[0], nyp = next[1];
                                    if (!isFinite(ny) || !isFinite(nyp) || Math.abs(ny) > 8 || Math.abs(nyp) > 8) break;
                                    var spt = viz.toScreen(nyp, ny);
                                    ctx.lineTo(spt[0], spt[1]);
                                    y = ny; yp = nyp;
                                    if (Math.abs(y) < 0.01 && Math.abs(yp) < 0.01) break;
                                }
                                ctx.stroke();

                                // Arrow head near start
                                var next2 = rk4Step(ics[k][0], ics[k][1], 0.1);
                                viz.drawVector(ics[k][1], ics[k][0], next2[1], next2[0], col, null, 0);
                            }

                            // Axis labels
                            viz.screenText('y (position)', viz.originX - 55, viz.height - 18, viz.colors.text, 11);
                            viz.screenText("y' (velocity)", viz.width - 90, viz.originY + 5, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the general solution of \\(y\'\' - 5y\' + 6y = 0\\).',
                    hint: 'Write the characteristic equation \\(r^2 - 5r + 6 = 0\\) and factor it.',
                    solution: 'The characteristic equation factors as \\((r-2)(r-3) = 0\\), giving roots \\(r_1 = 2\\), \\(r_2 = 3\\). The general solution is \\(y = c_1 e^{2x} + c_2 e^{3x}\\).'
                },
                {
                    question: 'Find the general solution of \\(y\'\' + 2y\' + 5y = 0\\).',
                    hint: 'The discriminant \\(\\Delta = 4 - 20 < 0\\), so you get complex roots. Write them as \\(\\alpha \\pm \\beta i\\).',
                    solution: 'Characteristic equation: \\(r^2 + 2r + 5 = 0\\). By the quadratic formula, \\(r = (-2 \\pm \\sqrt{4-20})/2 = -1 \\pm 2i\\). So \\(\\alpha = -1\\), \\(\\beta = 2\\), and the general solution is \\(y = e^{-x}(c_1 \\cos 2x + c_2 \\sin 2x)\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Superposition Principle
        // ================================================================
        {
            id: 'sec-superposition',
            title: 'Superposition Principle',
            content: `
<h2>Superposition Principle</h2>

<p>The defining property of linear equations is that the solution set is closed under linear combinations. This fact, called the superposition principle, is what makes the theory tractable.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 4.2 (Superposition for Homogeneous Equations)</div>
    <div class="env-body">
        <p>If \\(y_1\\) and \\(y_2\\) are both solutions of</p>
        \\[y'' + p(x)\\,y' + q(x)\\,y = 0,\\]
        <p>then for any constants \\(c_1, c_2\\), the function \\(y = c_1 y_1 + c_2 y_2\\) is also a solution.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(L[y] \\equiv y'' + p\\,y' + q\\,y\\). Then \\(L[y_1] = 0\\) and \\(L[y_2] = 0\\) by assumption. Since differentiation is linear:</p>
        \\[L[c_1 y_1 + c_2 y_2] = c_1 L[y_1] + c_2 L[y_2] = c_1 \\cdot 0 + c_2 \\cdot 0 = 0. \\quad \\square\\]
    </div>
</div>

<p>The operator \\(L[y] = y'' + p\\,y' + q\\,y\\) is a <em>linear operator</em>: it satisfies \\(L[\\alpha u + \\beta v] = \\alpha L[u] + \\beta L[v]\\) for all functions \\(u, v\\) and constants \\(\\alpha, \\beta\\). This linearity is exactly why superposition works.</p>

<h3>The Solution Space Is a Vector Space</h3>

<p>The set of all solutions to the homogeneous equation forms a two-dimensional vector space. Any two linearly independent solutions \\(y_1, y_2\\) form a <strong>basis</strong>, and every solution can be written as \\(c_1 y_1 + c_2 y_2\\). This is the <em>general solution</em>.</p>

<div class="env-block definition">
    <div class="env-title">Definition (General Solution of Homogeneous Equation)</div>
    <div class="env-body">
        <p>If \\(y_1\\) and \\(y_2\\) are linearly independent solutions of \\(y'' + p(x)\\,y' + q(x)\\,y = 0\\) on \\(I\\), then the general solution is</p>
        \\[y_h = c_1 y_1(x) + c_2 y_2(x), \\quad c_1, c_2 \\in \\mathbb{R}.\\]
        <p>Every solution on \\(I\\) is of this form.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Superposition in Action</div>
    <div class="env-body">
        <p>For \\(y'' + y = 0\\), both \\(y_1 = \\cos x\\) and \\(y_2 = \\sin x\\) are solutions. So is every linear combination:</p>
        \\[y = 3\\cos x - 2\\sin x, \\quad y = 0 \\cdot \\cos x + 5\\sin x = 5\\sin x, \\quad y = \\sqrt{2}\\cos x + \\pi\\sin x.\\]
        <p>These are all valid solutions. The specific combination is selected by initial conditions.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-superposition"></div>
<div class="viz-placeholder" data-viz="viz-solution-space"></div>
`,
            visualizations: [
                {
                    id: 'viz-superposition',
                    title: 'Superposition: Building Solutions by Linear Combination',
                    description: 'Two basis solutions y\u2081 = cos(x) and y\u2082 = sin(x) are shown. Drag the c\u2081 and c\u2082 sliders to form c\u2081y\u2081 + c\u2082y\u2082. The resulting curve is also a solution to y\'\' + y = 0.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 360, originX: 80, originY: 180, scale: 50 });

                        var c1 = 1.0, c2 = 0.5;
                        VizEngine.createSlider(controls, 'c\u2081', -2, 2, c1, 0.05, function(v) { c1 = v; draw(); });
                        VizEngine.createSlider(controls, 'c\u2082', -2, 2, c2, 0.05, function(v) { c2 = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // Draw y1 = cos(x)
                            viz.drawFunction(function(x) { return Math.cos(x); }, xMin, xMax, viz.colors.blue + '88', 1.5);
                            // Draw y2 = sin(x)
                            viz.drawFunction(function(x) { return Math.sin(x); }, xMin, xMax, viz.colors.teal + '88', 1.5);
                            // Draw combination
                            viz.drawFunction(function(x) { return c1 * Math.cos(x) + c2 * Math.sin(x); }, xMin, xMax, viz.colors.orange, 2.5);

                            // Labels
                            var ctx = viz.ctx;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'middle';

                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('y\u2081 = cos x', 8, 40);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('y\u2082 = sin x', 8, 60);
                            ctx.fillStyle = viz.colors.orange;
                            var sign = c2 >= 0 ? ' + ' : ' \u2212 ';
                            ctx.fillText('y = ' + c1.toFixed(2) + '\u00b7cos x' + sign + Math.abs(c2).toFixed(2) + '\u00b7sin x', 8, 80);

                            // Amplitude annotation
                            var amp = Math.sqrt(c1*c1 + c2*c2);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('Amplitude = \u221a(c\u2081\u00b2 + c\u2082\u00b2) = ' + amp.toFixed(3), 8, viz.height - 18);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-solution-space',
                    title: 'Solution Space as a 2D Plane',
                    description: 'Every solution of y\'\' + y = 0 is a point (c\u2081, c\u2082) in a 2D plane. Drag the point to move through the solution space and watch the corresponding solution curve update.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 380, originX: 140, originY: 190, scale: 55 });

                        var c1 = 1.0, c2 = 0.5;

                        var pt = viz.addDraggable('coeff', c1, c2, viz.colors.orange, 9, function(x, y) {
                            c1 = x; c2 = y; draw();
                        });

                        function draw() {
                            viz.clear();

                            // Left panel: coefficient space
                            viz.drawGrid(1);
                            viz.drawAxes();

                            viz.screenText('Coefficient space (c\u2081, c\u2082)', viz.originX, 18, viz.colors.white, 13);
                            viz.screenText('c\u2081', viz.width * 0.25, viz.originY + 18, viz.colors.text, 11);
                            viz.screenText('c\u2082', viz.originX + 8, 30, viz.colors.text, 11);

                            // Basis vectors
                            viz.drawVector(0, 0, 1, 0, viz.colors.blue, 'e\u2081');
                            viz.drawVector(0, 0, 0, 1, viz.colors.teal, 'e\u2082');

                            // Current point
                            viz.drawVector(0, 0, pt.x, pt.y, viz.colors.orange + 'aa', null, 1.5);
                            viz.drawDraggables();

                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('(' + pt.x.toFixed(2) + ', ' + pt.y.toFixed(2) + ')', ...viz.toScreen(pt.x + 0.15, pt.y + 0.15));

                            // Right panel: solution curve (inset)
                            var panelX = viz.width * 0.52;
                            var panelW = viz.width * 0.46;
                            var panelH = viz.height * 0.8;
                            var panelY = (viz.height - panelH) / 2;

                            ctx.fillStyle = '#11112a';
                            ctx.fillRect(panelX, panelY, panelW, panelH);
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(panelX, panelY, panelW, panelH);

                            // Draw solution curve in inset
                            var cx = panelX + panelW / 2;
                            var cy = panelY + panelH / 2;
                            var sc = 35;
                            var steps = 300;
                            var xRange = panelW / sc;

                            ctx.beginPath();
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            var started = false;
                            for (var i = 0; i <= steps; i++) {
                                var xi = -xRange/2 + xRange * i / steps;
                                var yi = pt.x * Math.cos(xi) + pt.y * Math.sin(xi);
                                var px = cx + xi * sc;
                                var py = cy - yi * sc;
                                if (py < panelY || py > panelY + panelH) { started = false; continue; }
                                if (!started) { ctx.moveTo(px, py); started = true; } else { ctx.lineTo(px, py); }
                            }
                            ctx.stroke();

                            // Inset axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(panelX, cy); ctx.lineTo(panelX + panelW, cy); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(cx, panelY); ctx.lineTo(cx, panelY + panelH); ctx.stroke();

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('y = ' + pt.x.toFixed(2) + 'cos x + ' + pt.y.toFixed(2) + 'sin x', panelX + panelW/2, panelY + panelH + 14);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that \\(y_1 = e^x\\) and \\(y_2 = e^{-x}\\) are both solutions of \\(y\'\' - y = 0\\). Then find the solution satisfying \\(y(0) = 2\\), \\(y\'(0) = 0\\).',
                    hint: 'For the IVP, write \\(y = c_1 e^x + c_2 e^{-x}\\) and impose the two initial conditions to get a 2x2 system for \\(c_1, c_2\\).',
                    solution: 'Check: \\((e^x)\'\' = e^x\\), so \\(y_1\'\' - y_1 = e^x - e^x = 0\\). Similarly for \\(y_2\\). For the IVP: \\(y(0) = c_1 + c_2 = 2\\) and \\(y\'(0) = c_1 - c_2 = 0\\). Adding: \\(2c_1 = 2\\), so \\(c_1 = c_2 = 1\\). Solution: \\(y = e^x + e^{-x} = 2\\cosh x\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: The Wronskian
        // ================================================================
        {
            id: 'sec-wronskian',
            title: 'The Wronskian',
            content: `
<h2>The Wronskian</h2>

<p>Superposition builds the general solution from two solutions. But how do we know if two solutions \\(y_1, y_2\\) are <em>linearly independent</em>? A pair of functions is linearly dependent if one is a constant multiple of the other; otherwise they are independent. The Wronskian provides an algebraic test.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Wronskian)</div>
    <div class="env-body">
        <p>Given two differentiable functions \\(y_1, y_2\\), their <strong>Wronskian</strong> is the determinant:</p>
        \\[W(y_1, y_2)(x) = \\det \\begin{pmatrix} y_1(x) & y_2(x) \\\\ y_1'(x) & y_2'(x) \\end{pmatrix} = y_1 y_2' - y_2 y_1'.\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 4.3 (Wronskian Independence Test)</div>
    <div class="env-body">
        <p>Let \\(y_1, y_2\\) be solutions of \\(y'' + p(x)\\,y' + q(x)\\,y = 0\\) on \\(I\\), where \\(p, q\\) are continuous. Then either:</p>
        <ul>
            <li>\\(W(y_1, y_2)(x) = 0\\) for <em>all</em> \\(x \\in I\\) (and \\(y_1, y_2\\) are linearly dependent), or</li>
            <li>\\(W(y_1, y_2)(x) \\ne 0\\) for <em>all</em> \\(x \\in I\\) (and \\(y_1, y_2\\) are linearly independent).</li>
        </ul>
        <p>In the latter case, \\(\\{y_1, y_2\\}\\) forms a <strong>fundamental set of solutions</strong>.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Wronskian of Trig Functions</div>
    <div class="env-body">
        <p>For \\(y_1 = \\cos x\\), \\(y_2 = \\sin x\\):</p>
        \\[W = \\cos x \\cdot \\cos x - \\sin x \\cdot (-\\sin x) = \\cos^2 x + \\sin^2 x = 1 \\ne 0.\\]
        <p>So \\(\\{\\cos x, \\sin x\\}\\) is a fundamental set.</p>
    </div>
</div>

<h3>Abel's Formula</h3>

<p>The Wronskian of two solutions satisfies a first-order ODE itself, leading to Abel's formula.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 4.4 (Abel's Formula)</div>
    <div class="env-body">
        <p>If \\(y_1, y_2\\) are solutions of \\(y'' + p(x)\\,y' + q(x)\\,y = 0\\) on \\(I\\), then</p>
        \\[W(x) = W(x_0)\\,\\exp\\!\\left(-\\int_{x_0}^x p(t)\\,dt\\right)\\]
        <p>for any \\(x_0 \\in I\\). In particular, \\(W' = -p(x)\\,W\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        <p>Differentiating \\(W = y_1 y_2' - y_2 y_1'\\):</p>
        \\[W' = y_1' y_2' + y_1 y_2'' - y_2' y_1' - y_2 y_1'' = y_1 y_2'' - y_2 y_1''.\\]
        <p>Since \\(y_1'' = -p y_1' - q y_1\\) and \\(y_2'' = -p y_2' - q y_2\\):</p>
        \\[W' = y_1(-p y_2' - q y_2) - y_2(-p y_1' - q y_1) = -p(y_1 y_2' - y_2 y_1') = -p(x) W.\\]
        <p>This is a separable ODE with solution \\(W(x) = W(x_0)e^{-\\int_{x_0}^x p(t)\\,dt}\\). \\(\\square\\)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-wronskian-demo"></div>
<div class="viz-placeholder" data-viz="viz-abel-formula"></div>
`,
            visualizations: [
                {
                    id: 'viz-wronskian-demo',
                    title: 'Wronskian: Visualizing Linear Independence',
                    description: 'Two functions are shown with their Wronskian W(x) = y\u2081y\u2082\u2032 \u2212 y\u2082y\u2081\u2032. When W \u2260 0 the functions are linearly independent (they cannot be scalar multiples of each other). Try the dependent pair to see W collapse to zero.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 380, originX: 80, originY: 210, scale: 45 });

                        var mode = 0; // 0: independent, 1: dependent
                        var btn1 = VizEngine.createButton(controls, 'Independent: cos x, sin x', function() { mode = 0; draw(); });
                        var btn2 = VizEngine.createButton(controls, 'Dependent: e^x, 2e^x', function() { mode = 1; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            var y1, dy1, y2, dy2, label1, label2;
                            if (mode === 0) {
                                y1 = function(x) { return Math.cos(x); };
                                dy1 = function(x) { return -Math.sin(x); };
                                y2 = function(x) { return Math.sin(x); };
                                dy2 = function(x) { return Math.cos(x); };
                                label1 = 'y\u2081 = cos x';
                                label2 = 'y\u2082 = sin x';
                            } else {
                                y1 = function(x) { return Math.exp(x); };
                                dy1 = function(x) { return Math.exp(x); };
                                y2 = function(x) { return 2 * Math.exp(x); };
                                dy2 = function(x) { return 2 * Math.exp(x); };
                                label1 = 'y\u2081 = e^x';
                                label2 = 'y\u2082 = 2e^x';
                            }

                            var W = function(x) { return y1(x) * dy2(x) - y2(x) * dy1(x); };

                            viz.drawFunction(y1, xMin, xMax, viz.colors.blue, 2);
                            viz.drawFunction(y2, xMin, xMax, viz.colors.teal, 2);
                            viz.drawFunction(W, xMin, xMax, viz.colors.orange, 2.5);

                            var ctx = viz.ctx;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';

                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText(label1, 8, 30);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText(label2, 8, 50);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('W(y\u2081,y\u2082)', 8, 70);

                            var wAtZero = W(0);
                            var independent = Math.abs(wAtZero) > 0.001;
                            ctx.fillStyle = independent ? viz.colors.green : viz.colors.red;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.fillText(independent ? 'Linearly INDEPENDENT (W \u2260 0)' : 'Linearly DEPENDENT (W \u2261 0)', 8, viz.height - 18);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-abel-formula',
                    title: "Abel's Formula: W' = \u2212p(x)W",
                    description: 'The Wronskian satisfies its own first-order ODE. Adjust the coefficient p to watch the Wronskian grow or decay exponentially according to W(x) = W(0)\u00b7exp(\u2212\u222bp(t)dt).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 360, originX: 80, originY: 240, scale: 45 });

                        var p0 = 0.5; // constant p
                        var W0 = 1.0;
                        VizEngine.createSlider(controls, 'p (constant)', -1.5, 1.5, p0, 0.05, function(v) { p0 = v; draw(); });
                        VizEngine.createSlider(controls, 'W(0)', 0.1, 3, W0, 0.1, function(v) { W0 = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = 0;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // W(x) = W0 * exp(-p0 * x)
                            viz.drawFunction(function(x) { return W0 * Math.exp(-p0 * x); }, xMin, xMax, viz.colors.orange, 2.5);

                            // Also draw -p(x)*W envelope reference
                            viz.drawFunction(function(x) { return -p0 * W0 * Math.exp(-p0 * x); }, xMin, xMax, viz.colors.purple + '88', 1.5, 200);

                            var ctx = viz.ctx;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('W(x) = ' + W0.toFixed(1) + ' \u00b7 exp(\u2212' + p0.toFixed(2) + ' x)', 8, 28);
                            ctx.fillStyle = viz.colors.purple;
                            ctx.fillText("W'(x) = \u2212p\u00b7W", 8, 48);
                            ctx.fillStyle = viz.colors.text;

                            var behavior = p0 > 0.01 ? 'decaying' : (p0 < -0.01 ? 'growing' : 'constant');
                            ctx.fillStyle = p0 > 0.01 ? viz.colors.teal : (p0 < -0.01 ? viz.colors.red : viz.colors.green);
                            ctx.fillText('Wronskian is ' + behavior + ' (p = ' + p0.toFixed(2) + ')', 8, viz.height - 20);

                            // X axis label
                            viz.screenText('x', viz.width - 18, viz.originY + 4, viz.colors.axis, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute \\(W(e^{2x}, e^{-3x})\\) and verify these two functions are linearly independent.',
                    hint: 'Apply the definition: \\(W = y_1 y_2\' - y_2 y_1\'\\).',
                    solution: '\\(y_1 = e^{2x}\\), \\(y_1\' = 2e^{2x}\\); \\(y_2 = e^{-3x}\\), \\(y_2\' = -3e^{-3x}\\). So \\(W = e^{2x}(-3e^{-3x}) - e^{-3x}(2e^{2x}) = -3e^{-x} - 2e^{-x} = -5e^{-x} \\ne 0\\). Linearly independent.'
                },
                {
                    question: 'For \\(y\'\' + 2y\' + y = 0\\), the two solutions are \\(y_1 = e^{-x}\\) and \\(y_2 = xe^{-x}\\). Compute \\(W(y_1, y_2)\\) and verify Abel\'s formula with \\(p = 2\\).',
                    hint: 'Abel\'s formula says \\(W(x) = W(0)e^{-\\int_0^x p\\,dt} = W(0)e^{-2x}\\). Check that your Wronskian matches this form.',
                    solution: '\\(y_1\' = -e^{-x}\\); \\(y_2 = xe^{-x}\\), \\(y_2\' = e^{-x} - xe^{-x}\\). \\(W = e^{-x}(e^{-x} - xe^{-x}) - xe^{-x}(-e^{-x}) = e^{-2x} - xe^{-2x} + xe^{-2x} = e^{-2x}\\). Abel\'s formula: \\(W(0) = 1\\), \\(W(x) = e^{-2x}\\). Confirmed.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Reduction of Order
        // ================================================================
        {
            id: 'sec-reduction',
            title: 'Reduction of Order',
            content: `
<h2>Reduction of Order</h2>

<p>If you know one solution \\(y_1\\) to a homogeneous second-order equation, you can find a second, linearly independent solution \\(y_2\\) by a technique called <strong>reduction of order</strong>. The key idea: guess \\(y_2 = v(x)\\,y_1(x)\\) and derive an equation for \\(v\\) that turns out to be first-order.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 4.5 (Reduction of Order)</div>
    <div class="env-body">
        <p>Given one solution \\(y_1 \\ne 0\\) of \\(y'' + p(x)\\,y' + q(x)\\,y = 0\\), a second linearly independent solution is</p>
        \\[y_2 = y_1 \\int \\frac{e^{-\\int p\\,dx}}{y_1^2}\\,dx.\\]
    </div>
</div>

<h3>Derivation</h3>

<p>Let \\(y_2 = v(x)y_1(x)\\). Then:</p>
\\[y_2' = v'y_1 + vy_1', \\quad y_2'' = v''y_1 + 2v'y_1' + vy_1''.\\]

<p>Substituting into \\(y_2'' + p y_2' + q y_2 = 0\\):</p>
\\[v''y_1 + 2v'y_1' + vy_1'' + p(v'y_1 + vy_1') + qvy_1 = 0.\\]

<p>Grouping by \\(v\\) and \\(v'\\):</p>
\\[v''y_1 + v'(2y_1' + py_1) + v(y_1'' + py_1' + qy_1) = 0.\\]

<p>The last term vanishes because \\(y_1\\) solves the equation. Setting \\(w = v'\\), we get the first-order linear equation:</p>
\\[w' + \\left(\\frac{2y_1'}{y_1} + p\\right)w = 0.\\]

<p>This separable equation yields \\(w = e^{-\\int p\\,dx}/y_1^2\\), and integrating gives \\(v\\), hence \\(y_2 = vy_1\\).</p>

<div class="env-block example">
    <div class="env-title">Example: Find a Second Solution to \\(y\'\' - y = 0\\)</div>
    <div class="env-body">
        <p>We know \\(y_1 = e^x\\). Here \\(p = 0\\), so:</p>
        \\[y_2 = e^x \\int \\frac{e^0}{(e^x)^2}\\,dx = e^x \\int e^{-2x}\\,dx = e^x \\cdot \\left(-\\tfrac{1}{2}e^{-2x}\\right) = -\\tfrac{1}{2}e^{-x}.\\]
        <p>Dropping the constant factor: \\(y_2 = e^{-x}\\). The Wronskian \\(W(e^x, e^{-x}) = -2 \\ne 0\\), confirming independence.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Repeated Root Case</div>
    <div class="env-body">
        <p>For \\(y\'\' + 2y\' + y = 0\\), the characteristic equation \\((r+1)^2 = 0\\) gives only \\(y_1 = e^{-x}\\). Reduction of order with \\(p = 2\\):</p>
        \\[y_2 = e^{-x} \\int \\frac{e^{-2x}}{e^{-2x}}\\,dx = e^{-x} \\int 1\\,dx = x e^{-x}.\\]
        <p>This confirms the general solution \\(y = (c_1 + c_2 x)e^{-x}\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-reduction-order"></div>
`,
            visualizations: [
                {
                    id: 'viz-reduction-order',
                    title: 'Reduction of Order: From One Solution to Two',
                    description: 'Given y\u2081 = e\u207bx (the known solution), watch the substitution y\u2082 = v(x)y\u2081 unfold. The animation shows w = v\u2032 decaying as a first-order ODE, then v is obtained by integration, giving y\u2082 = xe\u207bx.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 380, originX: 80, originY: 220, scale: 50 });

                        var stage = 0; // 0: y1, 1: w=v', 2: v, 3: y2
                        var labels = ['Step 1: Known solution y\u2081 = e\u207bx', 'Step 2: Solve w\u2032 + 2w = 0 \u2192 w = e\u207b2x', 'Step 3: Integrate v = \u222bw dx = \u2212\u00bde\u207b2x', 'Step 4: y\u2082 = v\u00b7y\u2081 = xe\u207bx (simplified)'];
                        var colors = [viz.colors.blue, viz.colors.teal, viz.colors.purple, viz.colors.orange];

                        var fns = [
                            function(x) { return Math.exp(-x); },
                            function(x) { return Math.exp(-2*x); },
                            function(x) { return -0.5 * Math.exp(-2*x); },
                            function(x) { return x * Math.exp(-x); }
                        ];
                        var fnLabels = ['y\u2081 = e\u207bx', 'w = e\u207b2x', 'v = \u2212\u00bde\u207b2x', 'y\u2082 = xe\u207bx'];

                        var prevBtn = VizEngine.createButton(controls, '\u2190 Previous', function() { if (stage > 0) { stage--; draw(); } });
                        var nextBtn = VizEngine.createButton(controls, 'Next \u2192', function() { if (stage < 3) { stage++; draw(); } });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = 0;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // Draw all previous stages faded
                            for (var s = 0; s < stage; s++) {
                                viz.drawFunction(fns[s], xMin, xMax, colors[s] + '33', 1.5);
                            }
                            // Draw current stage bright
                            viz.drawFunction(fns[stage], xMin, xMax, colors[stage], 2.5);

                            var ctx = viz.ctx;

                            // Stage label
                            ctx.fillStyle = colors[stage];
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText(labels[stage], 8, 24);

                            // Function labels for all drawn
                            for (var s2 = 0; s2 <= stage; s2++) {
                                ctx.fillStyle = s2 === stage ? colors[s2] : colors[s2] + '55';
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.fillText(fnLabels[s2], 8, 48 + s2 * 16);
                            }

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('Stage ' + (stage + 1) + ' of 4', viz.width - 80, 20);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Given that \\(y_1 = x\\) is a solution of \\(x^2 y\'\' - xy\' + y = 0\\) (i.e., \\(y\'\' - (1/x)y\' + (1/x^2)y = 0\\)), use reduction of order to find a second linearly independent solution.',
                    hint: 'Identify \\(p(x) = -1/x\\). The formula gives \\(y_2 = x\\int e^{\\int (1/x)dx}/x^2\\,dx = x\\int (1/x)\\,dx\\).',
                    solution: 'With \\(y_1 = x\\) and \\(p(x) = -1/x\\): \\(e^{-\\int p\\,dx} = e^{\\int (1/x)dx} = e^{\\ln x} = x\\). So \\(y_2 = x\\int x/x^2\\,dx = x\\int (1/x)\\,dx = x\\ln|x|\\). Check: \\(W(x, x\\ln x) = x(\\ln x + 1) - x\\ln x = x \\ne 0\\). Linearly independent.'
                },
                {
                    question: 'For \\(y\'\' - 4y = 0\\), one solution is \\(y_1 = e^{2x}\\). Use reduction of order (with \\(p = 0\\)) to find \\(y_2\\), and write the general solution.',
                    hint: 'With \\(p = 0\\), the formula gives \\(y_2 = e^{2x}\\int e^{-4x}\\,dx\\).',
                    solution: '\\(y_2 = e^{2x}\\int e^{-4x}\\,dx = e^{2x}(-\\frac{1}{4}e^{-4x}) = -\\frac{1}{4}e^{-2x}\\). Simplifying by dropping the constant factor: \\(y_2 = e^{-2x}\\). General solution: \\(y = c_1 e^{2x} + c_2 e^{-2x}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Nonhomogeneous Equations
        // ================================================================
        {
            id: 'sec-nonhomogeneous',
            title: 'Nonhomogeneous Equations',
            content: `
<h2>Nonhomogeneous Equations</h2>

<p>The full equation is:</p>
\\[y'' + p(x)\\,y' + q(x)\\,y = g(x),\\]
where \\(g(x) \\not\\equiv 0\\) is the <strong>forcing function</strong>. We need to account for both the intrinsic behavior of the system (the homogeneous part) and the external forcing.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 4.6 (Structure of the General Solution)</div>
    <div class="env-body">
        <p>Let \\(y_p\\) be any particular solution of the nonhomogeneous equation. Then the general solution is:</p>
        \\[y = y_p + c_1 y_1 + c_2 y_2,\\]
        <p>where \\(\\{y_1, y_2\\}\\) is any fundamental set of solutions of the associated homogeneous equation and \\(c_1, c_2\\) are arbitrary constants.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>If \\(y\\) is any solution of the nonhomogeneous equation, then \\(y - y_p\\) satisfies:</p>
        \\[L[y - y_p] = L[y] - L[y_p] = g - g = 0.\\]
        <p>So \\(y - y_p\\) is a solution of the homogeneous equation, hence \\(y - y_p = c_1 y_1 + c_2 y_2\\), giving \\(y = y_p + c_1 y_1 + c_2 y_2\\). \\(\\square\\)</p>
    </div>
</div>

<h3>Finding Particular Solutions</h3>

<p>Two main methods exist for finding \\(y_p\\):</p>

<p><strong>Method of Undetermined Coefficients.</strong> When \\(g(x)\\) is a polynomial, exponential, sine, cosine, or product thereof, guess the form of \\(y_p\\) with unknown coefficients and substitute to determine them.</p>

<div class="env-block example">
    <div class="env-title">Example: Undetermined Coefficients</div>
    <div class="env-body">
        <p>Solve \\(y\'\' + y = 3\\sin 2x\\).</p>
        <p>Homogeneous solution: \\(y_h = c_1\\cos x + c_2\\sin x\\).</p>
        <p>Guess \\(y_p = A\\cos 2x + B\\sin 2x\\). Then \\(y_p\'\' = -4A\\cos 2x - 4B\\sin 2x\\).</p>
        <p>Substituting: \\((-4A + A)\\cos 2x + (-4B + B)\\sin 2x = 3\\sin 2x\\), so \\(-3A = 0\\) and \\(-3B = 3\\). Hence \\(A = 0\\), \\(B = -1\\) and \\(y_p = -\\sin 2x\\).</p>
        <p>General solution: \\(y = -\\sin 2x + c_1\\cos x + c_2\\sin x\\).</p>
    </div>
</div>

<p><strong>Variation of Parameters.</strong> A general method that works for any continuous \\(g(x)\\), at the cost of requiring two integrations.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 4.7 (Variation of Parameters)</div>
    <div class="env-body">
        <p>Given fundamental solutions \\(y_1, y_2\\) with Wronskian \\(W\\), a particular solution is:</p>
        \\[y_p = -y_1 \\int \\frac{y_2\\,g}{W}\\,dx + y_2 \\int \\frac{y_1\\,g}{W}\\,dx.\\]
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-particular-general"></div>
`,
            visualizations: [
                {
                    id: 'viz-particular-general',
                    title: 'Decomposition: y = y\u209a + y\u2095',
                    description: 'For y\'\' + y = cos(2x), the general solution is the sum of a particular solution and a homogeneous solution. Sliders adjust c\u2081, c\u2082. Watch how the homogeneous part shifts the particular solution without changing its shape.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 380, originX: 80, originY: 210, scale: 45 });

                        // y'' + y = cos(2x)
                        // y_p = -cos(2x)/3
                        // y_h = c1 cos(x) + c2 sin(x)
                        var c1 = 0.5, c2 = 0.3;
                        VizEngine.createSlider(controls, 'c\u2081', -2, 2, c1, 0.05, function(v) { c1 = v; draw(); });
                        VizEngine.createSlider(controls, 'c\u2082', -2, 2, c2, 0.05, function(v) { c2 = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            var yp = function(x) { return -Math.cos(2*x) / 3; };
                            var yh = function(x) { return c1 * Math.cos(x) + c2 * Math.sin(x); };
                            var y  = function(x) { return yp(x) + yh(x); };

                            // Shade between y_p and y
                            viz.shadeBetween(yp, y, xMin, xMax, viz.colors.teal + '22');

                            viz.drawFunction(yp, xMin, xMax, viz.colors.orange, 2, 300);
                            viz.drawFunction(yh, xMin, xMax, viz.colors.teal, 2, 300);
                            viz.drawFunction(y, xMin, xMax, viz.colors.white, 2.5, 300);

                            var ctx = viz.ctx;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('y\u209a = \u2212\u2153cos(2x)  [particular]', 8, 28);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('y\u2095 = ' + c1.toFixed(2) + 'cos x + ' + c2.toFixed(2) + 'sin x  [homogeneous]', 8, 48);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('y = y\u209a + y\u2095  [general solution]', 8, 68);

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('Equation: y\'\' + y = cos(2x)', 8, viz.height - 18);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the general solution of \\(y\'\' + 4y = 8x^2\\).',
                    hint: 'The homogeneous solution is \\(c_1\\cos 2x + c_2\\sin 2x\\). For \\(y_p\\), try \\(y_p = Ax^2 + Bx + C\\) (undetermined coefficients).',
                    solution: 'Guess \\(y_p = Ax^2 + Bx + C\\). Then \\(y_p\'\' = 2A\\). Substituting: \\(2A + 4(Ax^2 + Bx + C) = 8x^2\\). Matching coefficients: \\(4A = 8 \\Rightarrow A = 2\\); \\(4B = 0 \\Rightarrow B = 0\\); \\(2A + 4C = 0 \\Rightarrow C = -1\\). So \\(y_p = 2x^2 - 1\\) and \\(y = 2x^2 - 1 + c_1\\cos 2x + c_2\\sin 2x\\).'
                },
                {
                    question: 'Use variation of parameters to find a particular solution of \\(y\'\' + y = \\sec x\\).',
                    hint: 'The fundamental solutions are \\(y_1 = \\cos x\\), \\(y_2 = \\sin x\\), \\(W = 1\\). Compute \\(-\\cos x\\int \\sin x\\sec x\\,dx + \\sin x\\int \\cos x\\sec x\\,dx\\).',
                    solution: '\\(W = 1\\). \\(y_p = -\\cos x\\int \\sin x/\\cos x\\,dx + \\sin x\\int 1\\,dx = -\\cos x\\cdot(-\\ln|\\cos x|) + \\sin x \\cdot x = \\cos x\\ln|\\cos x| + x\\sin x\\).'
                },
                {
                    question: 'Solve \\(y\'\' - 3y\' + 2y = e^{3x}\\) with \\(y(0) = 0\\), \\(y\'(0) = 1\\).',
                    hint: 'Homogeneous solution: \\(c_1 e^x + c_2 e^{2x}\\). For \\(y_p\\), try \\(Ae^{3x}\\) (3 is not a characteristic root).',
                    solution: 'Guess \\(y_p = Ae^{3x}\\): \\(9A - 9A + 2A = 1 \\Rightarrow 2A = 1 \\Rightarrow A = 1/2\\). General solution: \\(y = \\frac{1}{2}e^{3x} + c_1 e^x + c_2 e^{2x}\\). ICs: \\(y(0) = 1/2 + c_1 + c_2 = 0\\) and \\(y\'(0) = 3/2 + c_1 + 2c_2 = 1\\). Subtracting: \\(c_2 = 1 - 3/2 = -1/2\\), \\(c_1 = -1/2 - c_2 = 0\\). Solution: \\(y = \\frac{1}{2}e^{3x} - \\frac{1}{2}e^{2x}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Looking Ahead',
            content: `
<h2>Looking Ahead: From Second-Order to Higher-Order</h2>

<p>The theory of this chapter extends cleanly to \\(n\\)th-order linear equations:</p>
\\[y^{(n)} + p_{n-1}(x)\\,y^{(n-1)} + \\cdots + p_1(x)\\,y' + p_0(x)\\,y = g(x).\\]

<p>The solution space of the homogeneous equation is now \\(n\\)-dimensional, requiring \\(n\\) linearly independent solutions to form a fundamental set. The Wronskian becomes an \\(n \\times n\\) determinant. Abel's formula still holds: \\(W' = -p_{n-1}(x)\\,W\\).</p>

<h3>Constant Coefficient Higher-Order Equations</h3>

<p>The characteristic equation becomes degree-\\(n\\). Each real root \\(r\\) of multiplicity \\(m\\) contributes solutions \\(e^{rx}, xe^{rx}, \\ldots, x^{m-1}e^{rx}\\). Complex conjugate pairs \\(\\alpha \\pm \\beta i\\) each contribute:</p>
\\[e^{\\alpha x}\\cos\\beta x, \\quad e^{\\alpha x}\\sin\\beta x.\\]

<h3>What Comes Next</h3>

<div class="env-block intuition">
    <div class="env-title">Three Major Directions</div>
    <div class="env-body">
        <ul>
            <li><strong>Constant-coefficient methods</strong>: Undetermined coefficients in full generality, operator notation \\(D^n + \\cdots\\), the annihilator method. These are direct consequences of the superposition structure here.</li>
            <li><strong>Variable-coefficient equations</strong>: Euler-Cauchy equations (\\(x^2 y'' + \\alpha xy' + \\beta y = 0\\)) admit power-type solutions. Series methods (Frobenius) handle singular points. Bessel's and Legendre's equations arise this way.</li>
            <li><strong>Systems of first-order equations</strong>: Any \\(n\\)th-order equation converts to a system \\(\\mathbf{y}' = A\\mathbf{y}\\). Eigenvalues of \\(A\\) give characteristic roots. The Wronskian becomes the determinant of the fundamental matrix. This connects ODE theory to linear algebra in its full form.</li>
        </ul>
    </div>
</div>

<h3>Core Ideas to Carry Forward</h3>

<p>The three pillars of this chapter reappear everywhere in differential equations:</p>

<ol>
    <li><strong>Linearity</strong> means superposition: the set of homogeneous solutions is a vector space.</li>
    <li><strong>The Wronskian</strong> is the coordinate-free test for independence; Abel's formula ties it to the leading coefficient \\(p(x)\\).</li>
    <li><strong>Particular + homogeneous = general</strong>: the inhomogeneous solution set is a coset of the homogeneous solution space.</li>
</ol>

<p>These are not tricks for second-order equations. They are consequences of linearity, and they hold in every linear context: PDEs, integral equations, functional analysis. The ODE setting is the cleanest place to see them for the first time.</p>

<div class="env-block remark">
    <div class="env-title">Connection to Linear Algebra</div>
    <div class="env-body">
        <p>You may recognize the structure: \\(y = y_p + y_h\\) is exactly the statement that the solution to a linear system \\(Ax = b\\) is a particular solution plus any element of the null space of \\(A\\). The Wronskian test for linear independence mirrors the determinant test for matrix column independence. This is not coincidence: linear operators and matrices obey the same abstract algebra.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'The equation \\(y^{(4)} - y = 0\\) has characteristic equation \\(r^4 - 1 = 0\\). Find all four roots and write the general solution.',
                    hint: 'Factor: \\(r^4 - 1 = (r^2 - 1)(r^2 + 1) = (r-1)(r+1)(r-i)(r+i)\\).',
                    solution: 'Roots: \\(r = 1, -1, i, -i\\). Real roots \\(\\pm 1\\) give \\(e^x, e^{-x}\\). Complex roots \\(\\pm i\\) (with \\(\\alpha = 0\\), \\(\\beta = 1\\)) give \\(\\cos x, \\sin x\\). General solution: \\(y = c_1 e^x + c_2 e^{-x} + c_3\\cos x + c_4\\sin x\\).'
                },
                {
                    question: 'Convert the second-order equation \\(y\'\' + p(x)y\' + q(x)y = 0\\) to a first-order system \\(\\mathbf{u}\' = A(x)\\mathbf{u}\\) by setting \\(u_1 = y\\), \\(u_2 = y\'\\). What is the matrix \\(A(x)\\)? What does its determinant equal?',
                    hint: 'Write \\(u_1\' = u_2\\) and \\(u_2\' = -q u_1 - p u_2\\). Collect into \\(\\mathbf{u}\' = A\\mathbf{u}\\).',
                    solution: '\\(A(x) = \\begin{pmatrix} 0 & 1 \\\\ -q(x) & -p(x) \\end{pmatrix}\\). The determinant is \\(\\det A = 0 \\cdot (-p) - 1 \\cdot (-q) = q(x)\\). The trace is \\(-p(x)\\). Abel\'s formula \\(W\' = -p(x)W\\) follows from Liouville\'s formula \\(W\' = \\mathrm{tr}(A)\\,W\\).'
                }
            ]
        }
    ]
});
