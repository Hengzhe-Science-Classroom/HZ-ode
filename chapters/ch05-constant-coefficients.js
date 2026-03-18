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
            title: 'Motivation',
            content: `
<h2>Why Constant Coefficients?</h2>

<div class="env-block intuition">
    <div class="env-title">The Physicist's Favorite ODE</div>
    <div class="env-body">
        <p>Attach a mass to a spring, pull it, and let go. The displacement \\(x(t)\\) satisfies</p>
        \\[m\\,x'' + b\\,x' + k\\,x = 0,\\]
        <p>where \\(m\\) is mass, \\(b\\) is damping, and \\(k\\) is spring stiffness. Every coefficient is a <em>constant</em>. This single equation governs car suspensions, electrical circuits, bridges in wind, and atomic vibrations. The entire chapter is about extracting everything we can from it.</p>
    </div>
</div>

<p>In Chapter 4, we studied the general theory of second-order linear equations \\(y'' + p(t)\\,y' + q(t)\\,y = 0\\). The general theory guarantees existence and uniqueness, and tells us the solution space is two-dimensional. But it says almost nothing about <em>what the solutions look like</em>. When \\(p\\) and \\(q\\) are constants, we can say everything.</p>

<h3>The Key Insight: Try an Exponential</h3>

<p>Consider the constant-coefficient equation</p>
\\[a\\,y'' + b\\,y' + c\\,y = 0, \\quad a \\neq 0.\\]

<p>The crucial observation is that exponentials reproduce themselves under differentiation: if \\(y = e^{rt}\\), then \\(y' = r\\,e^{rt}\\) and \\(y'' = r^2 e^{rt}\\). Substituting:</p>
\\[a\\,r^2 e^{rt} + b\\,r\\,e^{rt} + c\\,e^{rt} = e^{rt}(a\\,r^2 + b\\,r + c) = 0.\\]

<p>Since \\(e^{rt} \\neq 0\\) for all \\(t\\), we need</p>
\\[a\\,r^2 + b\\,r + c = 0.\\]

<p>This is the <strong>characteristic equation</strong> (or auxiliary equation). Its roots determine the qualitative behavior of every solution.</p>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>Euler introduced this exponential substitution in 1743. The idea that an algebraic equation (the characteristic equation) controls the behavior of a differential equation is one of the most powerful bridges between algebra and analysis.</p>
    </div>
</div>

<h3>Three Cases</h3>

<p>The discriminant \\(\\Delta = b^2 - 4ac\\) of the characteristic equation determines the nature of the roots, and therefore the nature of the solutions:</p>

<table style="width:100%;border-collapse:collapse;margin:1em 0;">
<tr style="border-bottom:1px solid #333;"><th style="text-align:left;padding:6px;">Discriminant</th><th style="text-align:left;padding:6px;">Roots</th><th style="text-align:left;padding:6px;">Solution type</th><th style="text-align:left;padding:6px;">Physical behavior</th></tr>
<tr><td style="padding:6px;">\\(\\Delta > 0\\)</td><td>Two distinct real roots</td><td>\\(C_1 e^{r_1 t} + C_2 e^{r_2 t}\\)</td><td>Overdamped</td></tr>
<tr><td style="padding:6px;">\\(\\Delta = 0\\)</td><td>One repeated real root</td><td>\\((C_1 + C_2 t)\\,e^{rt}\\)</td><td>Critically damped</td></tr>
<tr><td style="padding:6px;">\\(\\Delta < 0\\)</td><td>Complex conjugate roots</td><td>\\(e^{\\alpha t}(C_1 \\cos\\beta t + C_2 \\sin\\beta t)\\)</td><td>Underdamped (oscillatory)</td></tr>
</table>

<p>Each case corresponds to a qualitatively different physical behavior: no oscillation, the boundary between oscillation and non-oscillation, or oscillation with exponential decay (or growth). The rest of this chapter explores each case in detail.</p>
`,
            visualizations: [],
            exercises: []
        },

        // ================================================================
        // SECTION 2: The Characteristic Equation
        // ================================================================
        {
            id: 'sec-characteristic',
            title: 'The Characteristic Equation',
            content: `
<h2>The Characteristic Equation</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Characteristic Equation)</div>
    <div class="env-body">
        <p>Given the constant-coefficient ODE</p>
        \\[a\\,y'' + b\\,y' + c\\,y = 0, \\quad a \\neq 0,\\]
        <p>the <strong>characteristic equation</strong> is the quadratic</p>
        \\[a\\,r^2 + b\\,r + c = 0.\\]
        <p>Its roots are</p>
        \\[r = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}.\\]
    </div>
</div>

<p>The characteristic equation is obtained by the substitution \\(y = e^{rt}\\). This works because the exponential function is an eigenfunction of the differentiation operator: \\(D\\,e^{rt} = r\\,e^{rt}\\). The ODE becomes the operator polynomial \\((aD^2 + bD + c)\\,e^{rt} = 0\\), and factoring out \\(e^{rt} \\neq 0\\) yields the characteristic equation.</p>

<h3>Reading the Roots in the Complex Plane</h3>

<p>The two roots \\(r_1, r_2\\) can be plotted as points in the complex plane. Their position tells us everything about the solution:</p>

<ul>
    <li><strong>Real part</strong> \\(\\text{Re}(r)\\): controls exponential growth (\\(>0\\)) or decay (\\(<0\\)). Solutions are stable if and only if both roots have negative real parts.</li>
    <li><strong>Imaginary part</strong> \\(\\text{Im}(r)\\): controls oscillation frequency. Nonzero imaginary parts produce sinusoidal oscillations with angular frequency \\(|\\text{Im}(r)|\\).</li>
    <li><strong>On the real axis</strong>: purely exponential behavior, no oscillation.</li>
    <li><strong>On the imaginary axis</strong>: pure oscillation with no growth or decay (the undamped case).</li>
</ul>

<div class="env-block theorem">
    <div class="env-title">Theorem 5.1 (Root-Solution Correspondence)</div>
    <div class="env-body">
        <p>Let \\(r_1, r_2\\) be the roots of \\(ar^2 + br + c = 0\\).</p>
        <ol>
            <li>If \\(r_1 \\neq r_2\\) are both real, then \\(y = C_1 e^{r_1 t} + C_2 e^{r_2 t}\\).</li>
            <li>If \\(r_1 = r_2 = r\\) (repeated), then \\(y = (C_1 + C_2 t)\\,e^{rt}\\).</li>
            <li>If \\(r_{1,2} = \\alpha \\pm i\\beta\\) with \\(\\beta \\neq 0\\), then \\(y = e^{\\alpha t}(C_1 \\cos\\beta t + C_2 \\sin\\beta t)\\).</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch (Case 3)</div>
    <div class="env-body">
        <p>The complex solutions \\(e^{(\\alpha+i\\beta)t}\\) and \\(e^{(\\alpha-i\\beta)t}\\) are linearly independent. By Euler's formula,</p>
        \\[e^{(\\alpha \\pm i\\beta)t} = e^{\\alpha t}(\\cos\\beta t \\pm i\\sin\\beta t).\\]
        <p>Taking real and imaginary parts (which are also solutions, by linearity) gives \\(e^{\\alpha t}\\cos\\beta t\\) and \\(e^{\\alpha t}\\sin\\beta t\\). These are real-valued and linearly independent (their Wronskian is \\(\\beta\\,e^{2\\alpha t} \\neq 0\\)).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="viz-placeholder" data-viz="viz-characteristic-roots"></div>
`,
            visualizations: [
                {
                    id: 'viz-characteristic-roots',
                    title: 'Characteristic Roots in the Complex Plane',
                    description: 'Adjust \\(a\\), \\(b\\), \\(c\\) to see how the roots of \\(ar^2 + br + c = 0\\) move in the complex plane. The left half-plane (shaded) corresponds to stable (decaying) solutions.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 280, originY: 200, scale: 40
                        });

                        var A = 1, B = 3, C = 2;

                        VizEngine.createSlider(controls, 'a', 0.1, 5, A, 0.1, function(v) { A = v; draw(); });
                        VizEngine.createSlider(controls, 'b', -6, 6, B, 0.1, function(v) { B = v; draw(); });
                        VizEngine.createSlider(controls, 'c', -5, 10, C, 0.1, function(v) { C = v; draw(); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Shade left half-plane (stable region)
                            ctx.fillStyle = '#3fb95011';
                            ctx.fillRect(0, 0, viz.originX, viz.height);

                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Axis labels
                            viz.screenText('Re', viz.width - 20, viz.originY - 10, viz.colors.text, 12);
                            viz.screenText('Im', viz.originX + 12, 14, viz.colors.text, 12);
                            viz.screenText('Stable', 40, 20, viz.colors.green, 11);
                            viz.screenText('Unstable', viz.width - 60, 20, viz.colors.red, 11);

                            // Compute roots
                            var disc = B * B - 4 * A * C;
                            var r1Re, r1Im, r2Re, r2Im;
                            var caseLabel;

                            if (Math.abs(disc) < 1e-8) {
                                // Repeated
                                r1Re = r2Re = -B / (2 * A);
                                r1Im = r2Im = 0;
                                caseLabel = 'Repeated real root: r = ' + r1Re.toFixed(3);
                            } else if (disc > 0) {
                                // Two distinct real
                                var sq = Math.sqrt(disc);
                                r1Re = (-B + sq) / (2 * A); r1Im = 0;
                                r2Re = (-B - sq) / (2 * A); r2Im = 0;
                                caseLabel = 'Distinct real: r\u2081=' + r1Re.toFixed(3) + ', r\u2082=' + r2Re.toFixed(3);
                            } else {
                                // Complex conjugate
                                r1Re = r2Re = -B / (2 * A);
                                r1Im = Math.sqrt(-disc) / (2 * A);
                                r2Im = -r1Im;
                                caseLabel = 'Complex: r = ' + r1Re.toFixed(3) + ' \u00B1 ' + r1Im.toFixed(3) + 'i';
                            }

                            // Draw roots
                            viz.drawPoint(r1Re, r1Im, viz.colors.blue, 'r\u2081', 7);
                            if (Math.abs(r1Re - r2Re) > 1e-6 || Math.abs(r1Im - r2Im) > 1e-6) {
                                viz.drawPoint(r2Re, r2Im, viz.colors.orange, 'r\u2082', 7);
                            }

                            // Draw dashed lines from roots to axes
                            if (Math.abs(r1Im) > 0.01) {
                                viz.drawSegment(r1Re, r1Im, r1Re, 0, viz.colors.blue + '66', 1, true);
                                viz.drawSegment(r1Re, r1Im, 0, r1Im, viz.colors.blue + '66', 1, true);
                                viz.drawSegment(r2Re, r2Im, r2Re, 0, viz.colors.orange + '66', 1, true);
                                viz.drawSegment(r2Re, r2Im, 0, r2Im, viz.colors.orange + '66', 1, true);
                            }

                            // Info box
                            var boxY = viz.height - 60;
                            ctx.fillStyle = '#0c0c20cc';
                            ctx.fillRect(10, boxY - 10, viz.width - 20, 55);
                            viz.screenText(A.toFixed(1) + 'r\u00B2 + (' + B.toFixed(1) + ')r + ' + C.toFixed(1) + ' = 0', viz.width / 2, boxY + 5, viz.colors.white, 13);
                            viz.screenText(caseLabel, viz.width / 2, boxY + 25, viz.colors.teal, 12);
                            viz.screenText('\u0394 = b\u00B2\u22124ac = ' + disc.toFixed(2), viz.width / 2, boxY + 40, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the characteristic equation and its roots for \\(y\'\' - 5y\' + 6y = 0\\). Write the general solution.',
                    hint: 'The characteristic equation is \\(r^2 - 5r + 6 = 0\\). Factor or use the quadratic formula.',
                    solution: 'Characteristic equation: \\(r^2 - 5r + 6 = (r-2)(r-3) = 0\\), so \\(r_1 = 2\\), \\(r_2 = 3\\). General solution: \\(y = C_1 e^{2t} + C_2 e^{3t}\\).'
                },
                {
                    question: 'Find the general solution of \\(y\'\' + 4y\' + 4y = 0\\).',
                    hint: 'The discriminant is \\(16 - 16 = 0\\). This is the repeated root case.',
                    solution: 'Characteristic equation: \\(r^2 + 4r + 4 = (r+2)^2 = 0\\), so \\(r = -2\\) (repeated). General solution: \\(y = (C_1 + C_2 t)\\,e^{-2t}\\).'
                },
            ]
        },

        // ================================================================
        // SECTION 3: Real Distinct Roots (Overdamped)
        // ================================================================
        {
            id: 'sec-real-distinct',
            title: 'Real Distinct Roots',
            content: `
<h2>Case 1: Real Distinct Roots (Overdamped)</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem 5.2 (Real Distinct Roots)</div>
    <div class="env-body">
        <p>If the characteristic equation \\(ar^2 + br + c = 0\\) has two distinct real roots \\(r_1 \\neq r_2\\), then the general solution is</p>
        \\[y(t) = C_1 e^{r_1 t} + C_2 e^{r_2 t}.\\]
        <p>The functions \\(e^{r_1 t}\\) and \\(e^{r_2 t}\\) form a fundamental set: their Wronskian is \\((r_2 - r_1)\\,e^{(r_1+r_2)t} \\neq 0\\).</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Physical Interpretation: Overdamped Motion</div>
    <div class="env-body">
        <p>When a spring-mass system has very heavy damping (\\(b^2 > 4mk\\)), the system is <strong>overdamped</strong>. It returns to equilibrium without ever oscillating, like pushing open a heavy door with a hydraulic closer. The motion is a blend of two exponentials, both decaying (if both roots are negative).</p>
        <p>The solution approaches zero monotonically or crosses zero at most once, depending on initial conditions.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Overdamped Spring</div>
    <div class="env-body">
        <p>Solve \\(y'' + 5y' + 6y = 0\\), \\(y(0) = 2\\), \\(y'(0) = -3\\).</p>
        <p><strong>Step 1.</strong> Characteristic equation: \\(r^2 + 5r + 6 = (r+2)(r+3) = 0\\), roots \\(r_1 = -2\\), \\(r_2 = -3\\).</p>
        <p><strong>Step 2.</strong> General solution: \\(y = C_1 e^{-2t} + C_2 e^{-3t}\\).</p>
        <p><strong>Step 3.</strong> Apply initial conditions:</p>
        \\[y(0) = C_1 + C_2 = 2, \\qquad y'(0) = -2C_1 - 3C_2 = -3.\\]
        <p>Solving: \\(C_1 = 3\\), \\(C_2 = -1\\). The solution is \\(y = 3e^{-2t} - e^{-3t}\\).</p>
    </div>
</div>

<p>The solution \\(y = 3e^{-2t} - e^{-3t}\\) is positive for all \\(t > 0\\) (since \\(3e^{-2t} > e^{-3t}\\) when \\(t > 0\\)) and decays monotonically to zero. This is typical overdamped behavior: the system "oozes" back to equilibrium.</p>

<div class="viz-placeholder" data-viz="viz-overdamped"></div>
`,
            visualizations: [
                {
                    id: 'viz-overdamped',
                    title: 'Overdamped Response',
                    description: 'An overdamped system returns to equilibrium without oscillating. Adjust the roots to see how the blend of two exponentials shapes the response. The spring animation shows the corresponding physical motion.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 80, originY: 200, scale: 40
                        });

                        var r1 = -2, r2 = -3, y0 = 2, v0 = -3;

                        VizEngine.createSlider(controls, 'r\u2081', -5, -0.1, r1, 0.1, function(v) { r1 = v; draw(); });
                        VizEngine.createSlider(controls, 'r\u2082', -5, -0.1, r2, 0.1, function(v) { r2 = v; draw(); });
                        VizEngine.createSlider(controls, 'y(0)', -3, 3, y0, 0.1, function(v) { y0 = v; draw(); });
                        VizEngine.createSlider(controls, "y'(0)", -5, 5, v0, 0.1, function(v) { v0 = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            // Solve for C1, C2: C1+C2=y0, r1*C1+r2*C2=v0
                            var det = r2 - r1;
                            if (Math.abs(det) < 0.01) det = 0.01;
                            var C1 = (v0 - r2 * y0) / (r1 - r2);
                            var C2 = y0 - C1;

                            // Draw individual exponentials (faded)
                            viz.drawFunction(function(t) { return C1 * Math.exp(r1 * t); }, 0, 10, viz.colors.blue + '55', 1.5);
                            viz.drawFunction(function(t) { return C2 * Math.exp(r2 * t); }, 0, 10, viz.colors.orange + '55', 1.5);

                            // Draw combined solution
                            viz.drawFunction(function(t) {
                                return C1 * Math.exp(r1 * t) + C2 * Math.exp(r2 * t);
                            }, 0, 10, viz.colors.teal, 2.5);

                            // Labels
                            viz.screenText('t', viz.width - 15, viz.originY - 10, viz.colors.text, 11);
                            viz.screenText('y', viz.originX + 12, 14, viz.colors.text, 11);

                            // Legend
                            ctx.fillStyle = '#0c0c20cc';
                            ctx.fillRect(viz.width - 220, 10, 210, 70);
                            viz.screenText('y = ' + C1.toFixed(2) + 'e^{' + r1.toFixed(1) + 't} + ' + C2.toFixed(2) + 'e^{' + r2.toFixed(1) + 't}', viz.width - 115, 30, viz.colors.teal, 11);
                            ctx.fillStyle = viz.colors.blue + '88';
                            ctx.fillRect(viz.width - 215, 42, 10, 10);
                            viz.screenText(C1.toFixed(2) + 'e^{' + r1.toFixed(1) + 't}', viz.width - 150, 48, viz.colors.blue, 10, 'left');
                            ctx.fillStyle = viz.colors.orange + '88';
                            ctx.fillRect(viz.width - 215, 58, 10, 10);
                            viz.screenText(C2.toFixed(2) + 'e^{' + r2.toFixed(1) + 't}', viz.width - 150, 64, viz.colors.orange, 10, 'left');

                            // Initial condition marker
                            viz.drawPoint(0, y0, viz.colors.white, 'y(0)=' + y0.toFixed(1), 5);

                            // Spring animation on right side
                            var springX = viz.width - 40;
                            var springTop = 100;
                            var springH = 180;
                            var yNow = C1 * Math.exp(r1 * 0) + C2 * Math.exp(r2 * 0);
                            var massY = springTop + springH / 2 - yNow * 20;

                            // Wall
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(springX - 15, springTop);
                            ctx.lineTo(springX + 15, springTop);
                            ctx.stroke();

                            // Equilibrium line
                            ctx.strokeStyle = viz.colors.axis + '44';
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            ctx.moveTo(springX - 15, springTop + springH / 2);
                            ctx.lineTo(springX + 15, springTop + springH / 2);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            viz.screenText('eq', springX + 20, springTop + springH / 2, viz.colors.text, 9);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(y\'\' + 7y\' + 12y = 0\\), \\(y(0) = 1\\), \\(y\'(0) = 0\\).',
                    hint: 'Factor \\(r^2 + 7r + 12 = (r+3)(r+4) = 0\\). Then apply initial conditions to find \\(C_1, C_2\\).',
                    solution: 'Roots: \\(r = -3, -4\\). General solution: \\(y = C_1 e^{-3t} + C_2 e^{-4t}\\). From \\(y(0) = 1\\): \\(C_1 + C_2 = 1\\). From \\(y\'(0) = 0\\): \\(-3C_1 - 4C_2 = 0\\). Solving: \\(C_1 = 4\\), \\(C_2 = -3\\). Solution: \\(y = 4e^{-3t} - 3e^{-4t}\\).'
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
<h2>Case 2: Complex Conjugate Roots (Underdamped)</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem 5.3 (Complex Roots)</div>
    <div class="env-body">
        <p>If the characteristic equation has complex conjugate roots \\(r = \\alpha \\pm i\\beta\\) (with \\(\\beta > 0\\)), then the general real-valued solution is</p>
        \\[y(t) = e^{\\alpha t}\\bigl(C_1 \\cos\\beta t + C_2 \\sin\\beta t\\bigr).\\]
        <p>Equivalently, in amplitude-phase form:</p>
        \\[y(t) = A\\,e^{\\alpha t}\\cos(\\beta t - \\phi),\\]
        <p>where \\(A = \\sqrt{C_1^2 + C_2^2}\\) and \\(\\tan\\phi = C_2/C_1\\).</p>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">Physical Interpretation: Underdamped Oscillation</div>
    <div class="env-body">
        <p>This is a <strong>decaying oscillation</strong>, like a guitar string after being plucked. The factor \\(e^{\\alpha t}\\) (with \\(\\alpha < 0\\) for damped systems) creates an exponential envelope that squeezes the oscillation toward zero. The oscillation frequency is \\(\\beta\\) (the "pseudo-frequency" or "damped natural frequency"), which is always less than the natural frequency \\(\\omega_0 = \\sqrt{c/a}\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Underdamped Oscillation</div>
    <div class="env-body">
        <p>Solve \\(y'' + 2y' + 5y = 0\\), \\(y(0) = 1\\), \\(y'(0) = 0\\).</p>
        <p><strong>Step 1.</strong> Characteristic equation: \\(r^2 + 2r + 5 = 0\\). Roots: \\(r = -1 \\pm 2i\\). So \\(\\alpha = -1\\), \\(\\beta = 2\\).</p>
        <p><strong>Step 2.</strong> General solution: \\(y = e^{-t}(C_1 \\cos 2t + C_2 \\sin 2t)\\).</p>
        <p><strong>Step 3.</strong> From \\(y(0) = 1\\): \\(C_1 = 1\\). Compute \\(y' = e^{-t}[(-C_1 + 2C_2)\\cos 2t + (-C_2 - 2C_1)\\sin 2t]\\). From \\(y'(0) = -C_1 + 2C_2 = 0\\): \\(C_2 = 1/2\\).</p>
        <p>Solution: \\(y = e^{-t}\\bigl(\\cos 2t + \\tfrac{1}{2}\\sin 2t\\bigr)\\).</p>
    </div>
</div>

<h3>The Undamped Case: Pure Oscillation</h3>

<p>When \\(\\alpha = 0\\) (no damping, \\(b = 0\\)), the solution is a pure sinusoid:</p>
\\[y(t) = C_1 \\cos\\omega_0 t + C_2 \\sin\\omega_0 t, \\quad \\omega_0 = \\sqrt{c/a}.\\]
<p>This is <strong>simple harmonic motion</strong>, the most fundamental oscillation in physics. The energy is conserved: the system oscillates forever without decay.</p>

<div class="viz-placeholder" data-viz="viz-underdamped"></div>
`,
            visualizations: [
                {
                    id: 'viz-underdamped',
                    title: 'Underdamped Oscillation',
                    description: 'A decaying oscillation with exponential envelope. Adjust \\(\\alpha\\) (decay rate) and \\(\\beta\\) (oscillation frequency) to see how the solution changes. Set \\(\\alpha = 0\\) for undamped simple harmonic motion.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 60, originY: 200, scale: 30
                        });

                        var alpha = -1, beta = 2, C1 = 1, C2 = 0.5;

                        VizEngine.createSlider(controls, '\u03B1', -3, 1, alpha, 0.1, function(v) { alpha = v; draw(); });
                        VizEngine.createSlider(controls, '\u03B2', 0.5, 8, beta, 0.1, function(v) { beta = v; draw(); });
                        VizEngine.createSlider(controls, 'C\u2081', -2, 2, C1, 0.1, function(v) { C1 = v; draw(); });
                        VizEngine.createSlider(controls, 'C\u2082', -2, 2, C2, 0.1, function(v) { C2 = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var A = Math.sqrt(C1 * C1 + C2 * C2);

                            // Envelope
                            if (Math.abs(alpha) > 0.01) {
                                viz.drawFunction(function(t) { return A * Math.exp(alpha * t); }, 0, 15, viz.colors.red + '55', 1, 300);
                                viz.drawFunction(function(t) { return -A * Math.exp(alpha * t); }, 0, 15, viz.colors.red + '55', 1, 300);
                            }

                            // Solution
                            viz.drawFunction(function(t) {
                                return Math.exp(alpha * t) * (C1 * Math.cos(beta * t) + C2 * Math.sin(beta * t));
                            }, 0, 15, viz.colors.teal, 2.5, 500);

                            // Labels
                            viz.screenText('t', viz.width - 15, viz.originY - 10, viz.colors.text, 11);
                            viz.screenText('y', 72, 14, viz.colors.text, 11);

                            // Info
                            var ctx = viz.ctx;
                            ctx.fillStyle = '#0c0c20cc';
                            ctx.fillRect(10, viz.height - 50, viz.width - 20, 42);
                            viz.screenText('y = e^{' + alpha.toFixed(1) + 't}(' + C1.toFixed(1) + ' cos ' + beta.toFixed(1) + 't + ' + C2.toFixed(1) + ' sin ' + beta.toFixed(1) + 't)', viz.width / 2, viz.height - 35, viz.colors.teal, 12);
                            var periodStr = (2 * Math.PI / beta).toFixed(2);
                            viz.screenText('Period = 2\u03C0/\u03B2 = ' + periodStr + '    Amplitude envelope: ' + A.toFixed(2) + 'e^{' + alpha.toFixed(1) + 't}', viz.width / 2, viz.height - 18, viz.colors.text, 10);

                            // Initial condition
                            viz.drawPoint(0, C1, viz.colors.white, '', 5);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(y\'\' + 9y = 0\\), \\(y(0) = 0\\), \\(y\'(0) = 3\\). What is the amplitude and frequency of the oscillation?',
                    hint: 'This is the undamped case (\\(b = 0\\)). The roots are purely imaginary: \\(r = \\pm 3i\\).',
                    solution: 'Roots: \\(r = \\pm 3i\\). General solution: \\(y = C_1 \\cos 3t + C_2 \\sin 3t\\). From \\(y(0) = 0\\): \\(C_1 = 0\\). From \\(y\'(0) = 3C_2 = 3\\): \\(C_2 = 1\\). Solution: \\(y = \\sin 3t\\). Amplitude = 1, angular frequency = 3, period = \\(2\\pi/3\\).'
                },
                {
                    question: 'For \\(y\'\' + 2y\' + 10y = 0\\), find the pseudo-frequency \\(\\beta\\) and compare it to the natural frequency \\(\\omega_0 = \\sqrt{c/a}\\).',
                    hint: 'Compute \\(\\Delta = 4 - 40 = -36\\). The roots are \\(-1 \\pm 3i\\).',
                    solution: 'Roots: \\(r = -1 \\pm 3i\\), so \\(\\beta = 3\\). Natural frequency: \\(\\omega_0 = \\sqrt{10} \\approx 3.162\\). The damped frequency \\(\\beta = 3 < \\omega_0 \\approx 3.162\\). In general, \\(\\beta = \\sqrt{\\omega_0^2 - (b/2a)^2} < \\omega_0\\); damping always reduces the frequency.'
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
<h2>Case 3: Repeated Root (Critically Damped)</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem 5.4 (Repeated Root)</div>
    <div class="env-body">
        <p>If the characteristic equation has a repeated root \\(r = -b/(2a)\\), then the general solution is</p>
        \\[y(t) = (C_1 + C_2 t)\\,e^{rt}.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Why the Extra \\(t\\)?</div>
    <div class="env-body">
        <p>One solution is \\(y_1 = e^{rt}\\). For the second, \\(e^{rt}\\) again would just give a scalar multiple. We need an independent solution. The method of <strong>reduction of order</strong> (Chapter 4) says: try \\(y_2 = v(t)\\,e^{rt}\\). Substituting into the ODE and using the fact that \\(r\\) is a double root (so \\(ar^2 + br + c = 0\\) and \\(2ar + b = 0\\)) shows \\(v'' = 0\\), hence \\(v = t\\). So \\(y_2 = t\\,e^{rt}\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block intuition">
    <div class="env-title">Physical Interpretation: Critical Damping</div>
    <div class="env-body">
        <p><strong>Critical damping</strong> (\\(b^2 = 4ac\\)) is the boundary between oscillation and non-oscillation. A critically damped system returns to equilibrium as fast as possible without overshooting. This is exactly what car shock absorbers are designed to achieve: the car settles after a bump without bouncing (underdamped) or sluggishly creeping (overdamped).</p>
        <p>The factor \\(t\\,e^{rt}\\) initially grows (for small \\(t\\)) before the exponential decay dominates. This creates a characteristic "hump" in the displacement-time graph.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Critically Damped System</div>
    <div class="env-body">
        <p>Solve \\(y'' + 4y' + 4y = 0\\), \\(y(0) = 1\\), \\(y'(0) = 1\\).</p>
        <p>Characteristic equation: \\(r^2 + 4r + 4 = (r+2)^2 = 0\\), repeated root \\(r = -2\\).</p>
        <p>General solution: \\(y = (C_1 + C_2 t)\\,e^{-2t}\\).</p>
        <p>From \\(y(0) = C_1 = 1\\). Compute \\(y' = (C_2 - 2C_1 - 2C_2 t)\\,e^{-2t}\\). From \\(y'(0) = C_2 - 2 = 1\\): \\(C_2 = 3\\).</p>
        <p>Solution: \\(y = (1 + 3t)\\,e^{-2t}\\). This reaches a maximum at \\(t = 1/6\\), then decays to zero.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-critically-damped"></div>
`,
            visualizations: [
                {
                    id: 'viz-critically-damped',
                    title: 'Critically Damped: Fastest Non-Oscillatory Return',
                    description: 'The critically damped case returns to equilibrium as fast as possible without oscillating. Compare with slightly overdamped and underdamped responses to see why critical damping is optimal.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 60, originY: 250, scale: 50
                        });

                        var r = -2, y0 = 1, v0 = 1;

                        VizEngine.createSlider(controls, 'r', -5, -0.2, r, 0.1, function(v) { r = v; draw(); });
                        VizEngine.createSlider(controls, 'y(0)', -2, 3, y0, 0.1, function(v) { y0 = v; draw(); });
                        VizEngine.createSlider(controls, "y'(0)", -5, 5, v0, 0.1, function(v) { v0 = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var C1 = y0;
                            var C2 = v0 - r * y0;

                            // Critically damped (exact)
                            viz.drawFunction(function(t) {
                                return (C1 + C2 * t) * Math.exp(r * t);
                            }, 0, 8, viz.colors.teal, 2.5, 400);

                            // Slightly overdamped for comparison
                            var rA = r * 0.85, rB = r * 1.15;
                            var dAB = rB - rA;
                            if (Math.abs(dAB) > 0.01) {
                                var OC1 = (v0 - rB * y0) / (rA - rB);
                                var OC2 = y0 - OC1;
                                viz.drawFunction(function(t) {
                                    return OC1 * Math.exp(rA * t) + OC2 * Math.exp(rB * t);
                                }, 0, 8, viz.colors.orange + '88', 1.5, 400);
                            }

                            // Slightly underdamped for comparison
                            var alphaU = r * 0.7;
                            var betaU = Math.abs(r) * 0.7;
                            var UC1 = y0;
                            var UC2 = (v0 - alphaU * y0) / betaU;
                            viz.drawFunction(function(t) {
                                return Math.exp(alphaU * t) * (UC1 * Math.cos(betaU * t) + UC2 * Math.sin(betaU * t));
                            }, 0, 8, viz.colors.purple + '88', 1.5, 400);

                            // Labels
                            viz.screenText('t', viz.width - 15, viz.originY - 10, viz.colors.text, 11);
                            viz.screenText('y', 72, 14, viz.colors.text, 11);

                            // Legend
                            var ctx = viz.ctx;
                            ctx.fillStyle = '#0c0c20cc';
                            ctx.fillRect(viz.width - 200, 10, 190, 60);
                            viz.screenText('Critical (exact)', viz.width - 105, 25, viz.colors.teal, 11);
                            viz.screenText('Overdamped', viz.width - 105, 42, viz.colors.orange, 11);
                            viz.screenText('Underdamped', viz.width - 105, 58, viz.colors.purple, 11);

                            // Initial point
                            viz.drawPoint(0, y0, viz.colors.white, '', 5);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the critically damped solution \\(y = (C_1 + C_2 t)\\,e^{rt}\\) crosses zero at most once for \\(t > 0\\).',
                    hint: 'The zero-crossing requires \\(C_1 + C_2 t = 0\\), i.e., \\(t = -C_1/C_2\\). When is this positive?',
                    solution: 'Setting \\(y = 0\\): \\((C_1 + C_2 t)\\,e^{rt} = 0\\). Since \\(e^{rt} \\neq 0\\), we need \\(C_1 + C_2 t = 0\\), so \\(t = -C_1/C_2\\). This gives exactly one crossing if \\(-C_1/C_2 > 0\\) (i.e., \\(C_1\\) and \\(C_2\\) have opposite signs), and no crossing otherwise. At most one.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: The Spring-Mass System
        // ================================================================
        {
            id: 'sec-spring-mass',
            title: 'Spring-Mass Systems',
            content: `
<h2>The Spring-Mass Model</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Spring-Mass-Damper System)</div>
    <div class="env-body">
        <p>A mass \\(m > 0\\) on a spring with stiffness \\(k > 0\\) and viscous damping coefficient \\(b \\geq 0\\) obeys Newton's second law:</p>
        \\[m\\,x'' + b\\,x' + k\\,x = 0,\\]
        <p>where \\(x(t)\\) is displacement from equilibrium. The key parameters are:</p>
        <ul>
            <li><strong>Natural frequency:</strong> \\(\\omega_0 = \\sqrt{k/m}\\) (oscillation frequency with no damping)</li>
            <li><strong>Damping ratio:</strong> \\(\\zeta = \\frac{b}{2\\sqrt{mk}}\\) (dimensionless measure of damping)</li>
        </ul>
    </div>
</div>

<p>Dividing by \\(m\\) and using the damping ratio, the ODE becomes the standard form:</p>
\\[x'' + 2\\zeta\\omega_0\\,x' + \\omega_0^2\\,x = 0.\\]

<p>The characteristic equation is \\(r^2 + 2\\zeta\\omega_0 r + \\omega_0^2 = 0\\), with roots</p>
\\[r = -\\zeta\\omega_0 \\pm \\omega_0\\sqrt{\\zeta^2 - 1}.\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 5.5 (Damping Regimes)</div>
    <div class="env-body">
        <p>The damping ratio \\(\\zeta\\) classifies the system behavior:</p>
        <ul>
            <li>\\(\\zeta = 0\\): <strong>Undamped.</strong> Pure oscillation at frequency \\(\\omega_0\\).</li>
            <li>\\(0 < \\zeta < 1\\): <strong>Underdamped.</strong> Oscillation with exponential decay. Damped frequency \\(\\omega_d = \\omega_0\\sqrt{1 - \\zeta^2}\\).</li>
            <li>\\(\\zeta = 1\\): <strong>Critically damped.</strong> Fastest non-oscillatory return.</li>
            <li>\\(\\zeta > 1\\): <strong>Overdamped.</strong> Slow exponential return, no oscillation.</li>
        </ul>
    </div>
</div>

<h3>Energy Perspective</h3>

<p>The total energy is \\(E = \\frac{1}{2}m(x')^2 + \\frac{1}{2}kx^2\\). Differentiating:</p>
\\[\\frac{dE}{dt} = m\\,x'\\,x'' + k\\,x\\,x' = x'(m\\,x'' + k\\,x) = x'(-b\\,x') = -b(x')^2 \\leq 0.\\]

<p>Energy is always decreasing (strictly, whenever the mass is moving). This confirms that all damped solutions decay to zero. The damping force \\(-b\\,x'\\) dissipates energy as heat.</p>

<div class="viz-placeholder" data-viz="viz-damping-regimes"></div>

<div class="viz-placeholder" data-viz="viz-spring-mass-animated"></div>
`,
            visualizations: [
                {
                    id: 'viz-damping-regimes',
                    title: 'All Three Damping Regimes',
                    description: 'Compare underdamped, critically damped, and overdamped responses side by side. Adjust the damping ratio \\(\\zeta\\) for each. The critical case (\\(\\zeta = 1\\)) always settles fastest.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 60, originY: 200, scale: 30
                        });

                        var omega0 = 3, zeta = 0.3;

                        VizEngine.createSlider(controls, '\u03C9\u2080', 1, 8, omega0, 0.1, function(v) { omega0 = v; draw(); });
                        VizEngine.createSlider(controls, '\u03B6', 0, 3, zeta, 0.01, function(v) { zeta = v; draw(); });

                        function solve(z, w, t) {
                            if (Math.abs(z) < 0.001) {
                                // undamped
                                return Math.cos(w * t);
                            } else if (z < 0.999) {
                                // underdamped
                                var wd = w * Math.sqrt(1 - z * z);
                                var a = -z * w;
                                return Math.exp(a * t) * (Math.cos(wd * t) + (z / Math.sqrt(1 - z * z)) * Math.sin(wd * t));
                            } else if (z < 1.001) {
                                // critically damped
                                var rr = -w;
                                return (1 + w * t) * Math.exp(rr * t);
                            } else {
                                // overdamped
                                var sq = Math.sqrt(z * z - 1);
                                var r1 = w * (-z + sq);
                                var r2 = w * (-z - sq);
                                var c1 = (- r2) / (r1 - r2);
                                var c2 = 1 - c1;
                                return c1 * Math.exp(r1 * t) + c2 * Math.exp(r2 * t);
                            }
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Draw the current zeta solution prominently
                            viz.drawFunction(function(t) { return solve(zeta, omega0, t); }, 0, 12, viz.colors.teal, 2.5, 500);

                            // Always show critical for reference
                            if (Math.abs(zeta - 1) > 0.05) {
                                viz.drawFunction(function(t) { return solve(1, omega0, t); }, 0, 12, viz.colors.yellow + '66', 1.5, 400);
                            }

                            // Labels
                            viz.screenText('t', viz.width - 15, viz.originY - 10, viz.colors.text, 11);
                            viz.screenText('x', 72, 14, viz.colors.text, 11);

                            var label;
                            if (zeta < 0.001) label = 'Undamped (\u03B6 = 0)';
                            else if (zeta < 0.999) label = 'Underdamped (\u03B6 = ' + zeta.toFixed(2) + ')';
                            else if (zeta < 1.001) label = 'Critically damped (\u03B6 = 1)';
                            else label = 'Overdamped (\u03B6 = ' + zeta.toFixed(2) + ')';

                            var ctx = viz.ctx;
                            ctx.fillStyle = '#0c0c20cc';
                            ctx.fillRect(10, viz.height - 55, viz.width - 20, 48);
                            viz.screenText(label, viz.width / 2, viz.height - 38, viz.colors.teal, 13);
                            if (Math.abs(zeta - 1) > 0.05) {
                                viz.screenText('Yellow: critically damped reference (\u03B6 = 1)', viz.width / 2, viz.height - 18, viz.colors.yellow, 10);
                            }

                            // Initial point
                            viz.drawPoint(0, 1, viz.colors.white, 'x(0)=1', 4);
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-spring-mass-animated',
                    title: 'Animated Spring-Mass System',
                    description: 'Watch a mass oscillate on a spring in real time. The left panel shows the physical spring, the right shows the phase portrait (position vs. velocity). Adjust damping to see the trajectory spiral inward.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 350, originY: 200, scale: 60
                        });

                        var omega0 = 3, zeta = 0.2, running = false;
                        var t0 = 0;

                        VizEngine.createSlider(controls, '\u03C9\u2080', 1, 8, omega0, 0.1, function(v) { omega0 = v; });
                        VizEngine.createSlider(controls, '\u03B6', 0, 2, zeta, 0.01, function(v) { zeta = v; });

                        var startBtn = VizEngine.createButton(controls, 'Start', function() {
                            if (running) {
                                running = false;
                                viz.stopAnimation();
                                startBtn.textContent = 'Start';
                            } else {
                                running = true;
                                t0 = performance.now();
                                startBtn.textContent = 'Stop';
                                viz.animate(function(timestamp) {
                                    drawFrame((timestamp - t0) / 1000);
                                });
                            }
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            running = false;
                            viz.stopAnimation();
                            startBtn.textContent = 'Start';
                            t0 = performance.now();
                            drawFrame(0);
                        });

                        function getState(t) {
                            var z = zeta, w = omega0;
                            var x, v;
                            if (z < 0.001) {
                                x = Math.cos(w * t);
                                v = -w * Math.sin(w * t);
                            } else if (z < 0.999) {
                                var wd = w * Math.sqrt(1 - z * z);
                                var a = -z * w;
                                var ea = Math.exp(a * t);
                                var cosT = Math.cos(wd * t), sinT = Math.sin(wd * t);
                                var C2 = z / Math.sqrt(1 - z * z);
                                x = ea * (cosT + C2 * sinT);
                                v = a * ea * (cosT + C2 * sinT) + ea * (-wd * sinT + C2 * wd * cosT);
                            } else if (z < 1.001) {
                                var rr = -w;
                                var ea2 = Math.exp(rr * t);
                                x = (1 + w * t) * ea2;
                                v = w * ea2 + rr * (1 + w * t) * ea2;
                            } else {
                                var sq = Math.sqrt(z * z - 1);
                                var r1 = w * (-z + sq), r2 = w * (-z - sq);
                                var c1 = (-r2) / (r1 - r2), c2 = 1 - c1;
                                x = c1 * Math.exp(r1 * t) + c2 * Math.exp(r2 * t);
                                v = c1 * r1 * Math.exp(r1 * t) + c2 * r2 * Math.exp(r2 * t);
                            }
                            return [x, v];
                        }

                        function drawSpring(ctx, topY, botY, x, coils) {
                            var n = coils || 12;
                            var h = botY - topY;
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(x, topY);
                            for (var i = 1; i <= n * 2; i++) {
                                var frac = i / (n * 2 + 1);
                                var px = x + ((i % 2 === 0) ? -8 : 8);
                                var py = topY + frac * h;
                                ctx.lineTo(px, py);
                            }
                            ctx.lineTo(x, botY);
                            ctx.stroke();
                        }

                        function drawFrame(t) {
                            viz.clear();
                            var ctx = viz.ctx;
                            var st = getState(t);
                            var xPos = st[0], vel = st[1];

                            // --- LEFT: Spring animation ---
                            var springX = 100;
                            var eqY = 200;
                            var massR = 18;
                            var massY = eqY - xPos * 80;

                            // Wall at top
                            ctx.fillStyle = viz.colors.axis;
                            ctx.fillRect(springX - 25, 40, 50, 5);

                            // Spring
                            drawSpring(ctx, 45, massY - massR, springX, 10);

                            // Mass
                            ctx.fillStyle = viz.colors.teal;
                            ctx.beginPath();
                            ctx.arc(springX, massY, massR, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'middle';
                            ctx.fillText('m', springX, massY);

                            // Equilibrium dashed line
                            ctx.strokeStyle = viz.colors.axis + '44';
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.moveTo(springX - 30, eqY);
                            ctx.lineTo(springX + 30, eqY);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('eq', springX + 38, eqY, viz.colors.text, 9);

                            // --- RIGHT: Phase portrait ---
                            // Axes at viz.originX, viz.originY
                            viz.drawGrid(0.5);
                            viz.drawAxes();
                            viz.screenText('x', viz.width - 15, viz.originY - 10, viz.colors.text, 11);
                            viz.screenText("x'", viz.originX + 12, 14, viz.colors.text, 11);

                            // Draw trajectory trail
                            ctx.strokeStyle = viz.colors.teal + '88';
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            var started = false;
                            var dt = 0.02;
                            for (var tt = 0; tt <= t; tt += dt) {
                                var s = getState(tt);
                                var sx = viz.originX + s[0] * viz.scale;
                                var sy = viz.originY - s[1] / omega0 * viz.scale;
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Current point
                            viz.drawPoint(xPos, vel / omega0, viz.colors.teal, '', 6);

                            // Time display
                            viz.screenText('t = ' + t.toFixed(2), viz.width / 2, viz.height - 15, viz.colors.text, 11);
                        }
                        drawFrame(0);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A 2 kg mass on a spring with \\(k = 18\\) N/m and damping \\(b = 4\\) Ns/m is released from rest at \\(x(0) = 0.5\\) m. Classify the damping regime and find the solution.',
                    hint: 'Compute \\(\\zeta = b/(2\\sqrt{mk}) = 4/(2\\sqrt{36}) = 1/3 < 1\\). This is underdamped.',
                    solution: 'The equation is \\(2x\'\' + 4x\' + 18x = 0\\), i.e., \\(x\'\' + 2x\' + 9x = 0\\). Natural frequency \\(\\omega_0 = 3\\), damping ratio \\(\\zeta = 1/3\\). Roots: \\(r = -1 \\pm i\\sqrt{8} = -1 \\pm 2\\sqrt{2}\\,i\\). Damped frequency \\(\\omega_d = 2\\sqrt{2}\\). Solution: \\(x = 0.5\\,e^{-t}\\bigl(\\cos 2\\sqrt{2}\\,t + \\frac{1}{2\\sqrt{2}}\\sin 2\\sqrt{2}\\,t\\bigr)\\).'
                },
                {
                    question: 'What value of \\(b\\) gives critical damping for the system \\(3x\'\' + bx\' + 12x = 0\\)?',
                    hint: 'Critical damping requires \\(\\zeta = 1\\), i.e., \\(b = 2\\sqrt{mk}\\).',
                    solution: '\\(b_{\\text{crit}} = 2\\sqrt{mk} = 2\\sqrt{3 \\cdot 12} = 2\\sqrt{36} = 12\\). For \\(b < 12\\): underdamped. For \\(b = 12\\): critically damped. For \\(b > 12\\): overdamped.'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge to Chapter 6
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Looking Ahead',
            content: `
<h2>From Homogeneous to Nonhomogeneous: Forcing and Resonance</h2>

<p>Everything in this chapter concerns the <strong>homogeneous</strong> equation \\(ay'' + by' + cy = 0\\), where there is no external input. But the most interesting physics happens when an external force drives the system:</p>
\\[m\\,x'' + b\\,x' + k\\,x = F(t).\\]

<p>What happens when you push a child on a swing? If you push at the right frequency, the amplitude grows, and the child goes higher and higher. This is <strong>resonance</strong>.</p>

<h3>A Preview of Resonance</h3>

<p>Consider the undamped forced equation</p>
\\[x'' + \\omega_0^2 x = F_0 \\cos\\omega t.\\]

<p>When \\(\\omega \\neq \\omega_0\\), the particular solution is \\(x_p = \\frac{F_0}{\\omega_0^2 - \\omega^2}\\cos\\omega t\\), a bounded oscillation. But as \\(\\omega \\to \\omega_0\\), the amplitude \\(\\frac{F_0}{\\omega_0^2 - \\omega^2} \\to \\infty\\). At exact resonance (\\(\\omega = \\omega_0\\)), the particular solution is</p>
\\[x_p = \\frac{F_0}{2\\omega_0}\\,t\\sin\\omega_0 t,\\]
<p>which grows <strong>linearly</strong> without bound. This is pure resonance, and it is why armies break step when crossing a bridge.</p>

<div class="env-block remark">
    <div class="env-title">The Tacoma Narrows Bridge (1940)</div>
    <div class="env-body">
        <p>The most famous example of resonance in engineering is the Tacoma Narrows Bridge collapse. Wind-induced vortices drove the bridge at a frequency near its natural torsional frequency, causing oscillations that grew until the structure failed. Understanding the characteristic equation and resonance is not merely academic; it is a matter of structural safety.</p>
    </div>
</div>

<h3>What We Need Next</h3>

<p>To solve \\(ay'' + by' + cy = f(t)\\), we need methods for finding <strong>particular solutions</strong> of nonhomogeneous equations. Chapter 6 develops the <strong>method of undetermined coefficients</strong>, which handles the most common forcing functions (polynomials, exponentials, sines, cosines). Chapter 7 presents the more general <strong>variation of parameters</strong> method.</p>

<p>The key insight from this chapter that carries forward: the homogeneous solution \\(y_h\\) (which we can now always find for constant coefficients) gives the transient response; the particular solution \\(y_p\\) gives the steady-state response. The general solution is always \\(y = y_h + y_p\\).</p>

<div class="viz-placeholder" data-viz="viz-root-locus"></div>
`,
            visualizations: [
                {
                    id: 'viz-root-locus',
                    title: 'Root Locus: Roots as Damping Varies',
                    description: 'For a fixed \\(\\omega_0\\), watch how the characteristic roots move in the complex plane as damping \\(\\zeta\\) increases from 0 to 2. The roots start on the imaginary axis (pure oscillation), collide on the real axis (critical damping), then split along the real axis (overdamped).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 350, originY: 200, scale: 35
                        });

                        var omega0 = 3, zeta = 0.5;
                        var animating = false, animT0;

                        VizEngine.createSlider(controls, '\u03C9\u2080', 1, 6, omega0, 0.1, function(v) { omega0 = v; draw(); });
                        VizEngine.createSlider(controls, '\u03B6', 0, 3, zeta, 0.01, function(v) { zeta = v; draw(); });

                        var animBtn = VizEngine.createButton(controls, 'Animate \u03B6: 0\u21922', function() {
                            if (animating) {
                                animating = false;
                                viz.stopAnimation();
                                animBtn.textContent = 'Animate \u03B6: 0\u21922';
                                return;
                            }
                            animating = true;
                            animBtn.textContent = 'Stop';
                            animT0 = performance.now();
                            viz.animate(function(ts) {
                                var elapsed = (ts - animT0) / 1000;
                                var zetaAnim = (elapsed % 6) / 3; // 0 to 2 over 6 seconds
                                zeta = zetaAnim;
                                draw();
                            });
                        });

                        function getRoots(z, w) {
                            if (Math.abs(z - 1) < 0.005) {
                                return [[-w, 0], [-w, 0]];
                            } else if (z < 1) {
                                var wd = w * Math.sqrt(1 - z * z);
                                return [[-z * w, wd], [-z * w, -wd]];
                            } else {
                                var sq = w * Math.sqrt(z * z - 1);
                                return [[-z * w + sq, 0], [-z * w - sq, 0]];
                            }
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Stable half-plane shading
                            ctx.fillStyle = '#3fb95011';
                            ctx.fillRect(0, 0, viz.originX, viz.height);

                            viz.drawGrid(1);
                            viz.drawAxes();
                            viz.screenText('Re', viz.width - 20, viz.originY - 10, viz.colors.text, 12);
                            viz.screenText('Im', viz.originX + 12, 14, viz.colors.text, 12);

                            // Draw locus path (trace all zeta from 0 to 3)
                            ctx.strokeStyle = viz.colors.purple + '44';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            var startedA = false;
                            for (var z = 0; z <= 3; z += 0.01) {
                                var pts = getRoots(z, omega0);
                                var sx1 = viz.originX + pts[0][0] * viz.scale;
                                var sy1 = viz.originY - pts[0][1] * viz.scale;
                                if (!startedA) { ctx.moveTo(sx1, sy1); startedA = true; }
                                else ctx.lineTo(sx1, sy1);
                            }
                            ctx.stroke();

                            ctx.beginPath();
                            var startedB = false;
                            for (var z2 = 0; z2 <= 3; z2 += 0.01) {
                                var pts2 = getRoots(z2, omega0);
                                var sx2 = viz.originX + pts2[1][0] * viz.scale;
                                var sy2 = viz.originY - pts2[1][1] * viz.scale;
                                if (!startedB) { ctx.moveTo(sx2, sy2); startedB = true; }
                                else ctx.lineTo(sx2, sy2);
                            }
                            ctx.stroke();

                            // Current roots
                            var roots = getRoots(zeta, omega0);
                            viz.drawPoint(roots[0][0], roots[0][1], viz.colors.blue, 'r\u2081', 7);
                            if (Math.abs(roots[0][0] - roots[1][0]) > 0.05 || Math.abs(roots[0][1] - roots[1][1]) > 0.05) {
                                viz.drawPoint(roots[1][0], roots[1][1], viz.colors.orange, 'r\u2082', 7);
                            }

                            // Mark critical damping point
                            viz.drawPoint(-omega0, 0, viz.colors.yellow + '88', '', 4);

                            // Info
                            ctx.fillStyle = '#0c0c20cc';
                            ctx.fillRect(10, viz.height - 55, 200, 48);
                            viz.screenText('\u03B6 = ' + zeta.toFixed(2), 60, viz.height - 38, viz.colors.white, 13, 'left');
                            var regime;
                            if (zeta < 0.001) regime = 'Undamped';
                            else if (zeta < 0.999) regime = 'Underdamped';
                            else if (zeta < 1.001) regime = 'Critical';
                            else regime = 'Overdamped';
                            viz.screenText(regime, 60, viz.height - 18, viz.colors.teal, 12, 'left');
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Consider the forced equation \\(x\'\' + 4x = 3\\cos\\omega t\\). For what value of \\(\\omega\\) does resonance occur? What is the particular solution at resonance?',
                    hint: 'Resonance occurs when the forcing frequency equals the natural frequency \\(\\omega_0 = \\sqrt{4} = 2\\).',
                    solution: 'Natural frequency: \\(\\omega_0 = 2\\). Resonance when \\(\\omega = 2\\). At resonance, the particular solution is \\(x_p = \\frac{3}{2 \\cdot 2}\\,t\\sin 2t = \\frac{3}{4}t\\sin 2t\\), which grows without bound.'
                },
                {
                    question: 'For the root locus of \\(r^2 + 2\\zeta\\omega_0 r + \\omega_0^2 = 0\\), show that when \\(\\zeta < 1\\), the roots lie on a circle of radius \\(\\omega_0\\) centered at the origin in the complex plane.',
                    hint: 'Compute \\(|r|^2 = (\\text{Re}\\,r)^2 + (\\text{Im}\\,r)^2\\) when \\(r = -\\zeta\\omega_0 \\pm i\\omega_0\\sqrt{1-\\zeta^2}\\).',
                    solution: 'When \\(\\zeta < 1\\), \\(r = -\\zeta\\omega_0 \\pm i\\omega_0\\sqrt{1-\\zeta^2}\\). Then \\(|r|^2 = \\zeta^2\\omega_0^2 + (1-\\zeta^2)\\omega_0^2 = \\omega_0^2\\). So \\(|r| = \\omega_0\\): the roots lie on a circle of radius \\(\\omega_0\\). As \\(\\zeta\\) increases from 0 to 1, the roots move along this semicircle from the imaginary axis to the negative real axis.'
                },
            ]
        }
    ]
});
