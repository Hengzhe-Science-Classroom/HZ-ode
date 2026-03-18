window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch05',
    number: 5,
    title: 'Constant Coefficients & Oscillations',
    subtitle: 'Characteristic equations, spring-mass systems, and resonance',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Why Constant Coefficients?',
            content: `
<h2>Why Constant Coefficients?</h2>

<div class="env-block intuition">
    <div class="env-title">A Vibrating Spring</div>
    <div class="env-body">
        <p>Attach a mass to a spring. Pull the mass down and let go. It bobs up and down, gradually losing amplitude if there is any friction. This everyday motion is governed by a second-order ODE with <em>constant</em> coefficients:</p>
        \\[m x'' + b x' + k x = 0,\\]
        <p>where \\(m\\) is mass, \\(b\\) is the damping constant, and \\(k\\) is the spring constant. Every term has a constant coefficient. This simplicity is not an accident: it reflects a physical system whose properties do not change over time.</p>
    </div>
</div>

<p>The general second-order linear ODE with constant coefficients takes the form</p>
\\[a y'' + b y' + c y = 0,\\]
<p>where \\(a, b, c\\) are real constants and \\(a \\neq 0\\). This equation is the single most important ODE in physics and engineering. It describes:</p>
<ul>
    <li><strong>Mechanical vibrations:</strong> spring-mass, pendulum (small angles), vehicle suspension.</li>
    <li><strong>Electrical circuits:</strong> RLC circuits, where charge \\(q\\) satisfies \\(Lq'' + Rq' + q/C = 0\\).</li>
    <li><strong>Acoustics and optics:</strong> standing waves, resonance cavities.</li>
    <li><strong>Economics:</strong> business cycle models (Samuelson oscillator).</li>
</ul>

<p>What makes this equation solvable in closed form is the principle of <em>exponential ansatz</em>: we guess that the solution has the form \\(y = e^{rt}\\) and discover what values of \\(r\\) work. This idea leads directly to the characteristic equation.</p>

<h3>Structure of Solutions</h3>

<p>From the theory of linear ODEs, we know that the solution space is two-dimensional: the general solution is a linear combination of two linearly independent solutions \\(y_1\\) and \\(y_2\\):</p>
\\[y = c_1 y_1(t) + c_2 y_2(t).\\]
<p>The constants \\(c_1\\) and \\(c_2\\) are determined by initial conditions \\(y(0) = y_0\\) and \\(y'(0) = v_0\\). Our task in this chapter is to find \\(y_1\\) and \\(y_2\\) explicitly.</p>

<div class="env-block remark">
    <div class="env-title">Why Exponentials?</div>
    <div class="env-body">
        <p>The exponential function \\(e^{rt}\\) is the unique function (up to scaling) that equals its own derivative. So when we substitute \\(e^{rt}\\) into \\(ay'' + by' + cy = 0\\), we get a scalar equation in \\(r\\). This is the magic that makes constant-coefficient equations tractable: differentiation becomes multiplication.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-characteristic-roots"></div>
`,
            visualizations: [
                {
                    id: 'viz-characteristic-roots',
                    title: 'Roots in the Complex Plane',
                    description: 'Drag sliders for a, b, c to see the characteristic roots ar\u00b2 + br + c = 0 plotted in the complex plane. The discriminant \u0394 = b\u00b2 \u2212 4ac determines whether roots are real distinct, complex, or repeated.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 190, scale: 50
                        });

                        var aVal = 1, bVal = 1, cVal = 1;

                        VizEngine.createSlider(controls, 'a', 0.5, 3, aVal, 0.1, function(v) { aVal = v; draw(); });
                        VizEngine.createSlider(controls, 'b', -4, 4, bVal, 0.1, function(v) { bVal = v; draw(); });
                        VizEngine.createSlider(controls, 'c', 0, 6, cVal, 0.1, function(v) { cVal = v; draw(); });

                        function getroots(a, b, c) {
                            var disc = b * b - 4 * a * c;
                            if (disc > 1e-10) {
                                var s = Math.sqrt(disc);
                                return [
                                    { re: (-b + s) / (2 * a), im: 0 },
                                    { re: (-b - s) / (2 * a), im: 0 }
                                ];
                            } else if (disc < -1e-10) {
                                var im = Math.sqrt(-disc) / (2 * a);
                                return [
                                    { re: -b / (2 * a), im:  im },
                                    { re: -b / (2 * a), im: -im }
                                ];
                            } else {
                                return [
                                    { re: -b / (2 * a), im: 0 },
                                    { re: -b / (2 * a), im: 0 }
                                ];
                            }
                        }

                        function caseLabel(disc) {
                            if (disc > 1e-10) return { text: '\u0394 > 0: Real Distinct Roots (Overdamped)', color: viz.colors.orange };
                            if (disc < -1e-10) return { text: '\u0394 < 0: Complex Roots (Underdamped)', color: viz.colors.blue };
                            return { text: '\u0394 = 0: Repeated Root (Critically Damped)', color: viz.colors.green };
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            // Axis labels
                            viz.screenText('Re', viz.width - 18, viz.originY - 14, viz.colors.axis, 12);
                            viz.screenText('Im', viz.originX + 8, 12, viz.colors.axis, 12);

                            // Imaginary axis label
                            var disc = bVal * bVal - 4 * aVal * cVal;
                            var info = caseLabel(disc);
                            viz.screenText(info.text, viz.width / 2, 18, info.color, 13);

                            // Draw roots
                            var roots = getroots(aVal, bVal, cVal);
                            var colors = [viz.colors.blue, viz.colors.orange];

                            roots.forEach(function(r, i) {
                                if (Math.abs(r.im) < 1e-10) {
                                    // Real root
                                    viz.drawPoint(r.re, 0, colors[i], 'r' + (i + 1) + '=' + r.re.toFixed(2), 7);
                                } else {
                                    // Complex root: draw vertical dashed line showing imaginary part
                                    var re = r.re;
                                    viz.drawSegment(re, 0, re, r.im, viz.colors.text + '44', 1, true);
                                    viz.drawPoint(re, r.im, colors[i], (i === 0 ? '\u03b1+\u03b2i' : '\u03b1\u2212\u03b2i'), 7);
                                    // Label values
                                    viz.screenText(
                                        '\u03b1 = ' + re.toFixed(2) + ',  \u03b2 = ' + Math.abs(r.im).toFixed(2),
                                        viz.width / 2,
                                        viz.height - 14,
                                        viz.colors.teal, 12
                                    );
                                }
                            });

                            // Equation label
                            viz.screenText(
                                aVal.toFixed(1) + 'r\u00b2 + ' + bVal.toFixed(1) + 'r + ' + cVal.toFixed(1) + ' = 0',
                                viz.width / 2, 38, viz.colors.white, 13
                            );

                            // Legend for stability
                            var stx = 14, sty = viz.height - 44;
                            ctx.fillStyle = viz.colors.red + '44';
                            ctx.fillRect(0, 0, viz.originX, viz.height);
                            ctx.fillStyle = viz.colors.green + '22';
                            ctx.fillRect(viz.originX, 0, viz.width - viz.originX, viz.height);
                            viz.screenText('unstable (Re > 0)', viz.width * 0.75, viz.height - 10, viz.colors.green + 'aa', 10);
                            viz.screenText('stable (Re < 0)', viz.width * 0.25, viz.height - 10, viz.colors.red + 'aa', 10);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Write the characteristic equation for \\(3y\'\' - 5y\' + 2y = 0\\).',
                    hint: 'Substitute \\(y = e^{rt}\\) and factor out \\(e^{rt}\\). What polynomial remains?',
                    solution: 'Substituting \\(y = e^{rt}\\) gives \\(e^{rt}(3r^2 - 5r + 2) = 0\\), so the characteristic equation is \\(3r^2 - 5r + 2 = 0\\). Since \\(e^{rt} \\neq 0\\), the roots of this polynomial are the only unknowns.'
                }
            ]
        },

        // ================================================================
        // SECTION 2: The Characteristic Equation
        // ================================================================
        {
            id: 'sec-characteristic',
            title: 'The Characteristic Equation',
            content: `
<h2>The Characteristic Equation</h2>

<p>To solve \\(ay'' + by' + cy = 0\\), we try \\(y = e^{rt}\\). Then \\(y' = re^{rt}\\) and \\(y'' = r^2 e^{rt}\\). Substituting:</p>
\\[a r^2 e^{rt} + b r e^{rt} + c e^{rt} = 0.\\]
<p>Dividing by \\(e^{rt} \\neq 0\\), we obtain the <strong>characteristic equation</strong>:</p>
\\[ar^2 + br + c = 0.\\]

<div class="env-block definition">
    <div class="env-title">Definition (Characteristic Equation)</div>
    <div class="env-body">
        <p>For the ODE \\(ay'' + by' + cy = 0\\), the <strong>characteristic equation</strong> (or <em>auxiliary equation</em>) is the quadratic</p>
        \\[ar^2 + br + c = 0.\\]
        <p>Its roots \\(r_1, r_2\\) are called the <strong>characteristic roots</strong> (or <em>eigenvalues</em> in some contexts).</p>
    </div>
</div>

<p>The quadratic formula gives</p>
\\[r = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}.\\]
<p>The <strong>discriminant</strong> \\(\\Delta = b^2 - 4ac\\) determines the nature of the roots and, consequently, the qualitative behavior of solutions:</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 5.1 (Three Cases)</div>
    <div class="env-body">
        <ul>
            <li><strong>Case 1 (\\(\\Delta > 0\\)):</strong> Two distinct real roots \\(r_1 \\neq r_2\\). General solution: \\(y = c_1 e^{r_1 t} + c_2 e^{r_2 t}\\).</li>
            <li><strong>Case 2 (\\(\\Delta < 0\\)):</strong> Two complex conjugate roots \\(r = \\alpha \\pm \\beta i\\) with \\(\\beta > 0\\). General solution: \\(y = e^{\\alpha t}(c_1 \\cos \\beta t + c_2 \\sin \\beta t)\\).</li>
            <li><strong>Case 3 (\\(\\Delta = 0\\)):</strong> One repeated real root \\(r_1 = r_2 = r = -b/(2a)\\). General solution: \\(y = (c_1 + c_2 t) e^{rt}\\).</li>
        </ul>
    </div>
</div>

<p>In each case, the two listed functions form a <em>fundamental set of solutions</em>: they are linearly independent and every solution is a linear combination of them. The proof of linear independence uses the Wronskian, which we compute in each case below.</p>

<div class="env-block example">
    <div class="env-title">Example: Identifying the Case</div>
    <div class="env-body">
        <p>For \\(y'' - 4y' + 5y = 0\\): characteristic equation is \\(r^2 - 4r + 5 = 0\\). Discriminant: \\(\\Delta = 16 - 20 = -4 < 0\\). Complex roots: \\(r = (4 \\pm 2i)/2 = 2 \\pm i\\). So \\(\\alpha = 2\\), \\(\\beta = 1\\), and the general solution is \\(y = e^{2t}(c_1 \\cos t + c_2 \\sin t)\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">From Complex to Real Solutions</div>
    <div class="env-body">
        <p>Complex roots \\(\\alpha \\pm \\beta i\\) give complex solutions \\(e^{(\\alpha+\\beta i)t}\\) and \\(e^{(\\alpha-\\beta i)t}\\). By Euler's formula, \\(e^{(\\alpha + \\beta i)t} = e^{\\alpha t}(\\cos \\beta t + i \\sin \\beta t)\\). Taking real and imaginary parts yields the real-valued solutions \\(e^{\\alpha t}\\cos \\beta t\\) and \\(e^{\\alpha t}\\sin \\beta t\\). Since the original ODE has real coefficients, any real-valued combination of complex solutions is again a solution.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Find the general solution to \\(y\'\' - 5y\' + 6y = 0\\).',
                    hint: 'Factor the characteristic polynomial \\(r^2 - 5r + 6\\).',
                    solution: 'Characteristic equation: \\(r^2 - 5r + 6 = (r-2)(r-3) = 0\\), so \\(r_1 = 2, r_2 = 3\\). This is Case 1 (\\(\\Delta = 1 > 0\\)). General solution: \\(y = c_1 e^{2t} + c_2 e^{3t}\\).'
                },
                {
                    question: 'For \\(y\'\' + 2y\' + 5y = 0\\), find \\(\\alpha\\) and \\(\\beta\\) and write the general solution.',
                    hint: 'Compute the discriminant first. You should get complex roots.',
                    solution: 'Characteristic equation: \\(r^2 + 2r + 5 = 0\\). Discriminant: \\(\\Delta = 4 - 20 = -16\\). Roots: \\(r = (-2 \\pm 4i)/2 = -1 \\pm 2i\\). So \\(\\alpha = -1\\), \\(\\beta = 2\\). General solution: \\(y = e^{-t}(c_1 \\cos 2t + c_2 \\sin 2t)\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Real Distinct Roots (Overdamped)
        // ================================================================
        {
            id: 'sec-real-distinct',
            title: 'Real Distinct Roots',
            content: `
<h2>Real Distinct Roots (Overdamped)</h2>

<p>When \\(\\Delta = b^2 - 4ac > 0\\), the characteristic equation has two distinct real roots:</p>
\\[r_1 = \\frac{-b + \\sqrt{\\Delta}}{2a}, \\quad r_2 = \\frac{-b - \\sqrt{\\Delta}}{2a}, \\quad r_1 \\neq r_2.\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 5.2 (Real Distinct Roots)</div>
    <div class="env-body">
        <p>If \\(r_1 \\neq r_2\\) are real, then \\(y_1 = e^{r_1 t}\\) and \\(y_2 = e^{r_2 t}\\) are linearly independent solutions of \\(ay'' + by' + cy = 0\\), and the general solution is</p>
        \\[y = c_1 e^{r_1 t} + c_2 e^{r_2 t}.\\]
    </div>
</div>

<p><em>Proof of linear independence:</em> The Wronskian is</p>
\\[W(t) = \\begin{vmatrix} e^{r_1 t} & e^{r_2 t} \\\\ r_1 e^{r_1 t} & r_2 e^{r_2 t} \\end{vmatrix} = (r_2 - r_1) e^{(r_1 + r_2)t} \\neq 0\\]
<p>since \\(r_1 \\neq r_2\\). By Abel's theorem, \\(W(t) \\neq 0\\) for all \\(t\\), confirming linear independence.</p>

<h3>Long-Run Behavior</h3>
<p>In the overdamped spring-mass case, both roots are negative (\\(b, k > 0\\) implies \\(r_1, r_2 < 0\\)). As \\(t \\to \\infty\\), both \\(e^{r_1 t} \\to 0\\) and \\(e^{r_2 t} \\to 0\\), so the system returns to equilibrium without oscillation. The slower-decaying mode (the root closer to zero) dominates for large \\(t\\).</p>

<div class="env-block example">
    <div class="env-title">Example: Solving an IVP</div>
    <div class="env-body">
        <p>Solve \\(y'' - 3y' - 4y = 0\\), \\(y(0) = 1\\), \\(y'(0) = 0\\).</p>
        <p>Characteristic equation: \\(r^2 - 3r - 4 = (r-4)(r+1) = 0\\), so \\(r_1 = 4, r_2 = -1\\).</p>
        <p>General solution: \\(y = c_1 e^{4t} + c_2 e^{-t}\\).</p>
        <p>Applying ICs: \\(y(0) = c_1 + c_2 = 1\\) and \\(y'(0) = 4c_1 - c_2 = 0\\). Adding: \\(5c_1 = 1\\), so \\(c_1 = 1/5\\), \\(c_2 = 4/5\\).</p>
        <p>Solution: \\(y = \\frac{1}{5}e^{4t} + \\frac{4}{5}e^{-t}\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-overdamped"></div>
`,
            visualizations: [
                {
                    id: 'viz-overdamped',
                    title: 'Overdamped: Two Decaying Exponentials',
                    description: 'Two real negative roots produce a sum of decaying exponentials. Adjust the roots r\u2081 and r\u2082 (both negative for overdamping) and the initial conditions to see the solution.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 190, scale: 50
                        });

                        var r1 = -1.5, r2 = -0.4;
                        var c1 = 0.4, c2 = 0.6;

                        VizEngine.createSlider(controls, 'r\u2081', -4, -0.1, r1, 0.05, function(v) { r1 = v; draw(); });
                        VizEngine.createSlider(controls, 'r\u2082', -4, -0.1, r2, 0.05, function(v) { r2 = v; draw(); });
                        VizEngine.createSlider(controls, 'c\u2081', -1, 1, c1, 0.05, function(v) { c1 = v; draw(); });
                        VizEngine.createSlider(controls, 'c\u2082', -1, 1, c2, 0.05, function(v) { c2 = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            viz.screenText('t', viz.width - 14, viz.originY - 14, viz.colors.axis, 12);
                            viz.screenText('y', viz.originX + 8, 12, viz.colors.axis, 12);

                            var tMax = (viz.width - viz.originX) / viz.scale;

                            // Component 1
                            viz.drawFunction(function(t) { return c1 * Math.exp(r1 * t); }, 0, tMax, viz.colors.orange + '88', 1.5);
                            // Component 2
                            viz.drawFunction(function(t) { return c2 * Math.exp(r2 * t); }, 0, tMax, viz.colors.teal + '88', 1.5);
                            // Sum
                            viz.drawFunction(function(t) { return c1 * Math.exp(r1 * t) + c2 * Math.exp(r2 * t); }, 0, tMax, viz.colors.blue, 2.5);

                            // Legend
                            var lx = viz.width - 200, ly = 30;
                            ctx.fillStyle = viz.colors.orange + '88'; ctx.fillRect(lx, ly, 24, 3);
                            viz.screenText('c\u2081 e^{r\u2081t}', lx + 60, ly + 1, viz.colors.orange, 11);
                            ctx.fillStyle = viz.colors.teal + '88'; ctx.fillRect(lx, ly + 18, 24, 3);
                            viz.screenText('c\u2082 e^{r\u2082t}', lx + 60, ly + 19, viz.colors.teal, 11);
                            ctx.fillStyle = viz.colors.blue; ctx.fillRect(lx, ly + 36, 24, 3);
                            viz.screenText('y = sum', lx + 60, ly + 37, viz.colors.blue, 11);

                            viz.screenText(
                                'r\u2081 = ' + r1.toFixed(2) + ',  r\u2082 = ' + r2.toFixed(2) +
                                ',  c\u2081 = ' + c1.toFixed(2) + ',  c\u2082 = ' + c2.toFixed(2),
                                viz.width / 2, viz.height - 10, viz.colors.text, 11
                            );
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(y\'\' + y\' - 6y = 0\\) with \\(y(0) = 2\\), \\(y\'(0) = -1\\).',
                    hint: 'Factor \\(r^2 + r - 6\\). Then apply both initial conditions to find \\(c_1\\) and \\(c_2\\).',
                    solution: 'Characteristic equation: \\(r^2 + r - 6 = (r+3)(r-2) = 0\\), roots \\(r_1 = -3\\), \\(r_2 = 2\\). General solution: \\(y = c_1 e^{-3t} + c_2 e^{2t}\\). ICs: \\(c_1 + c_2 = 2\\) and \\(-3c_1 + 2c_2 = -1\\). Solving: \\(c_1 = 1\\), \\(c_2 = 1\\). Answer: \\(y = e^{-3t} + e^{2t}\\).'
                },
                {
                    question: 'For \\(y\'\' - 4y = 0\\), describe the long-run behavior. Does the solution tend to zero, infinity, or something else?',
                    hint: 'Find the roots of \\(r^2 - 4 = 0\\). Note the signs.',
                    solution: 'Roots are \\(r = \\pm 2\\). General solution: \\(y = c_1 e^{2t} + c_2 e^{-2t}\\). Unless \\(c_1 = 0\\), the \\(e^{2t}\\) term dominates and \\(y \\to \\infty\\) as \\(t \\to \\infty\\). This is an <em>unstable</em> equilibrium: one root is positive. Only the special initial condition \\(y\'(0) = -2y(0)\\) forces \\(c_1 = 0\\) and gives a decaying solution.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Complex Roots (Underdamped)
        // ================================================================
        {
            id: 'sec-complex',
            title: 'Complex Roots',
            content: `
<h2>Complex Roots (Underdamped Oscillation)</h2>

<p>When \\(\\Delta = b^2 - 4ac < 0\\), the characteristic roots are a complex conjugate pair:</p>
\\[r = \\alpha \\pm \\beta i, \\quad \\alpha = \\frac{-b}{2a}, \\quad \\beta = \\frac{\\sqrt{-\\Delta}}{2a} > 0.\\]

<p>Euler's formula links complex exponentials to trigonometric functions:</p>
\\[e^{i\\theta} = \\cos\\theta + i\\sin\\theta.\\]
<p>So \\(e^{(\\alpha + \\beta i)t} = e^{\\alpha t}(\\cos\\beta t + i\\sin\\beta t)\\). Taking real and imaginary parts gives two <em>real</em> solutions:</p>
\\[y_1 = e^{\\alpha t}\\cos\\beta t, \\quad y_2 = e^{\\alpha t}\\sin\\beta t.\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 5.3 (Complex Roots)</div>
    <div class="env-body">
        <p>If the characteristic roots are \\(\\alpha \\pm \\beta i\\) with \\(\\beta \\neq 0\\), then the general solution is</p>
        \\[y = e^{\\alpha t}(c_1 \\cos\\beta t + c_2 \\sin\\beta t).\\]
        <p>This can also be written in <em>amplitude-phase form</em>: \\(y = A e^{\\alpha t}\\cos(\\beta t - \\varphi)\\), where \\(A = \\sqrt{c_1^2 + c_2^2}\\) is the initial amplitude and \\(\\tan\\varphi = c_2/c_1\\).</p>
    </div>
</div>

<h3>Qualitative Behavior</h3>
<ul>
    <li>If \\(\\alpha < 0\\): <strong>damped oscillation</strong>. The envelope \\(\\pm A e^{\\alpha t}\\) shrinks to zero. The system oscillates but loses energy.</li>
    <li>If \\(\\alpha = 0\\): <strong>pure oscillation</strong> (simple harmonic motion). No damping; oscillates forever at frequency \\(\\beta/(2\\pi)\\) Hz.</li>
    <li>If \\(\\alpha > 0\\): <strong>growing oscillation</strong>. Amplitude grows without bound (negative damping; physically occurs in self-excited systems).</li>
</ul>

<p>The quantity \\(\\beta\\) is the <em>angular frequency</em> (rad/s) and \\(T = 2\\pi/\\beta\\) is the period of oscillation.</p>

<div class="env-block example">
    <div class="env-title">Example: IVP with Oscillation</div>
    <div class="env-body">
        <p>Solve \\(y'' + 4y' + 13y = 0\\), \\(y(0) = 1\\), \\(y'(0) = 0\\).</p>
        <p>Characteristic equation: \\(r^2 + 4r + 13 = 0\\). Roots: \\(r = (-4 \\pm \\sqrt{16-52})/2 = -2 \\pm 3i\\). So \\(\\alpha = -2\\), \\(\\beta = 3\\).</p>
        <p>General solution: \\(y = e^{-2t}(c_1\\cos 3t + c_2\\sin 3t)\\).</p>
        <p>IC 1: \\(y(0) = c_1 = 1\\). IC 2: \\(y'(0) = -2c_1 + 3c_2 = 0 \\Rightarrow c_2 = 2/3\\).</p>
        <p>Solution: \\(y = e^{-2t}(\\cos 3t + \\tfrac{2}{3}\\sin 3t)\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-underdamped"></div>
`,
            visualizations: [
                {
                    id: 'viz-underdamped',
                    title: 'Underdamped: Decaying Oscillation with Envelope',
                    description: 'Adjust \u03b1 (decay rate) and \u03b2 (angular frequency). The dashed envelope \u00b1A\u00b7e^(\u03b1t) bounds the oscillation. When \u03b1 = 0, you get pure harmonic motion.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 190, scale: 50
                        });

                        var alpha = -0.5, beta = 2.0, c1 = 1.0, c2 = 0.5;

                        VizEngine.createSlider(controls, '\u03b1', -2, 0, alpha, 0.05, function(v) { alpha = v; draw(); });
                        VizEngine.createSlider(controls, '\u03b2', 0.5, 5, beta, 0.1, function(v) { beta = v; draw(); });
                        VizEngine.createSlider(controls, 'c\u2081', -1.5, 1.5, c1, 0.1, function(v) { c1 = v; draw(); });
                        VizEngine.createSlider(controls, 'c\u2082', -1.5, 1.5, c2, 0.1, function(v) { c2 = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            viz.screenText('t', viz.width - 14, viz.originY - 14, viz.colors.axis, 12);
                            viz.screenText('y', viz.originX + 8, 12, viz.colors.axis, 12);

                            var tMax = (viz.width - viz.originX) / viz.scale;
                            var A = Math.sqrt(c1 * c1 + c2 * c2);

                            // Envelope
                            viz.drawFunction(function(t) { return  A * Math.exp(alpha * t); }, 0, tMax, viz.colors.orange + '66', 1.5, 200);
                            viz.drawFunction(function(t) { return -A * Math.exp(alpha * t); }, 0, tMax, viz.colors.orange + '66', 1.5, 200);

                            // Solution
                            viz.drawFunction(function(t) {
                                return Math.exp(alpha * t) * (c1 * Math.cos(beta * t) + c2 * Math.sin(beta * t));
                            }, 0, tMax, viz.colors.blue, 2.5, 500);

                            // Period marker
                            var T = 2 * Math.PI / beta;
                            var [sx1, sy] = viz.toScreen(0, 0);
                            var [sx2] = viz.toScreen(T, 0);
                            ctx.strokeStyle = viz.colors.teal + '77'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(sx2, viz.originY - 6); ctx.lineTo(sx2, viz.originY + 6); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('T', sx2, viz.originY + 16, viz.colors.teal, 11);

                            viz.screenText(
                                '\u03b1 = ' + alpha.toFixed(2) + ',  \u03b2 = ' + beta.toFixed(1) +
                                ',  T = ' + T.toFixed(2) + ',  A = ' + A.toFixed(2),
                                viz.width / 2, viz.height - 10, viz.colors.text, 11
                            );
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(y\'\' + 9y = 0\\), \\(y(0) = 2\\), \\(y\'(0) = -6\\). Write the answer in amplitude-phase form.',
                    hint: 'Characteristic equation has purely imaginary roots. Find the amplitude \\(A\\) and phase \\(\\varphi\\).',
                    solution: 'Roots: \\(r = \\pm 3i\\) (\\(\\alpha=0\\), \\(\\beta=3\\)). General: \\(y = c_1\\cos 3t + c_2\\sin 3t\\). ICs: \\(c_1 = 2\\), \\(3c_2 = -6 \\Rightarrow c_2 = -2\\). Amplitude: \\(A = \\sqrt{4+4} = 2\\sqrt{2}\\). Phase: \\(\\varphi = \\arctan(-2/2) = -\\pi/4\\). Answer: \\(y = 2\\sqrt{2}\\cos(3t + \\pi/4)\\).'
                },
                {
                    question: 'For a damped oscillation \\(y = e^{-t}(3\\cos 2t + 4\\sin 2t)\\), find: (a) the amplitude at \\(t=0\\), (b) the time for the amplitude envelope to reach \\(1/e\\) of its initial value.',
                    hint: 'The amplitude envelope is \\(A e^{\\alpha t}\\) where \\(A = \\sqrt{c_1^2 + c_2^2}\\) and \\(\\alpha = -1\\).',
                    solution: '(a) \\(A = \\sqrt{9+16} = 5\\). (b) The envelope is \\(5e^{-t}\\). It reaches \\(5/e\\) when \\(e^{-t} = 1/e\\), i.e., \\(t = 1\\) second.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Repeated Roots (Critically Damped)
        // ================================================================
        {
            id: 'sec-repeated',
            title: 'Repeated Roots',
            content: `
<h2>Repeated Roots (Critically Damped)</h2>

<p>When \\(\\Delta = b^2 - 4ac = 0\\), the characteristic equation has a single repeated root:</p>
\\[r_1 = r_2 = r = \\frac{-b}{2a}.\\]
<p>We obtain only one exponential solution \\(y_1 = e^{rt}\\) from the characteristic equation. A second independent solution must be found by <em>reduction of order</em>.</p>

<h3>Finding the Second Solution by Reduction of Order</h3>
<p>Set \\(y_2 = v(t) e^{rt}\\) for an unknown function \\(v(t)\\). Substituting into \\(ay'' + by' + cy = 0\\) and using \\(r = -b/(2a)\\), \\(ar^2 + br + c = 0\\), and \\(2ar + b = 0\\), one finds that \\(v'' = 0\\), so \\(v = c_1 + c_2 t\\). Taking \\(v = t\\) gives the second solution \\(y_2 = te^{rt}\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 5.4 (Repeated Root)</div>
    <div class="env-body">
        <p>If \\(\\Delta = 0\\) and \\(r = -b/(2a)\\), then \\(y_1 = e^{rt}\\) and \\(y_2 = te^{rt}\\) are linearly independent solutions and the general solution is</p>
        \\[y = (c_1 + c_2 t)e^{rt}.\\]
    </div>
</div>

<p><em>Linear independence:</em> The Wronskian \\(W = e^{rt} \\cdot (e^{rt} + rte^{rt}) - re^{rt} \\cdot te^{rt} = e^{2rt} \\neq 0\\). \\(\\checkmark\\)</p>

<h3>Behavior</h3>
<p>In the spring-mass context, critical damping occurs when \\(b^2 = 4mk\\) exactly. This gives the <em>fastest return to equilibrium without oscillation</em>. The factor \\(t\\) in \\(te^{rt}\\) can briefly allow the solution to grow before the exponential decay dominates, but ultimately \\(y \\to 0\\) as \\(te^{rt} \\to 0\\) (since \\(r < 0\\)).</p>

<div class="env-block example">
    <div class="env-title">Example</div>
    <div class="env-body">
        <p>Solve \\(y'' + 6y' + 9y = 0\\), \\(y(0) = 2\\), \\(y'(0) = -3\\).</p>
        <p>Characteristic equation: \\(r^2 + 6r + 9 = (r+3)^2 = 0\\), so \\(r = -3\\) (repeated).</p>
        <p>General solution: \\(y = (c_1 + c_2 t)e^{-3t}\\).</p>
        <p>IC 1: \\(y(0) = c_1 = 2\\). IC 2: \\(y'(0) = c_2 - 3c_1 = -3 \\Rightarrow c_2 = 3\\).</p>
        <p>Solution: \\(y = (2 + 3t)e^{-3t}\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-critically-damped"></div>
`,
            visualizations: [
                {
                    id: 'viz-critically-damped',
                    title: 'Critically Damped: Fastest Non-Oscillatory Decay',
                    description: 'The critically damped solution (c\u2081 + c\u2082t)e^{rt} with r < 0. Compare with slightly over- and underdamped cases.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 190, scale: 50
                        });

                        var r = -1.0, c1 = 1.5, c2 = 1.0;

                        VizEngine.createSlider(controls, 'r', -3, -0.1, r, 0.05, function(v) { r = v; draw(); });
                        VizEngine.createSlider(controls, 'c\u2081', -1.5, 1.5, c1, 0.1, function(v) { c1 = v; draw(); });
                        VizEngine.createSlider(controls, 'c\u2082', -3, 3, c2, 0.1, function(v) { c2 = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            viz.screenText('t', viz.width - 14, viz.originY - 14, viz.colors.axis, 12);
                            viz.screenText('y', viz.originX + 8, 12, viz.colors.axis, 12);

                            var tMax = (viz.width - viz.originX) / viz.scale;

                            // Critically damped: (c1 + c2*t)*e^{rt}
                            viz.drawFunction(function(t) {
                                return (c1 + c2 * t) * Math.exp(r * t);
                            }, 0, tMax, viz.colors.green, 2.5);

                            // Slightly overdamped (r1 = r-eps, r2 = r+eps)
                            var eps = 0.3;
                            var r1 = r - eps, r2 = r + eps;
                            var c1o = (c1 * r2 - c2) / (r2 - r1) || 0.5;
                            var c2o = (c2 - c1 * r1) / (r2 - r1) || 0.5;
                            viz.drawFunction(function(t) {
                                return c1o * Math.exp(r1 * t) + c2o * Math.exp(r2 * t);
                            }, 0, tMax, viz.colors.orange + 'aa', 1.5);

                            // Slightly underdamped (alpha = r, beta = eps)
                            var phi = Math.atan2(c2 - r * c1, c1 * Math.abs(r));
                            viz.drawFunction(function(t) {
                                return Math.exp(r * t) * (c1 * Math.cos(eps * t) + ((c2 - r * c1) / eps) * Math.sin(eps * t));
                            }, 0, tMax, viz.colors.blue + 'aa', 1.5);

                            // Legend
                            var ctx = viz.ctx;
                            var lx = viz.width - 210, ly = 30;
                            ctx.fillStyle = viz.colors.green; ctx.fillRect(lx, ly, 24, 3);
                            viz.screenText('critically damped', lx + 100, ly + 1, viz.colors.green, 11);
                            ctx.fillStyle = viz.colors.orange + 'aa'; ctx.fillRect(lx, ly + 18, 24, 3);
                            viz.screenText('overdamped', lx + 100, ly + 19, viz.colors.orange, 11);
                            ctx.fillStyle = viz.colors.blue + 'aa'; ctx.fillRect(lx, ly + 36, 24, 3);
                            viz.screenText('underdamped', lx + 100, ly + 37, viz.colors.blue, 11);

                            viz.screenText(
                                'r = ' + r.toFixed(2) + ',  c\u2081 = ' + c1.toFixed(1) + ',  c\u2082 = ' + c2.toFixed(1),
                                viz.width / 2, viz.height - 10, viz.colors.text, 11
                            );
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(y\'\' - 4y\' + 4y = 0\\), \\(y(0) = 3\\), \\(y\'(0) = 1\\).',
                    hint: 'Factor \\(r^2 - 4r + 4\\) as a perfect square.',
                    solution: '\\((r-2)^2 = 0\\), so \\(r = 2\\) (repeated). General: \\(y = (c_1 + c_2 t)e^{2t}\\). ICs: \\(c_1 = 3\\) and \\(c_2 + 2c_1 = 1 \\Rightarrow c_2 = 1 - 6 = -5\\). Answer: \\(y = (3 - 5t)e^{2t}\\). Note that since \\(r = 2 > 0\\), this solution grows without bound.'
                },
                {
                    question: 'Show that \\(y = (c_1 + c_2 t)e^{rt}\\) satisfies \\(y\'\' - 2ry\' + r^2 y = 0\\) for any \\(c_1, c_2\\).',
                    hint: 'Compute \\(y\'\\) and \\(y\'\'\\) using the product rule. Substitute and simplify.',
                    solution: '\\(y\' = c_2 e^{rt} + r(c_1+c_2 t)e^{rt} = (c_2 + rc_1 + rc_2 t)e^{rt}\\). \\(y\'\' = (rc_2 + r(c_2 + rc_1 + rc_2 t))e^{rt} = (2rc_2 + r^2 c_1 + r^2 c_2 t)e^{rt}\\). Then \\(y\'\' - 2ry\' + r^2 y = [(2rc_2 + r^2 c_1 + r^2 c_2 t) - 2r(c_2 + rc_1 + rc_2 t) + r^2(c_1+c_2 t)]e^{rt} = 0\\). \\(\\checkmark\\)'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Spring-Mass Systems
        // ================================================================
        {
            id: 'sec-spring-mass',
            title: 'Spring-Mass Systems',
            content: `
<h2>Spring-Mass Systems</h2>

<p>A mass \\(m > 0\\) attached to a spring with stiffness \\(k > 0\\) and dashpot with damping coefficient \\(b \\geq 0\\) satisfies Newton's second law:</p>
\\[m x'' = -kx - bx' \\quad \\Longrightarrow \\quad mx'' + bx' + kx = 0.\\]
<p>Here \\(x(t)\\) is displacement from equilibrium, \\(-kx\\) is the restoring force (Hooke's law), and \\(-bx'\\) is the damping force (proportional to velocity).</p>

<h3>The Characteristic Equation</h3>
<p>The characteristic equation is \\(mr^2 + br + k = 0\\), with discriminant \\(\\Delta = b^2 - 4mk\\).</p>

<div class="env-block definition">
    <div class="env-title">Damping Regimes</div>
    <div class="env-body">
        <ul>
            <li><strong>Overdamped</strong> (\\(b^2 > 4mk\\)): Two negative real roots. Returns to equilibrium without oscillation, but slowly.</li>
            <li><strong>Critically damped</strong> (\\(b^2 = 4mk\\)): Repeated negative root \\(r = -b/(2m)\\). Returns fastest without oscillation.</li>
            <li><strong>Underdamped</strong> (\\(b^2 < 4mk\\)): Complex roots \\(\\alpha \\pm \\beta i\\), \\(\\alpha = -b/(2m) < 0\\). Decaying oscillation.</li>
            <li><strong>Undamped</strong> (\\(b = 0\\)): Purely imaginary roots \\(\\pm \\omega_0 i\\) where \\(\\omega_0 = \\sqrt{k/m}\\) is the <em>natural frequency</em>. Perpetual oscillation.</li>
        </ul>
    </div>
</div>

<h3>Natural Frequency and the Damping Ratio</h3>
<p>Divide through by \\(m\\):</p>
\\[x'' + 2\\zeta\\omega_0 x' + \\omega_0^2 x = 0, \\quad \\omega_0 = \\sqrt{\\frac{k}{m}}, \\quad \\zeta = \\frac{b}{2\\sqrt{mk}}.\\]
<p>The <em>damping ratio</em> \\(\\zeta\\) is dimensionless and classifies behavior: \\(\\zeta > 1\\) (overdamped), \\(\\zeta = 1\\) (critically damped), \\(0 < \\zeta < 1\\) (underdamped), \\(\\zeta = 0\\) (undamped).</p>

<p>In the underdamped case, the <em>damped natural frequency</em> is \\(\\omega_d = \\omega_0\\sqrt{1-\\zeta^2}\\), the actual oscillation frequency.</p>

<div class="env-block example">
    <div class="env-title">A Mechanical System</div>
    <div class="env-body">
        <p>A 1 kg mass on a spring with \\(k = 9\\) N/m, damping \\(b = 2\\) Ns/m. Classify the system.</p>
        <p>\\(\\omega_0 = \\sqrt{9/1} = 3\\) rad/s. \\(\\zeta = 2/(2\\sqrt{1 \\cdot 9}) = 2/6 = 1/3 < 1\\). Underdamped.</p>
        <p>Characteristic roots: \\(r^2 + 2r + 9 = 0 \\Rightarrow r = -1 \\pm 2\\sqrt{2}i\\). Damped frequency: \\(\\omega_d = 3\\sqrt{1 - 1/9} = 3 \\cdot 2\\sqrt{2}/3 = 2\\sqrt{2}\\) rad/s.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-damping-regimes"></div>
<div class="viz-placeholder" data-viz="viz-spring-mass-animated"></div>
`,
            visualizations: [
                {
                    id: 'viz-damping-regimes',
                    title: 'All Three Regimes Side by Side',
                    description: 'Adjust the damping ratio \u03b6. Watch how the solution transitions between underdamped (\u03b6 < 1), critically damped (\u03b6 = 1), and overdamped (\u03b6 > 1). The natural frequency \u03c9\u2080 is fixed.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 280, scale: 55
                        });

                        var zeta = 0.3, omega0 = 2.0;

                        VizEngine.createSlider(controls, '\u03b6 (damping ratio)', 0, 2.5, zeta, 0.02, function(v) { zeta = v; draw(); });
                        VizEngine.createSlider(controls, '\u03c9\u2080 (natural freq)', 0.5, 4, omega0, 0.1, function(v) { omega0 = v; draw(); });

                        function solve(zeta, omega0, t) {
                            var alpha = -zeta * omega0;
                            var disc = zeta * zeta - 1;
                            if (zeta > 1 + 1e-6) {
                                // Overdamped
                                var beta = omega0 * Math.sqrt(disc);
                                var r1 = alpha + beta, r2 = alpha - beta;
                                // x(0)=1, x'(0)=0: c1+c2=1, r1*c1+r2*c2=0
                                var c2 = -r1 / (r2 - r1), c1 = 1 - c2;
                                return c1 * Math.exp(r1 * t) + c2 * Math.exp(r2 * t);
                            } else if (Math.abs(zeta - 1) < 1e-6) {
                                // Critically damped
                                var r = alpha;
                                // x(0)=1, x'(0)=0: c1=1, c2 + r*c1=0 => c2 = -r
                                return (1 - r * t) * Math.exp(r * t);
                            } else {
                                // Underdamped
                                var omegaD = omega0 * Math.sqrt(1 - zeta * zeta);
                                var c1 = 1, c2 = -alpha / omegaD;
                                return Math.exp(alpha * t) * (c1 * Math.cos(omegaD * t) + c2 * Math.sin(omegaD * t));
                            }
                        }

                        function caseColor(zeta) {
                            if (zeta > 1 + 1e-6) return viz.colors.orange;
                            if (Math.abs(zeta - 1) < 1e-6) return viz.colors.green;
                            return viz.colors.blue;
                        }

                        function caseText(zeta) {
                            if (zeta > 1 + 1e-6) return 'Overdamped (\u03b6 > 1)';
                            if (Math.abs(zeta - 1) < 1e-6) return 'Critically Damped (\u03b6 = 1)';
                            return 'Underdamped (\u03b6 < 1)';
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            viz.screenText('t', viz.width - 14, viz.originY - 14, viz.colors.axis, 12);
                            viz.screenText('x', viz.originX + 8, 12, viz.colors.axis, 12);

                            var tMax = (viz.width - viz.originX) / viz.scale;

                            // Draw all three cases semi-transparently
                            var cases = [
                                { z: 2.0, color: viz.colors.orange + '55' },
                                { z: 1.0, color: viz.colors.green + '55' },
                                { z: 0.2, color: viz.colors.blue + '55' }
                            ];
                            cases.forEach(function(c) {
                                viz.drawFunction(function(t) { return solve(c.z, omega0, t); }, 0, tMax, c.color, 1.5, 400);
                            });

                            // Current zeta
                            var color = caseColor(zeta);
                            viz.drawFunction(function(t) { return solve(zeta, omega0, t); }, 0, tMax, color, 3, 600);

                            // Label
                            viz.screenText(caseText(zeta), viz.width / 2, 18, color, 13);
                            viz.screenText(
                                '\u03b6 = ' + zeta.toFixed(2) + ',  \u03c9\u2080 = ' + omega0.toFixed(1) +
                                (zeta < 1 - 1e-6 ? ',  \u03c9\u1d48 = ' + (omega0 * Math.sqrt(Math.max(0, 1 - zeta * zeta))).toFixed(2) : ''),
                                viz.width / 2, 36, viz.colors.text, 11
                            );
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-spring-mass-animated',
                    title: 'Animated Spring-Mass with Phase Portrait',
                    description: 'Live animation of a spring-mass system. Left panel: the mass oscillating. Right panel: phase portrait (position vs velocity). Adjust damping ratio and initial displacement.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 0, originY: 0, scale: 1
                        });

                        var zeta = 0.2, omega0 = 2.0;
                        var x0 = 1.5, animTime = 0;
                        var trail = [];
                        var running = true;

                        VizEngine.createSlider(controls, '\u03b6', 0, 1.5, zeta, 0.02, function(v) { zeta = v; trail = []; animTime = 0; });
                        VizEngine.createSlider(controls, '\u03c9\u2080', 0.5, 4, omega0, 0.1, function(v) { omega0 = v; trail = []; animTime = 0; });
                        VizEngine.createSlider(controls, 'x\u2080', 0.5, 2.5, x0, 0.1, function(v) { x0 = v; trail = []; animTime = 0; });
                        VizEngine.createButton(controls, 'Reset', function() { animTime = 0; trail = []; });

                        function getState(t) {
                            var alpha = -zeta * omega0;
                            if (zeta > 1 + 1e-6) {
                                var beta = omega0 * Math.sqrt(zeta * zeta - 1);
                                var r1 = alpha + beta, r2 = alpha - beta;
                                var c2 = -r1 * x0 / (r2 - r1), c1 = x0 - c2;
                                var x = c1 * Math.exp(r1 * t) + c2 * Math.exp(r2 * t);
                                var v = c1 * r1 * Math.exp(r1 * t) + c2 * r2 * Math.exp(r2 * t);
                                return { x: x, v: v };
                            } else if (Math.abs(zeta - 1) < 1e-6) {
                                var r = alpha;
                                var c1 = x0, c2 = -r * x0;
                                var x = (c1 + c2 * t) * Math.exp(r * t);
                                var v = (c2 + r * (c1 + c2 * t)) * Math.exp(r * t);
                                return { x: x, v: v };
                            } else {
                                var omegaD = omega0 * Math.sqrt(1 - zeta * zeta);
                                var c1 = x0, c2 = -alpha * x0 / omegaD;
                                var x = Math.exp(alpha * t) * (c1 * Math.cos(omegaD * t) + c2 * Math.sin(omegaD * t));
                                var v = alpha * x + Math.exp(alpha * t) * (-c1 * omegaD * Math.sin(omegaD * t) + c2 * omegaD * Math.cos(omegaD * t));
                                return { x: x, v: v };
                            }
                        }

                        var panelW = viz.width / 2;

                        viz.animate(function(ts) {
                            if (!running) return;
                            animTime += 0.016;
                            var state = getState(animTime);
                            trail.push({ x: state.x, v: state.v });
                            if (trail.length > 300) trail.shift();

                            viz.clear();
                            var ctx = viz.ctx;

                            // ---- Left panel: spring-mass ----
                            // Ceiling
                            ctx.fillStyle = viz.colors.axis;
                            ctx.fillRect(0, 0, panelW, 8);
                            for (var i = 0; i < panelW; i += 12) {
                                ctx.beginPath(); ctx.moveTo(i, 8); ctx.lineTo(i - 8, 18);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 1; ctx.stroke();
                            }

                            // Spring (zigzag)
                            var cx = panelW / 2;
                            var equilibriumY = 160;
                            var massY = equilibriumY + state.x * 50;
                            var springTop = 20, springBot = massY - 20;
                            var nCoils = 8;
                            var coilW = 18;
                            ctx.beginPath();
                            ctx.moveTo(cx, springTop);
                            for (var c = 0; c <= nCoils; c++) {
                                var sy = springTop + (springBot - springTop) * c / nCoils;
                                var sx = cx + (c % 2 === 0 ? coilW : -coilW);
                                ctx.lineTo(sx, sy);
                            }
                            ctx.lineTo(cx, springBot);
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2; ctx.stroke();

                            // Mass block
                            var mW = 50, mH = 30;
                            ctx.fillStyle = viz.colors.blue + '99';
                            ctx.fillRect(cx - mW/2, massY - mH/2, mW, mH);
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.strokeRect(cx - mW/2, massY - mH/2, mW, mH);
                            viz.screenText('m', cx, massY, viz.colors.white, 13);

                            // Equilibrium marker
                            ctx.strokeStyle = viz.colors.text + '55'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(20, equilibriumY); ctx.lineTo(panelW - 10, equilibriumY); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('x=0', 30, equilibriumY - 8, viz.colors.text + '77', 10);

                            // Displacement indicator
                            if (Math.abs(state.x) > 0.02) {
                                var arrowX = cx + mW / 2 + 10;
                                ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.moveTo(arrowX, equilibriumY); ctx.lineTo(arrowX, massY); ctx.stroke();
                                viz.screenText('x=' + state.x.toFixed(2), arrowX + 20, (equilibriumY + massY) / 2, viz.colors.orange, 10);
                            }

                            // Panel label
                            viz.screenText('Spring-Mass', panelW / 2, viz.height - 10, viz.colors.text, 11);

                            // Divider
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(panelW, 0); ctx.lineTo(panelW, viz.height); ctx.stroke();

                            // ---- Right panel: phase portrait ----
                            var phaseOriginX = panelW + panelW / 2;
                            var phaseOriginY = viz.height / 2;
                            var scaleX = panelW / (2 * x0 * 1.4);
                            var scaleY = panelW / (2 * x0 * omega0 * 2);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(panelW + 10, phaseOriginY); ctx.lineTo(viz.width - 10, phaseOriginY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(phaseOriginX, 20); ctx.lineTo(phaseOriginX, viz.height - 20); ctx.stroke();
                            viz.screenText('x', viz.width - 18, phaseOriginY - 14, viz.colors.axis, 11);
                            viz.screenText('x\'', phaseOriginX + 6, 24, viz.colors.axis, 11);
                            viz.screenText('Phase Portrait', phaseOriginX, viz.height - 10, viz.colors.text, 11);

                            // Trail
                            if (trail.length > 1) {
                                ctx.beginPath();
                                trail.forEach(function(pt, i) {
                                    var px = phaseOriginX + pt.x * scaleX;
                                    var py = phaseOriginY - pt.v * scaleY;
                                    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                                });
                                ctx.strokeStyle = viz.colors.purple + 'bb'; ctx.lineWidth = 1.5; ctx.stroke();
                            }

                            // Current point
                            var cpx = phaseOriginX + state.x * scaleX;
                            var cpy = phaseOriginY - state.v * scaleY;
                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath(); ctx.arc(cpx, cpy, 5, 0, Math.PI * 2); ctx.fill();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A 4 kg mass is attached to a spring with \\(k = 36\\) N/m and a dashpot with \\(b = 12\\) Ns/m. Classify the damping and find the general solution.',
                    hint: 'Compute \\(b^2 - 4mk\\) to classify, then solve the characteristic equation.',
                    solution: '\\(b^2 - 4mk = 144 - 576 = -432 < 0\\). Underdamped. Characteristic equation: \\(4r^2 + 12r + 36 = 0\\), or \\(r^2 + 3r + 9 = 0\\). Roots: \\(r = (-3 \\pm \\sqrt{9-36})/2 = -3/2 \\pm (3\\sqrt{3}/2)i\\). General solution: \\(x = e^{-3t/2}(c_1\\cos(3\\sqrt{3}t/2) + c_2\\sin(3\\sqrt{3}t/2))\\).'
                },
                {
                    question: 'What value of damping \\(b\\) makes a system with \\(m = 1\\) kg, \\(k = 16\\) N/m critically damped? What is the natural frequency?',
                    hint: 'Set \\(b^2 = 4mk\\) for critical damping.',
                    solution: 'Critical: \\(b^2 = 4(1)(16) = 64\\), so \\(b = 8\\) Ns/m. Natural frequency: \\(\\omega_0 = \\sqrt{k/m} = \\sqrt{16} = 4\\) rad/s (\\(\\approx 0.64\\) Hz).'
                },
                {
                    question: 'In an undamped spring-mass system (\\(b = 0\\)), the solution is \\(x = c_1\\cos\\omega_0 t + c_2\\sin\\omega_0 t\\). Show that the total mechanical energy \\(E = \\frac{1}{2}m(x\')^2 + \\frac{1}{2}kx^2\\) is constant.',
                    hint: 'Compute \\(E(t)\\) by substituting the solution. Use \\(\\omega_0^2 = k/m\\).',
                    solution: '\\(x\' = \\omega_0(-c_1\\sin\\omega_0 t + c_2\\cos\\omega_0 t)\\). Then \\(\\frac{1}{2}m(x\')^2 = \\frac{1}{2}m\\omega_0^2(c_1^2\\sin^2\\omega_0 t - 2c_1c_2\\sin\\omega_0 t\\cos\\omega_0 t + c_2^2\\cos^2\\omega_0 t)\\). Since \\(m\\omega_0^2 = k\\): \\(\\frac{1}{2}kx^2 = \\frac{1}{2}k(c_1^2\\cos^2\\omega_0 t + 2c_1c_2\\cos\\omega_0 t\\sin\\omega_0 t + c_2^2\\sin^2\\omega_0 t)\\). Adding: \\(E = \\frac{1}{2}k(c_1^2+c_2^2)\\) = constant. \\(\\checkmark\\)'
                }
            ]
        },

        // ================================================================
        // SECTION 7: The Tacoma Narrows and Resonance
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'The Tacoma Narrows and Resonance',
            content: `
<h2>The Tacoma Narrows and Resonance</h2>

<div class="env-block intuition">
    <div class="env-title">A Bridge Collapses</div>
    <div class="env-body">
        <p>On November 7, 1940, the Tacoma Narrows suspension bridge in Washington State began oscillating violently in a 40 mph wind and collapsed within hours. The common explanation -- that wind drove the bridge at its natural frequency (resonance) -- is a useful, if imprecise, caricature of the actual aerodynamic flutter mechanism. Nevertheless, the mathematical concept of resonance is real, consequential, and worth understanding precisely.</p>
    </div>
</div>

<h3>From Homogeneous to Forced Oscillation</h3>
<p>Add a periodic forcing term to the spring-mass equation:</p>
\\[mx'' + bx' + kx = F_0 \\cos \\omega t.\\]
<p>The right side is an external periodic force of frequency \\(\\omega\\) (the <em>forcing frequency</em>). For the undamped case (\\(b = 0\\)) with \\(\\omega \\neq \\omega_0\\), the particular solution is</p>
\\[x_p = \\frac{F_0/m}{\\omega_0^2 - \\omega^2}\\cos\\omega t.\\]
<p>The general solution is \\(x = c_1\\cos\\omega_0 t + c_2\\sin\\omega_0 t + x_p\\). The amplitude of the forced response is \\(|F_0/m|/|\\omega_0^2 - \\omega^2|\\), which <strong>grows without bound</strong> as \\(\\omega \\to \\omega_0\\).</p>

<h3>Pure Resonance</h3>
<p>When \\(\\omega = \\omega_0\\) (undamped), the particular solution must use the <em>resonance ansatz</em> \\(x_p = t(A\\cos\\omega_0 t + B\\sin\\omega_0 t)\\). One finds:</p>
\\[x_p = \\frac{F_0}{2m\\omega_0} t\\sin\\omega_0 t.\\]
<p>The factor \\(t\\) causes the amplitude to grow linearly without bound. This is <em>pure resonance</em>: unbounded response to a bounded forcing.</p>

<div class="env-block remark">
    <div class="env-title">Damping Prevents Pure Resonance</div>
    <div class="env-body">
        <p>Any positive damping (\\(b > 0\\)) prevents the resonance amplitude from becoming truly infinite. Instead, the steady-state amplitude reaches a maximum at the <em>resonance frequency</em> \\(\\omega_r = \\omega_0\\sqrt{1 - 2\\zeta^2}\\) (for \\(\\zeta < 1/\\sqrt{2}\\)). The peak amplitude is \\(F_0/(k \\cdot 2\\zeta\\sqrt{1-\\zeta^2})\\), which diverges as \\(\\zeta \\to 0\\). Damping is your friend in resonance-prone structures.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-root-locus"></div>
`,
            visualizations: [
                {
                    id: 'viz-root-locus',
                    title: 'Root Locus: How Roots Move as Damping Varies',
                    description: 'As the damping coefficient b increases from 0, the complex conjugate roots merge on the real axis (critical damping) then split along it (overdamped). Watch the trajectory in the complex plane.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 340, originY: 200, scale: 55
                        });

                        var m = 1.0, k = 4.0;
                        var bVal = 0.5;
                        var animating = false;
                        var animDir = 1;
                        var animB = 0;

                        VizEngine.createSlider(controls, 'b (damping)', 0, 6, bVal, 0.05, function(v) { bVal = v; animating = false; draw(bVal); });
                        VizEngine.createButton(controls, 'Animate', function() { animating = !animating; animB = 0; if (animating) animLoop(); });

                        function animLoop() {
                            if (!animating) return;
                            animB += 0.03;
                            if (animB > 6) animB = 0;
                            draw(animB);
                            requestAnimationFrame(animLoop);
                        }

                        function getLocusPath(bMax, steps) {
                            var path = [];
                            for (var i = 0; i <= steps; i++) {
                                var b = bMax * i / steps;
                                var disc = b * b - 4 * m * k;
                                if (disc < 0) {
                                    var re = -b / (2 * m);
                                    var im = Math.sqrt(-disc) / (2 * m);
                                    path.push({ re: re, im: im, b: b });
                                } else {
                                    var s = Math.sqrt(disc);
                                    path.push({ re: (-b + s) / (2 * m), im: 0, b: b });
                                }
                            }
                            return path;
                        }

                        function draw(b) {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            viz.screenText('Re', viz.width - 18, viz.originY - 14, viz.colors.axis, 12);
                            viz.screenText('Im', viz.originX + 8, 12, viz.colors.axis, 12);

                            // Stability shading
                            ctx.fillStyle = viz.colors.red + '22';
                            ctx.fillRect(viz.originX, 0, viz.width - viz.originX, viz.height);
                            ctx.fillStyle = viz.colors.green + '11';
                            ctx.fillRect(0, 0, viz.originX, viz.height);

                            // Draw locus path (upper half)
                            var path = getLocusPath(6, 200);
                            ctx.beginPath();
                            path.forEach(function(pt, i) {
                                var [sx, sy] = viz.toScreen(pt.re, pt.im);
                                i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                            });
                            ctx.strokeStyle = viz.colors.purple + '66'; ctx.lineWidth = 2; ctx.stroke();

                            // Lower path (mirror)
                            ctx.beginPath();
                            path.forEach(function(pt, i) {
                                var [sx, sy] = viz.toScreen(pt.re, -pt.im);
                                i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                            });
                            ctx.strokeStyle = viz.colors.purple + '66'; ctx.lineWidth = 2; ctx.stroke();

                            // Current roots
                            var disc = b * b - 4 * m * k;
                            var critB = 2 * Math.sqrt(m * k);

                            if (disc < -1e-10) {
                                var re = -b / (2 * m);
                                var im = Math.sqrt(-disc) / (2 * m);
                                viz.drawPoint(re, im, viz.colors.blue, '', 7);
                                viz.drawPoint(re, -im, viz.colors.orange, '', 7);
                                viz.screenText('\u03b1+\u03b2i = ' + re.toFixed(2) + '+' + im.toFixed(2) + 'i', viz.width / 2, viz.height - 26, viz.colors.blue, 11);
                                viz.screenText('Underdamped (b < ' + critB.toFixed(1) + ')', viz.width / 2, 18, viz.colors.blue, 13);
                            } else if (Math.abs(disc) <= 1e-10) {
                                var r = -b / (2 * m);
                                viz.drawPoint(r, 0, viz.colors.green, '', 9);
                                viz.screenText('r = ' + r.toFixed(2) + ' (repeated)', viz.width / 2, viz.height - 26, viz.colors.green, 11);
                                viz.screenText('Critically Damped (b = ' + critB.toFixed(1) + ')', viz.width / 2, 18, viz.colors.green, 13);
                            } else {
                                var s2 = Math.sqrt(disc);
                                var r1 = (-b + s2) / (2 * m), r2 = (-b - s2) / (2 * m);
                                viz.drawPoint(r1, 0, viz.colors.orange, '', 7);
                                viz.drawPoint(r2, 0, viz.colors.orange, '', 7);
                                viz.screenText('r\u2081 = ' + r1.toFixed(2) + ',  r\u2082 = ' + r2.toFixed(2), viz.width / 2, viz.height - 26, viz.colors.orange, 11);
                                viz.screenText('Overdamped (b > ' + critB.toFixed(1) + ')', viz.width / 2, 18, viz.colors.orange, 13);
                            }

                            viz.screenText('m = ' + m.toFixed(1) + ',  k = ' + k.toFixed(1) + ',  b = ' + b.toFixed(2), viz.width / 2, 36, viz.colors.text, 11);
                        }

                        VizEngine.createSlider(controls, 'k', 1, 9, k, 0.5, function(v) { k = v; draw(bVal); });
                        draw(bVal);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(x\'\' + \\omega_0^2 x = \\cos\\omega t\\) with \\(\\omega \\neq \\omega_0\\), verify that \\(x_p = \\frac{\\cos\\omega t}{\\omega_0^2 - \\omega^2}\\) is a particular solution.',
                    hint: 'Compute \\(x_p\'\' + \\omega_0^2 x_p\\) and check that it equals \\(\\cos\\omega t\\).',
                    solution: '\\(x_p = (\\omega_0^2 - \\omega^2)^{-1}\\cos\\omega t\\). Then \\(x_p\'\' = -\\omega^2(\\omega_0^2 - \\omega^2)^{-1}\\cos\\omega t\\). So \\(x_p\'\' + \\omega_0^2 x_p = [(-\\omega^2 + \\omega_0^2)/(\\omega_0^2-\\omega^2)]\\cos\\omega t = \\cos\\omega t\\). \\(\\checkmark\\)'
                },
                {
                    question: 'At resonance (\\(\\omega = \\omega_0\\)), show that \\(x_p = \\frac{t}{2\\omega_0}\\sin\\omega_0 t\\) satisfies \\(x\'\' + \\omega_0^2 x = \\cos\\omega_0 t\\).',
                    hint: 'Use the product rule twice to compute \\(x_p\'\'\\). Several terms will cancel.',
                    solution: '\\(x_p = \\frac{t}{2\\omega_0}\\sin\\omega_0 t\\). \\(x_p\' = \\frac{1}{2\\omega_0}\\sin\\omega_0 t + \\frac{t}{2}\\cos\\omega_0 t\\). \\(x_p\'\' = \\cos\\omega_0 t - \\frac{\\omega_0 t}{2}\\sin\\omega_0 t\\). Then \\(x_p\'\' + \\omega_0^2 x_p = \\cos\\omega_0 t - \\frac{\\omega_0 t}{2}\\sin\\omega_0 t + \\frac{\\omega_0^2 t}{2\\omega_0}\\sin\\omega_0 t = \\cos\\omega_0 t\\). \\(\\checkmark\\)'
                },
                {
                    question: 'A lightly damped system (\\(\\zeta = 0.05\\)) has natural frequency \\(\\omega_0 = 10\\) rad/s. Estimate the peak steady-state amplitude when driven at resonance by a force \\(F_0 = 1\\) N on a mass \\(m = 1\\) kg.',
                    hint: 'The resonance amplitude formula for the damped case is \\(F_0/(k \\cdot 2\\zeta\\sqrt{1-\\zeta^2})\\). Since \\(k = m\\omega_0^2\\), substitute numerical values.',
                    solution: '\\(k = 1 \\cdot 100 = 100\\) N/m. Amplitude \\(\\approx F_0/(k \\cdot 2\\zeta) = 1/(100 \\cdot 0.1) = 0.1\\) m (using \\(\\sqrt{1-\\zeta^2} \\approx 1\\) for small \\(\\zeta\\)). The quality factor \\(Q = 1/(2\\zeta) = 10\\), so resonance amplifies the static deflection \\(F_0/k = 0.01\\) m by a factor of 10.'
                },
                {
                    question: 'Find the general solution to \\(y\'\' + 4y\' + 4y = 0\\) and explain why it cannot oscillate for any initial conditions.',
                    hint: 'Compute the discriminant. What kind of root do you get? What does that imply about the form of the solution?',
                    solution: 'Characteristic equation: \\((r+2)^2 = 0\\), so \\(r = -2\\) (repeated). General solution: \\(y = (c_1 + c_2 t)e^{-2t}\\). This is a polynomial times a decaying exponential. Since there is no \\(\\cos\\) or \\(\\sin\\) factor, the solution cannot oscillate. It either decays monotonically or has at most one zero crossing (where \\(c_1 + c_2 t = 0\\)), after which it tends to zero from one side.'
                }
            ]
        }
    ]
});
