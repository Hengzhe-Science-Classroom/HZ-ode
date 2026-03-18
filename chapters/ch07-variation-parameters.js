window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch07',
    number: 7,
    title: 'Variation of Parameters',
    subtitle: 'A universal method for nonhomogeneous equations',
    sections: [
        // ================================================================
        // SECTION 1: Beyond Guessing
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Beyond Guessing',
            content: `
<h2>Beyond Guessing</h2>

<div class="env-block intuition">
    <div class="env-title">Why We Need Something New</div>
    <div class="env-body">
        <p>The method of undetermined coefficients works beautifully when the forcing function \\(g(x)\\) belongs to a small privileged family: polynomials, exponentials, sines, cosines, and products thereof. But what about \\(y'' + y = \\sec x\\)? Or \\(y'' + y = \\tan x\\)? Or \\(x^2 y'' - 2y = \\ln x\\)?</p>
        <p>For these, no finite combination of exponentials and polynomials can serve as a guess. We need a method that works for <em>any</em> continuous forcing function.</p>
    </div>
</div>

<p>Recall the structure of solutions to the second-order linear nonhomogeneous equation</p>
\\[
y'' + p(x)\\,y' + q(x)\\,y = g(x).
\\]
<p>The general solution is</p>
\\[
y = y_h + y_p = c_1 y_1 + c_2 y_2 + y_p,
\\]
<p>where \\(y_1, y_2\\) is a fundamental set of solutions to the homogeneous equation, and \\(y_p\\) is any particular solution to the nonhomogeneous one.</p>

<p>The method of undetermined coefficients finds \\(y_p\\) by guessing its form. <strong>Variation of parameters</strong> finds \\(y_p\\) systematically, by asking: what if the constants \\(c_1, c_2\\) were allowed to vary with \\(x\\)?</p>

<div class="env-block definition">
    <div class="env-title">The Core Idea</div>
    <div class="env-body">
        <p>We seek a particular solution of the form</p>
        \\[
        y_p(x) = u_1(x)\\,y_1(x) + u_2(x)\\,y_2(x),
        \\]
        <p>where \\(u_1, u_2\\) are <em>functions</em> to be determined, and \\(y_1, y_2\\) are the known homogeneous solutions. The constants have been promoted to functions — hence "variation of parameters."</p>
    </div>
</div>

<p>This idea is due to Lagrange (1774). Unlike undetermined coefficients, it imposes no restrictions on \\(g(x)\\) beyond continuity. It works for variable-coefficient equations, trigonometric forcing, logarithmic forcing, and anything else you can write down.</p>

<h3>When to Use Which Method</h3>

<table>
<thead><tr><th>Method</th><th>Requires</th><th>Works for</th></tr></thead>
<tbody>
<tr><td>Undetermined Coefficients</td><td>Constant coefficients</td><td>Polynomials, exp, sin/cos and products</td></tr>
<tr><td>Variation of Parameters</td><td>Known \\(y_1, y_2\\)</td><td>Any continuous \\(g(x)\\)</td></tr>
</tbody>
</table>

<p>The trade-off: variation of parameters requires computing two integrals, which may be difficult. Undetermined coefficients avoids integration entirely when it applies. In practice, use undetermined coefficients first whenever possible; fall back to variation of parameters for everything else.</p>

<div class="viz-placeholder" data-viz="viz-variation-idea"></div>
`,
            visualizations: [
                {
                    id: 'viz-variation-idea',
                    title: 'Constants Becoming Functions',
                    description: 'The homogeneous solution c\u2081y\u2081 + c\u2082y\u2082 has fixed constants. Variation of parameters lets those constants vary with x. Drag the slider to animate the transition from constants to functions u\u2081(x), u\u2082(x).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 620, height: 360,
                            originX: 60, originY: 200, scale: 55
                        });

                        var t = 0; // animation progress 0..1
                        var animating = false;
                        var animDir = 1;
                        var lastTime = null;

                        var slider = VizEngine.createSlider(controls, 'Variation', 0, 1, 0, 0.01, function(v) {
                            t = v;
                            animating = false;
                            viz.stopAnimation();
                            draw(0);
                        });

                        var btn = VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) { animating = false; viz.stopAnimation(); return; }
                            animating = true;
                            t = 0; animDir = 1;
                            viz.animate(function(ts) {
                                if (!lastTime) lastTime = ts;
                                var dt = (ts - lastTime) / 1000;
                                lastTime = ts;
                                t += animDir * dt * 0.4;
                                if (t >= 1) { t = 1; animDir = -1; }
                                if (t <= 0) { t = 0; animDir = 1; }
                                slider.value = t;
                                draw(ts);
                            });
                        });

                        function draw(ts) {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var xMin = -1, xMax = 8;

                            // y1 = cos(x), y2 = sin(x)
                            // c1=1, c2=0.5 fixed constants
                            var c1 = 1, c2 = 0.5;

                            // u1(x) = 1 + t*0.3*sin(x), u2(x) = 0.5 + t*0.4*cos(x)
                            var homog = function(x) { return c1 * Math.cos(x) + c2 * Math.sin(x); };
                            var varied = function(x) {
                                var u1 = c1 + t * 0.4 * Math.sin(x);
                                var u2 = c2 + t * 0.3 * (1 - Math.cos(x));
                                return u1 * Math.cos(x) + u2 * Math.sin(x);
                            };
                            var blended = function(x) {
                                return VizEngine.lerp(homog(x), varied(x), t);
                            };

                            // Draw homogeneous baseline (faded)
                            viz.drawFunction(homog, xMin, xMax, viz.colors.blue + '55', 1.5);

                            // Draw varied solution
                            viz.drawFunction(blended, xMin, xMax, viz.colors.orange, 2.5);

                            // Show u1(x), u2(x) as small annotation curves
                            if (t > 0.05) {
                                ctx.save();
                                ctx.setLineDash([4, 3]);
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                var started = false;
                                for (var i = 0; i <= 200; i++) {
                                    var x = xMin + (xMax - xMin) * i / 200;
                                    var u1 = c1 + t * 0.4 * Math.sin(x);
                                    var sc = viz.toScreen(x, u1);
                                    if (!started) { ctx.moveTo(sc[0], sc[1]); started = true; }
                                    else ctx.lineTo(sc[0], sc[1]);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);
                                ctx.restore();

                                ctx.save();
                                ctx.setLineDash([4, 3]);
                                ctx.strokeStyle = viz.colors.purple;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                started = false;
                                for (var i = 0; i <= 200; i++) {
                                    var x = xMin + (xMax - xMin) * i / 200;
                                    var u2 = c2 + t * 0.3 * (1 - Math.cos(x));
                                    var sc = viz.toScreen(x, u2);
                                    if (!started) { ctx.moveTo(sc[0], sc[1]); started = true; }
                                    else ctx.lineTo(sc[0], sc[1]);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);
                                ctx.restore();
                            }

                            // Labels
                            var legX = viz.width - 200, legY = 30;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';

                            ctx.fillStyle = viz.colors.blue + '88';
                            ctx.fillText('c\u2081y\u2081 + c\u2082y\u2082  (fixed)', legX, legY);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('u\u2081(x)y\u2081 + u\u2082(x)y\u2082', legX, legY + 20);

                            if (t > 0.05) {
                                ctx.fillStyle = viz.colors.teal;
                                ctx.fillText('u\u2081(x)', legX, legY + 40);
                                ctx.fillStyle = viz.colors.purple;
                                ctx.fillText('u\u2082(x)', legX, legY + 60);
                            }

                            var alpha = Math.round(t * 100);
                            viz.screenText(
                                t < 0.05 ? 'Constants c\u2081, c\u2082 fixed' :
                                t > 0.95 ? 'Functions u\u2081(x), u\u2082(x) fully varied' :
                                'Varying... ' + alpha + '%',
                                viz.width / 2, viz.height - 18,
                                viz.colors.text, 12
                            );
                        }

                        draw(0);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'The equation \\(y\'\' + y = \\sec x\\) has forcing function \\(\\sec x = 1/\\cos x\\). Why does the method of undetermined coefficients fail here?',
                    hint: 'Consider what form you would guess for \\(y_p\\). Is \\(\\sec x\\) in the family of functions that undetermined coefficients handles?',
                    solution: 'Undetermined coefficients handles functions that are themselves solutions of linear homogeneous ODEs with constant coefficients — polynomials, \\(e^{\\alpha x}\\), \\(\\sin(\\beta x)\\), \\(\\cos(\\beta x)\\), and finite products/sums thereof. The function \\(\\sec x = 1/\\cos x\\) is not in this family (it has singularities and no finite-dimensional eigenspace), so no finite guess is possible.'
                }
            ]
        },

        // ================================================================
        // SECTION 2: The Method
        // ================================================================
        {
            id: 'sec-method',
            title: 'The Method',
            content: `
<h2>The Method</h2>

<p>Consider the standard form of the second-order linear nonhomogeneous ODE:</p>
\\[
y'' + p(x)\\,y' + q(x)\\,y = g(x). \\tag{1}
\\]

<p>Suppose \\(y_1, y_2\\) form a fundamental set of solutions to the homogeneous equation \\(y'' + py' + qy = 0\\). We seek a particular solution</p>
\\[
y_p = u_1 y_1 + u_2 y_2.
\\]

<p>Differentiating:</p>
\\[
y_p' = u_1' y_1 + u_1 y_1' + u_2' y_2 + u_2 y_2'.
\\]

<p>We have two unknowns \\(u_1', u_2'\\) and only one equation (the ODE). This freedom lets us impose an extra condition to simplify things. The standard choice is:</p>

<div class="env-block definition">
    <div class="env-title">Simplifying Constraint</div>
    <div class="env-body">
        \\[
        u_1' y_1 + u_2' y_2 = 0. \\tag{2}
        \\]
    </div>
</div>

<p>With this constraint, \\(y_p' = u_1 y_1' + u_2 y_2'\\), and</p>
\\[
y_p'' = u_1' y_1' + u_1 y_1'' + u_2' y_2' + u_2 y_2''.
\\]

<p>Substituting into (1) and using the fact that \\(y_1, y_2\\) each satisfy the homogeneous equation:</p>
\\[
u_1'(x)\\,y_1'(x) + u_2'(x)\\,y_2'(x) = g(x). \\tag{3}
\\]

<p>Equations (2) and (3) form a \\(2 \\times 2\\) linear system for \\(u_1', u_2'\\):</p>

<div class="env-block theorem">
    <div class="env-title">The Wronskian System</div>
    <div class="env-body">
        \\[
        \\begin{pmatrix} y_1 & y_2 \\\\ y_1' & y_2' \\end{pmatrix}
        \\begin{pmatrix} u_1' \\\\ u_2' \\end{pmatrix}
        =
        \\begin{pmatrix} 0 \\\\ g(x) \\end{pmatrix}.
        \\]
        <p>The coefficient matrix is the <strong>Wronskian matrix</strong>, and its determinant \\(W = y_1 y_2' - y_2 y_1'\\) is the <strong>Wronskian</strong> of \\(y_1, y_2\\).</p>
        <p>Since \\(y_1, y_2\\) form a fundamental set, \\(W \\neq 0\\) on the interval of interest. Cramer's rule gives:</p>
        \\[
        u_1' = -\\frac{y_2\\,g}{W}, \\qquad u_2' = \\frac{y_1\\,g}{W}.
        \\]
    </div>
</div>

<p>Integrating:</p>
\\[
u_1 = -\\int \\frac{y_2(x)\\,g(x)}{W(x)}\\,dx, \\qquad u_2 = \\int \\frac{y_1(x)\\,g(x)}{W(x)}\\,dx.
\\]

<p>The particular solution is then</p>
\\[
y_p(x) = -y_1(x)\\int \\frac{y_2(x)\\,g(x)}{W(x)}\\,dx + y_2(x)\\int \\frac{y_1(x)\\,g(x)}{W(x)}\\,dx.
\\]

<div class="env-block remark">
    <div class="env-title">Practical Notes</div>
    <div class="env-body">
        <ul>
            <li>The constants of integration in \\(u_1, u_2\\) contribute only to the homogeneous solution — set them to zero for a minimal \\(y_p\\).</li>
            <li>The equation must be in <strong>standard form</strong> (leading coefficient 1) before applying the formulas. Divide through by the leading coefficient if necessary.</li>
            <li>The Wronskian \\(W\\) can be computed directly or via Abel's identity: \\(W(x) = W(x_0)\\exp\\!\\left(-\\int_{x_0}^x p(t)\\,dt\\right)\\).</li>
        </ul>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-wronskian-system"></div>
`,
            visualizations: [
                {
                    id: 'viz-wronskian-system',
                    title: 'The Wronskian System and Cramer\'s Rule',
                    description: 'The 2\u00d72 linear system for u\u2081\u2032, u\u2082\u2032 at each x. Adjust x to see how the Wronskian matrix, right-hand side, and the solution change along the curve.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 620, height: 360,
                            originX: 310, originY: 180, scale: 45
                        });

                        var xVal = 1.0;
                        VizEngine.createSlider(controls, 'x', 0.1, 6, xVal, 0.05, function(v) {
                            xVal = v;
                            draw();
                        });

                        // Example: y1=cos(x), y2=sin(x), g(x)=sec(x)
                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var x = xVal;
                            var y1 = Math.cos(x), y2 = Math.sin(x);
                            var dy1 = -Math.sin(x), dy2 = Math.cos(x);
                            var g = (Math.abs(Math.cos(x)) > 0.01) ? 1 / Math.cos(x) : NaN;
                            var W = y1 * dy2 - y2 * dy1; // = 1 always for cos/sin

                            var u1p = isFinite(g) ? -y2 * g / W : NaN;
                            var u2p = isFinite(g) ? y1 * g / W : NaN;

                            // Draw the Wronskian matrix visually
                            var cx = viz.width / 2;
                            var cy = 60;

                            viz.screenText('y\u2019\u2019 + y = sec(x)   with   y\u2081 = cos x,  y\u2082 = sin x', cx, 22, viz.colors.white, 14);
                            viz.screenText('x = ' + x.toFixed(2), cx, 42, viz.colors.yellow, 13);

                            // Matrix display
                            var mLeft = 80, mTop = 75, cellW = 80, cellH = 36;
                            var rows = [[y1.toFixed(3), y2.toFixed(3)], [dy1.toFixed(3), dy2.toFixed(3)]];
                            var cols = ["\u2060u\u2081\u2032", "\u2060u\u2082\u2032"];
                            var rhs = ["0", isFinite(g) ? g.toFixed(3) : "undef"];

                            // Bracket
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(mLeft - 8, mTop - 5);
                            ctx.lineTo(mLeft - 14, mTop - 5); ctx.lineTo(mLeft - 14, mTop + 2 * cellH + 5);
                            ctx.lineTo(mLeft - 8, mTop + 2 * cellH + 5); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(mLeft + 2 * cellW + 8, mTop - 5);
                            ctx.lineTo(mLeft + 2 * cellW + 14, mTop - 5); ctx.lineTo(mLeft + 2 * cellW + 14, mTop + 2 * cellH + 5);
                            ctx.lineTo(mLeft + 2 * cellW + 8, mTop + 2 * cellH + 5); ctx.stroke();

                            ctx.font = '14px -apple-system,sans-serif';
                            for (var r = 0; r < 2; r++) {
                                for (var c = 0; c < 2; c++) {
                                    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                    ctx.fillStyle = (c === 0) ? viz.colors.blue : viz.colors.teal;
                                    ctx.fillText(rows[r][c], mLeft + c * cellW + cellW / 2, mTop + r * cellH + cellH / 2);
                                }
                            }

                            // Multiplication dot and vector
                            var vLeft = mLeft + 2 * cellW + 22;
                            ctx.fillStyle = viz.colors.text; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.font = '18px -apple-system,sans-serif';
                            ctx.fillText('\u00d7', vLeft, mTop + cellH);

                            var v2Left = vLeft + 18;
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(v2Left, mTop - 5);
                            ctx.lineTo(v2Left - 6, mTop - 5); ctx.lineTo(v2Left - 6, mTop + 2 * cellH + 5);
                            ctx.lineTo(v2Left, mTop + 2 * cellH + 5); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(v2Left + cellW, mTop - 5);
                            ctx.lineTo(v2Left + cellW + 6, mTop - 5); ctx.lineTo(v2Left + cellW + 6, mTop + 2 * cellH + 5);
                            ctx.lineTo(v2Left + cellW, mTop + 2 * cellH + 5); ctx.stroke();

                            ctx.font = '14px -apple-system,sans-serif';
                            for (var r = 0; r < 2; r++) {
                                ctx.fillStyle = viz.colors.orange;
                                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                ctx.fillText(cols[r], v2Left + cellW / 2, mTop + r * cellH + cellH / 2);
                            }

                            // Equals sign
                            var eqX = v2Left + cellW + 20;
                            ctx.fillStyle = viz.colors.text; ctx.font = '18px'; ctx.textAlign = 'center';
                            ctx.fillText('=', eqX, mTop + cellH);

                            // RHS vector
                            var rhsLeft = eqX + 18;
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(rhsLeft, mTop - 5);
                            ctx.lineTo(rhsLeft - 6, mTop - 5); ctx.lineTo(rhsLeft - 6, mTop + 2 * cellH + 5);
                            ctx.lineTo(rhsLeft, mTop + 2 * cellH + 5); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(rhsLeft + cellW, mTop - 5);
                            ctx.lineTo(rhsLeft + cellW + 6, mTop - 5); ctx.lineTo(rhsLeft + cellW + 6, mTop + 2 * cellH + 5);
                            ctx.lineTo(rhsLeft + cellW, mTop + 2 * cellH + 5); ctx.stroke();

                            for (var r = 0; r < 2; r++) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = '14px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                ctx.fillText(rhs[r], rhsLeft + cellW / 2, mTop + r * cellH + cellH / 2);
                            }

                            // Cramer's rule solution
                            var solY = mTop + 2 * cellH + 40;
                            ctx.font = '13px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('Wronskian  W = y\u2081y\u2082\u2032 \u2212 y\u2082y\u2081\u2032 = ' + W.toFixed(4), 60, solY);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('u\u2081\u2032 = \u2212y\u2082 g / W = ' +
                                (isFinite(u1p) ? u1p.toFixed(4) : 'undefined'), 60, solY + 24);
                            ctx.fillText('u\u2082\u2032 =  y\u2081 g / W = ' +
                                (isFinite(u2p) ? u2p.toFixed(4) : 'undefined'), 60, solY + 48);

                            // Show the plot of u1', u2' as functions
                            var plotLeft = 340, plotTop = 230, plotW = 240, plotH = 110;
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            ctx.strokeRect(plotLeft, plotTop, plotW, plotH);
                            viz.screenText("u\u2081\u2032(x) and u\u2082\u2032(x)", plotLeft + plotW / 2, plotTop - 10, viz.colors.text, 11);

                            var xPlotMin = 0.1, xPlotMax = Math.PI / 2 - 0.05;
                            for (var which = 0; which < 2; which++) {
                                ctx.strokeStyle = which === 0 ? viz.colors.orange : viz.colors.purple;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                var started = false;
                                for (var i = 0; i <= 150; i++) {
                                    var xi = xPlotMin + (xPlotMax - xPlotMin) * i / 150;
                                    var yi, wi = Math.cos(xi) * Math.cos(xi) + Math.sin(xi) * Math.sin(xi);
                                    var gi = (Math.abs(Math.cos(xi)) > 0.01) ? 1 / Math.cos(xi) : NaN;
                                    if (!isFinite(gi)) { started = false; continue; }
                                    yi = which === 0 ? -Math.sin(xi) * gi / wi : Math.cos(xi) * gi / wi;
                                    if (!isFinite(yi) || Math.abs(yi) > 20) { started = false; continue; }
                                    var px2 = plotLeft + (xi - xPlotMin) / (xPlotMax - xPlotMin) * plotW;
                                    var py2 = plotTop + plotH / 2 - yi * (plotH / 2) / 8;
                                    py2 = Math.max(plotTop, Math.min(plotTop + plotH, py2));
                                    if (!started) { ctx.moveTo(px2, py2); started = true; }
                                    else ctx.lineTo(px2, py2);
                                }
                                ctx.stroke();
                            }

                            // Current x marker
                            if (xVal <= xPlotMax) {
                                var xm = plotLeft + (xVal - xPlotMin) / (xPlotMax - xPlotMin) * plotW;
                                ctx.strokeStyle = viz.colors.yellow; ctx.lineWidth = 1;
                                ctx.setLineDash([3, 3]);
                                ctx.beginPath(); ctx.moveTo(xm, plotTop); ctx.lineTo(xm, plotTop + plotH); ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillText('u\u2081\u2032', plotLeft + plotW + 4, plotTop + 20);
                            ctx.fillStyle = viz.colors.purple;
                            ctx.fillText('u\u2082\u2032', plotLeft + plotW + 4, plotTop + 36);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Write the Wronskian system for \\(y\'\' - y = e^x\\) using the homogeneous solutions \\(y_1 = e^x\\), \\(y_2 = e^{-x}\\). What is \\(W\\)? What are \\(u_1\'\\) and \\(u_2\'\\)?',
                    hint: 'Compute \\(W = y_1 y_2\' - y_2 y_1\'\\). Then apply Cramer\'s rule with \\(g(x) = e^x\\).',
                    solution: '\\(y_1 = e^x\\), \\(y_2 = e^{-x}\\), so \\(y_1\' = e^x\\), \\(y_2\' = -e^{-x}\\). Then \\(W = e^x(-e^{-x}) - e^{-x}(e^x) = -1 - 1 = -2\\). Cramer\'s rule: \\(u_1\' = -y_2 g/W = -e^{-x} \\cdot e^x / (-2) = 1/2\\). \\(u_2\' = y_1 g/W = e^x \\cdot e^x / (-2) = -e^{2x}/2\\).'
                },
                {
                    question: 'For the system in the previous exercise, integrate \\(u_1\'\\) and \\(u_2\'\\) and write down \\(y_p\\). Verify it satisfies \\(y\'\' - y = e^x\\).',
                    hint: 'Integrate to get \\(u_1 = x/2\\), \\(u_2 = -e^{2x}/4\\). Then \\(y_p = u_1 y_1 + u_2 y_2\\).',
                    solution: '\\(u_1 = x/2\\), \\(u_2 = -e^{2x}/4\\). So \\(y_p = (x/2)e^x + (-e^{2x}/4)e^{-x} = (x/2)e^x - e^x/4 = e^x(x-1/2)/2\\). We can absorb the \\(-e^x/4\\) into the homogeneous part (it is a multiple of \\(y_1\\)), leaving \\(y_p = (x/2)e^x\\). Check: \\(y_p\' = e^x/2 + (x/2)e^x\\), \\(y_p\'\' = e^x + (x/2)e^x\\). Then \\(y_p\'\' - y_p = e^x + (x/2)e^x - (x/2)e^x = e^x\\). Confirmed.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Why It Works
        // ================================================================
        {
            id: 'sec-derivation',
            title: 'Why It Works',
            content: `
<h2>Why It Works</h2>

<p>We derived the method mechanically above. Here we understand it structurally.</p>

<h3>The Wronskian and Linear Independence</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 7.1 (Abel's Identity)</div>
    <div class="env-body">
        <p>If \\(y_1, y_2\\) satisfy \\(y'' + p(x)y' + q(x)y = 0\\) on an interval \\(I\\), their Wronskian satisfies</p>
        \\[
        W(x) = W(x_0)\\exp\\!\\left(-\\int_{x_0}^x p(t)\\,dt\\right).
        \\]
        <p>In particular, \\(W\\) is either identically zero or never zero on \\(I\\).</p>
    </div>
</div>

<p>This is crucial: it guarantees that if \\(y_1, y_2\\) form a fundamental set (i.e., they are linearly independent solutions), then \\(W \\neq 0\\) everywhere, so the \\(2 \\times 2\\) system always has a unique solution \\(u_1', u_2'\\).</p>

<h3>The Constraint Is Free to Choose</h3>

<p>Why did we choose \\(u_1' y_1 + u_2' y_2 = 0\\)? We have two unknown functions \\(u_1, u_2\\) and one equation (the ODE). This underdetermination is actually freedom: any constraint produces a valid method. The standard choice is optimal because it:</p>
<ol>
    <li>Eliminates first-derivative terms \\(u_1', u_2'\\) from \\(y_p'\\), keeping the algebra manageable.</li>
    <li>Ensures the second equation involves only \\(u_1', u_2'\\) (not \\(u_1, u_2\\) themselves), making the system algebraic rather than differential.</li>
</ol>

<h3>The Derivation in Full</h3>

<p>Let \\(y_p = u_1 y_1 + u_2 y_2\\). Differentiating with the constraint:</p>
\\[
y_p' = u_1 y_1' + u_2 y_2'.
\\]
<p>Differentiating again:</p>
\\[
y_p'' = u_1' y_1' + u_1 y_1'' + u_2' y_2' + u_2 y_2''.
\\]
<p>Substituting into \\(y_p'' + p\\,y_p' + q\\,y_p = g\\):</p>
\\[
u_1'y_1' + u_1(y_1'' + py_1' + qy_1) + u_2'y_2' + u_2(y_2'' + py_2' + qy_2) = g.
\\]
<p>Since \\(y_1, y_2\\) satisfy the homogeneous equation, the bracketed terms vanish:</p>
\\[
u_1' y_1' + u_2' y_2' = g.
\\]
<p>Together with \\(u_1' y_1 + u_2' y_2 = 0\\), we get the \\(2 \\times 2\\) Wronskian system.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 7.2 (Existence of Particular Solution)</div>
    <div class="env-body">
        <p>Let \\(p, q, g\\) be continuous on an open interval \\(I\\). If \\(y_1, y_2\\) form a fundamental set of solutions to the homogeneous equation on \\(I\\), then</p>
        \\[
        y_p(x) = y_2(x)\\int_{x_0}^x \\frac{y_1(t)\\,g(t)}{W(t)}\\,dt - y_1(x)\\int_{x_0}^x \\frac{y_2(t)\\,g(t)}{W(t)}\\,dt
        \\]
        <p>is a particular solution satisfying \\(y_p(x_0) = 0\\), \\(y_p'(x_0) = 0\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Connection to Green's Functions</div>
    <div class="env-body">
        <p>The formula above can be rewritten as</p>
        \\[
        y_p(x) = \\int_{x_0}^x G(x, t)\\,g(t)\\,dt,
        \\]
        <p>where \\(G(x,t) = \\frac{y_1(t)y_2(x) - y_2(t)y_1(x)}{W(t)}\\) is the <strong>Green's function</strong> for the operator. This integral representation shows that the particular solution is a <em>weighted convolution</em> of the forcing with the impulse response — the subject of Section 5.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-particular-construction"></div>
`,
            visualizations: [
                {
                    id: 'viz-particular-construction',
                    title: 'Building y_p Step by Step',
                    description: 'Watch the particular solution y_p = u\u2081(x)y\u2081 + u\u2082(x)y\u2082 being assembled. The slider controls how far along x the integration has proceeded.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 620, height: 360,
                            originX: 60, originY: 190, scale: 50
                        });

                        var xCut = 1.2;
                        VizEngine.createSlider(controls, 'Integrate up to x', 0.1, Math.PI / 2 - 0.1, xCut, 0.01, function(v) {
                            xCut = v;
                            draw();
                        });

                        // y'' + y = sec(x), y1=cos(x), y2=sin(x), W=1
                        // u1' = -sin(x)/cos(x) = -tan(x), u2' = 1
                        // u1(x) = ln|cos(x)|, u2(x) = x
                        // yp = cos(x)ln|cos(x)| + x*sin(x)

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = 0.01, xMax = Math.PI / 2 - 0.05;

                            // u1(x) * y1(x)
                            viz.drawFunction(function(x) {
                                return Math.log(Math.abs(Math.cos(x))) * Math.cos(x);
                            }, xMin, Math.min(xCut, xMax), viz.colors.blue, 2);

                            // u2(x) * y2(x)
                            viz.drawFunction(function(x) {
                                return x * Math.sin(x);
                            }, xMin, Math.min(xCut, xMax), viz.colors.teal, 2);

                            // yp = sum
                            viz.drawFunction(function(x) {
                                return Math.log(Math.abs(Math.cos(x))) * Math.cos(x) + x * Math.sin(x);
                            }, xMin, Math.min(xCut, xMax), viz.colors.orange, 3);

                            // Full yp (dashed, preview)
                            var ctx = viz.ctx;
                            ctx.save(); ctx.setLineDash([4, 4]);
                            viz.drawFunction(function(x) {
                                return Math.log(Math.abs(Math.cos(x))) * Math.cos(x) + x * Math.sin(x);
                            }, Math.min(xCut, xMax), xMax, viz.colors.orange + '44', 2);
                            ctx.restore();
                            ctx.setLineDash([]);

                            // Vertical marker
                            if (xCut < xMax) {
                                ctx.strokeStyle = viz.colors.yellow; ctx.lineWidth = 1.5;
                                ctx.setLineDash([4, 3]);
                                var sc = viz.toScreen(xCut, 0);
                                ctx.beginPath(); ctx.moveTo(sc[0], 0); ctx.lineTo(sc[0], viz.height); ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            // Legend
                            ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.blue; ctx.fillText('u\u2081(x) \u00b7 y\u2081  =  ln|cos x| \u00b7 cos x', viz.width - 285, 28);
                            ctx.fillStyle = viz.colors.teal; ctx.fillText('u\u2082(x) \u00b7 y\u2082  =  x \u00b7 sin x', viz.width - 285, 48);
                            ctx.fillStyle = viz.colors.orange; ctx.fillText('y_p  =  sum', viz.width - 285, 68);

                            var yp = Math.log(Math.abs(Math.cos(xCut))) * Math.cos(xCut) + xCut * Math.sin(xCut);
                            viz.screenText('At x = ' + xCut.toFixed(2) + ':  y_p = ' + yp.toFixed(4),
                                viz.width / 2, viz.height - 16, viz.colors.text, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use Abel\'s identity to compute the Wronskian of \\(y_1 = e^{2x}\\), \\(y_2 = xe^{2x}\\) (solutions of \\(y\'\' - 4y\' + 4y = 0\\)) without differentiating directly.',
                    hint: 'The equation has \\(p(x) = -4\\). Abel\'s identity: \\(W(x) = W(0)e^{-\\int_0^x p\\,dt}\\). First find \\(W(0)\\) directly.',
                    solution: '\\(W(0) = y_1(0)y_2\'(0) - y_2(0)y_1\'(0)\\). At \\(x=0\\): \\(y_1(0)=1\\), \\(y_2(0)=0\\), \\(y_1\'(0)=2\\), \\(y_2\'(x) = e^{2x} + 2xe^{2x}\\) so \\(y_2\'(0) = 1\\). Thus \\(W(0) = 1 \\cdot 1 - 0 \\cdot 2 = 1\\). Abel\'s identity: \\(W(x) = 1 \\cdot e^{-\\int_0^x (-4)\\,dt} = e^{4x}\\).'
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

<p>We work through three examples with qualitatively different forcing functions: \\(\\sec x\\), \\(\\tan x\\), and \\(1/x\\). None of these can be handled by undetermined coefficients.</p>

<h3>Example 1: \\(y'' + y = \\sec x\\)</h3>

<p>Homogeneous solutions: \\(y_1 = \\cos x\\), \\(y_2 = \\sin x\\). Wronskian: \\(W = \\cos x \\cdot \\cos x - \\sin x \\cdot (-\\sin x) = 1\\).</p>
<p>Apply the formulas with \\(g(x) = \\sec x = 1/\\cos x\\):</p>
\\[
u_1' = -\\frac{y_2 g}{W} = -\\frac{\\sin x}{\\cos x} = -\\tan x,
\\]
\\[
u_2' = \\frac{y_1 g}{W} = \\frac{\\cos x}{\\cos x} = 1.
\\]
<p>Integrating:</p>
\\[
u_1 = \\ln|\\cos x|, \\qquad u_2 = x.
\\]
<p>Particular solution:</p>
\\[
y_p = \\cos x \\cdot \\ln|\\cos x| + x \\sin x.
\\]

<h3>Example 2: \\(y'' + y = \\tan x\\)</h3>

<p>Same homogeneous solutions. \\(g(x) = \\tan x = \\sin x / \\cos x\\).</p>
\\[
u_1' = -\\frac{\\sin x \\tan x}{1} = -\\frac{\\sin^2 x}{\\cos x} = -(\\sec x - \\cos x) = \\cos x - \\sec x,
\\]
\\[
u_2' = \\frac{\\cos x \\tan x}{1} = \\sin x.
\\]
<p>Integrating:</p>
\\[
u_1 = \\sin x - \\ln|\\sec x + \\tan x|, \\qquad u_2 = -\\cos x.
\\]
<p>Particular solution:</p>
\\[
y_p = \\cos x(\\sin x - \\ln|\\sec x + \\tan x|) + \\sin x(-\\cos x) = -\\cos x \\ln|\\sec x + \\tan x|.
\\]
<p>(The \\(\\cos x \\sin x - \\sin x \\cos x = 0\\) terms cancel.)</p>

<h3>Example 3: \\(x^2 y'' - 2y = x^3\\) (Euler equation, \\(x > 0\\))</h3>

<p>First, put in standard form: \\(y'' - (2/x^2)y = x\\).</p>
<p>The homogeneous equation \\(x^2 y'' - 2y = 0\\) is an Euler equation with trial solution \\(y = x^r\\):</p>
\\[
r(r-1) - 2 = 0 \\implies r^2 - r - 2 = 0 \\implies r = 2, -1.
\\]
<p>So \\(y_1 = x^2\\), \\(y_2 = x^{-1}\\). Wronskian:</p>
\\[
W = x^2 \\cdot (-x^{-2}) - x^{-1} \\cdot 2x = -1 - 2 = -3.
\\]
<p>With \\(g(x) = x\\) (from standard form):</p>
\\[
u_1' = -\\frac{x^{-1} \\cdot x}{-3} = \\frac{1}{3}, \\qquad u_2' = \\frac{x^2 \\cdot x}{-3} = -\\frac{x^3}{3}.
\\]
\\[
u_1 = \\frac{x}{3}, \\qquad u_2 = -\\frac{x^4}{12}.
\\]
\\[
y_p = \\frac{x}{3} \\cdot x^2 + \\left(-\\frac{x^4}{12}\\right) x^{-1} = \\frac{x^3}{3} - \\frac{x^3}{12} = \\frac{x^3}{4}.
\\]

<div class="env-block remark">
    <div class="env-title">Always Check</div>
    <div class="env-body">
        <p>Substitute back: \\(y_p = x^3/4\\), \\(y_p'' = 3x/2\\). Then \\(x^2(3x/2) - 2(x^3/4) = 3x^3/2 - x^3/2 = x^3\\). Correct.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-compare-methods"></div>
`,
            visualizations: [
                {
                    id: 'viz-compare-methods',
                    title: 'Undetermined Coefficients vs Variation of Parameters',
                    description: 'Side-by-side: the same equation y\u2032\u2032 + y = g(x) solved by both methods when possible. Choose g(x) to see which method applies and the resulting particular solution.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 620, height: 360,
                            originX: 60, originY: 200, scale: 45
                        });

                        var gChoice = 0;
                        var gOptions = [
                            { label: 'g = sin(2x)  [UC works]', fn: function(x) { return Math.sin(2 * x); }, yp: function(x) { return -Math.sin(2 * x) / 3; }, ucWorks: true },
                            { label: 'g = sec(x)   [UC fails]', fn: function(x) { return Math.abs(Math.cos(x)) > 0.01 ? 1 / Math.cos(x) : NaN; }, yp: function(x) { return Math.cos(x) * Math.log(Math.abs(Math.cos(x))) + x * Math.sin(x); }, ucWorks: false },
                            { label: 'g = tan(x)   [UC fails]', fn: function(x) { return Math.abs(Math.cos(x)) > 0.01 ? Math.sin(x) / Math.cos(x) : NaN; }, yp: function(x) { return -Math.cos(x) * Math.log(Math.abs(1 / Math.cos(x) + Math.sin(x) / Math.cos(x))); }, ucWorks: false }
                        ];

                        var sel = document.createElement('select');
                        sel.style.cssText = 'background:#1a1a40;color:#c9d1d9;border:1px solid #30363d;border-radius:4px;padding:3px 8px;font-size:0.78rem;';
                        gOptions.forEach(function(opt, i) {
                            var o = document.createElement('option'); o.value = i; o.textContent = opt.label; sel.appendChild(o);
                        });
                        sel.addEventListener('change', function() { gChoice = parseInt(sel.value); draw(); });
                        controls.appendChild(sel);

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var g = gOptions[gChoice];
                            var xMin = -0.1, xMax = 4.5;

                            // Forcing function
                            viz.drawFunction(g.fn, xMin, xMax, viz.colors.green, 1.5);

                            // Particular solution
                            viz.drawFunction(g.yp, xMin, Math.min(xMax, Math.PI / 2 - 0.06), viz.colors.orange, 2.5);

                            // Full solution (c1=0.5, c2=0.3)
                            viz.drawFunction(function(x) {
                                var yh = 0.5 * Math.cos(x) + 0.3 * Math.sin(x);
                                return yh + g.yp(x);
                            }, xMin, Math.min(xMax, Math.PI / 2 - 0.06), viz.colors.blue, 2);

                            var ctx = viz.ctx;
                            ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.green; ctx.fillText('g(x)', viz.width - 140, 28);
                            ctx.fillStyle = viz.colors.orange; ctx.fillText('y_p  (variation of params)', viz.width - 140, 48);
                            ctx.fillStyle = viz.colors.blue; ctx.fillText('y = y_h + y_p', viz.width - 140, 68);

                            var badge = g.ucWorks ? 'Undetermined Coefficients: WORKS' : 'Undetermined Coefficients: FAILS — use Variation of Parameters';
                            var badgeColor = g.ucWorks ? viz.colors.green : viz.colors.red;
                            ctx.font = 'bold 12px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillStyle = badgeColor;
                            ctx.fillText(badge, viz.width / 2, viz.height - 16);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find a particular solution of \\(y\'\' + 4y = \\csc(2x)\\) using variation of parameters. The homogeneous solutions are \\(y_1 = \\cos(2x)\\), \\(y_2 = \\sin(2x)\\).',
                    hint: 'Compute \\(W = 2\\). Then \\(u_1\' = -\\sin(2x)\\csc(2x)/2 = -1/2\\) and \\(u_2\' = \\cos(2x)\\csc(2x)/2 = \\cot(2x)/2\\).',
                    solution: '\\(W = \\cos(2x)(2\\cos(2x)) - \\sin(2x)(-2\\sin(2x)) = 2\\). Then \\(u_1\' = -\\sin(2x)\\csc(2x)/2 = -1/2\\), so \\(u_1 = -x/2\\). And \\(u_2\' = \\cos(2x)\\csc(2x)/2 = \\cot(2x)/2\\), so \\(u_2 = \\ln|\\sin(2x)|/4\\). Therefore \\(y_p = -(x/2)\\cos(2x) + \\frac{1}{4}\\sin(2x)\\ln|\\sin(2x)|\\).'
                },
                {
                    question: 'Find a particular solution of \\(y\'\' + y = \\sec^2 x\\). Use \\(y_1 = \\cos x\\), \\(y_2 = \\sin x\\), \\(W = 1\\).',
                    hint: '\\(u_1\' = -\\sin x \\sec^2 x = -\\sin x/\\cos^2 x\\) and \\(u_2\' = \\sec x\\). Integrate each.',
                    solution: '\\(u_1 = -\\int \\sin x/\\cos^2 x\\,dx = -1/\\cos x = -\\sec x\\). \\(u_2 = \\int \\sec x\\,dx = \\ln|\\sec x + \\tan x|\\). So \\(y_p = -\\sec x \\cos x + \\sin x \\ln|\\sec x + \\tan x| = -1 + \\sin x \\ln|\\sec x + \\tan x|\\). The constant \\(-1\\) is absorbed into the homogeneous part, giving \\(y_p = \\sin x \\ln|\\sec x + \\tan x|\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Green's Function
        // ================================================================
        {
            id: 'sec-green',
            title: "Green's Function",
            content: `
<h2>Green's Function: The Impulse Response</h2>

<p>The integral formula from Theorem 7.2 has a profound interpretation. Define the <strong>Green's function</strong> (or <em>impulse response kernel</em>) of the operator \\(Ly = y'' + py' + qy\\) as:</p>

\\[
G(x, t) = \\frac{y_1(t)\\,y_2(x) - y_2(t)\\,y_1(x)}{W(t)}.
\\]

<p>Then the particular solution satisfying zero initial conditions at \\(x_0\\) is:</p>

\\[
y_p(x) = \\int_{x_0}^x G(x, t)\\,g(t)\\,dt.
\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 7.3 (Green's Function Properties)</div>
    <div class="env-body">
        <p>The function \\(G(x,t)\\) defined above satisfies:</p>
        <ol>
            <li>As a function of \\(x\\), \\(G(x,t)\\) satisfies the homogeneous equation \\(L_x G = 0\\) for \\(x \\neq t\\).</li>
            <li>\\(G(t,t) = 0\\) (continuity at the diagonal).</li>
            <li>\\(\\partial G / \\partial x\\big|_{x=t} = 1\\) (unit jump in derivative).</li>
        </ol>
        <p>These three properties uniquely determine \\(G\\). Condition 3 is the <strong>delta-function loading</strong> condition: \\(G(\\cdot, t)\\) solves \\(Ly = \\delta(x - t)\\) with zero initial conditions.</p>
    </div>
</div>

<p>The interpretation: \\(G(x,t)\\) is the response at position \\(x\\) to a unit impulse applied at position \\(t\\). The full solution is a superposition (integral) of responses to all the infinitesimal impulses comprising \\(g(t)\\).</p>

<h3>Example: \\(y'' + y = g(x)\\)</h3>

<p>With \\(y_1 = \\cos x\\), \\(y_2 = \\sin x\\), \\(W = 1\\):</p>
\\[
G(x, t) = \\cos t \\sin x - \\sin t \\cos x = \\sin(x - t).
\\]
<p>The particular solution is simply:</p>
\\[
y_p(x) = \\int_0^x \\sin(x - t)\\,g(t)\\,dt.
\\]
<p>This is a <strong>convolution</strong> of \\(g\\) with the kernel \\(\\sin(x)\\). The kernel \\(G(x,t) = \\sin(x-t)\\) depends only on the difference \\(x-t\\) because the coefficients are constant — a key feature of translation-invariant operators.</p>

<div class="env-block remark">
    <div class="env-title">Boundary Value Problems</div>
    <div class="env-body">
        <p>Green's functions generalize naturally to boundary value problems (BVPs): \\(Ly = g\\) with \\(y(a) = y(b) = 0\\). The Green's function for a BVP is different from the one for an IVP — it encodes the boundary conditions rather than initial conditions. BVP Green's functions appear throughout mathematical physics (electrostatics, heat conduction, quantum mechanics).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-green-function"></div>
`,
            visualizations: [
                {
                    id: 'viz-green-function',
                    title: "Green's Function: Impulse Response",
                    description: "G(x,t) = sin(x-t) for y'' + y. Drag the impulse location t to see the response G(\u00b7,t). The full solution is the sum of all such responses weighted by g(t).",
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 620, height: 360,
                            originX: 60, originY: 200, scale: 50
                        });

                        var tVal = 1.0;
                        VizEngine.createSlider(controls, 'Impulse location t', 0, 5, tVal, 0.05, function(v) {
                            tVal = v;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var xMin = -0.2, xMax = 7;
                            var t = tVal;

                            // G(x,t) = sin(x-t) for x >= t, 0 for x < t
                            var G = function(x) { return x >= t ? Math.sin(x - t) : 0; };

                            // Draw zero region
                            viz.drawFunction(function(x) { return 0; }, xMin, t, viz.colors.axis, 1, 50);

                            // Draw impulse response region
                            viz.drawFunction(G, t, xMax, viz.colors.orange, 2.5);

                            // Fill under curve
                            viz.shadeBetween(G, function() { return 0; }, t, xMax, viz.colors.orange + '22');

                            // Impulse marker (vertical arrow)
                            var sc = viz.toScreen(t, 0);
                            ctx.strokeStyle = viz.colors.yellow; ctx.lineWidth = 2.5;
                            ctx.beginPath(); ctx.moveTo(sc[0], sc[1]); ctx.lineTo(sc[0], sc[1] - 55); ctx.stroke();
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.beginPath();
                            ctx.moveTo(sc[0], sc[1] - 55);
                            ctx.lineTo(sc[0] - 6, sc[1] - 42);
                            ctx.lineTo(sc[0] + 6, sc[1] - 42);
                            ctx.closePath(); ctx.fill();
                            viz.screenText('\u03b4(x \u2212 t)', sc[0], sc[1] - 68, viz.colors.yellow, 12);

                            // Label t
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.font = '13px -apple-system,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('t = ' + t.toFixed(2), sc[0], viz.originY + 8);

                            // Legend
                            ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.fillText('Impulse at t', viz.width - 200, 30);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('G(x, t) = sin(x \u2212 t),  x \u2265 t', viz.width - 200, 50);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('G(x, t) = 0,  x < t', viz.width - 200, 70);

                            // Properties annotations
                            var sc0 = viz.toScreen(t, 0);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillText('G(t,t)=0  (continuous)', sc0[0] + 6, sc0[1] - 10);

                            viz.screenText(
                                'G(x,t) = sin(x-t): the system\u2019s memory of an impulse at t',
                                viz.width / 2, viz.height - 16, viz.colors.text, 12
                            );
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(y\'\' - y = g(x)\\) with \\(y_1 = e^x\\), \\(y_2 = e^{-x}\\), compute \\(W\\) and then find the Green\'s function \\(G(x,t)\\). Simplify using hyperbolic functions.',
                    hint: '\\(W = -2\\). \\(G(x,t) = (y_1(t)y_2(x) - y_2(t)y_1(x))/W(t)\\). Use \\(\\sinh(a-b) = \\sinh a \\cosh b - \\cosh a \\sinh b\\).',
                    solution: '\\(W = e^t(-e^{-t}) - e^{-t}(e^t) = -1 - 1 = -2\\). \\(G(x,t) = (e^t e^{-x} - e^{-t} e^x)/(-2) = (e^{-(x-t)} - e^{x-t})/(-2) = \\sinh(x-t)\\). So the particular solution is \\(y_p(x) = \\int_0^x \\sinh(x-t)\\,g(t)\\,dt\\).'
                },
                {
                    question: 'Verify that \\(G(x,t) = \\sinh(x-t)\\) satisfies the three properties of Theorem 7.3 for the operator \\(L = D^2 - 1\\).',
                    hint: 'Check: (1) \\(\\partial^2 G/\\partial x^2 - G = 0\\) for \\(x \\neq t\\); (2) \\(G(t,t) = \\sinh 0 = 0\\); (3) \\(\\partial G/\\partial x|_{x=t} = \\cosh(0) = 1\\).',
                    solution: '(1) \\(\\partial G/\\partial x = \\cosh(x-t)\\), \\(\\partial^2 G/\\partial x^2 = \\sinh(x-t) = G\\). So \\(G_{xx} - G = 0\\). (2) \\(G(t,t) = \\sinh(0) = 0\\). (3) \\(\\partial G/\\partial x|_{x=t} = \\cosh(0) = 1\\). All three properties hold.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge (Convolution and What's Next)
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge: Convolution & Laplace Transforms',
            content: `
<h2>Bridge: Convolution and What Comes Next</h2>

<p>The particular solution formula</p>
\\[
y_p(x) = \\int_0^x G(x, t)\\,g(t)\\,dt
\\]
<p>is a <strong>convolution integral</strong> when the coefficients are constant, since \\(G(x,t) = H(x-t)\\) depends only on the lag \\(x - t\\). Writing \\(h(s) = H(s)\\):</p>
\\[
y_p(x) = (h * g)(x) = \\int_0^x h(x-t)\\,g(t)\\,dt.
\\]

<h3>Why Convolution Is Powerful</h3>

<p>Three reasons convolution matters far beyond this course:</p>
<ol>
    <li><strong>Systems theory.</strong> Any linear time-invariant (LTI) system is fully characterized by its impulse response \\(h\\). The output for any input \\(g\\) is the convolution \\(h * g\\). This is the foundation of signal processing, control theory, and circuit analysis.</li>
    <li><strong>Laplace transforms diagonalize convolution.</strong> The Laplace transform converts convolution to pointwise multiplication: \\(\\mathcal{L}\\{h * g\\} = H(s) \\cdot G(s)\\). This is why Laplace methods reduce complicated integral equations to algebra.</li>
    <li><strong>Numerical efficiency.</strong> Direct convolution costs \\(O(n^2)\\). Via the FFT (Fast Fourier Transform), it costs \\(O(n \\log n)\\) — enabling real-time audio processing, image filtering, and scientific computation.</li>
</ol>

<h3>The Road Ahead</h3>

<table>
<thead><tr><th>Chapter</th><th>Topic</th><th>Connection to this chapter</th></tr></thead>
<tbody>
<tr><td>Ch 8</td><td>Power Series Solutions</td><td>For equations where \\(y_1, y_2\\) cannot be written in closed form</td></tr>
<tr><td>Ch 10</td><td>Laplace Transform</td><td>Algebraizes convolution; transfer function \\(H(s) = \\mathcal{L}\\{h\\}\\)</td></tr>
<tr><td>Ch 12</td><td>Systems of Linear ODEs</td><td>Variation of parameters generalizes to matrix \\(e^{At}\\)</td></tr>
</tbody>
</table>

<h3>Variation of Parameters for Systems</h3>

<p>For the system \\(\\mathbf{x}' = A(t)\\mathbf{x} + \\mathbf{g}(t)\\), variation of parameters generalizes to:</p>
\\[
\\mathbf{x}_p(t) = \\Phi(t)\\int_{t_0}^t \\Phi^{-1}(s)\\,\\mathbf{g}(s)\\,ds,
\\]
<p>where \\(\\Phi(t)\\) is the <strong>fundamental matrix</strong> (matrix whose columns are \\(n\\) linearly independent solutions of the homogeneous system). For constant-coefficient systems, \\(\\Phi(t) = e^{At}\\), the matrix exponential — the subject of Chapter 14.</p>

<div class="env-block intuition">
    <div class="env-title">The Big Picture</div>
    <div class="env-body">
        <p>Variation of parameters reveals that solving a nonhomogeneous ODE is fundamentally about <em>integration against a kernel</em>. The kernel encodes all the structural information about the operator. This viewpoint — operator theory, Green's functions, spectral decompositions — is the language of modern mathematical physics and PDE theory. Everything you have learned in this chapter is a finite-dimensional shadow of that much larger story.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-convolution"></div>
`,
            visualizations: [
                {
                    id: 'viz-convolution',
                    title: 'Solution as Convolution Integral',
                    description: "y_p(x) = \u222b G(x,t) g(t) dt. Adjust the forcing g and watch the particular solution assemble as a running convolution. The shaded region shows the current integrand G(x\u2080, t) g(t).",
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 620, height: 380,
                            originX: 60, originY: 210, scale: 50
                        });

                        var xEval = 2.5;
                        var gChoice = 0;
                        var gOpts = [
                            { label: 'g = 1  (constant)', fn: function(t) { return 1; } },
                            { label: 'g = e^(-t)', fn: function(t) { return Math.exp(-t); } },
                            { label: 'g = sin(t)', fn: function(t) { return Math.sin(t); } }
                        ];

                        VizEngine.createSlider(controls, 'Evaluate at x', 0.1, 5.5, xEval, 0.05, function(v) {
                            xEval = v;
                            draw();
                        });
                        var sel2 = document.createElement('select');
                        sel2.style.cssText = 'background:#1a1a40;color:#c9d1d9;border:1px solid #30363d;border-radius:4px;padding:3px 8px;font-size:0.78rem;margin-left:8px;';
                        gOpts.forEach(function(opt, i) {
                            var o = document.createElement('option'); o.value = i; o.textContent = opt.label; sel2.appendChild(o);
                        });
                        sel2.addEventListener('change', function() { gChoice = parseInt(sel2.value); draw(); });
                        controls.appendChild(sel2);

                        // Numerical convolution: integral of sin(x-t)*g(t) dt from 0 to x
                        function convolve(x, gFn, steps) {
                            steps = steps || 200;
                            if (x <= 0) return 0;
                            var sum = 0, dt = x / steps;
                            for (var i = 0; i < steps; i++) {
                                var t = (i + 0.5) * dt;
                                sum += Math.sin(x - t) * gFn(t) * dt;
                            }
                            return sum;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var xMax = 6;
                            var gFn = gOpts[gChoice].fn;

                            // Draw g(x)
                            viz.drawFunction(gFn, 0, xMax, viz.colors.green, 1.5);

                            // Draw y_p(x) (convolution)
                            viz.drawFunction(function(x) { return convolve(x, gFn); }, 0, xMax, viz.colors.orange, 2.5);

                            // Draw Green's kernel G(xEval, t) * g(t) for t in [0, xEval] — the integrand
                            viz.shadeBetween(
                                function(t) { return Math.sin(xEval - t) * gFn(t); },
                                function() { return 0; },
                                0, xEval, viz.colors.blue + '30'
                            );
                            viz.drawFunction(function(t) { return Math.sin(xEval - t) * gFn(t); }, 0, xEval, viz.colors.blue, 1.5);

                            // Vertical marker at xEval
                            var sc = viz.toScreen(xEval, 0);
                            ctx.strokeStyle = viz.colors.yellow; ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(sc[0], 0); ctx.lineTo(sc[0], viz.height); ctx.stroke();
                            ctx.setLineDash([]);

                            // y_p value at xEval
                            var ypVal = convolve(xEval, gFn);
                            viz.drawPoint(xEval, ypVal, viz.colors.orange, null, 5);

                            // Labels
                            ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.green; ctx.fillText('g(t)', viz.width - 190, 28);
                            ctx.fillStyle = viz.colors.blue; ctx.fillText('G(x\u2080,t)\u00b7g(t)  [integrand]', viz.width - 190, 48);
                            ctx.fillStyle = viz.colors.orange; ctx.fillText('y_p(x) = \u222b G(x,t) g(t) dt', viz.width - 190, 68);

                            ctx.fillStyle = viz.colors.yellow; ctx.textAlign = 'center';
                            ctx.fillText('x\u2080', sc[0], viz.originY + 14);

                            viz.screenText(
                                'y_p(' + xEval.toFixed(2) + ') = ' + ypVal.toFixed(4) +
                                '   [h * g = convolution of sin with g]',
                                viz.width / 2, viz.height - 16, viz.colors.text, 12
                            );
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use the convolution formula \\(y_p(x) = \\int_0^x \\sin(x-t)\\,g(t)\\,dt\\) with \\(g(t) = e^t\\) to find \\(y_p\\) for \\(y\'\' + y = e^x\\). Verify the result by substitution.',
                    hint: 'Expand \\(\\sin(x-t) = \\sin x \\cos t - \\cos x \\sin t\\) and integrate each term from 0 to \\(x\\).',
                    solution: '\\(y_p = \\sin x \\int_0^x e^t \\cos t\\,dt - \\cos x \\int_0^x e^t \\sin t\\,dt\\). Using \\(\\int e^t \\cos t\\,dt = e^t(\\cos t + \\sin t)/2\\) and \\(\\int e^t \\sin t\\,dt = e^t(\\sin t - \\cos t)/2\\), we get \\(y_p = e^x/2\\). Verification: \\(y_p = e^x/2\\), \\(y_p\'\' = e^x/2\\), \\(y_p\'\' + y_p = e^x\\). Confirmed.'
                },
                {
                    question: 'The matrix variation of parameters formula for \\(\\mathbf{x}\' = A\\mathbf{x} + \\mathbf{g}(t)\\) is \\(\\mathbf{x}_p = \\Phi(t)\\int \\Phi^{-1}(t)\\mathbf{g}(t)\\,dt\\). For the scalar case \\(n=1\\), \\(x\' = ax + g(t)\\), show this reduces to the integrating factor formula from Chapter 1.',
                    hint: 'For \\(n=1\\), \\(\\Phi(t) = e^{at}\\), \\(\\Phi^{-1}(t) = e^{-at}\\). Multiply both sides of \\(x\' - ax = g\\) by \\(e^{-at}\\).',
                    solution: 'With \\(\\Phi = e^{at}\\), the formula gives \\(x_p = e^{at}\\int e^{-at}g(t)\\,dt\\). This is exactly the integrating factor formula: multiply \\(x\' - ax = g\\) by \\(\\mu = e^{-at}\\), giving \\((e^{-at}x)\' = e^{-at}g\\), so \\(e^{-at}x = \\int e^{-at}g\\,dt\\), hence \\(x = e^{at}\\int e^{-at}g\\,dt\\). Identical. Variation of parameters is the higher-dimensional integrating factor.'
                }
            ]
        }
    ]
});
