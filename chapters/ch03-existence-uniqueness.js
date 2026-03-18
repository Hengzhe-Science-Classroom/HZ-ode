window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch03',
    number: 3,
    title: 'Existence & Uniqueness',
    subtitle: 'When do solutions exist, and when are they unique?',
    sections: [

        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Why These Questions Matter',
            content: `
<h2>Why Existence and Uniqueness Matter</h2>

<div class="env-block intuition">
    <div class="env-title">A Deceptively Simple Question</div>
    <div class="env-body">
        <p>Given the initial value problem \\(y' = f(x, y)\\), \\(y(x_0) = y_0\\), how do you know a solution exists at all? And if one does exist, is it the only one?</p>
        <p>These are not abstract worries. If solutions are not unique, numerical methods cannot converge reliably. If they fail to exist beyond a short interval, your long-run predictions are worthless. Everything downstream depends on getting these foundational questions right.</p>
    </div>
</div>

<p>Throughout Chapters 1 and 2 we solved differential equations by finding formulas. But formula-finding has a hidden assumption baked in: that a solution exists and is unique enough to be "the answer." In this chapter we step back and ask when those assumptions are warranted.</p>

<h3>Two Separate Questions</h3>

<p>Existence and uniqueness are logically independent:</p>
<ul>
    <li><strong>Existence:</strong> Does the IVP \\(y' = f(x,y)\\), \\(y(x_0) = y_0\\) have at least one solution near \\(x_0\\)?</li>
    <li><strong>Uniqueness:</strong> If a solution exists, is it the only one near \\((x_0, y_0)\\)?</li>
</ul>

<p>Each can fail independently. The equation \\(y' = y^{2/3}\\) with \\(y(0) = 0\\) has solutions but not a unique one. Highly discontinuous right-hand sides can violate existence.</p>

<h3>What We Need from \\(f\\)</h3>

<p>The central condition for uniqueness is the <strong>Lipschitz condition</strong>: roughly, \\(f(x,y)\\) must not change too fast as \\(y\\) varies. For existence alone, mere continuity of \\(f\\) suffices. The gap between these two conditions is the gap between Picard-Lindelöf (existence + uniqueness) and Peano (existence only).</p>

<div class="env-block remark">
    <div class="env-title">Historical Context</div>
    <div class="env-body">
        <p>Émile Picard developed his iteration method in 1890. Charles Émile Picard and Ernst Leonard Lindelöf independently proved the fundamental theorem in its modern form. Giuseppe Peano gave the weaker existence theorem in 1886, relying on uniform continuity rather than a Lipschitz condition. Together they delineate precisely what you need to know about \\(f\\) to trust your solutions.</p>
    </div>
</div>

<h3>Road Map for This Chapter</h3>

<ol>
    <li><strong>Picard-Lindelöf Theorem:</strong> Lipschitz in \\(y\\) guarantees a unique local solution.</li>
    <li><strong>Picard Iteration:</strong> The constructive proof gives an explicit algorithm.</li>
    <li><strong>Peano's Theorem:</strong> Continuity alone gives existence but not uniqueness.</li>
    <li><strong>Blowup:</strong> Even when solutions exist and are unique, they may not last forever.</li>
    <li><strong>The Bridge:</strong> How to carry these ideas forward.</li>
</ol>

<div class="viz-placeholder" data-viz="viz-existence-rectangle"></div>
`,
            visualizations: [
                {
                    id: 'viz-existence-rectangle',
                    title: 'The Existence Rectangle',
                    description: 'Picard\'s theorem guarantees a solution inside a rectangle R centered at (x\u2080, y\u2080). Drag the initial point to see how the rectangle and the interval of guaranteed existence change.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 190, scale: 55
                        });

                        var x0 = 0, y0 = 0;
                        var a = 1.5, b = 1.2;

                        // f(x,y) = y, M = max |f| on R = |y0|+b, L = Lipschitz = 1
                        function getH(x0v, y0v, av, bv) {
                            var M = Math.abs(y0v) + bv + 0.1;
                            var h = Math.min(av, bv / M);
                            return h;
                        }

                        var pt = viz.addDraggable('ic', x0, y0, viz.colors.orange, 7, function(wx, wy) {
                            x0 = wx; y0 = wy; draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            var h = getH(x0, y0, a, b);

                            // Draw rectangle R
                            var rx1 = x0 - a, rx2 = x0 + a;
                            var ry1 = y0 - b, ry2 = y0 + b;
                            viz.drawPolygon([
                                [rx1, ry1], [rx2, ry1], [rx2, ry2], [rx1, ry2]
                            ], viz.colors.blue + '18', viz.colors.blue, 1.5);

                            // Draw guaranteed interval on x-axis
                            viz.drawSegment(x0 - h, 0, x0 + h, 0, viz.colors.green, 4);
                            viz.drawPoint(x0 - h, 0, viz.colors.green, null, 4);
                            viz.drawPoint(x0 + h, 0, viz.colors.green, null, 4);

                            // Draw a few solution curves (y' = y => y = y0*exp(x-x0))
                            var cols = [viz.colors.teal, viz.colors.purple, viz.colors.yellow];
                            [-0.4, 0, 0.4].forEach(function(dy, i) {
                                var y0s = y0 + dy;
                                viz.drawFunction(function(x) {
                                    return y0s * Math.exp(x - x0);
                                }, rx1, rx2, cols[i], 1.5);
                            });

                            // Draw initial point
                            viz.drawDraggables();

                            // Labels
                            var ctx = viz.ctx;
                            viz.screenText('R', (viz.toScreen(rx1, ry2))[0] + 8, (viz.toScreen(rx1, ry2))[1] + 12, viz.colors.blue, 13);
                            viz.screenText('a = ' + a.toFixed(1), viz.toScreen(x0, ry2 + 0.25)[0], viz.toScreen(x0, ry2 + 0.25)[1], viz.colors.blue, 11);
                            viz.screenText('b = ' + b.toFixed(1), viz.toScreen(rx2 + 0.25, y0)[0], viz.toScreen(rx2 + 0.25, y0)[1], viz.colors.blue, 11);
                            viz.screenText('h = min(a, b/M) = ' + h.toFixed(2), viz.width / 2, viz.height - 18, viz.colors.green, 12);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'bottom';
                            var [sx, sy] = viz.toScreen(x0, y0);
                            ctx.fillText('(x\u2080, y\u2080) = (' + x0.toFixed(1) + ', ' + y0.toFixed(1) + ')', sx + 10, sy - 6);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Consider the IVP \\(y\' = \\sin(xy)\\), \\(y(0) = 1\\). Does the Picard-Lindelöf theorem guarantee a unique solution? Identify \\(f\\) and check whether \\(\\partial f / \\partial y\\) is bounded near \\((0,1)\\).',
                    hint: 'Compute \\(\\partial f/\\partial y = x\\cos(xy)\\). Is this bounded on any closed rectangle around \\((0,1)\\)?',
                    solution: '\\(f(x,y) = \\sin(xy)\\) is continuous everywhere. \\(\\partial f/\\partial y = x\\cos(xy)\\) is also continuous everywhere. On any closed rectangle \\(|x| \\le a\\), \\(|y - 1| \\le b\\), we have \\(|x\\cos(xy)| \\le a\\). This is a finite Lipschitz constant \\(L = a\\). Picard-Lindelöf applies, so a unique local solution exists.'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Picard-Lindelöf Theorem
        // ================================================================
        {
            id: 'sec-picard',
            title: 'Picard-Lindelöf Theorem',
            content: `
<h2>The Picard-Lindelöf Theorem</h2>

<div class="env-block intuition">
    <div class="env-title">The Core Idea</div>
    <div class="env-body">
        <p>Existence and uniqueness both follow from one key condition: \\(f(x,y)\\) must not change too rapidly as \\(y\\) changes. If it can change arbitrarily fast, two solutions starting at the same point could immediately diverge. The Lipschitz condition quantifies "not too fast."</p>
    </div>
</div>

<h3>The Lipschitz Condition</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Lipschitz in \\(y\\))</div>
    <div class="env-body">
        <p>The function \\(f(x,y)\\) satisfies a <strong>Lipschitz condition in \\(y\\)</strong> on a region \\(D\\) if there exists a constant \\(L \\ge 0\\) such that for all \\((x, y_1), (x, y_2) \\in D\\):</p>
        \\[|f(x, y_1) - f(x, y_2)| \\le L\\, |y_1 - y_2|.\\]
        <p>The constant \\(L\\) is called the <strong>Lipschitz constant</strong>.</p>
    </div>
</div>

<p>Geometrically, the Lipschitz condition says: if you fix \\(x\\) and look at how \\(f\\) varies with \\(y\\), the slope of that variation is bounded by \\(L\\). A sufficient condition is that \\(\\partial f / \\partial y\\) exists and is bounded: if \\(|\\partial f / \\partial y| \\le L\\) on \\(D\\), then \\(f\\) is Lipschitz with constant \\(L\\).</p>

<div class="env-block example">
    <div class="env-title">Example: Lipschitz vs. Not Lipschitz</div>
    <div class="env-body">
        <ul>
            <li>\\(f(x,y) = 3y + x\\): \\(|f(x,y_1) - f(x,y_2)| = 3|y_1 - y_2|\\). Lipschitz with \\(L = 3\\).</li>
            <li>\\(f(x,y) = y^2\\) on \\(|y| \\le M\\): \\(|y_1^2 - y_2^2| = |y_1 + y_2||y_1 - y_2| \\le 2M|y_1 - y_2|\\). Locally Lipschitz.</li>
            <li>\\(f(x,y) = y^{2/3}\\) near \\(y = 0\\): \\(\\partial f/\\partial y = \\frac{2}{3}y^{-1/3} \\to \\infty\\) as \\(y \\to 0\\). <em>Not</em> Lipschitz at \\(y = 0\\).</li>
        </ul>
    </div>
</div>

<h3>The Theorem</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 3.1 (Picard-Lindelöf)</div>
    <div class="env-body">
        <p>Let \\(f(x,y)\\) be defined on the rectangle \\(R = \\{(x,y) : |x - x_0| \\le a,\\; |y - y_0| \\le b\\}\\). Suppose:</p>
        <ol>
            <li>\\(f\\) is <strong>continuous</strong> on \\(R\\), so \\(|f(x,y)| \\le M\\) for some \\(M > 0\\).</li>
            <li>\\(f\\) satisfies a <strong>Lipschitz condition in \\(y\\)</strong> on \\(R\\) with constant \\(L\\).</li>
        </ol>
        <p>Then the IVP \\(y' = f(x,y)\\), \\(y(x_0) = y_0\\) has a <strong>unique solution</strong> on the interval \\(|x - x_0| \\le h\\), where</p>
        \\[h = \\min\\!\\left(a,\\; \\frac{b}{M}\\right).\\]
    </div>
</div>

<h3>Proof Idea</h3>

<p>The proof has two steps: (1) reformulate as an integral equation, (2) show a unique solution exists via Banach's fixed-point theorem.</p>

<p><strong>Step 1: Integral equation.</strong> If \\(y(x)\\) solves \\(y' = f(x,y)\\), \\(y(x_0) = y_0\\), then integrating both sides:</p>
\\[y(x) = y_0 + \\int_{x_0}^{x} f(t, y(t))\\, dt.\\]
<p>Conversely, any continuous function satisfying this integral equation is a solution. So we seek a fixed point of the operator \\((Ty)(x) = y_0 + \\int_{x_0}^{x} f(t, y(t))\\, dt\\).</p>

<p><strong>Step 2: Contraction mapping.</strong> On the space of continuous functions on \\([x_0 - h, x_0 + h]\\) with the supremum norm, the operator \\(T\\) is a contraction when \\(Lh < 1\\). By Banach's theorem, \\(T\\) has a unique fixed point, which is the unique solution.</p>

<p><strong>Step 3: Contraction verified.</strong> For two candidates \\(y, z\\):</p>
\\[|(Ty)(x) - (Tz)(x)| \\le \\int_{x_0}^{x} |f(t,y(t)) - f(t,z(t))| \\, dt \\le L|x - x_0| \\cdot \\sup|y - z| \\le Lh \\cdot \\|y - z\\|.\\]
<p>Choosing \\(h < 1/L\\) makes this a strict contraction.</p>

<div class="env-block remark">
    <div class="env-title">Local, Not Global</div>
    <div class="env-body">
        <p>The interval \\(h = \\min(a, b/M)\\) can be small. The theorem guarantees a solution on <em>some</em> interval around \\(x_0\\), not necessarily on all of \\(\\mathbb{R}\\). Extending to larger intervals requires additional assumptions or patching local solutions together.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-lipschitz"></div>
`,
            visualizations: [
                {
                    id: 'viz-lipschitz',
                    title: 'Lipschitz Condition: Geometric Meaning',
                    description: 'The Lipschitz condition bounds how fast f(x,y) can vary with y. Drag the slider to change L. The shaded cone shows the constraint: any two values of f at the same x must lie within L times the distance between their y-values.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 100, originY: 190, scale: 55
                        });

                        var L = 1.5;
                        VizEngine.createSlider(controls, 'Lipschitz constant L', 0.2, 4, L, 0.1, function(v) {
                            L = v; draw();
                        });

                        // Show f(x, y) = sin(y) with Lipschitz-cone visualization
                        // Fix x = 0, vary y, show f(0, y) = sin(y) and cone
                        var y1 = 0.8;
                        var pt1 = viz.addDraggable('y1', 0, y1, viz.colors.orange, 7, function(wx, wy) {
                            y1 = wy; draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            // Draw f(0,y) = sin(y) as a function of y (rotated: y on x-axis, f on y-axis)
                            // We'll plot in the (y, f) plane: horizontal = y, vertical = f(y)
                            viz.drawFunction(function(y) { return Math.sin(y); }, -3, 3, viz.colors.blue, 2.5);

                            // Draw Lipschitz cone from pt1
                            var f1 = Math.sin(y1);
                            viz.drawPoint(y1, f1, viz.colors.orange, null, 6);

                            // Cone: f2 must satisfy |f2 - f1| <= L|y2 - y1|
                            // i.e., f1 - L*(y2-y1) <= f2 <= f1 + L*(y2-y1) for y2 > y1
                            // Draw as two lines from (y1, f1) with slopes +L and -L
                            var yMin = -3, yMax = 3;
                            viz.shadeBetween(
                                function(y) { return f1 - L * Math.abs(y - y1); },
                                function(y) { return f1 + L * Math.abs(y - y1); },
                                yMin, yMax, viz.colors.orange + '28'
                            );
                            viz.drawFunction(function(y) { return f1 + L * Math.abs(y - y1); }, yMin, yMax, viz.colors.orange + 'aa', 1, 120);
                            viz.drawFunction(function(y) { return f1 - L * Math.abs(y - y1); }, yMin, yMax, viz.colors.orange + 'aa', 1, 120);

                            // Check if f = sin(y) stays inside cone
                            var violates = false;
                            for (var yc = -3; yc <= 3; yc += 0.05) {
                                var fv = Math.sin(yc);
                                var upper = f1 + L * Math.abs(yc - y1);
                                var lower = f1 - L * Math.abs(yc - y1);
                                if (fv > upper + 0.01 || fv < lower - 0.01) { violates = true; break; }
                            }

                            viz.drawDraggables();

                            // Axis labels
                            viz.screenText('y', viz.width - 16, viz.originY - 6, viz.colors.text, 12);
                            viz.screenText('f(y) = sin(y)', viz.originX + 8, 18, viz.colors.blue, 12);

                            // Verdict
                            var verdict = violates
                                ? 'f = sin(y) VIOLATES Lipschitz-' + L.toFixed(1) + ' at this point'
                                : 'f = sin(y) satisfies Lipschitz-' + L.toFixed(1) + ' at this point';
                            var vcol = violates ? viz.colors.red : viz.colors.green;
                            viz.screenText(verdict, viz.width / 2, viz.height - 16, vcol, 12);

                            viz.screenText('L = ' + L.toFixed(1), viz.originX + 30, 36, viz.colors.orange, 12);
                            viz.screenText('|f(y\u2081) - f(y\u2082)| \u2264 L |y\u2081 - y\u2082|', viz.width / 2, viz.height - 34, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Determine whether \\(f(x,y) = x^2 + y^2\\) satisfies a Lipschitz condition in \\(y\\) on the strip \\(|y| \\le 2\\), \\(x \\in [0, 1]\\). Find a suitable Lipschitz constant.',
                    hint: 'Use the mean value theorem: \\(|f(x,y_1) - f(x,y_2)| = |y_1^2 - y_2^2|\\). Factor and bound.',
                    solution: '\\(|f(x,y_1) - f(x,y_2)| = |y_1^2 - y_2^2| = |y_1 + y_2||y_1 - y_2| \\le 4|y_1 - y_2|\\) since \\(|y_1|, |y_2| \\le 2\\). So \\(f\\) is Lipschitz with \\(L = 4\\). The \\(x\\)-terms cancel. By Picard-Lindelöf, the IVP \\(y\' = x^2 + y^2\\), \\(y(x_0) = y_0\\) with \\(|y_0| < 2\\) has a unique local solution.'
                },
                {
                    question: 'Show that \\(f(y) = |y|\\) satisfies a Lipschitz condition on all of \\(\\mathbb{R}\\) with \\(L = 1\\), even though it is not differentiable at \\(y = 0\\).',
                    hint: 'The reverse triangle inequality gives \\(\\bigl||y_1| - |y_2|\\bigr| \\le |y_1 - y_2|\\).',
                    solution: 'By the reverse triangle inequality, \\(|\\,|y_1| - |y_2|\\,| \\le |y_1 - y_2|\\) for all \\(y_1, y_2 \\in \\mathbb{R}\\). This is exactly the Lipschitz condition with \\(L = 1\\). Differentiability is a <em>sufficient</em> condition for Lipschitz, not a necessary one; \\(|y|\\) shows the distinction is genuine.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Picard Iteration
        // ================================================================
        {
            id: 'sec-picard-iteration',
            title: 'Picard Iteration',
            content: `
<h2>Picard Iteration: Successive Approximations</h2>

<div class="env-block intuition">
    <div class="env-title">Building the Solution Step by Step</div>
    <div class="env-body">
        <p>The proof of Picard-Lindelöf is constructive: it actually tells you how to build the solution. Start with the initial condition as a constant "zeroth approximation," then repeatedly integrate. Each iteration gets closer to the true solution. The Lipschitz condition is exactly what guarantees convergence.</p>
    </div>
</div>

<h3>The Algorithm</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Picard Iterates)</div>
    <div class="env-body">
        <p>For the IVP \\(y' = f(x,y)\\), \\(y(x_0) = y_0\\), define:</p>
        \\[y_0(x) = y_0,\\]
        \\[y_{n+1}(x) = y_0 + \\int_{x_0}^{x} f\\!\\left(t,\\, y_n(t)\\right) dt, \\quad n = 0, 1, 2, \\ldots\\]
    </div>
</div>

<p>Each \\(y_n\\) satisfies the initial condition by construction (set \\(x = x_0\\)). The sequence \\(\\{y_n\\}\\) converges uniformly to the unique solution \\(y\\) on \\(|x - x_0| \\le h\\).</p>

<h3>Worked Example</h3>

<div class="env-block example">
    <div class="env-title">Example: \\(y' = y\\), \\(y(0) = 1\\)</div>
    <div class="env-body">
        <p>We expect the solution \\(y = e^x\\). Let's see Picard iteration produce it:</p>
        <p>\\(y_0(x) = 1\\)</p>
        <p>\\(y_1(x) = 1 + \\int_0^x y_0(t)\\, dt = 1 + \\int_0^x 1\\, dt = 1 + x\\)</p>
        <p>\\(y_2(x) = 1 + \\int_0^x y_1(t)\\, dt = 1 + \\int_0^x (1+t)\\, dt = 1 + x + \\frac{x^2}{2}\\)</p>
        <p>\\(y_3(x) = 1 + \\int_0^x y_2(t)\\, dt = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6}\\)</p>
        <p>The pattern: \\(y_n(x) = \\sum_{k=0}^{n} \\frac{x^k}{k!}\\), the \\(n\\)-th partial sum of the Taylor series for \\(e^x\\). As \\(n \\to \\infty\\), \\(y_n(x) \\to e^x\\).</p>
    </div>
</div>

<h3>Convergence Rate</h3>

<p>The error at step \\(n\\) satisfies:</p>
\\[\\|y_n - y\\|_{\\infty} \\le \\frac{M (Lh)^n}{L \\cdot n!} \\to 0.\\]

<p>This is super-linear (faster than geometric) convergence once \\(Lh < 1\\). In practice, the first few iterates are already useful approximations near \\(x_0\\).</p>

<div class="env-block remark">
    <div class="env-title">Computational Use</div>
    <div class="env-body">
        <p>Picard iteration is not a practical numerical method (the integrals get harder at each step). Its value is theoretical: it proves existence and uniqueness constructively. For computation, Runge-Kutta methods are preferred. But understanding Picard iteration clarifies why the Lipschitz condition is necessary and sufficient.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-picard-iteration"></div>
`,
            visualizations: [
                {
                    id: 'viz-picard-iteration',
                    title: 'Picard Iteration Converging to Solution',
                    description: 'Watch successive Picard iterates y\u2080, y\u2081, y\u2082, ... converge to the true solution of y\' = y, y(0) = 1 (the exponential function). Use the slider or animation button to advance through iterations.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 100, originY: 260, scale: 50
                        });

                        var iterN = 0;
                        var maxIter = 7;
                        var animating = false;
                        var animId = null;

                        VizEngine.createSlider(controls, 'Iteration n', 0, maxIter, 0, 1, function(v) {
                            iterN = Math.round(v); draw();
                        });

                        var btnEl = VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) {
                                animating = false;
                                clearTimeout(animId);
                                btnEl.textContent = 'Animate';
                                return;
                            }
                            animating = true;
                            btnEl.textContent = 'Stop';
                            iterN = 0;
                            (function step() {
                                if (!animating) return;
                                draw();
                                if (iterN < maxIter) {
                                    iterN++;
                                    animId = setTimeout(step, 700);
                                } else {
                                    animating = false;
                                    btnEl.textContent = 'Animate';
                                }
                            })();
                        });

                        // y_n(x): n-th partial sum of e^x
                        function picardY(n, x) {
                            var s = 0, xk = 1, kfact = 1;
                            for (var k = 0; k <= n; k++) {
                                if (k > 0) { xk *= x; kfact *= k; }
                                s += xk / kfact;
                            }
                            return s;
                        }

                        var iterColors = [
                            '#4a4a7a', '#3a5a8a', '#2a7aaa', '#2090c0',
                            '#20b0d0', '#20d0b0', '#58a6ff', '#3fb950'
                        ];

                        function draw() {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            // True solution
                            viz.drawFunction(function(x) { return Math.exp(x); }, -0.5, 3, viz.colors.orange, 2.5);

                            // Draw all iterates up to iterN
                            for (var k = 0; k <= iterN; k++) {
                                var col = iterColors[Math.min(k, iterColors.length - 1)];
                                var lw = k === iterN ? 2 : 1;
                                var kk = k;
                                viz.drawFunction(function(x) { return picardY(kk, x); }, -0.5, 3, col, lw);
                            }

                            // Draw current iterate prominently
                            viz.drawFunction(function(x) { return picardY(iterN, x); }, -0.5, 3, viz.colors.blue, 2.5);

                            // Labels
                            viz.screenText('y = e^x (true)', viz.toScreen(2.2, Math.exp(2.2))[0] + 8, viz.toScreen(2.2, Math.exp(2.2))[1] - 8, viz.colors.orange, 12);
                            viz.screenText('y\u2099 (n=' + iterN + ')', viz.toScreen(2.2, picardY(iterN, 2.2))[0] + 8, viz.toScreen(2.2, picardY(iterN, 2.2))[1] + 14, viz.colors.blue, 12);

                            // Formula label
                            var formula = 'y\u2099(x) = \u03A3\u2096\u208C\u2080\u207F x\u1D4F/k! = 1';
                            for (var j = 1; j <= Math.min(iterN, 4); j++) {
                                formula += ' + x' + (j > 1 ? '\u207F/' + j + '!' : '');
                            }
                            if (iterN > 4) formula += ' + \u2026';
                            viz.screenText(formula, viz.width / 2, viz.height - 16, viz.colors.text, 11);

                            // Max error on [0,2]
                            var maxErr = 0;
                            for (var xi = 0; xi <= 2; xi += 0.05) {
                                maxErr = Math.max(maxErr, Math.abs(picardY(iterN, xi) - Math.exp(xi)));
                            }
                            viz.screenText('max error on [0,2]: ' + maxErr.toExponential(2), viz.width / 2, viz.height - 34, viz.colors.teal, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Apply Picard iteration to \\(y\' = 2x\\), \\(y(0) = 0\\). Compute \\(y_0, y_1, y_2, y_3\\) explicitly. What is the exact solution, and how quickly do the iterates reach it?',
                    hint: 'Start with \\(y_0(x) = 0\\). Each integral of \\(2x\\) gives \\(x^2\\). The solution has finite Taylor series.',
                    solution: '\\(y_0 = 0\\). \\(y_1 = \\int_0^x 2t\\, dt = x^2\\). \\(y_2 = \\int_0^x 2t\\, dt = x^2\\) (same, since \\(f(x,y) = 2x\\) doesn\'t depend on \\(y\\)). All iterates from \\(y_1\\) onward equal \\(x^2\\). The exact solution is \\(y = x^2\\), reached in one iteration because \\(f\\) is independent of \\(y\\).'
                },
                {
                    question: 'For \\(y\' = y\\), \\(y(0) = 1\\), the Picard iterates are partial sums of \\(e^x\\). How many terms do you need to approximate \\(e^1\\) to within \\(0.001\\)?',
                    hint: 'The error is the tail of the series: \\(e - \\sum_{k=0}^{n} 1/k! = \\sum_{k=n+1}^{\\infty} 1/k!\\). Bound the tail by a geometric series.',
                    solution: 'The tail satisfies \\(\\sum_{k=n+1}^{\\infty} 1/k! < \\frac{1}{(n+1)!} \\cdot \\frac{1}{1 - 1/(n+2)}\\). For \\(n = 7\\): \\(1/8! = 1/40320 \\approx 2.5 \\times 10^{-5} < 0.001\\). In fact \\(n = 6\\) already works: \\(1/7! \\approx 1.98 \\times 10^{-4}\\). So 7 terms (\\(n = 6\\)) suffice.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Peano's Theorem
        // ================================================================
        {
            id: 'sec-peano',
            title: "Peano's Theorem",
            content: `
<h2>Peano's Theorem: Existence Without Uniqueness</h2>

<div class="env-block intuition">
    <div class="env-title">Continuity Is Enough for Existence</div>
    <div class="env-body">
        <p>What if \\(f\\) is continuous but not Lipschitz? You still get a solution, but you may get many. Peano's theorem says: continuous \\(f\\) guarantees at least one solution. The Lipschitz condition is the extra ingredient that pins it down to exactly one.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 3.2 (Peano's Existence Theorem)</div>
    <div class="env-body">
        <p>Let \\(f(x,y)\\) be <strong>continuous</strong> on the rectangle \\(R = \\{|x - x_0| \\le a,\\; |y - y_0| \\le b\\}\\) with \\(|f| \\le M\\) on \\(R\\). Then the IVP \\(y' = f(x,y)\\), \\(y(x_0) = y_0\\) has <strong>at least one solution</strong> on \\(|x - x_0| \\le h\\), \\(h = \\min(a, b/M)\\).</p>
        <p>Uniqueness is <em>not</em> guaranteed.</p>
    </div>
</div>

<p>The proof uses the Arzelà-Ascoli theorem: construct approximate solutions (e.g., Euler polygonal paths with step size \\(\\epsilon\\)), show they form an equicontinuous, uniformly bounded family, extract a uniformly convergent subsequence, and verify the limit satisfies the integral equation.</p>

<h3>The Classic Non-Uniqueness Example</h3>

<div class="env-block example">
    <div class="env-title">Example: \\(y' = y^{2/3}\\), \\(y(0) = 0\\)</div>
    <div class="env-body">
        <p>Here \\(f(x,y) = y^{2/3}\\) is continuous but \\(\\partial f/\\partial y = \\frac{2}{3} y^{-1/3}\\) is unbounded at \\(y = 0\\): no Lipschitz condition holds there.</p>
        <p>Solutions include:</p>
        <ul>
            <li>\\(y(x) = 0\\) (the trivial solution)</li>
            <li>\\(y(x) = \\left(\\frac{x}{3}\\right)^3\\) for \\(x > 0\\), \\(y = 0\\) for \\(x \\le 0\\)</li>
            <li>More generally, for any \\(c \\ge 0\\): \\(y(x) = 0\\) for \\(x \\le c\\), then \\(y(x) = \\left(\\frac{x-c}{3}\\right)^3\\).</li>
        </ul>
        <p>There are infinitely many solutions, one for each "delay" \\(c \\ge 0\\).</p>
    </div>
</div>

<h3>Comparing the Two Theorems</h3>

<table>
    <thead>
        <tr><th>Condition on \\(f\\)</th><th>Existence</th><th>Uniqueness</th></tr>
    </thead>
    <tbody>
        <tr><td>Continuous</td><td>Yes (Peano)</td><td>Not guaranteed</td></tr>
        <tr><td>Continuous + Lipschitz in \\(y\\)</td><td>Yes</td><td>Yes (Picard-Lindelöf)</td></tr>
        <tr><td>Discontinuous</td><td>Not guaranteed</td><td>Not guaranteed</td></tr>
    </tbody>
</table>

<div class="env-block remark">
    <div class="env-title">Physical Meaning</div>
    <div class="env-body">
        <p>Non-uniqueness corresponds to indeterminate physical behavior. A ball balanced at the top of a hill: it can stay there forever (trivial solution) or roll off at any time. The model \\(y' = y^{2/3}\\) captures this: deterministic rules are consistent with multiple futures when the dynamics have a singular "tipping point."</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-non-uniqueness"></div>
`,
            visualizations: [
                {
                    id: 'viz-non-uniqueness',
                    title: 'Non-Uniqueness: y\' = y^{2/3}, y(0) = 0',
                    description: 'All of these are valid solutions to the same IVP. The Lipschitz condition fails at y = 0, allowing infinitely many solutions parameterized by a delay c \u2265 0. Drag the slider to see the family of solutions.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 180, originY: 260, scale: 55
                        });

                        var cHighlight = 0;
                        VizEngine.createSlider(controls, 'Delay c', 0, 2.5, 0, 0.1, function(v) {
                            cHighlight = v; draw();
                        });

                        function sol(x, c) {
                            if (x <= c) return 0;
                            var d = (x - c) / 3;
                            return d * d * d;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            // Draw family of solutions (various c values, faded)
                            var cVals = [0, 0.4, 0.8, 1.2, 1.6, 2.0, 2.5];
                            cVals.forEach(function(c) {
                                if (Math.abs(c - cHighlight) < 0.05) return; // skip highlighted
                                viz.drawFunction(function(x) { return sol(x, c); }, -0.5, 4, viz.colors.teal + '55', 1.5);
                            });

                            // Trivial solution (always)
                            viz.drawFunction(function(x) { return 0; }, -0.5, 4, viz.colors.purple + '88', 1.5);

                            // Highlighted solution
                            viz.drawFunction(function(x) { return sol(x, cHighlight); }, -0.5, 4, viz.colors.blue, 2.5);

                            // Mark the delay point
                            if (cHighlight > 0) {
                                viz.drawPoint(cHighlight, 0, viz.colors.blue, null, 5);
                                viz.screenText('c = ' + cHighlight.toFixed(1), viz.toScreen(cHighlight, -0.15)[0], viz.toScreen(cHighlight, -0.15)[1], viz.colors.blue, 11);
                            }

                            // Mark initial point
                            viz.drawPoint(0, 0, viz.colors.orange, null, 7);

                            // Labels
                            viz.screenText('y(0) = 0', viz.toScreen(-0.4, 0.3)[0], viz.toScreen(-0.4, 0.3)[1], viz.colors.orange, 11);
                            viz.screenText("y' = y^{2/3}", viz.width / 2, 18, viz.colors.white, 14);
                            viz.screenText('Highlighted: c = ' + cHighlight.toFixed(1) + (cHighlight === 0 ? ' (trivial)' : ''), viz.width / 2, viz.height - 16, viz.colors.blue, 12);
                            viz.screenText('All curves pass through (0, 0) — infinitely many solutions!', viz.width / 2, viz.height - 34, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify by direct substitution that for any \\(c \\ge 0\\), the function \\(y_c(x) = 0\\) for \\(x \\le c\\) and \\(y_c(x) = \\left(\\frac{x-c}{3}\\right)^3\\) for \\(x > c\\) satisfies \\(y\' = y^{2/3}\\), \\(y(0) = 0\\).',
                    hint: 'Check: (1) \\(y_c(0) = 0\\); (2) \\(y_c\' = 0 = 0^{2/3}\\) for \\(x < c\\); (3) \\(y_c\' = \\frac{(x-c)^2}{9}\\) for \\(x > c\\); (4) verify \\([y_c(x)]^{2/3}\\) agrees.',
                    solution: 'For \\(x \\le c\\): \\(y_c = 0\\), \\(y_c\' = 0\\), \\((y_c)^{2/3} = 0\\). \\(\\checkmark\\). For \\(x > c\\): \\(y_c = \\left(\\frac{x-c}{3}\\right)^3\\), so \\(y_c\' = 3 \\cdot \\frac{(x-c)^2}{27} = \\frac{(x-c)^2}{9}\\). And \\((y_c)^{2/3} = \\left(\\frac{x-c}{3}\\right)^2 = \\frac{(x-c)^2}{9}\\). \\(\\checkmark\\). At \\(x = c\\): both sides give 0. \\(y_c(0) = 0\\) since \\(c \\ge 0\\). \\(\\checkmark\\).'
                },
                {
                    question: 'Does \\(y\' = y^{1/3}\\), \\(y(0) = 0\\) also have multiple solutions? Find them.',
                    hint: 'Try the same approach: assume \\(y = 0\\) up to some \\(c\\), then \\(y\\) grows. Separate variables on the growing part.',
                    solution: 'Yes. Separating variables: \\(y^{-1/3}\\, dy = dx\\), giving \\(\\frac{3}{2} y^{2/3} = x - c\\), so \\(y = \\left(\\frac{2(x-c)}{3}\\right)^{3/2}\\). Combined with \\(y = 0\\) for \\(x \\le c\\), we get a family of solutions for every \\(c \\ge 0\\), just as with \\(y^{2/3}\\). Uniqueness fails whenever \\(\\partial f/\\partial y\\) is unbounded at the initial condition.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Maximal Intervals & Blowup
        // ================================================================
        {
            id: 'sec-blowup',
            title: 'Maximal Intervals & Blowup',
            content: `
<h2>Maximal Intervals and Finite-Time Blowup</h2>

<div class="env-block intuition">
    <div class="env-title">Solutions Don't Have to Last Forever</div>
    <div class="env-body">
        <p>Even when existence and uniqueness are guaranteed, a solution may only exist up to some finite time \\(T < \\infty\\), with \\(|y(x)| \\to \\infty\\) as \\(x \\to T\\). This is called <em>blowup</em> or <em>finite-time singularity</em>. The solution does not "stop" -- it escapes to infinity.</p>
    </div>
</div>

<h3>Maximal Interval of Existence</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Maximal Interval)</div>
    <div class="env-body">
        <p>The <strong>maximal interval of existence</strong> \\((\\alpha, \\beta)\\) of the solution to an IVP is the largest open interval on which the solution exists (as a function). The solution cannot be extended beyond \\(\\alpha\\) or \\(\\beta\\).</p>
    </div>
</div>

<p>If \\((\\alpha, \\beta)\\) is bounded, then \\(y\\) must become unbounded (or fail to be defined) as \\(x \\to \\alpha^+\\) or \\(x \\to \\beta^-\\). This is the <strong>blowup alternative</strong>: either the solution exists for all time, or it blows up in finite time.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 3.3 (Blowup Alternative)</div>
    <div class="env-body">
        <p>Suppose \\(f\\) is continuous and locally Lipschitz in \\(y\\) on an open set \\(D \\subseteq \\mathbb{R}^2\\). Let \\((\\alpha, \\beta)\\) be the maximal interval of existence for the solution \\(y(x)\\) with \\((x_0, y_0) \\in D\\). If \\(\\beta < \\infty\\), then the solution curve \\((x, y(x))\\) eventually leaves every compact subset of \\(D\\) as \\(x \\to \\beta^-\\).</p>
        <p>In particular, if \\(D = \\mathbb{R}^2\\), this means \\(|y(x)| \\to \\infty\\) as \\(x \\to \\beta\\).</p>
    </div>
</div>

<h3>The Canonical Blowup Example</h3>

<div class="env-block example">
    <div class="env-title">Example: \\(y' = y^2\\), \\(y(0) = y_0 > 0\\)</div>
    <div class="env-body">
        <p>Separating variables: \\(-1/y = x + C\\), so \\(y(x) = \\dfrac{y_0}{1 - y_0 x}\\).</p>
        <p>The denominator \\(1 - y_0 x\\) vanishes at \\(x = 1/y_0\\). So the solution blows up at finite time \\(T = 1/y_0\\).</p>
        <p>Larger initial conditions \\(y_0\\) lead to earlier blowup. As \\(x \\to T^-\\), \\(y(x) \\to +\\infty\\).</p>
    </div>
</div>

<h3>When Blowup Cannot Happen</h3>

<p>If \\(f\\) satisfies a <em>global} Lipschitz condition in \\(y\\) on all of \\(\\mathbb{R}^2\\) (not just locally), then no blowup occurs: solutions exist for all \\(x \\in \\mathbb{R}\\). This follows from the Gronwall inequality.</p>

<div class="env-block definition">
    <div class="env-title">Lemma (Gronwall's Inequality)</div>
    <div class="env-body">
        <p>If \\(u(x) \\ge 0\\) is continuous and satisfies</p>
        \\[u(x) \\le C + \\int_{x_0}^{x} \\beta(s)\\, u(s)\\, ds\\]
        <p>for continuous \\(\\beta(s) \\ge 0\\) and constant \\(C \\ge 0\\), then</p>
        \\[u(x) \\le C \\exp\\!\\left(\\int_{x_0}^{x} \\beta(s)\\, ds\\right).\\]
    </div>
</div>

<p>Applied to the difference of two solutions, Gronwall shows that solutions cannot diverge faster than exponentially. Under a global Lipschitz condition, this prevents blowup.</p>

<div class="viz-placeholder" data-viz="viz-blowup"></div>
<div class="viz-placeholder" data-viz="viz-gronwall"></div>
`,
            visualizations: [
                {
                    id: 'viz-blowup',
                    title: 'Finite-Time Blowup: y\' = y\u00B2',
                    description: 'The solution y = y\u2080/(1 \u2212 y\u2080x) blows up at x = 1/y\u2080. Drag the slider to change the initial condition y\u2080 and watch the blowup time shift. The solution ceases to exist beyond the dashed vertical line.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 80, originY: 280, scale: 60
                        });

                        var y0 = 0.8;
                        VizEngine.createSlider(controls, 'y\u2080', 0.2, 3, y0, 0.05, function(v) {
                            y0 = v; draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            var T = 1 / y0; // blowup time

                            // Draw solution up to just before blowup
                            viz.drawFunction(function(x) {
                                if (x >= T - 0.01) return NaN;
                                return y0 / (1 - y0 * x);
                            }, -1, T - 0.005, viz.colors.blue, 2.5);

                            // Blowup vertical line
                            var [sx] = viz.toScreen(T, 0);
                            viz.ctx.strokeStyle = viz.colors.red;
                            viz.ctx.lineWidth = 1.5;
                            viz.ctx.setLineDash([6, 4]);
                            viz.ctx.beginPath();
                            viz.ctx.moveTo(sx, 0);
                            viz.ctx.lineTo(sx, viz.height);
                            viz.ctx.stroke();
                            viz.ctx.setLineDash([]);

                            // Mark initial condition
                            viz.drawPoint(0, y0, viz.colors.orange, null, 6);

                            // Labels
                            viz.screenText('y\u2080 = ' + y0.toFixed(2), 90, 20, viz.colors.orange, 12);
                            viz.screenText('T = 1/y\u2080 = ' + T.toFixed(2), viz.toScreen(T, 0)[0] + 8, 20, viz.colors.red, 12);
                            viz.screenText('y = y\u2080 / (1 \u2212 y\u2080x)', viz.width / 2, viz.height - 16, viz.colors.text, 12);
                            viz.screenText('Blowup at x = T', viz.width - 100, viz.height - 34, viz.colors.red, 11);

                            // Arrow indicating blowup
                            var [bx, by] = viz.toScreen(T - 0.3, 3.5);
                            viz.ctx.fillStyle = viz.colors.red;
                            viz.ctx.font = '20px -apple-system,sans-serif';
                            viz.ctx.fillText('\u2192\u221E', bx, by);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-gronwall',
                    title: 'Gronwall Inequality: Bounding Solution Growth',
                    description: 'Gronwall\'s inequality says: if a function u(x) is bounded by an integral of itself, it grows at most exponentially. The animated comparison shows how solutions of y\' = f(x,y) are bounded by the Gronwall exponential bound, preventing finite-time blowup under global Lipschitz conditions.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 310, scale: 55
                        });

                        var L = 1.0;
                        var C = 0.5;
                        var t = 0;
                        var animating = false;
                        var animId = null;

                        VizEngine.createSlider(controls, 'Lipschitz L', 0.1, 3, L, 0.1, function(v) {
                            L = v; draw();
                        });
                        VizEngine.createSlider(controls, 'Initial gap C', 0.1, 2, C, 0.1, function(v) {
                            C = v; draw();
                        });

                        var btnEl = VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) {
                                animating = false; cancelAnimationFrame(animId);
                                btnEl.textContent = 'Animate'; return;
                            }
                            animating = true; btnEl.textContent = 'Stop'; t = 0;
                            (function step() {
                                if (!animating) return;
                                t += 0.015; if (t > 3) t = 0;
                                draw(); animId = requestAnimationFrame(step);
                            })();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            // Gronwall bound: u(x) <= C * exp(L*x)
                            viz.drawFunction(function(x) { return C * Math.exp(L * x); }, 0, 3.5, viz.colors.orange, 2.5);

                            // A "solution difference" that stays within the bound
                            // Simulate u(x) = C * exp(L*x) * (1 - 0.3*sin(3x)) as a fake solution
                            viz.drawFunction(function(x) {
                                return C * Math.exp(L * x) * (0.7 + 0.3 * Math.sin(3 * x + 0.5));
                            }, 0, 3.5, viz.colors.blue, 2);

                            // Animated progress line
                            if (t > 0) {
                                viz.drawSegment(t, -0.1, t, 4, viz.colors.white + '44', 1);
                                var uAtT = C * Math.exp(L * t);
                                viz.drawPoint(t, uAtT, viz.colors.orange, null, 4);
                            }

                            // Legend and labels
                            viz.screenText('Gronwall bound: C\u00B7e^{Lx}', viz.toScreen(2.5, C * Math.exp(L * 2.5))[0] - 60, viz.toScreen(2.5, C * Math.exp(L * 2.5))[1] - 14, viz.colors.orange, 11);
                            viz.screenText('Actual |y\u2081 - y\u2082|', viz.toScreen(1.5, C * Math.exp(L * 1.5) * 0.7)[0] + 8, viz.toScreen(1.5, C * Math.exp(L * 1.5) * 0.7)[1], viz.colors.blue, 11);
                            viz.screenText('L = ' + L.toFixed(1) + ',  C = ' + C.toFixed(1), viz.width / 2, viz.height - 16, viz.colors.text, 11);
                            viz.screenText('|y\u2081(x) \u2212 y\u2082(x)| \u2264 C\u00B7e^{Lx}  (Gronwall)', viz.width / 2, viz.height - 34, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(y\' = y^3\\), \\(y(0) = 1\\), find the exact solution and determine the blowup time. Compare with \\(y\' = y^2\\), \\(y(0) = 1\\): which blows up sooner?',
                    hint: 'Separate variables: \\(y^{-3}\\, dy = dx\\). Integrate and apply initial condition.',
                    solution: 'Separating: \\(-\\frac{1}{2y^2} = x + C\\). With \\(y(0) = 1\\): \\(C = -1/2\\). So \\(y^2 = 1/(1-2x)\\), giving \\(y = (1-2x)^{-1/2}\\). Blowup at \\(T = 1/2\\). For \\(y\' = y^2\\), \\(T = 1\\). So \\(y^3\\) blows up sooner (\\(T = 1/2 < 1\\)). Higher power means faster growth and earlier blowup.'
                },
                {
                    question: 'Use Gronwall\'s inequality to prove that if \\(y_1, y_2\\) are two solutions of \\(y\' = f(x,y)\\) on \\([x_0, X]\\) with \\(y_1(x_0) = y_2(x_0)\\) and \\(f\\) globally Lipschitz with constant \\(L\\), then \\(y_1 \\equiv y_2\\) on \\([x_0, X]\\).',
                    hint: 'Let \\(u(x) = |y_1(x) - y_2(x)|\\). Write the integral equation for both solutions, subtract, and take absolute values to get \\(u(x) \\le L \\int_{x_0}^x u(s)\\, ds\\). Apply Gronwall with \\(C = 0\\).',
                    solution: 'From the integral equations: \\(u(x) = |y_1 - y_2| \\le L \\int_{x_0}^x |y_1(s) - y_2(s)|\\, ds = L \\int_{x_0}^x u(s)\\, ds\\). This is Gronwall\'s inequality with \\(C = 0\\). The conclusion is \\(u(x) \\le 0 \\cdot e^{L(x-x_0)} = 0\\). Since \\(u \\ge 0\\), we get \\(u \\equiv 0\\), i.e., \\(y_1 \\equiv y_2\\).'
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
<h2>Looking Ahead: From Local to Global</h2>

<div class="env-block intuition">
    <div class="env-title">What We Now Have</div>
    <div class="env-body">
        <p>We have answered the two foundational questions. We know precisely when solutions exist, when they are unique, and how long they last. This foundation makes everything in the rest of the course rigorous. The theorems here are the bedrock: every subsequent chapter builds on them.</p>
    </div>
</div>

<h3>Summary of Results</h3>

<table>
    <thead>
        <tr><th>Theorem</th><th>Hypothesis</th><th>Conclusion</th></tr>
    </thead>
    <tbody>
        <tr>
            <td>Picard-Lindelöf</td>
            <td>\\(f\\) continuous + Lipschitz in \\(y\\) on \\(R\\)</td>
            <td>Unique local solution on \\(|x - x_0| \\le h\\)</td>
        </tr>
        <tr>
            <td>Picard Iteration</td>
            <td>Same as Picard-Lindelöf</td>
            <td>Constructive approximation \\(y_n \\to y\\)</td>
        </tr>
        <tr>
            <td>Peano</td>
            <td>\\(f\\) continuous on \\(R\\)</td>
            <td>At least one local solution (no uniqueness)</td>
        </tr>
        <tr>
            <td>Blowup Alternative</td>
            <td>\\(f\\) locally Lipschitz</td>
            <td>Solution exists on maximal interval; if finite, \\(|y| \\to \\infty\\)</td>
        </tr>
        <tr>
            <td>Gronwall</td>
            <td>Global Lipschitz in \\(y\\)</td>
            <td>Solutions bounded exponentially; no blowup</td>
        </tr>
    </tbody>
</table>

<h3>What Comes Next</h3>

<p>Having established that solutions exist and are unique (when \\(f\\) is well-behaved), we can now confidently study <strong>second-order linear equations</strong> in Chapter 4. There, the Lipschitz condition is automatically satisfied (linear = globally Lipschitz), so Picard-Lindelöf always applies, and we can focus entirely on the rich algebraic structure of the solutions.</p>

<p>The theory of <strong>systems of ODEs</strong> (Chapters 8-10) generalizes everything here from scalars \\(y \\in \\mathbb{R}\\) to vectors \\(\\mathbf{y} \\in \\mathbb{R}^n\\). The Lipschitz condition becomes a matrix norm condition, and Picard iteration works identically in the higher-dimensional setting.</p>

<h3>Practical Consequences</h3>

<ul>
    <li><strong>Before trusting a numerical solution:</strong> check that \\(f\\) is Lipschitz in \\(y\\) near the initial condition. If not, your numerical output may be selecting one solution among many.</li>
    <li><strong>Detecting blowup numerically:</strong> if a numerical method produces very large values and step-size reductions don't help, suspect finite-time blowup rather than numerical error.</li>
    <li><strong>Global existence:</strong> for a linear ODE \\(y\' = a(x) y + b(x)\\) with continuous \\(a\\) and \\(b\\), solutions exist on any interval where \\(a\\) and \\(b\\) are defined. This is the global Lipschitz case with \\(L = \\max|a(x)|\\).</li>
</ul>

<div class="env-block remark">
    <div class="env-title">The Bigger Picture</div>
    <div class="env-body">
        <p>The Picard-Lindelöf theorem is not just about ODEs. The same Banach contraction principle used in the proof underlies the implicit function theorem, the Newton-Kantorovich theorem for numerical methods, and the local theory of PDEs. The language of "contraction on a complete metric space" is one of the most powerful templates in analysis.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'For the linear ODE \\(y\' = a(x) y + b(x)\\) where \\(a, b\\) are continuous on \\([x_0, X]\\), show that a Lipschitz condition in \\(y\\) holds globally with \\(L = \\max_{x \\in [x_0, X]} |a(x)|\\).',
                    hint: '\\(|f(x, y_1) - f(x, y_2)| = |a(x) y_1 - a(x) y_2| = |a(x)| |y_1 - y_2|\\). Now bound \\(|a(x)|\\).',
                    solution: '\\(|f(x,y_1) - f(x,y_2)| = |a(x)(y_1 - y_2)| = |a(x)| \\cdot |y_1 - y_2| \\le L|y_1 - y_2|\\), where \\(L = \\max_{[x_0,X]} |a(x)|\\) exists and is finite since \\(a\\) is continuous on the compact interval \\([x_0, X]\\). By Picard-Lindelöf (with global Lipschitz), the solution exists on all of \\([x_0, X]\\).'
                },
                {
                    question: 'State whether each of the following guarantees existence, uniqueness, both, or neither for the IVP at the given point: (a) \\(y\' = |y|\\), \\(y(0) = 0\\); (b) \\(y\' = y^{1/5}\\), \\(y(0) = 0\\); (c) \\(y\' = \\cos(x+y)\\), \\(y(0) = \\pi\\).',
                    hint: 'For each, check: is \\(f\\) continuous? Is \\(\\partial f/\\partial y\\) bounded near the initial point?',
                    solution: '(a) \\(f = |y|\\): continuous, and \\(|\\,|y_1| - |y_2|\\,| \\le |y_1 - y_2|\\) so Lipschitz with \\(L = 1\\). Picard-Lindelöf: unique solution. (b) \\(f = y^{1/5}\\): continuous, but \\(\\partial f/\\partial y = \\frac{1}{5}y^{-4/5} \\to \\infty\\) at \\(y = 0\\). Not Lipschitz. Peano gives existence; uniqueness not guaranteed (and indeed fails: \\(y \\equiv 0\\) and \\(y = (\\frac{4x}{5})^{5/4}\\) both satisfy). (c) \\(f = \\cos(x+y)\\): continuous, \\(\\partial f/\\partial y = -\\sin(x+y)\\), which is bounded by 1 everywhere. Lipschitz with \\(L = 1\\). Picard-Lindelöf: unique solution.'
                },
                {
                    question: 'The Gronwall inequality can be used to prove continuous dependence on initial conditions. If \\(y_1(x_0) = y_0 + \\delta\\) and \\(y_2(x_0) = y_0\\), and \\(f\\) is Lipschitz with constant \\(L\\), show that \\(|y_1(x) - y_2(x)| \\le |\\delta| e^{L|x - x_0|}\\).',
                    hint: 'Write the integral equations, subtract, and bound using Lipschitz. Apply Gronwall with \\(C = |\\delta|\\).',
                    solution: '\\(y_1(x) - y_2(x) = \\delta + \\int_{x_0}^x [f(t, y_1) - f(t, y_2)]\\, dt\\). Taking absolute values: \\(|y_1 - y_2| \\le |\\delta| + L \\int_{x_0}^x |y_1(s) - y_2(s)|\\, ds\\). By Gronwall\'s inequality with \\(C = |\\delta|\\) and \\(\\beta = L\\): \\(|y_1(x) - y_2(x)| \\le |\\delta| e^{L(x-x_0)}\\). This shows solutions depend continuously on initial data: a small perturbation \\(\\delta\\) grows at most exponentially.'
                }
            ]
        }

    ] // end sections
}); // end CHAPTERS.push
