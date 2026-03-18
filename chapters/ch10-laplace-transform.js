window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch10',
    number: 10,
    title: 'The Laplace Transform',
    subtitle: 'Turning differential equations into algebra',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why the Laplace Transform?</h2>

<div class="env-block intuition">
    <div class="env-title">The Core Idea</div>
    <div class="env-body">
        <p>Solving a differential equation directly means working with derivatives, which can be messy. The Laplace transform converts derivatives into polynomial multiplication: a differential equation in \\(t\\) becomes an algebraic equation in \\(s\\). Solve the algebra, then convert back. It is the same strategy as using logarithms to turn multiplication into addition, or using Fourier transforms to turn convolutions into products.</p>
    </div>
</div>

<p>Throughout Chapters 4--7, we solved linear ODEs with constant coefficients by guessing solution forms (characteristic equations, undetermined coefficients, variation of parameters). These methods work beautifully for homogeneous equations and simple forcing terms. But they struggle with:</p>

<ul>
    <li><strong>Discontinuous forcing:</strong> A switch flipped at \\(t = 5\\), or a square wave input. Undetermined coefficients has no "guess" for a step function.</li>
    <li><strong>Impulsive forcing:</strong> A hammer strike at a single instant (the Dirac delta). Classical methods cannot even write this as a function.</li>
    <li><strong>Initial value problems directly:</strong> With the characteristic equation approach, we find the general solution first, then impose initial conditions. The Laplace transform incorporates initial conditions from the start.</li>
</ul>

<p>The Laplace transform provides a systematic, almost mechanical, method: transform the ODE, solve the resulting algebraic equation for the transform of the unknown, then invert to recover the solution. No guessing, no case-splitting.</p>

<h3>The Transform Pipeline</h3>

<p>The strategy has three steps:</p>

<ol>
    <li><strong>Transform:</strong> Apply \\(\\mathcal{L}\\) to both sides of the ODE. Derivatives become polynomials in \\(s\\), and initial conditions appear automatically.</li>
    <li><strong>Solve:</strong> The transformed equation is algebraic in \\(s\\). Solve for \\(Y(s) = \\mathcal{L}\\{y\\}(s)\\).</li>
    <li><strong>Invert:</strong> Recover \\(y(t)\\) from \\(Y(s)\\) using a table of transforms and partial fractions.</li>
</ol>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>Pierre-Simon Laplace introduced a version of this transform in the 1780s while studying probability generating functions. Oliver Heaviside independently developed an operational calculus in the 1890s to solve telegraph equations, though his methods lacked rigorous justification at the time. The modern treatment, connecting Laplace's integral transform with Heaviside's operational rules, was established by Bromwich, Carson, and Doetsch in the early 20th century.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-ode-pipeline"></div>
`,
            visualizations: [
                {
                    id: 'viz-ode-pipeline',
                    title: 'The Laplace Transform Pipeline',
                    description: 'Watch the three-step process: transform the ODE into algebra, solve, and invert back. Click "Step" to advance through the pipeline for a sample IVP.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var step = 0;
                        var maxStep = 4;

                        VizEngine.createButton(controls, 'Step', function() {
                            step = (step + 1) % (maxStep + 1);
                            draw();
                        });
                        VizEngine.createButton(controls, 'Reset', function() {
                            step = 0;
                            draw();
                        });

                        var stages = [
                            { label: "ODE + IC", eq: "y'' + 3y' + 2y = e^{-t},  y(0)=1, y'(0)=0", color: viz.colors.blue },
                            { label: "Apply L", eq: "s\u00b2Y - s - 0 + 3(sY - 1) + 2Y = 1/(s+1)", color: viz.colors.teal },
                            { label: "Algebra", eq: "Y(s) = (s\u00b2 + 4s + 4) / [(s+1)(s+1)(s+2)]", color: viz.colors.orange },
                            { label: "Partial Fractions", eq: "Y = 1/(s+1) + t\u00b7e^{-t} via table", color: viz.colors.purple },
                            { label: "Solution", eq: "y(t) = (1 + t)e^{-t}", color: viz.colors.green }
                        ];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('The Laplace Transform Pipeline', viz.width / 2, 22, viz.colors.white, 16);

                            // Draw pipeline boxes
                            var boxW = 460;
                            var boxH = 44;
                            var startX = (viz.width - boxW) / 2;
                            var startY = 55;
                            var gap = 58;

                            for (var i = 0; i <= maxStep; i++) {
                                var yy = startY + i * gap;
                                var active = (i <= step);
                                var current = (i === step);

                                // Box
                                ctx.strokeStyle = active ? stages[i].color : viz.colors.grid;
                                ctx.lineWidth = current ? 2.5 : 1;
                                ctx.fillStyle = active ? stages[i].color + '18' : 'transparent';
                                ctx.beginPath();
                                ctx.roundRect(startX, yy, boxW, boxH, 8);
                                ctx.fill();
                                ctx.stroke();

                                // Stage label
                                ctx.fillStyle = active ? stages[i].color : viz.colors.text + '55';
                                ctx.font = 'bold 12px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.textBaseline = 'middle';
                                ctx.fillText(stages[i].label, startX + 12, yy + boxH / 2);

                                // Equation text
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillStyle = active ? viz.colors.white : viz.colors.text + '44';
                                ctx.fillText(stages[i].eq, viz.width / 2 + 30, yy + boxH / 2);

                                // Arrow between boxes
                                if (i < maxStep) {
                                    var arrowY = yy + boxH + 4;
                                    var arrowBot = arrowY + gap - boxH - 8;
                                    ctx.strokeStyle = (i < step) ? stages[i].color + '88' : viz.colors.grid;
                                    ctx.lineWidth = 1.5;
                                    ctx.beginPath();
                                    ctx.moveTo(viz.width / 2, arrowY);
                                    ctx.lineTo(viz.width / 2, arrowBot);
                                    ctx.stroke();
                                    // arrowhead
                                    if (i < step) {
                                        ctx.fillStyle = stages[i].color + '88';
                                        ctx.beginPath();
                                        ctx.moveTo(viz.width / 2, arrowBot + 4);
                                        ctx.lineTo(viz.width / 2 - 5, arrowBot - 4);
                                        ctx.lineTo(viz.width / 2 + 5, arrowBot - 4);
                                        ctx.closePath();
                                        ctx.fill();
                                    }
                                }
                            }

                            // Status text
                            var statusLabels = [
                                'Start with the IVP in the time domain',
                                'Apply Laplace transform to both sides',
                                'Rearrange into Y(s) = ...',
                                'Decompose using partial fractions',
                                'Invert each term using the transform table'
                            ];
                            viz.screenText(statusLabels[step], viz.width / 2, viz.height - 20, stages[step].color, 13);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Definition
        // ================================================================
        {
            id: 'sec-definition',
            title: 'Definition & First Examples',
            content: `
<h2>The Laplace Transform: Definition</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Laplace Transform)</div>
    <div class="env-body">
        <p>Let \\(f(t)\\) be defined for \\(t \\geq 0\\). The <strong>Laplace transform</strong> of \\(f\\) is the function</p>
        \\[F(s) = \\mathcal{L}\\{f\\}(s) = \\int_0^\\infty e^{-st} f(t)\\, dt,\\]
        <p>defined for all \\(s\\) for which this improper integral converges.</p>
    </div>
</div>

<p>The variable \\(s\\) is typically real (or complex), and \\(t\\) represents time. The transform converts a time-domain function \\(f(t)\\) into a frequency-domain function \\(F(s)\\). The exponential kernel \\(e^{-st}\\) acts as a "weighting" or "dampening" factor: for large \\(s\\), only behavior near \\(t = 0\\) matters.</p>

<h3>Computing Transforms from the Definition</h3>

<div class="env-block example">
    <div class="env-title">Example: \\(\\mathcal{L}\\{1\\}\\)</div>
    <div class="env-body">
        <p>For \\(f(t) = 1\\):</p>
        \\[\\mathcal{L}\\{1\\} = \\int_0^\\infty e^{-st}\\, dt = \\left[-\\frac{e^{-st}}{s}\\right]_0^\\infty = \\frac{1}{s}, \\quad s > 0.\\]
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: \\(\\mathcal{L}\\{e^{at}\\}\\)</div>
    <div class="env-body">
        <p>For \\(f(t) = e^{at}\\):</p>
        \\[\\mathcal{L}\\{e^{at}\\} = \\int_0^\\infty e^{-st} e^{at}\\, dt = \\int_0^\\infty e^{-(s-a)t}\\, dt = \\frac{1}{s - a}, \\quad s > a.\\]
        <p>The integral converges only when the effective exponent \\(s - a > 0\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: \\(\\mathcal{L}\\{t^n\\}\\)</div>
    <div class="env-body">
        <p>By integrating by parts \\(n\\) times (or using the substitution \\(u = st\\)):</p>
        \\[\\mathcal{L}\\{t^n\\} = \\frac{n!}{s^{n+1}}, \\quad s > 0.\\]
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: \\(\\mathcal{L}\\{\\sin(\\omega t)\\}\\)</div>
    <div class="env-body">
        <p>Two integrations by parts (or writing \\(\\sin(\\omega t) = \\text{Im}(e^{i\\omega t})\\) and using the exponential formula) give:</p>
        \\[\\mathcal{L}\\{\\sin(\\omega t)\\} = \\frac{\\omega}{s^2 + \\omega^2}, \\quad s > 0.\\]
    </div>
</div>

<h3>Existence: Exponential Order</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Exponential Order)</div>
    <div class="env-body">
        <p>A function \\(f(t)\\) is of <strong>exponential order</strong> \\(c\\) if there exist constants \\(M > 0\\) and \\(T \\geq 0\\) such that</p>
        \\[|f(t)| \\leq M e^{ct} \\quad \\text{for all } t \\geq T.\\]
        <p>Informally, \\(f\\) does not grow faster than some exponential.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.1 (Existence of the Laplace Transform)</div>
    <div class="env-body">
        <p>If \\(f\\) is piecewise continuous on \\([0, \\infty)\\) and of exponential order \\(c\\), then \\(\\mathcal{L}\\{f\\}(s)\\) exists for all \\(s > c\\) and satisfies</p>
        \\[|F(s)| \\leq \\frac{M}{s - c} \\quad \\text{for } s > c.\\]
        <p>In particular, \\(\\lim_{s \\to \\infty} F(s) = 0\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Functions without a Laplace Transform</div>
    <div class="env-body">
        <p>The function \\(f(t) = e^{t^2}\\) grows faster than any exponential and has no Laplace transform. Functions like \\(1/t\\) fail piecewise continuity at \\(t = 0\\). In practice, nearly all functions arising in ODE applications satisfy the conditions of Theorem 10.1.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-laplace-integral"></div>
`,
            visualizations: [
                {
                    id: 'viz-laplace-integral',
                    title: 'The Laplace Integral: Animated Integrand',
                    description: 'See how the integrand \\(e^{-st}f(t)\\) behaves for different values of \\(s\\). The shaded area is \\(F(s)\\). Increase \\(s\\) to see the exponential damping kill the integrand faster.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 280, scale: 50
                        });

                        var sVal = 1.0;
                        var funcChoice = 0; // 0: sin(2t), 1: t, 2: e^t
                        var funcNames = ['sin(2t)', 't', 'exp(0.5t)'];

                        VizEngine.createSlider(controls, 's', 0.2, 5, sVal, 0.1, function(v) {
                            sVal = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'sin(2t)', function() { funcChoice = 0; draw(); });
                        VizEngine.createButton(controls, 't', function() { funcChoice = 1; draw(); });
                        VizEngine.createButton(controls, 'exp(0.5t)', function() { funcChoice = 2; draw(); });

                        function f(t) {
                            if (funcChoice === 0) return Math.sin(2 * t);
                            if (funcChoice === 1) return t;
                            return Math.exp(0.5 * t);
                        }

                        function integrand(t) {
                            return Math.exp(-sVal * t) * f(t);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;

                            // Shade the integral area
                            var tMax = 8;
                            var steps = 300;
                            ctx.fillStyle = viz.colors.teal + '33';
                            ctx.beginPath();
                            var sx0 = viz.toScreen(0, 0);
                            ctx.moveTo(sx0[0], sx0[1]);
                            for (var i = 0; i <= steps; i++) {
                                var t = tMax * i / steps;
                                var val = integrand(t);
                                if (!isFinite(val) || Math.abs(val) > 20) break;
                                var sp = viz.toScreen(t, val);
                                ctx.lineTo(sp[0], sp[1]);
                            }
                            // close back to axis
                            var lastT = tMax * Math.min(i, steps) / steps;
                            var spEnd = viz.toScreen(lastT, 0);
                            ctx.lineTo(spEnd[0], spEnd[1]);
                            ctx.closePath();
                            ctx.fill();

                            // Draw f(t)
                            viz.drawFunction(f, 0, tMax, viz.colors.blue, 2, 300);

                            // Draw integrand e^{-st}f(t)
                            viz.drawFunction(integrand, 0, tMax, viz.colors.teal, 2.5, 300);

                            // Draw e^{-st} envelope
                            viz.drawFunction(function(t) { return Math.exp(-sVal * t); }, 0, tMax, viz.colors.orange + '88', 1, 200);
                            viz.drawFunction(function(t) { return -Math.exp(-sVal * t); }, 0, tMax, viz.colors.orange + '44', 1, 200);

                            // Numerical integral estimate
                            var integral = 0;
                            var dt = 0.01;
                            for (var t = 0; t < 30; t += dt) {
                                var v = integrand(t);
                                if (!isFinite(v)) break;
                                integral += v * dt;
                            }

                            // Labels
                            viz.screenText('f(t) = ' + funcNames[funcChoice], viz.width - 100, 30, viz.colors.blue, 13);
                            viz.screenText('e^{-st}f(t)', viz.width - 100, 50, viz.colors.teal, 13);
                            viz.screenText('F(' + sVal.toFixed(1) + ') \u2248 ' + integral.toFixed(3), viz.width / 2, 20, viz.colors.white, 14);

                            // Axis labels
                            viz.screenText('t', viz.width - 15, viz.originY + 4, viz.colors.text, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute \\(\\mathcal{L}\\{t\\, e^{2t}\\}\\) directly from the definition.',
                    hint: 'Write out the integral \\(\\int_0^\\infty e^{-st} \\cdot t \\, e^{2t}\\, dt = \\int_0^\\infty t \\, e^{-(s-2)t}\\, dt\\) and integrate by parts once.',
                    solution: '\\(\\int_0^\\infty t \\, e^{-(s-2)t}\\, dt\\). Let \\(u = t\\), \\(dv = e^{-(s-2)t}dt\\). Then \\(du = dt\\), \\(v = -\\frac{1}{s-2}e^{-(s-2)t}\\). The boundary term vanishes for \\(s > 2\\), and the remaining integral gives \\(\\frac{1}{(s-2)^2}\\). So \\(\\mathcal{L}\\{te^{2t}\\} = \\frac{1}{(s-2)^2}\\) for \\(s > 2\\).'
                },
                {
                    question: 'Show that \\(\\mathcal{L}\\{\\cos(\\omega t)\\} = \\frac{s}{s^2 + \\omega^2}\\) by writing \\(\\cos(\\omega t) = \\text{Re}(e^{i\\omega t})\\) and using the exponential transform.',
                    hint: 'Compute \\(\\mathcal{L}\\{e^{i\\omega t}\\} = \\frac{1}{s - i\\omega}\\) and take the real part.',
                    solution: '\\(\\mathcal{L}\\{e^{i\\omega t}\\} = \\frac{1}{s - i\\omega} = \\frac{s + i\\omega}{s^2 + \\omega^2}\\). Taking the real part: \\(\\mathcal{L}\\{\\cos(\\omega t)\\} = \\text{Re}\\left(\\frac{s + i\\omega}{s^2 + \\omega^2}\\right) = \\frac{s}{s^2 + \\omega^2}\\). Taking the imaginary part recovers \\(\\mathcal{L}\\{\\sin(\\omega t)\\} = \\frac{\\omega}{s^2 + \\omega^2}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Transform Table
        // ================================================================
        {
            id: 'sec-table',
            title: 'Table of Transforms',
            content: `
<h2>The Transform Table</h2>

<p>In practice, we rarely compute Laplace transforms from the definition. Instead, we build a table of known transforms and use properties (linearity, shifting, differentiation) to handle new functions. The table below collects the essential transforms.</p>

<div class="env-block definition">
    <div class="env-title">Standard Laplace Transform Table</div>
    <div class="env-body">
        <table style="width:100%; border-collapse:collapse; margin:12px 0; font-size:0.9em;">
            <tr style="border-bottom:2px solid var(--border-default);">
                <th style="padding:8px; text-align:center;">\\(f(t)\\)</th>
                <th style="padding:8px; text-align:center;">\\(F(s) = \\mathcal{L}\\{f\\}(s)\\)</th>
                <th style="padding:8px; text-align:center;">Domain</th>
            </tr>
            <tr style="border-bottom:1px solid var(--border-subtle);">
                <td style="padding:6px; text-align:center;">\\(1\\)</td>
                <td style="padding:6px; text-align:center;">\\(\\dfrac{1}{s}\\)</td>
                <td style="padding:6px; text-align:center;">\\(s > 0\\)</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border-subtle);">
                <td style="padding:6px; text-align:center;">\\(t^n\\)</td>
                <td style="padding:6px; text-align:center;">\\(\\dfrac{n!}{s^{n+1}}\\)</td>
                <td style="padding:6px; text-align:center;">\\(s > 0\\)</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border-subtle);">
                <td style="padding:6px; text-align:center;">\\(e^{at}\\)</td>
                <td style="padding:6px; text-align:center;">\\(\\dfrac{1}{s - a}\\)</td>
                <td style="padding:6px; text-align:center;">\\(s > a\\)</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border-subtle);">
                <td style="padding:6px; text-align:center;">\\(t^n e^{at}\\)</td>
                <td style="padding:6px; text-align:center;">\\(\\dfrac{n!}{(s-a)^{n+1}}\\)</td>
                <td style="padding:6px; text-align:center;">\\(s > a\\)</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border-subtle);">
                <td style="padding:6px; text-align:center;">\\(\\sin(\\omega t)\\)</td>
                <td style="padding:6px; text-align:center;">\\(\\dfrac{\\omega}{s^2 + \\omega^2}\\)</td>
                <td style="padding:6px; text-align:center;">\\(s > 0\\)</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border-subtle);">
                <td style="padding:6px; text-align:center;">\\(\\cos(\\omega t)\\)</td>
                <td style="padding:6px; text-align:center;">\\(\\dfrac{s}{s^2 + \\omega^2}\\)</td>
                <td style="padding:6px; text-align:center;">\\(s > 0\\)</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border-subtle);">
                <td style="padding:6px; text-align:center;">\\(e^{at}\\sin(\\omega t)\\)</td>
                <td style="padding:6px; text-align:center;">\\(\\dfrac{\\omega}{(s-a)^2 + \\omega^2}\\)</td>
                <td style="padding:6px; text-align:center;">\\(s > a\\)</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border-subtle);">
                <td style="padding:6px; text-align:center;">\\(e^{at}\\cos(\\omega t)\\)</td>
                <td style="padding:6px; text-align:center;">\\(\\dfrac{s - a}{(s-a)^2 + \\omega^2}\\)</td>
                <td style="padding:6px; text-align:center;">\\(s > a\\)</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border-subtle);">
                <td style="padding:6px; text-align:center;">\\(u_c(t) = u(t - c)\\)</td>
                <td style="padding:6px; text-align:center;">\\(\\dfrac{e^{-cs}}{s}\\)</td>
                <td style="padding:6px; text-align:center;">\\(s > 0\\)</td>
            </tr>
            <tr>
                <td style="padding:6px; text-align:center;">\\(\\delta(t - c)\\)</td>
                <td style="padding:6px; text-align:center;">\\(e^{-cs}\\)</td>
                <td style="padding:6px; text-align:center;">all \\(s\\)</td>
            </tr>
        </table>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Reading the Table</div>
    <div class="env-body">
        <p>The table is used in both directions. <strong>Forward:</strong> given \\(f(t)\\), look up \\(F(s)\\). <strong>Inverse:</strong> given \\(F(s)\\), find which \\(f(t)\\) produces it. The "Domain" column tells you for which \\(s\\) the transform is valid. Most ODE applications only require the forward direction during the transform step and the inverse direction during the inversion step.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-transform-table"></div>
`,
            visualizations: [
                {
                    id: 'viz-transform-table',
                    title: 'Interactive Transform Table',
                    description: 'Click on a function to see both its time-domain graph \\(f(t)\\) and its transform \\(F(s)\\) plotted side by side.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var selected = 0;
                        var entries = [
                            { name: '1', ft: function(t) { return 1; }, Fs: function(s) { return 1/s; }, label: 'F(s) = 1/s' },
                            { name: 't', ft: function(t) { return t; }, Fs: function(s) { return 1/(s*s); }, label: 'F(s) = 1/s\u00b2' },
                            { name: 'e^t', ft: function(t) { return Math.exp(t); }, Fs: function(s) { return 1/(s-1); }, label: 'F(s) = 1/(s-1)' },
                            { name: 'sin(t)', ft: function(t) { return Math.sin(t); }, Fs: function(s) { return 1/(s*s+1); }, label: 'F(s) = 1/(s\u00b2+1)' },
                            { name: 'cos(t)', ft: function(t) { return Math.cos(t); }, Fs: function(s) { return s/(s*s+1); }, label: 'F(s) = s/(s\u00b2+1)' },
                            { name: 't\u00b2', ft: function(t) { return t*t; }, Fs: function(s) { return 2/(s*s*s); }, label: 'F(s) = 2/s\u00b3' },
                            { name: 'e^{-t}sin(2t)', ft: function(t) { return Math.exp(-t)*Math.sin(2*t); }, Fs: function(s) { return 2/((s+1)*(s+1)+4); }, label: 'F(s) = 2/((s+1)\u00b2+4)' }
                        ];

                        for (var i = 0; i < entries.length; i++) {
                            (function(idx) {
                                VizEngine.createButton(controls, entries[idx].name, function() {
                                    selected = idx;
                                    draw();
                                });
                            })(i);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var e = entries[selected];

                            // Left panel: f(t) in time domain
                            var lx = 30, ly = 40, lw = 240, lh = 300;
                            var rx = 300, ry = 40, rw = 240, rh = 300;

                            // Title
                            viz.screenText('f(t) = ' + e.name, lx + lw/2, 22, viz.colors.blue, 14);
                            viz.screenText(e.label, rx + rw/2, 22, viz.colors.teal, 14);

                            // Left axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(lx, ly + lh); ctx.lineTo(lx + lw, ly + lh); ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(lx, ly); ctx.lineTo(lx, ly + lh); ctx.stroke();

                            // Right axes
                            ctx.beginPath();
                            ctx.moveTo(rx, ry + rh); ctx.lineTo(rx + rw, ry + rh); ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(rx, ry); ctx.lineTo(rx, ry + rh); ctx.stroke();

                            // Plot f(t) for t in [0, 8]
                            var tMin = 0, tMax = 8;
                            var fvals = [];
                            var fMax = 0;
                            for (var i = 0; i <= 200; i++) {
                                var t = tMin + (tMax - tMin) * i / 200;
                                var v = e.ft(t);
                                if (isFinite(v)) { fvals.push({t:t, v:v}); fMax = Math.max(fMax, Math.abs(v)); }
                            }
                            if (fMax < 0.5) fMax = 1;

                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var started = false;
                            for (var j = 0; j < fvals.length; j++) {
                                var px = lx + (fvals[j].t - tMin) / (tMax - tMin) * lw;
                                var py = ly + lh/2 - (fvals[j].v / fMax) * (lh/2 - 10);
                                if (py < ly || py > ly + lh) { started = false; continue; }
                                if (!started) { ctx.moveTo(px, py); started = true; }
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Zero line for left
                            ctx.strokeStyle = viz.colors.axis + '44';
                            ctx.lineWidth = 0.5;
                            ctx.beginPath();
                            ctx.moveTo(lx, ly + lh/2);
                            ctx.lineTo(lx + lw, ly + lh/2);
                            ctx.stroke();

                            // Plot F(s) for s in [0.1, 6]
                            var sMin = 0.1, sMax = 6;
                            var Fvals = [];
                            var FMax = 0;
                            for (var i = 0; i <= 200; i++) {
                                var s = sMin + (sMax - sMin) * i / 200;
                                var v = e.Fs(s);
                                if (isFinite(v) && Math.abs(v) < 50) { Fvals.push({s:s, v:v}); FMax = Math.max(FMax, Math.abs(v)); }
                            }
                            if (FMax < 0.5) FMax = 1;

                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            started = false;
                            for (var j = 0; j < Fvals.length; j++) {
                                var px = rx + (Fvals[j].s - sMin) / (sMax - sMin) * rw;
                                var py = ry + rh/2 - (Fvals[j].v / FMax) * (rh/2 - 10);
                                if (py < ry || py > ry + rh) { started = false; continue; }
                                if (!started) { ctx.moveTo(px, py); started = true; }
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Zero line for right
                            ctx.strokeStyle = viz.colors.axis + '44';
                            ctx.lineWidth = 0.5;
                            ctx.beginPath();
                            ctx.moveTo(rx, ry + rh/2);
                            ctx.lineTo(rx + rw, ry + rh/2);
                            ctx.stroke();

                            // Axis labels
                            viz.screenText('t', lx + lw - 5, ly + lh + 15, viz.colors.text, 11);
                            viz.screenText('s', rx + rw - 5, ry + rh + 15, viz.colors.text, 11);

                            // Arrow between panels
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(lx + lw + 5, ly + lh/2);
                            ctx.lineTo(rx - 5, ry + rh/2);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.moveTo(rx - 5, ry + rh/2);
                            ctx.lineTo(rx - 14, ry + rh/2 - 5);
                            ctx.lineTo(rx - 14, ry + rh/2 + 5);
                            ctx.closePath();
                            ctx.fill();
                            viz.screenText('L', (lx + lw + rx) / 2, ly + lh/2 - 12, viz.colors.orange, 14);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Using the table, find \\(\\mathcal{L}\\{3t^2 - 5e^{-2t} + 7\\sin(3t)\\}\\).',
                    hint: 'Use linearity and look up each term individually.',
                    solution: 'By linearity: \\(\\mathcal{L}\\{3t^2\\} - 5\\mathcal{L}\\{e^{-2t}\\} + 7\\mathcal{L}\\{\\sin(3t)\\} = \\frac{3 \\cdot 2!}{s^3} - \\frac{5}{s+2} + \\frac{7 \\cdot 3}{s^2 + 9} = \\frac{6}{s^3} - \\frac{5}{s+2} + \\frac{21}{s^2+9}\\).'
                },
                {
                    question: 'Find the inverse Laplace transform: \\(\\mathcal{L}^{-1}\\left\\{\\frac{3}{s^4}\\right\\}\\).',
                    hint: 'The table says \\(\\mathcal{L}\\{t^n\\} = n!/s^{n+1}\\). Match the form.',
                    solution: '\\(\\frac{3}{s^4} = \\frac{3}{3!} \\cdot \\frac{3!}{s^4}\\). Since \\(\\mathcal{L}\\{t^3\\} = 3!/s^4 = 6/s^4\\), we get \\(\\mathcal{L}^{-1}\\{3/s^4\\} = \\frac{3}{6}t^3 = \\frac{t^3}{2}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Properties
        // ================================================================
        {
            id: 'sec-properties',
            title: 'Properties',
            content: `
<h2>Properties of the Laplace Transform</h2>

<p>The power of the Laplace transform comes from its interaction with the basic operations of calculus: addition, differentiation, shifting, and convolution.</p>

<h3>Linearity</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.2 (Linearity)</div>
    <div class="env-body">
        <p>For any constants \\(a, b\\) and functions \\(f, g\\):</p>
        \\[\\mathcal{L}\\{a\\,f + b\\,g\\} = a\\,\\mathcal{L}\\{f\\} + b\\,\\mathcal{L}\\{g\\}.\\]
    </div>
</div>

<h3>Differentiation in \\(t\\): The Key Property</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.3 (Transform of Derivatives)</div>
    <div class="env-body">
        <p>If \\(\\mathcal{L}\\{f\\} = F(s)\\), then:</p>
        \\[\\mathcal{L}\\{f'\\} = sF(s) - f(0),\\]
        \\[\\mathcal{L}\\{f''\\} = s^2 F(s) - sf(0) - f'(0),\\]
        <p>and in general:</p>
        \\[\\mathcal{L}\\{f^{(n)}\\} = s^n F(s) - s^{n-1}f(0) - s^{n-2}f'(0) - \\cdots - f^{(n-1)}(0).\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (First Derivative)</div>
    <div class="env-body">
        <p>By integration by parts with \\(u = e^{-st}\\), \\(dv = f'(t)\\,dt\\):</p>
        \\[\\mathcal{L}\\{f'\\} = \\int_0^\\infty e^{-st} f'(t)\\, dt = \\left[e^{-st}f(t)\\right]_0^\\infty + s\\int_0^\\infty e^{-st} f(t)\\, dt = -f(0) + sF(s).\\]
        <p>The boundary term at \\(\\infty\\) vanishes by the exponential order condition.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<p>This is the central miracle: differentiation in \\(t\\) becomes multiplication by \\(s\\) (plus initial conditions). A second-order ODE like \\(y'' + ay' + by = g(t)\\) becomes</p>
\\[(s^2Y - sy_0 - y_0') + a(sY - y_0) + bY = G(s),\\]
<p>which is simply a linear equation for \\(Y(s)\\).</p>

<h3>\\(s\\)-Shifting (First Shifting Theorem)</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.4 (First Shifting Theorem)</div>
    <div class="env-body">
        <p>If \\(\\mathcal{L}\\{f(t)\\} = F(s)\\), then</p>
        \\[\\mathcal{L}\\{e^{at}f(t)\\} = F(s - a).\\]
        <p>Multiplying by \\(e^{at}\\) in the time domain shifts \\(F\\) by \\(a\\) in the \\(s\\)-domain.</p>
    </div>
</div>

<h3>\\(t\\)-Shifting (Second Shifting Theorem)</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.5 (Second Shifting Theorem)</div>
    <div class="env-body">
        <p>If \\(\\mathcal{L}\\{f(t)\\} = F(s)\\), then</p>
        \\[\\mathcal{L}\\{u_c(t)\\, f(t - c)\\} = e^{-cs} F(s),\\]
        <p>where \\(u_c(t)\\) is the Heaviside step function (\\(u_c(t) = 0\\) for \\(t < c\\), \\(u_c(t) = 1\\) for \\(t \\geq c\\)).</p>
        <p>Delaying a signal by \\(c\\) units in time corresponds to multiplying its transform by \\(e^{-cs}\\).</p>
    </div>
</div>

<h3>Differentiation in \\(s\\)</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.6 (Multiplication by \\(t\\))</div>
    <div class="env-body">
        <p>If \\(\\mathcal{L}\\{f(t)\\} = F(s)\\), then</p>
        \\[\\mathcal{L}\\{t\\, f(t)\\} = -F'(s),\\]
        <p>and more generally, \\(\\mathcal{L}\\{t^n f(t)\\} = (-1)^n F^{(n)}(s)\\).</p>
    </div>
</div>

<h3>Convolution</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Convolution)</div>
    <div class="env-body">
        <p>The <strong>convolution</strong> of \\(f\\) and \\(g\\) is</p>
        \\[(f * g)(t) = \\int_0^t f(\\tau)\\, g(t - \\tau)\\, d\\tau.\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.7 (Convolution Theorem)</div>
    <div class="env-body">
        <p>If \\(\\mathcal{L}\\{f\\} = F(s)\\) and \\(\\mathcal{L}\\{g\\} = G(s)\\), then</p>
        \\[\\mathcal{L}\\{f * g\\} = F(s) \\cdot G(s).\\]
        <p>Convolution in the time domain becomes multiplication in the \\(s\\)-domain.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-s-plane"></div>
`,
            visualizations: [
                {
                    id: 'viz-s-plane',
                    title: 'Poles in the s-Plane and Time-Domain Behavior',
                    description: 'Drag a pole in the complex s-plane and see the corresponding time-domain function. Poles in the left half-plane give decaying solutions; poles on the imaginary axis give oscillations; poles in the right half-plane give growth.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 160, originY: 190, scale: 40
                        });

                        var poleX = -0.5;
                        var poleY = 2.0;

                        var drag = viz.addDraggable('pole', poleX, poleY, viz.colors.red, 8, function(x, y) {
                            poleX = x; poleY = y;
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // s-plane (left half)
                            // Shade left half-plane
                            var sOriginX = viz.originX;
                            ctx.fillStyle = viz.colors.green + '0a';
                            ctx.fillRect(0, 0, sOriginX, viz.height);
                            ctx.fillStyle = viz.colors.red + '0a';
                            ctx.fillRect(sOriginX, 0, viz.width * 0.55 - sOriginX, viz.height);

                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Labels on s-plane
                            viz.screenText('Im(s)', viz.originX + 15, 15, viz.colors.text, 10);
                            viz.screenText('Re(s)', viz.originX + 110, viz.originY + 15, viz.colors.text, 10);
                            viz.screenText('Stable', 40, viz.height - 15, viz.colors.green, 10);
                            viz.screenText('Unstable', viz.originX + 50, viz.height - 15, viz.colors.red, 10);

                            // Draw pole
                            var sigma = drag.x;
                            var omega = drag.y;
                            viz.drawPoint(sigma, omega, viz.colors.red, null, 6);
                            // Draw conjugate pole
                            if (Math.abs(omega) > 0.1) {
                                viz.drawPoint(sigma, -omega, viz.colors.red + '88', null, 5);
                                // cross marks
                                var sp1 = viz.toScreen(sigma, omega);
                                var sp2 = viz.toScreen(sigma, -omega);
                                ctx.strokeStyle = viz.colors.red;
                                ctx.lineWidth = 2;
                                var cs = 6;
                                ctx.beginPath(); ctx.moveTo(sp1[0]-cs, sp1[1]-cs); ctx.lineTo(sp1[0]+cs, sp1[1]+cs); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(sp1[0]+cs, sp1[1]-cs); ctx.lineTo(sp1[0]-cs, sp1[1]+cs); ctx.stroke();
                                ctx.strokeStyle = viz.colors.red + '88';
                                ctx.beginPath(); ctx.moveTo(sp2[0]-cs, sp2[1]-cs); ctx.lineTo(sp2[0]+cs, sp2[1]+cs); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(sp2[0]+cs, sp2[1]-cs); ctx.lineTo(sp2[0]-cs, sp2[1]+cs); ctx.stroke();
                            } else {
                                var sp = viz.toScreen(sigma, omega);
                                ctx.strokeStyle = viz.colors.red;
                                ctx.lineWidth = 2;
                                var cs = 6;
                                ctx.beginPath(); ctx.moveTo(sp[0]-cs, sp[1]-cs); ctx.lineTo(sp[0]+cs, sp[1]+cs); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(sp[0]+cs, sp[1]-cs); ctx.lineTo(sp[0]-cs, sp[1]+cs); ctx.stroke();
                            }

                            // Time domain plot (right panel)
                            var rpX = 310, rpY = 30, rpW = 230, rpH = 320;
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(rpX, rpY + rpH/2); ctx.lineTo(rpX + rpW, rpY + rpH/2); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(rpX, rpY); ctx.lineTo(rpX, rpY + rpH); ctx.stroke();
                            viz.screenText('t', rpX + rpW - 5, rpY + rpH/2 + 15, viz.colors.text, 10);
                            viz.screenText('y(t)', rpX + 15, rpY + 10, viz.colors.text, 10);

                            // Compute time-domain signal: e^{sigma*t} * cos(omega*t) if omega != 0, else e^{sigma*t}
                            var tMax = 8;
                            var vals = [];
                            var yMax = 0;
                            for (var i = 0; i <= 200; i++) {
                                var t = tMax * i / 200;
                                var v;
                                if (Math.abs(omega) > 0.1) {
                                    v = Math.exp(sigma * t) * Math.cos(omega * t);
                                } else {
                                    v = Math.exp(sigma * t);
                                }
                                if (!isFinite(v) || Math.abs(v) > 100) v = (v > 0 ? 100 : -100);
                                vals.push(v);
                                yMax = Math.max(yMax, Math.abs(v));
                            }
                            if (yMax < 0.5) yMax = 1;

                            // Draw envelope
                            if (Math.abs(omega) > 0.1) {
                                ctx.strokeStyle = viz.colors.orange + '44';
                                ctx.lineWidth = 1;
                                ctx.setLineDash([4, 3]);
                                ctx.beginPath();
                                var envStarted = false;
                                for (var i = 0; i <= 200; i++) {
                                    var t = tMax * i / 200;
                                    var env = Math.exp(sigma * t);
                                    if (!isFinite(env) || Math.abs(env) > 100) env = 100;
                                    var px = rpX + t / tMax * rpW;
                                    var py = rpY + rpH/2 - (env / yMax) * (rpH/2 - 10);
                                    if (py < rpY || py > rpY + rpH) { envStarted = false; continue; }
                                    if (!envStarted) { ctx.moveTo(px, py); envStarted = true; } else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                ctx.beginPath();
                                envStarted = false;
                                for (var i = 0; i <= 200; i++) {
                                    var t = tMax * i / 200;
                                    var env = -Math.exp(sigma * t);
                                    if (!isFinite(env) || Math.abs(env) > 100) env = -100;
                                    var px = rpX + t / tMax * rpW;
                                    var py = rpY + rpH/2 - (env / yMax) * (rpH/2 - 10);
                                    if (py < rpY || py > rpY + rpH) { envStarted = false; continue; }
                                    if (!envStarted) { ctx.moveTo(px, py); envStarted = true; } else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            // Draw signal
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 200; i++) {
                                var px = rpX + (tMax * i / 200) / tMax * rpW;
                                var py = rpY + rpH/2 - (vals[i] / yMax) * (rpH/2 - 10);
                                if (py < rpY || py > rpY + rpH) { started = false; continue; }
                                if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Info
                            var info = '\u03c3 = ' + sigma.toFixed(2) + ', \u03c9 = ' + Math.abs(omega).toFixed(2);
                            var behavior;
                            if (sigma < -0.05) behavior = 'Decaying';
                            else if (sigma > 0.05) behavior = 'Growing';
                            else behavior = 'Marginal';
                            if (Math.abs(omega) > 0.1) behavior += ' oscillation';
                            else behavior += ' exponential';
                            viz.screenText(info, rpX + rpW/2, rpY + rpH + 10, viz.colors.white, 12);
                            viz.screenText(behavior, rpX + rpW/2, rpY + rpH + 28, viz.colors.teal, 11);

                            viz.drawDraggables();
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use the first shifting theorem to find \\(\\mathcal{L}\\{e^{-3t}\\cos(2t)\\}\\).',
                    hint: 'Start with \\(\\mathcal{L}\\{\\cos(2t)\\} = s/(s^2+4)\\) and replace \\(s\\) with \\(s+3\\).',
                    solution: 'By the first shifting theorem with \\(a = -3\\): \\(\\mathcal{L}\\{e^{-3t}\\cos(2t)\\} = F(s+3)\\) where \\(F(s) = s/(s^2+4)\\). So the answer is \\(\\frac{s+3}{(s+3)^2 + 4}\\).'
                },
                {
                    question: 'Prove the convolution theorem: if \\(F = \\mathcal{L}\\{f\\}\\) and \\(G = \\mathcal{L}\\{g\\}\\), show \\(\\mathcal{L}\\{f*g\\} = FG\\).',
                    hint: 'Write out the double integral \\(\\int_0^\\infty e^{-st}\\int_0^t f(\\tau)g(t-\\tau)\\,d\\tau\\,dt\\), switch the order of integration, then substitute \\(u = t - \\tau\\).',
                    solution: '\\(\\mathcal{L}\\{f*g\\} = \\int_0^\\infty e^{-st}\\int_0^t f(\\tau)g(t-\\tau)\\,d\\tau\\,dt\\). Switching order: \\(= \\int_0^\\infty f(\\tau)\\int_\\tau^\\infty e^{-st}g(t-\\tau)\\,dt\\,d\\tau\\). Let \\(u = t - \\tau\\): \\(= \\int_0^\\infty f(\\tau)e^{-s\\tau}\\int_0^\\infty e^{-su}g(u)\\,du\\,d\\tau = \\int_0^\\infty f(\\tau)e^{-s\\tau}\\,d\\tau \\cdot G(s) = F(s)G(s)\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Inverse Transform & Partial Fractions
        // ================================================================
        {
            id: 'sec-inverse',
            title: 'Inverse Transform & Partial Fractions',
            content: `
<h2>Inverting the Laplace Transform</h2>

<p>After solving the algebraic equation for \\(Y(s)\\), we need to recover \\(y(t)\\). The tool for this is <strong>partial fraction decomposition</strong>, which breaks a complicated rational function into simple pieces that match table entries.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.8 (Uniqueness of the Inverse)</div>
    <div class="env-body">
        <p>If \\(f\\) and \\(g\\) are piecewise continuous, of exponential order, and \\(\\mathcal{L}\\{f\\} = \\mathcal{L}\\{g\\}\\), then \\(f(t) = g(t)\\) at all points of continuity. In particular, continuous functions are uniquely determined by their Laplace transforms.</p>
    </div>
</div>

<h3>Partial Fraction Decomposition</h3>

<p>The strategy depends on the type of factors in the denominator of \\(Y(s)\\).</p>

<div class="env-block definition">
    <div class="env-title">Partial Fraction Rules</div>
    <div class="env-body">
        <p>For a proper rational function \\(P(s)/Q(s)\\) (degree of \\(P <\\) degree of \\(Q\\)):</p>
        <ol>
            <li><strong>Distinct real roots:</strong> If \\(Q(s) = (s - r_1)(s - r_2)\\cdots(s - r_n)\\) with all \\(r_i\\) distinct, then
            \\[\\frac{P(s)}{Q(s)} = \\frac{A_1}{s - r_1} + \\frac{A_2}{s - r_2} + \\cdots + \\frac{A_n}{s - r_n}.\\]
            Each term inverts to \\(A_i e^{r_i t}\\).</li>
            <li><strong>Repeated real roots:</strong> A factor \\((s - r)^m\\) contributes
            \\[\\frac{A_1}{s - r} + \\frac{A_2}{(s - r)^2} + \\cdots + \\frac{A_m}{(s - r)^m}.\\]
            These invert to \\(A_k \\frac{t^{k-1}}{(k-1)!} e^{rt}\\).</li>
            <li><strong>Complex conjugate pairs:</strong> An irreducible quadratic \\((s - \\alpha)^2 + \\beta^2\\) contributes
            \\[\\frac{A(s - \\alpha) + B\\beta}{(s - \\alpha)^2 + \\beta^2},\\]
            which inverts to \\(e^{\\alpha t}(A\\cos(\\beta t) + B\\sin(\\beta t))\\).</li>
        </ol>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Step-by-Step Partial Fractions</div>
    <div class="env-body">
        <p>Find \\(\\mathcal{L}^{-1}\\left\\{\\frac{5s + 3}{(s+1)(s-2)}\\right\\}\\).</p>
        <p><strong>Step 1:</strong> Decompose: \\(\\frac{5s+3}{(s+1)(s-2)} = \\frac{A}{s+1} + \\frac{B}{s-2}\\).</p>
        <p><strong>Step 2:</strong> Multiply both sides by \\((s+1)(s-2)\\): \\(5s + 3 = A(s-2) + B(s+1)\\).</p>
        <p><strong>Step 3:</strong> Set \\(s = -1\\): \\(-2 = -3A\\), so \\(A = 2/3\\). Set \\(s = 2\\): \\(13 = 3B\\), so \\(B = 13/3\\).</p>
        <p><strong>Step 4:</strong> Invert: \\(y(t) = \\frac{2}{3}e^{-t} + \\frac{13}{3}e^{2t}\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Repeated Root</div>
    <div class="env-body">
        <p>Find \\(\\mathcal{L}^{-1}\\left\\{\\frac{2s + 5}{(s+1)^2}\\right\\}\\).</p>
        <p>Write \\(\\frac{2s+5}{(s+1)^2} = \\frac{A}{s+1} + \\frac{B}{(s+1)^2}\\). Multiplying through: \\(2s + 5 = A(s+1) + B\\).</p>
        <p>Set \\(s = -1\\): \\(3 = B\\). Compare \\(s\\)-coefficients: \\(2 = A\\). So</p>
        \\[y(t) = 2e^{-t} + 3te^{-t}.\\]
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Completing the Square</div>
    <div class="env-body">
        <p>When the denominator has an irreducible quadratic \\(s^2 + bs + c\\), always complete the square first: \\(s^2 + bs + c = (s + b/2)^2 + (c - b^2/4)\\). Then match to the shifted sine/cosine forms in the table.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-partial-fractions"></div>
`,
            visualizations: [
                {
                    id: 'viz-partial-fractions',
                    title: 'Partial Fraction Decomposition: Step by Step',
                    description: 'See how a rational function is decomposed into simple fractions, and how each fraction inverts to a time-domain term. Adjust the roots to see different decompositions.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var r1 = -1;
                        var r2 = 2;

                        VizEngine.createSlider(controls, 'r\u2081', -4, 0, r1, 0.5, function(v) {
                            r1 = v; draw();
                        });
                        VizEngine.createSlider(controls, 'r\u2082', 0, 4, r2, 0.5, function(v) {
                            r2 = v; draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Compute partial fractions for 1/((s-r1)(s-r2))
                            // = A/(s-r1) + B/(s-r2)
                            // A = 1/(r1-r2), B = 1/(r2-r1) when r1 != r2
                            var diff = r1 - r2;
                            var repeated = Math.abs(diff) < 0.1;

                            viz.screenText('Partial Fraction Decomposition', viz.width / 2, 20, viz.colors.white, 15);

                            if (repeated) {
                                // Repeated root case
                                viz.screenText('1/(s - r)\u00b2  with r = ' + r1.toFixed(1), viz.width / 2, 55, viz.colors.orange, 13);
                                viz.screenText('Already a simple fraction: inverts to t\u00b7e^{rt}', viz.width / 2, 80, viz.colors.teal, 12);

                                // Plot time domain
                                var plotX = 80, plotY = 110, plotW = 400, plotH = 220;
                                ctx.strokeStyle = viz.colors.axis;
                                ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(plotX, plotY + plotH/2); ctx.lineTo(plotX + plotW, plotY + plotH/2); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(plotX, plotY); ctx.lineTo(plotX, plotY + plotH); ctx.stroke();

                                var tMax = 6;
                                var yMax = 0;
                                var pts = [];
                                for (var i = 0; i <= 200; i++) {
                                    var t = tMax * i / 200;
                                    var v = t * Math.exp(r1 * t);
                                    if (!isFinite(v) || Math.abs(v) > 50) v = v > 0 ? 50 : -50;
                                    pts.push(v);
                                    yMax = Math.max(yMax, Math.abs(v));
                                }
                                if (yMax < 0.5) yMax = 1;

                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                var started = false;
                                for (var i = 0; i <= 200; i++) {
                                    var px = plotX + (i / 200) * plotW;
                                    var py = plotY + plotH/2 - (pts[i] / yMax) * (plotH/2 - 10);
                                    if (py < plotY || py > plotY + plotH) { started = false; continue; }
                                    if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
                                }
                                ctx.stroke();

                                viz.screenText('y(t) = t\u00b7exp(' + r1.toFixed(1) + 't)', viz.width / 2, plotY + plotH + 20, viz.colors.teal, 13);
                            } else {
                                var A = 1 / diff;
                                var B = 1 / (-diff);

                                // Display decomposition
                                viz.screenText('1 / [(s - ' + r1.toFixed(1) + ')(s - ' + r2.toFixed(1) + ')]', viz.width / 2, 55, viz.colors.orange, 13);
                                viz.screenText('= ' + A.toFixed(2) + '/(s - ' + r1.toFixed(1) + ') + ' + B.toFixed(2) + '/(s - ' + r2.toFixed(1) + ')', viz.width / 2, 80, viz.colors.teal, 12);

                                // Plot time domain
                                var plotX = 80, plotY = 110, plotW = 400, plotH = 220;
                                ctx.strokeStyle = viz.colors.axis;
                                ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(plotX, plotY + plotH/2); ctx.lineTo(plotX + plotW, plotY + plotH/2); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(plotX, plotY); ctx.lineTo(plotX, plotY + plotH); ctx.stroke();

                                var tMax = 5;
                                var yMax = 0;
                                var pts1 = [], pts2 = [], ptsTotal = [];
                                for (var i = 0; i <= 200; i++) {
                                    var t = tMax * i / 200;
                                    var v1 = A * Math.exp(r1 * t);
                                    var v2 = B * Math.exp(r2 * t);
                                    var vt = v1 + v2;
                                    if (!isFinite(v1) || Math.abs(v1) > 50) v1 = v1 > 0 ? 50 : -50;
                                    if (!isFinite(v2) || Math.abs(v2) > 50) v2 = v2 > 0 ? 50 : -50;
                                    if (!isFinite(vt) || Math.abs(vt) > 50) vt = vt > 0 ? 50 : -50;
                                    pts1.push(v1); pts2.push(v2); ptsTotal.push(vt);
                                    yMax = Math.max(yMax, Math.abs(v1), Math.abs(v2), Math.abs(vt));
                                }
                                if (yMax < 0.5) yMax = 1;

                                // Draw component 1
                                ctx.strokeStyle = viz.colors.blue + '88';
                                ctx.lineWidth = 1.5;
                                ctx.setLineDash([4, 3]);
                                ctx.beginPath();
                                var started = false;
                                for (var i = 0; i <= 200; i++) {
                                    var px = plotX + (i / 200) * plotW;
                                    var py = plotY + plotH/2 - (pts1[i] / yMax) * (plotH/2 - 10);
                                    if (py < plotY || py > plotY + plotH) { started = false; continue; }
                                    if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);

                                // Draw component 2
                                ctx.strokeStyle = viz.colors.orange + '88';
                                ctx.lineWidth = 1.5;
                                ctx.setLineDash([4, 3]);
                                ctx.beginPath();
                                started = false;
                                for (var i = 0; i <= 200; i++) {
                                    var px = plotX + (i / 200) * plotW;
                                    var py = plotY + plotH/2 - (pts2[i] / yMax) * (plotH/2 - 10);
                                    if (py < plotY || py > plotY + plotH) { started = false; continue; }
                                    if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);

                                // Draw total
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                started = false;
                                for (var i = 0; i <= 200; i++) {
                                    var px = plotX + (i / 200) * plotW;
                                    var py = plotY + plotH/2 - (ptsTotal[i] / yMax) * (plotH/2 - 10);
                                    if (py < plotY || py > plotY + plotH) { started = false; continue; }
                                    if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
                                }
                                ctx.stroke();

                                // Legend
                                var legY = plotY + plotH + 10;
                                ctx.setLineDash([4, 3]);
                                ctx.strokeStyle = viz.colors.blue + '88'; ctx.lineWidth = 1.5;
                                ctx.beginPath(); ctx.moveTo(plotX + 20, legY); ctx.lineTo(plotX + 50, legY); ctx.stroke();
                                ctx.setLineDash([]);
                                viz.screenText(A.toFixed(2) + 'e^{' + r1.toFixed(1) + 't}', plotX + 100, legY, viz.colors.blue, 11);

                                ctx.setLineDash([4, 3]);
                                ctx.strokeStyle = viz.colors.orange + '88'; ctx.lineWidth = 1.5;
                                ctx.beginPath(); ctx.moveTo(plotX + 170, legY); ctx.lineTo(plotX + 200, legY); ctx.stroke();
                                ctx.setLineDash([]);
                                viz.screenText(B.toFixed(2) + 'e^{' + r2.toFixed(1) + 't}', plotX + 250, legY, viz.colors.orange, 11);

                                ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2.5;
                                ctx.beginPath(); ctx.moveTo(plotX + 310, legY); ctx.lineTo(plotX + 340, legY); ctx.stroke();
                                viz.screenText('Total', plotX + 365, legY, viz.colors.teal, 11);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find \\(\\mathcal{L}^{-1}\\left\\{\\frac{s + 5}{s^2 + 4s + 13}\\right\\}\\).',
                    hint: 'Complete the square in the denominator: \\(s^2 + 4s + 13 = (s+2)^2 + 9\\). Then write the numerator as \\((s+2) + 3\\).',
                    solution: '\\(\\frac{s+5}{(s+2)^2 + 9} = \\frac{(s+2) + 3}{(s+2)^2 + 9} = \\frac{s+2}{(s+2)^2+9} + \\frac{3}{(s+2)^2+9}\\). Using the table: \\(y(t) = e^{-2t}\\cos(3t) + e^{-2t}\\sin(3t)\\).'
                },
                {
                    question: 'Find \\(\\mathcal{L}^{-1}\\left\\{\\frac{3s^2 + 8s + 6}{(s+1)(s+2)^2}\\right\\}\\).',
                    hint: 'Set up partial fractions: \\(\\frac{A}{s+1} + \\frac{B}{s+2} + \\frac{C}{(s+2)^2}\\). Use cover-up or equating coefficients.',
                    solution: '\\(3s^2 + 8s + 6 = A(s+2)^2 + B(s+1)(s+2) + C(s+1)\\). Set \\(s = -1\\): \\(1 = A\\). Set \\(s = -2\\): \\(2 = -C\\), so \\(C = -2\\). Compare \\(s^2\\) coefficients: \\(3 = A + B\\), so \\(B = 2\\). Thus \\(y(t) = e^{-t} + 2e^{-2t} - 2te^{-2t}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Solving ODEs with Laplace Transforms
        // ================================================================
        {
            id: 'sec-ode-solving',
            title: 'Solving ODEs',
            content: `
<h2>Solving ODEs with the Laplace Transform</h2>

<p>Now we put everything together. The method is completely systematic.</p>

<div class="env-block definition">
    <div class="env-title">The Laplace Method for IVPs</div>
    <div class="env-body">
        <p>Given a constant-coefficient linear ODE with initial conditions:</p>
        <ol>
            <li><strong>Transform</strong> both sides using \\(\\mathcal{L}\\{y'\\} = sY - y_0\\), \\(\\mathcal{L}\\{y''\\} = s^2Y - sy_0 - y_0'\\), etc.</li>
            <li><strong>Solve</strong> for \\(Y(s)\\) algebraically.</li>
            <li><strong>Invert</strong> using partial fractions and the transform table.</li>
        </ol>
    </div>
</div>

<h3>First-Order Example</h3>

<div class="env-block example">
    <div class="env-title">Example: \\(y' + 2y = e^{-t}, \\quad y(0) = 1\\)</div>
    <div class="env-body">
        <p><strong>Step 1 (Transform):</strong> \\(sY - 1 + 2Y = \\frac{1}{s+1}\\).</p>
        <p><strong>Step 2 (Solve):</strong> \\((s+2)Y = 1 + \\frac{1}{s+1} = \\frac{s+2}{s+1}\\), so \\(Y = \\frac{1}{s+1}\\).</p>
        <p><strong>Step 3 (Invert):</strong> \\(y(t) = e^{-t}\\).</p>
        <p>Check: \\(y' + 2y = -e^{-t} + 2e^{-t} = e^{-t}\\) \\(\\checkmark\\), and \\(y(0) = 1\\) \\(\\checkmark\\).</p>
    </div>
</div>

<h3>Second-Order Example</h3>

<div class="env-block example">
    <div class="env-title">Example: \\(y'' + 4y = \\sin(t), \\quad y(0) = 0, \\; y'(0) = 1\\)</div>
    <div class="env-body">
        <p><strong>Step 1:</strong> \\(s^2 Y - 0 - 1 + 4Y = \\frac{1}{s^2 + 1}\\).</p>
        <p><strong>Step 2:</strong> \\((s^2 + 4)Y = 1 + \\frac{1}{s^2+1} = \\frac{s^2 + 2}{s^2 + 1}\\).</p>
        \\[Y = \\frac{s^2 + 2}{(s^2+1)(s^2+4)}.\\]
        <p><strong>Step 3:</strong> Partial fractions: \\(\\frac{s^2+2}{(s^2+1)(s^2+4)} = \\frac{A s^2 + B}{s^2+1} + \\frac{Cs^2 + D}{s^2+4}\\).</p>
        <p>Expanding: \\(s^2+2 = (As^2+B)(s^2+4)+(Cs^2+D)(s^2+1)\\). Matching: \\(A+C=0\\), \\(4A+B+C+D=1\\), \\(4B+D=2\\). Setting \\(s=0\\): \\(2=4B+D\\). Setting \\(s^2=-1\\): \\(1=3B-3D+3\\), etc. Solving gives \\(B=1/3\\), \\(D=2/3\\), \\(A=0\\), \\(C=0\\).</p>
        \\[Y = \\frac{1/3}{s^2+1} + \\frac{2/3}{s^2+4} = \\frac{1}{3}\\cdot\\frac{1}{s^2+1} + \\frac{1}{3}\\cdot\\frac{2}{s^2+4}.\\]
        <p>Inverting: \\(y(t) = \\frac{1}{3}\\sin(t) + \\frac{1}{3}\\sin(2t)\\).</p>
    </div>
</div>

<h3>Handling Discontinuous Forcing</h3>

<div class="env-block example">
    <div class="env-title">Example: \\(y' + y = u_2(t), \\quad y(0) = 0\\)</div>
    <div class="env-body">
        <p>Here \\(u_2(t)\\) is the Heaviside function turning on at \\(t = 2\\).</p>
        <p><strong>Step 1:</strong> \\(sY + Y = \\frac{e^{-2s}}{s}\\).</p>
        <p><strong>Step 2:</strong> \\(Y = \\frac{e^{-2s}}{s(s+1)}\\).</p>
        <p><strong>Step 3:</strong> Without the exponential, \\(\\frac{1}{s(s+1)} = \\frac{1}{s} - \\frac{1}{s+1}\\) inverts to \\(1 - e^{-t}\\). By the second shifting theorem (\\(e^{-2s}\\) shifts by 2):</p>
        \\[y(t) = u_2(t)\\left(1 - e^{-(t-2)}\\right).\\]
        <p>The solution is zero until \\(t = 2\\), then smoothly rises toward 1.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-step-function"></div>
<div class="viz-placeholder" data-viz="viz-delta-function"></div>
`,
            visualizations: [
                {
                    id: 'viz-step-function',
                    title: 'Heaviside Step Function and Shifted Forcing',
                    description: 'See how the Heaviside function \\(u_c(t)\\) turns on a forcing term at time \\(c\\). Adjust \\(c\\) to see the delay, and watch how the ODE solution responds.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 270, scale: 40
                        });

                        var cVal = 2;
                        VizEngine.createSlider(controls, 'c (delay)', 0, 6, cVal, 0.5, function(v) {
                            cVal = v; draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;

                            // Draw Heaviside step u_c(t)
                            viz.drawFunction(function(t) {
                                return t >= cVal ? 1 : 0;
                            }, -0.5, 10, viz.colors.orange, 2.5, 500);

                            // Draw the ODE solution y' + y = u_c(t), y(0)=0
                            // y(t) = 0 for t < c, y(t) = 1 - e^{-(t-c)} for t >= c
                            viz.drawFunction(function(t) {
                                if (t < cVal) return 0;
                                return 1 - Math.exp(-(t - cVal));
                            }, -0.5, 10, viz.colors.teal, 2.5, 500);

                            // Vertical line at t = c
                            viz.drawSegment(cVal, -0.3, cVal, 1.5, viz.colors.red + '66', 1, true);

                            // Labels
                            viz.screenText('u_c(t), c = ' + cVal.toFixed(1), viz.width - 120, 25, viz.colors.orange, 12);
                            viz.screenText("y(t): solution of y' + y = u_c(t)", viz.width - 150, 45, viz.colors.teal, 12);
                            viz.screenText('t', viz.width - 15, viz.originY + 4, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-delta-function',
                    title: 'The Dirac Delta: Limit of Narrow Peaks',
                    description: 'The Dirac delta \\(\\delta(t-c)\\) is not a function but can be visualized as the limit of increasingly tall, narrow peaks with unit area. Decrease \\(\\epsilon\\) to see the peak sharpen. The impulse response of \\(y\' + y = \\delta(t-c)\\) is also shown.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 280, scale: 40
                        });

                        var eps = 0.5;
                        var cVal = 2;

                        VizEngine.createSlider(controls, '\u03b5 (width)', 0.05, 1.5, eps, 0.05, function(v) {
                            eps = v; draw();
                        });
                        VizEngine.createSlider(controls, 'c (impulse time)', 0.5, 5, cVal, 0.5, function(v) {
                            cVal = v; draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var height = 1 / eps;

                            // Draw the narrow pulse approximation
                            viz.drawFunction(function(t) {
                                if (t >= cVal && t <= cVal + eps) return height;
                                return 0;
                            }, -0.5, 10, viz.colors.orange, 2.5, 800);

                            // Shade the pulse
                            var sx1 = viz.toScreen(cVal, 0);
                            var sx2 = viz.toScreen(cVal + eps, height);
                            ctx.fillStyle = viz.colors.orange + '33';
                            ctx.fillRect(sx1[0], sx2[1], sx2[0] - sx1[0], sx1[1] - sx2[1]);

                            // Draw impulse response: y' + y = delta(t-c), y(0)=0
                            // y(t) = 0 for t < c, y(t) = e^{-(t-c)} for t >= c
                            viz.drawFunction(function(t) {
                                if (t < cVal) return 0;
                                return Math.exp(-(t - cVal));
                            }, -0.5, 10, viz.colors.teal, 2.5, 500);

                            // Labels
                            viz.screenText('Pulse: height 1/\u03b5 = ' + height.toFixed(1) + ', width \u03b5 = ' + eps.toFixed(2) + ', area = 1', viz.width / 2, 20, viz.colors.orange, 12);
                            viz.screenText("Impulse response: y' + y = \u03b4(t - " + cVal.toFixed(1) + ")", viz.width / 2, 40, viz.colors.teal, 12);
                            viz.screenText('t', viz.width - 15, viz.originY + 4, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(y\'\' + y = 0\\), \\(y(0) = 2\\), \\(y\'(0) = -1\\) using the Laplace transform.',
                    hint: 'Transform: \\(s^2Y - 2s + 1 + Y = 0\\). Solve for \\(Y\\) and decompose.',
                    solution: '\\((s^2+1)Y = 2s - 1\\), so \\(Y = \\frac{2s}{s^2+1} - \\frac{1}{s^2+1}\\). Inverting: \\(y(t) = 2\\cos(t) - \\sin(t)\\). Check: \\(y(0) = 2\\), \\(y\'(0) = -1\\). \\(\\checkmark\\)'
                },
                {
                    question: 'Solve \\(y\'\' + 4y\' + 4y = 0\\), \\(y(0) = 1\\), \\(y\'(0) = 3\\) using Laplace transforms.',
                    hint: 'Transform to get \\((s^2 + 4s + 4)Y = s + 7\\). Factor the denominator as \\((s+2)^2\\).',
                    solution: '\\((s+2)^2 Y = s + 7\\). So \\(Y = \\frac{s+7}{(s+2)^2} = \\frac{(s+2) + 5}{(s+2)^2} = \\frac{1}{s+2} + \\frac{5}{(s+2)^2}\\). Inverting: \\(y(t) = e^{-2t} + 5te^{-2t}\\).'
                },
                {
                    question: 'Solve \\(y\' + y = \\delta(t - 3)\\), \\(y(0) = 0\\).',
                    hint: 'The transform of \\(\\delta(t-3)\\) is \\(e^{-3s}\\). Solve for \\(Y\\), then use the second shifting theorem.',
                    solution: '\\((s+1)Y = e^{-3s}\\), so \\(Y = \\frac{e^{-3s}}{s+1}\\). By the second shifting theorem: \\(y(t) = u_3(t) e^{-(t-3)}\\). The system is dormant until \\(t = 3\\), then decays exponentially.'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge to Chapter 11
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Looking Ahead',
            content: `
<h2>The Laplace Transform in Perspective</h2>

<div class="env-block intuition">
    <div class="env-title">What We Have Built</div>
    <div class="env-body">
        <p>The Laplace transform converts the calculus problem of solving a differential equation into the algebra problem of solving a polynomial equation. The initial conditions are baked in automatically; there is no separate step of "applying boundary conditions." Discontinuities and impulses, which defeat classical methods, are handled effortlessly through the Heaviside and delta functions.</p>
    </div>
</div>

<h3>Summary of the Method</h3>

<table style="width:100%; border-collapse:collapse; margin:12px 0; font-size:0.9em;">
    <tr style="border-bottom:2px solid var(--border-default);">
        <th style="padding:8px; text-align:left;">Time Domain</th>
        <th style="padding:8px; text-align:center;">\\(\\longleftrightarrow\\)</th>
        <th style="padding:8px; text-align:left;">\\(s\\)-Domain</th>
    </tr>
    <tr style="border-bottom:1px solid var(--border-subtle);">
        <td style="padding:6px;">Differentiation \\(f'(t)\\)</td>
        <td style="padding:6px; text-align:center;">\\(\\longleftrightarrow\\)</td>
        <td style="padding:6px;">Multiplication \\(sF(s) - f(0)\\)</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border-subtle);">
        <td style="padding:6px;">Multiplication by \\(e^{at}\\)</td>
        <td style="padding:6px; text-align:center;">\\(\\longleftrightarrow\\)</td>
        <td style="padding:6px;">Shifting \\(F(s-a)\\)</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border-subtle);">
        <td style="padding:6px;">Delay \\(u_c(t)f(t-c)\\)</td>
        <td style="padding:6px; text-align:center;">\\(\\longleftrightarrow\\)</td>
        <td style="padding:6px;">Multiplication by \\(e^{-cs}\\)</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border-subtle);">
        <td style="padding:6px;">Convolution \\(f * g\\)</td>
        <td style="padding:6px; text-align:center;">\\(\\longleftrightarrow\\)</td>
        <td style="padding:6px;">Multiplication \\(F \\cdot G\\)</td>
    </tr>
    <tr>
        <td style="padding:6px;">Multiplication by \\(t\\)</td>
        <td style="padding:6px; text-align:center;">\\(\\longleftrightarrow\\)</td>
        <td style="padding:6px;">Differentiation \\(-F'(s)\\)</td>
    </tr>
</table>

<h3>The Transfer Function and Systems Thinking</h3>

<p>For a linear ODE \\(ay'' + by' + cy = g(t)\\) with zero initial conditions, the transform gives</p>
\\[Y(s) = \\underbrace{\\frac{1}{as^2 + bs + c}}_{H(s)} \\cdot G(s),\\]
<p>where \\(H(s)\\) is the <strong>transfer function</strong>. It depends only on the system (the left side of the ODE), not on the input \\(g(t)\\). The poles of \\(H(s)\\) are the roots of the characteristic polynomial, and they completely determine the system's natural behavior:</p>

<ul>
    <li>Poles in the left half-plane (\\(\\text{Re}(s) < 0\\)): stable, decaying transients.</li>
    <li>Poles on the imaginary axis: marginal stability, sustained oscillations.</li>
    <li>Poles in the right half-plane: unstable, growing oscillations.</li>
</ul>

<p>This connection between pole locations and stability is the foundation of control theory and signal processing.</p>

<h3>What Comes Next</h3>

<p>In Chapter 11, we apply the Laplace transform to more complex situations:</p>
<ul>
    <li><strong>Systems of ODEs:</strong> The transform extends naturally to vector equations \\(\\mathbf{x}' = A\\mathbf{x} + \\mathbf{g}(t)\\).</li>
    <li><strong>Periodic forcing:</strong> Square waves, sawtooth waves, and their interaction with resonance.</li>
    <li><strong>Integral equations:</strong> Equations where the unknown appears under an integral sign are converted to algebraic equations via the convolution theorem.</li>
    <li><strong>Engineering applications:</strong> RLC circuits, mechanical vibrations with impulsive forcing, feedback control.</li>
</ul>

<div class="env-block remark">
    <div class="env-title">The Bigger Picture</div>
    <div class="env-body">
        <p>The Laplace transform is one member of a family of integral transforms: the Fourier transform (Chapter 8 of a PDE course), the Z-transform (discrete systems), the Mellin transform (number theory). Each converts one class of operations into another, and the art lies in choosing the right transform for the problem at hand. For linear constant-coefficient ODEs with initial values on \\([0, \\infty)\\), the Laplace transform is the natural choice.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Solve using Laplace transforms: \\(y\'\' + 3y\' + 2y = e^{-t}\\), \\(y(0) = 1\\), \\(y\'(0) = 0\\).',
                    hint: 'Transform: \\((s^2+3s+2)Y = s + 3 + 1/(s+1)\\). Factor: \\(s^2+3s+2 = (s+1)(s+2)\\). Find \\(Y\\) and decompose with partial fractions.',
                    solution: '\\((s+1)(s+2)Y = s + 3 + \\frac{1}{s+1} = \\frac{(s+3)(s+1)+1}{s+1} = \\frac{s^2+4s+4}{s+1} = \\frac{(s+2)^2}{s+1}\\). So \\(Y = \\frac{(s+2)^2}{(s+1)^2(s+2)} = \\frac{s+2}{(s+1)^2} = \\frac{(s+1)+1}{(s+1)^2} = \\frac{1}{s+1} + \\frac{1}{(s+1)^2}\\). Inverting: \\(y(t) = e^{-t} + te^{-t} = (1+t)e^{-t}\\).'
                },
                {
                    question: 'A mass-spring system satisfies \\(y\'\' + 4y = u_\\pi(t) \\sin(2(t-\\pi))\\), \\(y(0) = 0\\), \\(y\'(0) = 0\\). Find \\(y(t)\\).',
                    hint: 'Note that the forcing is \\(\\sin(2t)\\) delayed by \\(\\pi\\). Use \\(\\mathcal{L}\\{u_c(t)f(t-c)\\} = e^{-cs}F(s)\\) with \\(F(s) = 2/(s^2+4)\\).',
                    solution: 'Transform: \\((s^2+4)Y = e^{-\\pi s} \\cdot \\frac{2}{s^2+4}\\). So \\(Y = \\frac{2e^{-\\pi s}}{(s^2+4)^2}\\). We need \\(\\mathcal{L}^{-1}\\{2/(s^2+4)^2\\}\\). By the convolution theorem or table: \\(\\mathcal{L}^{-1}\\{\\omega/((s^2+\\omega^2)^2)\\} = \\frac{1}{2\\omega}(\\sin(\\omega t) - \\omega t \\cos(\\omega t))\\). With \\(\\omega=2\\): \\(f(t) = \\frac{1}{4}(\\sin(2t) - 2t\\cos(2t))\\). By the shifting theorem: \\(y(t) = u_\\pi(t) \\cdot \\frac{1}{4}(\\sin(2(t-\\pi)) - 2(t-\\pi)\\cos(2(t-\\pi)))\\). This shows resonance building up after \\(t = \\pi\\).'
                },
                {
                    question: 'Find the transfer function \\(H(s)\\) for the system \\(y\'\' + 5y\' + 6y = g(t)\\). Where are its poles, and what does this tell you about stability?',
                    hint: 'Set zero initial conditions and take the transform. Factor \\(s^2 + 5s + 6\\).',
                    solution: '\\(H(s) = \\frac{1}{s^2+5s+6} = \\frac{1}{(s+2)(s+3)}\\). Poles at \\(s = -2\\) and \\(s = -3\\), both in the left half-plane. The system is stable: all transients decay. The impulse response is \\(h(t) = e^{-2t} - e^{-3t}\\), which decays to zero.'
                }
            ]
        }
    ]
});
