window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch06',
    number: 6,
    title: 'Method of Undetermined Coefficients',
    subtitle: 'Guessing particular solutions with method',
    sections: [
        // ================================================================
        // SECTION 1: Motivation — Why Guess?
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why Guess?</h2>

<div class="env-block intuition">
    <div class="env-title">The Problem</div>
    <div class="env-body">
        <p>In Chapter 5 we learned to solve the homogeneous equation \\(y'' + by' + cy = 0\\). But the real world rarely leaves the right-hand side at zero. A spring is pushed by a periodic force; a circuit is driven by an AC voltage; a beam is loaded. We need the <strong>nonhomogeneous</strong> equation</p>
        \\[y'' + by' + cy = g(t).\\]
        <p>The general solution is \\(y = y_h + y_p\\), where \\(y_h\\) is the general solution of the homogeneous equation and \\(y_p\\) is <em>any</em> particular solution of the nonhomogeneous equation. Finding \\(y_h\\) is Chapter 5. Finding \\(y_p\\) is this chapter.</p>
    </div>
</div>

<h3>Structure of Solutions</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.1 (Superposition for Nonhomogeneous Equations)</div>
    <div class="env-body">
        <p>If \\(y_p\\) is a particular solution of \\(L[y] = g(t)\\) and \\(y_h\\) is the general solution of \\(L[y] = 0\\), then the general solution of \\(L[y] = g(t)\\) is</p>
        \\[y = y_h + y_p.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(y\\) be any solution of \\(L[y] = g\\). Then \\(L[y - y_p] = L[y] - L[y_p] = g - g = 0\\), so \\(y - y_p\\) is a solution of the homogeneous equation. Hence \\(y - y_p = c_1 y_1 + c_2 y_2\\) for some constants, giving \\(y = y_h + y_p\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<p>This theorem reduces the problem to finding a single \\(y_p\\). If the forcing function \\(g(t)\\) has a special form (polynomial, exponential, sine/cosine, or products thereof), we can <em>guess</em> the form of \\(y_p\\) and solve for its coefficients. This is the <strong>method of undetermined coefficients</strong>.</p>

<h3>Why Does Guessing Work?</h3>

<p>The key observation: the operator \\(L[y] = y'' + by' + cy\\) involves only derivatives and scalar multiples. Differentiating a polynomial gives a polynomial; differentiating an exponential gives an exponential; differentiating a sinusoid gives a sinusoid. So if \\(g(t)\\) belongs to one of these families, we guess that \\(y_p\\) belongs to the same family, substitute, and match coefficients.</p>

<div class="env-block remark">
    <div class="env-title">When Guessing Fails</div>
    <div class="env-body">
        <p>If \\(g(t) = \\tan t\\) or \\(g(t) = 1/t\\), derivatives do not stay within a finite-dimensional family. The method of undetermined coefficients does not apply. For such forcings, we need <em>variation of parameters</em> (Chapter 7).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-particular-decompose"></div>
`,
            visualizations: [
                {
                    id: 'viz-particular-decompose',
                    title: 'General = Homogeneous + Particular',
                    description: 'The blue curve is the homogeneous solution \\(y_h\\), the orange curve is a particular solution \\(y_p\\), and the white curve is their sum \\(y = y_h + y_p\\). Drag the sliders to change the initial conditions (which only affect \\(y_h\\)).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 220, scale: 40
                        });

                        var c1 = 1.0, c2 = 0.5;

                        VizEngine.createSlider(controls, 'c\u2081', -2, 2, c1, 0.1, function(v) { c1 = v; draw(); });
                        VizEngine.createSlider(controls, 'c\u2082', -2, 2, c2, 0.1, function(v) { c2 = v; draw(); });

                        // y'' + 2y' + y = 3e^{2t}
                        // y_h = (c1 + c2 t) e^{-t}
                        // y_p = (1/3) e^{2t}
                        function yh(t) { return (c1 + c2 * t) * Math.exp(-t); }
                        function yp(t) { return (1/3) * Math.exp(2 * t); }
                        function yTotal(t) { return yh(t) + yp(t); }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -0.5, xMax = 3;
                            viz.drawFunction(yp, xMin, xMax, viz.colors.orange, 2);
                            viz.drawFunction(yh, xMin, xMax, viz.colors.blue, 2);
                            viz.drawFunction(yTotal, xMin, xMax, viz.colors.white, 2.5);

                            // Legend
                            var ctx = viz.ctx;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('y_h = (c\u2081+c\u2082t)e^{-t}', 10, 20);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('y_p = \u2153 e^{2t}', 10, 36);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('y = y_h + y_p', 10, 52);

                            viz.screenText('y\u2033 + 2y\u2032 + y = 3e^{2t}', viz.width / 2, viz.height - 14, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'If \\(y_1 = e^{-t}\\cos 2t\\) and \\(y_2 = e^{-t}\\sin 2t\\) form a fundamental set for \\(y\'\' + 2y\' + 5y = 0\\), and \\(y_p = 2\\) is a particular solution of \\(y\'\' + 2y\' + 5y = 10\\), write the general solution.',
                    hint: 'Apply Theorem 6.1: the general solution is \\(y_h + y_p\\).',
                    solution: '\\(y = c_1 e^{-t}\\cos 2t + c_2 e^{-t}\\sin 2t + 2\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 2: The Method — Guess Forms
        // ================================================================
        {
            id: 'sec-method',
            title: 'The Guess Table',
            content: `
<h2>The Guess Table</h2>

<p>The method of undetermined coefficients has a simple recipe: look at \\(g(t)\\) on the right-hand side, consult the table below to write down the <strong>trial form</strong> for \\(y_p\\), substitute into the ODE, and solve for the unknown coefficients.</p>

<div class="env-block definition">
    <div class="env-title">Standard Guess Forms</div>
    <div class="env-body">
        <table style="width:100%;border-collapse:collapse;margin:8px 0;">
            <thead>
                <tr style="border-bottom:1px solid #30363d;">
                    <th style="text-align:left;padding:4px 8px;">Forcing term \\(g(t)\\)</th>
                    <th style="text-align:left;padding:4px 8px;">Trial \\(y_p\\)</th>
                </tr>
            </thead>
            <tbody>
                <tr><td style="padding:4px 8px;">\\(P_n(t)\\) (polynomial of degree \\(n\\))</td><td style="padding:4px 8px;">\\(A_n t^n + A_{n-1} t^{n-1} + \\cdots + A_0\\)</td></tr>
                <tr><td style="padding:4px 8px;">\\(e^{\\alpha t}\\)</td><td style="padding:4px 8px;">\\(A e^{\\alpha t}\\)</td></tr>
                <tr><td style="padding:4px 8px;">\\(\\cos \\omega t\\) or \\(\\sin \\omega t\\)</td><td style="padding:4px 8px;">\\(A \\cos \\omega t + B \\sin \\omega t\\)</td></tr>
                <tr><td style="padding:4px 8px;">\\(P_n(t) e^{\\alpha t}\\)</td><td style="padding:4px 8px;">\\((A_n t^n + \\cdots + A_0) e^{\\alpha t}\\)</td></tr>
                <tr><td style="padding:4px 8px;">\\(e^{\\alpha t}\\cos \\omega t\\) or \\(e^{\\alpha t}\\sin \\omega t\\)</td><td style="padding:4px 8px;">\\(e^{\\alpha t}(A \\cos \\omega t + B \\sin \\omega t)\\)</td></tr>
            </tbody>
        </table>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Superposition of Forcing Terms</div>
    <div class="env-body">
        <p>If \\(g(t) = g_1(t) + g_2(t)\\), find \\(y_{p1}\\) for \\(g_1\\) and \\(y_{p2}\\) for \\(g_2\\) separately, then \\(y_p = y_{p1} + y_{p2}\\). This follows from linearity of the operator \\(L\\).</p>
    </div>
</div>

<h3>The Algorithm</h3>

<div class="env-block definition">
    <div class="env-title">Step-by-Step Procedure</div>
    <div class="env-body">
        <ol>
            <li><strong>Solve the homogeneous equation</strong> \\(L[y] = 0\\) to get \\(y_h\\).</li>
            <li><strong>Look up the guess form</strong> from the table above based on \\(g(t)\\).</li>
            <li><strong>Check for overlap</strong> with \\(y_h\\). If any term in the trial form is a solution of the homogeneous equation, multiply the entire trial by \\(t\\) (or \\(t^2\\) if needed). This is the <em>modification rule</em>, treated in detail in Section 5.</li>
            <li><strong>Substitute</strong> the trial form into the ODE.</li>
            <li><strong>Match coefficients</strong> of like terms on both sides and solve for the undetermined coefficients.</li>
        </ol>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: \\(y'' - 3y' + 2y = 4t + 5\\)</div>
    <div class="env-body">
        <p><strong>Step 1.</strong> Characteristic equation: \\(r^2 - 3r + 2 = (r-1)(r-2) = 0\\), so \\(y_h = c_1 e^t + c_2 e^{2t}\\).</p>
        <p><strong>Step 2.</strong> \\(g(t) = 4t + 5\\) is a polynomial of degree 1. Trial: \\(y_p = At + B\\).</p>
        <p><strong>Step 3.</strong> No overlap with \\(y_h\\) (no polynomials in \\(y_h\\)).</p>
        <p><strong>Step 4.</strong> \\(y_p' = A\\), \\(y_p'' = 0\\). Substituting: \\(0 - 3A + 2(At + B) = 2At + (2B - 3A) = 4t + 5\\).</p>
        <p><strong>Step 5.</strong> Matching: \\(2A = 4\\) gives \\(A = 2\\); \\(2B - 3A = 5\\) gives \\(B = 11/2\\).</p>
        <p>So \\(y_p = 2t + \\frac{11}{2}\\) and the general solution is \\(y = c_1 e^t + c_2 e^{2t} + 2t + \\frac{11}{2}\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-guess-table"></div>
`,
            visualizations: [
                {
                    id: 'viz-guess-table',
                    title: 'Interactive Guess Table',
                    description: 'Select the type of forcing function \\(g(t)\\) to see the correct trial form for \\(y_p\\). The visualization shows \\(g(t)\\) and the resulting particular solution.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 80, originY: 220, scale: 35
                        });

                        var choice = 0;
                        var types = [
                            { label: 'Polynomial: 3t\u00B2+1', g: function(t){return 3*t*t+1;}, yp: function(t){return 1.5*t*t+1.5*t+1.25;}, gTex: 'g(t) = 3t\u00B2+1', ypTex: 'y_p = At\u00B2+Bt+C' },
                            { label: 'Exponential: 5e^{3t}', g: function(t){return 5*Math.exp(3*t);}, yp: function(t){return (5/2)*Math.exp(3*t);}, gTex: 'g(t) = 5e^{3t}', ypTex: 'y_p = Ae^{3t}' },
                            { label: 'Sinusoidal: 4cos(2t)', g: function(t){return 4*Math.cos(2*t);}, yp: function(t){return -0.8*Math.cos(2*t)+1.6*Math.sin(2*t);}, gTex: 'g(t) = 4cos(2t)', ypTex: 'y_p = Acos(2t)+Bsin(2t)' },
                            { label: 'Mixed: t e^{2t}', g: function(t){return t*Math.exp(2*t);}, yp: function(t){return (0.5*t-0.25)*Math.exp(2*t);}, gTex: 'g(t) = te^{2t}', ypTex: 'y_p = (At+B)e^{2t}' },
                            { label: 'Exp-Trig: e^{-t}sin(t)', g: function(t){return Math.exp(-t)*Math.sin(t);}, yp: function(t){return Math.exp(-t)*(0.2*Math.cos(t)-0.1*Math.sin(t));}, gTex: 'g(t) = e^{-t}sin(t)', ypTex: 'y_p = e^{-t}(Acos(t)+Bsin(t))' }
                        ];

                        // Buttons for selection
                        for (var i = 0; i < types.length; i++) {
                            (function(idx) {
                                VizEngine.createButton(controls, types[idx].label, function() {
                                    choice = idx;
                                    draw();
                                });
                            })(i);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var sel = types[choice];
                            var xMin = -0.5, xMax = 3;
                            viz.drawFunction(sel.g, xMin, xMax, viz.colors.orange, 2);
                            viz.drawFunction(sel.yp, xMin, xMax, viz.colors.teal, 2.5);

                            var ctx = viz.ctx;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText(sel.gTex, 10, 18);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('Trial: ' + sel.ypTex, 10, 36);

                            viz.screenText('y\u2033 + y\u2032 + y = g(t)', viz.width / 2, viz.height - 14, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Write the correct trial form \\(y_p\\) for each forcing term (do not solve for the coefficients): (a) \\(g(t) = 3t^2 - t + 7\\); (b) \\(g(t) = e^{5t}\\); (c) \\(g(t) = \\sin 3t\\); (d) \\(g(t) = t e^{-2t} \\cos t\\).',
                    hint: 'For (d), combine the polynomial, exponential, and trigonometric rules.',
                    solution: '(a) \\(y_p = At^2 + Bt + C\\). (b) \\(y_p = Ae^{5t}\\). (c) \\(y_p = A\\cos 3t + B\\sin 3t\\). (d) \\(y_p = e^{-2t}[(At+B)\\cos t + (Ct+D)\\sin t]\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Polynomial Forcing
        // ================================================================
        {
            id: 'sec-polynomial',
            title: 'Polynomial Forcing',
            content: `
<h2>Polynomial Forcing</h2>

<p>When \\(g(t)\\) is a polynomial, we guess that \\(y_p\\) is a polynomial of the same degree.</p>

<div class="env-block example">
    <div class="env-title">Example 6.1: \\(y'' + 4y = 8t^2\\)</div>
    <div class="env-body">
        <p><strong>Homogeneous solution:</strong> \\(r^2 + 4 = 0 \\Rightarrow r = \\pm 2i\\), so \\(y_h = c_1 \\cos 2t + c_2 \\sin 2t\\).</p>
        <p><strong>Trial:</strong> \\(y_p = At^2 + Bt + C\\). Then \\(y_p'' = 2A\\).</p>
        <p><strong>Substitute:</strong> \\(2A + 4(At^2 + Bt + C) = 4At^2 + 4Bt + (2A + 4C) = 8t^2\\).</p>
        <p><strong>Match:</strong></p>
        <ul>
            <li>\\(t^2\\): \\(4A = 8 \\Rightarrow A = 2\\)</li>
            <li>\\(t^1\\): \\(4B = 0 \\Rightarrow B = 0\\)</li>
            <li>\\(t^0\\): \\(2A + 4C = 0 \\Rightarrow C = -1\\)</li>
        </ul>
        <p>So \\(y_p = 2t^2 - 1\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 6.2: \\(y'' - y' - 2y = 6t + 1\\)</div>
    <div class="env-body">
        <p><strong>Homogeneous solution:</strong> \\(r^2 - r - 2 = (r-2)(r+1) = 0\\), so \\(y_h = c_1 e^{2t} + c_2 e^{-t}\\).</p>
        <p><strong>Trial:</strong> \\(y_p = At + B\\). Then \\(y_p' = A\\), \\(y_p'' = 0\\).</p>
        <p><strong>Substitute:</strong> \\(0 - A - 2(At + B) = -2At + (-A - 2B) = 6t + 1\\).</p>
        <p><strong>Match:</strong> \\(-2A = 6\\) gives \\(A = -3\\); \\(-(-3) - 2B = 1\\) gives \\(B = 1\\).</p>
        <p>So \\(y_p = -3t + 1\\).</p>
    </div>
</div>

<h3>Why the Degree Stays the Same</h3>

<p>If \\(c \\neq 0\\) in \\(y'' + by' + cy = P_n(t)\\), then the \\(cy_p\\) term already produces a degree-\\(n\\) polynomial, and the derivatives \\(y_p'\\) and \\(y_p''\\) have lower degree. So matching the degree-\\(n\\) term on both sides forces the trial to have degree exactly \\(n\\).</p>

<div class="env-block remark">
    <div class="env-title">What If \\(c = 0\\)?</div>
    <div class="env-body">
        <p>If the ODE is \\(y'' + by' = P_n(t)\\) (no \\(y\\) term), then \\(y_p =\\) constant is a homogeneous solution. The modification rule (Section 5) tells us to multiply by \\(t\\), making the trial a polynomial of degree \\(n + 1\\). Similarly, if \\(b = c = 0\\), we need degree \\(n + 2\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-forced-oscillation"></div>
`,
            visualizations: [
                {
                    id: 'viz-forced-oscillation',
                    title: 'Forced Oscillation: Polynomial vs Sinusoidal Forcing',
                    description: 'Drag the slider to set the angular frequency \\(\\omega\\) of the forcing \\(g(t) = \\cos(\\omega t)\\) on the system \\(y\\'\\' + 4y = \\cos(\\omega t)\\). Watch how the amplitude of the response changes with \\(\\omega\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 200, scale: 30
                        });

                        var w = 1.0;
                        VizEngine.createSlider(controls, '\u03c9', 0.1, 4.0, w, 0.1, function(v) { w = v; draw(); });

                        // y'' + 4y = cos(wt)
                        // natural freq w0 = 2
                        // y_p = cos(wt) / (4 - w^2)  when w != 2
                        function yp(t) {
                            var denom = 4 - w * w;
                            if (Math.abs(denom) < 0.05) {
                                // near resonance: y_p = t sin(2t) / 4
                                return t * Math.sin(2 * t) / 4;
                            }
                            return Math.cos(w * t) / denom;
                        }

                        function forcing(t) { return Math.cos(w * t); }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = 0, xMax = 12;
                            viz.drawFunction(forcing, xMin, xMax, viz.colors.orange + '88', 1.5);
                            viz.drawFunction(yp, xMin, xMax, viz.colors.teal, 2.5);

                            var denom = 4 - w * w;
                            var ampStr = Math.abs(denom) < 0.05 ? 'RESONANCE' : '|A| = ' + Math.abs(1/denom).toFixed(2);

                            viz.screenText('\u03c9 = ' + w.toFixed(1) + '   \u03c9\u2080 = 2.0   ' + ampStr, viz.width / 2, 20, viz.colors.white, 13);

                            var ctx = viz.ctx;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('g(t) = cos(\u03c9t)', 10, viz.height - 30);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('y_p(t)', 10, viz.height - 14);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the general solution of \\(y\'\' + 9y = 27t^2 + 18\\).',
                    hint: 'The homogeneous solution involves \\(\\sin 3t\\) and \\(\\cos 3t\\). Try \\(y_p = At^2 + Bt + C\\).',
                    solution: '\\(y_h = c_1\\cos 3t + c_2\\sin 3t\\). Trial: \\(y_p = At^2+Bt+C\\). Substituting: \\(2A + 9At^2+9Bt+9C = 27t^2+18\\). So \\(9A=27\\Rightarrow A=3\\), \\(9B=0\\Rightarrow B=0\\), \\(2(3)+9C=18\\Rightarrow C=4/3\\). General solution: \\(y = c_1\\cos 3t + c_2\\sin 3t + 3t^2 + \\frac{4}{3}\\).'
                },
                {
                    question: 'Solve \\(y\'\' - 4y\' = 8\\). (Note: \\(c = 0\\).)',
                    hint: 'Since \\(y = \\text{const}\\) is a homogeneous solution (\\(r = 0\\) is a root), multiply the constant trial by \\(t\\).',
                    solution: 'Characteristic equation: \\(r^2 - 4r = r(r-4) = 0\\), so \\(y_h = c_1 + c_2 e^{4t}\\). A constant trial overlaps with \\(c_1\\). Modified trial: \\(y_p = At\\). Then \\(y_p\' = A\\), \\(y_p\'\' = 0\\). Substituting: \\(-4A = 8\\), so \\(A = -2\\). General solution: \\(y = c_1 + c_2 e^{4t} - 2t\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Exponential Forcing
        // ================================================================
        {
            id: 'sec-exponential',
            title: 'Exponential Forcing',
            content: `
<h2>Exponential Forcing</h2>

<p>When \\(g(t) = Ce^{\\alpha t}\\), we try \\(y_p = Ae^{\\alpha t}\\). Substitution into \\(y'' + by' + cy = Ce^{\\alpha t}\\) gives</p>
\\[A(\\alpha^2 + b\\alpha + c)e^{\\alpha t} = Ce^{\\alpha t},\\]
<p>so \\(A = C / p(\\alpha)\\), where \\(p(r) = r^2 + br + c\\) is the characteristic polynomial, <strong>provided</strong> \\(p(\\alpha) \\neq 0\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.2 (Exponential Response Formula)</div>
    <div class="env-body">
        <p>If \\(p(\\alpha) \\neq 0\\), the particular solution of \\(y'' + by' + cy = Ce^{\\alpha t}\\) is</p>
        \\[y_p = \\frac{C}{p(\\alpha)}\\,e^{\\alpha t}.\\]
        <p>If \\(p(\\alpha) = 0\\) but \\(p'(\\alpha) \\neq 0\\), multiply by \\(t\\):</p>
        \\[y_p = \\frac{C}{p'(\\alpha)}\\,t\\,e^{\\alpha t}.\\]
        <p>If \\(p(\\alpha) = p'(\\alpha) = 0\\), then \\(\\alpha\\) is a double root and</p>
        \\[y_p = \\frac{C}{p''(\\alpha)/2}\\,t^2\\,e^{\\alpha t}.\\]
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 6.3: \\(y'' - 5y' + 6y = 4e^{3t}\\)</div>
    <div class="env-body">
        <p>\\(p(r) = r^2 - 5r + 6 = (r-2)(r-3)\\). Since \\(p(3) = 0\\), we cannot use \\(y_p = Ae^{3t}\\). Since \\(p'(r) = 2r - 5\\) gives \\(p'(3) = 1 \\neq 0\\), we use</p>
        \\[y_p = \\frac{4}{1}\\,t\\,e^{3t} = 4te^{3t}.\\]
        <p><strong>Verification:</strong> \\(y_p' = 4e^{3t}(1 + 3t)\\), \\(y_p'' = 4e^{3t}(6 + 9t)\\). Then \\(y_p'' - 5y_p' + 6y_p = 4e^{3t}(6 + 9t - 5 - 15t + 6t) = 4e^{3t}\\). \\(\\checkmark\\)</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 6.4: \\(y'' + y' - 6y = 7e^{2t}\\)</div>
    <div class="env-body">
        <p>\\(p(r) = r^2 + r - 6 = (r+3)(r-2)\\). Here \\(p(2) = 0\\), \\(p'(2) = 2(2)+1 = 5\\).</p>
        \\[y_p = \\frac{7}{5}\\,t\\,e^{2t}.\\]
    </div>
</div>

<h3>Connection to the Characteristic Polynomial</h3>

<p>Notice how naturally the characteristic polynomial \\(p(r)\\) appears: substituting \\(e^{\\alpha t}\\) into the operator \\(L\\) produces \\(p(\\alpha)e^{\\alpha t}\\). The condition \\(p(\\alpha) = 0\\) means exactly that \\(e^{\\alpha t}\\) is a homogeneous solution, so we need the modification rule.</p>

<div class="viz-placeholder" data-viz="viz-frequency-response"></div>
`,
            visualizations: [
                {
                    id: 'viz-frequency-response',
                    title: 'Frequency Response: Amplitude vs Frequency',
                    description: 'For the driven oscillator \\(y\\'\\' + 2\\zeta\\omega_0 y\\' + \\omega_0^2 y = \\cos(\\omega t)\\), the steady-state amplitude is \\(1/|p(i\\omega)|\\). This plot shows amplitude as a function of \\(\\omega\\), with a peak near the natural frequency. Adjust the damping \\(\\zeta\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 340, scale: 1
                        });

                        var zeta = 0.2;
                        var w0 = 2;

                        VizEngine.createSlider(controls, '\u03b6 (damping)', 0.05, 1.5, zeta, 0.05, function(v) { zeta = v; draw(); });

                        function amplitude(w) {
                            var re = w0 * w0 - w * w;
                            var im = 2 * zeta * w0 * w;
                            return 1 / Math.sqrt(re * re + im * im);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var chartL = 60, chartR = viz.width - 30;
                            var chartT = 30, chartB = 330;
                            var chartW = chartR - chartL, chartH = chartB - chartT;

                            // axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(chartL, chartB); ctx.lineTo(chartR, chartB); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(chartL, chartB); ctx.lineTo(chartL, chartT); ctx.stroke();

                            var wMax = 6;
                            // find max amplitude for scaling
                            var aMax = 0;
                            for (var ww = 0.05; ww <= wMax; ww += 0.05) {
                                aMax = Math.max(aMax, amplitude(ww));
                            }
                            aMax = Math.min(aMax, 20);

                            // grid lines
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var gw = 1; gw <= wMax; gw++) {
                                var gx = chartL + (gw / wMax) * chartW;
                                ctx.beginPath(); ctx.moveTo(gx, chartB); ctx.lineTo(gx, chartT); ctx.stroke();
                                ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText(gw.toString(), gx, chartB + 4);
                            }

                            // draw amplitude curve
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var w = 0.05; w <= wMax; w += 0.02) {
                                var a = Math.min(amplitude(w), aMax);
                                var px = chartL + (w / wMax) * chartW;
                                var py = chartB - (a / aMax) * chartH;
                                if (!started) { ctx.moveTo(px, py); started = true; }
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // mark natural frequency
                            var nfx = chartL + (w0 / wMax) * chartW;
                            ctx.strokeStyle = viz.colors.orange + '88'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(nfx, chartB); ctx.lineTo(nfx, chartT); ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.orange; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                            ctx.fillText('\u03c9\u2080 = ' + w0, nfx, chartB - 2);

                            // labels
                            viz.screenText('Amplitude |y_p|', 22, (chartT + chartB) / 2, viz.colors.text, 11);
                            viz.screenText('\u03c9', chartR + 10, chartB, viz.colors.text, 12);
                            viz.screenText('\u03b6 = ' + zeta.toFixed(2) + '   \u03c9\u2080 = ' + w0, viz.width / 2, 16, viz.colors.white, 13);
                            viz.screenText('Frequency Response Curve', viz.width / 2, viz.height - 10, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use the exponential response formula to find \\(y_p\\) for \\(y\'\' + 4y\' + 3y = 10e^{-t}\\).',
                    hint: '\\(p(r) = r^2 + 4r + 3 = (r+1)(r+3)\\). Check whether \\(\\alpha = -1\\) is a root.',
                    solution: '\\(p(-1) = 1 - 4 + 3 = 0\\). So \\(e^{-t}\\) is a homogeneous solution. \\(p\'(r) = 2r + 4\\), \\(p\'(-1) = 2\\). By Theorem 6.2: \\(y_p = \\frac{10}{2}\\,t\\,e^{-t} = 5te^{-t}\\).'
                },
                {
                    question: 'Solve \\(y\'\' - 4y\' + 4y = 3e^{2t}\\).',
                    hint: '\\(p(r) = (r-2)^2\\), so \\(r = 2\\) is a double root. You need \\(t^2\\).',
                    solution: '\\(p(2) = 0\\), \\(p\'(2) = 0\\), \\(p\'\'(2) = 2\\). By Theorem 6.2: \\(y_p = \\frac{3}{2/2}\\,t^2 e^{2t} = 3t^2 e^{2t}\\). General solution: \\(y = (c_1 + c_2 t)e^{2t} + 3t^2 e^{2t}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Resonance — The Modification Rule
        // ================================================================
        {
            id: 'sec-resonance',
            title: 'Resonance & Modification',
            content: `
<h2>Resonance and the Modification Rule</h2>

<div class="env-block intuition">
    <div class="env-title">When the Guess Fails</div>
    <div class="env-body">
        <p>Consider \\(y'' + 4y = \\cos 2t\\). The homogeneous solution is \\(y_h = c_1\\cos 2t + c_2\\sin 2t\\). If we try \\(y_p = A\\cos 2t + B\\sin 2t\\), substitution gives \\(L[y_p] = 0\\) (since \\(y_p\\) is a homogeneous solution!). We can never match \\(\\cos 2t\\) on the right. The standard guess is <em>annihilated</em> by the operator.</p>
    </div>
</div>

<h3>The Modification Rule</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.3 (Modification Rule)</div>
    <div class="env-body">
        <p>If any term of the standard trial form for \\(y_p\\) is a solution of the homogeneous equation \\(L[y] = 0\\), multiply the <strong>entire</strong> trial by \\(t^s\\), where \\(s\\) is the smallest positive integer such that no term in the modified trial solves the homogeneous equation.</p>
        <ul>
            <li>For simple roots of the characteristic polynomial: \\(s = 1\\).</li>
            <li>For double roots: \\(s = 2\\).</li>
        </ul>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 6.5: \\(y'' + 4y = \\cos 2t\\) (Resonance)</div>
    <div class="env-body">
        <p>\\(y_h = c_1\\cos 2t + c_2\\sin 2t\\). Standard trial \\(A\\cos 2t + B\\sin 2t\\) overlaps. Multiply by \\(t\\):</p>
        <p>\\(y_p = t(A\\cos 2t + B\\sin 2t)\\).</p>
        <p>Compute: \\(y_p' = A\\cos 2t + B\\sin 2t + t(-2A\\sin 2t + 2B\\cos 2t)\\)</p>
        <p>\\(y_p'' = -4A\\sin 2t + 4B\\cos 2t + t(-4A\\cos 2t - 4B\\sin 2t)\\)</p>
        <p>Substituting into \\(y'' + 4y\\):</p>
        <p>\\(-4A\\sin 2t + 4B\\cos 2t + \\cancel{t(-4A\\cos 2t - 4B\\sin 2t)} + \\cancel{4t(A\\cos 2t + B\\sin 2t)} = \\cos 2t\\)</p>
        <p>So \\(-4A\\sin 2t + 4B\\cos 2t = \\cos 2t\\). Matching: \\(A = 0\\), \\(B = 1/4\\).</p>
        <p>\\(y_p = \\frac{t}{4}\\sin 2t\\).</p>
    </div>
</div>

<p>The factor of \\(t\\) in the resonance solution is physically significant: the amplitude <strong>grows linearly</strong> with time. This is <em>resonance</em>. An undamped oscillator driven at its natural frequency responds with ever-increasing amplitude.</p>

<h3>Near-Resonance: Beats</h3>

<p>When the driving frequency \\(\\omega\\) is close to but not equal to the natural frequency \\(\\omega_0\\), the solution exhibits <strong>beats</strong>: a rapid oscillation modulated by a slow envelope. For \\(y'' + \\omega_0^2 y = \\cos\\omega t\\) with \\(\\omega \\neq \\omega_0\\):</p>
\\[y_p = \\frac{\\cos\\omega t - \\cos\\omega_0 t}{\\omega_0^2 - \\omega^2} = \\frac{2}{\\omega_0^2 - \\omega^2}\\sin\\!\\left(\\frac{\\omega_0 - \\omega}{2}t\\right)\\sin\\!\\left(\\frac{\\omega_0 + \\omega}{2}t\\right).\\]
<p>The first sine factor is a slow envelope (the "beat frequency" \\(|\\omega_0 - \\omega|/2\\)); the second is the fast carrier.</p>

<div class="viz-placeholder" data-viz="viz-resonance"></div>
<div class="viz-placeholder" data-viz="viz-beats"></div>
`,
            visualizations: [
                {
                    id: 'viz-resonance',
                    title: 'Resonance: Amplitude Grows with Time',
                    description: 'At resonance (\\(\\omega = \\omega_0\\)), the particular solution is \\(y_p = \\frac{t}{2\\omega_0}\\sin(\\omega_0 t)\\). The amplitude grows linearly, shown by the dashed envelope.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 190, scale: 8
                        });

                        var w0 = 2.0;
                        VizEngine.createSlider(controls, '\u03c9\u2080', 0.5, 4.0, w0, 0.1, function(v) { w0 = v; });

                        function yRes(t) { return (t / (2 * w0)) * Math.sin(w0 * t); }
                        function envPos(t) { return t / (2 * w0); }
                        function envNeg(t) { return -t / (2 * w0); }

                        viz.animate(function() {
                            viz.clear();
                            viz.drawGrid(2);
                            viz.drawAxes();

                            var xMin = 0, xMax = 20;
                            // envelope
                            viz.drawFunction(envPos, xMin, xMax, viz.colors.orange + '88', 1, 200);
                            viz.drawFunction(envNeg, xMin, xMax, viz.colors.orange + '88', 1, 200);
                            // resonant solution
                            viz.drawFunction(yRes, xMin, xMax, viz.colors.teal, 2, 600);

                            viz.screenText('Resonance: y_p = (t/2\u03c9\u2080) sin(\u03c9\u2080 t)', viz.width / 2, 18, viz.colors.white, 13);
                            viz.screenText('\u03c9\u2080 = ' + w0.toFixed(1), viz.width / 2, viz.height - 14, viz.colors.text, 11);

                            var ctx = viz.ctx;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('envelope: \u00B1t/(2\u03c9\u2080)', 10, viz.height - 30);
                        });
                        return viz;
                    }
                },
                {
                    id: 'viz-beats',
                    title: 'Near-Resonance: Beats',
                    description: 'When the forcing frequency \\(\\omega\\) is near the natural frequency \\(\\omega_0 = 2\\), the solution shows beats: a slow modulation of a fast oscillation. Move \\(\\omega\\) closer to 2 to see the beat period lengthen.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 40, originY: 190, scale: 15
                        });

                        var w = 1.7;
                        var w0 = 2.0;

                        VizEngine.createSlider(controls, '\u03c9', 0.5, 3.5, w, 0.05, function(v) { w = v; });

                        function yBeats(t) {
                            var denom = w0 * w0 - w * w;
                            if (Math.abs(denom) < 0.01) return (t / (2 * w0)) * Math.sin(w0 * t);
                            return (Math.cos(w * t) - Math.cos(w0 * t)) / denom;
                        }

                        function envelope(t) {
                            var denom = w0 * w0 - w * w;
                            if (Math.abs(denom) < 0.01) return t / (2 * w0);
                            return 2 * Math.abs(Math.sin((w0 - w) / 2 * t)) / Math.abs(denom);
                        }

                        viz.animate(function() {
                            viz.clear();
                            viz.drawGrid(2);
                            viz.drawAxes();

                            var xMin = 0, xMax = 30;
                            // envelope
                            viz.drawFunction(function(t) { return envelope(t); }, xMin, xMax, viz.colors.orange + '66', 1.5, 400);
                            viz.drawFunction(function(t) { return -envelope(t); }, xMin, xMax, viz.colors.orange + '66', 1.5, 400);
                            // solution
                            viz.drawFunction(yBeats, xMin, xMax, viz.colors.blue, 2, 600);

                            var beatFreq = Math.abs(w0 - w) / 2;
                            var beatPeriod = beatFreq > 0.01 ? (Math.PI / beatFreq).toFixed(1) : '\u221e';
                            viz.screenText('\u03c9 = ' + w.toFixed(2) + '   \u03c9\u2080 = 2.00   beat period \u2248 ' + beatPeriod, viz.width / 2, 18, viz.colors.white, 12);
                            viz.screenText('y\u2033 + 4y = cos(\u03c9t)', viz.width / 2, viz.height - 14, viz.colors.text, 11);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the general solution of \\(y\'\' + y = \\sin t\\).',
                    hint: 'The natural frequency is \\(\\omega_0 = 1\\), and the forcing is \\(\\sin t\\), so this is resonance. Multiply the trial by \\(t\\).',
                    solution: '\\(y_h = c_1\\cos t + c_2\\sin t\\). Modified trial: \\(y_p = t(A\\cos t + B\\sin t)\\). Substituting and simplifying: \\(2B\\cos t - 2A\\sin t = \\sin t\\). So \\(B = 0\\), \\(A = -1/2\\). General solution: \\(y = c_1\\cos t + c_2\\sin t - \\frac{t}{2}\\cos t\\).'
                },
                {
                    question: 'Solve \\(y\'\' + 4y = 3\\cos(2t) + 5\\sin(2t)\\) and verify resonance.',
                    hint: 'Both \\(\\cos 2t\\) and \\(\\sin 2t\\) are homogeneous solutions (\\(\\omega_0 = 2\\)). Use the modified trial \\(y_p = t(A\\cos 2t + B\\sin 2t)\\).',
                    solution: 'Modified trial: \\(y_p = t(A\\cos 2t + B\\sin 2t)\\). After substitution: \\(-4A\\sin 2t + 4B\\cos 2t = 3\\cos 2t + 5\\sin 2t\\). So \\(4B = 3\\Rightarrow B = 3/4\\) and \\(-4A = 5\\Rightarrow A = -5/4\\). \\(y_p = t(-\\frac{5}{4}\\cos 2t + \\frac{3}{4}\\sin 2t)\\). The factor of \\(t\\) confirms unbounded growth: resonance.'
                },
                {
                    question: 'For \\(y\'\' + \\omega_0^2 y = F_0\\cos(\\omega t)\\) with \\(\\omega \\neq \\omega_0\\), show that the solution with \\(y(0) = 0\\), \\(y\'(0) = 0\\) can be written as a product of two sines (beats).',
                    hint: 'Find the general solution, apply initial conditions, then use the identity \\(\\cos A - \\cos B = -2\\sin\\frac{A+B}{2}\\sin\\frac{A-B}{2}\\).',
                    solution: '\\(y = \\frac{F_0}{\\omega_0^2 - \\omega^2}(\\cos\\omega t - \\cos\\omega_0 t)\\). Using the identity: \\(y = \\frac{2F_0}{\\omega_0^2-\\omega^2}\\sin\\frac{(\\omega_0-\\omega)t}{2}\\sin\\frac{(\\omega_0+\\omega)t}{2}\\). The first sine is a slow modulation (beat envelope), the second a fast oscillation.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge — Connecting Forward
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Limitations & What Comes Next',
            content: `
<h2>Limitations and What Comes Next</h2>

<h3>What We Can Do</h3>

<p>The method of undetermined coefficients handles forcing functions that are sums and products of:</p>
<ul>
    <li>Polynomials \\(t^n\\)</li>
    <li>Exponentials \\(e^{\\alpha t}\\)</li>
    <li>Sines and cosines \\(\\cos\\omega t\\), \\(\\sin\\omega t\\)</li>
</ul>
<p>This covers a surprisingly large class of physical problems: periodic driving, exponential inputs, polynomial ramps, and their combinations.</p>

<h3>What We Cannot Do</h3>

<p>The method fails when \\(g(t)\\) is not in this class. Important examples include:</p>

<div class="env-block example">
    <div class="env-title">Forcings That Require Variation of Parameters</div>
    <div class="env-body">
        <ul>
            <li>\\(g(t) = \\tan t\\): derivatives produce \\(\\sec^2 t\\), then higher powers. No finite family.</li>
            <li>\\(g(t) = 1/t\\): derivatives give \\(-1/t^2, 2/t^3, \\ldots\\). No finite family.</li>
            <li>\\(g(t) = e^{-t^2}\\): the Gaussian has no elementary antiderivative pattern.</li>
            <li>\\(g(t) = \\ln t\\): derivatives give \\(1/t, -1/t^2, \\ldots\\). Leaves the logarithmic class.</li>
        </ul>
    </div>
</div>

<h3>Variation of Parameters</h3>

<p>Chapter 7 develops a completely general method: <strong>variation of parameters</strong>. It works for <em>any</em> continuous \\(g(t)\\), not just the special forms above. The tradeoff is that it requires computing integrals, which may not have closed forms. When undetermined coefficients applies, it is faster and more explicit; when it does not, variation of parameters is the fallback.</p>

<h3>Higher-Order Equations</h3>

<p>Everything in this chapter generalizes to higher-order constant-coefficient equations \\(L[y] = a_n y^{(n)} + \\cdots + a_1 y' + a_0 y = g(t)\\). The guess table is the same; the modification rule uses the multiplicity of the relevant root in the characteristic polynomial.</p>

<h3>The Laplace Transform Perspective</h3>

<p>In Chapters 10-11, we will see that the Laplace transform converts the entire ODE (including initial conditions) into an algebraic equation. For the class of forcings handled by undetermined coefficients, the Laplace approach gives the same answer but through algebra rather than guessing. The two methods are complementary views of the same underlying structure.</p>

<div class="env-block remark">
    <div class="env-title">A Unifying Principle</div>
    <div class="env-body">
        <p>The exponential response formula (Theorem 6.2) is actually the deepest idea in this chapter. In the language of linear algebra, the exponentials \\(e^{\\alpha t}\\) are <em>eigenfunctions</em> of the differentiation operator \\(D = d/dt\\). The operator \\(L = p(D)\\) acts on \\(e^{\\alpha t}\\) by scalar multiplication: \\(L[e^{\\alpha t}] = p(\\alpha)e^{\\alpha t}\\). Finding a particular solution is then just "dividing by the eigenvalue" \\(p(\\alpha)\\). When \\(p(\\alpha) = 0\\), we are in a null space, and the modification rule is the analogue of finding generalized eigenvectors.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-frequency-response-full"></div>
`,
            visualizations: [
                {
                    id: 'viz-frequency-response-full',
                    title: 'Amplitude and Phase Response',
                    description: 'The complete frequency response of \\(y\\'\\' + 2\\zeta\\omega_0 y\\' + \\omega_0^2 y = \\cos(\\omega t)\\) shows both the amplitude and phase shift as functions of \\(\\omega\\). Higher damping flattens the resonance peak.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var zeta = 0.15;
                        var w0 = 2;

                        VizEngine.createSlider(controls, '\u03b6', 0.05, 2.0, zeta, 0.05, function(v) { zeta = v; draw(); });
                        VizEngine.createSlider(controls, '\u03c9\u2080', 0.5, 4.0, w0, 0.1, function(v) { w0 = v; draw(); });

                        function amplitude(w) {
                            var re = w0 * w0 - w * w;
                            var im = 2 * zeta * w0 * w;
                            return 1 / Math.sqrt(re * re + im * im);
                        }

                        function phase(w) {
                            var re = w0 * w0 - w * w;
                            var im = 2 * zeta * w0 * w;
                            return -Math.atan2(im, re);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Two subplots: amplitude (top), phase (bottom)
                            var wMax = 6;
                            var plotL = 70, plotR = viz.width - 20;
                            var plotW = plotR - plotL;

                            // Top: Amplitude
                            var ampT = 25, ampB = 175, ampH = ampB - ampT;
                            var aMax = 0;
                            for (var ww = 0.05; ww <= wMax; ww += 0.05) aMax = Math.max(aMax, amplitude(ww));
                            aMax = Math.min(aMax, 15);

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotL, ampB); ctx.lineTo(plotR, ampB); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotL, ampB); ctx.lineTo(plotL, ampT); ctx.stroke();

                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var w1 = 0.05; w1 <= wMax; w1 += 0.02) {
                                var a = Math.min(amplitude(w1), aMax);
                                var px = plotL + (w1 / wMax) * plotW;
                                var py = ampB - (a / aMax) * ampH;
                                w1 === 0.05 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                            ctx.fillText('Amplitude', plotL + plotW / 2, ampT - 2);

                            // Bottom: Phase
                            var phT = 210, phB = 355, phH = phB - phT;

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotL, phB); ctx.lineTo(plotR, phB); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotL, phB); ctx.lineTo(plotL, phT); ctx.stroke();

                            // phase goes from 0 to -pi
                            ctx.strokeStyle = viz.colors.purple; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var w2 = 0.05; w2 <= wMax; w2 += 0.02) {
                                var ph = phase(w2); // between 0 and -pi
                                var px2 = plotL + (w2 / wMax) * plotW;
                                var py2 = phT + ((-ph) / Math.PI) * phH; // 0 at top, pi at bottom
                                w2 === 0.05 ? ctx.moveTo(px2, py2) : ctx.lineTo(px2, py2);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                            ctx.fillText('Phase', plotL + plotW / 2, phT - 2);

                            // phase axis labels
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.font = '10px -apple-system,sans-serif';
                            ctx.fillText('0', plotL - 4, phT);
                            ctx.fillText('-\u03c0', plotL - 4, phB);
                            ctx.fillText('-\u03c0/2', plotL - 4, (phT + phB) / 2);

                            // w axis labels
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.font = '10px -apple-system,sans-serif';
                            for (var gw = 1; gw <= wMax; gw++) {
                                var gx = plotL + (gw / wMax) * plotW;
                                ctx.fillText(gw.toString(), gx, phB + 3);
                            }
                            ctx.fillText('\u03c9', plotR + 8, phB);

                            // natural freq line
                            var nfx = plotL + (w0 / wMax) * plotW;
                            ctx.strokeStyle = viz.colors.orange + '66'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(nfx, ampT); ctx.lineTo(nfx, ampB); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(nfx, phT); ctx.lineTo(nfx, phB); ctx.stroke();
                            ctx.setLineDash([]);

                            viz.screenText('\u03b6 = ' + zeta.toFixed(2) + '   \u03c9\u2080 = ' + w0.toFixed(1), viz.width / 2, 12, viz.colors.white, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For which of the following can you use undetermined coefficients? (a) \\(y\'\' + y = t^2 e^{-t}\\); (b) \\(y\'\' + y = \\sec t\\); (c) \\(y\'\' + y = t\\sin 2t\\); (d) \\(y\'\' + y = e^{t^2}\\).',
                    hint: 'Check whether repeated differentiation of each \\(g(t)\\) stays within a finite family.',
                    solution: '(a) Yes: \\(t^2 e^{-t}\\) is polynomial times exponential. (b) No: \\(\\sec t\\) generates \\(\\sec t\\tan t\\), then higher products. (c) Yes: \\(t\\sin 2t\\) is polynomial times sinusoid. (d) No: \\(e^{t^2}\\) has no finite derivative family.'
                },
                {
                    question: 'Explain in your own words why the exponential response formula \\(y_p = Ce^{\\alpha t}/p(\\alpha)\\) is essentially "dividing by an eigenvalue."',
                    hint: 'Think of \\(L = p(D)\\) as a linear operator and \\(e^{\\alpha t}\\) as a special input.',
                    solution: 'The operator \\(L = p(D)\\) acts on \\(e^{\\alpha t}\\) by \\(L[e^{\\alpha t}] = p(\\alpha)e^{\\alpha t}\\). So \\(e^{\\alpha t}\\) is an eigenfunction of \\(L\\) with eigenvalue \\(p(\\alpha)\\). To solve \\(L[y] = Ce^{\\alpha t}\\), we need \\(p(\\alpha) \\cdot A = C\\), giving \\(A = C/p(\\alpha)\\). This is exactly "dividing by the eigenvalue." When \\(p(\\alpha) = 0\\), we are in the null space and need generalized eigenvectors (the \\(t\\)-multiplication).'
                }
            ]
        }
    ]
});
