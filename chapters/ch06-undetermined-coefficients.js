window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch06',
    number: 6,
    title: 'Method of Undetermined Coefficients',
    subtitle: 'Guessing particular solutions with method',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Why We Need Particular Solutions',
            content: `
<h2>Why We Need Particular Solutions</h2>

<div class="env-block intuition">
    <div class="env-title">The Gap in Our Toolkit</div>
    <div class="env-body">
        <p>In Chapters 4 and 5 we learned to solve homogeneous equations \\(ay'' + by' + cy = 0\\). The general solution is a family of curves parameterized by two constants. But the universe rarely bothers to set the right-hand side to zero. A spring is pushed. A circuit is driven. A population is harvested. The forcing term \\(g(x)\\) is the whole point of the problem.</p>
    </div>
</div>

<p>Consider the equation</p>
\\[y'' + 4y = 3\\cos(x).\\]
<p>The right-hand side \\(3\\cos(x)\\) is the <strong>forcing function</strong> or <strong>input</strong>. We already know the homogeneous solution \\(y_h = c_1\\cos(2x) + c_2\\sin(2x)\\). But the full picture requires a <strong>particular solution</strong> \\(y_p\\) that accounts for the forcing.</p>

<h3>The Superposition Structure</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.1 (General Solution of a Non-Homogeneous Equation)</div>
    <div class="env-body">
        <p>Let \\(y_p\\) be any particular solution of \\(L[y] = g(x)\\) where \\(L = a\\frac{d^2}{dx^2} + b\\frac{d}{dx} + c\\). Then the general solution is</p>
        \\[y = y_h + y_p,\\]
        <p>where \\(y_h\\) is the general solution of the homogeneous equation \\(L[y] = 0\\).</p>
    </div>
</div>

<p>This is a beautiful fact: once we find <em>any</em> particular solution, all solutions differ from it by a homogeneous solution. The proof is simple. If \\(L[y_p] = g\\) and \\(L[y_h] = 0\\), then \\(L[y_h + y_p] = L[y_h] + L[y_p] = 0 + g = g\\) by linearity.</p>

<h3>How to Find \\(y_p\\)?</h3>

<p>Two main methods exist:</p>
<ol>
    <li><strong>Method of Undetermined Coefficients</strong> (this chapter): works when \\(g(x)\\) has a specific form (polynomial, exponential, sinusoidal, or combinations). Fast and clean.</li>
    <li><strong>Variation of Parameters</strong> (Chapter 7): works for any \\(g(x)\\), but involves more computation.</li>
</ol>

<p>The key insight behind undetermined coefficients is audacious in its simplicity: <em>guess</em> that \\(y_p\\) has the same form as \\(g(x)\\), plug it in, and solve for the unknown coefficients.</p>

<div class="env-block example">
    <div class="env-title">Example: A First Taste</div>
    <div class="env-body">
        <p>Solve \\(y'' + 4y = 3\\cos(x)\\).</p>
        <p>The forcing function is \\(\\cos(x)\\), so guess \\(y_p = A\\cos(x) + B\\sin(x)\\). Then</p>
        \\[y_p'' = -A\\cos(x) - B\\sin(x).\\]
        <p>Substituting: \\((-A\\cos x - B\\sin x) + 4(A\\cos x + B\\sin x) = 3\\cos x\\), which gives \\(3A\\cos x + 3B\\sin x = 3\\cos x\\). Matching coefficients: \\(A = 1\\), \\(B = 0\\). So \\(y_p = \\cos(x)\\) and the general solution is</p>
        \\[y = c_1\\cos(2x) + c_2\\sin(2x) + \\cos(x).\\]
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-particular-decompose',
                    title: 'y = y_h + y_p: Decomposing the Full Solution',
                    description: 'The general solution splits into a homogeneous part (decaying oscillation or free vibration) and a particular part (the steady-state response to forcing). Use the sliders to set initial conditions and see how y_h adjusts while y_p stays fixed.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 340, originX: 60, originY: 170, scale: 45 });
                        var c1 = 1.0, c2 = 0.0;

                        VizEngine.createSlider(controls, 'c\u2081', -2, 2, c1, 0.1, function(v) { c1 = v; draw(); });
                        VizEngine.createSlider(controls, 'c\u2082', -2, 2, c2, 0.1, function(v) { c2 = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // y_p = cos(x): particular solution (forcing response)
                            viz.drawFunction(function(x) { return Math.cos(x); }, xMin, xMax, viz.colors.orange, 2);

                            // y_h = c1*cos(2x) + c2*sin(2x)
                            viz.drawFunction(function(x) { return c1 * Math.cos(2 * x) + c2 * Math.sin(2 * x); }, xMin, xMax, viz.colors.teal, 2, 300);

                            // y = y_h + y_p
                            viz.drawFunction(function(x) { return c1 * Math.cos(2 * x) + c2 * Math.sin(2 * x) + Math.cos(x); }, xMin, xMax, viz.colors.blue, 2.5, 300);

                            // Legend
                            var ctx = viz.ctx;
                            var lx = viz.width - 190, ly = 14;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textBaseline = 'middle';

                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(lx, ly + 8); ctx.lineTo(lx + 24, ly + 8); ctx.stroke();
                            ctx.fillStyle = viz.colors.orange; ctx.textAlign = 'left';
                            ctx.fillText('y\u209A = cos(x)', lx + 28, ly + 8);

                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(lx, ly + 26); ctx.lineTo(lx + 24, ly + 26); ctx.stroke();
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('y\u2095 (homogeneous)', lx + 28, ly + 26);

                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath(); ctx.moveTo(lx, ly + 44); ctx.lineTo(lx + 24, ly + 44); ctx.stroke();
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('y = y\u2095 + y\u209A', lx + 28, ly + 44);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'The general solution of \\(y\'\' + 4y = 3\\cos(x)\\) is \\(y = c_1\\cos(2x) + c_2\\sin(2x) + \\cos(x)\\). Find the solution satisfying \\(y(0) = 2\\), \\(y\'(0) = 1\\).',
                    hint: 'Substitute the initial conditions into the general solution and its derivative to get two equations for \\(c_1\\) and \\(c_2\\).',
                    solution: 'At \\(x=0\\): \\(y(0) = c_1 + 1 = 2\\), so \\(c_1 = 1\\). The derivative is \\(y\' = -2c_1\\sin(2x) + 2c_2\\cos(2x) - \\sin(x)\\). At \\(x=0\\): \\(y\'(0) = 2c_2 = 1\\), so \\(c_2 = 1/2\\). The solution is \\(y = \\cos(2x) + \\tfrac{1}{2}\\sin(2x) + \\cos(x)\\).'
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
<h2>The Method of Undetermined Coefficients</h2>

<p>The method applies when \\(g(x)\\) belongs to a class of functions whose derivatives are, up to constants, of the same form. This is true for polynomials, exponentials, sines, cosines, and their products and sums.</p>

<h3>The Guess Table</h3>

<p>For the equation \\(ay'' + by' + cy = g(x)\\), the initial guess \\(y_p\\) is determined by the form of \\(g(x)\\):</p>

<table style="width:100%;border-collapse:collapse;margin:12px 0;font-size:0.93em;">
<thead>
<tr style="border-bottom:1px solid #30363d;">
<th style="text-align:left;padding:6px 10px;color:#8b949e;">Form of \\(g(x)\\)</th>
<th style="text-align:left;padding:6px 10px;color:#8b949e;">Initial guess for \\(y_p\\)</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #1a1a40;">
<td style="padding:6px 10px;">\\(P_n(x)\\) (degree \\(n\\) polynomial)</td>
<td style="padding:6px 10px;">\\(A_nx^n + \\cdots + A_1x + A_0\\)</td>
</tr>
<tr style="border-bottom:1px solid #1a1a40;">
<td style="padding:6px 10px;">\\(e^{\\alpha x}\\)</td>
<td style="padding:6px 10px;">\\(Ae^{\\alpha x}\\)</td>
</tr>
<tr style="border-bottom:1px solid #1a1a40;">
<td style="padding:6px 10px;">\\(\\cos(\\beta x)\\) or \\(\\sin(\\beta x)\\)</td>
<td style="padding:6px 10px;">\\(A\\cos(\\beta x) + B\\sin(\\beta x)\\)</td>
</tr>
<tr style="border-bottom:1px solid #1a1a40;">
<td style="padding:6px 10px;">\\(e^{\\alpha x}\\cos(\\beta x)\\) or \\(e^{\\alpha x}\\sin(\\beta x)\\)</td>
<td style="padding:6px 10px;">\\(e^{\\alpha x}(A\\cos(\\beta x) + B\\sin(\\beta x))\\)</td>
</tr>
<tr style="border-bottom:1px solid #1a1a40;">
<td style="padding:6px 10px;">\\(P_n(x)e^{\\alpha x}\\)</td>
<td style="padding:6px 10px;">\\((A_nx^n+\\cdots+A_0)e^{\\alpha x}\\)</td>
</tr>
<tr>
<td style="padding:6px 10px;">Sum of the above</td>
<td style="padding:6px 10px;">Sum of the corresponding guesses</td>
</tr>
</tbody>
</table>

<p><strong>Important caveat:</strong> this initial guess must be modified when it overlaps with the homogeneous solution. See the Resonance section.</p>

<h3>Step-by-Step Procedure</h3>

<ol>
    <li>Solve the homogeneous equation \\(L[y] = 0\\) to find \\(y_h\\).</li>
    <li>Identify the form of \\(g(x)\\) and write the appropriate guess \\(y_p\\) with unknown coefficients.</li>
    <li>Check for overlap with \\(y_h\\). If overlap exists, multiply \\(y_p\\) by \\(x\\) (or \\(x^2\\), \\(x^3\\), etc.) until no overlap.</li>
    <li>Compute \\(y_p'\\), \\(y_p''\\), and substitute into the equation \\(L[y_p] = g(x)\\).</li>
    <li>Match coefficients on both sides and solve for the unknowns.</li>
    <li>Write the general solution \\(y = y_h + y_p\\).</li>
</ol>

<div class="env-block example">
    <div class="env-title">Example: Exponential Forcing</div>
    <div class="env-body">
        <p>Solve \\(y'' - 3y' + 2y = e^{4x}\\).</p>
        <p><strong>Step 1.</strong> Characteristic equation: \\(r^2 - 3r + 2 = (r-1)(r-2) = 0\\), so \\(y_h = c_1e^x + c_2e^{2x}\\).</p>
        <p><strong>Step 2.</strong> \\(g(x) = e^{4x}\\), so guess \\(y_p = Ae^{4x}\\).</p>
        <p><strong>Step 3.</strong> No overlap (\\(e^{4x}\\) is not a solution of the homogeneous equation).</p>
        <p><strong>Step 4-5.</strong> \\(y_p' = 4Ae^{4x}\\), \\(y_p'' = 16Ae^{4x}\\). Substituting: \\((16A - 12A + 2A)e^{4x} = e^{4x}\\), so \\(6A = 1\\), \\(A = 1/6\\).</p>
        <p><strong>Step 6.</strong> \\(y = c_1e^x + c_2e^{2x} + \\tfrac{1}{6}e^{4x}\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Why Does This Work?</div>
    <div class="env-body">
        <p>The key property is <em>closure under differentiation</em>. When you differentiate \\(e^{\\alpha x}\\), you get \\(\\alpha e^{\\alpha x}\\) — the same exponential, just scaled. So plugging in \\(Ae^{\\alpha x}\\) and differentiating produces terms of the same form, and you can always match coefficients. Similarly, \\(\\{\\cos\\beta x, \\sin\\beta x\\}\\) is closed under differentiation, and polynomials map to polynomials of the same or lower degree.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-guess-table',
                    title: 'Interactive Guess Form Selector',
                    description: 'Select the type of forcing function g(x) and see the correct initial guess for y_p, along with any resonance warnings.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 310, originX: 0, originY: 0, scale: 1 });
                        var ctx = viz.ctx;

                        var types = [
                            { label: 'Polynomial  P_n(x)', guess: 'A_n x^n + ... + A_1 x + A_0', form: 'polynomial', note: 'Need all powers 0 through n, even if g has gaps.' },
                            { label: 'Exponential  e^{\u03b1x}', guess: 'A e^{\u03b1x}', form: 'exponential', note: 'Works unless \u03b1 is a root of the char. equation.' },
                            { label: 'Cosine  cos(\u03b2x)', guess: 'A cos(\u03b2x) + B sin(\u03b2x)', form: 'trig', note: 'Always include both cos and sin even if g has only one.' },
                            { label: 'Sine  sin(\u03b2x)', guess: 'A cos(\u03b2x) + B sin(\u03b2x)', form: 'trig', note: 'Same guess as cosine forcing by symmetry.' },
                            { label: 'e^{\u03b1x} cos(\u03b2x) or e^{\u03b1x} sin(\u03b2x)', guess: 'e^{\u03b1x}(A cos(\u03b2x) + B sin(\u03b2x))', form: 'exptrig', note: 'Works unless \u03b1 \u00b1 i\u03b2 are roots of char. equation.' },
                            { label: 'P_n(x) e^{\u03b1x}', guess: '(A_n x^n + ... + A_0) e^{\u03b1x}', form: 'polyexp', note: 'Polynomial of same degree times the exponential.' },
                            { label: 'Sum of above', guess: 'Sum of corresponding guesses', form: 'sum', note: 'Handle each term independently, then add.' },
                        ];
                        var selected = 0;

                        var btnContainer = document.createElement('div');
                        btnContainer.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;';
                        controls.appendChild(btnContainer);

                        var btns = types.map(function(t, i) {
                            var b = document.createElement('button');
                            b.textContent = t.label;
                            b.style.cssText = 'padding:4px 10px;border:1px solid #30363d;border-radius:4px;background:' + (i === 0 ? '#1a1a60' : '#0c0c20') + ';color:#c9d1d9;font-size:0.75rem;cursor:pointer;';
                            b.addEventListener('click', function() {
                                selected = i;
                                btns.forEach(function(bb, j) {
                                    bb.style.background = j === i ? '#1a1a60' : '#0c0c20';
                                    bb.style.borderColor = j === i ? '#58a6ff' : '#30363d';
                                });
                                draw();
                            });
                            btnContainer.appendChild(b);
                            return b;
                        });

                        function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
                            var words = text.split(' ');
                            var line = '';
                            for (var n = 0; n < words.length; n++) {
                                var testLine = line + words[n] + ' ';
                                var metrics = ctx.measureText(testLine);
                                if (metrics.width > maxWidth && n > 0) {
                                    ctx.fillText(line, x, y);
                                    line = words[n] + ' ';
                                    y += lineHeight;
                                } else {
                                    line = testLine;
                                }
                            }
                            ctx.fillText(line, x, y);
                            return y;
                        }

                        function draw() {
                            viz.clear();
                            var t = types[selected];
                            var pad = 24;

                            // Header box
                            ctx.fillStyle = '#1a1a40';
                            ctx.fillRect(pad, 16, viz.width - 2 * pad, 58);
                            ctx.strokeStyle = '#58a6ff';
                            ctx.lineWidth = 1;
                            ctx.strokeRect(pad, 16, viz.width - 2 * pad, 58);

                            ctx.fillStyle = '#8b949e';
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('FORCING FUNCTION TYPE', pad + 14, 24);

                            ctx.fillStyle = '#f0f6fc';
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.fillText(t.label, pad + 14, 42);

                            // Arrow
                            ctx.fillStyle = '#3fb9a0';
                            ctx.font = 'bold 22px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('\u2193', viz.width / 2, 82);

                            // Guess box
                            ctx.fillStyle = '#0f2a1a';
                            ctx.fillRect(pad, 108, viz.width - 2 * pad, 68);
                            ctx.strokeStyle = '#3fb950';
                            ctx.lineWidth = 1;
                            ctx.strokeRect(pad, 108, viz.width - 2 * pad, 68);

                            ctx.fillStyle = '#8b949e';
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('INITIAL GUESS FOR y_p', pad + 14, 116);

                            ctx.fillStyle = '#3fb950';
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.fillText('y_p = ' + t.guess, pad + 14, 136);

                            // Note box
                            ctx.fillStyle = '#1a1000';
                            ctx.fillRect(pad, 190, viz.width - 2 * pad, 76);
                            ctx.strokeStyle = '#d29922';
                            ctx.lineWidth = 1;
                            ctx.strokeRect(pad, 190, viz.width - 2 * pad, 76);

                            ctx.fillStyle = '#d29922';
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('\u26a0  NOTE', pad + 14, 198);

                            ctx.fillStyle = '#e3b341';
                            ctx.font = '13px -apple-system,sans-serif';
                            wrapText(ctx, t.note, pad + 14, 216, viz.width - 2 * pad - 28, 18);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'State the appropriate initial guess \\(y_p\\) (before checking for resonance) for each forcing function in \\(y\'\' + 3y\' + 2y = g(x)\\): (a) \\(g = 5x^2 + 1\\), (b) \\(g = 7e^{-3x}\\), (c) \\(g = \\sin(2x)\\), (d) \\(g = xe^x\\).',
                    hint: 'Match each term to the appropriate row in the guess table. For (d), the forcing is a product of a degree-1 polynomial and an exponential.',
                    solution: '(a) \\(y_p = Ax^2 + Bx + C\\) (full degree-2 polynomial). (b) \\(y_p = Ae^{-3x}\\). (c) \\(y_p = A\\cos(2x) + B\\sin(2x)\\) (include both even though \\(g\\) has only sine). (d) \\(y_p = (Ax+B)e^x\\) (degree-1 polynomial times exponential).'
                },
                {
                    question: 'Solve \\(y\'\' - 3y\' + 2y = e^{4x}\\) completely.',
                    hint: 'The characteristic roots are 1 and 2. Since 4 is not a root, no resonance adjustment is needed.',
                    solution: 'Homogeneous: \\(y_h = c_1e^x + c_2e^{2x}\\). Guess \\(y_p = Ae^{4x}\\). Substituting: \\((16-12+2)A = 1\\), so \\(A = 1/6\\). General solution: \\(y = c_1e^x + c_2e^{2x} + \\tfrac{1}{6}e^{4x}\\).'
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

<p>When \\(g(x)\\) is a polynomial of degree \\(n\\), we guess a polynomial of the <em>same degree</em>:</p>
\\[y_p = A_nx^n + A_{n-1}x^{n-1} + \\cdots + A_1x + A_0.\\]

<p>A key subtlety: even if \\(g(x)\\) has missing powers (e.g., \\(g = x^2 + 1\\) with no \\(x\\) term), we still include all powers in the guess because differentiation raises powers.</p>

<div class="env-block example">
    <div class="env-title">Example: Quadratic Forcing</div>
    <div class="env-body">
        <p>Solve \\(y'' + 2y' + y = x^2\\).</p>
        <p><strong>Homogeneous.</strong> Characteristic equation: \\(r^2 + 2r + 1 = (r+1)^2 = 0\\), giving repeated root \\(r = -1\\). So \\(y_h = (c_1 + c_2x)e^{-x}\\).</p>
        <p><strong>Guess.</strong> \\(y_p = Ax^2 + Bx + C\\). Then \\(y_p' = 2Ax + B\\) and \\(y_p'' = 2A\\).</p>
        <p><strong>Substitute.</strong></p>
        \\[2A + 2(2Ax + B) + (Ax^2 + Bx + C) = x^2\\]
        \\[Ax^2 + (4A + B)x + (2A + 2B + C) = x^2.\\]
        <p><strong>Match.</strong> \\(A = 1\\). From the \\(x\\) coefficient: \\(4(1) + B = 0\\), so \\(B = -4\\). From the constant: \\(2(1) + 2(-4) + C = 0\\), so \\(C = 6\\).</p>
        <p>\\(y_p = x^2 - 4x + 6\\). General solution: \\(y = (c_1 + c_2x)e^{-x} + x^2 - 4x + 6\\).</p>
    </div>
</div>

<h3>When the Constant Term Causes a Problem</h3>

<p>If \\(c = 0\\) in the equation \\(ay'' + by' + cy = P_n(x)\\), then constants vanish under \\(L\\) and the method needs adjustment. Specifically:</p>
<ul>
    <li>If \\(c = 0\\) but \\(b \\neq 0\\): guess \\(x(A_nx^n + \\cdots + A_0)\\) (multiply by \\(x\\)).</li>
    <li>If \\(c = 0\\) and \\(b = 0\\): guess \\(x^2(A_nx^n + \\cdots + A_0)\\) (multiply by \\(x^2\\)).</li>
</ul>

<p>This is a special case of the resonance rule we will study formally in the Resonance section.</p>

<div class="env-block example">
    <div class="env-title">Example: Polynomial with \\(c = 0\\)</div>
    <div class="env-body">
        <p>Solve \\(y'' + y' = 3x\\).</p>
        <p>Here \\(c = 0\\), so if we guess \\(Ax + B\\), substituting gives \\(A + A = 3x\\) is impossible (no \\(x\\) term on the left after differentiation)... actually let us check carefully. \\(y_p = Ax + B\\), \\(y_p' = A\\), \\(y_p'' = 0\\). Then \\(0 + A = 3x\\) — the left side has no \\(x\\) term, contradiction. So we multiply by \\(x\\): guess \\(y_p = Ax^2 + Bx\\). Then \\(y_p' = 2Ax + B\\), \\(y_p'' = 2A\\). Substituting: \\(2A + 2Ax + B = 3x\\), giving \\(2A = 3\\) and \\(2A + B = 0\\). So \\(A = 3/2\\), \\(B = -3\\), and \\(y_p = \\tfrac{3}{2}x^2 - 3x\\).</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Solve \\(y\'\' + 3y\' + 2y = 4 - 2x\\).',
                    hint: 'The right-hand side is degree 1, so guess \\(y_p = Ax + B\\). The characteristic roots are simple, no resonance.',
                    solution: 'Homogeneous: characteristic equation \\(r^2+3r+2=(r+1)(r+2)=0\\), so \\(y_h = c_1e^{-x}+c_2e^{-2x}\\). Guess \\(y_p = Ax+B\\). Then \\(y_p\'\'=0\\), \\(y_p\'=A\\). Substituting: \\(3A + 2(Ax+B) = 4-2x\\), so \\(2Ax + (3A+2B) = -2x+4\\). Matching: \\(2A=-2 \\Rightarrow A=-1\\); \\(3(-1)+2B=4 \\Rightarrow B=7/2\\). Thus \\(y_p = -x + 7/2\\) and \\(y = c_1e^{-x}+c_2e^{-2x}-x+7/2\\).'
                },
                {
                    question: 'Solve \\(y\'\' - y = x^3\\).',
                    hint: 'The characteristic roots are \\(\\pm 1\\). No overlap with \\(x^3\\), so guess a full cubic.',
                    solution: 'Homogeneous: \\(y_h = c_1e^x + c_2e^{-x}\\). Guess \\(y_p = Ax^3+Bx^2+Cx+D\\). Then \\(y_p\'\'=6Ax+2B\\). Substituting: \\((6Ax+2B) - (Ax^3+Bx^2+Cx+D) = x^3\\). Matching: \\(-A=1 \\Rightarrow A=-1\\); \\(-B=0 \\Rightarrow B=0\\); \\(6A-C=0 \\Rightarrow C=-6\\); \\(2B-D=0 \\Rightarrow D=0\\). So \\(y_p = -x^3-6x\\) and \\(y = c_1e^x+c_2e^{-x}-x^3-6x\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Exponential & Trigonometric Forcing
        // ================================================================
        {
            id: 'sec-exponential',
            title: 'Exponential & Trigonometric Forcing',
            content: `
<h2>Exponential and Trigonometric Forcing</h2>

<h3>Pure Exponential Forcing</h3>

<p>For \\(g(x) = e^{\\alpha x}\\), guess \\(y_p = Ae^{\\alpha x}\\). Substituting into \\(ay''+by'+cy = e^{\\alpha x}\\):</p>
\\[e^{\\alpha x}(a\\alpha^2 + b\\alpha + c)A = e^{\\alpha x},\\]
<p>so \\(A = 1 / p(\\alpha)\\) where \\(p(r) = ar^2 + br + c\\) is the characteristic polynomial. This fails exactly when \\(\\alpha\\) is a characteristic root (\\(p(\\alpha) = 0\\)) — the resonance case.</p>

<h3>Trigonometric Forcing</h3>

<p>For \\(g(x) = \\cos(\\beta x)\\) or \\(g(x) = \\sin(\\beta x)\\), always guess</p>
\\[y_p = A\\cos(\\beta x) + B\\sin(\\beta x).\\]
<p>Even if only cosine appears in \\(g\\), the derivative produces sine, so both are needed in \\(y_p\\). Substitute, collect \\(\\cos\\) and \\(\\sin\\) terms separately, and match.</p>

<div class="env-block example">
    <div class="env-title">Example: Trigonometric Forcing</div>
    <div class="env-body">
        <p>Solve \\(y'' + 4y' + 5y = 2\\sin(x)\\).</p>
        <p>Homogeneous: \\(r^2+4r+5=0 \\Rightarrow r = -2\\pm i\\), so \\(y_h = e^{-2x}(c_1\\cos x + c_2\\sin x)\\).</p>
        <p>Guess \\(y_p = A\\cos x + B\\sin x\\). Then \\(y_p' = -A\\sin x + B\\cos x\\) and \\(y_p'' = -A\\cos x - B\\sin x\\). Substituting:</p>
        \\[(-A+4B+5A)\\cos x + (-B-4A+5B)\\sin x = 2\\sin x.\\]
        \\[(4A+4B)\\cos x + (-4A+4B)\\sin x = 2\\sin x.\\]
        <p>Matching: \\(4A+4B=0\\) (cosine) and \\(-4A+4B=2\\) (sine). From the first, \\(B=-A\\). Substituting: \\(-4A-4A=2\\), so \\(A=-1/4\\), \\(B=1/4\\).</p>
        <p>\\(y_p = -\\tfrac{1}{4}\\cos x + \\tfrac{1}{4}\\sin x\\). General solution: \\(y = e^{-2x}(c_1\\cos x + c_2\\sin x) - \\tfrac{1}{4}\\cos x + \\tfrac{1}{4}\\sin x\\).</p>
    </div>
</div>

<h3>Exponential-Trigonometric Forcing</h3>

<p>For \\(g(x) = e^{\\alpha x}\\cos(\\beta x)\\) or \\(e^{\\alpha x}\\sin(\\beta x)\\), guess</p>
\\[y_p = e^{\\alpha x}(A\\cos(\\beta x) + B\\sin(\\beta x)).\\]

<div class="env-block remark">
    <div class="env-title">Complex Exponential Shortcut</div>
    <div class="env-body">
        <p>If \\(g(x) = e^{(\\alpha+i\\beta)x}\\) (complex exponential), find a particular solution \\(\\tilde{y}_p\\) of \\(L[y] = e^{(\\alpha+i\\beta)x}\\) by \\(\\tilde{y}_p = e^{(\\alpha+i\\beta)x}/p(\\alpha+i\\beta)\\). Then \\(\\text{Re}(\\tilde{y}_p)\\) solves the cosine equation and \\(\\text{Im}(\\tilde{y}_p)\\) solves the sine equation. This avoids matching two unknowns simultaneously.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-forced-oscillation',
                    title: 'Forced Oscillator: Amplitude Response',
                    description: 'The equation y\'\' + 0.4y\' + y = cos(\u03c9t) is driven at frequency \u03c9. Drag the slider to change \u03c9. Near \u03c9 = 1 (the natural frequency), the amplitude spikes. This is resonance.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 340, originX: 60, originY: 170, scale: 36 });
                        var omega = 1.5;
                        var playing = false;
                        var tOffset = 0;
                        var lastTime = null;

                        VizEngine.createSlider(controls, '\u03c9 (forcing frequency)', 0.1, 3.0, omega, 0.05, function(v) {
                            omega = v;
                            if (!playing) draw(0);
                        });

                        var playBtn = VizEngine.createButton(controls, 'Play / Pause', function() {
                            playing = !playing;
                            if (playing) {
                                lastTime = null;
                                viz.animate(function(t) {
                                    if (!playing) { viz.stopAnimation(); return; }
                                    if (lastTime === null) lastTime = t;
                                    tOffset += (t - lastTime) / 1000 * 0.8;
                                    lastTime = t;
                                    draw(tOffset);
                                });
                            }
                        });

                        // Steady-state amplitude for y'' + 0.4y' + y = cos(wt)
                        // p(iw) = -w^2 + 0.4iw + 1
                        function amplitude(w) {
                            var re = 1 - w * w;
                            var im = 0.4 * w;
                            return 1 / Math.sqrt(re * re + im * im);
                        }

                        function phaseShift(w) {
                            var re = 1 - w * w;
                            var im = 0.4 * w;
                            return Math.atan2(-im, re);
                        }

                        function draw(t) {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;
                            var amp = amplitude(omega);
                            var phi = phaseShift(omega);

                            // Forcing function (input)
                            viz.drawFunction(function(x) {
                                return Math.cos(omega * (x + t));
                            }, xMin, xMax, viz.colors.teal, 1.5, 400);

                            // Particular solution (steady-state output)
                            viz.drawFunction(function(x) {
                                return amp * Math.cos(omega * (x + t) + phi);
                            }, xMin, xMax, viz.colors.orange, 2.5, 400);

                            var ctx = viz.ctx;
                            // Amplitude bar indicator
                            var barX = viz.width - 44;
                            var barMaxH = 120;
                            var barH = Math.min(barMaxH, amp * 20);
                            var [, baseY] = viz.toScreen(0, 0);
                            ctx.fillStyle = viz.colors.orange + '44';
                            ctx.fillRect(barX - 8, baseY - barH, 16, barH);
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1.5;
                            ctx.strokeRect(barX - 8, baseY - barH, 16, barH);

                            // Labels
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('cos(\u03c9t)  [input]', viz.width - 200, 20);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('y_p  [output]', viz.width - 200, 38);
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('\u03c9 = ' + omega.toFixed(2), viz.width - 44, baseY + 20);
                            ctx.fillText('amp = ' + amp.toFixed(2), viz.width - 44, baseY + 36);
                        }
                        draw(0);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(y\'\' + 9y = 5e^{2x}\\).',
                    hint: 'The characteristic roots are \\(\\pm 3i\\). Since 2 is not a characteristic root, no modification is needed.',
                    solution: 'Homogeneous: \\(y_h = c_1\\cos(3x)+c_2\\sin(3x)\\). Guess \\(y_p = Ae^{2x}\\). Substituting: \\((4+9)A = 5\\), so \\(A = 5/13\\). General solution: \\(y = c_1\\cos(3x)+c_2\\sin(3x) + \\tfrac{5}{13}e^{2x}\\).'
                },
                {
                    question: 'Solve \\(y\'\' - 2y\' + 5y = e^x\\cos(2x)\\).',
                    hint: 'The characteristic roots are \\(1 \\pm 2i\\). The forcing is \\(e^x\\cos(2x)\\), and its "frequency" \\(1+2i\\) matches the characteristic roots. This is the resonance case for exponential-trig forcing.',
                    solution: 'Homogeneous: \\(r^2-2r+5=0 \\Rightarrow r=1\\pm 2i\\), so \\(y_h = e^x(c_1\\cos 2x+c_2\\sin 2x)\\). The forcing frequency \\(\\alpha+i\\beta = 1+2i\\) is a root, so multiply by \\(x\\): guess \\(y_p = xe^x(A\\cos 2x+B\\sin 2x)\\). After substitution and matching: \\(A = 0\\), \\(B = 1/4\\). So \\(y_p = \\tfrac{x}{4}e^x\\sin(2x)\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Resonance
        // ================================================================
        {
            id: 'sec-resonance',
            title: 'Resonance',
            content: `
<h2>Resonance</h2>

<div class="env-block intuition">
    <div class="env-title">The Resonance Phenomenon</div>
    <div class="env-body">
        <p>When you push a child on a swing, you get the best effect by pushing at the swing's natural frequency. Push at any other frequency and the effect is bounded. Push exactly at the natural frequency and the amplitude grows without bound. This is resonance, and it emerges from the mathematics in a precise way.</p>
    </div>
</div>

<h3>When the Guess Fails</h3>

<p>Suppose the initial guess \\(y_p\\) is itself a solution of the homogeneous equation \\(L[y] = 0\\). Then \\(L[y_p] = 0 \\neq g(x)\\) — our guess is useless. We must multiply by \\(x\\) to "shift" the guess out of the null space of \\(L\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.2 (Resonance Modification Rule)</div>
    <div class="env-body">
        <p>If the initial guess \\(y_p^{(0)}\\) satisfies \\(L[y_p^{(0)}] = 0\\), replace it with \\(x^s \\cdot y_p^{(0)}\\), where \\(s\\) is the smallest positive integer such that \\(x^s y_p^{(0)}\\) is not a solution of \\(L[y] = 0\\). For a second-order equation with a simple root, \\(s = 1\\) always works; for a repeated root, \\(s = 2\\) may be needed.</p>
    </div>
</div>

<h3>Example: Resonant Forcing</h3>

<div class="env-block example">
    <div class="env-title">Example: \\(y'' + 4y = 3\\cos(2x)\\)</div>
    <div class="env-body">
        <p>Homogeneous: \\(y_h = c_1\\cos(2x) + c_2\\sin(2x)\\). The forcing is \\(3\\cos(2x)\\), so the initial guess \\(A\\cos(2x)+B\\sin(2x)\\) is a homogeneous solution. Multiply by \\(x\\):</p>
        \\[y_p = x(A\\cos(2x) + B\\sin(2x)).\\]
        <p>Computing: \\(y_p' = (A+2Bx)\\cos(2x) + (B-2Ax)\\sin(2x)\\), \\(y_p'' = (4B-4Ax)\\cos(2x)+(-4A-4Bx)\\sin(2x)+\\cdots\\). After full computation:</p>
        \\[y_p'' + 4y_p = 4B\\cos(2x) - 4A\\sin(2x).\\]
        <p>Setting equal to \\(3\\cos(2x)\\): \\(4B = 3\\), \\(-4A = 0\\). So \\(A=0\\), \\(B = 3/4\\).</p>
        \\[y_p = \\tfrac{3}{4}x\\sin(2x).\\]
        <p>The \\(x\\) factor makes the amplitude grow linearly with time. This is the mathematical signature of resonance.</p>
    </div>
</div>

<h3>Physical Interpretation</h3>

<p>In the resonant case, the particular solution contains a factor of \\(x\\) (or \\(t\\) in physical problems), meaning the amplitude grows linearly with time. This corresponds to the forcing and the natural system being perfectly in phase — energy is continuously pumped in with no cancellation. In reality, physical systems have damping, which prevents unbounded growth, but the resonant amplitude is still much larger than off-resonance.</p>

<div class="env-block remark">
    <div class="env-title">Why Multiply by \\(x\\)?</div>
    <div class="env-body">
        <p>The algebraic reason: if \\(p(r) = a(r - r_1)^m q(r)\\) with \\(q(r_1) \\neq 0\\), and \\(g = e^{r_1 x}P_n(x)\\), then the guess is \\(x^m(A_nx^n+\\cdots+A_0)e^{r_1 x}\\). The power \\(m\\) (the multiplicity of the root) is exactly how many times we must multiply by \\(x\\). For a simple root, \\(m=1\\); for a repeated root, \\(m=2\\).</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-resonance',
                    title: 'Resonance: Amplitude Grows Linearly',
                    description: 'At exact resonance (\u03c9 = \u03c9\u2080 = 1, no damping), the particular solution is (3/4)t sin(t) — a sinusoid with linearly growing amplitude. The animation shows this unbounded growth.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 340, originX: 60, originY: 170, scale: 20 });
                        var playing = false;
                        var tEnd = 2;
                        var lastTime = null;
                        var animId = null;

                        var playBtn = VizEngine.createButton(controls, 'Animate Growth', function() {
                            if (playing) {
                                playing = false;
                                viz.stopAnimation();
                                tEnd = 2;
                                draw();
                                return;
                            }
                            playing = true;
                            tEnd = 2;
                            lastTime = null;
                            viz.animate(function(t) {
                                if (!playing) { viz.stopAnimation(); return; }
                                if (lastTime === null) lastTime = t;
                                tEnd += (t - lastTime) / 1000 * 1.2;
                                lastTime = t;
                                if (tEnd > 28) { tEnd = 28; playing = false; viz.stopAnimation(); }
                                draw();
                            });
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;
                            var tShow = Math.min(tEnd, xMax);

                            // Linear envelope: y = ±(3/4)t
                            viz.drawFunction(function(x) { return (3/4)*x; }, 0, tShow, viz.colors.red, 1, 100);
                            viz.drawFunction(function(x) { return -(3/4)*x; }, 0, tShow, viz.colors.red, 1, 100);

                            // Resonant particular solution: y_p = (3/4)t sin(2t)
                            viz.drawFunction(function(x) {
                                return (3/4)*x*Math.sin(2*x);
                            }, 0, tShow, viz.colors.orange, 2.5, 800);

                            var ctx = viz.ctx;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('y_p = (3/4)t sin(2t)', 8, 8);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('\u00b1(3/4)t  [envelope]', 8, 28);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.fillText('t = ' + tEnd.toFixed(1), viz.width - 10, 8);
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-beats',
                    title: 'Beats: Near-Resonance Oscillation',
                    description: 'When \u03c9 is close to but not equal to the natural frequency \u03c9\u2080 = 2, the solution is y = [2/(4-\u03c9\u00b2)](cos(\u03c9t) - cos(2t)). This produces a slow "beat" modulation. Drag the slider toward \u03c9 = 2 to watch the beats slow down and the amplitude grow.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 340, originX: 60, originY: 170, scale: 14 });
                        var omega = 1.7;
                        var playing = false;
                        var tOffset = 0;
                        var lastTime = null;

                        VizEngine.createSlider(controls, '\u03c9 (forcing)', 0.5, 1.95, omega, 0.05, function(v) {
                            omega = v;
                            if (!playing) drawStatic();
                        });

                        var playBtn = VizEngine.createButton(controls, 'Animate', function() {
                            playing = !playing;
                            if (playing) {
                                lastTime = null;
                                viz.animate(function(t) {
                                    if (!playing) { viz.stopAnimation(); return; }
                                    if (lastTime === null) lastTime = t;
                                    tOffset += (t - lastTime) / 1000 * 0.5;
                                    lastTime = t;
                                    drawAnimated(tOffset);
                                });
                            }
                        });

                        // y'' + 4y = cos(wt): particular + homogeneous (y(0)=0, y'(0)=0)
                        // y = [1/(4-w^2)](cos(wt) - cos(2t))  (avoiding resonance)
                        function yFull(t) {
                            if (Math.abs(4 - omega * omega) < 0.001) {
                                return (t / 4) * Math.sin(2 * t); // resonance limit
                            }
                            return (1 / (4 - omega * omega)) * (Math.cos(omega * t) - Math.cos(2 * t));
                        }

                        function drawStatic() {
                            viz.clear(); viz.drawGrid(1); viz.drawAxes();
                            var xMax = (viz.width - viz.originX) / viz.scale;
                            viz.drawFunction(yFull, 0, xMax, viz.colors.blue, 2, 600);
                            label();
                        }

                        function drawAnimated(shift) {
                            viz.clear(); viz.drawGrid(1); viz.drawAxes();
                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;
                            viz.drawFunction(function(x) { return yFull(x + shift); }, xMin, xMax, viz.colors.blue, 2, 600);
                            label();
                        }

                        function label() {
                            var ctx = viz.ctx;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('y\'\' + 4y = cos(\u03c9t),  y(0)=0, y\'(0)=0', 8, 8);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('\u03c9 = ' + omega.toFixed(2) + '   \u03c9\u2080 = 2', 8, 28);
                            if (Math.abs(2 - omega) < 0.15) {
                                ctx.fillStyle = viz.colors.red;
                                ctx.fillText('Near resonance!', 8, 48);
                            }
                        }
                        drawStatic();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(y\'\' + 9y = 5\\cos(3x)\\). Identify the resonance and apply the modification rule.',
                    hint: 'The characteristic roots are \\(\\pm 3i\\). The forcing frequency is also 3, so the initial guess \\(A\\cos(3x)+B\\sin(3x)\\) lies in the null space. Multiply by \\(x\\).',
                    solution: 'Homogeneous: \\(y_h = c_1\\cos(3x)+c_2\\sin(3x)\\). Modified guess: \\(y_p = x(A\\cos(3x)+B\\sin(3x))\\). Computing \\(y_p\'\'+ 9y_p = 6B\\cos(3x)-6A\\sin(3x)\\). Setting equal to \\(5\\cos(3x)\\): \\(6B=5\\), \\(6A=0\\). So \\(A=0\\), \\(B=5/6\\), and \\(y_p = \\tfrac{5}{6}x\\sin(3x)\\). General solution: \\(y=c_1\\cos(3x)+c_2\\sin(3x)+\\tfrac{5}{6}x\\sin(3x)\\).'
                },
                {
                    question: 'The equation \\(y\'\' + 2y\' + y = e^{-x}\\) has a repeated characteristic root at \\(r = -1\\). What modification is needed? Solve the equation.',
                    hint: 'The initial guess \\(Ae^{-x}\\) is a homogeneous solution, and so is \\(Axe^{-x}\\). You need to multiply by \\(x^2\\).',
                    solution: 'Homogeneous: \\(y_h = (c_1+c_2x)e^{-x}\\). Both \\(e^{-x}\\) and \\(xe^{-x}\\) are homogeneous solutions, so the initial guess needs two multiplications: \\(y_p = Ax^2e^{-x}\\). Computing \\(y_p\' = A(2x-x^2)e^{-x}\\) and \\(y_p\'\' = A(2-4x+x^2)e^{-x}\\). Substituting: \\(A e^{-x}[(2-4x+x^2)+2(2x-x^2)+(x^2)] = Ae^{-x} \\cdot 2 = e^{-x}\\). So \\(A = 1/2\\) and \\(y_p = \\tfrac{1}{2}x^2e^{-x}\\). General solution: \\(y=(c_1+c_2x)e^{-x}+\\tfrac{1}{2}x^2e^{-x}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge to Variation of Parameters
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Limits and the Road Ahead',
            content: `
<h2>Limits of the Method and the Road Ahead</h2>

<h3>What the Method Cannot Handle</h3>

<p>The method of undetermined coefficients is elegant and fast, but it has a fundamental limitation: \\(g(x)\\) must be a function whose repeated differentiation produces only finitely many linearly independent forms. This fails for:</p>
<ul>
    <li>\\(g(x) = \\tan(x)\\) (differentiation produces \\(\\sec^2 x\\), then \\(2\\sec^2 x \\tan x\\), and so on — infinitely many independent functions)</li>
    <li>\\(g(x) = \\ln(x)\\)</li>
    <li>\\(g(x) = 1/x\\) or other rational functions</li>
    <li>\\(g(x) = \\arctan(x)\\)</li>
</ul>

<p>For these, <strong>variation of parameters</strong> (Chapter 7) provides a general formula that works for any continuous \\(g(x)\\):</p>
\\[y_p = -y_1\\int \\frac{y_2 g}{W}\\,dx + y_2\\int \\frac{y_1 g}{W}\\,dx,\\]
<p>where \\(y_1, y_2\\) are fundamental solutions of the homogeneous equation and \\(W = y_1y_2' - y_1'y_2\\) is the Wronskian.</p>

<h3>Frequency Response: A Deeper View</h3>

<p>The visualization below summarizes everything we have learned about forced oscillations in one picture. For the damped oscillator \\(y'' + 2\\gamma y' + \\omega_0^2 y = \\cos(\\omega t)\\), the steady-state amplitude is</p>
\\[|H(\\omega)| = \\frac{1}{\\sqrt{(\\omega_0^2 - \\omega^2)^2 + (2\\gamma\\omega)^2}}.\\]

<p>This is the <strong>frequency response function</strong>. Key features:</p>
<ul>
    <li>For \\(\\gamma > 0\\): amplitude peaks near \\(\\omega = \\omega_0\\) but remains bounded. Peak is at \\(\\omega_{\\text{res}} = \\sqrt{\\omega_0^2 - 2\\gamma^2}\\).</li>
    <li>As \\(\\gamma \\to 0\\): the peak becomes sharper and taller, approaching the resonance singularity.</li>
    <li>At \\(\\gamma = 0, \\omega = \\omega_0\\): the amplitude is infinite (undamped resonance).</li>
</ul>

<div class="env-block remark">
    <div class="env-title">Connection to Laplace Transforms</div>
    <div class="env-body">
        <p>In Chapter 10 we will revisit this from the transform perspective. The Laplace transform of \\(y'' + 2\\gamma y' + \\omega_0^2 y = g(t)\\) gives \\(Y(s) = G(s)/p(s)\\), where \\(p(s) = s^2 + 2\\gamma s + \\omega_0^2\\) is the characteristic polynomial. The frequency response function \\(H(\\omega)\\) is precisely \\(1/p(i\\omega)\\) — the transfer function evaluated on the imaginary axis. The resonance singularity occurs exactly when \\(i\\omega\\) is a root of \\(p\\).</p>
    </div>
</div>

<h3>Summary Table</h3>

<table style="width:100%;border-collapse:collapse;margin:12px 0;font-size:0.93em;">
<thead>
<tr style="border-bottom:1px solid #30363d;">
<th style="text-align:left;padding:6px 10px;color:#8b949e;">Situation</th>
<th style="text-align:left;padding:6px 10px;color:#8b949e;">Action</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #1a1a40;">
<td style="padding:6px 10px;">\\(g(x)\\) is polynomial / exponential / trig</td>
<td style="padding:6px 10px;">Use undetermined coefficients</td>
</tr>
<tr style="border-bottom:1px solid #1a1a40;">
<td style="padding:6px 10px;">Initial guess overlaps \\(y_h\\)</td>
<td style="padding:6px 10px;">Multiply by \\(x^s\\) (s = multiplicity of root)</td>
</tr>
<tr style="border-bottom:1px solid #1a1a40;">
<td style="padding:6px 10px;">\\(g(x) = g_1(x) + g_2(x)\\) (sum)</td>
<td style="padding:6px 10px;">Superpose: find \\(y_{p1}\\) and \\(y_{p2}\\) separately</td>
</tr>
<tr>
<td style="padding:6px 10px;">\\(g(x)\\) is \\(\\tan x\\), \\(\\ln x\\), \\(1/x\\), etc.</td>
<td style="padding:6px 10px;">Use variation of parameters (Ch 7)</td>
</tr>
</tbody>
</table>
`,
            visualizations: [
                {
                    id: 'viz-frequency-response',
                    title: 'Frequency Response Curve',
                    description: 'Amplitude |H(\u03c9)| vs. forcing frequency \u03c9 for the damped oscillator y\'\' + 2\u03b3y\' + y = cos(\u03c9t) with \u03c9\u2080 = 1. Drag the damping slider. As \u03b3 \u2192 0, the resonance peak sharpens. At \u03b3 = 0 and \u03c9 = 1 the amplitude is infinite.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 320, originX: 60, originY: 280, scale: 110 });
                        var gamma = 0.2;

                        VizEngine.createSlider(controls, '\u03b3 (damping)', 0.05, 1.0, gamma, 0.05, function(v) {
                            gamma = v;
                            draw();
                        });

                        function H(w) {
                            var re = 1 - w * w;
                            var im = 2 * gamma * w;
                            return 1 / Math.sqrt(re * re + im * im);
                        }

                        function draw() {
                            viz.clear();

                            var ctx = viz.ctx;
                            var pad = { l: 60, r: 20, t: 30, b: 40 };
                            var W = viz.width - pad.l - pad.r;
                            var H_chart = viz.height - pad.t - pad.b;
                            var wMax = 3.0;
                            var ampMax = Math.min(10, H(Math.sqrt(1 - 2 * gamma * gamma > 0 ? 1 - 2 * gamma * gamma : 0.001)));
                            if (!isFinite(ampMax) || ampMax < 2) ampMax = 2;
                            ampMax = Math.min(ampMax * 1.2, 10);

                            // Grid
                            ctx.strokeStyle = '#1a1a40'; ctx.lineWidth = 0.5;
                            for (var aw = 0; aw <= wMax; aw += 0.5) {
                                var px = pad.l + (aw / wMax) * W;
                                ctx.beginPath(); ctx.moveTo(px, pad.t); ctx.lineTo(px, pad.t + H_chart); ctx.stroke();
                            }
                            for (var aa = 0; aa <= ampMax; aa += 1) {
                                var py = pad.t + H_chart - (aa / ampMax) * H_chart;
                                ctx.beginPath(); ctx.moveTo(pad.l, py); ctx.lineTo(pad.l + W, py); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = '#4a4a7a'; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(pad.l, pad.t); ctx.lineTo(pad.l, pad.t + H_chart); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(pad.l, pad.t + H_chart); ctx.lineTo(pad.l + W, pad.t + H_chart); ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = '#8b949e'; ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var lw = 0; lw <= wMax; lw += 0.5) {
                                ctx.fillText(lw.toFixed(1), pad.l + (lw / wMax) * W, pad.t + H_chart + 6);
                            }
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            for (var la = 0; la <= ampMax; la += 1) {
                                ctx.fillText(la.toFixed(0), pad.l - 6, pad.t + H_chart - (la / ampMax) * H_chart);
                            }

                            ctx.fillStyle = '#8b949e'; ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('\u03c9 (forcing frequency)', pad.l + W / 2, pad.t + H_chart + 28);
                            ctx.save(); ctx.translate(16, pad.t + H_chart / 2); ctx.rotate(-Math.PI / 2);
                            ctx.fillText('Amplitude |H(\u03c9)|', 0, 0); ctx.restore();

                            // Resonance vertical line
                            var wRes = Math.sqrt(1 - 2 * gamma * gamma);
                            if (wRes > 0 && wRes < wMax) {
                                var pxRes = pad.l + (wRes / wMax) * W;
                                ctx.strokeStyle = viz.colors.red + '55'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
                                ctx.beginPath(); ctx.moveTo(pxRes, pad.t); ctx.lineTo(pxRes, pad.t + H_chart); ctx.stroke();
                                ctx.setLineDash([]);
                                ctx.fillStyle = viz.colors.red; ctx.font = '10px -apple-system,sans-serif'; ctx.textAlign = 'center';
                                ctx.fillText('\u03c9_res', pxRes, pad.t + 10);
                            }

                            // Natural frequency line
                            var px1 = pad.l + (1.0 / wMax) * W;
                            ctx.strokeStyle = '#4a4a7a'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
                            ctx.beginPath(); ctx.moveTo(px1, pad.t); ctx.lineTo(px1, pad.t + H_chart); ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = '#4a4a7a'; ctx.font = '10px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('\u03c9\u2080=1', px1, pad.t + 22);

                            // Frequency response curve
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 500; i++) {
                                var w = wMax * i / 500;
                                var amp = H(w);
                                if (!isFinite(amp)) { started = false; continue; }
                                var px2 = pad.l + (w / wMax) * W;
                                var py2 = pad.t + H_chart - (amp / ampMax) * H_chart;
                                py2 = Math.max(pad.t, py2);
                                if (!started) { ctx.moveTo(px2, py2); started = true; } else { ctx.lineTo(px2, py2); }
                            }
                            ctx.stroke();

                            // Current gamma label
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.fillText('\u03b3 = ' + gamma.toFixed(2), pad.l + W - 4, pad.t + 18);
                            var peakAmp = H(wRes > 0 ? wRes : 1);
                            ctx.fillText('peak \u2248 ' + (isFinite(peakAmp) ? peakAmp.toFixed(2) : '\u221e'), pad.l + W - 4, pad.t + 36);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(y\'\' - y\' - 2y = 3e^{2x} + 4x\\) using superposition.',
                    hint: 'Split into two equations: \\(L[y] = 3e^{2x}\\) and \\(L[y] = 4x\\). Solve each separately, then add.',
                    solution: 'Homogeneous: \\(r^2-r-2=(r-2)(r+1)=0\\), so \\(y_h = c_1e^{2x}+c_2e^{-x}\\). For \\(3e^{2x}\\): \\(r=2\\) is a root, so multiply by \\(x\\): \\(y_{p1} = Axe^{2x}\\). Substituting: \\(A(4xe^{2x}+4e^{2x}-xe^{2x}-e^{2x}-2xe^{2x}) = Ae^{2x}(x(4-1-2)+(4-1)) = A(x+3)e^{2x}\\). Wait, let us redo: \\(y_{p1}\'\'- y_{p1}\' - 2y_{p1} = (4Ax+4A)e^{2x}-(2Ax+A)e^{2x}-2Axe^{2x} = 3Ae^{2x} = 3e^{2x}\\), so \\(A=1\\). For \\(4x\\): guess \\(y_{p2}=Bx+C\\). Substituting: \\(-(B)-2(Bx+C)=4x\\), so \\(-2Bx+(-B-2C)=4x\\). Then \\(B=-2\\) and \\(-(-2)-2C=0\\), so \\(C=-1\\). Thus \\(y = c_1e^{2x}+c_2e^{-x}+xe^{2x}-2x-1\\).'
                },
                {
                    question: 'For the undamped oscillator \\(y\'\' + \\omega_0^2 y = F_0\\cos(\\omega t)\\) with \\(\\omega \\neq \\omega_0\\), show that the particular solution is \\(y_p = \\frac{F_0}{\\omega_0^2 - \\omega^2}\\cos(\\omega t)\\) and that the general solution (with \\(y(0)=0, y\'(0)=0\\)) can be written as a product of two cosines (the beat formula).',
                    hint: 'After finding the general solution with the initial conditions applied, use the sum-to-product identity \\(\\cos A - \\cos B = 2\\sin\\frac{A+B}{2}\\sin\\frac{B-A}{2}\\).',
                    solution: 'The guess \\(y_p = A\\cos(\\omega t)\\) gives \\(-\\omega^2 A + \\omega_0^2 A = F_0\\), so \\(A = F_0/(\\omega_0^2-\\omega^2)\\). The general solution is \\(y = c_1\\cos(\\omega_0 t)+c_2\\sin(\\omega_0 t)+\\frac{F_0}{\\omega_0^2-\\omega^2}\\cos(\\omega t)\\). Applying \\(y(0)=0\\): \\(c_1 = -F_0/(\\omega_0^2-\\omega^2)\\). Applying \\(y\'(0)=0\\): \\(c_2=0\\). So \\(y = \\frac{F_0}{\\omega_0^2-\\omega^2}(\\cos(\\omega t)-\\cos(\\omega_0 t))\\). Using the identity: \\(\\cos(\\omega t)-\\cos(\\omega_0 t) = 2\\sin\\frac{(\\omega_0+\\omega)t}{2}\\sin\\frac{(\\omega_0-\\omega)t}{2}\\). With \\(\\omega_0 \\approx \\omega\\), this is a rapid oscillation at frequency \\((\\omega_0+\\omega)/2\\) modulated by a slow envelope at \\((\\omega_0-\\omega)/2\\) — the beat phenomenon.'
                },
                {
                    question: 'Use the method of undetermined coefficients to find a particular solution of \\(y\'\' + 4y\' + 4y = e^{-2x}\\sin(x)\\).',
                    hint: 'The characteristic root is \\(r = -2\\) (repeated). The forcing involves \\(e^{-2x}\\), but \\(-2 \\pm i\\) are NOT roots (the roots are \\(-2\\) with multiplicity 2, not \\(-2\\pm i\\)). So no resonance modification is needed.',
                    solution: 'Homogeneous: \\((r+2)^2=0\\), so \\(y_h=(c_1+c_2x)e^{-2x}\\). The forcing \\(e^{-2x}\\sin(x)\\) corresponds to \\(\\alpha+i\\beta=-2+i\\), which is NOT a root of the characteristic polynomial (the roots are \\(-2\\) twice, not \\(-2\\pm i\\)). Guess \\(y_p = e^{-2x}(A\\cos x + B\\sin x)\\). Computing: \\(y_p\' = e^{-2x}[(-2A+B)\\cos x+(-A-2B)\\sin x]\\), \\(y_p\'\'=e^{-2x}[(4A-4B-1\u00b7A)\\cos x+\\cdots]\\). After careful substitution (using the fact that \\(e^{-2x}\\) factors cancel), \\(y_p\'\'+4y_p\'+4y_p = e^{-2x}[(A-0)\\text{...}]\\). Full expansion gives \\(y_p\'\'+4y_p\'+4y_p = e^{-2x}(-A\\cos x - B\\sin x + ... )\\). Using the substitution \\(u=y e^{2x}\\), we get \\(u\'\'=e^{2x}\\sin x\\) after algebra, so \\(u = -\\sin x\\) gives \\(y_p = -e^{-2x}\\sin x\\). Check: \\(A=0\\), \\(B=-1\\) from matching coefficients, confirming \\(y_p = -e^{-2x}\\sin(x)\\).'
                }
            ]
        }
    ]
});
