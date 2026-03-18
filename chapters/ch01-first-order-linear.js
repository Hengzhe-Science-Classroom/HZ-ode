window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch01',
    number: 1,
    title: 'First-Order Linear Equations',
    subtitle: 'The integrating factor method and its geometry',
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
    <div class="env-title">A Running Start</div>
    <div class="env-body">
        <p>Salt water flows into a tank at a constant rate, mixes instantly, and drains out. How does the concentration evolve over time? A charged capacitor discharges through a resistor. How does the current decay? A drug enters the bloodstream and is metabolized. What is the concentration at any moment?</p>
        <p>All three reduce to the same mathematical structure: a first-order linear ODE. Mastering one method unlocks all of them.</p>
    </div>
</div>

<p>A <strong>differential equation</strong> relates an unknown function to its derivatives. The simplest nontrivial class asks: find \\(y(x)\\) satisfying</p>

\\[
\\frac{dy}{dx} = f(x, y).
\\]

<p>When \\(f\\) is linear in \\(y\\) the equation is called <strong>first-order linear</strong>. Linearity is powerful: it means solutions can be superposed, the equation has an explicit closed-form solution for <em>any</em> continuous right-hand side, and the geometry of solution families is exceptionally clean.</p>

<h3>What "Solution" Means</h3>

<p>A <strong>solution</strong> of a differential equation on an interval \\(I\\) is a differentiable function \\(y = \\phi(x)\\) such that substituting \\(\\phi\\) (and its derivative) into the equation produces a true identity for all \\(x \\in I\\).</p>

<div class="env-block example">
    <div class="env-title">Example: Verifying a Solution</div>
    <div class="env-body">
        <p>Verify that \\(y = e^{-x} + 1\\) solves \\(y' + y = 1\\).</p>
        <p>Compute: \\(y' = -e^{-x}\\). Then \\(y' + y = -e^{-x} + e^{-x} + 1 = 1\\). ✓</p>
        <p>Notice: \\(y = Ce^{-x} + 1\\) works for any constant \\(C\\). The arbitrary constant reflects the one free integration we must perform.</p>
    </div>
</div>

<p>First-order linear equations always have a <strong>general solution</strong> containing exactly one arbitrary constant. Specifying an <strong>initial condition</strong> \\(y(x_0) = y_0\\) pins down that constant and yields a unique <strong>particular solution</strong>.</p>

<div class="env-block remark">
    <div class="env-title">Existence and Uniqueness</div>
    <div class="env-body">
        <p>If \\(P(x)\\) and \\(Q(x)\\) are continuous on an open interval \\(I\\) containing \\(x_0\\), then the initial value problem \\(y' + P(x)y = Q(x)\\), \\(y(x_0) = y_0\\) has a <em>unique</em> solution defined on all of \\(I\\). This is a remarkable guarantee: no blow-up, no branching, no ambiguity.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-direction-field-linear"></div>
`,
            visualizations: [
                {
                    id: 'viz-direction-field-linear',
                    title: 'Slope Field: y\' + y = sin(x)',
                    description: 'Each small segment shows the slope of the solution passing through that point. Click anywhere on the canvas to trace the solution through that initial condition.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 80, originY: 190, scale: 45
                        });

                        // P(x) = 1, Q(x) = sin(x): y' = -y + sin(x)
                        var tracedCurves = [];
                        var Pval = 1;
                        var Qmode = 'sin';

                        VizEngine.createSlider(controls, 'P (coefficient of y)', 0.1, 3, Pval, 0.1, function(v) {
                            Pval = v;
                            tracedCurves = [];
                            draw();
                        });

                        var btn = VizEngine.createButton(controls, 'Clear traces', function() {
                            tracedCurves = [];
                            draw();
                        });

                        function slope(x, y) {
                            var Q = (Qmode === 'sin') ? Math.sin(x) : 1;
                            return -Pval * y + Q;
                        }

                        // RK4 integrator
                        function integrate(x0, y0, dx, steps) {
                            var pts = [[x0, y0]];
                            var x = x0, y = y0;
                            for (var i = 0; i < steps; i++) {
                                var k1 = slope(x, y);
                                var k2 = slope(x + dx/2, y + dx*k1/2);
                                var k3 = slope(x + dx/2, y + dx*k2/2);
                                var k4 = slope(x + dx, y + dx*k3);
                                y += dx * (k1 + 2*k2 + 2*k3 + k4) / 6;
                                x += dx;
                                if (!isFinite(y) || Math.abs(y) > 20) break;
                                pts.push([x, y]);
                            }
                            return pts;
                        }

                        function traceSolution(x0, y0) {
                            var fwd = integrate(x0, y0, 0.04, 150);
                            var bwd = integrate(x0, y0, -0.04, 150);
                            bwd.reverse();
                            var full = bwd.concat(fwd.slice(1));
                            tracedCurves.push(full);
                            if (tracedCurves.length > 6) tracedCurves.shift();
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Slope field
                            var ctx = viz.ctx;
                            var step = 0.6;
                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;
                            var yMin = -(viz.height - viz.originY) / viz.scale;
                            var yMax = viz.originY / viz.scale;

                            for (var xi = xMin; xi <= xMax; xi += step) {
                                for (var yi = yMin; yi <= yMax; yi += step) {
                                    var s = slope(xi, yi);
                                    var len = 0.22 / Math.sqrt(1 + s * s);
                                    var dx = len, dy = len * s;
                                    var col = s > 0 ? viz.colors.blue : viz.colors.orange;
                                    ctx.strokeStyle = col + '77';
                                    ctx.lineWidth = 1.2;
                                    var [sx1, sy1] = viz.toScreen(xi - dx, yi - dy);
                                    var [sx2, sy2] = viz.toScreen(xi + dx, yi + dy);
                                    ctx.beginPath();
                                    ctx.moveTo(sx1, sy1);
                                    ctx.lineTo(sx2, sy2);
                                    ctx.stroke();
                                }
                            }

                            // Traced solution curves
                            var traceColors = [viz.colors.teal, viz.colors.green, viz.colors.purple, viz.colors.pink, viz.colors.yellow, viz.colors.orange];
                            for (var ci = 0; ci < tracedCurves.length; ci++) {
                                var pts = tracedCurves[ci];
                                if (pts.length < 2) continue;
                                ctx.strokeStyle = traceColors[ci % traceColors.length];
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                var started = false;
                                for (var pi = 0; pi < pts.length; pi++) {
                                    var [sx, sy] = viz.toScreen(pts[pi][0], pts[pi][1]);
                                    if (!started) { ctx.moveTo(sx, sy); started = true; }
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                                // Mark initial point
                                var mid = Math.floor(pts.length / 2);
                                viz.drawPoint(pts[mid][0], pts[mid][1], traceColors[ci % traceColors.length], null, 4);
                            }

                            viz.screenText("y' + " + Pval.toFixed(1) + "y = sin(x)   — click to trace a solution", viz.width/2, viz.height - 18, viz.colors.text, 12);
                        }

                        draw();

                        viz.canvas.addEventListener('click', function(e) {
                            var r = viz.canvas.getBoundingClientRect();
                            var cx = e.clientX - r.left;
                            var cy = e.clientY - r.top;
                            var [wx, wy] = viz.toMath(cx, cy);
                            traceSolution(wx, wy);
                            draw();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify that \\(y = 2e^{3x} - \\frac{1}{3}\\) is a solution of \\(y\' - 3y = 1\\). Then write the general solution.',
                    hint: 'Differentiate, substitute, and simplify. The general solution adds the homogeneous part \\(Ce^{3x}\\).',
                    solution: '\\(y\' = 6e^{3x}\\). Then \\(y\' - 3y = 6e^{3x} - 3(2e^{3x} - \\frac{1}{3}) = 6e^{3x} - 6e^{3x} + 1 = 1\\). ✓ General solution: \\(y = Ce^{3x} - \\frac{1}{3}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Standard Form
        // ================================================================
        {
            id: 'sec-standard-form',
            title: 'Standard Form',
            content: `
<h2>Standard Form: \\(y' + P(x)y = Q(x)\\)</h2>

<p>Every first-order linear ODE can be written in <strong>standard form</strong>:</p>

\\[
y' + P(x)\\,y = Q(x).
\\]

<p>Here \\(P(x)\\) is the <em>coefficient function</em> and \\(Q(x)\\) is the <em>forcing function</em> (or source term). Both are assumed continuous on the interval of interest.</p>

<div class="env-block definition">
    <div class="env-title">Definition (First-Order Linear ODE)</div>
    <div class="env-body">
        <p>An ODE is <strong>first-order linear</strong> if it can be put in the form</p>
        \\[y' + P(x)\\,y = Q(x),\\]
        <p>where \\(P\\) and \\(Q\\) are functions of \\(x\\) only (not of \\(y\\)).</p>
    </div>
</div>

<h3>Recognizing the Standard Form</h3>

<p>Many equations do not arrive pre-packaged in standard form. Common manipulations:</p>
<ul>
    <li><strong>Divide through:</strong> \\(x^2 y' + 3xy = x^4\\) becomes \\(y' + \\tfrac{3}{x}y = x^2\\) after dividing by \\(x^2\\).</li>
    <li><strong>Rearrange:</strong> \\(y' = 5y + e^x\\) becomes \\(y' - 5y = e^x\\), so \\(P(x) = -5\\), \\(Q(x) = e^x\\).</li>
    <li><strong>Nonlinear imposters:</strong> \\(y' = y^2 + x\\) is <em>not</em> linear (the \\(y^2\\) term disqualifies it).</li>
</ul>

<div class="env-block example">
    <div class="env-title">Example: Identifying P and Q</div>
    <div class="env-body">
        <p>Write \\(xy' + (1 + x)y = xe^x\\) in standard form and identify \\(P(x)\\), \\(Q(x)\\).</p>
        <p>Divide by \\(x\\) (assuming \\(x \\neq 0\\)):</p>
        \\[y' + \\left(\\frac{1}{x} + 1\\right)y = e^x.\\]
        <p>So \\(P(x) = \\tfrac{1}{x} + 1\\) and \\(Q(x) = e^x\\). The solution will be valid on \\((0, \\infty)\\) or \\((-\\infty, 0)\\) separately.</p>
    </div>
</div>

<h3>The Homogeneous Case</h3>

<p>When \\(Q(x) = 0\\) the equation is <strong>homogeneous</strong>:</p>

\\[y' + P(x)\\,y = 0 \\implies \\frac{dy}{y} = -P(x)\\,dx.\\]

<p>Integrating both sides:</p>

\\[\\ln|y| = -\\int P(x)\\,dx + C_1 \\implies y = C\\,e^{-\\int P(x)\\,dx}.\\]

<p>This homogeneous solution describes the <em>natural decay</em> or <em>growth</em> of the system with no external forcing. The nonhomogeneous solution adds a particular response to the forcing \\(Q(x)\\).</p>

<div class="env-block remark">
    <div class="env-title">Superposition</div>
    <div class="env-body">
        <p>If \\(y_p\\) is any particular solution of \\(y' + Py = Q\\) and \\(y_h = Ce^{-\\int P\\,dx}\\) is the homogeneous solution, then the <strong>general solution</strong> is \\(y = y_h + y_p\\). The arbitrary constant \\(C\\) absorbs all initial conditions.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-solution-family-linear"></div>
`,
            visualizations: [
                {
                    id: 'viz-solution-family-linear',
                    title: 'Solution Family: Effect of the Sign of P',
                    description: 'See how the sign and magnitude of P(x) = p (constant) controls whether solutions converge together (p > 0) or diverge (p < 0). Drag the slider to change p.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 60, originY: 180, scale: 50
                        });

                        var p = 1.0;
                        VizEngine.createSlider(controls, 'p', -2, 2, p, 0.1, function(v) {
                            p = v;
                            draw();
                        });

                        // y' + p*y = sin(x), general solution y = Ce^{-px} + particular
                        // particular solution via integrating factor: y_p = integral of mu*sin(x)/mu dx
                        // For constant p: y_p = (sin(x) - p*cos(x))/(1+p^2) (via undetermined coefficients)
                        function yParticular(x) {
                            var denom = 1 + p * p;
                            if (Math.abs(denom) < 1e-10) return 0;
                            return (Math.sin(x) - p * Math.cos(x)) / denom;
                        }

                        function solution(x, C) {
                            return C * Math.exp(-p * x) + yParticular(x);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // Draw particular solution (C=0)
                            viz.drawFunction(function(x) { return yParticular(x); }, xMin, xMax, viz.colors.white, 2.5, 300);

                            // Draw family: several values of C
                            var Cvals = [-3, -2, -1, -0.5, 0.5, 1, 2, 3];
                            var colors = [
                                viz.colors.blue + 'bb', viz.colors.blue + 'aa', viz.colors.blue + '99', viz.colors.blue + '88',
                                viz.colors.orange + '88', viz.colors.orange + '99', viz.colors.orange + 'aa', viz.colors.orange + 'bb'
                            ];

                            for (var ci = 0; ci < Cvals.length; ci++) {
                                var C = Cvals[ci];
                                (function(C, col) {
                                    viz.drawFunction(function(x) { return solution(x, C); }, xMin, xMax, col, 1.5, 300);
                                })(C, colors[ci]);
                            }

                            // Labels
                            var labelX = xMax - 0.3;
                            viz.drawText('y_p  (C=0)', labelX, yParticular(labelX) + 0.25, viz.colors.white, 11, 'right');

                            var conv = p > 0.05;
                            var divg = p < -0.05;
                            var msg = conv ? 'p > 0: solutions converge to y_p' : (divg ? 'p < 0: solutions diverge from y_p' : 'p = 0: parallel shifts');
                            var col = conv ? viz.colors.teal : (divg ? viz.colors.red : viz.colors.text);
                            viz.screenText("y' + " + p.toFixed(1) + " y = sin(x)    " + msg, viz.width / 2, viz.height - 18, col, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Write each equation in standard form and identify \\(P(x)\\) and \\(Q(x)\\): (a) \\(y\' = 4y + x^2\\); (b) \\(2xy\' + 4y = \\cos x\\); (c) \\((\\sin x)y\' + (\\cos x)y = 1\\).',
                    hint: 'For (b) divide by \\(2x\\); for (c) divide by \\(\\sin x\\). Note any points where the standard form breaks down.',
                    solution: '(a) \\(y\' - 4y = x^2\\), so \\(P = -4\\), \\(Q = x^2\\). (b) \\(y\' + \\frac{2}{x}y = \\frac{\\cos x}{2x}\\), so \\(P = 2/x\\), \\(Q = \\cos x/(2x)\\), valid for \\(x \\neq 0\\). (c) \\(y\' + (\\cot x)y = \\csc x\\), so \\(P = \\cot x\\), \\(Q = \\csc x\\), valid away from multiples of \\(\\pi\\).'
                },
                {
                    question: 'The homogeneous equation \\(y\' - 2y = 0\\) has general solution \\(y = Ce^{2x}\\). If \\(y(0) = 3\\), find \\(C\\) and the particular solution.',
                    hint: 'Substitute \\(x = 0\\) into the general solution.',
                    solution: '\\(y(0) = Ce^0 = C = 3\\). The particular solution is \\(y = 3e^{2x}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: The Integrating Factor
        // ================================================================
        {
            id: 'sec-integrating-factor',
            title: 'The Integrating Factor',
            content: `
<h2>The Integrating Factor</h2>

<div class="env-block intuition">
    <div class="env-title">The Key Idea</div>
    <div class="env-body">
        <p>We want to solve \\(y' + P(x)y = Q(x)\\). The left side almost looks like a derivative of a product. If we multiply both sides by a clever function \\(\\mu(x)\\), we can make the left side <em>exactly</em> equal to \\(\\frac{d}{dx}[\\mu(x)\\,y]\\). Then integration finishes the job.</p>
    </div>
</div>

<h3>Derivation</h3>

<p>Suppose \\(\\mu(x) > 0\\). Multiply both sides of \\(y' + P(x)y = Q(x)\\) by \\(\\mu\\):</p>

\\[\\mu y' + \\mu P(x) y = \\mu Q(x).\\]

<p>The product rule says \\(\\frac{d}{dx}[\\mu y] = \\mu y' + \\mu' y\\). For the left side to equal \\(\\frac{d}{dx}[\\mu y]\\), we need</p>

\\[\\mu' = \\mu P(x).\\]

<p>This is a separable equation for \\(\\mu\\):</p>

\\[\\frac{d\\mu}{\\mu} = P(x)\\,dx \\implies \\ln\\mu = \\int P(x)\\,dx \\implies \\mu(x) = e^{\\int P(x)\\,dx}.\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 1.1 (Integrating Factor Formula)</div>
    <div class="env-body">
        <p>The integrating factor for \\(y' + P(x)y = Q(x)\\) is</p>
        \\[\\mu(x) = e^{\\int P(x)\\,dx}.\\]
        <p>Multiplying the equation by \\(\\mu\\) converts it to</p>
        \\[\\frac{d}{dx}\\bigl[\\mu(x)\\,y\\bigr] = \\mu(x)\\,Q(x).\\]
        <p>Integrating both sides and solving for \\(y\\) gives the <strong>general solution</strong>:</p>
        \\[y = \\frac{1}{\\mu(x)}\\left[\\int \\mu(x)\\,Q(x)\\,dx + C\\right].\\]
    </div>
</div>

<h3>Why No Constant in the Exponent?</h3>

<p>When we compute \\(\\mu = e^{\\int P\\,dx}\\), we ignore the constant of integration. Including it would give \\(e^{\\int P\\,dx + K} = e^K \\cdot e^{\\int P\\,dx}\\). Since \\(e^K\\) is just a positive constant, it cancels when we divide by \\(\\mu\\) at the end. We choose the simplest \\(\\mu\\).</p>

<h3>The Recipe</h3>

<div class="env-block definition">
    <div class="env-title">Method: Integrating Factor (Step-by-Step)</div>
    <div class="env-body">
        <ol>
            <li>Write the equation in standard form: \\(y' + P(x)y = Q(x)\\).</li>
            <li>Compute \\(\\mu(x) = e^{\\int P(x)\\,dx}\\) (no constant of integration).</li>
            <li>Multiply both sides by \\(\\mu\\): left side becomes \\(\\frac{d}{dx}[\\mu y]\\).</li>
            <li>Integrate both sides: \\(\\mu y = \\int \\mu(x)Q(x)\\,dx + C\\).</li>
            <li>Solve for \\(y\\): \\(y = \\frac{1}{\\mu}\\left(\\int \\mu Q\\,dx + C\\right)\\).</li>
            <li>Apply initial condition (if given) to find \\(C\\).</li>
        </ol>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-integrating-factor"></div>
`,
            visualizations: [
                {
                    id: 'viz-integrating-factor',
                    title: 'How mu(x) Transforms the Equation',
                    description: 'Watch how multiplying by the integrating factor mu = e^{int P dx} "folds" the equation so the left side becomes a perfect derivative. The animation shows the transformation step by step.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 80, originY: 190, scale: 55
                        });

                        var pConst = 1.0;
                        var phase = 0; // 0=original slopes, 1=mu curve, 2=mu*y product
                        var animT = 0;
                        var animating = false;

                        VizEngine.createSlider(controls, 'P (constant)', -2, 2, pConst, 0.1, function(v) {
                            pConst = v;
                            draw(animT);
                        });

                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) return;
                            animating = true;
                            phase = 0;
                            animT = 0;
                            viz.animate(function(t) {
                                animT = (t / 2000) % 1;
                                draw(animT);
                            });
                            setTimeout(function() { viz.stopAnimation(); animating = false; draw(1); }, 3000);
                        });

                        function muFunc(x) { return Math.exp(pConst * x); }

                        // Particular solution of y' + p*y = sin(x): y_p = (sin x - p cos x)/(1+p^2)
                        function yPart(x) {
                            var d = 1 + pConst * pConst;
                            return (Math.sin(x) - pConst * Math.cos(x)) / d;
                        }

                        // mu * y_p = e^{px} * y_p(x)
                        function muYPart(x) { return muFunc(x) * yPart(x); }

                        function draw(t) {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;
                            var alpha = Math.min(1, t * 3);
                            var alpha2 = Math.max(0, Math.min(1, t * 3 - 1));
                            var alpha3 = Math.max(0, Math.min(1, t * 3 - 2));

                            // Step 1: draw y_p (the particular solution)
                            if (alpha > 0) {
                                var a1 = alpha;
                                viz.ctx.globalAlpha = a1;
                                viz.drawFunction(yPart, xMin, xMax, viz.colors.blue, 2, 300);
                                viz.ctx.globalAlpha = 1;
                                viz.screenText("y_p  (particular solution)", 320, 28, viz.colors.blue, 11);
                            }

                            // Step 2: draw mu
                            if (alpha2 > 0) {
                                viz.ctx.globalAlpha = alpha2;
                                viz.drawFunction(muFunc, xMin, Math.min(xMax, 1.5), viz.colors.orange, 2, 200);
                                viz.ctx.globalAlpha = 1;
                                viz.screenText("\u03BC(x) = e^{" + pConst.toFixed(1) + "x}", 320, 44, viz.colors.orange, 11);
                            }

                            // Step 3: draw mu * y_p showing it is easier to integrate
                            if (alpha3 > 0) {
                                viz.ctx.globalAlpha = alpha3;
                                viz.drawFunction(muYPart, xMin, Math.min(xMax, 1.5), viz.colors.teal, 2.5, 200);
                                viz.ctx.globalAlpha = 1;
                                viz.screenText("\u03BC \u00B7 y_p  (the 'folded' product)", 320, 60, viz.colors.teal, 11);
                            }

                            var eqn = pConst >= 0
                                ? "y' + " + pConst.toFixed(1) + "y = sin(x)"
                                : "y' \u2212 " + Math.abs(pConst).toFixed(1) + "y = sin(x)";
                            viz.screenText(eqn + "   \u2014 click Animate to see the transformation", viz.width/2, viz.height - 18, viz.colors.text, 12);
                        }

                        draw(0);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the integrating factor for each equation: (a) \\(y\' + 3y = e^{-x}\\); (b) \\(y\' - 2xy = x\\); (c) \\(y\' + \\frac{2}{x}y = x^3\\).',
                    hint: 'Identify \\(P(x)\\) in each case and compute \\(\\mu = e^{\\int P\\,dx}\\).',
                    solution: '(a) \\(P = 3\\), \\(\\mu = e^{3x}\\). (b) \\(P = -2x\\), \\(\\mu = e^{-x^2}\\). (c) \\(P = 2/x\\), \\(\\int P\\,dx = 2\\ln x\\), \\(\\mu = x^2\\).'
                },
                {
                    question: 'Using the integrating factor, solve \\(y\' + 2y = 4\\) with \\(y(0) = 1\\).',
                    hint: '\\(\\mu = e^{2x}\\). Multiply through, integrate, then apply the initial condition.',
                    solution: '\\(\\mu = e^{2x}\\). Equation becomes \\((e^{2x}y)' = 4e^{2x}\\). Integrate: \\(e^{2x}y = 2e^{2x} + C\\), so \\(y = 2 + Ce^{-2x}\\). With \\(y(0)=1\\): \\(1 = 2 + C\\), so \\(C = -1\\). Answer: \\(y = 2 - e^{-2x}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Worked Examples
        // ================================================================
        {
            id: 'sec-examples',
            title: 'Worked Examples',
            content: `
<h2>Worked Examples</h2>

<p>The integrating factor method is best learned through practice. Below are four progressively complex examples, each illustrating a distinct feature.</p>

<h3>Example 1: Constant Coefficients</h3>

<div class="env-block example">
    <div class="env-title">Example: \\(y' - 3y = 6\\)</div>
    <div class="env-body">
        <p><strong>Standard form:</strong> \\(y' + (-3)y = 6\\), so \\(P = -3\\), \\(Q = 6\\).</p>
        <p><strong>Integrating factor:</strong> \\(\\mu = e^{\\int(-3)\\,dx} = e^{-3x}\\).</p>
        <p><strong>Multiply:</strong> \\(e^{-3x}y' - 3e^{-3x}y = 6e^{-3x}\\).</p>
        <p><strong>Recognize:</strong> \\(\\frac{d}{dx}[e^{-3x}y] = 6e^{-3x}\\).</p>
        <p><strong>Integrate:</strong> \\(e^{-3x}y = \\int 6e^{-3x}\\,dx = -2e^{-3x} + C\\).</p>
        <p><strong>Solve:</strong> \\(y = -2 + Ce^{3x}\\).</p>
        <p>The \\(-2\\) is the particular (steady-state) solution; \\(Ce^{3x}\\) is the homogeneous (transient) part. Since the homogeneous part grows, solutions diverge as \\(x \\to \\infty\\).</p>
    </div>
</div>

<h3>Example 2: Variable Coefficients</h3>

<div class="env-block example">
    <div class="env-title">Example: \\(xy' + 2y = x^4\\), \\(x > 0\\)</div>
    <div class="env-body">
        <p><strong>Standard form:</strong> Divide by \\(x\\): \\(y' + \\frac{2}{x}y = x^3\\).</p>
        <p><strong>Integrating factor:</strong> \\(\\mu = e^{\\int 2/x\\,dx} = e^{2\\ln x} = x^2\\).</p>
        <p><strong>Multiply:</strong> \\(x^2 y' + 2xy = x^5\\), i.e., \\(\\frac{d}{dx}[x^2 y] = x^5\\).</p>
        <p><strong>Integrate:</strong> \\(x^2 y = \\frac{x^6}{6} + C\\).</p>
        <p><strong>Solve:</strong> \\(y = \\frac{x^4}{6} + \\frac{C}{x^2}\\).</p>
        <p>Notice how \\(\\mu = x^2\\) transforms the Euler-type equation into a simple power rule integral.</p>
    </div>
</div>

<h3>Example 3: Trigonometric Forcing</h3>

<div class="env-block example">
    <div class="env-title">Example: \\(y' + y = \\sin x\\)</div>
    <div class="env-body">
        <p><strong>Integrating factor:</strong> \\(\\mu = e^x\\).</p>
        <p><strong>Equation becomes:</strong> \\(\\frac{d}{dx}[e^x y] = e^x \\sin x\\).</p>
        <p><strong>Integrate by parts twice</strong> (or use the tabular method):</p>
        \\[\\int e^x \\sin x\\,dx = \\frac{e^x(\\sin x - \\cos x)}{2} + C.\\]
        <p><strong>Solve:</strong> \\(y = \\frac{\\sin x - \\cos x}{2} + Ce^{-x}\\).</p>
        <p>The particular solution \\(\\frac{\\sin x - \\cos x}{2}\\) oscillates forever (steady state). The transient \\(Ce^{-x}\\) decays to zero. For any initial condition, the long-run behavior is pure oscillation.</p>
    </div>
</div>

<h3>Example 4: Initial Value Problem</h3>

<div class="env-block example">
    <div class="env-title">Example: \\(y' + (\\tan x)y = \\cos x\\), \\(y(0) = 2\\)</div>
    <div class="env-body">
        <p><strong>Integrating factor:</strong> \\(\\mu = e^{\\int \\tan x\\,dx} = e^{-\\ln|\\cos x|} = \\frac{1}{\\cos x} = \\sec x\\).</p>
        <p><strong>Multiply:</strong> \\(\\frac{d}{dx}[(\\sec x)y] = \\sec x \\cdot \\cos x = 1\\).</p>
        <p><strong>Integrate:</strong> \\((\\sec x)y = x + C\\).</p>
        <p><strong>General solution:</strong> \\(y = (x + C)\\cos x\\).</p>
        <p><strong>Apply \\(y(0) = 2\\):</strong> \\(2 = (0 + C)\\cos 0 = C\\).</p>
        <p><strong>Particular solution:</strong> \\(y = (x + 2)\\cos x\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-transient-steady"></div>
`,
            visualizations: [
                {
                    id: 'viz-transient-steady',
                    title: 'Transient + Steady-State Decomposition',
                    description: 'Any solution decomposes into a transient part (homogeneous, decays) and a steady-state part (particular, persists). Animate to see how the transient vanishes and the solution converges to steady state.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 70, originY: 180, scale: 48
                        });

                        var C0 = 2.5;
                        var p = 0.8;
                        var showTransient = true;
                        var showSteady = true;
                        var showTotal = true;
                        var animating = false;
                        var tOffset = 0;

                        VizEngine.createSlider(controls, 'C (initial offset)', -4, 4, C0, 0.1, function(v) {
                            C0 = v;
                            draw(tOffset);
                        });
                        VizEngine.createSlider(controls, 'p (decay rate)', 0.2, 3, p, 0.1, function(v) {
                            p = v;
                            draw(tOffset);
                        });
                        VizEngine.createButton(controls, 'Animate decay', function() {
                            if (animating) return;
                            animating = true;
                            tOffset = 0;
                            viz.animate(function(t) {
                                tOffset = t / 1000;
                                draw(tOffset);
                                if (tOffset > 6) { viz.stopAnimation(); animating = false; }
                            });
                        });

                        // y' + p*y = sin(x)
                        // y_p = (sin x - p cos x)/(1+p^2)
                        // y_h = C * e^{-px}
                        // y = y_p + C * e^{-p*(x - tOffset)}  (we shift so decay is visible)
                        function yp(x) {
                            var d = 1 + p * p;
                            return (Math.sin(x) - p * Math.cos(x)) / d;
                        }
                        function yh(x, to) {
                            var x0 = to;
                            return C0 * Math.exp(-p * (x - x0));
                        }
                        function ytotal(x, to) { return yp(x) + yh(x, to); }

                        function draw(to) {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -0.2;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // Steady state
                            if (showSteady) {
                                viz.drawFunction(yp, xMin, xMax, viz.colors.orange, 2, 300);
                            }

                            // Transient envelope
                            if (showTransient) {
                                viz.drawFunction(function(x) { return yh(x, to); }, xMin, xMax, viz.colors.blue + '88', 1.5, 300);
                                viz.drawFunction(function(x) { return -yh(x, to); }, xMin, xMax, viz.colors.blue + '44', 1, 300);
                            }

                            // Total solution
                            if (showTotal) {
                                viz.drawFunction(function(x) { return ytotal(x, to); }, xMin, xMax, viz.colors.teal, 2.5, 300);
                                // Mark where transient is small
                                var xDecay = to + 3 / p;
                                if (xDecay < xMax - 0.3) {
                                    viz.drawPoint(xDecay, ytotal(xDecay, to), viz.colors.green, null, 4);
                                    viz.drawText('~steady state', xDecay + 0.1, ytotal(xDecay, to) + 0.3, viz.colors.green, 10, 'left');
                                }
                            }

                            // Legend
                            viz.screenText('steady state y_p', 450, 22, viz.colors.orange, 11);
                            viz.screenText('transient Ce^{-px}', 450, 36, viz.colors.blue, 11);
                            viz.screenText('total  y = y_p + y_h', 450, 50, viz.colors.teal, 11);

                            viz.screenText("p = " + p.toFixed(1) + "   C = " + C0.toFixed(1), viz.width / 2, viz.height - 18, viz.colors.text, 12);
                        }

                        draw(0);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(y\' + \\frac{1}{x}y = 2x\\) on \\((0, \\infty)\\).',
                    hint: 'The integrating factor is \\(\\mu = x\\). After multiplying, the left side is \\((xy)\'\\).',
                    solution: '\\(\\mu = e^{\\int 1/x\\,dx} = x\\). Equation: \\((xy)' = 2x^2\\). Integrate: \\(xy = \\frac{2x^3}{3} + C\\). So \\(y = \\frac{2x^2}{3} + \\frac{C}{x}\\).'
                },
                {
                    question: 'Solve the IVP \\(y\' - y = e^{2x}\\), \\(y(0) = 1\\).',
                    hint: '\\(P = -1\\), \\(\\mu = e^{-x}\\). After integration, apply the initial condition.',
                    solution: '\\(\\mu = e^{-x}\\). Equation: \\((e^{-x}y)' = e^x\\). Integrate: \\(e^{-x}y = e^x + C\\), so \\(y = e^{2x} + Ce^x\\). Apply \\(y(0) = 1\\): \\(1 = 1 + C\\), so \\(C = 0\\). Answer: \\(y = e^{2x}\\).'
                },
                {
                    question: 'Solve \\(y\' + 2xy = 2xe^{-x^2}\\). (Notice that \\(Q(x) = P(x)\\cdot e^{-\\int P\\,dx}\\) here.)',
                    hint: '\\(P = 2x\\), \\(\\mu = e^{x^2}\\). After multiplying, the right side simplifies nicely.',
                    solution: '\\(\\mu = e^{x^2}\\). Equation: \\((e^{x^2}y)' = 2x\\). Integrate: \\(e^{x^2}y = x^2 + C\\). So \\(y = (x^2 + C)e^{-x^2}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Applications
        // ================================================================
        {
            id: 'sec-applications',
            title: 'Applications',
            content: `
<h2>Applications</h2>

<p>Three classical applications share the same mathematical skeleton: a quantity changes at a rate proportional to the current amount plus an external input. Each is a first-order linear IVP in disguise.</p>

<h3>Mixing Problems</h3>

<p>A tank holds \\(V\\) liters of solution. Brine with concentration \\(c_{\\text{in}}\\) (kg/L) enters at rate \\(r_{\\text{in}}\\) (L/min) and the well-mixed solution leaves at rate \\(r_{\\text{out}}\\). Let \\(y(t)\\) = mass of salt (kg) at time \\(t\\).</p>

\\[\\frac{dy}{dt} = \\underbrace{r_{\\text{in}}\\cdot c_{\\text{in}}}_{\\text{rate in}} - \\underbrace{r_{\\text{out}}\\cdot \\frac{y}{V(t)}}_{\\text{rate out}}.\\]

<p>When \\(r_{\\text{in}} = r_{\\text{out}} = r\\) the volume is constant (\\(V\\) liters) and we get</p>

\\[y' + \\frac{r}{V}y = r\\cdot c_{\\text{in}},\\]

<p>a first-order linear ODE with \\(P = r/V\\) (constant) and \\(Q = r c_{\\text{in}}\\) (constant).</p>

<div class="env-block example">
    <div class="env-title">Example: Salt Tank</div>
    <div class="env-body">
        <p>A 200-liter tank initially contains 50 kg of salt. Brine at 0.5 kg/L enters at 4 L/min; the mixed solution leaves at 4 L/min. Find \\(y(t)\\).</p>
        <p>\\(P = 4/200 = 0.02\\), \\(Q = 4 \\times 0.5 = 2\\). Equation: \\(y' + 0.02y = 2\\).</p>
        <p>\\(\\mu = e^{0.02t}\\). Then \\((e^{0.02t}y)' = 2e^{0.02t}\\). Integrate: \\(e^{0.02t}y = 100e^{0.02t} + C\\).</p>
        <p>So \\(y = 100 + Ce^{-0.02t}\\). With \\(y(0) = 50\\): \\(50 = 100 + C\\), \\(C = -50\\).</p>
        \\[y(t) = 100 - 50e^{-0.02t}.\\]
        <p>As \\(t \\to \\infty\\), \\(y \\to 100\\) kg = \\(200 \\times 0.5\\) (equilibrium: tank concentration matches inflow).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-mixing-tank"></div>

<h3>RL Circuits</h3>

<p>A series RL circuit with resistance \\(R\\) (ohms) and inductance \\(L\\) (henries) driven by voltage \\(\\mathcal{E}(t)\\) (volts) obeys Kirchhoff's voltage law:</p>

\\[L\\frac{dI}{dt} + RI = \\mathcal{E}(t), \\quad \\text{i.e.,} \\quad I' + \\frac{R}{L}I = \\frac{\\mathcal{E}(t)}{L}.\\]

<p>Here \\(P = R/L\\) (constant) and \\(Q = \\mathcal{E}(t)/L\\). The solution is</p>

\\[I(t) = e^{-(R/L)t}\\left[I_0 + \\frac{1}{L}\\int_0^t e^{(R/L)s}\\mathcal{E}(s)\\,ds\\right].\\]

<div class="viz-placeholder" data-viz="viz-rl-circuit"></div>

<h3>Drug Dosage (First-Order Pharmacokinetics)</h3>

<p>Drug concentration \\(C(t)\\) in the bloodstream satisfies</p>

\\[C' + k_e C = R(t),\\]

<p>where \\(k_e\\) is the elimination rate constant and \\(R(t)\\) is the rate of drug input (absorption from gut, IV infusion, etc.). For a bolus dose \\(D\\) at \\(t = 0\\) with no further input, \\(R = 0\\) and \\(C(t) = C_0 e^{-k_e t}\\). The <strong>half-life</strong> is \\(t_{1/2} = \\ln 2 / k_e\\).</p>

<div class="env-block example">
    <div class="env-title">Example: Constant IV Infusion to Steady State</div>
    <div class="env-body">
        <p>A drug is infused at constant rate \\(k_0\\) (mg/h). Elimination rate is \\(k_e\\). Starting from \\(C(0) = 0\\):</p>
        \\[C(t) = \\frac{k_0}{k_e}\\left(1 - e^{-k_e t}\\right).\\]
        <p>Steady-state concentration: \\(C_{\\text{ss}} = k_0/k_e\\). Time to 90% of steady state: \\(t = \\ln(10)/k_e \\approx 3.32\\,t_{1/2}\\).</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-mixing-tank',
                    title: 'Mixing Tank Animation',
                    description: 'Animate the salt tank: watch the concentration curve evolve in real time, and see how the equilibrium concentration depends on inflow concentration and flow rate.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 0, originY: 0, scale: 1
                        });

                        var V = 200;       // liters
                        var r = 4;         // L/min
                        var cIn = 0.5;     // kg/L
                        var y0 = 50;       // initial kg
                        var animTime = 0;
                        var maxT = 300;
                        var animating = false;

                        VizEngine.createSlider(controls, 'Inflow conc (kg/L)', 0, 1, cIn, 0.05, function(v) {
                            cIn = v;
                            animTime = 0;
                            draw();
                        });
                        VizEngine.createSlider(controls, 'Flow rate (L/min)', 1, 10, r, 0.5, function(v) {
                            r = v;
                            animTime = 0;
                            draw();
                        });
                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) return;
                            animating = true;
                            animTime = 0;
                            viz.animate(function(t) {
                                animTime = (t / 1000) * (maxT / 8);
                                if (animTime > maxT) { viz.stopAnimation(); animating = false; animTime = maxT; }
                                draw();
                            });
                        });
                        VizEngine.createButton(controls, 'Reset', function() {
                            viz.stopAnimation(); animating = false;
                            animTime = 0; draw();
                        });

                        function salt(t) {
                            var P = r / V;
                            var Q = r * cIn;
                            var yEq = Q / P; // = V * cIn
                            return yEq + (y0 - yEq) * Math.exp(-P * t);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;

                            // ----- Tank graphic (left side) -----
                            var tankX = 30, tankY = 60, tankW = 120, tankH = 180;
                            var yEq = V * cIn;
                            var yCur = salt(animTime);
                            var fillFrac = Math.min(1, yCur / (yEq * 1.2 + 10));
                            var fillH = tankH * fillFrac;

                            // Tank outline
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(tankX, tankY, tankW, tankH);

                            // Fill (concentration drives color: low=blue, high=teal)
                            var concCur = yCur / V;
                            var t01 = Math.min(1, concCur / Math.max(cIn, 0.01));
                            var gr = ctx.createLinearGradient(0, tankY + tankH - fillH, 0, tankY + tankH);
                            gr.addColorStop(0, viz.colors.blue + '99');
                            gr.addColorStop(1, viz.colors.teal + 'cc');
                            ctx.fillStyle = gr;
                            ctx.fillRect(tankX + 1, tankY + tankH - fillH, tankW - 2, fillH);

                            // Inflow pipe
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(tankX + tankW / 2, tankY - 30);
                            ctx.lineTo(tankX + tankW / 2, tankY);
                            ctx.stroke();
                            // Arrow
                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath();
                            ctx.moveTo(tankX + tankW/2, tankY);
                            ctx.lineTo(tankX + tankW/2 - 5, tankY - 10);
                            ctx.lineTo(tankX + tankW/2 + 5, tankY - 10);
                            ctx.closePath(); ctx.fill();
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(cIn.toFixed(2) + ' kg/L', tankX + tankW/2, tankY - 35);
                            ctx.fillText(r.toFixed(1) + ' L/min', tankX + tankW/2, tankY - 22);

                            // Outflow pipe
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(tankX + tankW, tankY + tankH * 0.75);
                            ctx.lineTo(tankX + tankW + 30, tankY + tankH * 0.75);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.moveTo(tankX + tankW + 30, tankY + tankH * 0.75);
                            ctx.lineTo(tankX + tankW + 20, tankY + tankH * 0.75 - 5);
                            ctx.lineTo(tankX + tankW + 20, tankY + tankH * 0.75 + 5);
                            ctx.closePath(); ctx.fill();

                            // Labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('y = ' + yCur.toFixed(1) + ' kg', tankX + tankW/2, tankY + tankH + 18);
                            ctx.fillText('c = ' + (yCur/V).toFixed(3) + ' kg/L', tankX + tankW/2, tankY + tankH + 32);

                            // ----- Solution curve (right side) -----
                            var chartX = 200, chartY = 40, chartW = W - chartX - 20, chartH = H - 80;
                            var tMax = maxT;

                            // Background
                            ctx.fillStyle = '#0f0f28';
                            ctx.fillRect(chartX, chartY, chartW, chartH);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(chartX, chartY + chartH);
                            ctx.lineTo(chartX + chartW, chartY + chartH);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(chartX, chartY);
                            ctx.lineTo(chartX, chartY + chartH);
                            ctx.stroke();

                            // y-axis labels
                            var yEqVal = yEq;
                            var yMax = Math.max(yEqVal * 1.3, y0 * 1.1);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            for (var tick = 0; tick <= 4; tick++) {
                                var yTick = yMax * tick / 4;
                                var sy = chartY + chartH - (yTick / yMax) * chartH;
                                ctx.fillText(yTick.toFixed(0), chartX - 4, sy + 4);
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(chartX, sy);
                                ctx.lineTo(chartX + chartW, sy);
                                ctx.stroke();
                            }
                            ctx.textAlign = 'center';
                            ctx.fillText('t (min)', chartX + chartW / 2, chartY + chartH + 16);
                            ctx.save();
                            ctx.translate(chartX - 28, chartY + chartH / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('salt y(t) (kg)', 0, 0);
                            ctx.restore();

                            // Equilibrium line
                            var syEq = chartY + chartH - (yEqVal / yMax) * chartH;
                            ctx.strokeStyle = viz.colors.orange + '88';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(chartX, syEq);
                            ctx.lineTo(chartX + chartW, syEq);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.textAlign = 'left';
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.fillText('y_eq = ' + yEqVal.toFixed(0) + ' kg', chartX + 4, syEq - 4);

                            // Full solution curve (dashed, future)
                            ctx.strokeStyle = viz.colors.blue + '44';
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            for (var ti = 0; ti <= 200; ti++) {
                                var tx = tMax * ti / 200;
                                var yx = salt(tx);
                                var sx = chartX + (tx / tMax) * chartW;
                                var sy = chartY + chartH - (yx / yMax) * chartH;
                                ti === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Traced curve up to animTime
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var steps = Math.ceil(animTime / tMax * 200);
                            for (var ti2 = 0; ti2 <= steps; ti2++) {
                                var tx2 = tMax * ti2 / 200;
                                var yx2 = salt(tx2);
                                var sx2 = chartX + (tx2 / tMax) * chartW;
                                var sy2 = chartY + chartH - (yx2 / yMax) * chartH;
                                ti2 === 0 ? ctx.moveTo(sx2, sy2) : ctx.lineTo(sx2, sy2);
                            }
                            ctx.stroke();

                            // Current point
                            var curSx = chartX + (animTime / tMax) * chartW;
                            var curSy = chartY + chartH - (yCur / yMax) * chartH;
                            ctx.fillStyle = viz.colors.teal;
                            ctx.beginPath();
                            ctx.arc(curSx, curSy, 5, 0, Math.PI * 2);
                            ctx.fill();

                            ctx.fillStyle = viz.colors.white;
                            ctx.textAlign = 'center';
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('t = ' + animTime.toFixed(0) + ' min', chartX + chartW / 2, chartY - 10);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-rl-circuit',
                    title: 'RL Circuit: Current vs Time',
                    description: 'Simulate an RL circuit with a sinusoidal or step voltage source. See how the inductance L delays the current response and how R/L controls the time constant.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 0, originY: 0, scale: 1
                        });

                        var R = 2, L = 1, Vamp = 5, mode = 'DC';
                        var animating = false;
                        var animT = 0;

                        VizEngine.createSlider(controls, 'R (ohms)', 0.5, 5, R, 0.5, function(v) { R = v; draw(); });
                        VizEngine.createSlider(controls, 'L (henries)', 0.2, 3, L, 0.1, function(v) { L = v; draw(); });
                        VizEngine.createButton(controls, 'DC source', function() { mode = 'DC'; draw(); });
                        VizEngine.createButton(controls, 'AC source', function() { mode = 'AC'; draw(); });
                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) return;
                            animating = true; animT = 0;
                            viz.animate(function(t) {
                                animT = t / 500;
                                if (animT > 10) { viz.stopAnimation(); animating = false; animT = 10; }
                                draw();
                            });
                        });

                        function emf(t) {
                            if (mode === 'DC') return Vamp;
                            return Vamp * Math.sin(2 * Math.PI * t);
                        }

                        // RK4 for I' + (R/L)*I = emf(t)/L
                        function current(tEnd) {
                            var pts = [];
                            var I = 0, t = 0, dt = 0.02;
                            var steps = Math.ceil(tEnd / dt);
                            dt = tEnd / steps;
                            pts.push([0, 0]);
                            for (var i = 0; i < steps; i++) {
                                var f = function(tt, II) { return emf(tt) / L - (R / L) * II; };
                                var k1 = f(t, I);
                                var k2 = f(t + dt/2, I + dt*k1/2);
                                var k3 = f(t + dt/2, I + dt*k2/2);
                                var k4 = f(t + dt, I + dt*k3);
                                I += dt * (k1 + 2*k2 + 2*k3 + k4) / 6;
                                t += dt;
                                pts.push([t, I]);
                            }
                            return pts;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;

                            // ----- Circuit schematic -----
                            var cx = 30, cy = 80;
                            var bx = cx + 220, by = cy;
                            var bh = 160;

                            // Wires
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            // Top wire
                            ctx.beginPath(); ctx.moveTo(cx, by); ctx.lineTo(bx + 80, by); ctx.stroke();
                            // Bottom wire
                            ctx.beginPath(); ctx.moveTo(cx, by + bh); ctx.lineTo(bx + 80, by + bh); ctx.stroke();
                            // Left wire (voltage source)
                            ctx.beginPath(); ctx.moveTo(cx, by); ctx.lineTo(cx, by + bh); ctx.stroke();

                            // Voltage source circle
                            var srcX = cx, srcY = by + bh / 2;
                            ctx.beginPath(); ctx.arc(srcX, srcY, 18, 0, Math.PI * 2);
                            ctx.strokeStyle = viz.colors.yellow; ctx.stroke();
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText(mode === 'DC' ? 'V' : '~', srcX, srcY);

                            // Resistor (rectangle)
                            var rx = cx + 40, rw = 60, rh = 20;
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            ctx.strokeRect(rx, by - rh/2, rw, rh);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('R = ' + R.toFixed(1) + 'Ω', rx + rw/2, by - rh/2 - 10);

                            // Inductor (coils)
                            var lx = cx + 130;
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(lx, by);
                            for (var coil = 0; coil < 4; coil++) {
                                var cx2 = lx + coil * 15 + 7.5;
                                ctx.arc(cx2, by, 7.5, Math.PI, 0, false);
                            }
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('L = ' + L.toFixed(1) + 'H', lx + 30, by - 15);

                            // Current arrow
                            var tau = L / R;
                            var Iss = mode === 'DC' ? Vamp / R : 0;
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('\u03C4 = L/R = ' + tau.toFixed(2) + ' s', cx + 100, by + bh + 20);
                            if (mode === 'DC') {
                                ctx.fillText('I_ss = V/R = ' + Iss.toFixed(2) + ' A', cx + 100, by + bh + 34);
                            }

                            // ----- Plot -----
                            var chartX = 260, chartY = 30, chartW = W - chartX - 20, chartH = H - 70;
                            ctx.fillStyle = '#0f0f28';
                            ctx.fillRect(chartX, chartY, chartW, chartH);

                            var tMax = 8;
                            var pts = current(tMax);
                            var IMax = 0;
                            for (var pi = 0; pi < pts.length; pi++) {
                                IMax = Math.max(IMax, Math.abs(pts[pi][1]));
                            }
                            IMax = Math.max(IMax, 0.1) * 1.2;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            var axisY = chartY + chartH / 2;
                            ctx.beginPath(); ctx.moveTo(chartX, chartY + chartH); ctx.lineTo(chartX + chartW, chartY + chartH); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(chartX, chartY); ctx.lineTo(chartX, chartY + chartH); ctx.stroke();

                            // Labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.fillText('I(A)', chartX - 2, chartY + 10);
                            ctx.textAlign = 'center';
                            ctx.fillText('t (s)', chartX + chartW / 2, chartY + chartH + 16);

                            // Full curve (faded)
                            ctx.strokeStyle = viz.colors.blue + '44'; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var pi2 = 0; pi2 < pts.length; pi2++) {
                                var px = chartX + (pts[pi2][0] / tMax) * chartW;
                                var py = chartY + chartH - ((pts[pi2][1] + IMax) / (2 * IMax)) * chartH;
                                pi2 === 0 ? ctx.beginPath() && ctx.moveTo(px, py) : ctx.lineTo(px, py);
                                if (pi2 === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Animated trace
                            var tracePts = current(Math.min(animT, tMax));
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var pi3 = 0; pi3 < tracePts.length; pi3++) {
                                var px3 = chartX + (tracePts[pi3][0] / tMax) * chartW;
                                var py3 = chartY + chartH - ((tracePts[pi3][1] + IMax) / (2 * IMax)) * chartH;
                                pi3 === 0 ? ctx.moveTo(px3, py3) : ctx.lineTo(px3, py3);
                            }
                            ctx.stroke();

                            // Current point
                            if (tracePts.length > 0) {
                                var last = tracePts[tracePts.length - 1];
                                var lx2 = chartX + (last[0] / tMax) * chartW;
                                var ly2 = chartY + chartH - ((last[1] + IMax) / (2 * IMax)) * chartH;
                                ctx.fillStyle = viz.colors.teal;
                                ctx.beginPath(); ctx.arc(lx2, ly2, 4, 0, Math.PI * 2); ctx.fill();
                                ctx.fillStyle = viz.colors.white;
                                ctx.font = '10px -apple-system,sans-serif'; ctx.textAlign = 'left';
                                ctx.fillText('I = ' + last[1].toFixed(3) + ' A', lx2 + 6, ly2 - 6);
                            }

                            // Source waveform (small, top right)
                            ctx.strokeStyle = viz.colors.yellow + '88'; ctx.lineWidth = 1;
                            ctx.beginPath();
                            for (var ti3 = 0; ti3 <= 100; ti3++) {
                                var tt = tMax * ti3 / 100;
                                var sx3 = chartX + (tt / tMax) * chartW;
                                var sy3 = chartY + chartH * 0.15 - emf(tt) / Vamp * chartH * 0.1;
                                ti3 === 0 ? ctx.moveTo(sx3, sy3) : ctx.lineTo(sx3, sy3);
                            }
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.font = '10px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillText('\u2130(t)', chartX + 4, chartY + 14);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A 500-liter tank initially contains pure water. Brine at 2 kg/L flows in at 3 L/min and the mixed solution flows out at 3 L/min. Write and solve the IVP for the salt amount \\(y(t)\\). What is the limiting salt mass?',
                    hint: '\\(P = 3/500 = 0.006\\), \\(Q = 6\\), \\(y(0) = 0\\).',
                    solution: '\\(y\' + 0.006y = 6\\). Integrating factor \\(\\mu = e^{0.006t}\\). Solution: \\(y = 1000(1 - e^{-0.006t})\\). As \\(t \\to \\infty\\), \\(y \\to 1000\\) kg (= 500 L × 2 kg/L).'
                },
                {
                    question: 'An RL circuit has \\(R = 10\\) ohms, \\(L = 0.5\\) H, \\(\\mathcal{E} = 50\\) V (constant), \\(I(0) = 0\\). Find \\(I(t)\\) and the time to reach 95% of steady-state current.',
                    hint: '\\(P = R/L = 20\\), \\(Q = \\mathcal{E}/L = 100\\). Steady state: \\(I_{ss} = \\mathcal{E}/R\\).',
                    solution: '\\(I\' + 20I = 100\\). Solution: \\(I = 5(1 - e^{-20t})\\) A. Steady state \\(I_{ss} = 5\\) A. For 95%: \\(0.95 = 1 - e^{-20t}\\), so \\(t = -\\ln(0.05)/20 \\approx 0.15\\) s.'
                },
                {
                    question: 'A drug is administered at \\(t = 0\\) as a bolus dose giving initial blood concentration \\(C_0 = 10\\) mg/L. The elimination rate is \\(k_e = 0.2\\) per hour. (a) Find \\(C(t)\\). (b) Find the half-life. (c) How many hours until \\(C < 1\\) mg/L?',
                    hint: '\\(C\' + k_e C = 0\\). Solve the homogeneous equation.',
                    solution: '(a) \\(C(t) = 10e^{-0.2t}\\). (b) Half-life: \\(t_{1/2} = \\ln 2 / 0.2 \\approx 3.47\\) h. (c) \\(10e^{-0.2t} = 1 \\Rightarrow t = \\ln(10)/0.2 \\approx 11.5\\) h.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge to Chapter 2',
            content: `
<h2>Looking Forward</h2>

<p>The integrating factor method works because first-order linear equations have a special structure: once you find \\(\\mu\\), the equation collapses to a pure integration problem. This is one hallmark of <em>exact</em> equations. In Chapter 2 we will meet equations that are exact from the start, or can be made exact by an integrating factor that depends on both \\(x\\) and \\(y\\) simultaneously.</p>

<h3>What We Gained</h3>

<ul>
    <li><strong>The integrating factor \\(\\mu = e^{\\int P\\,dx}\\)</strong> transforms \\(y' + Py = Q\\) into \\(\\frac{d}{dx}[\\mu y] = \\mu Q\\), reducing the ODE to calculus.</li>
    <li><strong>Existence and uniqueness:</strong> if \\(P\\) and \\(Q\\) are continuous on \\(I\\), the IVP has exactly one solution on \\(I\\). No case analysis, no ambiguity.</li>
    <li><strong>Transient + steady state:</strong> every solution \\(y = y_h + y_p\\) decomposes into a decaying (or growing) transient and a particular response. The sign of \\(P\\) determines whether solutions converge or diverge.</li>
    <li><strong>Applications:</strong> mixing, circuits, and pharmacokinetics all live in this framework. Recognizing the structure is half the battle.</li>
</ul>

<h3>Limitations and What Comes Next</h3>

<p>The method requires the equation to be <em>linear</em> in \\(y\\). The equation \\(y' = y^2 + \\sin x\\) is nonlinear; no integrating factor of the form \\(e^{\\int P\\,dx}\\) will help. Chapter 2 treats separable equations, which handle some nonlinear cases. Chapter 3 introduces second-order linear equations, where a new solution technique (characteristic equations and variation of parameters) takes over.</p>

<p>A subtler issue: what if \\(P(x)\\) has a singularity? For \\(y' + \\frac{1}{x}y = x\\), the standard form breaks down at \\(x = 0\\). The solution \\(y = \\frac{x^2}{3} + \\frac{C}{x}\\) carries a term \\(C/x\\) that blows up at the origin. The interval of existence is \\((0, \\infty)\\) or \\((-\\infty, 0)\\), never the full real line. Paying attention to the domain of \\(P\\) and \\(Q\\) is as important as computing \\(\\mu\\).</p>

<div class="env-block remark">
    <div class="env-title">Bernoulli Equations (Preview)</div>
    <div class="env-body">
        <p>The equation \\(y' + P(x)y = Q(x)y^n\\) (\\(n \\neq 0, 1\\)) is nonlinear but can be converted to a linear equation. Substituting \\(v = y^{1-n}\\) gives \\(v' + (1-n)P(x)v = (1-n)Q(x)\\), which is exactly the form we just solved. This "Bernoulli trick" previews a broader pattern: transforming nonlinear problems into linear ones is a core ODE technique.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Chapter Summary: The Formula to Remember</div>
    <div class="env-body">
        <p>For \\(y' + P(x)y = Q(x)\\) with \\(P, Q\\) continuous on \\(I\\):</p>
        \\[\\boxed{y = \\frac{1}{\\mu(x)}\\left[\\int \\mu(x)\\,Q(x)\\,dx + C\\right], \\quad \\mu(x) = e^{\\int P(x)\\,dx}.}\\]
        <p>This is the complete solution. Every particular solution arises from a specific choice of \\(C\\); every initial condition \\(y(x_0) = y_0\\) determines \\(C\\) uniquely.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'A Bernoulli equation: \\(y\' + y = y^2\\). Substitute \\(v = y^{-1}\\) (so \\(n = 2\\), \\(1-n = -1\\)) to obtain a linear equation for \\(v\\). Solve for \\(v\\) then back-substitute.',
                    hint: 'If \\(v = y^{-1}\\), then \\(v\' = -y^{-2}y\'\\). Multiply the original equation by \\(-y^{-2}\\) and substitute.',
                    solution: 'Multiply by \\(-y^{-2}\\): \\(-y^{-2}y\' - y^{-1} = -1\\), i.e., \\(v\' - v = -1\\). Integrating factor: \\(\\mu = e^{-x}\\). Then \\((e^{-x}v)\' = -e^{-x}\\). Integrate: \\(e^{-x}v = e^{-x} + C\\), so \\(v = 1 + Ce^x\\). Back-substitute: \\(y = 1/(1 + Ce^x)\\).'
                },
                {
                    question: 'For the equation \\(y\' + \\frac{2}{x}y = x^2\\) on \\((0,\\infty)\\): (a) find the general solution; (b) find the unique solution satisfying \\(y(1) = 2\\); (c) describe the behavior as \\(x \\to 0^+\\) and \\(x \\to \\infty\\).',
                    hint: '\\(\\mu = x^2\\). After integrating, apply the initial condition. Look at each term separately for the limiting behavior.',
                    solution: '(a) \\(\\mu = x^2\\); equation: \\((x^2y)\' = x^4\\); integrate: \\(x^2y = x^5/5 + C\\); so \\(y = x^3/5 + C/x^2\\). (b) \\(y(1) = 1/5 + C = 2\\), so \\(C = 9/5\\); \\(y = x^3/5 + 9/(5x^2)\\). (c) As \\(x \\to 0^+\\): \\(y \\to +\\infty\\) (the \\(C/x^2\\) term blows up if \\(C \\neq 0\\)). As \\(x \\to \\infty\\): \\(y \\approx x^3/5 \\to \\infty\\).'
                },
                {
                    question: 'Show that if \\(y_1\\) and \\(y_2\\) are both solutions of \\(y\' + P(x)y = Q(x)\\), then \\(y_1 - y_2\\) satisfies the homogeneous equation \\(y\' + P(x)y = 0\\). What does this imply about the structure of the solution set?',
                    hint: 'Subtract the equation for \\(y_2\\) from the equation for \\(y_1\\). Use linearity.',
                    solution: 'Let \\(w = y_1 - y_2\\). Then \\(w\' + Pw = (y_1\' + Py_1) - (y_2\' + Py_2) = Q - Q = 0\\). So \\(w\\) solves the homogeneous equation, and \\(w = Ce^{-\\int P\\,dx}\\). This means any two solutions differ by a constant multiple of the homogeneous solution: the solution set is a one-dimensional affine subspace (a "line" through the particular solution in function space).'
                }
            ]
        }
    ]
});
