window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch07',
    number: 7,
    title: 'Variation of Parameters',
    subtitle: 'A universal method for nonhomogeneous equations',
    sections: [
        // ================================================================
        // SECTION 1: Motivation — Why We Need a General Method
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why We Need a General Method</h2>

<div class="env-block intuition">
    <div class="env-title">The Limits of Undetermined Coefficients</div>
    <div class="env-body">
        <p>In Chapter 6 we learned the method of undetermined coefficients: guess the form of \\(y_p\\), plug in, and match. It works beautifully when the forcing function \\(g(t)\\) is a polynomial, exponential, sine, cosine, or a product of these. But what about</p>
        \\[y'' + y = \\sec t, \\qquad y'' + y = \\tan t, \\qquad y'' - y = \\frac{1}{t}\\,?\\]
        <p>There is no "template" to guess for \\(\\sec t\\) or \\(1/t\\). We need a method that works for <em>any</em> continuous forcing function, not just the special ones that undetermined coefficients can handle.</p>
    </div>
</div>

<p>The method of <strong>variation of parameters</strong>, developed by Lagrange in 1774 (building on Euler's earlier ideas), provides exactly this. It is completely general: it works for any second-order linear ODE</p>

\\[y'' + p(t)\\,y' + q(t)\\,y = g(t)\\]

<p>provided you know the general solution to the homogeneous equation \\(y'' + p(t)\\,y' + q(t)\\,y = 0\\).</p>

<h3>The Core Idea</h3>

<p>Recall that the homogeneous solution is \\(y_h = c_1 y_1 + c_2 y_2\\), where \\(c_1, c_2\\) are arbitrary constants. The idea of variation of parameters is deceptively simple:</p>

<p><strong>Replace the constants \\(c_1, c_2\\) with unknown functions \\(u_1(t), u_2(t)\\).</strong></p>

<p>That is, we look for a particular solution of the form</p>

\\[y_p = u_1(t)\\,y_1(t) + u_2(t)\\,y_2(t).\\]

<p>The name "variation of parameters" comes from this move: the "parameters" (constants) of the homogeneous solution are allowed to "vary" (become functions). The question is: what equations must \\(u_1\\) and \\(u_2\\) satisfy?</p>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>Euler introduced the idea for first-order equations around 1748. Lagrange extended it to higher-order equations in his <em>Miscellanea Taurinensia</em> (1762-1774). The method is sometimes called <em>Lagrange's method</em> in French and German textbooks.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-variation-idea"></div>
`,
            visualizations: [
                {
                    id: 'viz-variation-idea',
                    title: 'Constants Become Functions',
                    description: 'The homogeneous solution uses fixed constants \\(c_1, c_2\\). Variation of parameters replaces them with functions \\(u_1(t), u_2(t)\\) that adapt to the forcing. Watch the transition: the blue curve is the homogeneous solution with constants; the orange curve is the particular solution with varying parameters.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 220, scale: 40
                        });

                        var animT = 0;
                        var blend = 0;

                        VizEngine.createSlider(controls, 'Blend (const -> func)', 0, 1, 0, 0.01, function(v) {
                            blend = v;
                        });

                        // y'' + y = sec(t): homogeneous solutions y1 = cos(t), y2 = sin(t)
                        // particular: yp = cos(t)*ln|cos(t)| + t*sin(t)
                        function y1(t) { return Math.cos(t); }
                        function y2(t) { return Math.sin(t); }

                        // u1(t) and u2(t) for y''+y=sec(t)
                        function u1(t) { return Math.log(Math.abs(Math.cos(t)) + 0.001); }
                        function u2(t) { return t; }

                        function yHomog(t, c1, c2) { return c1 * y1(t) + c2 * y2(t); }
                        function yParticular(t) {
                            return u1(t) * y1(t) + u2(t) * y2(t);
                        }

                        var c1 = 1, c2 = 0.5;

                        viz.animate(function(time) {
                            animT = time * 0.001;
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var xMin = -0.06 * viz.width / viz.scale;
                            var xMax = (viz.width - 60) / viz.scale;

                            // Draw y1 and y2 (faded)
                            viz.drawFunction(y1, xMin, xMax, viz.colors.blue + '44', 1);
                            viz.drawFunction(y2, xMin, xMax, viz.colors.teal + '44', 1);

                            // Blended solution: interpolate between constant and varying parameters
                            var blendedU1 = function(t) { return (1 - blend) * c1 + blend * (c1 + u1(t)); };
                            var blendedU2 = function(t) { return (1 - blend) * c2 + blend * (c2 + u2(t)); };

                            var yBlend = function(t) {
                                return blendedU1(t) * y1(t) + blendedU2(t) * y2(t);
                            };

                            // Draw the blended solution
                            var solColor = blend < 0.01 ? viz.colors.blue : (blend > 0.99 ? viz.colors.orange : viz.colors.purple);
                            viz.drawFunction(yBlend, Math.max(xMin, -1.5), Math.min(xMax, 1.5), solColor, 2.5);

                            // Labels
                            viz.screenText(blend < 0.01 ? 'y_h = c\u2081 cos t + c\u2082 sin t' :
                                           blend > 0.99 ? 'y_p = u\u2081(t) cos t + u\u2082(t) sin t' :
                                           'Blending constants \u2192 functions', viz.width / 2, 20, viz.colors.white, 13);

                            // Show u1(t), u2(t) values at a probe point
                            var probe = 0.8 + 0.3 * Math.sin(animT);
                            var u1Val = blendedU1(probe);
                            var u2Val = blendedU2(probe);
                            viz.drawPoint(probe, yBlend(probe), solColor, null, 5);
                            viz.screenText('t = ' + probe.toFixed(2) + '  u\u2081 = ' + u1Val.toFixed(2) + '  u\u2082 = ' + u2Val.toFixed(2),
                                viz.width / 2, viz.height - 15, viz.colors.text, 11);

                            // Legend
                            viz.screenText('y\u2081 = cos t', 100, viz.height - 35, viz.colors.blue + '88', 10);
                            viz.screenText('y\u2082 = sin t', 220, viz.height - 35, viz.colors.teal + '88', 10);
                        });
                        return viz;
                    }
                }
            ],
            exercises: []
        },

        // ================================================================
        // SECTION 2: The Method
        // ================================================================
        {
            id: 'sec-method',
            title: 'The Method',
            content: `
<h2>Variation of Parameters: The Method</h2>

<p>Consider the standard-form second-order linear ODE</p>

\\[y'' + p(t)\\,y' + q(t)\\,y = g(t)\\]

<p>and suppose \\(y_1(t)\\) and \\(y_2(t)\\) are linearly independent solutions of the homogeneous equation \\(y'' + p(t)\\,y' + q(t)\\,y = 0\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 7.1 (Variation of Parameters Formula)</div>
    <div class="env-body">
        <p>A particular solution of \\(y'' + p(t)\\,y' + q(t)\\,y = g(t)\\) is</p>
        \\[y_p(t) = u_1(t)\\,y_1(t) + u_2(t)\\,y_2(t)\\]
        <p>where</p>
        \\[u_1'(t) = -\\frac{y_2(t)\\,g(t)}{W(t)}, \\qquad u_2'(t) = \\frac{y_1(t)\\,g(t)}{W(t)},\\]
        <p>and \\(W(t) = y_1 y_2' - y_1' y_2\\) is the Wronskian of \\(y_1\\) and \\(y_2\\).</p>
    </div>
</div>

<h3>The System for \\(u_1'\\) and \\(u_2'\\)</h3>

<p>The formulas above come from solving the \\(2 \\times 2\\) system</p>

\\[\\begin{cases} u_1'\\,y_1 + u_2'\\,y_2 = 0 \\\\ u_1'\\,y_1' + u_2'\\,y_2' = g(t) \\end{cases}\\]

<p>by Cramer's rule. In matrix form:</p>

\\[\\begin{pmatrix} y_1 & y_2 \\\\ y_1' & y_2' \\end{pmatrix} \\begin{pmatrix} u_1' \\\\ u_2' \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ g(t) \\end{pmatrix}\\]

<p>The determinant of the coefficient matrix is exactly the Wronskian \\(W(t)\\). Since \\(y_1\\) and \\(y_2\\) are linearly independent, Abel's theorem guarantees \\(W(t) \\neq 0\\) everywhere, so the system always has a unique solution.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Wronskian)</div>
    <div class="env-body">
        <p>The <strong>Wronskian</strong> of two functions \\(y_1\\) and \\(y_2\\) is</p>
        \\[W(y_1, y_2)(t) = \\begin{vmatrix} y_1 & y_2 \\\\ y_1' & y_2' \\end{vmatrix} = y_1\\,y_2' - y_1'\\,y_2.\\]
        <p>By Abel's theorem, if \\(y_1, y_2\\) solve \\(y'' + p(t)\\,y' + q(t)\\,y = 0\\), then \\(W(t) = W(t_0)\\,e^{-\\int_{t_0}^{t} p(s)\\,ds}\\).</p>
    </div>
</div>

<h3>Step-by-Step Procedure</h3>

<div class="env-block example">
    <div class="env-title">Algorithm: Variation of Parameters</div>
    <div class="env-body">
        <ol>
            <li><strong>Write in standard form</strong>: divide through so the leading coefficient is 1. Identify \\(p(t)\\), \\(q(t)\\), \\(g(t)\\).</li>
            <li><strong>Find \\(y_1, y_2\\)</strong>: solve the homogeneous equation \\(y'' + p(t)\\,y' + q(t)\\,y = 0\\).</li>
            <li><strong>Compute the Wronskian</strong>: \\(W = y_1 y_2' - y_1' y_2\\).</li>
            <li><strong>Apply the formulas</strong>:
                \\[u_1' = -\\frac{y_2\\,g}{W}, \\qquad u_2' = \\frac{y_1\\,g}{W}.\\]
            </li>
            <li><strong>Integrate</strong>: \\(u_1 = \\int u_1'\\,dt\\), \\(u_2 = \\int u_2'\\,dt\\). (No constants of integration needed for a particular solution.)</li>
            <li><strong>Assemble</strong>: \\(y_p = u_1 y_1 + u_2 y_2\\). The general solution is \\(y = c_1 y_1 + c_2 y_2 + y_p\\).</li>
        </ol>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-wronskian-system"></div>
`,
            visualizations: [
                {
                    id: 'viz-wronskian-system',
                    title: 'Cramer\'s Rule for the 2x2 System',
                    description: 'The variation of parameters formulas come from solving a 2x2 linear system via Cramer\'s rule. Adjust \\(t\\) to see how the Wronskian determinant and the solution vector \\((u_1\', u_2\')\\) change.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var tVal = 1.0;

                        VizEngine.createSlider(controls, 't', 0.1, 6, tVal, 0.1, function(v) {
                            tVal = v;
                            draw();
                        });

                        // Example: y'' + y = sec(t), y1=cos(t), y2=sin(t)
                        function y1(t) { return Math.cos(t); }
                        function y2(t) { return Math.sin(t); }
                        function y1p(t) { return -Math.sin(t); }
                        function y2p(t) { return Math.cos(t); }
                        function g(t) { return 1 / Math.cos(t); }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = y1(tVal) * y2p(tVal) - y1p(tVal) * y2(tVal);
                            var gVal = Math.abs(Math.cos(tVal)) > 0.05 ? g(tVal) : NaN;
                            var u1p = isFinite(gVal) ? -y2(tVal) * gVal / W : NaN;
                            var u2p = isFinite(gVal) ? y1(tVal) * gVal / W : NaN;

                            var leftX = 30;
                            var topY = 40;

                            // Title
                            viz.screenText('Solving for u\u2081\' and u\u2082\' via Cramer\'s Rule', viz.width / 2, 20, viz.colors.white, 14);

                            // The matrix equation
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'middle';

                            var matX = 40;
                            var matY = 80;

                            // Draw the 2x2 matrix bracket
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            // Left bracket
                            ctx.beginPath();
                            ctx.moveTo(matX, matY - 25);
                            ctx.lineTo(matX - 8, matY - 25);
                            ctx.lineTo(matX - 8, matY + 25);
                            ctx.lineTo(matX, matY + 25);
                            ctx.stroke();

                            // Matrix entries
                            ctx.fillStyle = viz.colors.blue;
                            ctx.textAlign = 'center';
                            ctx.fillText('y\u2081', matX + 20, matY - 12);
                            ctx.fillText('y\u2081\'', matX + 20, matY + 12);
                            ctx.fillText('y\u2082', matX + 65, matY - 12);
                            ctx.fillText('y\u2082\'', matX + 65, matY + 12);

                            // Right bracket
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.beginPath();
                            ctx.moveTo(matX + 85, matY - 25);
                            ctx.lineTo(matX + 93, matY - 25);
                            ctx.lineTo(matX + 93, matY + 25);
                            ctx.lineTo(matX + 85, matY + 25);
                            ctx.stroke();

                            // u vector
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.beginPath();
                            ctx.moveTo(matX + 108, matY - 25);
                            ctx.lineTo(matX + 100, matY - 25);
                            ctx.lineTo(matX + 100, matY + 25);
                            ctx.lineTo(matX + 108, matY + 25);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('u\u2081\'', matX + 125, matY - 12);
                            ctx.fillText('u\u2082\'', matX + 125, matY + 12);

                            ctx.strokeStyle = viz.colors.teal;
                            ctx.beginPath();
                            ctx.moveTo(matX + 142, matY - 25);
                            ctx.lineTo(matX + 150, matY - 25);
                            ctx.lineTo(matX + 150, matY + 25);
                            ctx.lineTo(matX + 142, matY + 25);
                            ctx.stroke();

                            // = sign
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('=', matX + 165, matY);

                            // RHS vector
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.moveTo(matX + 185, matY - 25);
                            ctx.lineTo(matX + 177, matY - 25);
                            ctx.lineTo(matX + 177, matY + 25);
                            ctx.lineTo(matX + 185, matY + 25);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('0', matX + 200, matY - 12);
                            ctx.fillText('g(t)', matX + 200, matY + 12);

                            ctx.strokeStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.moveTo(matX + 220, matY - 25);
                            ctx.lineTo(matX + 228, matY - 25);
                            ctx.lineTo(matX + 228, matY + 25);
                            ctx.lineTo(matX + 220, matY + 25);
                            ctx.stroke();

                            // Numerical values section
                            var numY = 150;
                            viz.screenText('Example: y\'\' + y = sec t,   y\u2081 = cos t,  y\u2082 = sin t', viz.width / 2, numY, viz.colors.text, 12);

                            numY += 30;
                            ctx.textAlign = 'left';
                            ctx.font = '12px -apple-system,sans-serif';

                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('y\u2081(' + tVal.toFixed(1) + ') = ' + y1(tVal).toFixed(4), 40, numY);
                            ctx.fillText('y\u2082(' + tVal.toFixed(1) + ') = ' + y2(tVal).toFixed(4), 250, numY);

                            numY += 22;
                            ctx.fillText('y\u2081\'(' + tVal.toFixed(1) + ') = ' + y1p(tVal).toFixed(4), 40, numY);
                            ctx.fillText('y\u2082\'(' + tVal.toFixed(1) + ') = ' + y2p(tVal).toFixed(4), 250, numY);

                            numY += 30;
                            ctx.fillStyle = viz.colors.purple;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.fillText('W(t) = y\u2081 y\u2082\' - y\u2081\' y\u2082 = ' + W.toFixed(4), 40, numY);

                            numY += 25;
                            ctx.fillStyle = viz.colors.orange;
                            if (isFinite(gVal)) {
                                ctx.fillText('g(' + tVal.toFixed(1) + ') = sec(' + tVal.toFixed(1) + ') = ' + gVal.toFixed(4), 40, numY);
                            } else {
                                ctx.fillText('g(' + tVal.toFixed(1) + ') = sec(' + tVal.toFixed(1) + ') \u2192 undefined (near \u03C0/2)', 40, numY);
                            }

                            numY += 35;
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            if (isFinite(u1p) && isFinite(u2p)) {
                                ctx.fillText('u\u2081\' = -y\u2082 g / W = ' + u1p.toFixed(4), 40, numY);
                                ctx.fillText('u\u2082\' = y\u2081 g / W = ' + u2p.toFixed(4), 300, numY);
                            } else {
                                ctx.fillText('u\u2081\', u\u2082\' undefined (singularity of sec t)', 40, numY);
                            }

                            // Note about W
                            numY += 40;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('Note: W = cos\u00B2t + sin\u00B2t = 1 for all t (Abel\'s theorem with p(t) = 0)', 40, numY);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the equation \\(y\'\' + y = \\sec t\\), verify that the Wronskian of \\(y_1 = \\cos t\\) and \\(y_2 = \\sin t\\) is \\(W = 1\\) for all \\(t\\).',
                    hint: 'Compute \\(W = y_1 y_2\' - y_1\' y_2 = \\cos t \\cdot \\cos t - (-\\sin t) \\cdot \\sin t\\).',
                    solution: '\\(W = \\cos t \\cdot \\cos t - (-\\sin t) \\cdot \\sin t = \\cos^2 t + \\sin^2 t = 1\\). Alternatively, Abel\'s theorem with \\(p(t) = 0\\) gives \\(W(t) = W(0)\\,e^0 = 1\\).'
                },
                {
                    question: 'Compute \\(u_1\'\\) and \\(u_2\'\\) for \\(y\'\' + y = \\tan t\\) using variation of parameters. (Do not integrate yet.)',
                    hint: 'With \\(y_1 = \\cos t\\), \\(y_2 = \\sin t\\), \\(W = 1\\), and \\(g(t) = \\tan t\\).',
                    solution: '\\(u_1\' = -\\frac{\\sin t \\cdot \\tan t}{1} = -\\frac{\\sin^2 t}{\\cos t} = \\frac{\\cos^2 t - 1}{\\cos t} = \\cos t - \\sec t\\). \\(u_2\' = \\frac{\\cos t \\cdot \\tan t}{1} = \\sin t\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Derivation
        // ================================================================
        {
            id: 'sec-derivation',
            title: 'Derivation',
            content: `
<h2>Derivation of the Formulas</h2>

<div class="env-block intuition">
    <div class="env-title">Why Two Equations for Two Unknowns?</div>
    <div class="env-body">
        <p>We seek \\(y_p = u_1 y_1 + u_2 y_2\\). Substituting into the ODE gives one equation, but we have <em>two</em> unknown functions \\(u_1\\) and \\(u_2\\). This means we have one degree of freedom; we can impose an additional condition. The clever choice is \\(u_1' y_1 + u_2' y_2 = 0\\), which simplifies the first derivative enormously.</p>
    </div>
</div>

<h3>The Full Derivation</h3>

<p>Start with the ansatz \\(y_p = u_1 y_1 + u_2 y_2\\). Differentiate:</p>

\\[y_p' = u_1' y_1 + u_1 y_1' + u_2' y_2 + u_2 y_2'.\\]

<p>Now impose the <strong>auxiliary condition</strong>:</p>

\\[\\boxed{u_1' y_1 + u_2' y_2 = 0}\\]

<p>This simplifies \\(y_p'\\) to</p>

\\[y_p' = u_1 y_1' + u_2 y_2'.\\]

<p>Differentiate once more:</p>

\\[y_p'' = u_1' y_1' + u_1 y_1'' + u_2' y_2' + u_2 y_2''.\\]

<p>Substitute \\(y_p, y_p', y_p''\\) into the ODE \\(y'' + p\\,y' + q\\,y = g\\):</p>

\\[\\underbrace{u_1(y_1'' + p\\,y_1' + q\\,y_1)}_{= 0} + \\underbrace{u_2(y_2'' + p\\,y_2' + q\\,y_2)}_{= 0} + u_1' y_1' + u_2' y_2' = g(t).\\]

<p>The underbraced terms vanish because \\(y_1\\) and \\(y_2\\) are homogeneous solutions! We are left with:</p>

\\[\\boxed{u_1' y_1' + u_2' y_2' = g(t)}\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 7.2 (The Variation of Parameters System)</div>
    <div class="env-body">
        <p>The functions \\(u_1'\\) and \\(u_2'\\) satisfy the system</p>
        \\[\\begin{cases} u_1'\\,y_1 + u_2'\\,y_2 = 0 \\\\ u_1'\\,y_1' + u_2'\\,y_2' = g(t) \\end{cases}\\]
        <p>The first equation is the auxiliary condition (a free choice); the second comes from the ODE. Applying Cramer's rule:</p>
        \\[u_1' = \\frac{\\begin{vmatrix} 0 & y_2 \\\\ g & y_2' \\end{vmatrix}}{W} = -\\frac{y_2\\,g}{W}, \\qquad u_2' = \\frac{\\begin{vmatrix} y_1 & 0 \\\\ y_1' & g \\end{vmatrix}}{W} = \\frac{y_1\\,g}{W}.\\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Why This Auxiliary Condition?</div>
    <div class="env-body">
        <p>The choice \\(u_1' y_1 + u_2' y_2 = 0\\) is not the only possible one, but it is by far the most convenient. It ensures that \\(y_p'\\) has no "extra" terms involving \\(u_1', u_2'\\) multiplied by \\(y_1, y_2\\), which would make \\(y_p''\\) much messier. Any other choice of auxiliary condition leads to equivalent but more complicated formulas.</p>
    </div>
</div>

<h3>Extension to Higher Order</h3>

<p>For an \\(n\\)-th order equation with fundamental solutions \\(y_1, \\ldots, y_n\\), we impose \\(n - 1\\) auxiliary conditions and get one equation from the ODE, yielding an \\(n \\times n\\) system solved by Cramer's rule with the \\(n \\times n\\) Wronskian determinant.</p>

<div class="viz-placeholder" data-viz="viz-particular-construction"></div>
`,
            visualizations: [
                {
                    id: 'viz-particular-construction',
                    title: 'Building the Particular Solution Step by Step',
                    description: 'Watch how \\(y_p = u_1 y_1 + u_2 y_2\\) is assembled. Step through the construction: first see \\(u_1(t)\\) and \\(u_2(t)\\), then the weighted pieces \\(u_1 y_1\\) and \\(u_2 y_2\\), and finally their sum \\(y_p\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 250, scale: 50
                        });

                        var step = 1;

                        VizEngine.createSlider(controls, 'Step', 1, 4, 1, 1, function(v) {
                            step = Math.round(v);
                            draw();
                        });

                        // y'' + y = sec(t)
                        function y1(t) { return Math.cos(t); }
                        function y2(t) { return Math.sin(t); }
                        // u1(t) = ln|cos t|, u2(t) = t
                        function u1(t) {
                            var c = Math.abs(Math.cos(t));
                            return c > 0.01 ? Math.log(c) : -4.6;
                        }
                        function u2(t) { return t; }
                        function yp(t) { return u1(t) * y1(t) + u2(t) * y2(t); }

                        var xMin = -1.4;
                        var xMax = 1.4;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var labels = ['', 'Step 1: u\u2081(t) and u\u2082(t)', 'Step 2: u\u2081 y\u2081 and u\u2082 y\u2082', 'Step 3: y_p = u\u2081 y\u2081 + u\u2082 y\u2082', 'All together'];

                            viz.screenText(labels[step] || '', viz.width / 2, 18, viz.colors.white, 13);

                            if (step >= 1) {
                                viz.drawFunction(u1, xMin, xMax, viz.colors.blue, 1.5);
                                viz.drawFunction(u2, xMin, xMax, viz.colors.teal, 1.5);
                                viz.screenText('u\u2081 = ln|cos t|', 430, 50, viz.colors.blue, 11);
                                viz.screenText('u\u2082 = t', 430, 68, viz.colors.teal, 11);
                            }
                            if (step >= 2) {
                                viz.drawFunction(function(t) { return u1(t) * y1(t); }, xMin, xMax, viz.colors.purple, 1.5);
                                viz.drawFunction(function(t) { return u2(t) * y2(t); }, xMin, xMax, viz.colors.yellow, 1.5);
                                viz.screenText('u\u2081 y\u2081', 430, 90, viz.colors.purple, 11);
                                viz.screenText('u\u2082 y\u2082', 430, 108, viz.colors.yellow, 11);
                            }
                            if (step >= 3) {
                                viz.drawFunction(yp, xMin, xMax, viz.colors.orange, 2.5);
                                viz.screenText('y_p = u\u2081y\u2081 + u\u2082y\u2082', 430, 130, viz.colors.orange, 11);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Derive the variation of parameters formula for the first-order ODE \\(y\' + p(t)\\,y = g(t)\\) by writing \\(y_p = u(t)\\,y_1(t)\\) where \\(y_1\\) solves the homogeneous equation.',
                    hint: 'The homogeneous solution is \\(y_1 = e^{-\\int p\\,dt}\\). Substitute \\(y_p = u \\cdot y_1\\) into the ODE.',
                    solution: 'Let \\(y_1 = e^{-\\int p\\,dt}\\) so \\(y_1\' = -p\\,y_1\\). Set \\(y_p = u\\,y_1\\). Then \\(y_p\' = u\'\\,y_1 + u\\,y_1\' = u\'\\,y_1 - u\\,p\\,y_1\\). Substituting: \\(u\'\\,y_1 - u\\,p\\,y_1 + p\\,u\\,y_1 = g\\), so \\(u\'\\,y_1 = g\\), giving \\(u\' = g/y_1 = g\\,e^{\\int p\\,dt}\\). Integrating: \\(u = \\int g\\,e^{\\int p\\,ds}\\,dt\\), recovering the integrating factor formula.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Examples
        // ================================================================
        {
            id: 'sec-examples',
            title: 'Worked Examples',
            content: `
<h2>Worked Examples</h2>

<div class="env-block example">
    <div class="env-title">Example 7.1: \\(y'' + y = \\sec t\\)</div>
    <div class="env-body">
        <p><strong>Step 1.</strong> Already in standard form with \\(p = 0\\), \\(q = 1\\), \\(g = \\sec t\\).</p>
        <p><strong>Step 2.</strong> Homogeneous solutions: \\(y_1 = \\cos t\\), \\(y_2 = \\sin t\\).</p>
        <p><strong>Step 3.</strong> \\(W = \\cos t \\cdot \\cos t + \\sin t \\cdot \\sin t = 1\\).</p>
        <p><strong>Step 4.</strong></p>
        \\[u_1' = -\\frac{\\sin t \\cdot \\sec t}{1} = -\\frac{\\sin t}{\\cos t} = -\\tan t\\]
        \\[u_2' = \\frac{\\cos t \\cdot \\sec t}{1} = 1\\]
        <p><strong>Step 5.</strong></p>
        \\[u_1 = \\int (-\\tan t)\\,dt = \\ln|\\cos t|, \\qquad u_2 = \\int 1\\,dt = t\\]
        <p><strong>Step 6.</strong></p>
        \\[y_p = \\cos t \\cdot \\ln|\\cos t| + t \\sin t\\]
        <p>General solution: \\(y = c_1 \\cos t + c_2 \\sin t + \\cos t \\ln|\\cos t| + t \\sin t\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 7.2: \\(y'' + y = \\tan t\\)</div>
    <div class="env-body">
        <p>Same homogeneous solutions, \\(W = 1\\).</p>
        \\[u_1' = -\\sin t \\cdot \\tan t = -\\frac{\\sin^2 t}{\\cos t} = \\cos t - \\sec t\\]
        \\[u_2' = \\cos t \\cdot \\tan t = \\sin t\\]
        <p>Integrating:</p>
        \\[u_1 = \\sin t - \\ln|\\sec t + \\tan t|, \\qquad u_2 = -\\cos t\\]
        <p>Therefore:</p>
        \\[y_p = (\\sin t - \\ln|\\sec t + \\tan t|)\\cos t + (-\\cos t)\\sin t = -\\cos t \\ln|\\sec t + \\tan t|\\]
        <p>(The \\(\\sin t \\cos t - \\cos t \\sin t\\) terms cancel.)</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 7.3: \\(t^2 y'' - 2y = \\frac{1}{t}\\), \\(t > 0\\) (Euler-Cauchy type)</div>
    <div class="env-body">
        <p><strong>Step 1.</strong> Divide by \\(t^2\\): \\(y'' - \\frac{2}{t^2}\\,y = \\frac{1}{t^3}\\). Here \\(p = 0\\), \\(q = -2/t^2\\), \\(g = 1/t^3\\).</p>
        <p><strong>Step 2.</strong> The homogeneous equation \\(t^2 y'' - 2y = 0\\) is Euler-Cauchy with solutions \\(y_1 = t^2\\), \\(y_2 = t^{-1}\\).</p>
        <p><strong>Step 3.</strong> \\(W = t^2 \\cdot (-t^{-2}) - 2t \\cdot t^{-1} = -1 - 2 = -3\\). (Alternatively, \\(W = -3/1 = -3\\).)</p>
        <p><strong>Step 4.</strong></p>
        \\[u_1' = -\\frac{t^{-1} \\cdot t^{-3}}{-3} = \\frac{1}{3t^4}, \\qquad u_2' = \\frac{t^2 \\cdot t^{-3}}{-3} = -\\frac{1}{3t}\\]
        <p><strong>Step 5.</strong></p>
        \\[u_1 = -\\frac{1}{9t^3}, \\qquad u_2 = -\\frac{1}{3}\\ln t\\]
        <p><strong>Step 6.</strong></p>
        \\[y_p = -\\frac{1}{9t^3} \\cdot t^2 + \\left(-\\frac{\\ln t}{3}\\right) \\cdot \\frac{1}{t} = -\\frac{1}{9t} - \\frac{\\ln t}{3t}\\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">When to Use Which Method</div>
    <div class="env-body">
        <p><strong>Undetermined coefficients</strong>: use when the ODE has constant coefficients <em>and</em> the forcing \\(g(t)\\) is a polynomial, exponential, sine/cosine, or product of these. It is usually faster.</p>
        <p><strong>Variation of parameters</strong>: use for <em>any</em> forcing function, or when coefficients are non-constant. It always works but may produce integrals that cannot be evaluated in closed form.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-compare-methods"></div>
`,
            visualizations: [
                {
                    id: 'viz-compare-methods',
                    title: 'Undetermined Coefficients vs Variation of Parameters',
                    description: 'Compare which forcing functions each method can handle. UC works only for the special class (polynomials, exponentials, sin/cos). VoP works universally.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var selected = 0;
                        var forcings = [
                            { name: 'e^(2t)', type: 'both', fn: function(t) { return Math.exp(2*t); } },
                            { name: 'sin(3t)', type: 'both', fn: function(t) { return Math.sin(3*t); } },
                            { name: 't\u00B2', type: 'both', fn: function(t) { return t*t; } },
                            { name: 'sec(t)', type: 'vop', fn: function(t) { return 1/Math.cos(t); } },
                            { name: 'tan(t)', type: 'vop', fn: function(t) { return Math.tan(t); } },
                            { name: '1/t', type: 'vop', fn: function(t) { return t > 0.1 ? 1/t : NaN; } },
                            { name: 'ln(t)', type: 'vop', fn: function(t) { return t > 0.01 ? Math.log(t) : NaN; } }
                        ];

                        VizEngine.createSlider(controls, 'Forcing function', 0, 6, 0, 1, function(v) {
                            selected = Math.round(v);
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var f = forcings[selected];

                            viz.screenText('g(t) = ' + f.name, viz.width / 2, 25, viz.colors.white, 16);

                            // Method applicability
                            var ucColor = f.type === 'both' ? viz.colors.green : viz.colors.red;
                            var vpColor = viz.colors.green;

                            var boxY = 55;
                            ctx.fillStyle = ucColor + '33';
                            ctx.fillRect(40, boxY, 230, 35);
                            ctx.fillStyle = ucColor;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'middle';
                            ctx.fillText('Undetermined Coeff: ' + (f.type === 'both' ? 'YES' : 'NO'), 155, boxY + 17);

                            ctx.fillStyle = vpColor + '33';
                            ctx.fillRect(290, boxY, 230, 35);
                            ctx.fillStyle = vpColor;
                            ctx.fillText('Variation of Param: YES', 405, boxY + 17);

                            // Plot the forcing function
                            var plotEngine = new VizEngine(body.querySelector('canvas') ? { appendChild: function(){} } : body, {});
                            // We reuse the same canvas
                            var plotOriginX = 60;
                            var plotOriginY = 270;
                            var plotScale = 35;
                            var xMin = -0.5;
                            var xMax = 4;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var gx = 0; gx <= 4; gx++) {
                                var sx = plotOriginX + gx * plotScale;
                                ctx.beginPath(); ctx.moveTo(sx, 110); ctx.lineTo(sx, 360); ctx.stroke();
                            }
                            for (var gy = -3; gy <= 3; gy++) {
                                var sy = plotOriginY - gy * plotScale;
                                if (sy > 110 && sy < 360) {
                                    ctx.beginPath(); ctx.moveTo(30, sy); ctx.lineTo(530, sy); ctx.stroke();
                                }
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(30, plotOriginY); ctx.lineTo(530, plotOriginY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotOriginX, 110); ctx.lineTo(plotOriginX, 360); ctx.stroke();

                            // Plot g(t)
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 300; i++) {
                                var t = xMin + (xMax - xMin) * i / 300;
                                var val = f.fn(t);
                                if (!isFinite(val) || Math.abs(val) > 8) { started = false; continue; }
                                var px = plotOriginX + t * plotScale;
                                var py = plotOriginY - val * plotScale;
                                if (py < 110 || py > 360) { started = false; continue; }
                                if (!started) { ctx.moveTo(px, py); started = true; }
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var lx = 0; lx <= 4; lx++) {
                                ctx.fillText(lx, plotOriginX + lx * plotScale, plotOriginY + 4);
                            }
                            ctx.textAlign = 'right';
                            ctx.textBaseline = 'middle';
                            for (var ly = -2; ly <= 2; ly++) {
                                if (ly === 0) continue;
                                var syy = plotOriginY - ly * plotScale;
                                if (syy > 115 && syy < 355) ctx.fillText(ly, plotOriginX - 6, syy);
                            }

                            viz.screenText('g(t)', 510, plotOriginY - 15, viz.colors.orange, 12);
                            viz.screenText('t', 510, plotOriginY + 12, viz.colors.text, 10);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use variation of parameters to solve \\(y\'\' + y = \\csc t\\), \\(0 < t < \\pi\\).',
                    hint: 'With \\(y_1 = \\cos t\\), \\(y_2 = \\sin t\\), \\(W = 1\\): \\(u_1\' = -\\sin t \\cdot \\csc t = -1\\), \\(u_2\' = \\cos t \\cdot \\csc t = \\cot t\\).',
                    solution: '\\(u_1 = -t\\), \\(u_2 = \\ln|\\sin t|\\). So \\(y_p = -t \\cos t + \\sin t \\ln|\\sin t|\\). General solution: \\(y = c_1 \\cos t + c_2 \\sin t - t \\cos t + \\sin t \\ln|\\sin t|\\).'
                },
                {
                    question: 'Use variation of parameters to find a particular solution of \\(y\'\' - 2y\' + y = \\frac{e^t}{t}\\), \\(t > 0\\).',
                    hint: 'The homogeneous solutions are \\(y_1 = e^t\\) and \\(y_2 = te^t\\) (repeated root \\(r = 1\\)). Compute \\(W\\) first.',
                    solution: '\\(W = e^t \\cdot (e^t + te^t) - e^t \\cdot te^t = e^{2t}\\). Then \\(u_1\' = -te^t \\cdot \\frac{e^t}{t} / e^{2t} = -1\\), \\(u_2\' = e^t \\cdot \\frac{e^t}{t} / e^{2t} = 1/t\\). So \\(u_1 = -t\\), \\(u_2 = \\ln t\\). Therefore \\(y_p = -te^t + te^t \\ln t = te^t(\\ln t - 1)\\).'
                },
                {
                    question: 'For the Euler-Cauchy equation \\(t^2 y\'\' - 2ty\' + 2y = t^3\\) with \\(t > 0\\), use variation of parameters after dividing by \\(t^2\\). The homogeneous solutions are \\(y_1 = t\\) and \\(y_2 = t^2\\).',
                    hint: 'In standard form: \\(y\'\' - \\frac{2}{t}y\' + \\frac{2}{t^2}y = t\\). Compute \\(W = t \\cdot 2t - 1 \\cdot t^2 = t^2\\).',
                    solution: '\\(W = 2t^2 - t^2 = t^2\\). \\(u_1\' = -t^2 \\cdot t / t^2 = -t\\), \\(u_2\' = t \\cdot t / t^2 = 1\\). So \\(u_1 = -t^2/2\\), \\(u_2 = t\\). \\(y_p = (-t^2/2)t + t \\cdot t^2 = -t^3/2 + t^3 = t^3/2\\). Check: \\(y_p = t^3/2\\), \\(y_p\' = 3t^2/2\\), \\(y_p\'\' = 3t\\). Then \\(t^2(3t) - 2t(3t^2/2) + 2(t^3/2) = 3t^3 - 3t^3 + t^3 = t^3\\). \\(\\checkmark\\)'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Green's Function and Impulse Response
        // ================================================================
        {
            id: 'sec-green',
            title: 'Green\'s Function',
            content: `
<h2>Green's Function and the Impulse Response</h2>

<div class="env-block intuition">
    <div class="env-title">Superposition of Impulses</div>
    <div class="env-body">
        <p>Think of the forcing function \\(g(t)\\) as a continuous stream of tiny "impulses." Each impulse at time \\(s\\) has strength \\(g(s)\\,ds\\). If we know the system's response to a single unit impulse at time \\(s\\), we can superpose (integrate) all these responses to get the full solution. This impulse response is the <strong>Green's function</strong>.</p>
    </div>
</div>

<h3>The Green's Function Formula</h3>

<p>The variation of parameters formula can be rewritten in a beautiful integral form. For the equation \\(y'' + p(t)\\,y' + q(t)\\,y = g(t)\\) with initial conditions \\(y(t_0) = 0\\), \\(y'(t_0) = 0\\):</p>

\\[y(t) = \\int_{t_0}^{t} G(t, s)\\,g(s)\\,ds\\]

<p>where the <strong>Green's function</strong> is</p>

\\[\\boxed{G(t, s) = \\frac{y_1(s)\\,y_2(t) - y_2(s)\\,y_1(t)}{W(s)}}\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 7.3 (Green's Function Representation)</div>
    <div class="env-body">
        <p>For the initial value problem \\(y'' + p(t)\\,y' + q(t)\\,y = g(t)\\), \\(y(t_0) = 0\\), \\(y'(t_0) = 0\\), the solution is</p>
        \\[y(t) = \\int_{t_0}^{t} G(t,s)\\,g(s)\\,ds\\]
        <p>where \\(G(t,s)\\) satisfies: (i) as a function of \\(t\\), \\(G\\) solves the homogeneous equation for \\(t > s\\); (ii) \\(G(s,s) = 0\\) and \\(\\frac{\\partial G}{\\partial t}(s,s) = 1\\).</p>
    </div>
</div>

<h3>Constant Coefficients: Impulse Response</h3>

<p>For constant-coefficient equations \\(y'' + ay' + by = g(t)\\), the Green's function depends only on \\(t - s\\):</p>

\\[G(t,s) = h(t - s)\\]

<p>where \\(h(\\tau)\\) is the <strong>impulse response function</strong>, the solution to \\(h'' + ah' + bh = 0\\) with \\(h(0) = 0\\), \\(h'(0) = 1\\). The solution becomes a <strong>convolution</strong>:</p>

\\[y(t) = \\int_{t_0}^{t} h(t - s)\\,g(s)\\,ds = (h * g)(t).\\]

<div class="env-block example">
    <div class="env-title">Example: Impulse Response of \\(y'' + y = g(t)\\)</div>
    <div class="env-body">
        <p>The impulse response solves \\(h'' + h = 0\\), \\(h(0) = 0\\), \\(h'(0) = 1\\). So \\(h(\\tau) = \\sin \\tau\\).</p>
        <p>For \\(g(t) = \\sec t\\), the solution is \\(y(t) = \\int_0^t \\sin(t-s)\\,\\sec s\\,ds\\). Expanding \\(\\sin(t-s) = \\sin t \\cos s - \\cos t \\sin s\\) and integrating recovers \\(y_p = t \\sin t + \\cos t \\ln|\\cos t|\\).</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Convolution)</div>
    <div class="env-body">
        <p>The <strong>convolution</strong> of two functions \\(f\\) and \\(g\\) on \\([0, \\infty)\\) is</p>
        \\[(f * g)(t) = \\int_0^t f(t - s)\\,g(s)\\,ds.\\]
        <p>Convolution is commutative: \\(f * g = g * f\\). We will see in Chapter 10 that the Laplace transform turns convolution into multiplication.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-green-function"></div>
<div class="viz-placeholder" data-viz="viz-convolution"></div>
`,
            visualizations: [
                {
                    id: 'viz-green-function',
                    title: 'Green\'s Function: Impulse Response',
                    description: 'The Green\'s function \\(G(t,s)\\) is the system\'s response at time \\(t\\) to a unit impulse applied at time \\(s\\). Drag \\(s\\) to move the impulse location and watch how the response changes. Shown for \\(y\'\' + y = \\delta(t-s)\\) where \\(h(\\tau) = \\sin \\tau\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 260, scale: 35
                        });

                        var sVal = 2.0;

                        VizEngine.createSlider(controls, 's (impulse time)', 0, 8, sVal, 0.1, function(v) {
                            sVal = v;
                        });

                        // h(tau) = sin(tau) for y'' + y = 0, h(0)=0, h'(0)=1
                        function h(tau) { return tau >= 0 ? Math.sin(tau) : 0; }

                        var xMin = -0.5;
                        var xMax = 12;

                        viz.animate(function(time) {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Draw the impulse at s
                            var arrowX = sVal;
                            var arrowBaseY = 0;
                            var arrowTipY = 2.5;
                            viz.drawSegment(arrowX, arrowBaseY, arrowX, arrowTipY, viz.colors.red, 3);
                            var ctx = viz.ctx;
                            var tipScreen = viz.toScreen(arrowX, arrowTipY);
                            ctx.fillStyle = viz.colors.red;
                            ctx.beginPath();
                            ctx.moveTo(tipScreen[0], tipScreen[1]);
                            ctx.lineTo(tipScreen[0] - 6, tipScreen[1] + 10);
                            ctx.lineTo(tipScreen[0] + 6, tipScreen[1] + 10);
                            ctx.closePath();
                            ctx.fill();
                            viz.drawText('\u03B4(t-s)', sVal, arrowTipY + 0.4, viz.colors.red, 12);

                            // Draw G(t,s) = sin(t-s) for t >= s
                            viz.drawFunction(function(t) { return h(t - sVal); }, xMin, xMax, viz.colors.orange, 2.5);

                            // Shade the response region
                            viz.shadeBetween(
                                function(t) { return h(t - sVal); },
                                function() { return 0; },
                                sVal, Math.min(xMax, sVal + 6.28), viz.colors.orange + '22'
                            );

                            // Labels
                            viz.screenText('Impulse at s = ' + sVal.toFixed(1), viz.width / 2, 15, viz.colors.white, 13);
                            viz.screenText('G(t, s) = sin(t - s) for t \u2265 s', viz.width / 2, 35, viz.colors.orange, 12);
                            viz.screenText('s', sVal, -0.5, viz.colors.red, 12);
                        });
                        return viz;
                    }
                },
                {
                    id: 'viz-convolution',
                    title: 'Solution as Convolution',
                    description: 'The total solution is a sum (integral) of shifted impulse responses, weighted by the forcing \\(g(s)\\). Watch how the convolution integral \\(y(t) = \\int_0^t h(t-s)\\,g(s)\\,ds\\) builds up the solution.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 260, scale: 30
                        });

                        var tProbe = 3.0;
                        var nImpulses = 8;

                        VizEngine.createSlider(controls, 't (evaluate at)', 0.5, 8, tProbe, 0.1, function(v) {
                            tProbe = v;
                        });
                        VizEngine.createSlider(controls, 'Impulses shown', 2, 20, nImpulses, 1, function(v) {
                            nImpulses = Math.round(v);
                        });

                        function h(tau) { return tau >= 0 ? Math.sin(tau) : 0; }
                        // g(t) = t for simplicity
                        function g(t) { return t >= 0 ? 0.5 * t : 0; }

                        // Exact convolution for g(t) = 0.5t with h = sin: y = 0.5(t - sin t)
                        function yExact(t) { return t >= 0 ? 0.5 * (t - Math.sin(t)) : 0; }

                        var xMin = -0.5;
                        var xMax = 10;

                        viz.animate(function(time) {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Draw g(t)
                            viz.drawFunction(g, xMin, xMax, viz.colors.teal, 1.5);

                            // Draw individual impulse responses
                            var ds = tProbe / nImpulses;
                            for (var i = 0; i < nImpulses; i++) {
                                var s = (i + 0.5) * ds;
                                var weight = g(s) * ds;
                                var col = viz.colors.orange + '44';
                                viz.drawFunction(function(t) {
                                    var resp = h(t - s) * weight;
                                    return Math.abs(resp) < 0.001 ? NaN : resp;
                                }.bind(null), s, xMax, col, 1);
                            }

                            // Draw the exact convolution solution
                            viz.drawFunction(yExact, 0, xMax, viz.colors.orange, 2.5);

                            // Mark t probe
                            viz.drawPoint(tProbe, yExact(tProbe), viz.colors.white, null, 5);
                            viz.drawSegment(tProbe, 0, tProbe, yExact(tProbe), viz.colors.white, 1, true);

                            viz.screenText('g(t) = t/2', 400, 100, viz.colors.teal, 11);
                            viz.screenText('y(t) = (h*g)(t)', 400, 120, viz.colors.orange, 11);
                            viz.screenText('y(' + tProbe.toFixed(1) + ') = ' + yExact(tProbe).toFixed(3), viz.width / 2, 15, viz.colors.white, 13);
                            viz.screenText('Showing ' + nImpulses + ' discrete impulse contributions', viz.width / 2, 35, viz.colors.text, 11);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the impulse response \\(h(\\tau)\\) for the equation \\(y\'\' + 4y = g(t)\\). Then write the solution as a convolution integral.',
                    hint: 'Solve \\(h\'\' + 4h = 0\\) with \\(h(0) = 0\\), \\(h\'(0) = 1\\).',
                    solution: 'The general homogeneous solution is \\(h(\\tau) = A\\cos 2\\tau + B\\sin 2\\tau\\). From \\(h(0) = 0\\): \\(A = 0\\). From \\(h\'(0) = 2B = 1\\): \\(B = 1/2\\). So \\(h(\\tau) = \\frac{1}{2}\\sin 2\\tau\\). The solution is \\(y(t) = \\frac{1}{2}\\int_0^t \\sin 2(t-s)\\,g(s)\\,ds\\).'
                },
                {
                    question: 'Show that the Green\'s function \\(G(t,s)\\) for \\(y\'\' + y = g(t)\\) satisfies \\(G(s,s) = 0\\) and \\(\\partial_t G(s,s) = 1\\).',
                    hint: '\\(G(t,s) = \\sin(t-s)\\) for \\(t \\geq s\\). Evaluate at \\(t = s\\) and differentiate with respect to \\(t\\).',
                    solution: '\\(G(t,s) = \\sin(t-s)\\). At \\(t = s\\): \\(G(s,s) = \\sin(0) = 0\\). \\(\\partial_t G = \\cos(t-s)\\). At \\(t = s\\): \\(\\partial_t G(s,s) = \\cos(0) = 1\\). These conditions ensure the impulse response starts from rest and has unit velocity, matching the \\(\\delta\\)-function forcing.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge to Coming Topics
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Looking Ahead',
            content: `
<h2>Looking Ahead: Connections and Generalizations</h2>

<div class="env-block intuition">
    <div class="env-title">The Big Picture</div>
    <div class="env-body">
        <p>Variation of parameters is not just a trick for second-order ODEs. It is a window into deeper mathematical structures that appear throughout the course and beyond.</p>
    </div>
</div>

<h3>Connection to Laplace Transforms (Chapters 10-11)</h3>

<p>The convolution formula \\(y(t) = \\int_0^t h(t-s)\\,g(s)\\,ds\\) becomes even more powerful with Laplace transforms. The <strong>convolution theorem</strong> states that</p>

\\[\\mathcal{L}\\{f * g\\} = \\mathcal{L}\\{f\\} \\cdot \\mathcal{L}\\{g\\},\\]

<p>so convolution in the time domain becomes multiplication in the frequency domain. This means solving an ODE reduces to algebra:</p>

\\[Y(s) = H(s) \\cdot G(s)\\]

<p>where \\(H(s) = \\mathcal{L}\\{h\\}\\) is the <strong>transfer function</strong>. This is the foundation of signal processing and control theory.</p>

<h3>Connection to Linear Algebra (Chapters 12-14)</h3>

<p>For systems \\(\\mathbf{x}' = A\\mathbf{x} + \\mathbf{g}(t)\\), variation of parameters generalizes to</p>

\\[\\mathbf{x}_p(t) = \\Phi(t) \\int \\Phi^{-1}(s)\\,\\mathbf{g}(s)\\,ds\\]

<p>where \\(\\Phi(t)\\) is the <strong>fundamental matrix</strong>. The Wronskian becomes \\(\\det \\Phi\\), and Cramer's rule becomes matrix inversion.</p>

<h3>Connection to Green's Functions in PDEs</h3>

<p>The Green's function idea extends to partial differential equations. For the heat equation, wave equation, and Laplace's equation, the Green's function captures how an impulse propagates through the domain. This is one of the most important ideas in mathematical physics.</p>

<h3>What Comes Next</h3>

<p>With variation of parameters, we have completed our toolkit for solving second-order linear ODEs:</p>

<table style="width:100%; border-collapse:collapse; margin:1em 0;">
<tr style="border-bottom:2px solid #30363d;">
    <th style="text-align:left; padding:8px; color:var(--text-muted);">Method</th>
    <th style="text-align:left; padding:8px; color:var(--text-muted);">When to Use</th>
    <th style="text-align:left; padding:8px; color:var(--text-muted);">Advantages</th>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:8px;">Characteristic equation</td>
    <td style="padding:8px;">Homogeneous, constant coefficients</td>
    <td style="padding:8px;">Algebraic, always works</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:8px;">Undetermined coefficients</td>
    <td style="padding:8px;">Constant coeff, special \\(g(t)\\)</td>
    <td style="padding:8px;">Fast, systematic</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:8px;">Variation of parameters</td>
    <td style="padding:8px;">Any \\(g(t)\\), any coefficients</td>
    <td style="padding:8px;">Universal, conceptual</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:8px;">Power series (Ch 8-9)</td>
    <td style="padding:8px;">Variable coefficients</td>
    <td style="padding:8px;">Works near singular points</td>
</tr>
<tr>
    <td style="padding:8px;">Laplace transforms (Ch 10-11)</td>
    <td style="padding:8px;">Discontinuous/impulsive forcing</td>
    <td style="padding:8px;">Handles ICs automatically</td>
</tr>
</table>

<p>In Chapter 8, we turn to <strong>power series solutions</strong>, which allow us to solve ODEs with variable coefficients (like Bessel's equation, Legendre's equation, and Airy's equation) that none of the methods above can handle in closed form.</p>

<div class="env-block remark">
    <div class="env-title">The Hierarchy of Methods</div>
    <div class="env-body">
        <p>A good rule of thumb: use the simplest method that works. Undetermined coefficients before variation of parameters, variation of parameters before series solutions, series solutions before numerical methods. Each step up in generality costs computation time but gains applicability.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Verify that for \\(y\'\' + \\omega^2 y = g(t)\\), the impulse response is \\(h(\\tau) = \\frac{1}{\\omega}\\sin(\\omega\\tau)\\) and the particular solution is \\(y_p(t) = \\frac{1}{\\omega}\\int_0^t \\sin\\omega(t-s)\\,g(s)\\,ds\\).',
                    hint: 'Solve \\(h\'\' + \\omega^2 h = 0\\), \\(h(0) = 0\\), \\(h\'(0) = 1\\).',
                    solution: '\\(h(\\tau) = A\\cos\\omega\\tau + B\\sin\\omega\\tau\\). \\(h(0) = A = 0\\). \\(h\'(0) = B\\omega = 1\\), so \\(B = 1/\\omega\\). Thus \\(h(\\tau) = \\frac{\\sin\\omega\\tau}{\\omega}\\) and \\(y_p(t) = \\int_0^t h(t-s)\\,g(s)\\,ds = \\frac{1}{\\omega}\\int_0^t \\sin\\omega(t-s)\\,g(s)\\,ds\\). \\(\\checkmark\\)'
                },
                {
                    question: 'For the system \\(\\mathbf{x}\' = A\\mathbf{x} + \\mathbf{g}(t)\\) where \\(A = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}\\), the fundamental matrix is \\(\\Phi(t) = \\begin{pmatrix} \\cos t & \\sin t \\\\ -\\sin t & \\cos t \\end{pmatrix}\\). Show that \\(\\det \\Phi = 1\\) and relate this to the Wronskian.',
                    hint: 'Compute the determinant directly. Then note that the columns of \\(\\Phi\\) are the solution vectors corresponding to \\(y_1 = \\cos t\\) and \\(y_2 = \\sin t\\).',
                    solution: '\\(\\det \\Phi = \\cos t \\cdot \\cos t - \\sin t \\cdot (-\\sin t) = \\cos^2 t + \\sin^2 t = 1\\). The first column of \\(\\Phi\\) is \\((y_1, y_1\')^T = (\\cos t, -\\sin t)^T\\) and the second is \\((y_2, y_2\')^T = (\\sin t, \\cos t)^T\\). So \\(\\det \\Phi = y_1 y_2\' - y_2 y_1\' = W(y_1, y_2) = 1\\). The Wronskian is exactly the determinant of the fundamental matrix.'
                }
            ]
        }
    ]
});
