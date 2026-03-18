window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch03',
    number: 3,
    title: 'Existence & Uniqueness',
    subtitle: 'When do solutions exist, and when are they unique?',
    sections: [
        // ================================================================
        // SECTION 1: Motivation — Why These Questions Matter
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Why These Questions Matter',
            content: `
<h2>Why These Questions Matter</h2>

<div class="env-block intuition">
    <div class="env-title">The Central Dilemma</div>
    <div class="env-body">
        <p>In Chapters 1 and 2 we learned <em>how</em> to solve several classes of ODEs. But we never asked two prior questions that are logically more fundamental:</p>
        <ol>
            <li><strong>Existence:</strong> Does the IVP even <em>have</em> a solution?</li>
            <li><strong>Uniqueness:</strong> If a solution exists, is it the <em>only</em> one?</li>
        </ol>
        <p>These are not philosophical niceties. If existence fails, every formula you derive is vacuous. If uniqueness fails, your model is ambiguous: the same initial condition leads to genuinely different futures, and physics (or engineering, or biology) cannot tell you which one nature picks.</p>
    </div>
</div>

<p>Consider the initial value problem (IVP)</p>

\\[
y' = f(t, y), \\qquad y(t_0) = y_0.
\\]

<p>We seek a function \\(y(t)\\) defined on some interval containing \\(t_0\\) that satisfies both the ODE and the initial condition. The existence question asks whether such a \\(y\\) exists at all; the uniqueness question asks whether there can be two different solutions passing through the same point \\((t_0, y_0)\\).</p>

<h3>A Warning Example</h3>

<p>The IVP</p>
\\[
y' = y^{2/3}, \\qquad y(0) = 0
\\]

<p>has the obvious solution \\(y(t) = 0\\) for all \\(t\\). But it also has the solution</p>
\\[
y(t) = \\begin{cases} 0 & t \\leq c, \\\\ \\left(\\tfrac{t-c}{3}\\right)^3 & t > c \\end{cases}
\\]

<p>for every \\(c \\geq 0\\). That is <em>infinitely many</em> solutions through the single point \\((0,0)\\). What goes wrong? The function \\(f(t,y) = y^{2/3}\\) is continuous, so existence holds, but \\(\\partial f / \\partial y = \\tfrac{2}{3}y^{-1/3}\\) blows up at \\(y = 0\\). The Lipschitz condition (which we will define precisely) fails at the initial point, and uniqueness is lost.</p>

<h3>Roadmap of This Chapter</h3>

<p>We will develop the theory in stages:</p>
<ol>
    <li><strong>Picard-Lindel&ouml;f theorem</strong> (Section 2): existence <em>and</em> uniqueness under a Lipschitz condition.</li>
    <li><strong>Picard iteration</strong> (Section 3): the constructive successive-approximation proof, which also gives a practical algorithm.</li>
    <li><strong>Peano's theorem</strong> (Section 4): existence under mere continuity, with examples showing uniqueness can fail.</li>
    <li><strong>Maximal intervals and blowup</strong> (Section 5): how far a solution extends, and what happens when it cannot be continued.</li>
    <li><strong>Bridges and synthesis</strong> (Section 6): Gronwall's inequality, continuous dependence on data, and the big picture.</li>
</ol>

<div class="viz-placeholder" data-viz="viz-non-uniqueness"></div>
`,
            visualizations: [
                {
                    id: 'viz-non-uniqueness',
                    title: "Non-Uniqueness: \\(y' = y^{2/3}\\)",
                    description: "Multiple solutions pass through the origin. Drag the parameter \\(c\\) to see different solutions that all satisfy \\(y(0)=0\\). The zero solution (blue) is always valid; the family of branching solutions (orange) peel off at \\(t=c\\).",
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 140, originY: 280, scale: 55
                        });

                        var cVal = 1.0;
                        VizEngine.createSlider(controls, 'c (branch point)', 0, 4, cVal, 0.1, function(v) {
                            cVal = v;
                            draw();
                        });

                        function branchSol(t, c) {
                            if (t <= c) return 0;
                            return Math.pow((t - c) / 3, 3);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -1;
                            var xMax = 7;

                            // Zero solution
                            viz.drawFunction(function(t) { return 0; }, xMin, xMax, viz.colors.blue, 3);

                            // A few fixed branch solutions (faint)
                            var cValues = [0, 0.5, 1.5, 2.5, 3.5];
                            for (var i = 0; i < cValues.length; i++) {
                                var cc = cValues[i];
                                viz.drawFunction(function(t) { return branchSol(t, cc); }, xMin, xMax, viz.colors.orange + '44', 1.5);
                            }

                            // Active branch solution
                            viz.drawFunction(function(t) { return branchSol(t, cVal); }, xMin, xMax, viz.colors.orange, 3);

                            // Mark origin
                            viz.drawPoint(0, 0, viz.colors.white, '(0,0)', 5);

                            // Mark branch point
                            if (cVal > 0) {
                                viz.drawPoint(cVal, 0, viz.colors.red, 't=' + cVal.toFixed(1), 4);
                            }

                            // Labels
                            viz.drawText('y=0', xMax - 0.5, 0.3, viz.colors.blue, 12);
                            viz.drawText("y=((t-c)/3)^3", xMax - 1.5, branchSol(xMax - 0.5, cVal) + 0.3, viz.colors.orange, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: "Verify by direct substitution that \\(y(t) = \\left(\\frac{t-c}{3}\\right)^3\\) for \\(t > c\\) and \\(y(t)=0\\) for \\(t \\leq c\\) satisfies \\(y' = y^{2/3}\\) and \\(y(0)=0\\) for any \\(c \\geq 0\\).",
                    hint: "Compute \\(y'\\) on each piece. For \\(t > c\\), use the chain rule; at \\(t = c\\), check that the derivative from the right matches.",
                    solution: "For \\(t > c\\): \\(y = \\frac{(t-c)^3}{27}\\), so \\(y' = \\frac{(t-c)^2}{9}\\). Also \\(y^{2/3} = \\left(\\frac{(t-c)^3}{27}\\right)^{2/3} = \\frac{(t-c)^2}{9}\\). So \\(y' = y^{2/3}\\). For \\(t < c\\): \\(y=0\\) and \\(y'=0 = 0^{2/3}\\). At \\(t=c\\): the left derivative is 0 and the right derivative is 0, so \\(y'(c)=0=y(c)^{2/3}\\). Since \\(c \\geq 0\\), we have \\(y(0) = 0\\)."
                }
            ]
        },

        // ================================================================
        // SECTION 2: The Picard-Lindelof Theorem
        // ================================================================
        {
            id: 'sec-picard',
            title: 'Picard-Lindelof Theorem',
            content: `
<h2>The Picard-Lindel&ouml;f Theorem</h2>

<div class="env-block intuition">
    <div class="env-title">The Key Condition: Lipschitz Continuity</div>
    <div class="env-body">
        <p>Ordinary continuity of \\(f(t,y)\\) in \\(y\\) is not enough for uniqueness (as we saw with \\(y' = y^{2/3}\\)). We need a quantitative bound on how fast \\(f\\) can change in the \\(y\\)-direction. The Lipschitz condition says: \\(f\\) does not change in \\(y\\) faster than some fixed linear rate.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Lipschitz Condition in \\(y\\))</div>
    <div class="env-body">
        <p>A function \\(f(t,y)\\) satisfies a <strong>Lipschitz condition in \\(y\\)</strong> on a set \\(D \\subseteq \\mathbb{R}^2\\) if there exists a constant \\(L \\geq 0\\) such that</p>
        \\[
        |f(t, y_1) - f(t, y_2)| \\leq L|y_1 - y_2|
        \\]
        <p>for all \\((t, y_1), (t, y_2) \\in D\\). The constant \\(L\\) is called a <strong>Lipschitz constant</strong>.</p>
    </div>
</div>

<p>Geometrically, this means that for each fixed \\(t\\), the slope of any secant line of \\(y \\mapsto f(t,y)\\) is bounded by \\(L\\). Compare this with mere continuity, which puts no bound on how steep \\(f\\) can be.</p>

<div class="env-block remark">
    <div class="env-title">Sufficient Condition</div>
    <div class="env-body">
        <p>If \\(\\partial f/\\partial y\\) exists and is continuous on a closed rectangle \\(R\\), then \\(f\\) is Lipschitz in \\(y\\) on \\(R\\) with constant \\(L = \\max_R |\\partial f/\\partial y|\\). This is the most common way to verify the Lipschitz condition in practice.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Checking Lipschitz</div>
    <div class="env-body">
        <p><strong>(a)</strong> \\(f(t,y) = t^2 + \\sin y\\). Then \\(\\partial f/\\partial y = \\cos y\\), so \\(|\\partial f/\\partial y| \\leq 1\\). Lipschitz with \\(L=1\\) on all of \\(\\mathbb{R}^2\\).</p>
        <p><strong>(b)</strong> \\(f(t,y) = y^{2/3}\\). Then \\(\\partial f/\\partial y = \\frac{2}{3}y^{-1/3} \\to \\infty\\) as \\(y \\to 0\\). Not Lipschitz on any region containing \\(y=0\\).</p>
        <p><strong>(c)</strong> \\(f(t,y) = y^2\\). Then \\(\\partial f/\\partial y = 2y\\), which is bounded on any bounded set but unbounded on all of \\(\\mathbb{R}\\). Lipschitz on any closed rectangle, but not globally Lipschitz.</p>
    </div>
</div>

<p>Now we state the central theorem.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 3.1 (Picard-Lindel&ouml;f)</div>
    <div class="env-body">
        <p>Let \\(f(t,y)\\) be continuous on the closed rectangle</p>
        \\[
        R = \\{(t,y) : |t - t_0| \\leq a, \\; |y - y_0| \\leq b\\}
        \\]
        <p>and suppose \\(f\\) satisfies a Lipschitz condition in \\(y\\) on \\(R\\) with constant \\(L\\). Let \\(M = \\max_R |f(t,y)|\\) and \\(\\alpha = \\min(a, b/M)\\). Then the IVP</p>
        \\[
        y' = f(t,y), \\qquad y(t_0) = y_0
        \\]
        <p>has a <strong>unique</strong> solution \\(y(t)\\) on the interval \\(|t - t_0| \\leq \\alpha\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Unpacking the Theorem</div>
    <div class="env-body">
        <p>The quantity \\(\\alpha = \\min(a, b/M)\\) deserves attention. The ratio \\(b/M\\) ensures the solution curve stays inside the rectangle \\(R\\) (since \\(|y'| \\leq M\\), the solution can drift at most \\(M \\cdot \\alpha\\) from \\(y_0\\), and \\(M \\cdot (b/M) = b\\)). If \\(M\\) is large, the guaranteed interval of existence shrinks accordingly.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-lipschitz"></div>
<div class="viz-placeholder" data-viz="viz-existence-rectangle"></div>
`,
            visualizations: [
                {
                    id: 'viz-lipschitz',
                    title: 'Lipschitz vs. Non-Lipschitz',
                    description: "The Lipschitz condition bounds how steep \\(f\\) is in \\(y\\). Left: \\(f(y) = \\sin y\\) is Lipschitz (secant slopes bounded by \\(L=1\\)). Right: \\(f(y) = y^{2/3}\\) is not Lipschitz near \\(y=0\\) (secant slopes blow up). Drag the probe point to see the secant slope.",
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 70, originY: 240, scale: 60
                        });

                        var probeY = 0.5;
                        var probe = viz.addDraggable('probe', 1.5, Math.sin(1.5), viz.colors.teal, 7, function(x, y) {
                            probeY = x;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var hw = viz.width / 2;

                            // --- Left panel: sin(y), Lipschitz ---
                            ctx.save();
                            ctx.beginPath();
                            ctx.rect(0, 0, hw, viz.height);
                            ctx.clip();

                            // grid and axes for left panel
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Draw sin(y)
                            viz.drawFunction(function(y) { return Math.sin(y); }, -1, 4, viz.colors.blue, 2.5);

                            // Lipschitz cone at probe
                            var px = Math.max(-0.5, Math.min(3.5, probeY));
                            probe.x = px;
                            probe.y = Math.sin(px);
                            var fy = Math.sin(px);
                            var L = 1;
                            viz.drawFunction(function(y) { return fy + L * (y - px); }, -1, 4, viz.colors.red + '66', 1.5);
                            viz.drawFunction(function(y) { return fy - L * (y - px); }, -1, 4, viz.colors.red + '66', 1.5);

                            viz.drawPoint(px, fy, viz.colors.teal, null, 6);

                            ctx.restore();

                            // --- Right panel: y^{2/3}, non-Lipschitz ---
                            ctx.save();
                            var rightOX = hw + 70;
                            var rightOY = 240;
                            var sc = 60;

                            // Draw y^{2/3}
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 200; i++) {
                                var yy = -0.5 + 4.5 * i / 200;
                                var fval = yy >= 0 ? Math.pow(yy, 2/3) : -Math.pow(-yy, 2/3);
                                var sx = rightOX + yy * sc;
                                var sy = rightOY - fval * sc;
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();
                            ctx.restore();

                            // axis for right panel
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(hw + 10, rightOY); ctx.lineTo(viz.width, rightOY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(rightOX, 0); ctx.lineTo(rightOX, viz.height); ctx.stroke();

                            // Labels
                            viz.screenText('f(y) = sin(y)  [Lipschitz, L=1]', hw / 2, 18, viz.colors.blue, 12);
                            viz.screenText('f(y) = y^{2/3}  [NOT Lipschitz at 0]', hw + (viz.width - hw) / 2, 18, viz.colors.orange, 12);

                            // Secant slope info
                            var slope = Math.abs(px) > 0.01 ? Math.abs((Math.sin(px) - Math.sin(0)) / (px - 0)) : 1;
                            viz.screenText('Secant slope at probe: ' + slope.toFixed(2) + ' <= L=1', hw / 2, viz.height - 12, viz.colors.teal, 11);
                            viz.screenText('Slope df/dy -> inf as y -> 0', hw + (viz.width - hw) / 2, viz.height - 12, viz.colors.red, 11);

                            viz.drawDraggables();
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-existence-rectangle',
                    title: 'The Existence Rectangle',
                    description: "The Picard-Lindel&ouml;f theorem guarantees a solution inside a rectangle \\(R\\) around \\((t_0, y_0)\\). The guaranteed interval is \\(\\alpha = \\min(a, b/M)\\). Drag the half-widths \\(a\\) and \\(b\\) to see how the guaranteed interval changes.",
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 220, scale: 50
                        });

                        var aVal = 3;
                        var bVal = 2;
                        var M = 1.5; // max |f| in R

                        VizEngine.createSlider(controls, 'a (half-width t)', 0.5, 5, aVal, 0.1, function(v) { aVal = v; draw(); });
                        VizEngine.createSlider(controls, 'b (half-width y)', 0.5, 4, bVal, 0.1, function(v) { bVal = v; draw(); });
                        VizEngine.createSlider(controls, 'M (max |f|)', 0.5, 5, M, 0.1, function(v) { M = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var alpha = Math.min(aVal, bVal / M);

                            // Draw rectangle R
                            var corners = [[-aVal, -bVal], [aVal, -bVal], [aVal, bVal], [-aVal, bVal]];
                            viz.drawPolygon(corners, viz.colors.blue + '15', viz.colors.blue + '55', 2);

                            // Draw guaranteed interval
                            var [sx1] = viz.toScreen(-alpha, 0);
                            var [sx2] = viz.toScreen(alpha, 0);
                            var [, syTop] = viz.toScreen(0, bVal);
                            var [, syBot] = viz.toScreen(0, -bVal);
                            ctx.fillStyle = viz.colors.green + '25';
                            ctx.fillRect(sx1, syTop, sx2 - sx1, syBot - syTop);
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(sx1, syTop); ctx.lineTo(sx1, syBot); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(sx2, syTop); ctx.lineTo(sx2, syBot); ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw slope bounds from (0,0)
                            viz.drawSegment(-alpha, -M * alpha, alpha, M * alpha, viz.colors.orange + '88', 1.5, true);
                            viz.drawSegment(-alpha, M * alpha, alpha, -M * alpha, viz.colors.orange + '88', 1.5, true);

                            // Mark origin
                            viz.drawPoint(0, 0, viz.colors.white, '(t0, y0)', 5);

                            // Labels
                            viz.drawText('R', aVal - 0.3, bVal - 0.3, viz.colors.blue, 14);
                            viz.drawText('a=' + aVal.toFixed(1), aVal + 0.2, -0.4, viz.colors.blue, 11, 'left');
                            viz.drawText('b=' + bVal.toFixed(1), 0.2, bVal + 0.2, viz.colors.blue, 11, 'left');

                            // Alpha indicator on t-axis
                            viz.drawClosedInterval(-alpha, alpha, -0.4, viz.colors.green, 3);
                            viz.drawText('alpha=' + alpha.toFixed(2), 0, -0.8, viz.colors.green, 12);

                            // Info
                            var bOverM = (bVal / M).toFixed(2);
                            viz.screenText(
                                'alpha = min(a, b/M) = min(' + aVal.toFixed(1) + ', ' + bOverM + ') = ' + alpha.toFixed(2),
                                viz.width / 2, viz.height - 15, viz.colors.white, 12
                            );
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: "Show that \\(f(t,y) = t\\,y^2\\) is Lipschitz in \\(y\\) on any rectangle \\(R = \\{|t| \\leq a,\\; |y| \\leq b\\}\\) and find a Lipschitz constant.",
                    hint: "Compute \\(\\partial f / \\partial y\\) and bound it on \\(R\\).",
                    solution: "\\(\\partial f / \\partial y = 2ty\\). On \\(R\\), \\(|\\partial f / \\partial y| \\leq 2ab\\). So \\(L = 2ab\\) is a Lipschitz constant. By the mean value theorem, \\(|f(t,y_1) - f(t,y_2)| = |t||y_1^2 - y_2^2| = |t||y_1+y_2||y_1-y_2| \\leq a \\cdot 2b \\cdot |y_1-y_2| = 2ab|y_1-y_2|\\)."
                },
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
    <div class="env-title">The Idea</div>
    <div class="env-body">
        <p>The proof of the Picard-Lindel&ouml;f theorem is constructive: it builds the solution as the limit of a sequence of approximations. Each approximation is obtained by plugging the previous one into an integral equation. This process is called <strong>Picard iteration</strong> (or the method of successive approximations), and it converges under the Lipschitz condition.</p>
    </div>
</div>

<h3>Reformulation as an Integral Equation</h3>

<p>The IVP \\(y' = f(t,y)\\), \\(y(t_0) = y_0\\) is equivalent to the integral equation</p>

\\[
y(t) = y_0 + \\int_{t_0}^{t} f(s, y(s))\\, ds.
\\]

<p>This is not a formula for \\(y\\) (since \\(y\\) appears inside the integral), but a <strong>fixed-point equation</strong>: we seek a function \\(y\\) that is mapped to itself by the operator</p>

\\[
T[\\phi](t) = y_0 + \\int_{t_0}^{t} f(s, \\phi(s))\\, ds.
\\]

<h3>The Iteration Scheme</h3>

<p>Start with the constant function \\(\\phi_0(t) = y_0\\). Define successively:</p>

\\[
\\phi_{n+1}(t) = y_0 + \\int_{t_0}^{t} f(s, \\phi_n(s))\\, ds, \\qquad n = 0, 1, 2, \\ldots
\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 3.2 (Convergence of Picard Iterates)</div>
    <div class="env-body">
        <p>Under the hypotheses of the Picard-Lindel&ouml;f theorem, the Picard iterates \\(\\phi_n\\) converge uniformly on \\(|t-t_0| \\leq \\alpha\\) to the unique solution \\(y(t)\\) of the IVP. Moreover, the error satisfies</p>
        \\[
        \\|\\phi_n - y\\|_\\infty \\leq \\frac{ML^n \\alpha^{n+1}}{(n+1)!}.
        \\]
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: \\(y' = y\\), \\(y(0) = 1\\)</div>
    <div class="env-body">
        <p>Here \\(f(t,y) = y\\), \\(t_0 = 0\\), \\(y_0 = 1\\). Starting with \\(\\phi_0(t) = 1\\):</p>
        \\[
        \\phi_1(t) = 1 + \\int_0^t 1\\,ds = 1 + t
        \\]
        \\[
        \\phi_2(t) = 1 + \\int_0^t (1+s)\\,ds = 1 + t + \\frac{t^2}{2}
        \\]
        \\[
        \\phi_3(t) = 1 + \\int_0^t \\left(1+s+\\frac{s^2}{2}\\right)ds = 1 + t + \\frac{t^2}{2} + \\frac{t^3}{6}
        \\]
        <p>The pattern: \\(\\phi_n(t) = \\sum_{k=0}^{n} \\frac{t^k}{k!}\\), which converges to \\(e^t\\). Each Picard iterate is a partial sum of the Taylor series.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: \\(y' = t + y\\), \\(y(0) = 0\\)</div>
    <div class="env-body">
        <p>\\(\\phi_0(t) = 0\\).</p>
        \\[
        \\phi_1(t) = \\int_0^t (s + 0)\\,ds = \\frac{t^2}{2}
        \\]
        \\[
        \\phi_2(t) = \\int_0^t \\left(s + \\frac{s^2}{2}\\right)ds = \\frac{t^2}{2} + \\frac{t^3}{6}
        \\]
        \\[
        \\phi_3(t) = \\int_0^t \\left(s + \\frac{s^2}{2} + \\frac{s^3}{6}\\right)ds = \\frac{t^2}{2} + \\frac{t^3}{6} + \\frac{t^4}{24}
        \\]
        <p>The exact solution is \\(y(t) = e^t - t - 1\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-picard-iteration"></div>
`,
            visualizations: [
                {
                    id: 'viz-picard-iteration',
                    title: 'Picard Iteration: Animated Convergence',
                    description: "Watch the Picard iterates converge to the exact solution. For \\(y'=y\\), \\(y(0)=1\\), each iterate is a partial sum of \\(e^t\\). Use the slider to step through iterations, or press Animate to watch them accumulate.",
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 100, originY: 300, scale: 55
                        });

                        var nIter = 1;
                        var maxIter = 10;
                        var animating = false;

                        VizEngine.createSlider(controls, 'Iterations', 0, maxIter, nIter, 1, function(v) {
                            nIter = Math.round(v);
                            draw();
                        });

                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) return;
                            animating = true;
                            nIter = 0;
                            function step() {
                                if (nIter > maxIter) { animating = false; return; }
                                draw();
                                nIter++;
                                setTimeout(step, 500);
                            }
                            step();
                        });

                        // Picard iterate for y'=y, y(0)=1: partial sum of e^t
                        function picardIterate(n, t) {
                            var sum = 0;
                            var term = 1;
                            for (var k = 0; k <= n; k++) {
                                sum += term;
                                term *= t / (k + 1);
                            }
                            return sum;
                        }

                        var iterColors = [
                            viz.colors.text, viz.colors.purple, viz.colors.blue,
                            viz.colors.teal, viz.colors.green, viz.colors.yellow,
                            viz.colors.orange, viz.colors.pink, viz.colors.red,
                            '#aaddff', '#88ff88'
                        ];

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -1;
                            var xMax = 4;

                            // Draw exact solution e^t
                            viz.drawFunction(function(t) { return Math.exp(t); }, xMin, xMax, viz.colors.white, 2.5);
                            viz.drawText('e^t', xMax - 0.3, Math.exp(xMax - 0.3) > 4.5 ? 4.5 : Math.exp(xMax - 0.3), viz.colors.white, 12);

                            // Draw Picard iterates
                            for (var n = 0; n <= nIter; n++) {
                                var col = iterColors[n % iterColors.length];
                                var nn = n;
                                viz.drawFunction(
                                    (function(nn) { return function(t) { return picardIterate(nn, t); }; })(nn),
                                    xMin, xMax, col, n === nIter ? 2.5 : 1.2
                                );
                            }

                            // Mark initial point
                            viz.drawPoint(0, 1, viz.colors.white, '(0,1)', 5);

                            // Legend
                            viz.screenText("y' = y, y(0) = 1", viz.width / 2, 18, viz.colors.white, 14);
                            viz.screenText(
                                'Showing iterates phi_0 through phi_' + nIter,
                                viz.width / 2, viz.height - 12, viz.colors.teal, 12
                            );

                            // Show current iterate label
                            if (nIter >= 0 && nIter <= maxIter) {
                                var labelX = 3;
                                var labelY = picardIterate(nIter, labelX);
                                if (labelY > 4.8) { labelX = 2.5; labelY = picardIterate(nIter, labelX); }
                                if (labelY < 5) {
                                    viz.drawText('phi_' + nIter, labelX + 0.2, labelY, iterColors[nIter % iterColors.length], 11, 'left');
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
                    question: "Compute the first three Picard iterates for \\(y' = -y\\), \\(y(0) = 1\\). What function do they approach?",
                    hint: "Start with \\(\\phi_0(t) = 1\\) and integrate \\(-\\phi_n(s)\\) each time.",
                    solution: "\\(\\phi_0 = 1\\). \\(\\phi_1 = 1 + \\int_0^t (-1)\\,ds = 1 - t\\). \\(\\phi_2 = 1 + \\int_0^t (-(1-s))\\,ds = 1 - t + t^2/2\\). \\(\\phi_3 = 1 - t + t^2/2 - t^3/6\\). These are partial sums of \\(e^{-t} = \\sum_{k=0}^\\infty (-1)^k t^k / k!\\)."
                },
            ]
        },

        // ================================================================
        // SECTION 4: Peano's Theorem — Existence Without Uniqueness
        // ================================================================
        {
            id: 'sec-peano',
            title: "Peano's Theorem",
            content: `
<h2>Peano's Theorem: Existence Without Uniqueness</h2>

<div class="env-block intuition">
    <div class="env-title">Dropping the Lipschitz Condition</div>
    <div class="env-body">
        <p>The Picard-Lindel&ouml;f theorem requires the Lipschitz condition to get both existence and uniqueness. If we drop Lipschitz and keep only continuity, we can still guarantee existence (by a completely different proof technique), but uniqueness may fail. Peano's theorem captures this weaker but still valuable result.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 3.3 (Peano's Existence Theorem)</div>
    <div class="env-body">
        <p>Let \\(f(t,y)\\) be continuous on the closed rectangle</p>
        \\[
        R = \\{(t,y) : |t-t_0| \\leq a,\\; |y - y_0| \\leq b\\}.
        \\]
        <p>Let \\(M = \\max_R |f|\\) and \\(\\alpha = \\min(a, b/M)\\). Then the IVP \\(y' = f(t,y)\\), \\(y(t_0) = y_0\\) has <strong>at least one</strong> solution on \\(|t - t_0| \\leq \\alpha\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Proof Idea: Euler Polygons</div>
    <div class="env-body">
        <p>Peano's proof (refined by Cauchy) constructs approximate solutions using <strong>Euler polygons</strong> (piecewise-linear curves from Euler's method with step size \\(h\\)). The Arzel&agrave;-Ascoli theorem extracts a uniformly convergent subsequence as \\(h \\to 0\\), and the limit is a genuine solution. The Arzel&agrave;-Ascoli argument is non-constructive (it produces a convergent subsequence without specifying which one), which is why uniqueness is not guaranteed.</p>
    </div>
</div>

<h3>Non-Uniqueness in Action</h3>

<p>We saw the example \\(y' = y^{2/3}\\), \\(y(0) = 0\\) in Section 1. Let us examine it more carefully.</p>

<div class="env-block example">
    <div class="env-title">Example: Complete Family of Solutions</div>
    <div class="env-body">
        <p>For \\(y' = y^{2/3}\\), \\(y(0) = 0\\), the general solution passing through the origin is:</p>
        <ul>
            <li>\\(y(t) = 0\\) for all \\(t\\) (the trivial solution).</li>
            <li>For any \\(c_1 \\leq 0 \\leq c_2\\),</li>
        </ul>
        \\[
        y(t) = \\begin{cases}
        -\\left(\\frac{c_1 - t}{3}\\right)^3 & t < c_1, \\\\
        0 & c_1 \\leq t \\leq c_2, \\\\
        \\left(\\frac{t - c_2}{3}\\right)^3 & t > c_2.
        \\end{cases}
        \\]
        <p>This gives a two-parameter family of solutions through the origin. The "worst case" of non-uniqueness.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: \\(y' = \\sqrt{|y|}\\), \\(y(0)=0\\)</div>
    <div class="env-body">
        <p>Again \\(f(t,y) = \\sqrt{|y|}\\) is continuous but not Lipschitz at \\(y=0\\). The zero solution and the family</p>
        \\[
        y(t) = \\begin{cases} 0 & t \\leq c, \\\\ \\tfrac{1}{4}(t-c)^2 & t > c \\end{cases}
        \\]
        <p>are all valid solutions for any \\(c \\geq 0\\).</p>
    </div>
</div>

<h3>When Uniqueness Holds: A Summary</h3>

<div class="env-block remark">
    <div class="env-title">Hierarchy of Conditions</div>
    <div class="env-body">
        <p>In order of strength:</p>
        <ol>
            <li>\\(f\\) continuous => existence (Peano).</li>
            <li>\\(f\\) Lipschitz in \\(y\\) => existence <em>and</em> uniqueness (Picard-Lindel&ouml;f).</li>
            <li>\\(\\partial f / \\partial y\\) continuous => Lipschitz => existence and uniqueness (most-used sufficient condition).</li>
        </ol>
        <p>For most applications in physics and engineering, the third condition holds and we get both existence and uniqueness without worry. The subtleties matter at singular points or in theoretical analysis.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: "Does the IVP \\(y' = |y|^{1/2}\\), \\(y(0) = 1\\) have a unique solution? Why or why not?",
                    hint: "Is the Lipschitz condition satisfied at the initial point \\((0, 1)\\)?",
                    solution: "At \\(y=1\\), \\(\\partial f / \\partial y = \\frac{1}{2}|y|^{-1/2} = 1/2\\), which is finite. The function \\(f(t,y) = |y|^{1/2}\\) is Lipschitz in a neighborhood of \\(y=1\\). By Picard-Lindel&ouml;f, the IVP has a unique local solution. (Non-uniqueness only arises at \\(y=0\\), where the Lipschitz condition fails.)"
                },
            ]
        },

        // ================================================================
        // SECTION 5: Maximal Intervals and Finite-Time Blowup
        // ================================================================
        {
            id: 'sec-blowup',
            title: 'Blowup & Maximal Intervals',
            content: `
<h2>Maximal Intervals and Finite-Time Blowup</h2>

<div class="env-block intuition">
    <div class="env-title">How Far Does the Solution Go?</div>
    <div class="env-body">
        <p>The Picard-Lindel&ouml;f theorem guarantees a solution on a (possibly small) interval around \\(t_0\\). Can we always extend it to all of \\(\\mathbb{R}\\)? Not necessarily. Some solutions <em>blow up</em> in finite time: \\(|y(t)| \\to \\infty\\) as \\(t\\) approaches a finite value. The maximal interval of existence is the largest interval on which the solution remains defined.</p>
    </div>
</div>

<h3>Extension of Solutions</h3>

<p>If a solution exists on \\([t_0, T)\\) and the solution curve \\((t, y(t))\\) remains in a region where \\(f\\) is Lipschitz, we can re-apply the Picard-Lindel&ouml;f theorem near \\(t = T\\) to extend the solution further. This leads to:</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 3.4 (Maximal Interval of Existence)</div>
    <div class="env-body">
        <p>If \\(f\\) is continuous and locally Lipschitz in \\(y\\) on an open set \\(D \\subseteq \\mathbb{R}^2\\), then for any \\((t_0, y_0) \\in D\\), the IVP has a unique solution defined on a maximal open interval \\((\\omega_-, \\omega_+)\\) containing \\(t_0\\). Moreover, as \\(t \\to \\omega_+^-\\) (or \\(t \\to \\omega_-^+\\)), the solution curve \\((t, y(t))\\) must leave every compact subset of \\(D\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">"Leaves Every Compact Set"</div>
    <div class="env-body">
        <p>This means one of two things happens at the boundary of the maximal interval:</p>
        <ol>
            <li>\\(|y(t)| \\to \\infty\\) (the solution blows up), or</li>
            <li>\\((t, y(t))\\) approaches the boundary of \\(D\\).</li>
        </ol>
        <p>If \\(D = \\mathbb{R}^2\\), only option 1 can occur. If the solution stays bounded, it exists for all time.</p>
    </div>
</div>

<h3>Blowup Examples</h3>

<div class="env-block example">
    <div class="env-title">Example: \\(y' = y^2\\), \\(y(0) = 1\\)</div>
    <div class="env-body">
        <p>This is separable: \\(\\int y^{-2}\\,dy = \\int dt\\) gives \\(-1/y = t + C\\). With \\(y(0)=1\\), \\(C=-1\\), so</p>
        \\[
        y(t) = \\frac{1}{1-t}.
        \\]
        <p>The solution blows up at \\(t = 1\\). The maximal interval of existence is \\((-\\infty, 1)\\). Note that \\(f(t,y) = y^2\\) is smooth and locally Lipschitz everywhere, yet the solution still blows up. <strong>Blowup is not caused by a lack of regularity in \\(f\\)</strong>; it is caused by the nonlinearity being too strong.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: \\(y' = y^2\\), \\(y(0) = y_0\\)</div>
    <div class="env-body">
        <p>The solution is \\(y(t) = y_0 / (1 - y_0 t)\\).</p>
        <ul>
            <li>If \\(y_0 > 0\\): blows up at \\(t = 1/y_0\\). Larger initial data => earlier blowup.</li>
            <li>If \\(y_0 = 0\\): \\(y(t) = 0\\) for all \\(t\\) (global solution).</li>
            <li>If \\(y_0 < 0\\): \\(y(t) = y_0/(1 - y_0 t)\\) exists for all \\(t > 0\\) and decays to 0.</li>
        </ul>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: \\(y' = 1 + y^2\\) (tangent ODE)</div>
    <div class="env-body">
        <p>Solution: \\(y(t) = \\tan(t + c)\\). Every solution blows up in finite time. The maximal interval is \\((c - \\pi/2, c + \\pi/2)\\) for a solution with \\(y(0) = \\tan c\\).</p>
    </div>
</div>

<h3>A Global Existence Criterion</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 3.5 (Linear Growth Implies Global Existence)</div>
    <div class="env-body">
        <p>If \\(f(t,y)\\) is continuous, locally Lipschitz in \\(y\\), and satisfies the <strong>linear growth</strong> condition</p>
        \\[
        |f(t,y)| \\leq A + B|y|
        \\]
        <p>for some constants \\(A, B \\geq 0\\) and all \\((t,y)\\), then every IVP \\(y' = f(t,y)\\), \\(y(t_0) = y_0\\) has a solution that exists for all \\(t \\in \\mathbb{R}\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Why Linear Growth Works</div>
    <div class="env-body">
        <p>Linear growth means \\(|y'| \\leq A + B|y|\\), so by Gronwall's inequality, \\(|y(t)| \\leq (|y_0| + At) e^{Bt}\\). This is finite for every finite \\(t\\), so blowup cannot occur. Quadratic growth \\(|f| \\sim y^2\\) is exactly where finite-time blowup becomes possible.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-blowup"></div>
`,
            visualizations: [
                {
                    id: 'viz-blowup',
                    title: "Finite-Time Blowup: \\(y' = y^2\\)",
                    description: "Solutions of \\(y' = y^2\\) blow up at \\(t = 1/y_0\\) when \\(y_0 > 0\\). Drag the initial value \\(y_0\\) to see how the blowup time changes. Negative initial values produce global solutions that decay.",
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 160, originY: 220, scale: 45
                        });

                        var y0Val = 1.0;
                        VizEngine.createSlider(controls, 'y(0)', -2, 3, y0Val, 0.1, function(v) {
                            y0Val = v;
                            draw();
                        });

                        var animating = false;
                        var animTime = 0;

                        VizEngine.createButton(controls, 'Animate Blowup', function() {
                            if (animating) return;
                            animating = true;
                            animTime = -2;
                            viz.animate(function() {
                                animTime += 0.015;
                                draw(animTime);
                                if (y0Val > 0 && animTime > 1 / y0Val + 0.3) {
                                    animating = false;
                                    viz.stopAnimation();
                                }
                                if (y0Val <= 0 && animTime > 5) {
                                    animating = false;
                                    viz.stopAnimation();
                                }
                            });
                        });

                        function sol(t, y0) {
                            if (Math.abs(y0) < 1e-10) return 0;
                            var denom = 1 - y0 * t;
                            if (Math.abs(denom) < 0.01) return y0 > 0 ? 100 : -100;
                            return y0 / denom;
                        }

                        function draw(tCursor) {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -2;
                            var xMax = 6;

                            // Draw several solution curves for different y0
                            var y0s = [-2, -1, -0.5, 0, 0.5, 1, 1.5, 2];
                            for (var i = 0; i < y0s.length; i++) {
                                var yy0 = y0s[i];
                                var blowT = yy0 > 0.01 ? 1 / yy0 : 999;
                                var col = viz.colors.text + '44';
                                viz.drawFunction(
                                    (function(yy0, blowT) {
                                        return function(t) {
                                            if (yy0 > 0 && t > blowT - 0.05) return NaN;
                                            return sol(t, yy0);
                                        };
                                    })(yy0, blowT),
                                    xMin, Math.min(xMax, blowT > 0 ? blowT - 0.02 : xMax), col, 1
                                );
                            }

                            // Draw active solution
                            var blowupT = y0Val > 0.01 ? 1 / y0Val : 999;
                            var tEnd = Math.min(xMax, blowupT - 0.02);
                            viz.drawFunction(
                                function(t) {
                                    if (y0Val > 0 && t > blowupT - 0.05) return NaN;
                                    return sol(t, y0Val);
                                },
                                xMin, tEnd, viz.colors.orange, 3
                            );

                            // Draw blowup asymptote
                            if (y0Val > 0.01 && blowupT < xMax) {
                                viz.drawSegment(blowupT, -5, blowupT, 8, viz.colors.red, 1.5, true);
                                viz.drawText('t=' + blowupT.toFixed(2), blowupT + 0.15, 7, viz.colors.red, 11, 'left');
                            }

                            // Animate cursor
                            if (tCursor !== undefined && tCursor > xMin) {
                                var cursorY = sol(tCursor, y0Val);
                                if (isFinite(cursorY) && Math.abs(cursorY) < 50) {
                                    viz.drawPoint(tCursor, cursorY, viz.colors.white, null, 5);
                                    viz.drawText('y=' + cursorY.toFixed(2), tCursor + 0.2, cursorY + 0.4, viz.colors.white, 11, 'left');
                                }
                            }

                            // Mark initial point
                            viz.drawPoint(0, y0Val, viz.colors.teal, 'y0=' + y0Val.toFixed(1), 5);

                            // Info text
                            if (y0Val > 0.01) {
                                viz.screenText(
                                    'Blowup at t = 1/y0 = ' + blowupT.toFixed(2),
                                    viz.width / 2, viz.height - 12, viz.colors.red, 12
                                );
                            } else if (Math.abs(y0Val) < 0.01) {
                                viz.screenText('y0 = 0: trivial solution y(t) = 0 for all t', viz.width / 2, viz.height - 12, viz.colors.teal, 12);
                            } else {
                                viz.screenText('y0 < 0: global solution, y(t) -> 0 as t -> inf', viz.width / 2, viz.height - 12, viz.colors.green, 12);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: "Find the blowup time for \\(y' = y^3\\), \\(y(0) = y_0 > 0\\).",
                    hint: "Separate variables and integrate. You should get \\(-1/(2y^2) = t + C\\).",
                    solution: "Separating: \\(\\int y^{-3}\\,dy = \\int dt\\) gives \\(-1/(2y^2) = t + C\\). With \\(y(0)=y_0\\), \\(C = -1/(2y_0^2)\\), so \\(y(t) = y_0 / \\sqrt{1 - 2y_0^2 t}\\). This blows up when \\(1 - 2y_0^2 t = 0\\), i.e., \\(t^* = 1/(2y_0^2)\\). Note: higher-power nonlinearities produce earlier blowup for the same \\(y_0\\)."
                },
                {
                    question: "Show that every solution of \\(y' = -y + \\sin t\\) exists for all \\(t \\in \\mathbb{R}\\).",
                    hint: "Verify the linear growth condition \\(|f(t,y)| \\leq A + B|y|\\).",
                    solution: "\\(|f(t,y)| = |-y + \\sin t| \\leq |y| + 1\\). This is a linear growth bound with \\(A=1\\), \\(B=1\\). By Theorem 3.5, every solution exists globally. (Alternatively, this is a linear ODE, which always has global solutions.)"
                }
            ]
        },

        // ================================================================
        // SECTION 6: Gronwall's Inequality and the Bridge
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Gronwall & Continuous Dependence',
            content: `
<h2>Gronwall's Inequality and Continuous Dependence</h2>

<div class="env-block intuition">
    <div class="env-title">Stability of Solutions</div>
    <div class="env-body">
        <p>We have established when solutions exist and when they are unique. A third fundamental question remains: if we perturb the initial condition slightly, does the solution change only slightly? This is the question of <strong>continuous dependence on initial data</strong>, and it is essential for any model to be physically meaningful. Gronwall's inequality is the key tool.</p>
    </div>
</div>

<h3>Gronwall's Inequality</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 3.6 (Gronwall's Inequality)</div>
    <div class="env-body">
        <p>Let \\(u(t) \\geq 0\\) be a continuous function satisfying</p>
        \\[
        u(t) \\leq \\alpha + \\beta \\int_{t_0}^{t} u(s)\\, ds
        \\]
        <p>for \\(t \\geq t_0\\), where \\(\\alpha, \\beta \\geq 0\\) are constants. Then</p>
        \\[
        u(t) \\leq \\alpha \\, e^{\\beta(t - t_0)}.
        \\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(v(t) = \\int_{t_0}^t u(s)\\,ds\\). Then \\(v' = u \\leq \\alpha + \\beta v\\), and \\(v(t_0)=0\\). So</p>
        \\[
        \\frac{d}{dt}\\left[v(t)e^{-\\beta t}\\right] = (v' - \\beta v)e^{-\\beta t} \\leq \\alpha e^{-\\beta t}.
        \\]
        <p>Integrating from \\(t_0\\) to \\(t\\):</p>
        \\[
        v(t) e^{-\\beta t} - v(t_0) e^{-\\beta t_0} \\leq \\alpha \\int_{t_0}^t e^{-\\beta s}\\,ds = \\frac{\\alpha}{\\beta}(e^{-\\beta t_0} - e^{-\\beta t}).
        \\]
        <p>Since \\(v(t_0) = 0\\), we get \\(v(t) \\leq \\frac{\\alpha}{\\beta}(e^{\\beta(t-t_0)} - 1)\\). Substituting back into \\(u \\leq \\alpha + \\beta v\\) gives \\(u(t) \\leq \\alpha e^{\\beta(t-t_0)}\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>Continuous Dependence on Initial Data</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 3.7 (Continuous Dependence)</div>
    <div class="env-body">
        <p>Let \\(f\\) be Lipschitz in \\(y\\) with constant \\(L\\). If \\(y(t)\\) and \\(z(t)\\) are solutions of \\(y' = f(t,y)\\) with initial conditions \\(y(t_0) = y_0\\) and \\(z(t_0) = z_0\\) respectively, then</p>
        \\[
        |y(t) - z(t)| \\leq |y_0 - z_0|\\, e^{L|t - t_0|}
        \\]
        <p>on any interval where both solutions exist.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (using Gronwall)</div>
    <div class="env-body">
        <p>Let \\(u(t) = |y(t) - z(t)|\\). From the integral equations:</p>
        \\[
        u(t) \\leq |y_0 - z_0| + \\left|\\int_{t_0}^t [f(s,y(s)) - f(s,z(s))]\\,ds\\right| \\leq |y_0-z_0| + L\\int_{t_0}^t u(s)\\,ds.
        \\]
        <p>By Gronwall with \\(\\alpha = |y_0-z_0|\\) and \\(\\beta = L\\), we conclude \\(u(t) \\leq |y_0-z_0| e^{L(t-t_0)}\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block remark">
    <div class="env-title">Interpretation</div>
    <div class="env-body">
        <p>The bound \\(|y_0 - z_0| e^{L(t-t_0)}\\) says two things:</p>
        <ol>
            <li><strong>Short-time stability:</strong> For small \\(|t - t_0|\\), \\(e^{L(t-t_0)} \\approx 1\\), so the solutions stay close.</li>
            <li><strong>Long-time divergence:</strong> For large \\(|t - t_0|\\), errors can grow exponentially. This is the mathematical root of <em>sensitive dependence on initial conditions</em> (chaos).</li>
        </ol>
    </div>
</div>

<h3>The Big Picture</h3>

<p>We can now summarize the complete existence-uniqueness theory for the scalar IVP:</p>

<div class="env-block remark">
    <div class="env-title">Summary Table</div>
    <div class="env-body">
        <table style="width:100%;text-align:left;border-collapse:collapse;">
            <tr style="border-bottom:1px solid #30363d;">
                <th style="padding:6px;">Condition on \\(f(t,y)\\)</th>
                <th style="padding:6px;">Existence</th>
                <th style="padding:6px;">Uniqueness</th>
                <th style="padding:6px;">Continuous Dep.</th>
            </tr>
            <tr style="border-bottom:1px solid #1a1a40;">
                <td style="padding:6px;">Continuous</td>
                <td style="padding:6px;">Yes (Peano)</td>
                <td style="padding:6px;">Not necessarily</td>
                <td style="padding:6px;">Not necessarily</td>
            </tr>
            <tr style="border-bottom:1px solid #1a1a40;">
                <td style="padding:6px;">Lipschitz in \\(y\\)</td>
                <td style="padding:6px;">Yes</td>
                <td style="padding:6px;">Yes (Picard-Lindel&ouml;f)</td>
                <td style="padding:6px;">Yes (Gronwall)</td>
            </tr>
            <tr>
                <td style="padding:6px;">\\(\\partial f / \\partial y\\) continuous</td>
                <td style="padding:6px;">Yes</td>
                <td style="padding:6px;">Yes</td>
                <td style="padding:6px;">Yes</td>
            </tr>
        </table>
    </div>
</div>

<p>In the chapters ahead, when we solve an ODE and check initial conditions, we can invoke Picard-Lindel&ouml;f to know our solution formula is the <em>only</em> solution. When we model a physical system, continuous dependence tells us our predictions are <em>stable</em> with respect to measurement errors. These are the foundations on which all of ODE theory rests.</p>

<div class="viz-placeholder" data-viz="viz-gronwall"></div>
`,
            visualizations: [
                {
                    id: 'viz-gronwall',
                    title: "Gronwall's Inequality: Error Growth",
                    description: "Two solutions of \\(y' = f(t,y)\\) starting at nearby initial conditions. Gronwall's inequality bounds their separation by exponential growth. Drag \\(\\delta\\) (the initial gap) and \\(L\\) (the Lipschitz constant) to see the effect.",
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 100, originY: 300, scale: 55
                        });

                        var delta = 0.3;
                        var Lval = 1.0;

                        VizEngine.createSlider(controls, 'delta (initial gap)', 0.05, 1.5, delta, 0.05, function(v) { delta = v; draw(); });
                        VizEngine.createSlider(controls, 'L (Lipschitz)', 0.2, 3, Lval, 0.1, function(v) { Lval = v; draw(); });

                        // Use y' = L*y as concrete example (exact exponential divergence)
                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -0.5;
                            var xMax = 5;

                            // Solution 1: y(t) = e^{Lt} with y(0) = 1
                            var y0_1 = 1;
                            var y0_2 = 1 + delta;

                            viz.drawFunction(function(t) { return y0_1 * Math.exp(Lval * t); }, xMin, xMax, viz.colors.blue, 2.5);
                            viz.drawFunction(function(t) { return y0_2 * Math.exp(Lval * t); }, xMin, xMax, viz.colors.orange, 2.5);

                            // Gronwall bound on separation
                            viz.drawFunction(function(t) {
                                return delta * Math.exp(Lval * t);
                            }, 0, xMax, viz.colors.red, 2, 200);

                            // Actual separation (for linear ODE, it equals the Gronwall bound)
                            viz.drawFunction(function(t) {
                                return (y0_2 - y0_1) * Math.exp(Lval * t);
                            }, 0, xMax, viz.colors.green + '88', 1.5, 200);

                            // Mark initial points
                            viz.drawPoint(0, y0_1, viz.colors.blue, 'y0', 5);
                            viz.drawPoint(0, y0_2, viz.colors.orange, 'y0+d', 5);

                            // Mark delta gap
                            viz.drawSegment(0.05, y0_1, 0.05, y0_2, viz.colors.white, 1.5, true);
                            viz.drawText('d', 0.2, (y0_1 + y0_2) / 2, viz.colors.white, 11);

                            // Labels
                            viz.screenText("y' = Ly (Lipschitz const = L)", viz.width / 2, 18, viz.colors.white, 13);

                            // Legend
                            var ly = viz.height - 40;
                            viz.screenText('--- Gronwall bound: delta * exp(Lt)', viz.width / 2, ly, viz.colors.red, 11);
                            viz.screenText(
                                'delta=' + delta.toFixed(2) + ', L=' + Lval.toFixed(1) +
                                '  =>  at t=3: bound = ' + (delta * Math.exp(Lval * 3)).toFixed(2),
                                viz.width / 2, ly + 16, viz.colors.teal, 11
                            );
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: "Use Gronwall's inequality to show that if \\(u(t) \\geq 0\\) satisfies \\(u(t) \\leq 3 + 2\\int_0^t u(s)\\,ds\\), then \\(u(t) \\leq 3e^{2t}\\).",
                    hint: "Identify \\(\\alpha\\) and \\(\\beta\\) and apply Theorem 3.6 directly.",
                    solution: "With \\(\\alpha = 3\\) and \\(\\beta = 2\\), Gronwall's inequality gives \\(u(t) \\leq 3 e^{2(t - 0)} = 3e^{2t}\\)."
                },
                {
                    question: "Prove that the IVP \\(y' = e^{-t^2} \\sin(y) + t\\), \\(y(0) = 0\\) has a unique solution that exists for all \\(t \\in \\mathbb{R}\\).",
                    hint: "Check local Lipschitz in \\(y\\) (for uniqueness) and linear growth in \\(y\\) (for global existence).",
                    solution: "\\(\\partial_y f = e^{-t^2}\\cos(y)\\), so \\(|\\partial_y f| \\leq 1\\). Thus \\(f\\) is Lipschitz in \\(y\\) with \\(L=1\\), and Picard-Lindel&ouml;f gives local existence and uniqueness. For global existence: \\(|f(t,y)| = |e^{-t^2}\\sin(y) + t| \\leq |\\sin(y)| + |t| \\leq |y| + |t|\\). On any finite interval \\(|t| \\leq T\\), this gives \\(|f| \\leq T + |y|\\), a linear growth bound. By Theorem 3.5, the solution exists for all \\(t\\)."
                }
            ]
        }
    ]
});
