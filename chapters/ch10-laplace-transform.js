window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch10',
    number: 10,
    title: 'The Laplace Transform',
    subtitle: 'Turning differential equations into algebra',
    sections: [
        // ================================================================
        // SECTION 1: From Calculus to Algebra
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'From Calculus to Algebra',
            content: `
<h2>From Calculus to Algebra</h2>

<div class="env-block intuition">
    <div class="env-title">The Central Idea</div>
    <div class="env-body">
        <p>Solving a differential equation directly means working with derivatives, integrals, and trial solutions. The Laplace transform offers a different path: <strong>convert the entire differential equation into an algebraic equation</strong>, solve that algebraic equation for the transform of the solution, then convert back. Differentiation becomes multiplication; integration becomes division. Calculus becomes algebra.</p>
    </div>
</div>

<p>This idea appears elsewhere in mathematics. Logarithms convert multiplication into addition: \\(\\log(ab) = \\log a + \\log b\\). You work in log-space, then exponentiate back. The Laplace transform does something analogous for differential equations, but in a function space.</p>

<h3>The Transform Pipeline</h3>

<p>Given an initial-value problem such as</p>
\\[y'' + 3y' + 2y = e^{-t}, \\quad y(0) = 0,\\; y'(0) = 1,\\]
<p>the Laplace method proceeds in three steps:</p>
<ol>
    <li><strong>Transform:</strong> Apply \\(\\mathcal{L}\\{\\cdot\\}\\) to both sides. Each derivative becomes a polynomial in the transform variable \\(s\\), and the initial conditions enter automatically.</li>
    <li><strong>Solve algebraically:</strong> The result is an equation for \\(Y(s) = \\mathcal{L}\\{y(t)\\}\\) that involves only algebra — no derivatives.</li>
    <li><strong>Invert:</strong> Find \\(y(t) = \\mathcal{L}^{-1}\\{Y(s)\\}\\) using a table of known transforms and partial fractions.</li>
</ol>

<p>This chapter builds each piece of that pipeline.</p>

<h3>When Is the Laplace Transform Useful?</h3>

<p>The Laplace transform is especially powerful for:</p>
<ul>
    <li><strong>Constant-coefficient linear ODEs</strong> — the class where it works exactly.</li>
    <li><strong>Discontinuous forcing</strong> — step functions and impulses that are awkward to handle with variation of parameters.</li>
    <li><strong>Initial-value problems</strong> — initial conditions are absorbed into the algebra automatically, unlike the method of undetermined coefficients which handles them separately.</li>
    <li><strong>Systems of ODEs</strong> — each equation transforms independently, reducing a system to linear algebra.</li>
</ul>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>Pierre-Simon Laplace introduced the transform bearing his name around 1782 in his work on probability theory. The British engineer Oliver Heaviside independently developed operational calculus in the 1890s to solve telegraph equations, using techniques that were later justified rigorously by the Laplace transform. The transform was systematized for engineering use in the early 20th century and remains the standard tool in control systems, signal processing, and circuit analysis.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-ode-pipeline"></div>
`,
            visualizations: [
                {
                    id: 'viz-ode-pipeline',
                    title: 'The Laplace Pipeline: ODE to Algebra and Back',
                    description: 'An animated diagram of the three-step Laplace method. Watch how the ODE in t-space transforms to an algebraic equation in s-space, gets solved, and then inverts back to the solution y(t).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 620, height: 300, originX: 0, originY: 0, scale: 1 });
                        var phase = 0;
                        var t = 0;
                        var running = true;

                        VizEngine.createButton(controls, 'Restart', function() { phase = 0; t = 0; running = true; });

                        var boxes = [
                            { label: 'ODE in t-space', sub: "y'' + 3y' + 2y = e^{-t}", x: 60, color: '#58a6ff' },
                            { label: 'Algebraic in s-space', sub: '(s²+3s+2)Y(s) = 1/(s+1) + 1', x: 240, color: '#3fb9a0' },
                            { label: 'Solved Y(s)', sub: 'Y(s) = [1+s+1] / [(s+1)(s+2)]', x: 420, color: '#f0883e' },
                            { label: 'Solution y(t)', sub: 'y(t) = e^{-t} - e^{-2t}', x: 580, color: '#3fb950' }
                        ];
                        var arrows = [
                            { from: 0, to: 1, label: 'L{·}', color: '#bc8cff' },
                            { from: 1, to: 2, label: 'algebra', color: '#f778ba' },
                            { from: 2, to: 3, label: 'L^{-1}{·}', color: '#d29922' }
                        ];

                        function drawBox(b, alpha) {
                            var ctx = viz.ctx;
                            var bw = 140, bh = 70;
                            var bx = b.x - bw / 2, by = 115 - bh / 2;
                            ctx.globalAlpha = alpha;
                            ctx.fillStyle = b.color + '22';
                            ctx.strokeStyle = b.color;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.roundRect ? ctx.roundRect(bx, by, bw, bh, 8) : ctx.rect(bx, by, bw, bh);
                            ctx.fill(); ctx.stroke();
                            ctx.fillStyle = b.color;
                            ctx.font = 'bold 11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText(b.label, b.x, 100);
                            ctx.fillStyle = '#c9d1d9';
                            ctx.font = '9px -apple-system,sans-serif';
                            ctx.fillText(b.sub, b.x, 122);
                            ctx.globalAlpha = 1;
                        }

                        function drawArrow(from, to, label, color, progress) {
                            var ctx = viz.ctx;
                            var x1 = boxes[from].x + 70, x2 = boxes[to].x - 70;
                            var xEnd = x1 + (x2 - x1) * Math.min(1, progress);
                            var y = 115;
                            ctx.strokeStyle = color; ctx.lineWidth = 2.5;
                            ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(xEnd, y); ctx.stroke();
                            if (progress >= 1) {
                                ctx.fillStyle = color;
                                ctx.beginPath();
                                ctx.moveTo(x2, y);
                                ctx.lineTo(x2 - 10, y - 6);
                                ctx.lineTo(x2 - 10, y + 6);
                                ctx.closePath(); ctx.fill();
                                ctx.fillStyle = color;
                                ctx.font = 'bold 11px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                                ctx.fillText(label, (x1 + x2) / 2, y - 6);
                            }
                        }

                        viz.animate(function(ts) {
                            if (!running) return;
                            t += 0.016;
                            viz.clear();
                            var ctx = viz.ctx;

                            // Title
                            ctx.fillStyle = '#f0f6fc';
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText('The Laplace Pipeline', viz.width / 2, 30);

                            // Steps: each box appears after 1.5s, each arrow animates over 0.8s
                            var STEP = 1.5;
                            var numBoxes = Math.min(4, Math.floor(t / STEP) + 1);
                            var arrowPhase = (t % STEP) / 0.8;

                            for (var i = 0; i < numBoxes; i++) {
                                var alpha = i < numBoxes - 1 ? 1 : Math.min(1, (t - (numBoxes - 1) * STEP) / 0.5);
                                drawBox(boxes[i], alpha);
                            }

                            for (var j = 0; j < numBoxes - 1; j++) {
                                var ap = j < numBoxes - 2 ? 1 : Math.min(1, arrowPhase);
                                drawArrow(j, j + 1, arrows[j].label, arrows[j].color, ap);
                            }

                            // Step labels below
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            var stepLabels = ['Step 1: Transform', 'Step 2: Solve', 'Step 3: Invert'];
                            var stepX = [150, 330, 500];
                            for (var k = 0; k < Math.min(3, numBoxes - 1); k++) {
                                ctx.fillStyle = arrows[k].color;
                                ctx.fillText(stepLabels[k], stepX[k], 160);
                            }

                            if (numBoxes >= 4 && t > 4 * STEP + 1) running = false;
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'The Laplace transform converts an ODE into what kind of equation? Why is this advantageous?',
                    hint: 'Think about what happens to derivatives under the transform.',
                    solution: 'The Laplace transform converts an ODE into an algebraic equation in the variable \\(s\\). This is advantageous because algebraic equations are generally much easier to solve than differential equations — they involve only arithmetic operations and factoring, not differentiation or integration.'
                },
                {
                    question: 'List two types of forcing functions for which the Laplace transform is particularly convenient compared to variation of parameters.',
                    hint: 'Think about discontinuous or instantaneous inputs.',
                    solution: 'The Laplace transform is particularly convenient for (1) step functions (Heaviside), which model switches that turn on at some time \\(t = a\\), and (2) impulse functions (Dirac delta), which model instantaneous impacts or shocks. Both are awkward to handle with variation of parameters but have clean, well-defined Laplace transforms.'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Definition & Basic Properties
        // ================================================================
        {
            id: 'sec-definition',
            title: 'Definition & Basic Properties',
            content: `
<h2>Definition &amp; Basic Properties</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Laplace Transform)</div>
    <div class="env-body">
        <p>The <strong>Laplace transform</strong> of a function \\(f(t)\\) defined for \\(t \\geq 0\\) is</p>
        \\[F(s) = \\mathcal{L}\\{f(t)\\} = \\int_0^{\\infty} e^{-st} f(t)\\, dt,\\]
        <p>provided this improper integral converges. The variable \\(s\\) is in general a complex number, but in most ODE applications it is treated as a real number larger than some threshold.</p>
    </div>
</div>

<p>The transform \\(F(s)\\) is a function of \\(s\\); we say \\(f(t)\\) lives in the <em>time domain</em> and \\(F(s)\\) lives in the <em>s-domain</em> (or frequency domain). Capital letters conventionally denote transforms: \\(Y(s) = \\mathcal{L}\\{y(t)\\}\\), \\(G(s) = \\mathcal{L}\\{g(t)\\}\\), and so on.</p>

<h3>Existence Conditions</h3>

<p>The integral \\(\\int_0^\\infty e^{-st}f(t)\\,dt\\) converges when \\(e^{-st}\\) damps \\(f(t)\\) fast enough. This holds when \\(f\\) is <em>piecewise continuous</em> and of <em>exponential order</em>: there exist constants \\(M, c, T > 0\\) such that \\(|f(t)| \\leq M e^{ct}\\) for all \\(t > T\\). Then \\(\\mathcal{L}\\{f\\}\\) exists for all \\(s > c\\).</p>

<h3>A First Calculation: \\(f(t) = 1\\)</h3>

<p>For \\(f(t) = 1\\):</p>
\\[\\mathcal{L}\\{1\\} = \\int_0^{\\infty} e^{-st} \\cdot 1\\, dt = \\left[\\frac{e^{-st}}{-s}\\right]_0^{\\infty} = 0 - \\frac{1}{-s} = \\frac{1}{s}, \\quad s > 0.\\]

<h3>A Second Calculation: \\(f(t) = e^{at}\\)</h3>

\\[\\mathcal{L}\\{e^{at}\\} = \\int_0^{\\infty} e^{-st} e^{at}\\, dt = \\int_0^{\\infty} e^{-(s-a)t}\\, dt = \\frac{1}{s-a}, \\quad s > a.\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 10.1 (Linearity)</div>
    <div class="env-body">
        <p>The Laplace transform is linear: for constants \\(c_1, c_2\\),</p>
        \\[\\mathcal{L}\\{c_1 f(t) + c_2 g(t)\\} = c_1 \\mathcal{L}\\{f(t)\\} + c_2 \\mathcal{L}\\{g(t)\\}.\\]
        <p>This follows immediately from linearity of the integral.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example</div>
    <div class="env-body">
        <p>Find \\(\\mathcal{L}\\{3 + 5e^{2t}\\}\\).</p>
        <p>By linearity: \\(\\mathcal{L}\\{3 + 5e^{2t}\\} = 3 \\cdot \\frac{1}{s} + 5 \\cdot \\frac{1}{s-2} = \\frac{3}{s} + \\frac{5}{s-2}\\), valid for \\(s > 2\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-laplace-integral"></div>
`,
            visualizations: [
                {
                    id: 'viz-laplace-integral',
                    title: 'The Laplace Integral: e^{-st}f(t) and Its Area F(s)',
                    description: 'Watch how the integrand e^{-st}f(t) changes as s varies. For large s, the exponential damps f quickly; for small s, it damps slowly. The shaded area is F(s). Choose f(t) and drag s to see F(s) update.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 620, height: 360, originX: 60, originY: 280, scale: 50 });
                        var sVal = 1.5;
                        var fChoice = 0; // 0=1, 1=e^t, 2=sin(t), 3=t
                        var fNames = ['f(t) = 1', 'f(t) = e^{0.5t}', 'f(t) = sin(t)', 'f(t) = t'];
                        var fFuncs = [
                            function(t) { return 1; },
                            function(t) { return Math.exp(0.5 * t); },
                            function(t) { return Math.sin(t); },
                            function(t) { return t; }
                        ];
                        var fTransforms = [
                            function(s) { return s > 0 ? 1 / s : null; },
                            function(s) { return s > 0.5 ? 1 / (s - 0.5) : null; },
                            function(s) { return s > 0 ? 1 / (s * s + 1) : null; },
                            function(s) { return s > 0 ? 1 / (s * s) : null; }
                        ];

                        VizEngine.createSlider(controls, 's', 0.2, 4, sVal, 0.05, function(v) { sVal = v; draw(); });

                        // Buttons for f choice
                        var fDiv = document.createElement('div');
                        fDiv.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;';
                        controls.appendChild(fDiv);
                        fNames.forEach(function(name, i) {
                            var btn = document.createElement('button');
                            btn.textContent = name;
                            btn.style.cssText = 'padding:3px 8px;border:1px solid #30363d;border-radius:4px;background:#1a1a40;color:#c9d1d9;font-size:0.78rem;cursor:pointer;';
                            btn.addEventListener('click', function() { fChoice = i; draw(); });
                            fDiv.appendChild(btn);
                        });

                        function numericalIntegral(f, tMax, steps) {
                            var dt = tMax / steps, sum = 0;
                            for (var i = 0; i < steps; i++) {
                                var ti = (i + 0.5) * dt;
                                sum += f(ti) * dt;
                            }
                            return sum;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var f = fFuncs[fChoice];
                            var integrand = function(t) { return Math.exp(-sVal * t) * f(t); };
                            var tMax = Math.min(10, 8 / sVal);

                            // Shade area under integrand
                            viz.shadeBetween(integrand, function() { return 0; }, 0, tMax, viz.colors.blue + '33', 400);

                            // Draw original f(t) (faint)
                            viz.drawFunction(f, 0, Math.min(4, tMax), viz.colors.orange + '66', 1.5, 200);

                            // Draw integrand e^{-st}f(t)
                            viz.drawFunction(integrand, 0, tMax, viz.colors.blue, 2.5, 400);

                            // Draw e^{-st} envelope
                            viz.drawFunction(function(t) { return Math.exp(-sVal * t); }, 0, tMax, viz.colors.purple + '88', 1, 200);

                            // Labels
                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
                            ctx.fillText('e^{-st}f(t)', 8, 40);
                            ctx.fillStyle = viz.colors.orange + 'aa';
                            ctx.fillText('f(t)', 8, 58);
                            ctx.fillStyle = viz.colors.purple + 'aa';
                            ctx.fillText('e^{-st}', 8, 76);

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('t', viz.width - 16, viz.originY - 8);
                            ctx.textAlign = 'right';
                            ctx.fillText('y', viz.originX + 16, 16);

                            // Compute F(s)
                            var Fs = fTransforms[fChoice](sVal);
                            var FsNum = numericalIntegral(integrand, tMax + 5, 600);
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'right'; ctx.textBaseline = 'top';
                            var display = Fs !== null ? 'F(' + sVal.toFixed(2) + ') = ' + Fs.toFixed(3) + '  (exact)' : 'F(s) undefined at s=' + sVal.toFixed(2);
                            ctx.fillText(display, viz.width - 10, 10);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('Numerical: ' + FsNum.toFixed(3), viz.width - 10, 28);
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.fillText('s = ' + sVal.toFixed(2) + ',  ' + fNames[fChoice], viz.width - 10, 46);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute \\(\\mathcal{L}\\{e^{-3t}\\}\\) directly from the definition.',
                    hint: 'Use the formula \\(\\int_0^\\infty e^{-st} e^{-3t}\\,dt = \\int_0^\\infty e^{-(s+3)t}\\,dt\\).',
                    solution: '\\[\\mathcal{L}\\{e^{-3t}\\} = \\int_0^\\infty e^{-st} e^{-3t}\\,dt = \\int_0^\\infty e^{-(s+3)t}\\,dt = \\frac{1}{s+3}, \\quad s > -3.\\]'
                },
                {
                    question: 'Using linearity, find \\(\\mathcal{L}\\{4 - 2e^{5t}\\}\\).',
                    hint: 'Apply the transform term by term.',
                    solution: '\\[\\mathcal{L}\\{4 - 2e^{5t}\\} = 4 \\cdot \\frac{1}{s} - 2 \\cdot \\frac{1}{s-5} = \\frac{4}{s} - \\frac{2}{s-5}, \\quad s > 5.\\]'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Transform Table
        // ================================================================
        {
            id: 'sec-table',
            title: 'Transform Table',
            content: `
<h2>Transform Table</h2>

<p>In practice, Laplace transforms are looked up in a table rather than computed from scratch. Below are the most important entries.</p>

<h3>Core Transforms</h3>

<table style="width:100%;border-collapse:collapse;margin:1em 0;">
    <thead>
        <tr style="background:#1a1a40;color:#58a6ff;">
            <th style="padding:8px;text-align:left;border-bottom:1px solid #30363d;">\\(f(t)\\)</th>
            <th style="padding:8px;text-align:left;border-bottom:1px solid #30363d;">\\(F(s) = \\mathcal{L}\\{f(t)\\}\\)</th>
            <th style="padding:8px;text-align:left;border-bottom:1px solid #30363d;">Condition</th>
        </tr>
    </thead>
    <tbody>
        <tr><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(1\\)</td><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(\\dfrac{1}{s}\\)</td><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(s > 0\\)</td></tr>
        <tr><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(t^n\\) (\\(n = 0,1,2,\\ldots\\))</td><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(\\dfrac{n!}{s^{n+1}}\\)</td><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(s > 0\\)</td></tr>
        <tr><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(e^{at}\\)</td><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(\\dfrac{1}{s-a}\\)</td><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(s > a\\)</td></tr>
        <tr><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(\\sin(\\omega t)\\)</td><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(\\dfrac{\\omega}{s^2 + \\omega^2}\\)</td><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(s > 0\\)</td></tr>
        <tr><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(\\cos(\\omega t)\\)</td><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(\\dfrac{s}{s^2 + \\omega^2}\\)</td><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(s > 0\\)</td></tr>
        <tr><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(e^{at}\\sin(\\omega t)\\)</td><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(\\dfrac{\\omega}{(s-a)^2 + \\omega^2}\\)</td><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(s > a\\)</td></tr>
        <tr><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(e^{at}\\cos(\\omega t)\\)</td><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(\\dfrac{s-a}{(s-a)^2 + \\omega^2}\\)</td><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(s > a\\)</td></tr>
        <tr><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(u_c(t)\\) (Heaviside step at \\(c\\))</td><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(\\dfrac{e^{-cs}}{s}\\)</td><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(s > 0\\)</td></tr>
        <tr><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(\\delta(t - c)\\) (Dirac delta at \\(c\\))</td><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(e^{-cs}\\)</td><td style="padding:6px 8px;border-bottom:1px solid #21262d;">\\(c \\geq 0\\)</td></tr>
        <tr><td style="padding:6px 8px;">\\(t^n e^{at}\\)</td><td style="padding:6px 8px;">\\(\\dfrac{n!}{(s-a)^{n+1}}\\)</td><td style="padding:6px 8px;">\\(s > a\\)</td></tr>
    </tbody>
</table>

<div class="env-block remark">
    <div class="env-title">How to Derive These</div>
    <div class="env-body">
        <p>All entries in the table follow from the definition by direct integration, often using integration by parts repeatedly. For example, \\(\\mathcal{L}\\{t^n\\}\\) is derived by repeated integration by parts, yielding the recursive formula \\(\\mathcal{L}\\{t^n\\} = \\frac{n}{s} \\mathcal{L}\\{t^{n-1}\\}\\), which telescopes to \\(n!/s^{n+1}\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-transform-table"></div>
`,
            visualizations: [
                {
                    id: 'viz-transform-table',
                    title: 'Interactive Transform Pair Explorer',
                    description: 'Click any function in the table to see its time-domain graph on the left and its s-domain transform on the right. Watch how the shape of f(t) determines the shape of F(s).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 640, height: 340, originX: 0, originY: 0, scale: 1 });
                        var selected = 0;

                        var entries = [
                            { name: '1', f: function(t) { return 1; }, F: function(s) { return 1/s; }, fLabel: 'f(t) = 1', FLabel: 'F(s) = 1/s' },
                            { name: 't', f: function(t) { return t; }, F: function(s) { return 1/(s*s); }, fLabel: 'f(t) = t', FLabel: 'F(s) = 1/s²' },
                            { name: 't²', f: function(t) { return t*t; }, F: function(s) { return 2/(s*s*s); }, fLabel: 'f(t) = t²', FLabel: 'F(s) = 2/s³' },
                            { name: 'e^{t}', f: function(t) { return Math.exp(t); }, F: function(s) { return s > 1 ? 1/(s-1) : null; }, fLabel: 'f(t) = e^t', FLabel: 'F(s) = 1/(s−1), s>1' },
                            { name: 'e^{-t}', f: function(t) { return Math.exp(-t); }, F: function(s) { return 1/(s+1); }, fLabel: 'f(t) = e^{-t}', FLabel: 'F(s) = 1/(s+1)' },
                            { name: 'sin(t)', f: function(t) { return Math.sin(t); }, F: function(s) { return 1/(s*s+1); }, fLabel: 'f(t) = sin(t)', FLabel: 'F(s) = 1/(s²+1)' },
                            { name: 'cos(t)', f: function(t) { return Math.cos(t); }, F: function(s) { return s/(s*s+1); }, fLabel: 'f(t) = cos(t)', FLabel: 'F(s) = s/(s²+1)' },
                            { name: 'u(t-2)', f: function(t) { return t >= 2 ? 1 : 0; }, F: function(s) { return Math.exp(-2*s)/s; }, fLabel: 'f(t) = u(t−2)', FLabel: 'F(s) = e^{-2s}/s' }
                        ];

                        // Selector row
                        var selDiv = document.createElement('div');
                        selDiv.style.cssText = 'display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;';
                        controls.appendChild(selDiv);
                        entries.forEach(function(e, i) {
                            var btn = document.createElement('button');
                            btn.textContent = e.name;
                            btn.style.cssText = 'padding:3px 9px;border:1px solid #30363d;border-radius:4px;background:#1a1a40;color:#c9d1d9;font-size:0.8rem;cursor:pointer;';
                            btn.addEventListener('click', function() { selected = i; draw(); });
                            selDiv.appendChild(btn);
                        });

                        function drawPanel(offsetX, width, height, xMax, yMax, fn, color, xlabel, ylabel, title) {
                            var ctx = viz.ctx;
                            var padL = 40, padB = 30, padT = 30;
                            var plotW = width - padL - 20, plotH = height - padT - padB;

                            // Background
                            ctx.fillStyle = '#0f1117';
                            ctx.fillRect(offsetX, padT, width, plotH);

                            // Grid
                            ctx.strokeStyle = '#1a1a40'; ctx.lineWidth = 0.5;
                            for (var gx = 0; gx <= 4; gx++) {
                                var px = offsetX + padL + gx * plotW / 4;
                                ctx.beginPath(); ctx.moveTo(px, padT); ctx.lineTo(px, padT + plotH); ctx.stroke();
                            }
                            for (var gy = 0; gy <= 4; gy++) {
                                var py = padT + gy * plotH / 4;
                                ctx.beginPath(); ctx.moveTo(offsetX + padL, py); ctx.lineTo(offsetX + padL + plotW, py); ctx.stroke();
                            }

                            // Axes
                            var axisY = padT + plotH * yMax / (yMax + 0.2 * yMax + 0.1);
                            axisY = padT + plotH * 0.85;
                            ctx.strokeStyle = '#4a4a7a'; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(offsetX + padL, axisY); ctx.lineTo(offsetX + padL + plotW, axisY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(offsetX + padL, padT); ctx.lineTo(offsetX + padL, padT + plotH); ctx.stroke();

                            // Title
                            ctx.fillStyle = '#8b949e'; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText(title, offsetX + padL + plotW / 2, padT / 2 + 2);

                            // Axis labels
                            ctx.fillStyle = '#8b949e'; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(xlabel, offsetX + padL + plotW, axisY + 14);
                            ctx.textAlign = 'right';
                            ctx.fillText(ylabel, offsetX + padL - 4, padT + 6);

                            // Plot function
                            ctx.strokeStyle = color; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            var steps = 300;
                            for (var i = 0; i <= steps; i++) {
                                var x = xMax * i / steps;
                                var y = fn(x);
                                if (y === null || !isFinite(y) || y > yMax * 2) { started = false; continue; }
                                var screenX = offsetX + padL + x / xMax * plotW;
                                var screenY = axisY - (y / yMax) * (axisY - padT - 10);
                                if (!started) { ctx.moveTo(screenX, screenY); started = true; }
                                else { ctx.lineTo(screenX, screenY); }
                            }
                            ctx.stroke();

                            // x-axis tick labels
                            ctx.fillStyle = '#8b949e'; ctx.font = '9px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var tick = 1; tick <= 4; tick++) {
                                var tv = Math.round(xMax * tick / 4 * 10) / 10;
                                ctx.fillText(tv, offsetX + padL + tick * plotW / 4, axisY + 4);
                            }
                        }

                        function draw() {
                            viz.clear();
                            var e = entries[selected];
                            var half = viz.width / 2;
                            drawPanel(0, half, viz.height, 5, 2, e.f, viz.colors.blue, 't', 'y', e.fLabel);
                            drawPanel(half, half, viz.height, 5, 2, e.F, viz.colors.orange, 's', 'F', e.FLabel);

                            // Divider
                            var ctx = viz.ctx;
                            ctx.strokeStyle = '#30363d'; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(half, 0); ctx.lineTo(half, viz.height); ctx.stroke();

                            // Arrow
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText('L{·}', half, viz.height / 2 + 10);
                            ctx.font = '9px -apple-system,sans-serif';
                            ctx.fillText('\u2192', half + 18, viz.height / 2 + 10);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Using the table, find \\(\\mathcal{L}\\{t^3\\}\\).',
                    hint: 'Use the formula \\(\\mathcal{L}\\{t^n\\} = n!/s^{n+1}\\).',
                    solution: '\\(\\mathcal{L}\\{t^3\\} = 3!/s^4 = 6/s^4\\), for \\(s > 0\\).'
                },
                {
                    question: 'Find \\(\\mathcal{L}\\{\\sin(3t)\\}\\) and \\(\\mathcal{L}\\{\\cos(3t)\\}\\).',
                    hint: 'Use \\(\\omega = 3\\) in the sine and cosine entries.',
                    solution: '\\(\\mathcal{L}\\{\\sin(3t)\\} = \\dfrac{3}{s^2 + 9}\\) and \\(\\mathcal{L}\\{\\cos(3t)\\} = \\dfrac{s}{s^2 + 9}\\), both for \\(s > 0\\).'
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

<p>The transform table becomes far more powerful when combined with a handful of algebraic properties. These let you build up complex transforms from simple pieces.</p>

<h3>Derivative Rule</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.2 (Transform of Derivatives)</div>
    <div class="env-body">
        <p>If \\(\\mathcal{L}\\{f(t)\\} = F(s)\\), then</p>
        \\[\\mathcal{L}\\{f'(t)\\} = sF(s) - f(0),\\]
        \\[\\mathcal{L}\\{f''(t)\\} = s^2 F(s) - sf(0) - f'(0).\\]
        <p>In general, \\(\\mathcal{L}\\{f^{(n)}(t)\\} = s^n F(s) - s^{n-1}f(0) - \\cdots - f^{(n-1)}(0)\\).</p>
    </div>
</div>

<p>This is the key theorem for solving ODEs. Differentiation in the time domain becomes multiplication by \\(s\\) (minus initial conditions) in the \\(s\\)-domain. The initial conditions enter automatically.</p>

<h3>First Shifting Theorem (s-Shifting)</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.3 (First Shifting Theorem)</div>
    <div class="env-body">
        <p>If \\(\\mathcal{L}\\{f(t)\\} = F(s)\\), then</p>
        \\[\\mathcal{L}\\{e^{at} f(t)\\} = F(s - a).\\]
    </div>
</div>

<p>Multiplying \\(f(t)\\) by \\(e^{at}\\) shifts the transform \\(F(s)\\) to the right by \\(a\\). This is how entries like \\(e^{at}\\sin(\\omega t)\\) arise in the table.</p>

<h3>Second Shifting Theorem (t-Shifting)</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.4 (Second Shifting Theorem)</div>
    <div class="env-body">
        <p>If \\(\\mathcal{L}\\{f(t)\\} = F(s)\\), then for \\(c \\geq 0\\),</p>
        \\[\\mathcal{L}\\{u_c(t) f(t-c)\\} = e^{-cs} F(s),\\]
        <p>where \\(u_c(t) = u(t-c)\\) is the Heaviside step function turned on at \\(t = c\\).</p>
    </div>
</div>

<p>Delaying a signal by \\(c\\) units in time multiplies its transform by \\(e^{-cs}\\). This is the basis for handling piecewise-defined forcing functions.</p>

<h3>Convolution Theorem</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.5 (Convolution Theorem)</div>
    <div class="env-body">
        <p>The <strong>convolution</strong> of \\(f\\) and \\(g\\) is</p>
        \\[(f * g)(t) = \\int_0^t f(\\tau) g(t - \\tau)\\, d\\tau.\\]
        <p>Then \\(\\mathcal{L}\\{f * g\\} = F(s) \\cdot G(s)\\). Conversely, \\(\\mathcal{L}^{-1}\\{F(s) G(s)\\} = (f * g)(t)\\).</p>
    </div>
</div>

<p>Convolution in time corresponds to multiplication in the \\(s\\)-domain. This makes the convolution theorem extremely useful for inverting products of transforms.</p>

<div class="env-block example">
    <div class="env-title">Example: Using the Derivative Rule</div>
    <div class="env-body">
        <p>Suppose \\(\\mathcal{L}\\{y\\} = Y(s)\\) and \\(y(0) = 1\\), \\(y'(0) = -2\\). Then</p>
        \\[\\mathcal{L}\\{y''\\} = s^2 Y(s) - s \\cdot 1 - (-2) = s^2 Y(s) - s + 2.\\]
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-step-function"></div>
`,
            visualizations: [
                {
                    id: 'viz-step-function',
                    title: 'Heaviside Step Function and t-Shifted Signals',
                    description: 'Explore the Heaviside step function u(t-c), ramp functions, and how shifting in time multiplies the transform by e^{-cs}. Drag the shift parameter c.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 620, height: 320, originX: 70, originY: 230, scale: 55 });
                        var cVal = 1.5;
                        var mode = 0; // 0=step, 1=ramp, 2=shifted sin, 3=rectangular pulse

                        VizEngine.createSlider(controls, 'shift c', 0, 3, cVal, 0.05, function(v) { cVal = v; draw(); });

                        var modeDiv = document.createElement('div');
                        modeDiv.style.cssText = 'display:flex;gap:6px;margin-top:6px;';
                        controls.appendChild(modeDiv);
                        ['Step u(t-c)', 'Ramp r(t-c)', 'Shifted sin', 'Rect pulse'].forEach(function(name, i) {
                            var btn = document.createElement('button');
                            btn.textContent = name;
                            btn.style.cssText = 'padding:3px 8px;border:1px solid #30363d;border-radius:4px;background:#1a1a40;color:#c9d1d9;font-size:0.78rem;cursor:pointer;';
                            btn.addEventListener('click', function() { mode = i; draw(); });
                            modeDiv.appendChild(btn);
                        });

                        function getFunc() {
                            if (mode === 0) return {
                                f: function(t) { return t >= cVal ? 1 : 0; },
                                label: 'u(t-' + cVal.toFixed(2) + ')',
                                Fs: 'e^{-' + cVal.toFixed(2) + 's}/s'
                            };
                            if (mode === 1) return {
                                f: function(t) { return t >= cVal ? (t - cVal) : 0; },
                                label: '(t-' + cVal.toFixed(2) + ')u(t-' + cVal.toFixed(2) + ')',
                                Fs: 'e^{-cs}/s²'
                            };
                            if (mode === 2) return {
                                f: function(t) { return t >= cVal ? Math.sin(t - cVal) : 0; },
                                label: 'sin(t-' + cVal.toFixed(2) + ')u(t-' + cVal.toFixed(2) + ')',
                                Fs: 'e^{-cs}/(s²+1)'
                            };
                            return {
                                f: function(t) { return (t >= cVal && t < cVal + 1) ? 1 : 0; },
                                label: 'rect pulse at c=' + cVal.toFixed(2),
                                Fs: 'e^{-cs}(1-e^{-s})/s'
                            };
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var entry = getFunc();
                            var f = entry.f;

                            // Draw the function
                            var ctx = viz.ctx;
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var steps = 500;
                            var tMax = 5;
                            var prevY = null;
                            for (var i = 0; i <= steps; i++) {
                                var t = tMax * i / steps;
                                var y = f(t);
                                var [sx, sy] = viz.toScreen(t, y);
                                if (i === 0) { ctx.moveTo(sx, sy); }
                                else {
                                    // detect discontinuity
                                    if (prevY !== null && Math.abs(y - prevY) > 0.5) {
                                        var [sx2] = viz.toScreen(t, prevY);
                                        ctx.lineTo(sx2, sy);
                                    }
                                    ctx.lineTo(sx, sy);
                                }
                                prevY = y;
                            }
                            ctx.stroke();

                            // Mark c with dashed vertical line
                            var [csx] = viz.toScreen(cVal, 0);
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
                            ctx.beginPath(); ctx.moveTo(csx, 0); ctx.lineTo(csx, viz.height); ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                            ctx.fillText('c = ' + cVal.toFixed(2), csx, viz.originY - 5);

                            // Labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('f(t) = ' + entry.label, 80, 10);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('L{f} = ' + entry.Fs, 80, 28);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('t', viz.width - 12, viz.originY - 15);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'If \\(y(0) = 2\\), \\(y\'(0) = 0\\), and \\(\\mathcal{L}\\{y\\} = Y(s)\\), express \\(\\mathcal{L}\\{y\'\' + 4y\\}\\) in terms of \\(Y(s)\\).',
                    hint: 'Apply the derivative rule to \\(y\'\'\\) and use linearity.',
                    solution: '\\(\\mathcal{L}\\{y\'\'\\} = s^2 Y(s) - s \\cdot 2 - 0 = s^2 Y(s) - 2s\\). Therefore \\(\\mathcal{L}\\{y\'\' + 4y\\} = s^2 Y(s) - 2s + 4Y(s) = (s^2 + 4)Y(s) - 2s\\).'
                },
                {
                    question: 'Use the first shifting theorem to find \\(\\mathcal{L}\\{e^{-2t}\\cos(3t)\\}\\).',
                    hint: 'Start from \\(\\mathcal{L}\\{\\cos(3t)\\} = s/(s^2+9)\\) and shift \\(s \\to s+2\\).',
                    solution: '\\(\\mathcal{L}\\{\\cos(3t)\\} = \\dfrac{s}{s^2+9}\\). Replacing \\(s\\) by \\(s+2\\): \\(\\mathcal{L}\\{e^{-2t}\\cos(3t)\\} = \\dfrac{s+2}{(s+2)^2+9}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Inverse Transform
        // ================================================================
        {
            id: 'sec-inverse',
            title: 'Inverse Transform',
            content: `
<h2>Inverse Laplace Transform</h2>

<p>Given \\(F(s)\\), finding \\(f(t) = \\mathcal{L}^{-1}\\{F(s)\\}\\) is the inverse problem. In principle, this requires a contour integral in the complex plane (the Bromwich integral), but in practice for rational \\(F(s)\\) it reduces to <strong>partial fraction decomposition</strong> followed by table lookup.</p>

<h3>Partial Fraction Decomposition</h3>

<p>If \\(F(s) = P(s)/Q(s)\\) is a ratio of polynomials with \\(\\deg P < \\deg Q\\), decompose \\(F(s)\\) into simpler fractions whose inverses are in the table.</p>

<div class="env-block example">
    <div class="env-title">Example: Distinct Linear Factors</div>
    <div class="env-body">
        <p>Find \\(\\mathcal{L}^{-1}\\left\\{\\dfrac{2s+1}{s^2-s-2}\\right\\}\\).</p>
        <p>Factor the denominator: \\(s^2 - s - 2 = (s-2)(s+1)\\). Write</p>
        \\[\\frac{2s+1}{(s-2)(s+1)} = \\frac{A}{s-2} + \\frac{B}{s+1}.\\]
        <p>Multiply both sides by \\((s-2)(s+1)\\):</p>
        \\[2s + 1 = A(s+1) + B(s-2).\\]
        <p>Set \\(s = 2\\): \\(5 = 3A \\Rightarrow A = 5/3\\). Set \\(s = -1\\): \\(-1 = -3B \\Rightarrow B = 1/3\\).</p>
        <p>Therefore \\(\\mathcal{L}^{-1}\\{F(s)\\} = \\frac{5}{3}e^{2t} + \\frac{1}{3}e^{-t}\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Repeated Factors</div>
    <div class="env-body">
        <p>For \\(F(s) = \\dfrac{1}{(s+2)^2}\\), note this is \\(\\dfrac{1!}{(s-(-2))^{1+1}}\\), matching \\(\\mathcal{L}\\{te^{-2t}\\}\\). So \\(\\mathcal{L}^{-1}\\{F(s)\\} = te^{-2t}\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Irreducible Quadratic</div>
    <div class="env-body">
        <p>Find \\(\\mathcal{L}^{-1}\\left\\{\\dfrac{3s+5}{s^2+2s+5}\\right\\}\\).</p>
        <p>Complete the square: \\(s^2+2s+5 = (s+1)^2 + 4\\). Write</p>
        \\[\\frac{3s+5}{(s+1)^2+4} = \\frac{3(s+1)+2}{(s+1)^2+4} = \\frac{3(s+1)}{(s+1)^2+4} + \\frac{2}{(s+1)^2+4}.\\]
        <p>Using the first shifting theorem with \\(a = -1\\), \\(\\omega = 2\\):</p>
        \\[f(t) = 3e^{-t}\\cos(2t) + e^{-t}\\sin(2t).\\]
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-partial-fractions"></div>
`,
            visualizations: [
                {
                    id: 'viz-partial-fractions',
                    title: 'Partial Fraction Decomposition: Step-by-Step',
                    description: 'Choose from several F(s) examples and watch the decomposition animate: the combined fraction splits into simpler pieces, each matched to a table entry, and the pieces recombine in time domain.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 640, height: 360, originX: 0, originY: 0, scale: 1 });
                        var example = 0;
                        var animT = 0;
                        var animRunning = false;
                        var animId = null;

                        var examples = [
                            {
                                Fs: '1 / [(s-1)(s+2)]',
                                steps: [
                                    'F(s) = 1 / [(s−1)(s+2)]',
                                    '     = A/(s−1) + B/(s+2)',
                                    'Set s=1:  1 = 3A  →  A = 1/3',
                                    'Set s=-2: 1 = -3B  →  B = -1/3',
                                    'F(s) = (1/3)/(s−1) − (1/3)/(s+2)',
                                    'f(t) = (1/3)e^t − (1/3)e^{-2t}'
                                ],
                                f: function(t) { return (1/3)*Math.exp(t) - (1/3)*Math.exp(-2*t); },
                                fLabel: '(1/3)e^t − (1/3)e^{-2t}'
                            },
                            {
                                Fs: '(2s+3) / (s²+3s+2)',
                                steps: [
                                    'F(s) = (2s+3) / (s²+3s+2)',
                                    '     = (2s+3) / [(s+1)(s+2)]',
                                    '     = A/(s+1) + B/(s+2)',
                                    'Set s=-1: 1 = A(-1+2) = A  →  A = 1',
                                    'Set s=-2: -1 = B(-2+1) = -B  →  B = 1',
                                    'f(t) = e^{-t} + e^{-2t}'
                                ],
                                f: function(t) { return Math.exp(-t) + Math.exp(-2*t); },
                                fLabel: 'e^{-t} + e^{-2t}'
                            },
                            {
                                Fs: '1 / (s²+4)',
                                steps: [
                                    'F(s) = 1 / (s²+4)',
                                    '     = (1/2) · 2 / (s²+4)',
                                    'Matches L{sin(2t)} = 2/(s²+4)',
                                    'F(s) = (1/2) · L{sin(2t)}',
                                    '  — no partial fractions needed —',
                                    'f(t) = (1/2)sin(2t)'
                                ],
                                f: function(t) { return 0.5*Math.sin(2*t); },
                                fLabel: '(1/2)sin(2t)'
                            }
                        ];

                        var exDiv = document.createElement('div');
                        exDiv.style.cssText = 'display:flex;gap:6px;margin-bottom:8px;';
                        controls.appendChild(exDiv);
                        examples.forEach(function(ex, i) {
                            var btn = document.createElement('button');
                            btn.textContent = 'Example ' + (i+1);
                            btn.style.cssText = 'padding:3px 10px;border:1px solid #30363d;border-radius:4px;background:#1a1a40;color:#c9d1d9;font-size:0.8rem;cursor:pointer;';
                            btn.addEventListener('click', function() { example = i; animT = 0; animRunning = true; draw(0); });
                            exDiv.appendChild(btn);
                        });
                        VizEngine.createButton(controls, 'Animate', function() { animT = 0; animRunning = true; });

                        function draw(t) {
                            viz.clear();
                            var ctx = viz.ctx;
                            var ex = examples[example];
                            var numSteps = Math.min(ex.steps.length, Math.floor(animT / 0.9) + 1);

                            // Left panel: algebra steps
                            ctx.fillStyle = '#0f1117';
                            ctx.fillRect(0, 0, 300, viz.height);

                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
                            ctx.fillText('Partial Fractions:', 16, 24);

                            for (var i = 0; i < numSteps; i++) {
                                var alpha = i < numSteps - 1 ? 1 : Math.min(1, (animT - i * 0.9) / 0.5);
                                ctx.globalAlpha = alpha;
                                var isResult = (i === ex.steps.length - 1);
                                ctx.fillStyle = isResult ? viz.colors.orange : viz.colors.white;
                                ctx.font = (isResult ? 'bold ' : '') + '11px -apple-system,sans-serif';
                                ctx.fillText(ex.steps[i], 16, 55 + i * 42);
                                ctx.globalAlpha = 1;
                            }

                            // Right panel: time-domain graph
                            var px = 320, py = 30, pw = 280, ph = 240;
                            ctx.fillStyle = '#0f1117';
                            ctx.fillRect(px, py, pw, ph);

                            // Axes
                            var axY = py + ph * 0.6;
                            ctx.strokeStyle = '#4a4a7a'; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(px + 20, axY); ctx.lineTo(px + pw - 10, axY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(px + 20, py + 10); ctx.lineTo(px + 20, py + ph - 10); ctx.stroke();

                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText('t', px + pw - 8, axY + 12);
                            ctx.textAlign = 'right'; ctx.fillText('y', px + 28, py + 15);

                            var tMax = 3, yMax = 2;
                            if (numSteps >= ex.steps.length) {
                                ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                var started = false;
                                for (var j = 0; j <= 300; j++) {
                                    var tval = tMax * j / 300;
                                    var yval = ex.f(tval);
                                    if (!isFinite(yval)) { started = false; continue; }
                                    var sx = px + 20 + tval / tMax * (pw - 30);
                                    var sy = axY - (yval / yMax) * (axY - py - 20);
                                    if (!started) { ctx.moveTo(sx, sy); started = true; }
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                                ctx.fillStyle = viz.colors.orange;
                                ctx.font = 'bold 11px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText('f(t) = ' + ex.fLabel, px + pw / 2, py + ph + 6);
                            } else {
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                ctx.fillText('Solving...', px + pw / 2, py + ph / 2);
                            }
                        }

                        viz.animate(function() {
                            if (animRunning) {
                                animT += 0.03;
                                if (animT > examples[example].steps.length * 0.9 + 1) animRunning = false;
                            }
                            draw(animT);
                        });

                        draw(0);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find \\(\\mathcal{L}^{-1}\\left\\{\\dfrac{3}{(s+1)(s-2)}\\right\\}\\).',
                    hint: 'Decompose into \\(A/(s+1) + B/(s-2)\\), find \\(A\\) and \\(B\\) by cover-up.',
                    solution: '\\(\\dfrac{3}{(s+1)(s-2)} = \\dfrac{A}{s+1} + \\dfrac{B}{s-2}\\). Cover-up: \\(A = 3/(-1-2) = -1\\), \\(B = 3/(2+1) = 1\\). Therefore \\(f(t) = -e^{-t} + e^{2t}\\).'
                },
                {
                    question: 'Find \\(\\mathcal{L}^{-1}\\left\\{\\dfrac{s+3}{s^2+2s+10}\\right\\}\\).',
                    hint: 'Complete the square in the denominator: \\(s^2+2s+10 = (s+1)^2+9\\). Then write \\(s+3 = (s+1)+2\\).',
                    solution: '\\(\\dfrac{s+3}{(s+1)^2+9} = \\dfrac{(s+1)+2}{(s+1)^2+9} = \\dfrac{s+1}{(s+1)^2+9} + \\dfrac{2}{(s+1)^2+9} = \\dfrac{s+1}{(s+1)^2+9} + \\dfrac{2}{3} \\cdot \\dfrac{3}{(s+1)^2+9}\\). So \\(f(t) = e^{-t}\\cos(3t) + \\dfrac{2}{3}e^{-t}\\sin(3t)\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Solving ODEs
        // ================================================================
        {
            id: 'sec-ode-solving',
            title: 'Solving ODEs',
            content: `
<h2>Solving ODEs with the Laplace Transform</h2>

<p>We now put the full method together. The procedure is:</p>
<ol>
    <li>Take \\(\\mathcal{L}\\) of both sides of the ODE.</li>
    <li>Substitute initial conditions (they appear automatically from the derivative rule).</li>
    <li>Solve the resulting algebraic equation for \\(Y(s) = \\mathcal{L}\\{y(t)\\}\\).</li>
    <li>Decompose \\(Y(s)\\) by partial fractions (if needed) and invert.</li>
</ol>

<div class="env-block example">
    <div class="env-title">Example 1: First-Order ODE</div>
    <div class="env-body">
        <p>Solve \\(y' - 2y = 4\\), \\(y(0) = 1\\).</p>
        <p><strong>Step 1:</strong> \\(\\mathcal{L}\\{y'\\} - 2\\mathcal{L}\\{y\\} = \\mathcal{L}\\{4\\}\\)</p>
        \\[[sY(s) - 1] - 2Y(s) = \\frac{4}{s}\\]
        <p><strong>Step 2:</strong> Solve for \\(Y(s)\\):</p>
        \\[(s-2)Y(s) = \\frac{4}{s} + 1 = \\frac{4+s}{s} \\quad \\Rightarrow \\quad Y(s) = \\frac{s+4}{s(s-2)}.\\]
        <p><strong>Step 3:</strong> Partial fractions: \\(\\dfrac{s+4}{s(s-2)} = \\dfrac{A}{s} + \\dfrac{B}{s-2}\\). Cover-up: \\(A = 4/(-2) = -2\\), \\(B = 6/2 = 3\\).</p>
        \\[Y(s) = \\frac{-2}{s} + \\frac{3}{s-2}\\]
        <p><strong>Step 4:</strong> Invert: \\(y(t) = -2 + 3e^{2t}\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2: Second-Order ODE</div>
    <div class="env-body">
        <p>Solve \\(y'' + 4y = \\cos(2t)\\), \\(y(0) = 0\\), \\(y'(0) = 1\\).</p>
        <p><strong>Step 1:</strong> \\([s^2 Y - s(0) - 1] + 4Y = \\dfrac{s}{s^2+4}\\)</p>
        \\[(s^2+4)Y(s) = \\frac{s}{s^2+4} + 1 \\quad \\Rightarrow \\quad Y(s) = \\frac{s}{(s^2+4)^2} + \\frac{1}{s^2+4}.\\]
        <p>From the table: \\(\\mathcal{L}^{-1}\\{1/(s^2+4)\\} = \\frac{1}{2}\\sin(2t)\\). The term \\(s/(s^2+4)^2\\) corresponds to \\(\\frac{t}{4}\\sin(2t)\\) (a standard entry via differentiation of the transform). Thus:</p>
        \\[y(t) = \\frac{t}{4}\\sin(2t) + \\frac{1}{2}\\sin(2t).\\]
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 3: Discontinuous Forcing</div>
    <div class="env-body">
        <p>Solve \\(y' + y = u(t-2)\\), \\(y(0) = 0\\), where \\(u(t-2)\\) is the Heaviside step at \\(t=2\\).</p>
        \\[sY + Y = \\frac{e^{-2s}}{s} \\quad \\Rightarrow \\quad Y(s) = \\frac{e^{-2s}}{s(s+1)} = e^{-2s} \\cdot \\frac{1}{s(s+1)}.\\]
        <p>Partial fractions: \\(\\dfrac{1}{s(s+1)} = \\dfrac{1}{s} - \\dfrac{1}{s+1}\\), so \\(\\mathcal{L}^{-1}\\{1/(s(s+1))\\} = 1 - e^{-t}\\).</p>
        <p>By the second shifting theorem (the \\(e^{-2s}\\) factor delays by 2):</p>
        \\[y(t) = u(t-2)\\left[1 - e^{-(t-2)}\\right].\\]
        <p>The system is at rest until \\(t=2\\), then responds to the step input.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-delta-function"></div>
`,
            visualizations: [
                {
                    id: 'viz-delta-function',
                    title: 'Dirac Delta as a Limit and Its Impulse Response',
                    description: 'Watch the delta function emerge as the limit of narrow, tall Gaussian pulses as width goes to zero. On the right, see the impulse response y(t) of a simple ODE driven by delta(t-c).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 640, height: 340, originX: 0, originY: 0, scale: 1 });
                        var epsilon = 0.5;
                        var cVal = 1.5;
                        var animating = false;

                        VizEngine.createSlider(controls, 'width ε', 0.05, 1.0, epsilon, 0.01, function(v) { epsilon = v; draw(); });
                        VizEngine.createSlider(controls, 'shift c', 0, 3, cVal, 0.1, function(v) { cVal = v; draw(); });
                        VizEngine.createButton(controls, 'Shrink!', function() {
                            animating = true;
                            epsilon = 1.0;
                            var interval = setInterval(function() {
                                epsilon = Math.max(0.06, epsilon * 0.93);
                                draw();
                                if (epsilon <= 0.065) { clearInterval(interval); animating = false; }
                            }, 40);
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Left panel: delta as limit
                            var lw = 300, lh = viz.height;
                            ctx.fillStyle = '#0f1117';
                            ctx.fillRect(0, 0, lw, lh);

                            var axY = 260, axX = 30;
                            ctx.strokeStyle = '#4a4a7a'; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(axX, axY); ctx.lineTo(lw - 10, axY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(axX, 20); ctx.lineTo(axX, axY); ctx.stroke();

                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText('t', lw - 8, axY + 12);

                            // Gaussian approximation: (1/sqrt(2π)ε) * exp(-t²/(2ε²)) centered at 0
                            var peak = 1 / (Math.sqrt(2 * Math.PI) * epsilon);
                            var yMax = Math.max(3, peak * 1.1);
                            var tRange = 3;
                            var color = viz.colors.blue;

                            ctx.strokeStyle = color; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 400; i++) {
                                var t = -tRange / 2 + tRange * i / 400;
                                var y = (1 / (Math.sqrt(2 * Math.PI) * epsilon)) * Math.exp(-t * t / (2 * epsilon * epsilon));
                                var sx = axX + (t + tRange / 2) / tRange * (lw - axX - 15);
                                var sy = axY - (y / yMax) * (axY - 30);
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // If nearly delta, draw arrow
                            if (epsilon < 0.1) {
                                var cx = axX + (tRange / 2) / tRange * (lw - axX - 15);
                                ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 3;
                                ctx.beginPath(); ctx.moveTo(cx, axY); ctx.lineTo(cx, axY - 200); ctx.stroke();
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath(); ctx.moveTo(cx, axY - 210); ctx.lineTo(cx - 7, axY - 190); ctx.lineTo(cx + 7, axY - 190); ctx.closePath(); ctx.fill();
                                ctx.font = 'bold 12px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                                ctx.fillText('δ(t)', cx, axY - 212);
                            }

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('ε = ' + epsilon.toFixed(3), 40, 10);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('Area = 1 (always)', 40, 26);
                            ctx.fillText('Peak = 1/√(2π)ε = ' + peak.toFixed(1), 40, 42);

                            // Right panel: impulse response
                            var rw = 310, rx = 330;
                            ctx.fillStyle = '#0f1117';
                            ctx.fillRect(rx, 0, rw, lh);

                            var raxY = 260, raxX = rx + 20;
                            ctx.strokeStyle = '#4a4a7a'; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(raxX, raxY); ctx.lineTo(rx + rw - 10, raxY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(raxX, 20); ctx.lineTo(raxX, raxY); ctx.stroke();

                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText('t', rx + rw - 8, raxY + 12);

                            // Impulse response of y' + y = delta(t-c): y(t) = e^{-(t-c)} u(t-c)
                            var tMax2 = 5;
                            var yMax2 = 1.2;
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            started = false;
                            for (var j = 0; j <= 400; j++) {
                                var tv = tMax2 * j / 400;
                                var yv = tv >= cVal ? Math.exp(-(tv - cVal)) : 0;
                                var sx2 = raxX + tv / tMax2 * (rw - 30);
                                var sy2 = raxY - (yv / yMax2) * (raxY - 30);
                                if (!started) { ctx.moveTo(sx2, sy2); started = true; }
                                else ctx.lineTo(sx2, sy2);
                            }
                            ctx.stroke();

                            // Mark c
                            var csx = raxX + cVal / tMax2 * (rw - 30);
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
                            ctx.beginPath(); ctx.moveTo(csx, 20); ctx.lineTo(csx, raxY); ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                            ctx.fillText('c=' + cVal.toFixed(1), csx, raxY - 4);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 11px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText("y' + y = δ(t−c)", rx + 25, 12);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('y(t) = e^{-(t-c)}u(t-c)', rx + 25, 28);

                            // Divider
                            ctx.strokeStyle = '#30363d'; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(320, 0); ctx.lineTo(320, lh); ctx.stroke();
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(y\' + 3y = 6\\), \\(y(0) = 0\\), using the Laplace transform.',
                    hint: 'After transforming: \\(sY + 3Y = 6/s\\). Solve for \\(Y\\), decompose, invert.',
                    solution: '\\((s+3)Y = 6/s\\) so \\(Y = 6/[s(s+3)] = 2/s - 2/(s+3)\\). Thus \\(y(t) = 2 - 2e^{-3t}\\).'
                },
                {
                    question: 'Solve \\(y\'\' + y = 0\\), \\(y(0) = 1\\), \\(y\'(0) = 0\\).',
                    hint: 'Transform to get \\((s^2+1)Y = s\\). Invert directly from the table.',
                    solution: '\\((s^2+1)Y = s \\cdot 1 + 0 = s\\), so \\(Y = s/(s^2+1)\\). From the table: \\(y(t) = \\cos(t)\\). This is consistent with the solution found by other methods.'
                },
                {
                    question: 'Solve \\(y\' + 2y = \\delta(t-3)\\), \\(y(0) = 0\\).',
                    hint: '\\(\\mathcal{L}\\{\\delta(t-3)\\} = e^{-3s}\\). Factor out and use the second shifting theorem.',
                    solution: '\\((s+2)Y = e^{-3s}\\) so \\(Y = e^{-3s}/(s+2)\\). Since \\(\\mathcal{L}^{-1}\\{1/(s+2)\\} = e^{-2t}\\), the second shifting theorem gives \\(y(t) = e^{-2(t-3)}u(t-3)\\). The system is at rest until the impulse at \\(t=3\\), then decays exponentially.'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Connections & What Comes Next',
            content: `
<h2>Connections &amp; What Comes Next</h2>

<p>The Laplace transform is more than a computational tool. It connects several ideas in mathematics and lays the groundwork for further study.</p>

<h3>Connection to Eigenvalues</h3>

<p>When you take \\(\\mathcal{L}\\{e^{\\lambda t}\\} = 1/(s - \\lambda)\\), the transform has a pole at \\(s = \\lambda\\). For a linear constant-coefficient ODE, the poles of \\(Y(s)\\) are precisely the roots of the characteristic equation. The behavior of \\(y(t)\\) as \\(t \\to \\infty\\) is determined by whether poles lie in the left half-plane (\\(\\text{Re}(s) < 0\\), decaying), on the imaginary axis (oscillatory), or in the right half-plane (growing).</p>

<h3>Connection to Transfer Functions</h3>

<p>In engineering, the <em>transfer function</em> \\(H(s) = Y(s)/U(s)\\) (output transform divided by input transform, with zero initial conditions) completely characterizes a linear system. The poles of \\(H(s)\\) determine stability; the zeros determine which frequencies are amplified or attenuated. This is the foundation of classical control theory.</p>

<h3>The Fourier Transform</h3>

<p>Setting \\(s = i\\omega\\) (purely imaginary) in the Laplace transform gives the Fourier transform. While the Laplace transform is tailored for causal signals (defined for \\(t \\geq 0\\)) and handles exponential growth, the Fourier transform is best suited for signals defined on all of \\(\\mathbb{R}\\) and for steady-state frequency analysis. They are two faces of the same idea.</p>

<h3>Systems of ODEs</h3>

<p>The Laplace transform extends naturally to systems: transform each equation in the system, solve the resulting algebraic system for \\(Y_1(s), Y_2(s), \\ldots\\) using linear algebra, then invert each component. This is computationally efficient for systems with many variables.</p>

<h3>What Comes Next</h3>

<ul>
    <li><strong>Systems of ODEs</strong> — linear algebra meets differential equations; eigenvalue methods and matrix exponentials.</li>
    <li><strong>Series solutions</strong> — power series methods for ODEs with non-constant coefficients (Legendre, Bessel equations).</li>
    <li><strong>Partial differential equations</strong> — the Laplace transform in one variable can reduce PDEs to ODEs.</li>
    <li><strong>Fourier series and transforms</strong> — periodic forcing, frequency-domain analysis, and the heat equation.</li>
</ul>

<div class="viz-placeholder" data-viz="viz-s-plane"></div>
`,
            visualizations: [
                {
                    id: 'viz-s-plane',
                    title: 'Poles in the s-Plane and Time-Domain Behavior',
                    description: 'Drag a pole in the complex s-plane and watch how its position determines the behavior of the corresponding time-domain term. Left half-plane poles decay, right half-plane poles grow, imaginary axis poles oscillate forever.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 640, height: 340, originX: 240, originY: 170, scale: 60 });
                        var poleRe = -0.8, poleIm = 1.5;

                        var pole = viz.addDraggable('pole', poleRe, poleIm, viz.colors.orange, 8, function(x, y) {
                            poleRe = Math.round(x * 100) / 100;
                            poleIm = Math.round(y * 100) / 100;
                        });

                        function timeFunc(t) {
                            // e^{poleRe * t} * (cos(poleIm * t) if poleIm != 0 else 1)
                            return Math.exp(poleRe * t) * (Math.abs(poleIm) > 0.01 ? Math.cos(poleIm * t) : 1);
                        }

                        viz.animate(function() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var halfW = viz.originX;

                            // === LEFT: s-plane ===
                            // Background
                            ctx.fillStyle = poleRe < -0.01 ? '#0a1a0a' : poleRe > 0.01 ? '#1a0a0a' : '#0a0a1a';
                            ctx.fillRect(0, 0, halfW * 2, viz.height);

                            // Stability regions
                            var [sx0] = viz.toScreen(0, 0);
                            ctx.fillStyle = '#0d2a0d44';
                            ctx.fillRect(0, 0, sx0, viz.height);
                            ctx.fillStyle = '#2a0d0d44';
                            ctx.fillRect(sx0, 0, viz.width, viz.height);

                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Label regions
                            ctx.fillStyle = viz.colors.green + 'aa';
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText('Stable', sx0 - 40, viz.originY - 60);
                            ctx.fillStyle = viz.colors.red + 'aa';
                            ctx.fillText('Unstable', sx0 + 50, viz.originY - 60);
                            ctx.fillStyle = viz.colors.blue + 'aa';
                            ctx.fillText('Oscillatory', sx0 + 10, viz.originY + 60);

                            // Imaginary axis label
                            ctx.fillStyle = viz.colors.axis;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            ctx.fillText('iω', viz.originX + 18, 18);
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('σ', viz.width - 10, viz.originY + 4);

                            viz.drawDraggables();

                            // Pole label
                            var [psx, psy] = viz.toScreen(pole.x, pole.y);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
                            var signStr = pole.y >= 0 ? '+' : '';
                            ctx.fillText('s = ' + pole.x.toFixed(2) + signStr + pole.y.toFixed(2) + 'i', psx + 12, psy - 6);

                            // === RIGHT: time domain (separate panel) ===
                            var rx = halfW * 2 + 10, rw = viz.width - rx - 10;
                            ctx.fillStyle = '#0f1117';
                            ctx.fillRect(rx, 0, rw, viz.height);

                            var raxY = viz.height * 0.6, raxX = rx + 20;
                            ctx.strokeStyle = '#4a4a7a'; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(raxX, 20); ctx.lineTo(raxX, viz.height - 20); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(raxX, raxY); ctx.lineTo(rx + rw - 10, raxY); ctx.stroke();

                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText('t', rx + rw - 8, raxY + 12);
                            ctx.textAlign = 'right'; ctx.fillText('y', raxX + 14, 22);

                            var tMax = 6, yScale = 80;
                            var behColor = poleRe < -0.01 ? viz.colors.green : poleRe > 0.01 ? viz.colors.red : viz.colors.blue;
                            ctx.strokeStyle = behColor; ctx.lineWidth = 2;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 400; i++) {
                                var t = tMax * i / 400;
                                var y = timeFunc(t);
                                if (!isFinite(y)) { started = false; continue; }
                                var sx = raxX + t / tMax * (rw - 30);
                                var sy = raxY - y * yScale;
                                sy = Math.max(22, Math.min(viz.height - 22, sy));
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            ctx.fillStyle = behColor;
                            ctx.font = 'bold 11px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            var behText = poleRe < -0.01 ? 'Decaying' : poleRe > 0.01 ? 'Growing' : 'Constant / Oscillating';
                            ctx.fillText(behText, rx + 20, 8);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.fillText('e^{σt}cos(ωt)', rx + 20, 24);

                            // Divider
                            ctx.strokeStyle = '#30363d'; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(halfW * 2 + 5, 0); ctx.lineTo(halfW * 2 + 5, viz.height); ctx.stroke();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A transfer function is \\(H(s) = 1/[(s+1)(s+3)]\\). Where are the poles? Is the system stable?',
                    hint: 'Poles are where the denominator is zero.',
                    solution: 'The poles are at \\(s = -1\\) and \\(s = -3\\), both in the left half-plane (\\(\\text{Re}(s) < 0\\)). The system is stable: both poles correspond to decaying exponentials \\(e^{-t}\\) and \\(e^{-3t}\\) in the time domain.'
                },
                {
                    question: 'Explain in words why the Fourier transform can be viewed as the Laplace transform evaluated on the imaginary axis.',
                    hint: 'Consider what \\(e^{-st}\\) becomes when \\(s = i\\omega\\).',
                    solution: 'The Laplace transform kernel is \\(e^{-st}\\). Setting \\(s = i\\omega\\) gives \\(e^{-i\\omega t} = \\cos(\\omega t) - i\\sin(\\omega t)\\), which is exactly the Fourier transform kernel. So the Fourier transform decomposes a signal into complex sinusoids (pure frequencies), while the Laplace transform decomposes it into exponentially growing or decaying sinusoids — a strictly more general basis.'
                },
                {
                    question: 'If \\(Y(s) = \\dfrac{5}{(s+2)^2 + 9}\\), find \\(y(t)\\).',
                    hint: 'Write \\(5 = (5/3) \\cdot 3\\) and match to the shifted sine formula.',
                    solution: '\\(Y(s) = \\dfrac{5}{3} \\cdot \\dfrac{3}{(s+2)^2+9}\\). Using \\(a = -2\\), \\(\\omega = 3\\): \\(y(t) = \\dfrac{5}{3}e^{-2t}\\sin(3t)\\).'
                }
            ]
        }
    ]
});
