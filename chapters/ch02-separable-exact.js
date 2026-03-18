window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch02',
    number: 2,
    title: 'Separable & Exact Equations',
    subtitle: 'When variables separate and when differentials are exact',
    sections: [
        // ================================================================
        // SECTION 1: Motivation — Beyond Linearity
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Beyond Linearity</h2>

<div class="env-block intuition">
    <div class="env-title">The Landscape of First-Order ODEs</div>
    <div class="env-body">
        <p>In Chapter 1 we mastered the integrating-factor method for first-order <em>linear</em> equations \\(y' + P(x)y = Q(x)\\). That technique relies crucially on linearity. But many natural models are nonlinear:</p>
        <ul>
            <li><strong>Logistic growth:</strong> \\(y' = ry(1 - y/K)\\)</li>
            <li><strong>Chemical kinetics:</strong> \\(y' = -ky^2\\)</li>
            <li><strong>Geometry:</strong> orthogonal trajectories of families of curves</li>
        </ul>
        <p>What tools do we have when linearity fails? This chapter develops three: <em>separation of variables</em>, <em>exact equations</em>, and <em>clever substitutions</em> that reduce unfamiliar equations to familiar ones.</p>
    </div>
</div>

<p>The unifying idea is structure. A first-order ODE \\(y' = f(x, y)\\) is, in general, impossible to solve in closed form. But if \\(f\\) has special structure, we can exploit it. The three structures we study are:</p>

<ol>
    <li><strong>Separable:</strong> \\(f(x,y) = g(x)h(y)\\), so the variables can be pulled apart.</li>
    <li><strong>Exact:</strong> the equation \\(M\\,dx + N\\,dy = 0\\) is the total differential of some function \\(F(x,y)\\).</li>
    <li><strong>Reducible:</strong> a substitution transforms the equation into one of the first two types.</li>
</ol>

<p>These methods cover a large fraction of the first-order ODEs that arise in applications. Even when they do not apply directly, the concepts (separation, exactness, reduction by substitution) reappear throughout the theory of differential equations.</p>

<h3>A Guiding Example</h3>

<p>Consider the ODE</p>
\\[
\\frac{dy}{dx} = \\frac{x}{y}.
\\]

<p>This is nonlinear (the right side is not linear in \\(y\\)). But notice that we can "separate" the variables:</p>
\\[
y\\,dy = x\\,dx.
\\]

<p>Integrating both sides gives \\(\\tfrac{1}{2}y^2 = \\tfrac{1}{2}x^2 + C\\), or equivalently \\(y^2 - x^2 = C\\). The solution curves are hyperbolas. We will formalize this technique in the next section.</p>

<div class="env-block remark">
    <div class="env-title">Differential Notation</div>
    <div class="env-body">
        <p>Throughout this chapter we write ODEs in <em>differential form</em> \\(M(x,y)\\,dx + N(x,y)\\,dy = 0\\). This is not a new kind of equation; it is just the ODE \\(dy/dx = -M/N\\) rewritten symmetrically in \\(x\\) and \\(y\\). The differential form is natural when testing for exactness and when neither variable is obviously "independent."</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-direction-field-separable"></div>
`,
            visualizations: [
                {
                    id: 'viz-direction-field-separable',
                    title: 'Direction Field: Separable vs. Non-Separable',
                    description: 'Compare the direction field of a separable ODE (where slope depends multiplicatively on \\(x\\) and \\(y\\)) with a non-separable one. Toggle between equations and click to trace solution curves.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            scale: 40
                        });

                        var eqIdx = 0;
                        var equations = [
                            { label: "y' = x/y (separable)", f: function(x, y) { return Math.abs(y) < 0.05 ? NaN : x / y; } },
                            { label: "y' = xy (separable)", f: function(x, y) { return x * y; } },
                            { label: "y' = x + y (not separable)", f: function(x, y) { return x + y; } },
                            { label: "y' = sin(x)cos(y) (separable)", f: function(x, y) { return Math.sin(x) * Math.cos(y); } }
                        ];
                        var tracedCurves = [];

                        var eqBtn = VizEngine.createButton(controls, 'Next Equation', function() {
                            eqIdx = (eqIdx + 1) % equations.length;
                            tracedCurves = [];
                            draw();
                        });

                        VizEngine.createButton(controls, 'Clear Curves', function() {
                            tracedCurves = [];
                            draw();
                        });

                        viz.canvas.addEventListener('click', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            var pos = viz.toMath(e.clientX - rect.left, e.clientY - rect.top);
                            var curve = traceSolution(pos[0], pos[1], equations[eqIdx].f);
                            tracedCurves.push(curve);
                            draw();
                        });

                        function traceSolution(x0, y0, f) {
                            var dt = 0.02;
                            var pts = [[x0, y0]];
                            // forward
                            var x = x0, y = y0;
                            for (var i = 0; i < 500; i++) {
                                var s = f(x, y);
                                if (!isFinite(s)) break;
                                var k1 = s;
                                var k2 = f(x + dt/2, y + dt/2 * k1);
                                var k3 = f(x + dt/2, y + dt/2 * k2);
                                var k4 = f(x + dt, y + dt * k3);
                                if (!isFinite(k2)) k2 = k1;
                                if (!isFinite(k3)) k3 = k2;
                                if (!isFinite(k4)) k4 = k3;
                                y = y + dt/6 * (k1 + 2*k2 + 2*k3 + k4);
                                x = x + dt;
                                if (Math.abs(y) > 15 || Math.abs(x) > 15) break;
                                pts.push([x, y]);
                            }
                            // backward
                            x = x0; y = y0;
                            for (var i = 0; i < 500; i++) {
                                var s = f(x, y);
                                if (!isFinite(s)) break;
                                var k1 = s;
                                var k2 = f(x - dt/2, y - dt/2 * k1);
                                var k3 = f(x - dt/2, y - dt/2 * k2);
                                var k4 = f(x - dt, y - dt * k3);
                                if (!isFinite(k2)) k2 = k1;
                                if (!isFinite(k3)) k3 = k2;
                                if (!isFinite(k4)) k4 = k3;
                                y = y - dt/6 * (k1 + 2*k2 + 2*k3 + k4);
                                x = x - dt;
                                if (Math.abs(y) > 15 || Math.abs(x) > 15) break;
                                pts.unshift([x, y]);
                            }
                            return pts;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var f = equations[eqIdx].f;
                            var minX = Math.floor(-viz.originX / viz.scale);
                            var maxX = Math.ceil((viz.width - viz.originX) / viz.scale);
                            var minY = Math.floor(-(viz.height - viz.originY) / viz.scale);
                            var maxY = Math.ceil(viz.originY / viz.scale);

                            // direction field
                            var spacing = 0.5;
                            for (var x = minX; x <= maxX; x += spacing) {
                                for (var y = minY; y <= maxY; y += spacing) {
                                    var s = f(x, y);
                                    if (!isFinite(s)) continue;
                                    var angle = Math.atan(s);
                                    var len = 8;
                                    var sx0 = viz.toScreen(x, y);
                                    ctx.strokeStyle = viz.colors.text + '66';
                                    ctx.lineWidth = 1;
                                    ctx.beginPath();
                                    ctx.moveTo(sx0[0] - len * Math.cos(angle), sx0[1] + len * Math.sin(angle));
                                    ctx.lineTo(sx0[0] + len * Math.cos(angle), sx0[1] - len * Math.sin(angle));
                                    ctx.stroke();
                                }
                            }

                            // traced curves
                            var curveColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.green, viz.colors.pink];
                            for (var c = 0; c < tracedCurves.length; c++) {
                                var curve = tracedCurves[c];
                                var col = curveColors[c % curveColors.length];
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var i = 0; i < curve.length; i++) {
                                    var sp = viz.toScreen(curve[i][0], curve[i][1]);
                                    if (i === 0) ctx.moveTo(sp[0], sp[1]);
                                    else ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();
                            }

                            // label
                            viz.screenText(equations[eqIdx].label, viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText('Click to trace a solution curve', viz.width / 2, viz.height - 12, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Separable Equations
        // ================================================================
        {
            id: 'sec-separable',
            title: 'Separable Equations',
            content: `
<h2>Separable Equations</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Separable Equation)</div>
    <div class="env-body">
        <p>A first-order ODE is <strong>separable</strong> if it can be written in the form</p>
        \\[
        \\frac{dy}{dx} = g(x) \\, h(y),
        \\]
        <p>where \\(g\\) depends only on \\(x\\) and \\(h\\) depends only on \\(y\\). Equivalently, in differential form:</p>
        \\[
        \\frac{1}{h(y)}\\,dy = g(x)\\,dx.
        \\]
    </div>
</div>

<h3>The Method</h3>

<p>If \\(h(y) \\neq 0\\), we divide by \\(h(y)\\) and integrate both sides:</p>
\\[
\\int \\frac{1}{h(y)}\\,dy = \\int g(x)\\,dx + C.
\\]

<p>This reduces the ODE to a pair of antiderivatives. If we can evaluate both integrals, we get an <em>implicit</em> solution \\(H(y) = G(x) + C\\), where \\(H'(y) = 1/h(y)\\) and \\(G'(x) = g(x)\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.1 (Separation of Variables)</div>
    <div class="env-body">
        <p>Suppose \\(g\\) is continuous on an interval \\(I\\) and \\(h\\) is continuous and nonzero on an interval \\(J\\). If \\(H(y) = \\int \\frac{dy}{h(y)}\\) and \\(G(x) = \\int g(x)\\,dx\\), then every solution of \\(y' = g(x)h(y)\\) with values in \\(J\\) satisfies</p>
        \\[
        H(y) = G(x) + C.
        \\]
        <p>Moreover, if \\(h(y_0) = 0\\) for some \\(y_0\\), then \\(y(x) \\equiv y_0\\) is also a solution (a <strong>singular solution</strong> or <strong>equilibrium</strong>).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(y(x)\\) be a solution with \\(h(y(x)) \\neq 0\\) on the interval. Dividing the ODE by \\(h(y)\\):</p>
        \\[
        \\frac{1}{h(y)} \\frac{dy}{dx} = g(x).
        \\]
        <p>By the chain rule, the left side is \\(\\frac{d}{dx}[H(y(x))]\\). Integrating both sides with respect to \\(x\\) gives \\(H(y) = G(x) + C\\). When \\(h(y_0) = 0\\), the constant function \\(y \\equiv y_0\\) trivially satisfies \\(y' = g(x) \\cdot 0 = 0\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Population Growth</div>
    <div class="env-body">
        <p>Solve \\(\\frac{dy}{dx} = ky\\), \\(y(0) = y_0\\).</p>
        <p><strong>Step 1:</strong> Separate: \\(\\frac{dy}{y} = k\\,dx\\) (valid when \\(y \\neq 0\\)).</p>
        <p><strong>Step 2:</strong> Integrate: \\(\\ln|y| = kx + C_1\\).</p>
        <p><strong>Step 3:</strong> Solve for \\(y\\): \\(y = Ae^{kx}\\) where \\(A = \\pm e^{C_1}\\).</p>
        <p><strong>Step 4:</strong> Apply IC: \\(y_0 = A\\), so \\(y = y_0 e^{kx}\\).</p>
        <p>Note: \\(y \\equiv 0\\) is also a solution (the singular solution), recovered when \\(y_0 = 0\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Logistic Equation</div>
    <div class="env-body">
        <p>Solve \\(\\frac{dy}{dx} = ry\\left(1 - \\frac{y}{K}\\right)\\), \\(y(0) = y_0 > 0\\).</p>
        <p>Separate: \\(\\frac{dy}{y(1-y/K)} = r\\,dx\\). Use partial fractions:</p>
        \\[
        \\frac{1}{y(1-y/K)} = \\frac{1}{y} + \\frac{1/K}{1-y/K}.
        \\]
        <p>Integrating: \\(\\ln|y| - \\ln|1 - y/K| = rx + C\\). Exponentiating and applying the initial condition gives the logistic curve:</p>
        \\[
        y(x) = \\frac{K}{1 + \\left(\\frac{K}{y_0} - 1\\right)e^{-rx}}.
        \\]
        <p>Equilibria: \\(y \\equiv 0\\) and \\(y \\equiv K\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Warning: Lost Solutions</div>
    <div class="env-body">
        <p>When we divide by \\(h(y)\\), we assume \\(h(y) \\neq 0\\). Any value \\(y_0\\) where \\(h(y_0) = 0\\) gives a constant (equilibrium) solution that the separation method misses. <strong>Always check for equilibria separately.</strong></p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-separable-solution"></div>
`,
            visualizations: [
                {
                    id: 'viz-separable-solution',
                    title: 'Animated Separation of Variables',
                    description: 'Watch the three-step process: (1) the ODE is rewritten with \\(y\\)-terms on the left and \\(x\\)-terms on the right, (2) both sides are integrated, (3) solution curves appear. Drag the initial condition to see different solutions.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            scale: 30, originX: 280, originY: 280
                        });

                        var step = 0;
                        var y0 = 1.0;
                        var animT = 0;
                        var animating = false;

                        var drag = viz.addDraggable('ic', 0, y0, viz.colors.teal, 8, function(wx, wy) {
                            drag.x = 0;
                            y0 = Math.max(-4, Math.min(4, wy));
                            drag.y = y0;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Step Through', function() {
                            step = (step + 1) % 4;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) return;
                            animating = true;
                            step = 0;
                            animT = 0;
                            function tick() {
                                animT += 0.02;
                                if (animT > 1) {
                                    animT = 0;
                                    step++;
                                    if (step > 3) { step = 3; animating = false; draw(); return; }
                                }
                                draw();
                                if (animating) requestAnimationFrame(tick);
                            }
                            tick();
                        });

                        // Equation: dy/dx = -x/y  =>  y dy = -x dx  =>  y^2/2 = -x^2/2 + C  =>  x^2 + y^2 = C (circles)
                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var stepLabels = [
                                "dy/dx = -x/y",
                                "y dy = -x dx   (separated!)",
                                "y\u00B2/2 = -x\u00B2/2 + C   (integrated)",
                                "x\u00B2 + y\u00B2 = R\u00B2   (solution curves: circles)"
                            ];
                            viz.screenText('Step ' + step + ': ' + stepLabels[step], viz.width / 2, 20, viz.colors.white, 13);

                            if (step >= 3) {
                                // draw multiple solution circles
                                var R0 = Math.sqrt(y0 * y0);
                                for (var rr = 0.5; rr <= 5; rr += 0.7) {
                                    var col = (Math.abs(rr - R0) < 0.4) ? viz.colors.teal : viz.colors.blue + '44';
                                    var lw = (Math.abs(rr - R0) < 0.4) ? 2.5 : 1;
                                    ctx.strokeStyle = col;
                                    ctx.lineWidth = lw;
                                    ctx.beginPath();
                                    var sp = viz.toScreen(rr, 0);
                                    ctx.arc(viz.originX, viz.originY, rr * viz.scale, 0, Math.PI * 2);
                                    ctx.stroke();
                                }

                                // highlight the specific solution through (0, y0)
                                viz.drawPoint(0, y0, viz.colors.teal, '(0, ' + y0.toFixed(1) + ')', 6);
                            } else if (step >= 2) {
                                // show one integrated circle
                                var R = Math.abs(y0);
                                if (R > 0.1) {
                                    ctx.strokeStyle = viz.colors.teal;
                                    ctx.lineWidth = 2;
                                    ctx.beginPath();
                                    ctx.arc(viz.originX, viz.originY, R * viz.scale, 0, Math.PI * 2);
                                    ctx.stroke();
                                }
                                viz.drawPoint(0, y0, viz.colors.teal, null, 6);
                            } else if (step >= 1) {
                                // show direction field with separation arrows
                                drawDirectionField(ctx);
                                viz.drawPoint(0, y0, viz.colors.teal, null, 6);
                                // arrows indicating separation
                                viz.screenText('y-stuff on left, x-stuff on right', viz.width / 2, viz.height - 30, viz.colors.orange, 12);
                            } else {
                                drawDirectionField(ctx);
                                viz.drawPoint(0, y0, viz.colors.teal, null, 6);
                            }

                            viz.drawDraggables();
                        }

                        function drawDirectionField(ctx) {
                            var minX = Math.floor(-viz.originX / viz.scale);
                            var maxX = Math.ceil((viz.width - viz.originX) / viz.scale);
                            var minY = Math.floor(-(viz.height - viz.originY) / viz.scale);
                            var maxY = Math.ceil(viz.originY / viz.scale);
                            for (var x = minX; x <= maxX; x += 0.6) {
                                for (var y = minY; y <= maxY; y += 0.6) {
                                    if (Math.abs(y) < 0.05) continue;
                                    var s = -x / y;
                                    if (!isFinite(s)) continue;
                                    var angle = Math.atan(s);
                                    var len = 6;
                                    var sp = viz.toScreen(x, y);
                                    ctx.strokeStyle = viz.colors.text + '55';
                                    ctx.lineWidth = 0.8;
                                    ctx.beginPath();
                                    ctx.moveTo(sp[0] - len * Math.cos(angle), sp[1] + len * Math.sin(angle));
                                    ctx.lineTo(sp[0] + len * Math.cos(angle), sp[1] - len * Math.sin(angle));
                                    ctx.stroke();
                                }
                            }
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve the separable ODE \\(\\frac{dy}{dx} = \\frac{x^2}{1+y^2}\\) with \\(y(0) = 0\\).',
                    hint: 'Separate to get \\((1+y^2)\\,dy = x^2\\,dx\\). Integrate both sides.',
                    solution: 'Separating: \\((1+y^2)\\,dy = x^2\\,dx\\). Integrating: \\(y + \\frac{y^3}{3} = \\frac{x^3}{3} + C\\). With \\(y(0)=0\\): \\(C = 0\\). So \\(y + \\frac{y^3}{3} = \\frac{x^3}{3}\\), or equivalently \\(3y + y^3 = x^3\\). This defines \\(y\\) implicitly.'
                },
                {
                    question: 'Find all solutions of \\(y\' = y^2\\). What happens to the solution with \\(y(0) = 1\\) as \\(x \\to 1^-\\)?',
                    hint: 'Separate: \\(y^{-2}\\,dy = dx\\). Do not forget the equilibrium \\(y = 0\\).',
                    solution: 'Separating and integrating: \\(-1/y = x + C\\), so \\(y = -1/(x+C)\\). With \\(y(0)=1\\): \\(C = -1\\), giving \\(y = 1/(1-x)\\). As \\(x \\to 1^-\\), \\(y \\to +\\infty\\): <strong>finite-time blowup</strong>. The equilibrium \\(y \\equiv 0\\) is also a solution.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Examples — Separable Equations in Practice
        // ================================================================
        {
            id: 'sec-examples-sep',
            title: 'Worked Examples',
            content: `
<h2>Separable Equations in Practice</h2>

<p>Separation of variables is one of the most widely applicable techniques in differential equations. Let us work through several examples that illustrate common patterns and pitfalls.</p>

<div class="env-block example">
    <div class="env-title">Example 2.1: Newton's Law of Cooling</div>
    <div class="env-body">
        <p>A body at temperature \\(T\\) cools in an environment at temperature \\(T_e\\). Newton's law states:</p>
        \\[
        \\frac{dT}{dt} = -k(T - T_e), \\quad k > 0.
        \\]
        <p><strong>Solution.</strong> Let \\(u = T - T_e\\), so \\(du/dt = -ku\\). Separating: \\(du/u = -k\\,dt\\). Integrating: \\(\\ln|u| = -kt + C\\), so \\(u = Ae^{-kt}\\), giving</p>
        \\[
        T(t) = T_e + (T_0 - T_e)e^{-kt},
        \\]
        <p>where \\(T_0 = T(0)\\). The temperature approaches \\(T_e\\) exponentially.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2.2: Radioactive Decay Chain</div>
    <div class="env-body">
        <p>A substance decays at a rate proportional to its amount: \\(dy/dt = -\\lambda y\\). This is the same separable form as exponential growth, giving \\(y(t) = y_0 e^{-\\lambda t}\\). The <strong>half-life</strong> is \\(t_{1/2} = \\ln 2/\\lambda\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2.3: A Nonlinear Example</div>
    <div class="env-body">
        <p>Solve \\(\\frac{dy}{dx} = \\frac{y \\cos x}{1 + 2y^2}\\), \\(y(0) = 1\\).</p>
        <p><strong>Step 1:</strong> Separate: \\(\\frac{1+2y^2}{y}\\,dy = \\cos x\\,dx\\), i.e., \\(\\left(\\frac{1}{y} + 2y\\right)\\,dy = \\cos x\\,dx\\).</p>
        <p><strong>Step 2:</strong> Integrate: \\(\\ln|y| + y^2 = \\sin x + C\\).</p>
        <p><strong>Step 3:</strong> Apply IC: \\(0 + 1 = 0 + C\\), so \\(C = 1\\).</p>
        <p><strong>Solution:</strong> \\(\\ln|y| + y^2 = \\sin x + 1\\) (implicit).</p>
        <p>Not every separable equation yields an explicit formula. Implicit solutions are perfectly valid.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2.4: An ODE That Looks Separable But Isn't</div>
    <div class="env-body">
        <p>Is \\(y' = x + y\\) separable? No. We cannot write \\(x + y\\) as a product \\(g(x)h(y)\\). The sum structure prevents separation. This equation is linear (Chapter 1 methods apply), but not separable.</p>
        <p>Contrast with \\(y' = xy\\): here \\(g(x) = x\\) and \\(h(y) = y\\), so it is separable.</p>
    </div>
</div>

<h3>Orthogonal Trajectories</h3>

<p>A family of curves \\(F(x,y) = C\\) has, at each point, a tangent slope. The <strong>orthogonal trajectories</strong> are curves that cross the family at right angles. If the family satisfies \\(dy/dx = f(x,y)\\), then the orthogonal trajectories satisfy</p>
\\[
\\frac{dy}{dx} = -\\frac{1}{f(x,y)}.
\\]

<div class="env-block example">
    <div class="env-title">Example 2.5: Orthogonal Trajectories of Circles</div>
    <div class="env-body">
        <p>The family \\(x^2 + y^2 = C\\) consists of circles centered at the origin. Differentiating: \\(2x + 2y\\,y' = 0\\), so \\(y' = -x/y\\). The orthogonal trajectories satisfy</p>
        \\[
        y' = \\frac{y}{x}.
        \\]
        <p>Separating: \\(dy/y = dx/x\\). Integrating: \\(\\ln|y| = \\ln|x| + C\\), so \\(y = kx\\). The orthogonal trajectories are lines through the origin, exactly as geometry predicts.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-separable-examples"></div>
`,
            visualizations: [
                {
                    id: 'viz-separable-examples',
                    title: 'Separable Equations Gallery',
                    description: 'Explore solution families for several separable ODEs. Drag the constant \\(C\\) slider to sweep through the family of solutions.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            scale: 40
                        });

                        var exIdx = 0;
                        var cVal = 1.0;
                        var examples = [
                            {
                                label: "y' = ky  =>  y = Ce^(kx)",
                                draw: function(ctx, C) {
                                    for (var cc = -3; cc <= 3; cc += 0.5) {
                                        var c = cc || 0.01;
                                        var col = (Math.abs(c - C) < 0.3) ? viz.colors.teal : viz.colors.blue + '44';
                                        var lw = (Math.abs(c - C) < 0.3) ? 2.5 : 1;
                                        viz.drawFunction(function(x) { return c * Math.exp(x); }, -7, 7, col, lw);
                                    }
                                }
                            },
                            {
                                label: "y' = -x/y  =>  x\u00B2+y\u00B2 = C (circles)",
                                draw: function(ctx, C) {
                                    for (var r = 0.5; r <= 5; r += 0.5) {
                                        var col = (Math.abs(r - Math.abs(C)) < 0.3) ? viz.colors.teal : viz.colors.blue + '44';
                                        var lw = (Math.abs(r - Math.abs(C)) < 0.3) ? 2.5 : 1;
                                        ctx.strokeStyle = col;
                                        ctx.lineWidth = lw;
                                        ctx.beginPath();
                                        ctx.arc(viz.originX, viz.originY, r * viz.scale, 0, Math.PI * 2);
                                        ctx.stroke();
                                    }
                                }
                            },
                            {
                                label: "Logistic: y' = y(1-y/3)",
                                draw: function(ctx, C) {
                                    var K = 3;
                                    for (var y0 = 0.2; y0 <= 5; y0 += 0.4) {
                                        var col = (Math.abs(y0 - C) < 0.25) ? viz.colors.teal : viz.colors.blue + '44';
                                        var lw = (Math.abs(y0 - C) < 0.25) ? 2.5 : 1;
                                        viz.drawFunction(function(x) {
                                            return K / (1 + (K / y0 - 1) * Math.exp(-x));
                                        }, -7, 7, col, lw);
                                    }
                                    // equilibria
                                    viz.drawFunction(function(x) { return 0; }, -7, 7, viz.colors.red + '88', 1.5);
                                    viz.drawFunction(function(x) { return K; }, -7, 7, viz.colors.red + '88', 1.5);
                                }
                            }
                        ];

                        VizEngine.createButton(controls, 'Next Example', function() {
                            exIdx = (exIdx + 1) % examples.length;
                            draw();
                        });
                        VizEngine.createSlider(controls, 'C', -3, 5, cVal, 0.1, function(v) {
                            cVal = v;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            examples[exIdx].draw(ctx, cVal);
                            viz.screenText(examples[exIdx].label, viz.width / 2, 20, viz.colors.white, 13);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(\\frac{dy}{dx} = \\frac{e^x}{e^y}\\) with \\(y(0) = 0\\).',
                    hint: 'Rewrite as \\(e^y\\,dy = e^x\\,dx\\).',
                    solution: 'Separating: \\(e^y\\,dy = e^x\\,dx\\). Integrating: \\(e^y = e^x + C\\). IC: \\(1 = 1 + C\\), so \\(C = 0\\). Therefore \\(e^y = e^x\\), i.e., \\(y = x\\). (The ODE \\(y\' = e^{x-y}\\) has the trivial solution \\(y = x\\).)'
                },
                {
                    question: 'Find the orthogonal trajectories of the family \\(y = Cx^2\\) (parabolas).',
                    hint: 'Differentiate \\(y = Cx^2\\) to eliminate \\(C\\): \\(y\' = 2Cx = 2y/x\\). The orthogonal trajectories satisfy \\(y\' = -x/(2y)\\).',
                    solution: 'From \\(y = Cx^2\\): \\(C = y/x^2\\), so \\(y\' = 2y/x\\). Orthogonal: \\(y\' = -x/(2y)\\). Separating: \\(2y\\,dy = -x\\,dx\\). Integrating: \\(y^2 = -x^2/2 + C\\), i.e., \\(x^2/2 + y^2 = C\\). These are ellipses with semi-axis ratio \\(\\sqrt{2}:1\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Exact Equations
        // ================================================================
        {
            id: 'sec-exact',
            title: 'Exact Equations',
            content: `
<h2>Exact Equations</h2>

<div class="env-block intuition">
    <div class="env-title">The Key Insight</div>
    <div class="env-body">
        <p>Recall from multivariable calculus: if \\(F(x,y)\\) is a smooth function, its total differential is</p>
        \\[
        dF = F_x\\,dx + F_y\\,dy.
        \\]
        <p>Setting \\(dF = 0\\) gives the equation \\(F_x\\,dx + F_y\\,dy = 0\\), whose solutions are the level curves \\(F(x,y) = C\\). So if we can recognize an ODE \\(M\\,dx + N\\,dy = 0\\) as a total differential, the solution is immediate: find \\(F\\) with \\(F_x = M\\) and \\(F_y = N\\).</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Exact Equation)</div>
    <div class="env-body">
        <p>The equation \\(M(x,y)\\,dx + N(x,y)\\,dy = 0\\) is <strong>exact</strong> if there exists a function \\(F(x,y)\\) such that</p>
        \\[
        F_x = M \\quad \\text{and} \\quad F_y = N.
        \\]
        <p>The function \\(F\\) is called a <strong>potential function</strong> (or first integral), and the general solution is \\(F(x,y) = C\\).</p>
    </div>
</div>

<h3>The Exactness Test</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.2 (Exactness Criterion)</div>
    <div class="env-body">
        <p>Suppose \\(M\\) and \\(N\\) have continuous first partial derivatives on a simply connected region \\(D\\). Then \\(M\\,dx + N\\,dy = 0\\) is exact if and only if</p>
        \\[
        \\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}.
        \\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body">
        <p><strong>(\\(\\Rightarrow\\))</strong> If \\(F\\) exists with \\(F_x = M\\) and \\(F_y = N\\), then \\(M_y = F_{xy} = F_{yx} = N_x\\) (equality of mixed partials).</p>
        <p><strong>(\\(\\Leftarrow\\))</strong> If \\(M_y = N_x\\) on a simply connected region, we construct \\(F\\) explicitly: set</p>
        \\[
        F(x,y) = \\int M(x,y)\\,dx + \\phi(y),
        \\]
        <p>then determine \\(\\phi(y)\\) from the condition \\(F_y = N\\). The hypothesis \\(M_y = N_x\\) ensures that \\(\\phi'(y)\\) depends only on \\(y\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>Finding the Potential Function</h3>

<p>Given that \\(M_y = N_x\\), here is the algorithm:</p>

<ol>
    <li>Integrate \\(M\\) with respect to \\(x\\) (treating \\(y\\) as constant): \\(F = \\int M\\,dx + \\phi(y)\\).</li>
    <li>Differentiate the result with respect to \\(y\\) and set it equal to \\(N\\): \\(\\frac{\\partial}{\\partial y}\\left[\\int M\\,dx\\right] + \\phi'(y) = N\\).</li>
    <li>Solve for \\(\\phi'(y)\\) and integrate to find \\(\\phi(y)\\).</li>
    <li>The solution is \\(F(x,y) = C\\).</li>
</ol>

<div class="env-block example">
    <div class="env-title">Example 2.6</div>
    <div class="env-body">
        <p>Solve \\((2xy + 3)\\,dx + (x^2 - 1)\\,dy = 0\\).</p>
        <p><strong>Check exactness:</strong> \\(M = 2xy + 3\\), \\(N = x^2 - 1\\). Then \\(M_y = 2x\\) and \\(N_x = 2x\\). Since \\(M_y = N_x\\), the equation is exact.</p>
        <p><strong>Find \\(F\\):</strong></p>
        \\[F = \\int (2xy + 3)\\,dx = x^2y + 3x + \\phi(y).\\]
        <p>Differentiate: \\(F_y = x^2 + \\phi'(y) = N = x^2 - 1\\), so \\(\\phi'(y) = -1\\), hence \\(\\phi(y) = -y\\).</p>
        <p><strong>Solution:</strong> \\(x^2y + 3x - y = C\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2.7</div>
    <div class="env-body">
        <p>Solve \\((ye^{xy} + 2x)\\,dx + (xe^{xy} - 1)\\,dy = 0\\).</p>
        <p><strong>Check:</strong> \\(M_y = e^{xy} + xye^{xy}\\) and \\(N_x = e^{xy} + xye^{xy}\\). Exact.</p>
        <p><strong>Find \\(F\\):</strong> It is easier to integrate \\(N\\) with respect to \\(y\\):</p>
        \\[F = \\int (xe^{xy} - 1)\\,dy = e^{xy} - y + \\psi(x).\\]
        <p>Then \\(F_x = ye^{xy} + \\psi'(x) = M = ye^{xy} + 2x\\), so \\(\\psi'(x) = 2x\\), hence \\(\\psi(x) = x^2\\).</p>
        <p><strong>Solution:</strong> \\(e^{xy} - y + x^2 = C\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-exact-level-curves"></div>
<div class="viz-placeholder" data-viz="viz-exactness-test"></div>
`,
            visualizations: [
                {
                    id: 'viz-exact-level-curves',
                    title: 'Exact Equations: Level Curves of F(x,y)',
                    description: 'For an exact equation, the solutions are level curves \\(F(x,y) = C\\). The heatmap shows \\(F\\) values; contour lines are solutions. Drag the \\(C\\) slider to highlight a specific level curve.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            scale: 40
                        });

                        var cVal = 3.0;
                        var fIdx = 0;
                        var functions = [
                            {
                                label: "F = x\u00B2y + 3x - y",
                                F: function(x, y) { return x*x*y + 3*x - y; },
                                range: [-4, 4, -4, 4]
                            },
                            {
                                label: "F = x\u00B2 + y\u00B2 (circles)",
                                F: function(x, y) { return x*x + y*y; },
                                range: [-4, 4, -4, 4]
                            },
                            {
                                label: "F = xy + x\u00B2 - y\u00B2",
                                F: function(x, y) { return x*y + x*x - y*y; },
                                range: [-4, 4, -4, 4]
                            }
                        ];

                        VizEngine.createSlider(controls, 'C', -10, 10, cVal, 0.5, function(v) {
                            cVal = v;
                            draw();
                        });
                        VizEngine.createButton(controls, 'Next F', function() {
                            fIdx = (fIdx + 1) % functions.length;
                            draw();
                        });

                        function draw() {
                            var fn = functions[fIdx];
                            var r = fn.range;

                            // heatmap
                            viz.drawHeatmap(fn.F, [r[0], r[1]], [r[2], r[3]], 'coolwarm');

                            // draw contour lines by marching
                            var ctx = viz.ctx;
                            var step = 0.05;
                            var xMin = r[0], xMax = r[1], yMin = r[2], yMax = r[3];

                            // contour at C
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2.5;
                            drawContour(ctx, fn.F, cVal, xMin, xMax, yMin, yMax, step);

                            // a few other contours
                            for (var cc = -10; cc <= 10; cc += 2) {
                                if (Math.abs(cc - cVal) < 0.5) continue;
                                ctx.strokeStyle = '#ffffff33';
                                ctx.lineWidth = 0.8;
                                drawContour(ctx, fn.F, cc, xMin, xMax, yMin, yMax, step);
                            }

                            // axes overlay
                            ctx.strokeStyle = viz.colors.axis + '88';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(0, viz.originY);
                            ctx.lineTo(viz.width, viz.originY);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, 0);
                            ctx.lineTo(viz.originX, viz.height);
                            ctx.stroke();

                            // labels
                            ctx.fillStyle = '#000000aa';
                            ctx.fillRect(0, 0, viz.width, 32);
                            viz.screenText(fn.label + '  |  C = ' + cVal.toFixed(1), viz.width / 2, 16, viz.colors.white, 13);
                        }

                        function drawContour(ctx, F, C, xMin, xMax, yMin, yMax, step) {
                            // Simple marching squares contour
                            ctx.beginPath();
                            var drawn = false;
                            for (var x = xMin; x < xMax; x += step) {
                                for (var y = yMin; y < yMax; y += step) {
                                    var v00 = F(x, y) - C;
                                    var v10 = F(x + step, y) - C;
                                    var v01 = F(x, y + step) - C;
                                    var v11 = F(x + step, y + step) - C;

                                    var edges = [];
                                    if (v00 * v10 < 0) {
                                        var t = v00 / (v00 - v10);
                                        edges.push(viz.toScreen(x + t * step, y));
                                    }
                                    if (v10 * v11 < 0) {
                                        var t = v10 / (v10 - v11);
                                        edges.push(viz.toScreen(x + step, y + t * step));
                                    }
                                    if (v01 * v11 < 0) {
                                        var t = v01 / (v01 - v11);
                                        edges.push(viz.toScreen(x + t * step, y + step));
                                    }
                                    if (v00 * v01 < 0) {
                                        var t = v00 / (v00 - v01);
                                        edges.push(viz.toScreen(x, y + t * step));
                                    }

                                    if (edges.length >= 2) {
                                        ctx.moveTo(edges[0][0], edges[0][1]);
                                        ctx.lineTo(edges[1][0], edges[1][1]);
                                        drawn = true;
                                    }
                                }
                            }
                            if (drawn) ctx.stroke();
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-exactness-test',
                    title: 'Exactness Test: M_y vs N_x',
                    description: 'Enter (or toggle) an equation \\(M\\,dx + N\\,dy = 0\\). The grid shows \\(M_y\\) (blue) and \\(N_x\\) (orange) at sample points. Green means they match (exact); red means mismatch.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            scale: 50, originX: 280, originY: 200
                        });

                        var eqIdx = 0;
                        var eqs = [
                            {
                                label: "M = 2xy+3, N = x\u00B2-1  (exact: M_y=N_x=2x)",
                                M: function(x, y) { return 2*x*y + 3; },
                                N: function(x, y) { return x*x - 1; },
                                My: function(x, y) { return 2*x; },
                                Nx: function(x, y) { return 2*x; },
                                exact: true
                            },
                            {
                                label: "M = y, N = x\u00B2  (not exact: M_y=1, N_x=2x)",
                                M: function(x, y) { return y; },
                                N: function(x, y) { return x*x; },
                                My: function(x, y) { return 1; },
                                Nx: function(x, y) { return 2*x; },
                                exact: false
                            },
                            {
                                label: "M = 2x+y\u00B2, N = 2xy+1  (exact: M_y=N_x=2y)",
                                M: function(x, y) { return 2*x + y*y; },
                                N: function(x, y) { return 2*x*y + 1; },
                                My: function(x, y) { return 2*y; },
                                Nx: function(x, y) { return 2*y; },
                                exact: true
                            },
                            {
                                label: "M = x+y, N = x-y  (not exact: M_y=1, N_x=1 ... wait, exact!)",
                                M: function(x, y) { return x+y; },
                                N: function(x, y) { return x-y; },
                                My: function(x, y) { return 1; },
                                Nx: function(x, y) { return 1; },
                                exact: true
                            }
                        ];

                        VizEngine.createButton(controls, 'Next Equation', function() {
                            eqIdx = (eqIdx + 1) % eqs.length;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var eq = eqs[eqIdx];

                            var spacing = 1;
                            var minX = Math.floor(-viz.originX / viz.scale);
                            var maxX = Math.ceil((viz.width - viz.originX) / viz.scale);
                            var minY = Math.floor(-(viz.height - viz.originY) / viz.scale);
                            var maxY = Math.ceil(viz.originY / viz.scale);

                            for (var x = minX; x <= maxX; x += spacing) {
                                for (var y = minY; y <= maxY; y += spacing) {
                                    var my = eq.My(x, y);
                                    var nx = eq.Nx(x, y);
                                    var match = Math.abs(my - nx) < 0.01;
                                    var sp = viz.toScreen(x, y);

                                    // background indicator
                                    ctx.fillStyle = match ? viz.colors.green + '33' : viz.colors.red + '33';
                                    ctx.fillRect(sp[0] - 18, sp[1] - 12, 36, 24);

                                    // values
                                    ctx.font = '9px -apple-system,sans-serif';
                                    ctx.textAlign = 'center';
                                    ctx.textBaseline = 'bottom';
                                    ctx.fillStyle = viz.colors.blue;
                                    ctx.fillText(my.toFixed(1), sp[0], sp[1] - 1);
                                    ctx.textBaseline = 'top';
                                    ctx.fillStyle = viz.colors.orange;
                                    ctx.fillText(nx.toFixed(1), sp[0], sp[1] + 1);
                                }
                            }

                            // Label
                            ctx.fillStyle = '#0c0c20cc';
                            ctx.fillRect(0, 0, viz.width, 36);
                            viz.screenText(eq.label, viz.width / 2, 12, viz.colors.white, 11);
                            // Legend
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(10, 22, 8, 8);
                            viz.screenText('M_y', 30, 26, viz.colors.blue, 10, 'left');
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(60, 22, 8, 8);
                            viz.screenText('N_x', 80, 26, viz.colors.orange, 10, 'left');

                            var verdict = eq.exact ? 'EXACT (M_y = N_x everywhere)' : 'NOT EXACT (M_y \u2260 N_x)';
                            var vColor = eq.exact ? viz.colors.green : viz.colors.red;
                            viz.screenText(verdict, viz.width / 2, viz.height - 15, vColor, 13);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Determine whether \\((3x^2y + y^3)\\,dx + (x^3 + 3xy^2)\\,dy = 0\\) is exact, and if so, solve it.',
                    hint: 'Compute \\(M_y\\) and \\(N_x\\). If they match, integrate \\(M\\) with respect to \\(x\\).',
                    solution: '\\(M = 3x^2y + y^3\\), \\(N = x^3 + 3xy^2\\). Then \\(M_y = 3x^2 + 3y^2\\) and \\(N_x = 3x^2 + 3y^2\\). Exact! Integrate \\(M\\): \\(F = x^3y + xy^3 + \\phi(y)\\). Then \\(F_y = x^3 + 3xy^2 + \\phi\'(y) = N = x^3 + 3xy^2\\), so \\(\\phi\'(y) = 0\\), \\(\\phi(y) = 0\\). Solution: \\(x^3y + xy^3 = C\\), i.e., \\(xy(x^2 + y^2) = C\\).'
                },
                {
                    question: 'Is \\((y\\cos x + 2x)\\,dx + (\\sin x + 2y)\\,dy = 0\\) exact? Solve it.',
                    hint: 'Check: \\(M_y = \\cos x\\) and \\(N_x = ?\\).',
                    solution: '\\(M_y = \\cos x\\), \\(N_x = \\cos x\\). Exact. \\(F = \\int M\\,dx = y\\sin x + x^2 + \\phi(y)\\). \\(F_y = \\sin x + \\phi\'(y) = \\sin x + 2y\\), so \\(\\phi\'(y) = 2y\\), \\(\\phi(y) = y^2\\). Solution: \\(y\\sin x + x^2 + y^2 = C\\).'
                },
                {
                    question: 'Show that every separable equation \\(g(x)\\,dx + h(y)\\,dy = 0\\) is automatically exact.',
                    hint: 'What is \\(M_y\\) when \\(M = g(x)\\)?',
                    solution: '\\(M = g(x)\\), \\(N = h(y)\\). Then \\(M_y = 0\\) and \\(N_x = 0\\), so \\(M_y = N_x = 0\\). Every separable equation is exact. The potential function is \\(F(x,y) = G(x) + H(y)\\) where \\(G\' = g\\) and \\(H\' = h\\). Separable equations are a special case of exact equations.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Integrating Factors for Exact Equations
        // ================================================================
        {
            id: 'sec-integrating-factors-exact',
            title: 'Integrating Factors',
            content: `
<h2>Integrating Factors for Non-Exact Equations</h2>

<div class="env-block intuition">
    <div class="env-title">The Idea</div>
    <div class="env-body">
        <p>When \\(M_y \\neq N_x\\), the equation \\(M\\,dx + N\\,dy = 0\\) is not exact. But sometimes we can multiply through by a cleverly chosen function \\(\\mu(x,y)\\) to <em>make</em> it exact. This \\(\\mu\\) is called an <strong>integrating factor</strong>.</p>
        <p>This is exactly what we did in Chapter 1: for the linear ODE \\(y' + P(x)y = Q(x)\\), the integrating factor \\(\\mu = e^{\\int P\\,dx}\\) turned the left side into \\((\\mu y)'\\). Now we generalize the idea.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Integrating Factor)</div>
    <div class="env-body">
        <p>A function \\(\\mu(x,y) \\neq 0\\) is an <strong>integrating factor</strong> for \\(M\\,dx + N\\,dy = 0\\) if</p>
        \\[
        (\\mu M)\\,dx + (\\mu N)\\,dy = 0
        \\]
        <p>is exact, i.e., \\(\\frac{\\partial}{\\partial y}(\\mu M) = \\frac{\\partial}{\\partial x}(\\mu N)\\).</p>
    </div>
</div>

<p>Expanding the exactness condition gives the PDE</p>
\\[
\\mu_y M + \\mu M_y = \\mu_x N + \\mu N_x,
\\]
<p>which is generally harder to solve than the original ODE. However, two special cases are tractable:</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.3 (Special Integrating Factors)</div>
    <div class="env-body">
        <ol>
            <li>If \\(\\displaystyle\\frac{M_y - N_x}{N}\\) depends only on \\(x\\), then \\(\\mu(x) = \\exp\\!\\left(\\int \\frac{M_y - N_x}{N}\\,dx\\right)\\) is an integrating factor.</li>
            <li>If \\(\\displaystyle\\frac{N_x - M_y}{M}\\) depends only on \\(y\\), then \\(\\mu(y) = \\exp\\!\\left(\\int \\frac{N_x - M_y}{M}\\,dy\\right)\\) is an integrating factor.</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof of (1)</div>
    <div class="env-body">
        <p>If \\(\\mu = \\mu(x)\\), then \\(\\mu_y = 0\\). The exactness condition becomes \\(\\mu M_y = \\mu' N + \\mu N_x\\), i.e.,</p>
        \\[
        \\frac{\\mu'}{\\mu} = \\frac{M_y - N_x}{N}.
        \\]
        <p>This is a separable ODE in \\(\\mu(x)\\) provided the right side depends only on \\(x\\). Integrating: \\(\\ln|\\mu| = \\int \\frac{M_y - N_x}{N}\\,dx\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2.8</div>
    <div class="env-body">
        <p>Solve \\(y\\,dx + (2xy - e^{-2y})\\,dy = 0\\).</p>
        <p><strong>Check:</strong> \\(M = y\\), \\(N = 2xy - e^{-2y}\\). \\(M_y = 1\\), \\(N_x = 2y\\). Not exact.</p>
        <p>Try \\(\\frac{N_x - M_y}{M} = \\frac{2y - 1}{y} = 2 - 1/y\\). This depends only on \\(y\\), so</p>
        \\[
        \\mu(y) = \\exp\\!\\left(\\int \\left(2 - \\frac{1}{y}\\right)\\,dy\\right) = \\exp(2y - \\ln y) = \\frac{e^{2y}}{y}.
        \\]
        <p>Multiplying through: \\(e^{2y}\\,dx + \\left(2xe^{2y} - \\frac{1}{y}\\right)\\,dy = 0\\). Check: \\((\\mu M)_y = 2e^{2y}\\) and \\((\\mu N)_x = 2e^{2y}\\). Exact!</p>
        <p>\\(F = \\int e^{2y}\\,dx = xe^{2y} + \\phi(y)\\). \\(F_y = 2xe^{2y} + \\phi'(y) = 2xe^{2y} - 1/y\\), so \\(\\phi'(y) = -1/y\\), \\(\\phi(y) = -\\ln|y|\\).</p>
        <p><strong>Solution:</strong> \\(xe^{2y} - \\ln|y| = C\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">When Neither Special Case Works</div>
    <div class="env-body">
        <p>If neither \\((M_y - N_x)/N\\) nor \\((N_x - M_y)/M\\) is a function of a single variable, finding an integrating factor is generally difficult. One can try \\(\\mu = x^a y^b\\) and solve for \\(a, b\\), or look for other structured forms. In practice, most equations encountered in coursework fall into the two special cases above.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Show that \\((y^2 + y)\\,dx - x\\,dy = 0\\) is not exact. Find an integrating factor \\(\\mu(x)\\) or \\(\\mu(y)\\) and solve.',
                    hint: 'Compute \\((M_y - N_x)/N = (2y+1-(-1))/(-x) = -(2y+2)/x\\). Not a function of \\(x\\) alone. Try the other formula: \\((N_x - M_y)/M\\).',
                    solution: '\\(M = y^2+y\\), \\(N = -x\\). \\(M_y = 2y+1\\), \\(N_x = -1\\). \\((N_x - M_y)/M = (-1 - 2y - 1)/(y^2+y) = -2(y+1)/(y(y+1)) = -2/y\\). Depends only on \\(y\\)! So \\(\\mu(y) = e^{\\int -2/y\\,dy} = y^{-2}\\). Multiply: \\((1+1/y)\\,dx - x/y^2\\,dy = 0\\). Check: \\((\\mu M)_y = -1/y^2\\), \\((\\mu N)_x = -1/y^2\\). Exact. \\(F = x + x/y + \\phi(y)\\). Nope, let us redo: \\(F = \\int (1 + 1/y)\\,dx = x + x/y + \\phi(y)\\). \\(F_y = -x/y^2 + \\phi\'(y) = -x/y^2\\), so \\(\\phi\'(y) = 0\\). Solution: \\(x + x/y = C\\), i.e., \\(x(y+1)/y = C\\).'
                },
                {
                    question: 'The equation \\((3xy + y^2)\\,dx + (x^2 + xy)\\,dy = 0\\) is not exact. Try \\(\\mu = x^a y^b\\) and find \\(a, b\\).',
                    hint: 'After multiplying by \\(x^a y^b\\), the exactness condition becomes \\((b+1)(3xy+y^2)x^a y^{b-1} \\cdot \\ldots\\). Alternatively, expand \\((\\mu M)_y = (\\mu N)_x\\) and match powers.',
                    solution: '\\(M = 3xy + y^2\\), \\(N = x^2 + xy\\). \\(M_y = 3x + 2y\\), \\(N_x = 2x + y\\). Multiply by \\(\\mu = x^a y^b\\): exactness requires \\((x^a y^b M)_y = (x^a y^b N)_x\\). Expanding: \\(x^a(b \\cdot y^{b-1}(3xy+y^2) + y^b(3x+2y)) = y^b(a\\cdot x^{a-1}(x^2+xy) + x^a(2x+y))\\). Matching the \\(x^{a+1}y^b\\) terms: \\(3b + 3 = a + 2\\), so \\(a = 3b+1\\). Matching \\(x^a y^{b+1}\\) terms: \\(b + 2 = a + 1\\), so \\(a = b+1\\). From \\(3b+1 = b+1\\): \\(b = 0\\), \\(a = 1\\). So \\(\\mu = x\\). Verify: \\((3x^2y+xy^2)_y = 3x^2+2xy\\) and \\((x^3+x^2y)_x = 3x^2+2xy\\). Exact! \\(F = x^3y + x^2y^2/2\\). Solution: \\(x^3y + \\frac{1}{2}x^2y^2 = C\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Substitutions (Homogeneous, Bernoulli)
        // ================================================================
        {
            id: 'sec-substitutions',
            title: 'Substitutions',
            content: `
<h2>Reduction by Substitution</h2>

<p>Many first-order ODEs that are neither separable nor exact can be <em>reduced</em> to one of those forms by a clever change of variable. Two classical substitutions are the <strong>homogeneous substitution</strong> and the <strong>Bernoulli substitution</strong>.</p>

<h3>Homogeneous Equations</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Homogeneous ODE)</div>
    <div class="env-body">
        <p>A first-order ODE \\(y' = f(x,y)\\) is <strong>homogeneous</strong> (in the sense of Euler) if \\(f(tx, ty) = f(x,y)\\) for all \\(t > 0\\). Equivalently, \\(f\\) can be written as a function of the ratio \\(y/x\\):</p>
        \\[
        y' = \\phi\\!\\left(\\frac{y}{x}\\right).
        \\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Terminology Warning</div>
    <div class="env-body">
        <p>"Homogeneous" here means something different from the "homogeneous linear ODE" \\(y' + P(x)y = 0\\) of Chapter 1. The two uses are unfortunately entrenched in the literature. Context always clarifies which meaning is intended.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.4 (Homogeneous Substitution)</div>
    <div class="env-body">
        <p>The substitution \\(v = y/x\\) (so \\(y = vx\\), \\(y' = v + xv'\\)) transforms a homogeneous equation \\(y' = \\phi(y/x)\\) into the separable equation</p>
        \\[
        \\frac{dv}{\\phi(v) - v} = \\frac{dx}{x}.
        \\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Substituting \\(y = vx\\) into \\(y' = \\phi(y/x)\\) gives \\(v + xv' = \\phi(v)\\), hence \\(xv' = \\phi(v) - v\\). If \\(\\phi(v) \\neq v\\), separating: \\(\\frac{dv}{\\phi(v) - v} = \\frac{dx}{x}\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2.9</div>
    <div class="env-body">
        <p>Solve \\(y' = \\frac{x^2 + y^2}{2xy}\\).</p>
        <p><strong>Check:</strong> Replace \\((x,y)\\) by \\((tx,ty)\\): \\(\\frac{t^2x^2 + t^2y^2}{2t^2xy} = \\frac{x^2+y^2}{2xy}\\). Homogeneous.</p>
        <p>Set \\(v = y/x\\): \\(\\phi(v) = \\frac{1+v^2}{2v}\\). Then \\(xv' = \\frac{1+v^2}{2v} - v = \\frac{1-v^2}{2v}\\).</p>
        <p>Separate: \\(\\frac{2v}{1-v^2}\\,dv = \\frac{dx}{x}\\). Integrate: \\(-\\ln|1-v^2| = \\ln|x| + C\\), so \\(|x(1-v^2)| = A\\).</p>
        <p>Substituting back: \\(x\\left(1 - \\frac{y^2}{x^2}\\right) = \\frac{x^2 - y^2}{x} = A\\), i.e., \\(x^2 - y^2 = Ax\\).</p>
    </div>
</div>

<h3>Bernoulli Equations</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Bernoulli Equation)</div>
    <div class="env-body">
        <p>A <strong>Bernoulli equation</strong> is an ODE of the form</p>
        \\[
        y' + P(x)y = Q(x)y^n,
        \\]
        <p>where \\(n \\neq 0, 1\\). (When \\(n = 0\\) or \\(n = 1\\), the equation is linear.)</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.5 (Bernoulli Substitution)</div>
    <div class="env-body">
        <p>The substitution \\(w = y^{1-n}\\) transforms the Bernoulli equation into the <strong>linear</strong> equation</p>
        \\[
        w' + (1-n)P(x)w = (1-n)Q(x).
        \\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Divide the Bernoulli equation by \\(y^n\\): \\(y^{-n}y' + P(x)y^{1-n} = Q(x)\\). Since \\(w = y^{1-n}\\), we have \\(w' = (1-n)y^{-n}y'\\), so \\(y^{-n}y' = w'/(1-n)\\). Substituting:</p>
        \\[
        \\frac{w'}{1-n} + P(x)w = Q(x), \\quad \\text{i.e.,} \\quad w' + (1-n)P(x)w = (1-n)Q(x).
        \\]
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2.10</div>
    <div class="env-body">
        <p>Solve \\(y' - y = -y^2\\) (Bernoulli with \\(n = 2\\)).</p>
        <p>Set \\(w = y^{1-2} = y^{-1}\\). Then \\(w' + (-1)(-1)w = (-1)(-1)\\), i.e., \\(w' + w = 1\\).</p>
        <p>This is a first-order linear ODE. Integrating factor: \\(e^x\\). Solution: \\(we^x = \\int e^x\\,dx = e^x + C\\), so \\(w = 1 + Ce^{-x}\\).</p>
        <p>Substituting back: \\(y = 1/w = \\frac{1}{1 + Ce^{-x}}\\). (Compare with the logistic equation!)</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-homogeneous-substitution"></div>
<div class="viz-placeholder" data-viz="viz-bernoulli"></div>
`,
            visualizations: [
                {
                    id: 'viz-homogeneous-substitution',
                    title: 'Homogeneous Substitution v = y/x',
                    description: 'Left: the original (x,y)-plane with solution curves. Right: the (x,v)-plane after the substitution \\(v=y/x\\), where the equation becomes separable. Watch how curves transform.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;
                        var halfW = W / 2 - 10;

                        function draw() {
                            viz.clear();

                            // Left panel: original (x,y) plane
                            // y' = (x^2 + y^2)/(2xy)  =>  x^2 - y^2 = Ax
                            ctx.save();
                            ctx.beginPath();
                            ctx.rect(0, 0, halfW, H);
                            ctx.clip();

                            // axes
                            var ox1 = halfW / 2, oy1 = H / 2, sc1 = 30;
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(0, oy1); ctx.lineTo(halfW, oy1); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(ox1, 0); ctx.lineTo(ox1, H); ctx.stroke();

                            // solution curves: x^2 - y^2 = Ax => x^2 - Ax - y^2 = 0 => (x-A/2)^2 - y^2 = A^2/4
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.green, viz.colors.pink];
                            var Avals = [-4, -2, -1, 0, 1, 2, 4];
                            for (var ai = 0; ai < Avals.length; ai++) {
                                var A = Avals[ai];
                                var col = colors[ai % colors.length];
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                var started = false;
                                for (var t = -6; t <= 6; t += 0.02) {
                                    var x = t;
                                    var disc = x*x - A*x;
                                    if (disc < 0) { started = false; continue; }
                                    var y = Math.sqrt(disc);
                                    var sx = ox1 + x * sc1, sy = oy1 - y * sc1;
                                    if (sx < -10 || sx > halfW + 10 || sy < -10 || sy > H + 10) { started = false; continue; }
                                    if (!started) { ctx.moveTo(sx, sy); started = true; }
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                                // lower branch
                                ctx.beginPath();
                                started = false;
                                for (var t = -6; t <= 6; t += 0.02) {
                                    var x = t;
                                    var disc = x*x - A*x;
                                    if (disc < 0) { started = false; continue; }
                                    var y = -Math.sqrt(disc);
                                    var sx = ox1 + x * sc1, sy = oy1 - y * sc1;
                                    if (sx < -10 || sx > halfW + 10 || sy < -10 || sy > H + 10) { started = false; continue; }
                                    if (!started) { ctx.moveTo(sx, sy); started = true; }
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                            }

                            ctx.restore();

                            // Divider
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.moveTo(halfW + 5, 0);
                            ctx.lineTo(halfW + 5, H);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Right panel: (x, v) plane, v = y/x
                            // xv' = (1-v^2)/(2v), solutions: v^2 = 1 - A/x
                            ctx.save();
                            ctx.beginPath();
                            ctx.rect(halfW + 10, 0, halfW, H);
                            ctx.clip();

                            var ox2 = halfW + 10 + halfW / 2, oy2 = H / 2, sc2 = 40;
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(halfW + 10, oy2); ctx.lineTo(W, oy2); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(ox2, 0); ctx.lineTo(ox2, H); ctx.stroke();

                            for (var ai = 0; ai < Avals.length; ai++) {
                                var A = Avals[ai];
                                var col = colors[ai % colors.length];
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                var started = false;
                                for (var x = -5; x <= 5; x += 0.02) {
                                    if (Math.abs(x) < 0.05) { started = false; continue; }
                                    var v2 = 1 - A / x;
                                    if (v2 < 0) { started = false; continue; }
                                    var v = Math.sqrt(v2);
                                    var sx = ox2 + x * sc2, sy = oy2 - v * sc2;
                                    if (sx < halfW + 10 || sx > W || sy < 0 || sy > H) { started = false; continue; }
                                    if (!started) { ctx.moveTo(sx, sy); started = true; }
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                                ctx.beginPath();
                                started = false;
                                for (var x = -5; x <= 5; x += 0.02) {
                                    if (Math.abs(x) < 0.05) { started = false; continue; }
                                    var v2 = 1 - A / x;
                                    if (v2 < 0) { started = false; continue; }
                                    var v = -Math.sqrt(v2);
                                    var sx = ox2 + x * sc2, sy = oy2 - v * sc2;
                                    if (sx < halfW + 10 || sx > W || sy < 0 || sy > H) { started = false; continue; }
                                    if (!started) { ctx.moveTo(sx, sy); started = true; }
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                            }

                            ctx.restore();

                            // Labels
                            viz.screenText('(x, y)-plane', halfW / 2, 18, viz.colors.white, 13);
                            viz.screenText("y' = (x\u00B2+y\u00B2)/(2xy)", halfW / 2, 36, viz.colors.text, 10);
                            viz.screenText('(x, v)-plane, v = y/x', halfW + 10 + halfW / 2, 18, viz.colors.white, 13);
                            viz.screenText("xv' = (1-v\u00B2)/(2v)", halfW + 10 + halfW / 2, 36, viz.colors.text, 10);

                            // Arrow
                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = 'bold 18px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'middle';
                            ctx.fillText('\u2192', halfW + 5, H / 2);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-bernoulli',
                    title: 'Bernoulli Transform: Side by Side',
                    description: 'Left: solution curves of the Bernoulli equation \\(y\' - y = -y^2\\). Right: the transformed linear equation \\(w\' + w = 1\\) (where \\(w = 1/y\\)). The nonlinear equation becomes linear!',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;
                        var halfW = W / 2 - 10;

                        function draw() {
                            viz.clear();

                            // Left: y' - y = -y^2,  y = 1/(1 + Ce^{-x})
                            ctx.save();
                            ctx.beginPath();
                            ctx.rect(0, 0, halfW, H);
                            ctx.clip();

                            var ox1 = halfW * 0.35, oy1 = H * 0.6, sc1 = 40;
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(0, oy1); ctx.lineTo(halfW, oy1); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(ox1, 0); ctx.lineTo(ox1, H); ctx.stroke();

                            var Cvals = [-5, -3, -1, -0.5, 0, 0.5, 1, 2, 3, 5, 10];
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.green, viz.colors.pink];
                            for (var ci = 0; ci < Cvals.length; ci++) {
                                var C = Cvals[ci];
                                var col = colors[ci % colors.length];
                                ctx.strokeStyle = col + '99';
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                var started = false;
                                for (var t = -3; t <= 8; t += 0.03) {
                                    var denom = 1 + C * Math.exp(-t);
                                    if (Math.abs(denom) < 0.01) { started = false; continue; }
                                    var y = 1 / denom;
                                    if (Math.abs(y) > 8) { started = false; continue; }
                                    var sx = ox1 + t * sc1, sy = oy1 - y * sc1;
                                    if (sx < -5 || sx > halfW + 5 || sy < -5 || sy > H + 5) { started = false; continue; }
                                    if (!started) { ctx.moveTo(sx, sy); started = true; }
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                            }

                            // equilibria
                            ctx.strokeStyle = viz.colors.red + '88'; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(0, oy1); ctx.lineTo(halfW, oy1); ctx.stroke(); // y=0
                            var sy1 = oy1 - 1 * sc1;
                            ctx.beginPath(); ctx.moveTo(0, sy1); ctx.lineTo(halfW, sy1); ctx.stroke(); // y=1
                            ctx.setLineDash([]);

                            ctx.restore();

                            // Divider
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(halfW + 5, 0); ctx.lineTo(halfW + 5, H); ctx.stroke();
                            ctx.setLineDash([]);

                            // Right: w' + w = 1,  w = 1 + Ce^{-x}
                            ctx.save();
                            ctx.beginPath();
                            ctx.rect(halfW + 10, 0, halfW, H);
                            ctx.clip();

                            var ox2 = halfW + 10 + halfW * 0.35, oy2 = H * 0.6, sc2 = 40;
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(halfW + 10, oy2); ctx.lineTo(W, oy2); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(ox2, 0); ctx.lineTo(ox2, H); ctx.stroke();

                            for (var ci = 0; ci < Cvals.length; ci++) {
                                var C = Cvals[ci];
                                var col = colors[ci % colors.length];
                                ctx.strokeStyle = col + '99';
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                var started = false;
                                for (var t = -3; t <= 8; t += 0.03) {
                                    var w = 1 + C * Math.exp(-t);
                                    if (Math.abs(w) > 8) { started = false; continue; }
                                    var sx = ox2 + t * sc2, sy = oy2 - w * sc2;
                                    if (sx < halfW + 10 || sx > W || sy < -5 || sy > H + 5) { started = false; continue; }
                                    if (!started) { ctx.moveTo(sx, sy); started = true; }
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                            }

                            // equilibrium w=1
                            ctx.strokeStyle = viz.colors.red + '88'; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]);
                            var sw1 = oy2 - 1 * sc2;
                            ctx.beginPath(); ctx.moveTo(halfW + 10, sw1); ctx.lineTo(W, sw1); ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.restore();

                            // Labels
                            viz.screenText("Bernoulli: y' - y = -y\u00B2", halfW / 2, 18, viz.colors.white, 12);
                            viz.screenText('y = 1/(1+Ce\u207B\u02E3)', halfW / 2, 36, viz.colors.text, 10);
                            viz.screenText("Linear: w' + w = 1", halfW + 10 + halfW / 2, 18, viz.colors.white, 12);
                            viz.screenText('w = 1 + Ce\u207B\u02E3', halfW + 10 + halfW / 2, 36, viz.colors.text, 10);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'middle';
                            ctx.fillText('w = 1/y', halfW + 5, H / 2 - 15);
                            ctx.fillText('\u2192', halfW + 5, H / 2);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(y\' = \\frac{x+y}{x}\\) using the homogeneous substitution.',
                    hint: 'Write as \\(y\' = 1 + y/x\\). Set \\(v = y/x\\).',
                    solution: '\\(y\' = 1 + v\\), and \\(y\' = v + xv\'\\), so \\(xv\' = 1\\), i.e., \\(dv = dx/x\\). Integrating: \\(v = \\ln|x| + C\\). Back-substitute: \\(y = x(\\ln|x| + C)\\).'
                },
                {
                    question: 'Solve the Bernoulli equation \\(y\' + \\frac{1}{x}y = xy^3\\).',
                    hint: 'Here \\(n = 3\\). Substitute \\(w = y^{-2}\\).',
                    solution: 'Set \\(w = y^{-2}\\), \\(w\' = -2y^{-3}y\'\\). Divide the ODE by \\(y^3\\): \\(y^{-3}y\' + x^{-1}y^{-2} = x\\), so \\(-\\frac{1}{2}w\' + \\frac{1}{x}w = x\\), i.e., \\(w\' - \\frac{2}{x}w = -2x\\). Linear ODE! Integrating factor: \\(\\mu = e^{-2\\ln|x|} = x^{-2}\\). \\((x^{-2}w)\' = -2/x\\). Integrate: \\(x^{-2}w = -2\\ln|x| + C\\), so \\(w = -2x^2\\ln|x| + Cx^2\\). Back-substitute: \\(y^{-2} = x^2(C - 2\\ln|x|)\\).'
                },
                {
                    question: 'Show that the equation \\(y\' = \\frac{2x + 3y}{3x + 2y}\\) is homogeneous. Find the general solution.',
                    hint: 'Check: \\(f(tx, ty) = f(x,y)\\). Then set \\(v = y/x\\).',
                    solution: '\\(f(tx,ty) = \\frac{2tx+3ty}{3tx+2ty} = \\frac{2x+3y}{3x+2y} = f(x,y)\\). Set \\(v = y/x\\): \\(\\phi(v) = \\frac{2+3v}{3+2v}\\). Then \\(xv\' = \\frac{2+3v}{3+2v} - v = \\frac{2+3v-3v-2v^2}{3+2v} = \\frac{2-2v^2}{3+2v} = \\frac{2(1-v^2)}{3+2v}\\). Separating: \\(\\frac{3+2v}{2(1-v)(1+v)}\\,dv = \\frac{dx}{x}\\). Partial fractions: \\(\\frac{3+2v}{2(1-v)(1+v)} = \\frac{1/2}{1-v} + \\frac{5/2}{2(1+v)}\\). ... Integrate and back-substitute for the general solution in implicit form.'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge to Existence & Uniqueness
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Looking Ahead',
            content: `
<h2>The Bridge to Chapter 3</h2>

<div class="env-block intuition">
    <div class="env-title">What We Can and Cannot Do</div>
    <div class="env-body">
        <p>This chapter gave us a toolkit for <em>solving</em> first-order ODEs: separation, exactness, integrating factors, and substitutions. But several questions remain unanswered:</p>
        <ul>
            <li>When an equation is not separable, not exact, and no obvious substitution works, does a solution even <em>exist</em>?</li>
            <li>When it exists, is it <em>unique</em>? (We saw that separable equations can have singular solutions that the method misses.)</li>
            <li>On what interval is the solution valid?</li>
        </ul>
        <p>These are the questions of <strong>existence and uniqueness theory</strong>, the subject of Chapter 3.</p>
    </div>
</div>

<h3>A Cautionary Tale</h3>

<p>Consider the ODE \\(y' = 3y^{2/3}\\), \\(y(0) = 0\\). This is separable:</p>
\\[
y^{-2/3}\\,dy = 3\\,dx \\implies 3y^{1/3} = 3x + C \\implies y = (x + C)^3.
\\]
<p>With \\(y(0) = 0\\): \\(C = 0\\), giving \\(y = x^3\\). But \\(y \\equiv 0\\) is also a solution (the equilibrium). In fact, for any \\(a \\geq 0\\), the function</p>
\\[
y(x) = \\begin{cases} 0 & x \\leq a \\\\ (x-a)^3 & x > a \\end{cases}
\\]
<p>is also a solution. There are <em>infinitely many</em> solutions through the origin!</p>

<p>What went wrong? The function \\(f(x,y) = 3y^{2/3}\\) has \\(\\partial f/\\partial y = 2y^{-1/3}\\), which blows up at \\(y = 0\\). The Picard-Lindel&ouml;f theorem (Chapter 3) guarantees uniqueness only when \\(\\partial f/\\partial y\\) is bounded (Lipschitz continuous). Where that condition fails, uniqueness can break down.</p>

<h3>Summary of Techniques</h3>

<table style="width:100%;border-collapse:collapse;margin:1em 0;">
<thead>
<tr style="border-bottom:2px solid #30363d;">
    <th style="text-align:left;padding:6px 8px;color:#c9d1d9;">Type</th>
    <th style="text-align:left;padding:6px 8px;color:#c9d1d9;">Form</th>
    <th style="text-align:left;padding:6px 8px;color:#c9d1d9;">Method</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px 8px;">Separable</td>
    <td style="padding:6px 8px;">\\(y' = g(x)h(y)\\)</td>
    <td style="padding:6px 8px;">Separate and integrate</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px 8px;">Exact</td>
    <td style="padding:6px 8px;">\\(M_y = N_x\\)</td>
    <td style="padding:6px 8px;">Find potential \\(F\\) with \\(F_x = M, F_y = N\\)</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px 8px;">Non-exact</td>
    <td style="padding:6px 8px;">\\(M_y \\neq N_x\\)</td>
    <td style="padding:6px 8px;">Find integrating factor \\(\\mu\\), then solve as exact</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px 8px;">Homogeneous</td>
    <td style="padding:6px 8px;">\\(y' = \\phi(y/x)\\)</td>
    <td style="padding:6px 8px;">Substitute \\(v = y/x\\), separate</td>
</tr>
<tr>
    <td style="padding:6px 8px;">Bernoulli</td>
    <td style="padding:6px 8px;">\\(y' + Py = Qy^n\\)</td>
    <td style="padding:6px 8px;">Substitute \\(w = y^{1-n}\\), solve linear ODE</td>
</tr>
</tbody>
</table>

<div class="env-block remark">
    <div class="env-title">The Big Picture</div>
    <div class="env-body">
        <p>Chapters 0-2 have equipped us with three distinct strategies for first-order ODEs: the integrating-factor method for linear equations, separation of variables for separable equations, and the exactness framework (with integrating factors and substitutions) for a broader class. Chapter 3 will step back from computation and ask: <em>when can we be sure a solution exists, and when is it unique?</em> This theoretical foundation is essential for trusting the solutions we compute and understanding their limitations.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Classify each ODE as separable, exact, Bernoulli, homogeneous, linear, or some combination: (a) \\(y\' = xe^{-y}\\), (b) \\((2xy)\\,dx + (x^2 + 1)\\,dy = 0\\), (c) \\(y\' + y = e^x y^{1/2}\\), (d) \\(y\' = (x^2 + xy)/(x^2)\\).',
                    hint: 'Check each definition systematically. Some equations may belong to more than one category.',
                    solution: '(a) \\(y\' = x \\cdot e^{-y}\\): separable (\\(g(x) = x\\), \\(h(y) = e^{-y}\\)). (b) \\(M = 2xy\\), \\(N = x^2+1\\). \\(M_y = 2x\\), \\(N_x = 2x\\): exact (and also separable since \\(M/N\\) can be written appropriately). (c) Bernoulli with \\(n = 1/2\\). (d) \\(y\' = 1 + y/x\\): homogeneous (and also linear: \\(y\' - y/x = 1\\)).'
                },
                {
                    question: 'Verify that \\(y = x^3\\) and \\(y \\equiv 0\\) both solve \\(y\' = 3y^{2/3}\\), \\(y(0) = 0\\). Then verify the "stitched" solution \\(y(x) = 0\\) for \\(x \\leq 1\\), \\(y(x) = (x-1)^3\\) for \\(x > 1\\). What does this say about uniqueness?',
                    hint: 'Check that each piece satisfies the ODE and that \\(y\\) is continuous and differentiable at the junction.',
                    solution: 'For \\(y = x^3\\): \\(y\' = 3x^2 = 3(x^3)^{2/3} = 3y^{2/3}\\). For \\(y = 0\\): \\(y\' = 0 = 3 \\cdot 0^{2/3}\\). For the stitched solution at \\(x = 1\\): left derivative = 0, right derivative = \\(3(1-1)^2 = 0\\), and \\(y(1) = 0\\). So it is \\(C^1\\) and satisfies the ODE everywhere. Uniqueness fails because \\(\\partial f/\\partial y = 2y^{-1/3} \\to \\infty\\) at \\(y = 0\\), violating the Lipschitz condition.'
                }
            ]
        }
    ]
});
