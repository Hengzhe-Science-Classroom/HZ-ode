window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch00',
    number: 0,
    title: 'What Is a Differential Equation?',
    subtitle: 'Equations that describe change',
    sections: [
        // ================================================================
        // SECTION 1: The Language of Change
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'The Language of Change',
            content: `
<h2>The Language of Change</h2>

<div class="env-block intuition">
    <div class="env-title">Why Differential Equations?</div>
    <div class="env-body">
        <p>Most equations in algebra describe a <em>state</em>: "\\(x = 3\\)" or "\\(y = 2x + 1\\)." But the world is not static. Populations grow. Objects fall. Radioactive atoms decay. Heat dissipates. The mathematical language for describing <em>how things change</em> is the differential equation.</p>
    </div>
</div>

<p>A <strong>differential equation</strong> is an equation that involves an unknown function together with one or more of its derivatives. Instead of asking "what is the value of \\(y\\)?", we ask "what function \\(y(t)\\) satisfies this relationship between \\(y\\) and its own rate of change?"</p>

<h3>Three Motivating Examples</h3>

<h4>1. Population Growth</h4>
<p>Suppose a bacterial colony grows at a rate proportional to its current size. If \\(P(t)\\) is the population at time \\(t\\), then</p>
\\[\\frac{dP}{dt} = rP,\\]
<p>where \\(r > 0\\) is the growth rate constant. This says: the rate of change of population is proportional to the population itself. The solution is exponential: \\(P(t) = P_0 e^{rt}\\).</p>

<h4>2. Newton's Law of Cooling</h4>
<p>A hot object placed in a cooler environment loses heat at a rate proportional to the temperature difference between object and surroundings. If \\(T(t)\\) is the object's temperature and \\(T_a\\) is the ambient temperature:</p>
\\[\\frac{dT}{dt} = -k(T - T_a), \\quad k > 0.\\]
<p>The negative sign ensures cooling: when \\(T > T_a\\), the derivative is negative, so \\(T\\) decreases.</p>

<h4>3. Radioactive Decay</h4>
<p>Radioactive atoms decay spontaneously. The decay rate is proportional to the number of atoms present:</p>
\\[\\frac{dN}{dt} = -\\lambda N,\\]
<p>where \\(\\lambda > 0\\) is the decay constant. The half-life \\(t_{1/2} = \\ln(2)/\\lambda\\) is the time for half the atoms to decay.</p>

<div class="env-block remark">
    <div class="env-title">What Makes These Equations Powerful?</div>
    <div class="env-body">
        <p>In each example, we described a <em>local</em> rule — what happens at each instant — and the differential equation encodes that rule. Solving the equation reveals the <em>global</em> behavior over all time. This local-to-global passage is the central miracle of calculus applied to dynamics.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-population-growth"></div>
`,
            visualizations: [
                {
                    id: 'viz-population-growth',
                    title: 'Exponential Growth and Decay: dP/dt = rP',
                    description: 'Adjust the growth rate r and initial population P\u2080. Positive r gives exponential growth; negative r gives exponential decay. This is the simplest first-order ODE.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 60, originY: 300, scale: 50
                        });

                        var r = 0.5;
                        var P0 = 1.0;

                        VizEngine.createSlider(controls, 'r (growth rate)', -2.0, 2.0, r, 0.1, function(v) {
                            r = v; draw();
                        });
                        VizEngine.createSlider(controls, 'P\u2080 (initial)', 0.1, 3.0, P0, 0.1, function(v) {
                            P0 = v; draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var tMax = (viz.width - viz.originX) / viz.scale;

                            // Draw exact solution P(t) = P0 * e^(r*t)
                            var col = r >= 0 ? viz.colors.teal : viz.colors.orange;
                            viz.drawFunction(function(t) {
                                return P0 * Math.exp(r * t);
                            }, 0, tMax, col, 2.5, 400);

                            // Label axes
                            viz.screenText('t', viz.width - 18, viz.originY - 4, viz.colors.text, 12);
                            viz.screenText('P', viz.originX + 6, 14, viz.colors.text, 12);

                            // Equation label
                            var eqLabel = 'dP/dt = ' + r.toFixed(1) + 'P,  P(0) = ' + P0.toFixed(1);
                            viz.screenText(eqLabel, viz.width / 2 + 40, 22, viz.colors.white, 13);

                            var solLabel = r >= 0
                                ? 'P(t) = ' + P0.toFixed(1) + ' e^(' + r.toFixed(1) + 't)  [growth]'
                                : 'P(t) = ' + P0.toFixed(1) + ' e^(' + r.toFixed(1) + 't)  [decay]';
                            viz.screenText(solLabel, viz.width / 2 + 40, 40, col, 12);

                            // Mark initial condition
                            viz.drawPoint(0, P0, viz.colors.white, null, 5);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A bacterial culture has 1000 cells at \\(t = 0\\) and doubles every 2 hours. Write an ODE for \\(P(t)\\) and find the growth rate \\(r\\).',
                    hint: 'If the population doubles every \\(T\\) hours, then \\(P(T) = 2P_0\\). Use \\(P(t) = P_0 e^{rt}\\) to find \\(r\\).',
                    solution: 'The ODE is \\(dP/dt = rP\\). Since \\(P(2) = 2P_0 = P_0 e^{2r}\\), we get \\(e^{2r} = 2\\), so \\(r = \\ln(2)/2 \\approx 0.347\\) per hour.'
                },
                {
                    question: 'Newton\'s law of cooling: a cup of coffee at \\(90^\\circ\\text{C}\\) sits in a \\(20^\\circ\\text{C}\\) room. Write the ODE. If \\(k = 0.1\\) per minute, what is \\(T(10)\\)?',
                    hint: 'Substitute into \\(T(t) = T_a + (T_0 - T_a)e^{-kt}\\) with \\(T_0 = 90\\), \\(T_a = 20\\).',
                    solution: 'The ODE is \\(dT/dt = -0.1(T - 20)\\). The solution is \\(T(t) = 20 + 70e^{-0.1t}\\). At \\(t = 10\\): \\(T(10) = 20 + 70e^{-1} \\approx 20 + 25.75 \\approx 45.75^\\circ\\text{C}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Classification of ODEs
        // ================================================================
        {
            id: 'sec-classification',
            title: 'Classification of ODEs',
            content: `
<h2>Classification of ODEs</h2>

<div class="env-block intuition">
    <div class="env-title">Why Classify?</div>
    <div class="env-body">
        <p>Not all differential equations are equally tractable. Some have closed-form solutions; others require numerical methods. Classification tells us which tools apply. An ODE's <em>order</em> tells us how high the derivatives go; its <em>linearity</em> tells us whether superposition holds; its <em>autonomy</em> tells us whether time enters explicitly.</p>
    </div>
</div>

<h3>Order</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Order)</div>
    <div class="env-body">
        <p>The <strong>order</strong> of a differential equation is the order of the highest derivative appearing in the equation.</p>
    </div>
</div>

<p>Examples:</p>
<ul>
    <li>\\(y' = ky\\) — first order (highest derivative: \\(y'\\))</li>
    <li>\\(y'' + 4y = 0\\) — second order (highest derivative: \\(y''\\))</li>
    <li>\\(y''' - y'' + y' = e^t\\) — third order</li>
</ul>

<p>Most equations arising in applications are first or second order. Second-order equations govern oscillations, springs, circuits, and orbital mechanics.</p>

<h3>Linearity</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Linear ODE)</div>
    <div class="env-body">
        <p>An \\(n\\)-th order ODE is <strong>linear</strong> if it has the form</p>
        \\[a_n(t)y^{(n)} + a_{n-1}(t)y^{(n-1)} + \\cdots + a_1(t)y' + a_0(t)y = g(t),\\]
        <p>where the coefficients \\(a_k(t)\\) and forcing \\(g(t)\\) depend only on \\(t\\), not on \\(y\\) or its derivatives. If \\(g(t) = 0\\), the equation is <strong>homogeneous</strong>; otherwise it is <strong>nonhomogeneous</strong>.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Linear vs. Nonlinear</div>
    <div class="env-body">
        <table style="width:100%;border-collapse:collapse;">
            <tr><th style="text-align:left;padding:4px 8px;color:#58a6ff;">Equation</th><th style="text-align:left;padding:4px 8px;color:#58a6ff;">Classification</th><th style="text-align:left;padding:4px 8px;color:#58a6ff;">Reason</th></tr>
            <tr><td style="padding:4px 8px;">\\(y' + 3y = e^t\\)</td><td style="padding:4px 8px;color:#3fb9a0;">Linear</td><td style="padding:4px 8px;">\\(y\\) appears to power 1</td></tr>
            <tr><td style="padding:4px 8px;">\\(y' = y^2\\)</td><td style="padding:4px 8px;color:#f0883e;">Nonlinear</td><td style="padding:4px 8px;">\\(y^2\\) term</td></tr>
            <tr><td style="padding:4px 8px;">\\(y'' + \\sin(y) = 0\\)</td><td style="padding:4px 8px;color:#f0883e;">Nonlinear</td><td style="padding:4px 8px;">\\(\\sin(y)\\) is nonlinear in \\(y\\)</td></tr>
            <tr><td style="padding:4px 8px;">\\(t^2 y'' - ty' + y = 0\\)</td><td style="padding:4px 8px;color:#3fb9a0;">Linear</td><td style="padding:4px 8px;">Coefficients depend on \\(t\\), not \\(y\\)</td></tr>
        </table>
    </div>
</div>

<h3>Autonomy</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Autonomous ODE)</div>
    <div class="env-body">
        <p>A first-order ODE \\(y' = f(x, y)\\) is <strong>autonomous</strong> if \\(f\\) does not explicitly depend on \\(x\\): that is, \\(y' = f(y)\\). Autonomous systems are translation-invariant in time — shifting a solution left or right in \\(x\\) gives another solution.</p>
    </div>
</div>

<p>Examples: \\(y' = r y(1 - y/K)\\) (logistic) is autonomous. \\(y' = ty\\) is not autonomous because \\(t\\) appears explicitly.</p>

<div class="viz-placeholder" data-viz="viz-classification-gallery"></div>
`,
            visualizations: [
                {
                    id: 'viz-classification-gallery',
                    title: 'ODE Classification Gallery',
                    description: 'Browse common ODEs and see their classification. Select an equation to highlight its order, linearity, and autonomy.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 0, originY: 0, scale: 1
                        });

                        var equations = [
                            { eq: "y' = ky", order: 1, linear: true, auto: true, name: 'Exponential growth' },
                            { eq: "y' = ky(1-y/K)", order: 1, linear: false, auto: true, name: 'Logistic growth' },
                            { eq: "y'' + \u03c9\u00b2y = 0", order: 2, linear: true, auto: true, name: 'Simple harmonic oscillator' },
                            { eq: "y'' + \u03b3y' + \u03c9\u00b2y = F\u2080cos(\u03c9t)", order: 2, linear: true, auto: false, name: 'Forced damped oscillator' },
                            { eq: "y'' + sin(y) = 0", order: 2, linear: false, auto: true, name: 'Nonlinear pendulum' },
                            { eq: "y' = y\u00b2 - t", order: 1, linear: false, auto: false, name: 'Riccati equation' },
                            { eq: "y' + p(t)y = q(t)", order: 1, linear: true, auto: false, name: 'First-order linear' },
                            { eq: "y''' - y'' + y' = e\u1d57", order: 3, linear: true, auto: false, name: 'Third-order linear' }
                        ];

                        var selected = 0;

                        // Build button row
                        var btnWrap = document.createElement('div');
                        btnWrap.style.cssText = 'display:flex;flex-wrap:wrap;gap:5px;margin-bottom:6px;';
                        equations.forEach(function(eq, i) {
                            var btn = document.createElement('button');
                            btn.textContent = 'Eq ' + (i + 1);
                            btn.title = eq.name;
                            btn.style.cssText = 'padding:3px 9px;border:1px solid #30363d;border-radius:4px;background:#1a1a40;color:#c9d1d9;font-size:0.75rem;cursor:pointer;';
                            btn.addEventListener('click', function() { selected = i; draw(); });
                            btnWrap.appendChild(btn);
                        });
                        controls.appendChild(btnWrap);

                        function badge(label, color) {
                            return { label: label, color: color };
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var eq = equations[selected];

                            // Large equation display
                            viz.screenText(eq.eq, viz.width / 2, 55, viz.colors.white, 22);
                            viz.screenText(eq.name, viz.width / 2, 88, viz.colors.text, 13);

                            // Classification badges
                            var badges = [
                                badge('Order ' + eq.order, viz.colors.blue),
                                badge(eq.linear ? 'Linear' : 'Nonlinear', eq.linear ? viz.colors.teal : viz.colors.orange),
                                badge(eq.auto ? 'Autonomous' : 'Non-autonomous', eq.auto ? viz.colors.green : viz.colors.purple)
                            ];

                            var bx = 60;
                            badges.forEach(function(b) {
                                ctx.fillStyle = b.color + '33';
                                ctx.strokeStyle = b.color;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.roundRect(bx, 112, 140, 30, 6);
                                ctx.fill();
                                ctx.stroke();
                                ctx.fillStyle = b.color;
                                ctx.font = 'bold 13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'middle';
                                ctx.fillText(b.label, bx + 70, 127);
                                bx += 150;
                            });

                            // Description rows
                            var descs = [
                                ['Order', 'Highest derivative is ' + eq.order + (eq.order === 1 ? 'st' : eq.order === 2 ? 'nd' : eq.order === 3 ? 'rd' : 'th') + ' order'],
                                ['Linear?', eq.linear ? 'Yes: no products or nonlinear functions of y' : 'No: y appears nonlinearly'],
                                ['Autonomous?', eq.auto ? 'Yes: t does not appear explicitly' : 'No: t appears explicitly']
                            ];

                            var ty = 164;
                            descs.forEach(function(d) {
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = 'bold 12px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.textBaseline = 'top';
                                ctx.fillText(d[0] + ':', 40, ty);
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillStyle = viz.colors.white;
                                ctx.fillText(d[1], 130, ty);
                                ty += 22;
                            });

                            // Equation index
                            viz.screenText('Equation ' + (selected + 1) + ' of ' + equations.length + '  \u2014  click buttons to explore', viz.width / 2, viz.height - 16, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Classify each ODE by order, linearity, and autonomy: (a) \\(y\' = e^y\\),  (b) \\(t y\'\' + y = 0\\),  (c) \\((y\')^2 + y = 0\\).',
                    hint: 'Nonlinearity: does \\(y\\) or its derivatives appear to a power other than 1, inside a nonlinear function, or multiplied together?',
                    solution: '(a) First-order, nonlinear (\\(e^y\\) is nonlinear in \\(y\\)), autonomous. (b) Second-order, linear (coefficients depend on \\(t\\) but not \\(y\\)), non-autonomous. (c) First-order, nonlinear (\\((y\')^2\\) is a nonlinear function of the derivative), autonomous.'
                },
                {
                    question: 'Why is \\(y\' = f(y)\\) called autonomous? Give a geometric explanation using direction fields.',
                    hint: 'In a direction field, the slope at each point depends on what information?',
                    solution: 'Autonomous means the slope \\(f(y)\\) depends only on \\(y\\), not on \\(t\\). In a direction field, this means all points on the horizontal line \\(y = c\\) have the same slope \\(f(c)\\). The direction field has a repeating horizontal structure: translate any solution curve horizontally and it remains a valid solution.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Solutions and Initial Conditions
        // ================================================================
        {
            id: 'sec-solutions',
            title: 'Solutions and Initial Conditions',
            content: `
<h2>Solutions and Initial Conditions</h2>

<div class="env-block intuition">
    <div class="env-title">What Does "Solving" Mean?</div>
    <div class="env-body">
        <p>Solving an ODE means finding a function — not a number — that makes the equation true. The equation \\(y' = y\\) has infinitely many solutions: \\(Ce^t\\) for any constant \\(C\\). To pin down a unique solution, we need an <em>initial condition</em> specifying the value of the solution at a particular point.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Solution)</div>
    <div class="env-body">
        <p>A function \\(y = \\phi(t)\\) is a <strong>solution</strong> of the ODE \\(F(t, y, y', \\ldots, y^{(n)}) = 0\\) on an interval \\(I\\) if \\(\\phi\\) is \\(n\\)-times differentiable on \\(I\\) and substituting \\(\\phi\\) and its derivatives makes the equation an identity for all \\(t \\in I\\).</p>
    </div>
</div>

<h3>General and Particular Solutions</h3>

<p>The <strong>general solution</strong> of an \\(n\\)-th order ODE contains \\(n\\) arbitrary constants. A <strong>particular solution</strong> is obtained by specifying all \\(n\\) constants — typically by imposing initial or boundary conditions.</p>

<div class="env-block example">
    <div class="env-title">Example: General vs. Particular Solution</div>
    <div class="env-body">
        <p>For \\(y'' + y = 0\\), the general solution is \\(y = C_1 \\cos t + C_2 \\sin t\\) (two constants for a second-order ODE). With initial conditions \\(y(0) = 1\\), \\(y'(0) = 0\\), we get \\(C_1 = 1\\) and \\(C_2 = 0\\), giving the particular solution \\(y = \\cos t\\).</p>
    </div>
</div>

<h3>Initial Value Problems</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Initial Value Problem)</div>
    <div class="env-body">
        <p>An <strong>initial value problem (IVP)</strong> for a first-order ODE consists of the ODE together with an initial condition:
        \\[y' = f(t, y), \\quad y(t_0) = y_0.\\]
        For an \\(n\\)-th order ODE, we need \\(n\\) initial conditions: \\(y(t_0) = y_0,\\; y'(t_0) = y_1,\\; \\ldots,\\; y^{(n-1)}(t_0) = y_{n-1}\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Existence and Uniqueness (Preview)</div>
    <div class="env-body">
        <p>Not every IVP has a solution, and not every solution is unique. The Picard-Lindelof theorem (Chapter 3) gives sufficient conditions: if \\(f\\) and \\(\\partial f/\\partial y\\) are continuous near \\((t_0, y_0)\\), then a unique solution exists in some interval around \\(t_0\\). This is a deep result — for now, we will assume the conditions hold and focus on finding solutions.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-solution-family"></div>
`,
            visualizations: [
                {
                    id: 'viz-solution-family',
                    title: 'Family of Solution Curves',
                    description: 'Choose an ODE from the dropdown to see its general solution (a family of curves parameterized by C). Click anywhere on the canvas to impose an initial condition and single out a particular solution.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 280, originY: 180, scale: 45
                        });

                        var odes = [
                            {
                                name: "y' = y  (general: Ce\u1d57)",
                                family: function(C, t) { return C * Math.exp(t); },
                                Cvals: [-2, -1, -0.5, 0.5, 1, 2]
                            },
                            {
                                name: "y' = -y  (general: Ce\u207b\u1d57)",
                                family: function(C, t) { return C * Math.exp(-t); },
                                Cvals: [-2, -1, -0.5, 0.5, 1, 2]
                            },
                            {
                                name: "y' = x  (general: x\u00b2/2 + C)",
                                family: function(C, t) { return t * t / 2 + C; },
                                Cvals: [-3, -2, -1, 0, 1, 2, 3]
                            },
                            {
                                name: "y' = 2y/x  (general: Cx\u00b2)",
                                family: function(C, t) { return C * t * t; },
                                Cvals: [-1, -0.5, -0.25, 0.25, 0.5, 1]
                            }
                        ];

                        var selectedOde = 0;
                        var clickedPoint = null;

                        // Dropdown
                        var sel = document.createElement('select');
                        sel.style.cssText = 'padding:4px 8px;border:1px solid #30363d;border-radius:4px;background:#1a1a40;color:#c9d1d9;font-size:0.78rem;';
                        odes.forEach(function(o, i) {
                            var opt = document.createElement('option');
                            opt.value = i;
                            opt.textContent = o.name;
                            sel.appendChild(opt);
                        });
                        sel.addEventListener('change', function() {
                            selectedOde = parseInt(sel.value);
                            clickedPoint = null;
                            draw();
                        });
                        controls.appendChild(sel);

                        viz.canvas.addEventListener('click', function(e) {
                            var r = viz.canvas.getBoundingClientRect();
                            var cx = e.clientX - r.left;
                            var cy = e.clientY - r.top;
                            var pt = viz.toMath(cx, cy);
                            clickedPoint = pt;
                            draw();
                        });

                        var tMin = -viz.originX / viz.scale;
                        var tMax = (viz.width - viz.originX) / viz.scale;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ode = odes[selectedOde];

                            // Draw family of solutions (gray)
                            ode.Cvals.forEach(function(C) {
                                viz.drawFunction(function(t) {
                                    return ode.family(C, t);
                                }, tMin, tMax, viz.colors.blue + '55', 1.5, 300);
                            });

                            // If a point was clicked, show particular solution
                            if (clickedPoint) {
                                var t0 = clickedPoint[0], y0 = clickedPoint[1];
                                // Solve for C such that family(C, t0) = y0
                                // For the given families this is straightforward
                                var C;
                                if (selectedOde === 0) C = y0 / Math.exp(t0);
                                else if (selectedOde === 1) C = y0 / Math.exp(-t0);
                                else if (selectedOde === 2) C = y0 - t0 * t0 / 2;
                                else if (selectedOde === 3) C = (Math.abs(t0) < 0.01) ? 0 : y0 / (t0 * t0);

                                viz.drawFunction(function(t) {
                                    return ode.family(C, t);
                                }, tMin, tMax, viz.colors.teal, 2.5, 400);

                                viz.drawPoint(t0, y0, viz.colors.orange, null, 6);

                                var CLabel = 'C = ' + C.toFixed(3);
                                viz.screenText('Initial condition: y(' + t0.toFixed(2) + ') = ' + y0.toFixed(2), viz.width / 2, viz.height - 30, viz.colors.white, 12);
                                viz.screenText(CLabel, viz.width / 2, viz.height - 14, viz.colors.teal, 12);
                            } else {
                                viz.screenText('Click the canvas to set an initial condition', viz.width / 2, viz.height - 18, viz.colors.text, 12);
                            }

                            viz.screenText('x', viz.width - 14, viz.originY - 4, viz.colors.text, 12);
                            viz.screenText('y', viz.originX + 6, 12, viz.colors.text, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify that \\(y = Ce^{-3t}\\) is the general solution of \\(y\' + 3y = 0\\). Then find the particular solution satisfying \\(y(0) = 5\\).',
                    hint: 'Differentiate \\(Ce^{-3t}\\) and substitute into the ODE. For the IVP, set \\(t = 0\\).',
                    solution: 'Differentiating: \\(y\' = -3Ce^{-3t}\\). Substituting: \\(y\' + 3y = -3Ce^{-3t} + 3Ce^{-3t} = 0\\). ✓ For the IVP: \\(y(0) = Ce^0 = C = 5\\), so \\(y = 5e^{-3t}\\).'
                },
                {
                    question: 'How many initial conditions are needed to determine a unique solution of a 3rd-order ODE? Why?',
                    hint: 'Think about how many arbitrary constants appear in the general solution.',
                    solution: 'Three initial conditions are needed. A 3rd-order ODE has a general solution with 3 arbitrary constants \\(C_1, C_2, C_3\\). Three conditions \\(y(t_0) = y_0, y\'(t_0) = y_1, y\'\'(t_0) = y_2\\) give three equations to determine the three constants uniquely.'
                },
                {
                    question: 'Find the particular solution of \\(y\' = 2y\\) with \\(y(1) = 3\\). Express your answer in terms of \\(t\\).',
                    hint: 'The general solution is \\(y = Ce^{2t}\\). Use the initial condition to find \\(C\\).',
                    solution: 'General solution: \\(y = Ce^{2t}\\). At \\(t = 1\\): \\(3 = Ce^2\\), so \\(C = 3e^{-2}\\). Particular solution: \\(y = 3e^{-2}e^{2t} = 3e^{2(t-1)}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Direction Fields
        // ================================================================
        {
            id: 'sec-direction-fields',
            title: 'Direction Fields',
            content: `
<h2>Direction Fields</h2>

<div class="env-block intuition">
    <div class="env-title">Geometry Before Algebra</div>
    <div class="env-body">
        <p>For the ODE \\(y' = f(x, y)\\), the function \\(f\\) assigns a slope to every point \\((x, y)\\) in the plane. We can draw a tiny line segment with that slope at each point. The resulting picture — the <strong>direction field</strong> (or slope field) — reveals the qualitative behavior of all solutions without solving the equation analytically.</p>
    </div>
</div>

<p>The direction field makes the ODE visible. A solution curve \\(y = \\phi(x)\\) must be tangent to the slope arrows everywhere it passes. This gives us a way to sketch solutions, identify equilibria, and understand long-term behavior — all before touching a single integral.</p>

<h3>Equilibrium Solutions</h3>

<p>A constant function \\(y = c\\) is a solution of \\(y' = f(x, y)\\) if and only if \\(f(x, c) = 0\\) for all \\(x\\). Such solutions are called <strong>equilibrium solutions</strong> (or fixed points for autonomous equations). In the direction field, they appear as horizontal lines where all arrows are horizontal.</p>

<div class="env-block example">
    <div class="env-title">Example: Logistic Equation</div>
    <div class="env-body">
        <p>For \\(y' = y(1 - y)\\), equilibria occur at \\(y = 0\\) and \\(y = 1\\). The direction field shows arrows pointing away from \\(y = 0\\) (unstable) and toward \\(y = 1\\) (stable). Any initial condition with \\(y_0 > 0\\) produces a solution that approaches 1 as \\(x \\to \\infty\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-direction-field"></div>
`,
            visualizations: [
                {
                    id: 'viz-direction-field',
                    title: 'Direction Field Explorer',
                    description: "Select a common ODE from the dropdown. The slope field is drawn automatically. Click anywhere on the canvas to trace a solution curve through that initial condition. Watch how the curve threads through the arrows.",
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 190, scale: 40
                        });

                        var odes = [
                            { name: "y' = y", f: function(x, y) { return y; } },
                            { name: "y' = -y", f: function(x, y) { return -y; } },
                            { name: "y' = y(1-y)  [logistic]", f: function(x, y) { return y * (1 - y); } },
                            { name: "y' = x - y", f: function(x, y) { return x - y; } },
                            { name: "y' = sin(y)", f: function(x, y) { return Math.sin(y); } },
                            { name: "y' = x + y", f: function(x, y) { return x + y; } },
                            { name: "y' = -x/y  [circles]", f: function(x, y) { return Math.abs(y) < 0.05 ? 0 : -x / y; } },
                            { name: "y' = y\u00b2 - 1", f: function(x, y) { return y * y - 1; } }
                        ];

                        var selectedOde = 0;
                        var tracedCurves = [];

                        var sel = document.createElement('select');
                        sel.style.cssText = 'padding:4px 8px;border:1px solid #30363d;border-radius:4px;background:#1a1a40;color:#c9d1d9;font-size:0.78rem;';
                        odes.forEach(function(o, i) {
                            var opt = document.createElement('option');
                            opt.value = i;
                            opt.textContent = o.name;
                            sel.appendChild(opt);
                        });
                        sel.addEventListener('change', function() {
                            selectedOde = parseInt(sel.value);
                            tracedCurves = [];
                            draw();
                        });
                        controls.appendChild(sel);

                        VizEngine.createButton(controls, 'Clear curves', function() {
                            tracedCurves = [];
                            draw();
                        });

                        viz.canvas.addEventListener('click', function(e) {
                            var r = viz.canvas.getBoundingClientRect();
                            var cx = e.clientX - r.left;
                            var cy = e.clientY - r.top;
                            var pt = viz.toMath(cx, cy);
                            tracedCurves.push(pt);
                            draw();
                        });

                        var arrowColors = [
                            viz.colors.blue, viz.colors.teal, viz.colors.orange,
                            viz.colors.purple, viz.colors.green, viz.colors.pink
                        ];

                        function rk4Step(f, x, y, h) {
                            var k1 = f(x, y);
                            var k2 = f(x + h / 2, y + h / 2 * k1);
                            var k3 = f(x + h / 2, y + h / 2 * k2);
                            var k4 = f(x + h, y + h * k3);
                            return y + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6;
                        }

                        function traceRK4(f, x0, y0, xMin, xMax, h) {
                            var pts = [[x0, y0]];
                            // forward
                            var x = x0, y = y0;
                            while (x < xMax && isFinite(y) && Math.abs(y) < 20) {
                                y = rk4Step(f, x, y, h);
                                x += h;
                                pts.push([x, y]);
                            }
                            // backward
                            x = x0; y = y0;
                            while (x > xMin && isFinite(y) && Math.abs(y) < 20) {
                                y = rk4Step(f, x, y, -h);
                                x -= h;
                                pts.unshift([x, y]);
                            }
                            return pts;
                        }

                        function drawField() {
                            var f = odes[selectedOde].f;
                            var gridN = 18;
                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;
                            var yMin = -(viz.height - viz.originY) / viz.scale;
                            var yMax = viz.originY / viz.scale;
                            var dx = (xMax - xMin) / gridN;
                            var dy = (yMax - yMin) / gridN;
                            var arrowLen = Math.min(dx, dy) * 0.7;

                            var ctx = viz.ctx;
                            for (var i = 0; i <= gridN; i++) {
                                for (var j = 0; j <= gridN; j++) {
                                    var x = xMin + i * dx;
                                    var y = yMin + j * dy;
                                    var slope = f(x, y);
                                    if (!isFinite(slope)) continue;

                                    var angle = Math.atan(slope);
                                    var ax = Math.cos(angle) * arrowLen / 2;
                                    var ay = Math.sin(angle) * arrowLen / 2;

                                    var mag = Math.min(1, Math.abs(slope) / 3);
                                    var alpha = Math.round((0.35 + 0.5 * mag) * 255).toString(16).padStart(2, '0');

                                    var [sx1, sy1] = viz.toScreen(x - ax, y - ay);
                                    var [sx2, sy2] = viz.toScreen(x + ax, y + ay);

                                    ctx.strokeStyle = viz.colors.blue + alpha;
                                    ctx.lineWidth = 1.2;
                                    ctx.beginPath();
                                    ctx.moveTo(sx1, sy1);
                                    ctx.lineTo(sx2, sy2);
                                    ctx.stroke();

                                    // arrowhead
                                    var alen = Math.sqrt((sx2 - sx1) ** 2 + (sy2 - sy1) ** 2);
                                    if (alen > 3) {
                                        var ux = (sx2 - sx1) / alen, uy = (sy2 - sy1) / alen;
                                        ctx.fillStyle = viz.colors.blue + alpha;
                                        ctx.beginPath();
                                        ctx.moveTo(sx2, sy2);
                                        ctx.lineTo(sx2 - 6 * ux + 3 * uy, sy2 - 6 * uy - 3 * ux);
                                        ctx.lineTo(sx2 - 6 * ux - 3 * uy, sy2 - 6 * uy + 3 * ux);
                                        ctx.closePath();
                                        ctx.fill();
                                    }
                                }
                            }
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var f = odes[selectedOde].f;
                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            drawField();

                            tracedCurves.forEach(function(pt, idx) {
                                var pts = traceRK4(f, pt[0], pt[1], xMin, xMax, 0.04);
                                if (pts.length < 2) return;
                                var col = arrowColors[idx % arrowColors.length];
                                viz.ctx.strokeStyle = col;
                                viz.ctx.lineWidth = 2;
                                viz.ctx.beginPath();
                                var started = false;
                                pts.forEach(function(p) {
                                    if (!isFinite(p[1]) || Math.abs(p[1]) > 20) { started = false; return; }
                                    var [sx, sy] = viz.toScreen(p[0], p[1]);
                                    if (!started) { viz.ctx.moveTo(sx, sy); started = true; }
                                    else viz.ctx.lineTo(sx, sy);
                                });
                                viz.ctx.stroke();
                                viz.drawPoint(pt[0], pt[1], col, null, 5);
                            });

                            viz.screenText('Click to trace a solution curve', viz.width / 2, viz.height - 14, viz.colors.text, 11);
                            viz.screenText('x', viz.width - 14, viz.originY - 4, viz.colors.text, 12);
                            viz.screenText('y', viz.originX + 6, 12, viz.colors.text, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(y\' = y^2 - 1\\), identify the equilibrium solutions. Are they stable or unstable? Explain using the direction field.',
                    hint: 'Set \\(y\' = 0\\). Check whether nearby solutions move toward or away from each equilibrium.',
                    solution: 'Equilibria at \\(y = \\pm 1\\). For \\(y > 1\\): \\(y\' = y^2 - 1 > 0\\) (increasing, moving away from \\(y=1\\)). For \\(0 < y < 1\\): \\(y\' < 0\\) (decreasing, moving toward \\(y=1\\) from above). So \\(y = 1\\) is stable. For \\(y < -1\\): \\(y\' > 0\\) (increasing, moving toward \\(y=-1\\)). For \\(-1 < y < 0\\): \\(y\' < 0\\) (decreasing, moving away). So \\(y = -1\\) is unstable.'
                },
                {
                    question: 'Sketch (by hand or describe) the direction field of \\(y\' = x\\). What family of curves are the solution curves?',
                    hint: 'On the \\(x\\)-axis (where \\(y\\) is any value), what is the slope? On the line \\(x = 2\\)?',
                    solution: 'The slope \\(y\' = x\\) depends only on \\(x\\), not \\(y\\). So all arrows in a vertical strip have the same slope. At \\(x = 0\\): horizontal. At \\(x = 1\\): slope 1. At \\(x = -2\\): slope \\(-2\\). Integrating: \\(y = x^2/2 + C\\). Solution curves are upward parabolas shifted vertically.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Euler's Method
        // ================================================================
        {
            id: 'sec-euler-method',
            title: "Euler's Method",
            content: `
<h2>Euler's Method</h2>

<div class="env-block intuition">
    <div class="env-title">Following the Arrows</div>
    <div class="env-body">
        <p>The direction field gives us arrows to follow. Euler's method does exactly this: starting at the initial condition, take a small step in the direction the arrow points, land at a new point, look at the new arrow, take another step, and repeat. Each step uses the slope at the <em>current</em> point to approximate the next point on the solution curve.</p>
    </div>
</div>

<h3>The Algorithm</h3>

<div class="env-block definition">
    <div class="env-title">Euler's Method</div>
    <div class="env-body">
        <p>Given the IVP \\(y' = f(t, y)\\), \\(y(t_0) = y_0\\), and a step size \\(h > 0\\), compute:</p>
        \\[t_{n+1} = t_n + h, \\quad y_{n+1} = y_n + h \\cdot f(t_n, y_n), \\quad n = 0, 1, 2, \\ldots\\]
        <p>The sequence \\((t_n, y_n)\\) approximates the true solution \\(y(t_n)\\).</p>
    </div>
</div>

<p>The key insight: the ODE tells us the slope at every point. The slope at \\((t_n, y_n)\\) is \\(f(t_n, y_n)\\). We use that slope to step forward by \\(h\\): the change in \\(y\\) is approximately \\(h \\cdot f(t_n, y_n)\\).</p>

<h3>Error Analysis</h3>

<p>Euler's method is a first-order method. The <em>local truncation error</em> per step is \\(O(h^2)\\); the <em>global error</em> after \\(N = T/h\\) steps is \\(O(h)\\). Halving the step size roughly halves the total error but doubles the number of steps.</p>

<div class="env-block example">
    <div class="env-title">Example: Applying Euler's Method</div>
    <div class="env-body">
        <p>Solve \\(y' = y\\), \\(y(0) = 1\\), on \\([0, 1]\\) using Euler's method with \\(h = 0.25\\).</p>
        <table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
            <tr style="color:#58a6ff;"><th style="padding:4px 8px;">n</th><th>t_n</th><th>y_n</th><th>f(t_n, y_n) = y_n</th><th>y_{n+1} = y_n + 0.25y_n</th></tr>
            <tr><td style="padding:3px 8px;">0</td><td>0</td><td>1</td><td>1</td><td>1.25</td></tr>
            <tr><td style="padding:3px 8px;">1</td><td>0.25</td><td>1.25</td><td>1.25</td><td>1.5625</td></tr>
            <tr><td style="padding:3px 8px;">2</td><td>0.5</td><td>1.5625</td><td>1.5625</td><td>1.9531</td></tr>
            <tr><td style="padding:3px 8px;">3</td><td>0.75</td><td>1.9531</td><td>1.9531</td><td>2.4414</td></tr>
            <tr><td style="padding:3px 8px;">4</td><td>1.0</td><td>2.4414</td><td>-</td><td>-</td></tr>
        </table>
        <p>Exact value: \\(e^1 \\approx 2.7183\\). Euler gives \\(2.4414\\) — an error of about 10%. Smaller \\(h\\) reduces this.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-euler-method"></div>
`,
            visualizations: [
                {
                    id: 'viz-euler-method',
                    title: "Euler's Method Step by Step",
                    description: "Animate Euler's method for y' = y with y(0) = 1. Adjust the step size h to see how accuracy changes. The orange dots are the Euler approximation; the teal curve is the exact solution y = e\u1d57.",
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 50, originY: 300, scale: 70
                        });

                        var h = 0.25;
                        var animStep = -1;
                        var animId = null;
                        var maxT = (viz.width - viz.originX) / viz.scale;

                        VizEngine.createSlider(controls, 'Step size h', 0.05, 0.5, h, 0.05, function(v) {
                            h = v;
                            animStep = -1;
                            if (animId) { clearInterval(animId); animId = null; }
                            draw();
                        });

                        VizEngine.createButton(controls, 'Animate steps', function() {
                            animStep = 0;
                            if (animId) clearInterval(animId);
                            animId = setInterval(function() {
                                animStep++;
                                var steps = Math.floor(maxT / h);
                                if (animStep > steps) {
                                    clearInterval(animId);
                                    animId = null;
                                    animStep = steps;
                                }
                                draw();
                            }, 350);
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            animStep = -1;
                            if (animId) { clearInterval(animId); animId = null; }
                            draw();
                        });

                        function eulerSteps(h) {
                            var steps = [];
                            var t = 0, y = 1;
                            while (t <= maxT + h / 2) {
                                steps.push([t, y]);
                                y = y + h * y; // f(t, y) = y
                                t += h;
                            }
                            return steps;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Exact solution
                            viz.drawFunction(function(t) { return Math.exp(t); }, 0, maxT, viz.colors.teal, 2, 300);

                            var steps = eulerSteps(h);
                            var showN = animStep < 0 ? steps.length : Math.min(animStep + 1, steps.length);

                            // Draw Euler path
                            if (showN > 1) {
                                var ctx = viz.ctx;
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 2;
                                ctx.setLineDash([5, 3]);
                                ctx.beginPath();
                                for (var i = 0; i < showN; i++) {
                                    var [sx, sy] = viz.toScreen(steps[i][0], steps[i][1]);
                                    i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            // Draw Euler points and step arrows
                            for (var i = 0; i < showN; i++) {
                                var t0 = steps[i][0], y0 = steps[i][1];
                                viz.drawPoint(t0, y0, viz.colors.orange, null, 4);

                                // Draw slope arrow for current step
                                if (i === showN - 1 && animStep >= 0 && i < steps.length - 1) {
                                    var slope = y0; // f(t, y) = y
                                    var t1 = t0 + h;
                                    var y1 = y0 + h * slope;
                                    viz.ctx.strokeStyle = viz.colors.yellow;
                                    viz.ctx.lineWidth = 1.5;
                                    viz.ctx.setLineDash([3, 3]);
                                    var [sx0, sy0] = viz.toScreen(t0, y0);
                                    var [sx1, sy1] = viz.toScreen(t1, y1);
                                    viz.ctx.beginPath();
                                    viz.ctx.moveTo(sx0, sy0);
                                    viz.ctx.lineTo(sx1, sy1);
                                    viz.ctx.stroke();
                                    viz.ctx.setLineDash([]);
                                }
                            }

                            // Error display
                            if (showN > 1) {
                                var lastStep = steps[showN - 1];
                                var tN = lastStep[0];
                                var yEuler = lastStep[1];
                                var yExact = Math.exp(tN);
                                var err = Math.abs(yEuler - yExact);
                                viz.screenText(
                                    'At t=' + tN.toFixed(2) + ':  Euler=' + yEuler.toFixed(4) + '  Exact=' + yExact.toFixed(4) + '  Error=' + err.toFixed(4),
                                    viz.originX + (viz.width - viz.originX) / 2, 20, viz.colors.white, 11
                                );
                            }

                            // Legend
                            viz.screenText('-- Exact: y = e\u1d57', viz.width - 110, viz.height - 30, viz.colors.teal, 11);
                            viz.screenText('-- Euler: h = ' + h.toFixed(2), viz.width - 110, viz.height - 16, viz.colors.orange, 11);
                            viz.screenText('t', viz.width - 14, viz.originY - 4, viz.colors.text, 12);
                            viz.screenText('y', viz.originX + 6, 12, viz.colors.text, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: "Apply Euler's method to \\(y' = -2y\\), \\(y(0) = 1\\) with \\(h = 0.1\\) for two steps. Compare with the exact solution \\(y = e^{-2t}\\).",
                    hint: 'At each step: \\(y_{n+1} = y_n + 0.1 \\cdot (-2y_n) = 0.8 y_n\\).',
                    solution: '\\(y_0 = 1\\). Step 1: \\(y_1 = 1 + 0.1(-2)(1) = 0.8\\). Step 2: \\(y_2 = 0.8 + 0.1(-2)(0.8) = 0.64\\). Exact at \\(t=0.2\\): \\(e^{-0.4} \\approx 0.6703\\). Euler gives 0.64, error \\(\\approx 0.030\\).'
                },
                {
                    question: "If Euler's method with \\(h = 0.1\\) has global error \\(\\approx 0.05\\) at \\(t = 1\\), what global error would you expect with \\(h = 0.025\\)?",
                    hint: "Euler's method has \\(O(h)\\) global error.",
                    solution: "Since global error is \\(O(h)\\), halving \\(h\\) roughly halves the error. Going from \\(h = 0.1\\) to \\(h = 0.025\\) is a factor of 4 reduction. Expected error: \\(0.05/4 \\approx 0.0125\\)."
                }
            ]
        },

        // ================================================================
        // SECTION 6: Mathematical Modeling
        // ================================================================
        {
            id: 'sec-modeling',
            title: 'Mathematical Modeling',
            content: `
<h2>Mathematical Modeling</h2>

<div class="env-block intuition">
    <div class="env-title">From Words to Equations</div>
    <div class="env-body">
        <p>The power of differential equations lies in their ability to translate verbal descriptions of physical, biological, or economic processes into precise mathematics. The modeling process: (1) identify the key variables, (2) write a rate equation expressing how they change, (3) solve the equation, (4) interpret the solution.</p>
    </div>
</div>

<h3>Population Models</h3>

<p><strong>Malthusian growth:</strong> \\(P' = rP\\). Unlimited exponential growth — unrealistic for large populations but valid for short time horizons or cell cultures.</p>

<p><strong>Logistic growth:</strong> A more realistic model incorporates a carrying capacity \\(K\\):</p>
\\[\\frac{dP}{dt} = rP\\left(1 - \\frac{P}{K}\\right).\\]
<p>When \\(P \\ll K\\): growth is approximately exponential. As \\(P \\to K\\): growth slows to zero. The solution is the S-shaped logistic curve:</p>
\\[P(t) = \\frac{K}{1 + \\left(\\frac{K - P_0}{P_0}\\right)e^{-rt}}.\\]

<h3>Newton's Law of Cooling</h3>

<p>\\(T' = -k(T - T_a)\\). Let \\(u = T - T_a\\) (temperature excess). Then \\(u' = -ku\\), giving \\(u(t) = u_0 e^{-kt}\\), so \\(T(t) = T_a + (T_0 - T_a)e^{-kt}\\).</p>

<h3>Mixing Problems</h3>

<p>A tank contains a solution. Fluid flows in (carrying a solute) and flows out. Let \\(Q(t)\\) be the amount of solute at time \\(t\\). The governing equation follows from:</p>
\\[\\frac{dQ}{dt} = \\underbrace{(\\text{rate in})}_\\text{inflow concentration} \\times \\underbrace{(\\text{volume rate in})}_\\text{flow rate} - \\underbrace{(\\text{rate out})}_\\text{current concentration} \\times \\underbrace{(\\text{volume rate out})}_\\text{flow rate}.\\]

<div class="env-block example">
    <div class="env-title">Example: Salt Tank</div>
    <div class="env-body">
        <p>A 100-liter tank holds 50 g of salt. Brine (2 g/L) flows in at 3 L/min; well-mixed solution drains at 3 L/min. Find \\(Q(t)\\).</p>
        <p>Rate in: \\(2 \\times 3 = 6\\) g/min. Rate out: \\(\\frac{Q}{100} \\times 3 = \\frac{3Q}{100}\\) g/min.</p>
        \\[Q' = 6 - \\frac{3Q}{100}, \\quad Q(0) = 50.\\]
        <p>Equilibrium: \\(Q^* = 200\\) g. Solution: \\(Q(t) = 200 - 150e^{-0.03t}\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-logistic"></div>
`,
            visualizations: [
                {
                    id: 'viz-logistic',
                    title: 'Logistic Growth: dP/dt = rP(1 - P/K)',
                    description: 'Adjust the growth rate r, carrying capacity K, and initial population P\u2080. Watch the S-curve emerge. The dashed horizontal line marks K; the inflection point occurs at P = K/2.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 50, originY: 300, scale: 45
                        });

                        var r = 1.0, K = 4.0, P0 = 0.5;

                        VizEngine.createSlider(controls, 'r (rate)', 0.2, 3.0, r, 0.1, function(v) { r = v; draw(); });
                        VizEngine.createSlider(controls, 'K (capacity)', 1.0, 6.0, K, 0.5, function(v) { K = v; draw(); });
                        VizEngine.createSlider(controls, 'P\u2080 (initial)', 0.1, 5.5, P0, 0.1, function(v) { P0 = v; draw(); });

                        var tMax = (viz.width - viz.originX) / viz.scale;

                        function logisticSol(t) {
                            return K / (1 + ((K - P0) / P0) * Math.exp(-r * t));
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Carrying capacity dashed line
                            var ctx = viz.ctx;
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([6, 4]);
                            var [, syK] = viz.toScreen(0, K);
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, syK);
                            ctx.lineTo(viz.width, syK);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('K = ' + K.toFixed(1), viz.width - 40, syK - 8, viz.colors.yellow, 11);

                            // Inflection at K/2
                            var [, syHalf] = viz.toScreen(0, K / 2);
                            ctx.strokeStyle = viz.colors.text + '55';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([3, 4]);
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, syHalf);
                            ctx.lineTo(viz.width, syHalf);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('K/2', viz.width - 30, syHalf - 8, viz.colors.text, 10);

                            // Solution curve
                            viz.drawFunction(logisticSol, 0, tMax, viz.colors.teal, 2.5, 400);

                            // Initial point
                            viz.drawPoint(0, P0, viz.colors.orange, null, 5);

                            // Info
                            viz.screenText('P(t) = K / (1 + ((K-P\u2080)/P\u2080)e\u207b\u02b3\u1d57)', viz.originX + 30, 20, viz.colors.white, 12);
                            viz.screenText('t', viz.width - 14, viz.originY - 4, viz.colors.text, 12);
                            viz.screenText('P', viz.originX + 6, 12, viz.colors.text, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A population follows logistic growth with \\(r = 0.5\\), \\(K = 1000\\), \\(P(0) = 100\\). At what time does \\(P = K/2 = 500\\)?',
                    hint: 'Set \\(P(t) = K/2\\) in the logistic formula and solve for \\(t\\). Use \\(\\ln((K - P_0)/P_0)\\).',
                    solution: 'Setting \\(P(t) = K/2\\): \\(1 + 9e^{-0.5t} = 2\\), so \\(e^{-0.5t} = 1/9\\), giving \\(t = 2\\ln(9)/1 = 2\\ln 9 \\approx 4.39\\). The population reaches its inflection point (maximum growth rate) at \\(t \\approx 4.39\\).'
                },
                {
                    question: 'A 200-liter tank initially holds pure water. Brine (5 g/L) flows in at 4 L/min; solution drains at 4 L/min. Write and solve the IVP for \\(Q(t)\\).',
                    hint: 'The volume stays constant at 200 L. Rate out = \\((Q/200) \\times 4\\).',
                    solution: '\\(Q\' = 4 \\cdot 5 - 4 \\cdot (Q/200) = 20 - Q/50\\), \\(Q(0) = 0\\). Equilibrium \\(Q^* = 1000\\) g. General solution: \\(Q = 1000(1 - e^{-t/50})\\). The tank asymptotically reaches 5 g/L (same as inflow).'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge to First-Order Methods
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'First-Order Methods',
            content: `
<h2>Bridge to First-Order Methods</h2>

<div class="env-block intuition">
    <div class="env-title">What Comes Next</div>
    <div class="env-body">
        <p>We have seen what differential equations are, how to classify them, and how to visualize them geometrically. Now the question is: given a first-order ODE, how do we find the solution explicitly? The answer depends on the structure of the equation. The next three chapters develop systematic techniques for the main solvable classes.</p>
    </div>
</div>

<h3>The Landscape of First-Order Methods</h3>

<p>For the first-order ODE \\(y' = f(x, y)\\), three structural properties each unlock a solution method:</p>

<div class="env-block theorem">
    <div class="env-title">Three Structural Classes</div>
    <div class="env-body">
        <ol>
            <li><strong>Linear:</strong> \\(y' + P(x)y = Q(x)\\). Method: integrating factor \\(\\mu = e^{\\int P\\,dx}\\). (Chapter 1)</li>
            <li><strong>Separable:</strong> \\(y' = g(x)h(y)\\). Method: separate variables and integrate both sides. (Chapter 2)</li>
            <li><strong>Exact:</strong> \\(M\\,dx + N\\,dy = 0\\) with \\(M_y = N_x\\). Method: find potential function \\(F\\) with \\(dF = 0\\). (Chapter 2)</li>
        </ol>
    </div>
</div>

<p>Many first-order ODEs that appear nonlinear can be transformed into one of these three forms by a clever substitution. For example:</p>
<ul>
    <li><strong>Bernoulli equations:</strong> \\(y' + P(x)y = Q(x)y^n\\). Substitution \\(v = y^{1-n}\\) linearizes.</li>
    <li><strong>Homogeneous equations:</strong> \\(y' = F(y/x)\\). Substitution \\(v = y/x\\) separates variables.</li>
</ul>

<h3>When Analytical Methods Fail</h3>

<p>Not every ODE admits a closed-form solution. When analytical methods fail, we turn to numerical methods. Euler's method (Chapter 0) is the simplest; higher-order Runge-Kutta methods (Chapter 3) achieve better accuracy at the same cost. Understanding when and why analytical solutions exist is as important as knowing how to find them.</p>

<div class="env-block remark">
    <div class="env-title">The Bigger Picture</div>
    <div class="env-body">
        <p>The techniques of Chapters 1-3 solve individual first-order equations. Starting in Chapter 4, we extend to higher-order linear equations, where the algebraic structure of the characteristic equation replaces brute-force integration. In Part C, systems of ODEs reveal the phase portrait geometry that governs everything from predator-prey dynamics to the stability of equilibria in nonlinear systems.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-newtons-cooling"></div>
`,
            visualizations: [
                {
                    id: 'viz-newtons-cooling',
                    title: "Newton's Law of Cooling: Animated",
                    description: 'An object cools toward ambient temperature. Adjust the cooling constant k and initial temperature T\u2080. The temperature exponentially approaches T_a = 20\u00b0C.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 50, originY: 20, scale: 1
                        });

                        var k = 0.1, T0 = 90, Ta = 20;
                        var animT = 0;
                        var animId = null;
                        var tMax = 60;

                        VizEngine.createSlider(controls, 'k (cooling rate)', 0.02, 0.3, k, 0.01, function(v) {
                            k = v; animT = 0; draw();
                        });
                        VizEngine.createSlider(controls, 'T\u2080 (initial \u00b0C)', 30, 120, T0, 5, function(v) {
                            T0 = v; animT = 0; draw();
                        });

                        VizEngine.createButton(controls, 'Animate cooling', function() {
                            animT = 0;
                            if (animId) clearInterval(animId);
                            animId = setInterval(function() {
                                animT += 0.5;
                                if (animT >= tMax) { clearInterval(animId); animId = null; animT = tMax; }
                                draw();
                            }, 30);
                        });

                        function T(t) { return Ta + (T0 - Ta) * Math.exp(-k * t); }

                        var chartL = 55, chartR = viz.width - 20;
                        var chartT = 30, chartB = viz.height - 40;
                        var chartW = chartR - chartL;
                        var chartH = chartB - chartT;
                        var yMin = 15, yMax = 125;

                        function toSx(t) { return chartL + t / tMax * chartW; }
                        function toSy(temp) { return chartT + (1 - (temp - yMin) / (yMax - yMin)) * chartH; }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Background
                            ctx.fillStyle = viz.colors.bg;
                            ctx.fillRect(0, 0, viz.width, viz.height);

                            // Grid lines for temperature
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            [20, 40, 60, 80, 100, 120].forEach(function(temp) {
                                var sy = toSy(temp);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(chartL, sy);
                                ctx.lineTo(chartR, sy);
                                ctx.stroke();
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(temp + '\u00b0', chartL - 5, sy);
                            });

                            // Time axis ticks
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            [0, 10, 20, 30, 40, 50, 60].forEach(function(t) {
                                var sx = toSx(t);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(sx, chartT);
                                ctx.lineTo(sx, chartB);
                                ctx.stroke();
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(t + 's', sx, chartB + 5);
                            });

                            // Ambient temperature line
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([6, 4]);
                            var syTa = toSy(Ta);
                            ctx.beginPath();
                            ctx.moveTo(chartL, syTa);
                            ctx.lineTo(chartR, syTa);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('T\u2090 = ' + Ta + '\u00b0C', chartR + 2, syTa);

                            // Full solution curve (faint)
                            ctx.strokeStyle = viz.colors.teal + '44';
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var t = 0; t <= tMax; t += 0.5) {
                                var sx = toSx(t), sy = toSy(T(t));
                                t === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Animated portion
                            if (animT > 0) {
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                for (var t2 = 0; t2 <= animT; t2 += 0.5) {
                                    var sx2 = toSx(t2), sy2 = toSy(T(t2));
                                    t2 === 0 ? ctx.moveTo(sx2, sy2) : ctx.lineTo(sx2, sy2);
                                }
                                ctx.stroke();

                                // Current point
                                var curSx = toSx(animT), curSy = toSy(T(animT));
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath();
                                ctx.arc(curSx, curSy, 5, 0, Math.PI * 2);
                                ctx.fill();

                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText('t = ' + animT.toFixed(1) + 's,  T = ' + T(animT).toFixed(1) + '\u00b0C', curSx + 8, curSy - 6);
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(chartL, chartT);
                            ctx.lineTo(chartL, chartB);
                            ctx.lineTo(chartR, chartB);
                            ctx.stroke();

                            // Labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Time (s)', (chartL + chartR) / 2, viz.height - 5);
                            ctx.save();
                            ctx.translate(14, (chartT + chartB) / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('Temperature (\u00b0C)', 0, 0);
                            ctx.restore();

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('T(t) = ' + Ta + ' + (' + T0 + '-' + Ta + ')e^(-' + k.toFixed(2) + 't)', chartL + 10, chartT + 14);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Which method would you use to solve each ODE? (a) \\(y\' = x/y\\), (b) \\(y\' + 2xy = 4x\\), (c) \\((2xy)\\,dx + (x^2 - y^2)\\,dy = 0\\).',
                    hint: 'Check: Is it separable? Is it linear in \\(y\\)? Is \\(M_y = N_x\\)?',
                    solution: '(a) Separable: \\(y\\,dy = x\\,dx\\), integrating gives \\(y^2 = x^2 + C\\). (b) Linear first-order: integrating factor \\(\\mu = e^{x^2}\\), solution \\(y = 2 + Ce^{-x^2}\\). (c) Check exactness: \\(M = 2xy\\), \\(M_y = 2x\\); \\(N = x^2 - y^2\\), \\(N_x = 2x\\). Equal, so exact. Potential function \\(F = x^2 y - y^3/3 = C\\).'
                },
                {
                    question: 'A thermometer reads \\(20^\\circ\\text{C}\\) (room temperature). It is moved outside where the temperature is \\(-5^\\circ\\text{C}\\). After 3 minutes it reads \\(10^\\circ\\text{C}\\). Find \\(k\\) and predict the reading after 5 minutes.',
                    hint: 'Use \\(T(t) = T_a + (T_0 - T_a)e^{-kt}\\) with \\(T_a = -5\\), \\(T_0 = 20\\). Substitute \\(T(3) = 10\\) to find \\(k\\).',
                    solution: '\\(T(t) = -5 + 25e^{-kt}\\). At \\(t=3\\): \\(10 = -5 + 25e^{-3k}\\), so \\(e^{-3k} = 0.6\\), giving \\(k = -\\ln(0.6)/3 \\approx 0.1703\\). At \\(t=5\\): \\(T = -5 + 25 \\cdot 0.6^{5/3} \\approx -5 + 25 \\cdot 0.4648 \\approx 6.6^\\circ\\text{C}\\).'
                },
                {
                    question: 'Identify a real-world phenomenon not mentioned in this chapter that could be modeled by an ODE. Write the ODE and classify it.',
                    hint: 'Think about anything that changes at a rate depending on its current state: voltage in a circuit, velocity of a falling object with air resistance, spread of a rumor...',
                    solution: 'Many valid answers. Example: a falling object with air resistance proportional to velocity, \\(mv\' = mg - kv\\). This is a first-order linear (\\(v\' + (k/m)v = g\\)), non-autonomous (though right-hand side happens to be constant here), ordinary differential equation. Solution: \\(v(t) = (mg/k)(1 - e^{-(k/m)t})\\), approaching terminal velocity \\(mg/k\\).'
                }
            ]
        }
    ]
});
