window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch09',
    number: 9,
    title: 'Singular Points & Frobenius Method',
    subtitle: 'Solving at singular points: Bessel, Legendre, and beyond',
    sections: [
        // ================================================================
        // SECTION 1: Motivation — When Power Series Fail
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'When Power Series Fail',
            content: `
<h2>When Power Series Fail</h2>

<div class="env-block intuition">
    <div class="env-title">The Problem</div>
    <div class="env-body">
        <p>In Chapter 8, we solved ODEs by assuming \\(y = \\sum_{n=0}^{\\infty} a_n x^n\\). This works beautifully when the equation's coefficients are analytic at \\(x_0\\). But many of the most important differential equations in physics and engineering have <strong>singular points</strong>, where the coefficients blow up, and ordinary power series cannot converge there.</p>
    </div>
</div>

<p>Consider Bessel's equation of order \\(\\nu\\):</p>

\\[
x^2 y'' + x y' + (x^2 - \\nu^2) y = 0.
\\]

<p>Dividing by \\(x^2\\) to get standard form \\(y'' + P(x)y' + Q(x)y = 0\\):</p>

\\[
y'' + \\frac{1}{x} y' + \\frac{x^2 - \\nu^2}{x^2} y = 0.
\\]

<p>Both \\(P(x) = 1/x\\) and \\(Q(x) = (x^2 - \\nu^2)/x^2\\) are undefined at \\(x = 0\\). A naive power series \\(y = \\sum a_n x^n\\) substituted into this equation produces contradictions: the leading-order terms cannot balance.</p>

<div class="env-block example">
    <div class="env-title">Example: Euler's Equation</div>
    <div class="env-body">
        <p>The simplest singular-point ODE is Euler's equation:</p>
        \\[x^2 y'' + \\alpha x y' + \\beta y = 0.\\]
        <p>Try \\(y = x^r\\). Then \\(y' = r x^{r-1}\\), \\(y'' = r(r-1)x^{r-2}\\), and substitution gives:</p>
        \\[x^r [r(r-1) + \\alpha r + \\beta] = 0.\\]
        <p>So \\(y = x^r\\) works whenever \\(r\\) satisfies the <strong>indicial equation</strong> \\(r(r-1) + \\alpha r + \\beta = 0\\). The key insight: solutions near a singular point are not pure power series \\(\\sum a_n x^n\\), but rather involve a factor \\(x^r\\) where \\(r\\) may be fractional or complex.</p>
    </div>
</div>

<p>This observation leads to the <strong>Frobenius method</strong>: assume \\(y = x^r \\sum_{n=0}^{\\infty} a_n x^n\\), find the exponent \\(r\\) first, then determine the coefficients \\(a_n\\). But this only works at certain kinds of singular points, the <em>regular</em> ones. At irregular singular points, even the Frobenius ansatz fails, and more exotic methods are needed.</p>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>Ferdinand Georg Frobenius (1849--1917) systematized this approach in his 1873 paper, building on earlier work by Fuchs. The method is sometimes called the "method of Frobenius" or "Frobenius series." The classification of singular points into regular and irregular types is due to Fuchs (1866), and equations with only regular singular points are called <em>Fuchsian equations</em>.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-singular-classification"></div>
`,
            visualizations: [
                {
                    id: 'viz-singular-classification',
                    title: 'Singular Point Classification',
                    description: 'Drag the point along the x-axis to probe whether each location is ordinary, regular singular, or irregular singular. The equation displayed is \\(y\'\' + P(x)y\' + Q(x)y = 0\\). Choose different equations from the buttons.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 240, scale: 50
                        });

                        var eqChoice = 0;
                        var equations = [
                            {
                                name: 'Bessel (v=0)',
                                label: "x²y'' + xy' + x²y = 0",
                                singularPts: [0],
                                singularType: ['regular'],
                                P: function(x) { return 1 / x; },
                                Q: function(x) { return 1 - 0 / (x * x); },
                                xP: function(x) { return 1; },
                                x2Q: function(x) { return x * x; }
                            },
                            {
                                name: 'Legendre',
                                label: "(1-x²)y'' - 2xy' + n(n+1)y = 0",
                                singularPts: [-1, 1],
                                singularType: ['regular', 'regular'],
                                P: function(x) { return -2 * x / (1 - x * x); },
                                Q: function(x) { return 6 / (1 - x * x); },
                                xP: function(x) { return -2 * x * x / (1 - x * x); },
                                x2Q: function(x) { return 6 * x * x / (1 - x * x); }
                            },
                            {
                                name: 'Irregular example',
                                label: "x³y'' + xy' + y = 0",
                                singularPts: [0],
                                singularType: ['irregular'],
                                P: function(x) { return 1 / (x * x); },
                                Q: function(x) { return 1 / (x * x * x); },
                                xP: function(x) { return 1 / x; },
                                x2Q: function(x) { return 1 / x; }
                            }
                        ];

                        var probeX = 0.5;
                        var drag = viz.addDraggable('probe', probeX, 0, viz.colors.yellow, 8, function(x) {
                            probeX = x;
                            draw();
                        });

                        equations.forEach(function(eq, i) {
                            VizEngine.createButton(controls, eq.name, function() {
                                eqChoice = i;
                                draw();
                            });
                        });

                        function classify(eq, x0) {
                            var tol = 0.05;
                            for (var i = 0; i < eq.singularPts.length; i++) {
                                if (Math.abs(x0 - eq.singularPts[i]) < tol) {
                                    return eq.singularType[i];
                                }
                            }
                            return 'ordinary';
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var eq = equations[eqChoice];

                            // Title
                            viz.screenText(eq.label, viz.width / 2, 20, viz.colors.white, 13);

                            // Plot |P(x)| and |Q(x)|
                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            viz.drawFunction(function(x) {
                                var v = eq.P(x);
                                if (!isFinite(v)) return NaN;
                                return Math.min(Math.abs(v), 8);
                            }, xMin, xMax, viz.colors.blue, 2, 500);

                            viz.drawFunction(function(x) {
                                var v = eq.Q(x);
                                if (!isFinite(v)) return NaN;
                                return Math.min(Math.abs(v), 8);
                            }, xMin, xMax, viz.colors.teal, 2, 500);

                            // Mark singular points
                            for (var i = 0; i < eq.singularPts.length; i++) {
                                var sp = eq.singularPts[i];
                                var col = eq.singularType[i] === 'regular' ? viz.colors.orange : viz.colors.red;
                                var sx = viz.toScreen(sp, 0);
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 2;
                                ctx.setLineDash([4, 4]);
                                ctx.beginPath();
                                ctx.moveTo(sx[0], 0);
                                ctx.lineTo(sx[0], viz.height);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                viz.drawText(eq.singularType[i] === 'regular' ? 'RSP' : 'ISP', sp, 3.5, col, 11);
                            }

                            // Probe classification
                            drag.x = probeX;
                            drag.y = 0;
                            viz.drawDraggables();

                            var type = classify(eq, probeX);
                            var typeColor = type === 'ordinary' ? viz.colors.green :
                                           type === 'regular' ? viz.colors.orange : viz.colors.red;
                            var typeLabel = type === 'ordinary' ? 'Ordinary Point' :
                                           type === 'regular' ? 'Regular Singular Point' : 'Irregular Singular Point';

                            viz.screenText('x\u2080 = ' + probeX.toFixed(2) + ':  ' + typeLabel, viz.width / 2, viz.height - 45, typeColor, 13);

                            var methodLabel = type === 'ordinary' ? 'Use ordinary power series y = \u03A3a\u2099x\u207F' :
                                             type === 'regular' ? 'Use Frobenius: y = x\u02B3\u03A3a\u2099x\u207F' :
                                             'Frobenius fails; need asymptotic / other methods';
                            viz.screenText(methodLabel, viz.width / 2, viz.height - 25, viz.colors.text, 11);

                            // Legend
                            viz.screenText('|P(x)|', viz.width - 60, 50, viz.colors.blue, 11);
                            viz.screenText('|Q(x)|', viz.width - 60, 65, viz.colors.teal, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Regular and Irregular Singular Points
        // ================================================================
        {
            id: 'sec-singular-points',
            title: 'Regular vs Irregular Singular Points',
            content: `
<h2>Regular vs Irregular Singular Points</h2>

<div class="env-block intuition">
    <div class="env-title">The Key Distinction</div>
    <div class="env-body">
        <p>Not all singularities are created equal. At a <em>regular</em> singular point, the singularity in the coefficients is "mild enough" that the Frobenius method works. At an <em>irregular</em> singular point, the singularity is too severe, and solutions can exhibit essential singularities (like \\(e^{1/x}\\)) that no power-type series can capture.</p>
    </div>
</div>

<p>Consider the second-order linear ODE in standard form:</p>

\\[
y'' + P(x) y' + Q(x) y = 0.
\\]

<div class="env-block definition">
    <div class="env-title">Definition (Ordinary and Singular Points)</div>
    <div class="env-body">
        <p>A point \\(x_0\\) is an <strong>ordinary point</strong> of the ODE if both \\(P(x)\\) and \\(Q(x)\\) are analytic at \\(x_0\\). Otherwise, \\(x_0\\) is a <strong>singular point</strong>.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Regular vs Irregular Singular Point)</div>
    <div class="env-body">
        <p>A singular point \\(x_0\\) is a <strong>regular singular point</strong> (RSP) if both</p>
        \\[(x - x_0)\\,P(x) \\quad \\text{and} \\quad (x - x_0)^2\\,Q(x)\\]
        <p>are analytic at \\(x_0\\). Equivalently, \\(P(x)\\) has at most a simple pole and \\(Q(x)\\) has at most a double pole at \\(x_0\\).</p>
        <p>A singular point that is not regular is called an <strong>irregular singular point</strong> (ISP).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Classifying Singular Points</div>
    <div class="env-body">
        <p><strong>Bessel's equation</strong> \\(x^2 y'' + xy' + (x^2 - \\nu^2)y = 0\\):</p>
        <p>Standard form: \\(P(x) = 1/x\\), \\(Q(x) = (x^2 - \\nu^2)/x^2\\). At \\(x_0 = 0\\):</p>
        <ul>
            <li>\\(xP(x) = 1\\) (analytic) \\(\\checkmark\\)</li>
            <li>\\(x^2 Q(x) = x^2 - \\nu^2\\) (analytic) \\(\\checkmark\\)</li>
        </ul>
        <p>So \\(x = 0\\) is a <strong>regular</strong> singular point.</p>

        <p><strong>The equation</strong> \\(x^3 y'' + xy' + y = 0\\):</p>
        <p>Standard form: \\(P(x) = 1/x^2\\), \\(Q(x) = 1/x^3\\). At \\(x_0 = 0\\):</p>
        <ul>
            <li>\\(xP(x) = 1/x\\) (not analytic) \\(\\times\\)</li>
        </ul>
        <p>So \\(x = 0\\) is an <strong>irregular</strong> singular point. The Frobenius method will not work here.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.1 (Fuchs' Theorem)</div>
    <div class="env-body">
        <p>If \\(x_0\\) is a regular singular point of \\(y'' + P(x)y' + Q(x)y = 0\\), then there exists at least one solution of the form</p>
        \\[y = (x - x_0)^r \\sum_{n=0}^{\\infty} a_n (x - x_0)^n, \\quad a_0 \\neq 0,\\]
        <p>convergent in some punctured neighborhood of \\(x_0\\). The exponent \\(r\\) is determined by the <strong>indicial equation</strong>.</p>
    </div>
</div>

<p>This is the foundation of the Frobenius method. Fuchs' theorem guarantees that trying the ansatz \\(y = x^r \\sum a_n x^n\\) will succeed at a regular singular point. The next section shows how to find \\(r\\).</p>

<div class="env-block example">
    <div class="env-title">Example: Legendre's Equation</div>
    <div class="env-body">
        <p>\\((1-x^2)y'' - 2xy' + \\ell(\\ell+1)y = 0\\). Standard form:</p>
        \\[P(x) = \\frac{-2x}{1-x^2}, \\qquad Q(x) = \\frac{\\ell(\\ell+1)}{1-x^2}.\\]
        <p>Singular points are at \\(x = \\pm 1\\). At \\(x_0 = 1\\):</p>
        <ul>
            <li>\\((x-1)P(x) = \\frac{-2x(x-1)}{(1-x)(1+x)} = \\frac{2x}{1+x}\\) (analytic at 1) \\(\\checkmark\\)</li>
            <li>\\((x-1)^2 Q(x) = \\frac{\\ell(\\ell+1)(x-1)^2}{(1-x)(1+x)} = \\frac{-\\ell(\\ell+1)(x-1)}{1+x}\\) (analytic at 1) \\(\\checkmark\\)</li>
        </ul>
        <p>So \\(x = 1\\) (and by symmetry \\(x = -1\\)) are regular singular points.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-indicial-roots"></div>
`,
            visualizations: [
                {
                    id: 'viz-indicial-roots',
                    title: 'Indicial Roots on the Number Line',
                    description: 'The indicial equation \\(r(r-1) + p_0 r + q_0 = 0\\) determines the leading exponents. Adjust \\(p_0\\) and \\(q_0\\) to see the three cases: distinct roots not differing by an integer, roots differing by an integer, and repeated roots.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 280,
                            originX: 280, originY: 180, scale: 40
                        });

                        var p0 = 1, q0 = 0;

                        VizEngine.createSlider(controls, 'p\u2080', -3, 4, p0, 0.1, function(v) { p0 = v; draw(); });
                        VizEngine.createSlider(controls, 'q\u2080', -4, 4, q0, 0.1, function(v) { q0 = v; draw(); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Indicial equation: r^2 + (p0-1)r + q0 = 0
                            var A = 1, B = p0 - 1, C = q0;
                            var disc = B * B - 4 * A * C;

                            // Draw number line
                            var lineY = viz.originY;
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(20, lineY);
                            ctx.lineTo(viz.width - 20, lineY);
                            ctx.stroke();

                            // Tick marks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var t = -6; t <= 6; t++) {
                                var tx = viz.originX + t * viz.scale;
                                if (tx < 20 || tx > viz.width - 20) continue;
                                ctx.beginPath();
                                ctx.moveTo(tx, lineY - 4);
                                ctx.lineTo(tx, lineY + 4);
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 1;
                                ctx.stroke();
                                ctx.fillText(t.toString(), tx, lineY + 8);
                            }

                            // Title
                            viz.screenText('Indicial equation: r\u00B2 + (' + (p0 - 1).toFixed(1) + ')r + (' + q0.toFixed(1) + ') = 0', viz.width / 2, 20, viz.colors.white, 13);

                            var caseLabel = '';
                            var caseColor = viz.colors.white;

                            if (disc > 0.01) {
                                var r1 = (-B + Math.sqrt(disc)) / (2 * A);
                                var r2 = (-B - Math.sqrt(disc)) / (2 * A);
                                var diff = Math.abs(r1 - r2);
                                var isInteger = Math.abs(diff - Math.round(diff)) < 0.05 && diff > 0.05;

                                // Draw roots
                                var sx1 = viz.originX + r1 * viz.scale;
                                var sx2 = viz.originX + r2 * viz.scale;

                                ctx.fillStyle = viz.colors.blue;
                                ctx.beginPath();
                                ctx.arc(sx1, lineY, 8, 0, Math.PI * 2);
                                ctx.fill();
                                viz.screenText('r\u2081 = ' + r1.toFixed(2), sx1, lineY - 22, viz.colors.blue, 12);

                                ctx.fillStyle = viz.colors.teal;
                                ctx.beginPath();
                                ctx.arc(sx2, lineY, 8, 0, Math.PI * 2);
                                ctx.fill();
                                viz.screenText('r\u2082 = ' + r2.toFixed(2), sx2, lineY - 40, viz.colors.teal, 12);

                                if (isInteger) {
                                    caseLabel = 'Case 2: Roots differ by integer (' + Math.round(diff) + '). Second solution may need log term.';
                                    caseColor = viz.colors.orange;
                                } else {
                                    caseLabel = 'Case 1: Distinct roots, not differing by integer. Two Frobenius solutions.';
                                    caseColor = viz.colors.green;
                                }
                            } else if (disc > -0.01) {
                                var r0 = -B / (2 * A);
                                var sx0 = viz.originX + r0 * viz.scale;
                                ctx.fillStyle = viz.colors.purple;
                                ctx.beginPath();
                                ctx.arc(sx0, lineY, 10, 0, Math.PI * 2);
                                ctx.fill();
                                viz.screenText('r\u2081 = r\u2082 = ' + r0.toFixed(2), sx0, lineY - 25, viz.colors.purple, 12);

                                caseLabel = 'Case 3: Repeated root. Second solution requires log(x) term.';
                                caseColor = viz.colors.purple;
                            } else {
                                var re = -B / (2 * A);
                                var im = Math.sqrt(-disc) / (2 * A);
                                caseLabel = 'Complex roots: ' + re.toFixed(2) + ' \u00B1 ' + im.toFixed(2) + 'i. Two Frobenius solutions (complex).';
                                caseColor = viz.colors.pink;

                                var sxRe = viz.originX + re * viz.scale;
                                ctx.fillStyle = viz.colors.pink;
                                ctx.beginPath();
                                ctx.arc(sxRe, lineY, 8, 0, Math.PI * 2);
                                ctx.fill();
                                viz.screenText('Re(r) = ' + re.toFixed(2), sxRe, lineY - 22, viz.colors.pink, 12);
                            }

                            viz.screenText(caseLabel, viz.width / 2, viz.height - 30, caseColor, 11);
                            viz.screenText('disc = ' + disc.toFixed(2), viz.width / 2, 45, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Classify \\(x = 0\\) for the equation \\(x^2 y\'\' + (\\sin x)\\,y\' + (1 - \\cos x)\\,y = 0\\). Is it ordinary, regular singular, or irregular singular?',
                    hint: 'Write in standard form and check whether \\(xP(x)\\) and \\(x^2 Q(x)\\) are analytic at \\(x=0\\). Use the Taylor expansions \\(\\sin x = x - x^3/6 + \\cdots\\) and \\(1 - \\cos x = x^2/2 - \\cdots\\).',
                    solution: 'Standard form: \\(P(x) = \\sin x / x^2\\), \\(Q(x) = (1-\\cos x)/x^2\\). Then \\(xP(x) = \\sin x / x = 1 - x^2/6 + \\cdots\\) (analytic) and \\(x^2 Q(x) = 1 - \\cos x = x^2/2 - \\cdots\\) (analytic). So \\(x=0\\) is a <strong>regular singular point</strong>.'
                },
                {
                    question: 'For the ODE \\(x^2(x-1)y\'\' + 3xy\' - 5y = 0\\), find all singular points and classify each as regular or irregular.',
                    hint: 'Divide by the leading coefficient \\(x^2(x-1)\\) to get standard form. Check both \\(x=0\\) and \\(x=1\\).',
                    solution: 'Standard form: \\(P(x) = 3/[x(x-1)]\\), \\(Q(x) = -5/[x^2(x-1)]\\). At \\(x=0\\): \\(xP = 3/(x-1)\\) (analytic, equals \\(-3\\) at 0), \\(x^2 Q = -5/(x-1)\\) (analytic). So \\(x=0\\) is RSP. At \\(x=1\\): \\((x-1)P = 3/x\\) (analytic at 1), \\((x-1)^2 Q = -5(x-1)/x^2\\) (analytic at 1). So \\(x=1\\) is RSP. Both singular points are regular.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: The Indicial Equation
        // ================================================================
        {
            id: 'sec-indicial',
            title: 'The Indicial Equation',
            content: `
<h2>The Indicial Equation</h2>

<div class="env-block intuition">
    <div class="env-title">Finding the Leading Exponent</div>
    <div class="env-body">
        <p>When we try \\(y = x^r \\sum a_n x^n\\) near a regular singular point at \\(x = 0\\), the lowest-power term in the ODE produces an algebraic equation for \\(r\\). This is the <strong>indicial equation</strong>, and its roots (the <em>indicial exponents</em> or <em>Frobenius exponents</em>) determine the leading behavior of the solutions.</p>
    </div>
</div>

<p>Write the ODE in the form</p>
\\[
x^2 y'' + x\\,p(x)\\,y' + q(x)\\,y = 0,
\\]
<p>where \\(p(x) = xP(x)\\) and \\(q(x) = x^2 Q(x)\\) are analytic at \\(x=0\\) (this is exactly the regularity condition). Expand:</p>
\\[
p(x) = p_0 + p_1 x + p_2 x^2 + \\cdots, \\qquad q(x) = q_0 + q_1 x + q_2 x^2 + \\cdots
\\]

<div class="env-block definition">
    <div class="env-title">Definition (Indicial Equation)</div>
    <div class="env-body">
        <p>The <strong>indicial equation</strong> associated with the regular singular point \\(x_0 = 0\\) is</p>
        \\[r(r-1) + p_0\\,r + q_0 = 0,\\]
        <p>where \\(p_0 = p(0)\\) and \\(q_0 = q(0)\\). Its two roots \\(r_1 \\geq r_2\\) (ordered so \\(\\text{Re}(r_1) \\geq \\text{Re}(r_2)\\)) are the <strong>indicial exponents</strong>.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.2 (Three Cases for the Second Solution)</div>
    <div class="env-body">
        <p>Let \\(r_1, r_2\\) be the indicial exponents with \\(\\text{Re}(r_1) \\geq \\text{Re}(r_2)\\). A Frobenius series \\(y_1 = x^{r_1}\\sum a_n x^n\\) always exists. The form of the second linearly independent solution depends on \\(r_1 - r_2\\):</p>
        <ol>
            <li><strong>\\(r_1 - r_2 \\notin \\mathbb{Z}\\)</strong> (not an integer): \\(y_2 = x^{r_2} \\sum b_n x^n\\). Two independent Frobenius series.</li>
            <li><strong>\\(r_1 - r_2 \\in \\mathbb{Z}_{>0}\\)</strong> (positive integer): \\(y_2 = c\\,y_1 \\ln x + x^{r_2} \\sum b_n x^n\\), where the constant \\(c\\) may or may not be zero.</li>
            <li><strong>\\(r_1 = r_2\\)</strong> (repeated root): \\(y_2 = y_1 \\ln x + x^{r_1} \\sum b_n x^n\\). A logarithmic term is always present.</li>
        </ol>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Bessel's Equation of Order \\(\\nu\\)</div>
    <div class="env-body">
        <p>\\(x^2 y'' + xy' + (x^2 - \\nu^2)y = 0\\). Here \\(p(x) = 1\\) and \\(q(x) = x^2 - \\nu^2\\), so \\(p_0 = 1\\), \\(q_0 = -\\nu^2\\).</p>
        <p>Indicial equation: \\(r(r-1) + r - \\nu^2 = r^2 - \\nu^2 = 0\\), giving \\(r = \\pm \\nu\\).</p>
        <ul>
            <li>If \\(2\\nu \\notin \\mathbb{Z}\\): Case 1, two Frobenius solutions \\(J_\\nu\\) and \\(J_{-\\nu}\\).</li>
            <li>If \\(\\nu = n \\in \\mathbb{Z}_{\\geq 0}\\): Case 2 or 3, need a log term (this gives Bessel's \\(Y_n\\)).</li>
        </ul>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Euler's Equation Revisited</div>
    <div class="env-body">
        <p>\\(x^2 y'' + \\alpha x y' + \\beta y = 0\\). Here \\(p_0 = \\alpha\\), \\(q_0 = \\beta\\).</p>
        <p>Indicial equation: \\(r(r-1) + \\alpha r + \\beta = 0\\).</p>
        <p>For \\(\\alpha = 1, \\beta = 1\\): \\(r^2 + 1 = 0 \\Rightarrow r = \\pm i\\). Complex roots give solutions \\(\\cos(\\ln x)\\) and \\(\\sin(\\ln x)\\).</p>
        <p>For \\(\\alpha = 1, \\beta = 0\\): \\(r^2 = 0 \\Rightarrow r = 0, 0\\). Repeated root gives \\(y_1 = 1\\) and \\(y_2 = \\ln x\\).</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Find the indicial equation and its roots for \\(2x^2 y\'\' + x y\' - (x+1)y = 0\\) at \\(x = 0\\).',
                    hint: 'First divide by 2 to get the form \\(x^2 y\'\' + x\\,p(x)\\,y\' + q(x)\\,y = 0\\). Then \\(p(x) = 1/2\\) and \\(q(x) = -(x+1)/2\\).',
                    solution: 'Divide by 2: \\(x^2 y\'\' + (x/2)y\' - (x+1)/2 \\cdot y = 0\\). So \\(p_0 = 1/2\\), \\(q_0 = -1/2\\). Indicial equation: \\(r(r-1) + r/2 - 1/2 = 0 \\Rightarrow r^2 - r/2 - 1/2 = 0 \\Rightarrow 2r^2 - r - 1 = 0 \\Rightarrow (2r+1)(r-1) = 0\\). Roots: \\(r_1 = 1\\), \\(r_2 = -1/2\\). Since \\(r_1 - r_2 = 3/2 \\notin \\mathbb{Z}\\), Case 1 applies: two independent Frobenius series.'
                },
                {
                    question: 'For \\(x^2 y\'\' + xy\' + (x^2 - 1/4)y = 0\\) (Bessel with \\(\\nu = 1/2\\)), find the indicial exponents and determine which case applies.',
                    hint: 'This is Bessel with \\(\\nu = 1/2\\). The indicial equation is \\(r^2 - 1/4 = 0\\).',
                    solution: '\\(p_0 = 1\\), \\(q_0 = -1/4\\). Indicial equation: \\(r^2 - 1/4 = 0\\), so \\(r = \\pm 1/2\\). Then \\(r_1 - r_2 = 1\\), a positive integer. This is Case 2. The second solution may involve a logarithmic term. (In fact, for half-integer Bessel, the log coefficient turns out to be zero, and both Frobenius series work independently. This is the "may or may not" subtlety of Case 2.)'
                }
            ]
        },

        // ================================================================
        // SECTION 4: The Frobenius Method
        // ================================================================
        {
            id: 'sec-frobenius',
            title: 'The Frobenius Method',
            content: `
<h2>The Frobenius Method</h2>

<div class="env-block intuition">
    <div class="env-title">The Algorithm</div>
    <div class="env-body">
        <p>The Frobenius method is a systematic procedure: (1) identify the regular singular point, (2) find the indicial exponents, (3) substitute the Frobenius ansatz and derive a recurrence relation for the coefficients \\(a_n\\), (4) handle the second solution according to the three cases.</p>
    </div>
</div>

<h3>Step-by-Step Procedure</h3>

<p>Given the ODE \\(x^2 y'' + x\\,p(x)\\,y' + q(x)\\,y = 0\\) with \\(x = 0\\) a regular singular point:</p>

<ol>
    <li><strong>Expand coefficients:</strong> Write \\(p(x) = \\sum p_n x^n\\) and \\(q(x) = \\sum q_n x^n\\).</li>
    <li><strong>Indicial equation:</strong> Solve \\(r(r-1) + p_0 r + q_0 = 0\\) for \\(r_1 \\geq r_2\\).</li>
    <li><strong>Frobenius ansatz:</strong> Set \\(y = x^r \\sum_{n=0}^{\\infty} a_n x^n = \\sum_{n=0}^{\\infty} a_n x^{n+r}\\) with \\(a_0 = 1\\).</li>
    <li><strong>Substitute and equate coefficients:</strong> The coefficient of \\(x^{n+r}\\) gives a recurrence relation for \\(a_n\\) in terms of \\(a_0, \\ldots, a_{n-1}\\).</li>
    <li><strong>Second solution:</strong> Apply Case 1, 2, or 3 from Theorem 9.2.</li>
</ol>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.3 (Frobenius Recurrence)</div>
    <div class="env-body">
        <p>Define \\(F(r) = r(r-1) + p_0 r + q_0\\). Then the coefficient \\(a_n\\) satisfies:</p>
        \\[F(n + r)\\,a_n = -\\sum_{k=0}^{n-1} \\big[(k+r)\\,p_{n-k} + q_{n-k}\\big]\\,a_k, \\quad n \\geq 1.\\]
        <p>Since \\(F(r_1) = 0\\) and \\(F(n + r_1) \\neq 0\\) for \\(n \\geq 1\\) (when \\(r_1 - r_2\\) is not a positive integer), this determines all \\(a_n\\) uniquely.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Frobenius Solution of \\(2xy'' + (1+x)y' + y = 0\\)</div>
    <div class="env-body">
        <p>Rewrite as \\(x^2 y'' + x \\cdot \\frac{1+x}{2} \\cdot y' + \\frac{x}{2} \\cdot y = 0\\).</p>
        <p>So \\(p(x) = (1+x)/2\\), \\(q(x) = x/2\\), giving \\(p_0 = 1/2\\), \\(p_1 = 1/2\\), \\(q_0 = 0\\), \\(q_1 = 1/2\\).</p>
        <p>Indicial equation: \\(r(r-1) + r/2 = r(r - 1/2) = 0\\), roots \\(r_1 = 1/2\\), \\(r_2 = 0\\).</p>
        <p>Since \\(r_1 - r_2 = 1/2 \\notin \\mathbb{Z}\\), both Frobenius series give independent solutions.</p>
        <p>For \\(r = 1/2\\), the recurrence determines \\(a_1, a_2, \\ldots\\) in terms of \\(a_0 = 1\\).</p>
    </div>
</div>

<h3>When the Recurrence Breaks Down</h3>

<p>In Case 2 (\\(r_1 - r_2 = N \\in \\mathbb{Z}_{>0}\\)), when we try \\(r = r_2\\), the factor \\(F(N + r_2) = F(r_1) = 0\\) appears in the denominator at step \\(n = N\\). If the numerator also vanishes, we can set \\(a_N\\) freely (and get a pure Frobenius solution). If not, the Frobenius series for \\(r_2\\) does not exist, and we need the logarithmic form.</p>

<div class="viz-placeholder" data-viz="viz-frobenius-construction"></div>
`,
            visualizations: [
                {
                    id: 'viz-frobenius-construction',
                    title: 'Frobenius Series Construction (Animated)',
                    description: 'Watch the Frobenius solution being built term by term for Bessel\'s equation \\(x^2y\'\' + xy\' + (x^2-\\nu^2)y=0\\). Each frame adds one more term to the partial sum. Adjust \\(\\nu\\) with the slider.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 80, originY: 260, scale: 35
                        });

                        var nu = 0;
                        var nTerms = 1;
                        var maxTerms = 20;
                        var animating = false;

                        VizEngine.createSlider(controls, '\u03BD', 0, 3, nu, 0.5, function(v) {
                            nu = v;
                            nTerms = 1;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Animate Build', function() {
                            if (animating) return;
                            animating = true;
                            nTerms = 1;
                            function step() {
                                draw();
                                nTerms++;
                                if (nTerms > maxTerms) { animating = false; return; }
                                setTimeout(step, 200);
                            }
                            step();
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            nTerms = 1;
                            animating = false;
                            draw();
                        });

                        // Bessel J_nu coefficients
                        function besselCoeffs(nu, N) {
                            var a = [1];
                            for (var n = 1; n <= N; n++) {
                                // Recurrence: a_n relates to x^(2n) terms
                                // J_nu(x) = sum_{m=0}^inf (-1)^m / (m! Gamma(m+nu+1)) (x/2)^(2m+nu)
                                // We compute partial sum of standard Bessel series
                                var prev = a[n - 1];
                                a.push(-prev / (n * (n + nu)));
                            }
                            return a;
                        }

                        function evalFrobenius(x, nu, N) {
                            var coeffs = besselCoeffs(nu, N);
                            var sum = 0;
                            var xr = Math.pow(Math.abs(x), nu);
                            for (var n = 0; n <= Math.min(N, coeffs.length - 1); n++) {
                                sum += coeffs[n] * Math.pow(x, 2 * n);
                            }
                            return xr * sum;
                        }

                        // "True" Bessel via many terms
                        function besselTrue(x, nu) {
                            return evalFrobenius(x, nu, 30);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var xMin = 0.01;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // True Bessel (reference)
                            viz.drawFunction(function(x) {
                                return besselTrue(x, nu);
                            }, xMin, xMax, viz.colors.text + '55', 1.5);

                            // Partial Frobenius sum
                            viz.drawFunction(function(x) {
                                return evalFrobenius(x, nu, nTerms - 1);
                            }, xMin, xMax, viz.colors.blue, 2.5);

                            viz.screenText('J_' + nu.toFixed(1) + '(x): ' + nTerms + ' term' + (nTerms > 1 ? 's' : ''), viz.width / 2, 20, viz.colors.blue, 14);
                            viz.screenText('y = x^' + nu.toFixed(1) + ' \u00B7 \u03A3 a\u2099 x\u00B2\u207F', viz.width / 2, 40, viz.colors.text, 11);

                            // Show convergence region
                            var coeffs = besselCoeffs(nu, nTerms - 1);
                            var lastCoeff = coeffs[coeffs.length - 1];
                            viz.screenText('a_' + (nTerms - 1) + ' = ' + lastCoeff.toExponential(3), viz.width - 80, viz.height - 20, viz.colors.teal, 10);

                            // Legend
                            viz.screenText('gray = true J_\u03BD(x)', viz.width - 90, 60, viz.colors.text, 10);
                            viz.screenText('blue = partial sum', viz.width - 90, 75, viz.colors.blue, 10);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Apply the Frobenius method to \\(x^2 y\'\' + x y\' - y = 0\\) at \\(x = 0\\). Find the indicial equation, both roots, and the first solution \\(y_1\\).',
                    hint: 'Here \\(p(x) = 1\\) and \\(q(x) = -1\\), so \\(p_n = q_n = 0\\) for \\(n \\geq 1\\). The recurrence becomes \\(F(n+r)\\,a_n = 0\\) for \\(n \\geq 1\\).',
                    solution: 'Indicial equation: \\(r(r-1) + r - 1 = r^2 - 1 = 0\\), so \\(r = \\pm 1\\). Since \\(p_n = q_n = 0\\) for \\(n \\geq 1\\), the recurrence gives \\(F(n+r)\\,a_n = 0\\). For \\(r = 1\\): \\(F(n+1) = (n+1)^2 - 1 = n(n+2) \\neq 0\\) for \\(n \\geq 1\\), so \\(a_n = 0\\) for all \\(n \\geq 1\\). Thus \\(y_1 = x\\). Similarly \\(y_2 = x^{-1}\\) (Euler equation with exact power solutions).'
                },
                {
                    question: 'For the equation \\(x^2 y\'\' - x y\' + (1-x)y = 0\\), find the indicial exponents and determine whether the second solution involves a logarithm.',
                    hint: 'Identify \\(p_0, q_0\\) and solve the indicial equation. Then check which case applies based on \\(r_1 - r_2\\).',
                    solution: '\\(p(x) = -1\\), \\(q(x) = 1 - x\\). So \\(p_0 = -1\\), \\(q_0 = 1\\). Indicial equation: \\(r(r-1) - r + 1 = r^2 - 2r + 1 = (r-1)^2 = 0\\). Repeated root \\(r = 1\\). This is Case 3: the second solution <em>necessarily</em> involves \\(\\ln x\\): \\(y_2 = y_1 \\ln x + x \\sum_{n=1}^{\\infty} b_n x^n\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Bessel Functions
        // ================================================================
        {
            id: 'sec-bessel',
            title: 'Bessel Functions',
            content: `
<h2>Bessel Functions</h2>

<div class="env-block intuition">
    <div class="env-title">Why Bessel Functions Matter</div>
    <div class="env-body">
        <p>Bessel functions arise whenever you solve a PDE in cylindrical coordinates. The vibrations of a circular drum, heat conduction in a cylinder, electromagnetic wave propagation in a waveguide: all lead to Bessel's equation. They are to cylindrical geometry what sines and cosines are to rectangular geometry.</p>
    </div>
</div>

<p>Bessel's equation of order \\(\\nu \\geq 0\\):</p>

\\[
x^2 y'' + x y' + (x^2 - \\nu^2) y = 0.
\\]

<h3>Bessel Functions of the First Kind \\(J_\\nu(x)\\)</h3>

<p>Applying the Frobenius method with \\(r = \\nu\\), one obtains the <strong>Bessel function of the first kind</strong>:</p>

\\[
J_\\nu(x) = \\sum_{m=0}^{\\infty} \\frac{(-1)^m}{m!\\,\\Gamma(m + \\nu + 1)} \\left(\\frac{x}{2}\\right)^{2m+\\nu}.
\\]

<div class="env-block definition">
    <div class="env-title">Definition (Bessel Function \\(J_\\nu\\))</div>
    <div class="env-body">
        <p>For \\(\\nu \\geq 0\\), the Bessel function of the first kind of order \\(\\nu\\) is</p>
        \\[J_\\nu(x) = \\left(\\frac{x}{2}\\right)^\\nu \\sum_{m=0}^{\\infty} \\frac{(-1)^m}{m!\\,\\Gamma(m+\\nu+1)} \\left(\\frac{x}{2}\\right)^{2m}.\\]
        <p>The series converges for all \\(x \\in \\mathbb{R}\\). For integer \\(\\nu = n\\), \\(\\Gamma(m+n+1) = (m+n)!\\).</p>
    </div>
</div>

<h3>Bessel Functions of the Second Kind \\(Y_\\nu(x)\\)</h3>

<p>When \\(\\nu \\notin \\mathbb{Z}\\), \\(J_\\nu\\) and \\(J_{-\\nu}\\) are linearly independent. When \\(\\nu = n \\in \\mathbb{Z}\\), \\(J_{-n} = (-1)^n J_n\\), so they are dependent. The standard second solution is the <strong>Neumann function</strong>:</p>

\\[
Y_\\nu(x) = \\frac{J_\\nu(x) \\cos(\\nu\\pi) - J_{-\\nu}(x)}{\\sin(\\nu\\pi)},
\\]

<p>defined by a limit when \\(\\nu \\to n\\). For integer order, \\(Y_n\\) involves logarithmic terms:</p>

\\[
Y_n(x) = \\frac{2}{\\pi}\\left[J_n(x)\\left(\\ln\\frac{x}{2} + \\gamma\\right) - \\text{(polynomial corrections)}\\right],
\\]

<p>where \\(\\gamma \\approx 0.5772\\) is the Euler-Mascheroni constant.</p>

<div class="env-block theorem">
    <div class="env-title">Key Properties of Bessel Functions</div>
    <div class="env-body">
        <ol>
            <li><strong>Oscillatory:</strong> For large \\(x\\), \\(J_\\nu(x) \\sim \\sqrt{2/(\\pi x)}\\cos(x - \\nu\\pi/2 - \\pi/4)\\).</li>
            <li><strong>Zeros:</strong> \\(J_\\nu\\) has infinitely many positive zeros \\(j_{\\nu,1} < j_{\\nu,2} < \\cdots\\)</li>
            <li><strong>Recurrence:</strong> \\(J_{\\nu-1}(x) + J_{\\nu+1}(x) = \\frac{2\\nu}{x}J_\\nu(x)\\).</li>
            <li><strong>Singularity at origin:</strong> \\(J_\\nu(0) = 0\\) for \\(\\nu > 0\\); \\(J_0(0) = 1\\); \\(Y_\\nu(x) \\to -\\infty\\) as \\(x \\to 0^+\\).</li>
            <li><strong>Orthogonality:</strong> \\(\\int_0^1 x\\,J_\\nu(j_{\\nu,m}x)\\,J_\\nu(j_{\\nu,k}x)\\,dx = 0\\) for \\(m \\neq k\\).</li>
        </ol>
    </div>
</div>

<div class="env-block example">
    <div name="env-title">Example: \\(J_{1/2}\\) and Trigonometric Functions</div>
    <div class="env-body">
        <p>For \\(\\nu = 1/2\\), the Frobenius series simplifies dramatically:</p>
        \\[J_{1/2}(x) = \\sqrt{\\frac{2}{\\pi x}}\\sin x.\\]
        <p>Similarly, \\(J_{-1/2}(x) = \\sqrt{\\frac{2}{\\pi x}}\\cos x\\). The "simplest" Bessel functions are just rescaled trig functions! This is not a coincidence: it reflects the connection between Bessel's equation and the spherical wave equation.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-bessel-functions"></div>
<div class="viz-placeholder" data-viz="viz-bessel-zeros"></div>
`,
            visualizations: [
                {
                    id: 'viz-bessel-functions',
                    title: 'Bessel Functions \\(J_n(x)\\) and \\(Y_n(x)\\)',
                    description: 'Bessel functions of the first kind \\(J_n\\) (solid) and second kind \\(Y_n\\) (dashed). Use the slider to change the order \\(n\\). Notice how \\(J_n\\) remains finite at the origin while \\(Y_n\\) diverges.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 200, scale: 25
                        });

                        var order = 0;

                        VizEngine.createSlider(controls, 'n', 0, 5, order, 1, function(v) {
                            order = Math.round(v);
                            draw();
                        });

                        // Compute J_n(x) via series
                        function besselJ(n, x) {
                            if (x === 0) return n === 0 ? 1 : 0;
                            var sum = 0;
                            for (var m = 0; m <= 40; m++) {
                                var num = Math.pow(-1, m) * Math.pow(x / 2, 2 * m + n);
                                var denom = 1;
                                for (var i = 1; i <= m; i++) denom *= i;
                                for (var i = 1; i <= m + n; i++) denom *= i;
                                sum += num / denom;
                            }
                            return sum;
                        }

                        // Compute Y_n(x) via Neumann series approximation
                        function besselY(n, x) {
                            if (x <= 0) return NaN;
                            var gamma = 0.5772156649;
                            if (n === 0) {
                                var y = (2 / Math.PI) * (Math.log(x / 2) + gamma) * besselJ(0, x);
                                var sum = 0;
                                for (var m = 1; m <= 30; m++) {
                                    var Hm = 0;
                                    for (var k = 1; k <= m; k++) Hm += 1 / k;
                                    var num = Math.pow(-1, m + 1) * Hm * Math.pow(x / 2, 2 * m);
                                    var denom = 1;
                                    for (var i = 1; i <= m; i++) denom *= i;
                                    denom = denom * denom;
                                    sum += num / denom;
                                }
                                return y + (2 / Math.PI) * sum;
                            }
                            // For n>0 use cross-product relation (crude approximation)
                            var eps = 0.001;
                            var nuP = n + eps;
                            var JnuP = besselJnu(nuP, x);
                            var JnuN = besselJnu(-nuP, x);
                            return (JnuP * Math.cos(nuP * Math.PI) - JnuN) / Math.sin(nuP * Math.PI);
                        }

                        function besselJnu(nu, x) {
                            if (x === 0) return nu === 0 ? 1 : 0;
                            var sum = 0;
                            for (var m = 0; m <= 40; m++) {
                                var num = Math.pow(-1, m) * Math.pow(x / 2, 2 * m + nu);
                                var denom = 1;
                                for (var i = 1; i <= m; i++) denom *= i;
                                // Gamma(m+nu+1) approximation
                                var g = gammaFunc(m + nu + 1);
                                sum += num / (denom * g);
                            }
                            return sum;
                        }

                        function gammaFunc(z) {
                            // Stirling + Lanczos for moderate z
                            if (z <= 0 && z === Math.floor(z)) return Infinity;
                            if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gammaFunc(1 - z));
                            z -= 1;
                            var g = 7;
                            var c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028,
                                     771.32342877765313, -176.61502916214059, 12.507343278686905,
                                     -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
                            var x = c[0];
                            for (var i = 1; i < g + 2; i++) x += c[i] / (z + i);
                            var t = z + g + 0.5;
                            return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
                        }

                        var besselColors = [
                            viz.colors.blue, viz.colors.teal, viz.colors.orange,
                            viz.colors.green, viz.colors.purple, viz.colors.pink
                        ];

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMax = (viz.width - viz.originX) / viz.scale;
                            var n = order;

                            // J_n
                            viz.drawFunction(function(x) {
                                return besselJ(n, x);
                            }, 0.01, xMax, besselColors[n % besselColors.length], 2.5, 600);

                            // Y_n (dashed)
                            var ctx = viz.ctx;
                            ctx.setLineDash([6, 4]);
                            viz.drawFunction(function(x) {
                                var v = besselY(n, x);
                                if (!isFinite(v) || v < -3) return NaN;
                                return Math.max(v, -3);
                            }, 0.05, xMax, viz.colors.red, 1.5, 600);
                            ctx.setLineDash([]);

                            viz.screenText('J_' + n + '(x)', viz.width / 2 - 40, 20, besselColors[n % besselColors.length], 14);
                            viz.screenText('Y_' + n + '(x)', viz.width / 2 + 40, 20, viz.colors.red, 14);

                            // Mark J_n(0)
                            var j0 = besselJ(n, 0);
                            viz.drawPoint(0, j0, besselColors[n % besselColors.length], 'J_' + n + '(0)=' + j0.toFixed(0), 4);
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-bessel-zeros',
                    title: 'Zeros of Bessel Functions',
                    description: 'The zeros of \\(J_n(x)\\) play a crucial role in boundary-value problems on circular domains. This visualization shows the first several zeros for different orders, highlighting their near-regular spacing for large arguments.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 320,
                            originX: 60, originY: 200, scale: 18
                        });

                        var order = 0;

                        VizEngine.createSlider(controls, 'n', 0, 5, order, 1, function(v) {
                            order = Math.round(v);
                            draw();
                        });

                        function besselJ(n, x) {
                            if (x === 0) return n === 0 ? 1 : 0;
                            var sum = 0;
                            for (var m = 0; m <= 40; m++) {
                                var num = Math.pow(-1, m) * Math.pow(x / 2, 2 * m + n);
                                var denom = 1;
                                for (var i = 1; i <= m; i++) denom *= i;
                                for (var i = 1; i <= m + n; i++) denom *= i;
                                sum += num / denom;
                            }
                            return sum;
                        }

                        function findZeros(n, xMax, count) {
                            var zeros = [];
                            var dx = 0.01;
                            var prev = besselJ(n, dx);
                            for (var x = 2 * dx; x < xMax && zeros.length < count; x += dx) {
                                var curr = besselJ(n, x);
                                if (prev * curr < 0) {
                                    // bisection
                                    var a = x - dx, b = x;
                                    for (var i = 0; i < 50; i++) {
                                        var mid = (a + b) / 2;
                                        if (besselJ(n, a) * besselJ(n, mid) < 0) b = mid;
                                        else a = mid;
                                    }
                                    zeros.push((a + b) / 2);
                                }
                                prev = curr;
                            }
                            return zeros;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(2);
                            viz.drawAxes();

                            var xMax = (viz.width - viz.originX) / viz.scale;
                            var n = order;

                            viz.drawFunction(function(x) {
                                return besselJ(n, x);
                            }, 0.01, xMax, viz.colors.blue, 2, 800);

                            // Find and mark zeros
                            var zeros = findZeros(n, xMax, 10);
                            for (var i = 0; i < zeros.length; i++) {
                                viz.drawPoint(zeros[i], 0, viz.colors.orange, 'j_{' + n + ',' + (i + 1) + '}', 5);
                            }

                            viz.screenText('Zeros of J_' + n + '(x)', viz.width / 2, 20, viz.colors.white, 14);

                            // Show spacing between consecutive zeros
                            if (zeros.length >= 2) {
                                var spacings = [];
                                for (var i = 1; i < zeros.length; i++) {
                                    spacings.push((zeros[i] - zeros[i - 1]).toFixed(2));
                                }
                                viz.screenText('Spacings: ' + spacings.join(', '), viz.width / 2, viz.height - 15, viz.colors.teal, 10);
                                viz.screenText('\u03C0 \u2248 3.14 (asymptotic spacing)', viz.width / 2, viz.height - 30, viz.colors.text, 10);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that \\(J_0\'(x) = -J_1(x)\\) by differentiating the series for \\(J_0\\) term by term.',
                    hint: 'Differentiate \\(J_0(x) = \\sum_{m=0}^{\\infty} \\frac{(-1)^m}{(m!)^2}(x/2)^{2m}\\) and compare with \\(J_1(x) = \\sum_{m=0}^{\\infty} \\frac{(-1)^m}{m!(m+1)!}(x/2)^{2m+1}\\).',
                    solution: '\\(J_0(x) = \\sum_{m=0}^{\\infty} \\frac{(-1)^m}{(m!)^2}\\left(\\frac{x}{2}\\right)^{2m}\\). Differentiating: \\(J_0\'(x) = \\sum_{m=1}^{\\infty} \\frac{(-1)^m \\cdot 2m}{(m!)^2 \\cdot 2^{2m}} x^{2m-1} = \\sum_{m=1}^{\\infty} \\frac{(-1)^m}{(m-1)! \\cdot m!} \\left(\\frac{x}{2}\\right)^{2m-1}\\). Shifting index \\(k = m-1\\): \\(= \\sum_{k=0}^{\\infty} \\frac{(-1)^{k+1}}{k!(k+1)!}(x/2)^{2k+1} = -J_1(x)\\). \\(\\checkmark\\)'
                },
                {
                    question: 'The vibrating circular membrane (drum) of radius \\(a\\) has radial modes satisfying \\(J_n(k_{nm}a) = 0\\). If \\(a = 1\\), what are the first three resonant wavenumbers for the \\(n=0\\) mode?',
                    hint: 'You need the first three positive zeros of \\(J_0(x)\\): \\(j_{0,1} \\approx 2.405\\), \\(j_{0,2} \\approx 5.520\\), \\(j_{0,3} \\approx 8.654\\).',
                    solution: 'The resonant wavenumbers are \\(k_{0m} = j_{0,m}/a = j_{0,m}\\) (since \\(a=1\\)). So \\(k_{01} \\approx 2.405\\), \\(k_{02} \\approx 5.520\\), \\(k_{03} \\approx 8.654\\). The frequencies are proportional to these, and their ratios \\(1 : 2.295 : 3.598\\) are <em>not</em> harmonic (integer multiples), which is why drums produce noise rather than pure tones.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Legendre Polynomials
        // ================================================================
        {
            id: 'sec-legendre',
            title: 'Legendre Polynomials',
            content: `
<h2>Legendre Polynomials</h2>

<div class="env-block intuition">
    <div class="env-title">From Spherical Geometry</div>
    <div class="env-body">
        <p>Just as Bessel functions arise from cylindrical symmetry, Legendre polynomials arise from spherical symmetry. Solving Laplace's equation \\(\\nabla^2 \\phi = 0\\) in spherical coordinates separates into a radial part and an angular part. The angular part, with the substitution \\(x = \\cos\\theta\\), is Legendre's equation.</p>
    </div>
</div>

<p>Legendre's equation:</p>

\\[
(1-x^2)y'' - 2xy' + \\ell(\\ell+1)y = 0, \\quad \\ell = 0, 1, 2, \\ldots
\\]

<p>The points \\(x = \\pm 1\\) are regular singular points. But something remarkable happens when \\(\\ell\\) is a non-negative integer: the power series solution (expanded about \\(x_0 = 0\\), an ordinary point) <strong>terminates</strong>, producing a polynomial.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Legendre Polynomials)</div>
    <div class="env-body">
        <p>The <strong>Legendre polynomial</strong> \\(P_\\ell(x)\\) is the polynomial solution of Legendre's equation, normalized so that \\(P_\\ell(1) = 1\\). Explicitly (Rodrigues' formula):</p>
        \\[P_\\ell(x) = \\frac{1}{2^\\ell \\,\\ell!} \\frac{d^\\ell}{dx^\\ell}(x^2 - 1)^\\ell.\\]
    </div>
</div>

<p>The first several Legendre polynomials are:</p>
\\[
\\begin{aligned}
P_0(x) &= 1, \\\\
P_1(x) &= x, \\\\
P_2(x) &= \\tfrac{1}{2}(3x^2 - 1), \\\\
P_3(x) &= \\tfrac{1}{2}(5x^3 - 3x), \\\\
P_4(x) &= \\tfrac{1}{8}(35x^4 - 30x^2 + 3), \\\\
P_5(x) &= \\tfrac{1}{8}(63x^5 - 70x^3 + 15x), \\\\
P_6(x) &= \\tfrac{1}{16}(231x^6 - 315x^4 + 105x^2 - 5).
\\end{aligned}
\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 9.4 (Orthogonality of Legendre Polynomials)</div>
    <div class="env-body">
        <p>The Legendre polynomials form an orthogonal set on \\([-1, 1]\\):</p>
        \\[\\int_{-1}^{1} P_m(x)\\,P_n(x)\\,dx = \\frac{2}{2n+1}\\,\\delta_{mn},\\]
        <p>where \\(\\delta_{mn}\\) is the Kronecker delta. Moreover, \\(\\{P_n\\}_{n=0}^{\\infty}\\) is a complete orthogonal basis for \\(L^2[-1,1]\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch (Orthogonality)</div>
    <div class="env-body">
        <p>If \\(m \\neq n\\), both \\(P_m\\) and \\(P_n\\) satisfy Legendre's equation with different eigenvalues \\(\\lambda_m = m(m+1)\\) and \\(\\lambda_n = n(n+1)\\). Writing the equation in self-adjoint form:</p>
        \\[\\frac{d}{dx}\\left[(1-x^2)\\frac{dP_\\ell}{dx}\\right] + \\ell(\\ell+1)P_\\ell = 0,\\]
        <p>and applying the standard Sturm-Liouville orthogonality argument (multiply one equation by the other solution, subtract, integrate, use boundary conditions) gives \\(\\int_{-1}^{1} P_m P_n\\,dx = 0\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Legendre Expansion</div>
    <div class="env-body">
        <p>Expand \\(f(x) = x^3\\) in Legendre polynomials on \\([-1,1]\\).</p>
        <p>Since \\(P_1(x) = x\\) and \\(P_3(x) = (5x^3 - 3x)/2\\), we can solve: \\(x^3 = \\frac{2}{5}P_3(x) + \\frac{3}{5}P_1(x)\\).</p>
        <p>This is exact (no truncation error), because \\(x^3\\) is a polynomial of degree 3 and \\(\\{P_0, P_1, P_2, P_3\\}\\) spans all polynomials of degree \\(\\leq 3\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-legendre-polynomials"></div>
`,
            visualizations: [
                {
                    id: 'viz-legendre-polynomials',
                    title: 'Legendre Polynomials \\(P_0\\) through \\(P_6\\) and Orthogonality',
                    description: 'Toggle individual Legendre polynomials to display them. The panel on the right shows the inner product \\(\\langle P_m, P_n \\rangle\\) for the selected pair, confirming orthogonality.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 230, originY: 220, scale: 140
                        });

                        var showP = [true, true, false, false, false, false, false];
                        var pairM = 0, pairN = 1;

                        var colors = [
                            viz.colors.blue, viz.colors.teal, viz.colors.orange,
                            viz.colors.green, viz.colors.purple, viz.colors.pink, viz.colors.yellow
                        ];

                        for (var i = 0; i <= 6; i++) {
                            (function(idx) {
                                VizEngine.createButton(controls, 'P_' + idx, function() {
                                    showP[idx] = !showP[idx];
                                    draw();
                                });
                            })(i);
                        }

                        VizEngine.createSlider(controls, 'Pair m', 0, 6, pairM, 1, function(v) { pairM = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'Pair n', 0, 6, pairN, 1, function(v) { pairN = Math.round(v); draw(); });

                        function legendreP(n, x) {
                            if (n === 0) return 1;
                            if (n === 1) return x;
                            var pm2 = 1, pm1 = x;
                            for (var k = 2; k <= n; k++) {
                                var pk = ((2 * k - 1) * x * pm1 - (k - 1) * pm2) / k;
                                pm2 = pm1;
                                pm1 = pk;
                            }
                            return pm1;
                        }

                        function innerProduct(m, n) {
                            // Numerical integration via Simpson's rule
                            var N = 500;
                            var h = 2 / N;
                            var sum = 0;
                            for (var i = 0; i <= N; i++) {
                                var x = -1 + i * h;
                                var w = (i === 0 || i === N) ? 1 : (i % 2 === 0 ? 2 : 4);
                                sum += w * legendreP(m, x) * legendreP(n, x);
                            }
                            return sum * h / 3;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw axes manually for [-1,1] domain
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            // Plot each active polynomial
                            for (var i = 0; i <= 6; i++) {
                                if (!showP[i]) continue;
                                (function(idx) {
                                    viz.drawFunction(function(x) {
                                        return legendreP(idx, x);
                                    }, -1, 1, colors[idx], 2, 200);
                                })(i);
                            }

                            // Legend
                            var legX = 10, legY = 15;
                            ctx.font = '11px -apple-system,sans-serif';
                            for (var i = 0; i <= 6; i++) {
                                if (!showP[i]) continue;
                                ctx.fillStyle = colors[i];
                                ctx.textAlign = 'left';
                                ctx.fillText('P_' + i, legX, legY);
                                legY += 16;
                            }

                            // Orthogonality panel
                            var ip = innerProduct(pairM, pairN);
                            var exact = (pairM === pairN) ? 2 / (2 * pairM + 1) : 0;
                            viz.screenText(
                                '\u27E8P_' + pairM + ', P_' + pairN + '\u27E9 = ' + ip.toFixed(6) +
                                '  (exact: ' + exact.toFixed(6) + ')',
                                viz.width / 2, viz.height - 20,
                                pairM === pairN ? viz.colors.green : viz.colors.orange, 12
                            );

                            // Shade product P_m * P_n
                            if (pairM !== pairN) {
                                viz.shadeBetween(
                                    function() { return 0; },
                                    function(x) { return legendreP(pairM, x) * legendreP(pairN, x) * 0.3; },
                                    -1, 1, viz.colors.orange + '33'
                                );
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify the orthogonality \\(\\int_{-1}^{1} P_0(x)\\,P_2(x)\\,dx = 0\\) by direct computation.',
                    hint: '\\(P_0(x) = 1\\) and \\(P_2(x) = (3x^2-1)/2\\). Just integrate the product.',
                    solution: '\\(\\int_{-1}^{1} 1 \\cdot \\frac{1}{2}(3x^2-1)\\,dx = \\frac{1}{2}\\int_{-1}^{1}(3x^2-1)\\,dx = \\frac{1}{2}[x^3-x]_{-1}^{1} = \\frac{1}{2}[(1-1)-(-1+1)] = 0\\). \\(\\checkmark\\)'
                },
                {
                    question: 'Use Rodrigues\' formula to derive \\(P_3(x) = \\frac{1}{2}(5x^3 - 3x)\\).',
                    hint: '\\(P_3(x) = \\frac{1}{2^3 \\cdot 3!}\\frac{d^3}{dx^3}(x^2-1)^3\\). First expand \\((x^2-1)^3\\), then differentiate three times.',
                    solution: '\\((x^2-1)^3 = x^6 - 3x^4 + 3x^2 - 1\\). First derivative: \\(6x^5 - 12x^3 + 6x\\). Second: \\(30x^4 - 36x^2 + 6\\). Third: \\(120x^3 - 72x\\). Then \\(P_3 = \\frac{1}{8 \\cdot 6}(120x^3 - 72x) = \\frac{1}{48}(120x^3 - 72x) = \\frac{5x^3 - 3x}{2}\\). \\(\\checkmark\\)'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge to Sturm-Liouville Theory
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge: Toward Sturm-Liouville Theory',
            content: `
<h2>Bridge: Toward Sturm-Liouville Theory</h2>

<div class="env-block intuition">
    <div class="env-title">A Unifying Framework</div>
    <div class="env-body">
        <p>Bessel functions and Legendre polynomials share a remarkable structural similarity: both arise as eigenfunctions of a self-adjoint differential operator, both are orthogonal with respect to a weight function, and both form complete bases for expanding "arbitrary" functions. This is not a coincidence; it is the Sturm-Liouville theorem at work.</p>
    </div>
</div>

<p>A <strong>Sturm-Liouville problem</strong> is a boundary value problem of the form:</p>

\\[
\\frac{d}{dx}\\left[p(x)\\,\\frac{dy}{dx}\\right] + [q(x) + \\lambda\\,w(x)]\\,y = 0, \\quad a < x < b,
\\]

<p>with boundary conditions at \\(x = a\\) and \\(x = b\\), where \\(p(x) > 0\\), \\(w(x) > 0\\) (the <em>weight function</em>), and \\(\\lambda\\) is the eigenvalue.</p>

<h3>Bessel's Equation as a Sturm-Liouville Problem</h3>

<p>For the eigenvalue problem \\(x^2 y'' + xy' + (\\lambda x^2 - \\nu^2)y = 0\\) on \\([0, a]\\), dividing by \\(x\\):</p>

\\[
\\frac{d}{dx}\\left[x\\,\\frac{dy}{dx}\\right] + \\left(\\lambda x - \\frac{\\nu^2}{x}\\right)y = 0.
\\]

<p>This is Sturm-Liouville form with \\(p(x) = x\\), \\(q(x) = -\\nu^2/x\\), \\(w(x) = x\\). The eigenvalues \\(\\lambda_m = (j_{\\nu,m}/a)^2\\) are determined by the boundary condition \\(y(a) = 0\\).</p>

<h3>Legendre's Equation as a Sturm-Liouville Problem</h3>

<p>Legendre's equation is already in self-adjoint form:</p>

\\[
\\frac{d}{dx}\\left[(1-x^2)\\,\\frac{dy}{dx}\\right] + \\ell(\\ell+1)\\,y = 0.
\\]

<p>Here \\(p(x) = 1-x^2\\), \\(w(x) = 1\\), \\(\\lambda = \\ell(\\ell+1)\\). Note that \\(p(\\pm 1) = 0\\), so the boundary conditions are automatically satisfied (the "singular" Sturm-Liouville case).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.5 (Sturm-Liouville, Preview)</div>
    <div class="env-body">
        <p>For a regular Sturm-Liouville problem:</p>
        <ol>
            <li>The eigenvalues \\(\\lambda_1 < \\lambda_2 < \\cdots \\to \\infty\\) are real and form an increasing sequence.</li>
            <li>The eigenfunctions \\(\\{\\phi_n\\}\\) are orthogonal with respect to the weight \\(w(x)\\): \\(\\int_a^b w(x)\\,\\phi_m(x)\\,\\phi_n(x)\\,dx = 0\\) for \\(m \\neq n\\).</li>
            <li>The eigenfunctions form a <strong>complete</strong> orthogonal basis: any "reasonable" function can be expanded as \\(f(x) = \\sum c_n \\phi_n(x)\\).</li>
            <li>The \\(n\\)-th eigenfunction \\(\\phi_n\\) has exactly \\(n-1\\) zeros in \\((a, b)\\) (the oscillation theorem).</li>
        </ol>
    </div>
</div>

<p>The table below summarizes the unifying pattern:</p>

<table style="width:100%;border-collapse:collapse;margin:16px 0;">
<thead>
<tr style="border-bottom:2px solid #30363d;">
    <th style="padding:8px;text-align:left;color:#8b949e;">Equation</th>
    <th style="padding:8px;text-align:left;color:#8b949e;">\\(p(x)\\)</th>
    <th style="padding:8px;text-align:left;color:#8b949e;">\\(w(x)\\)</th>
    <th style="padding:8px;text-align:left;color:#8b949e;">Eigenfunctions</th>
    <th style="padding:8px;text-align:left;color:#8b949e;">Eigenvalues</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:8px;">Legendre</td>
    <td style="padding:8px;">\\(1-x^2\\)</td>
    <td style="padding:8px;">\\(1\\)</td>
    <td style="padding:8px;">\\(P_n(x)\\)</td>
    <td style="padding:8px;">\\(n(n+1)\\)</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:8px;">Bessel</td>
    <td style="padding:8px;">\\(x\\)</td>
    <td style="padding:8px;">\\(x\\)</td>
    <td style="padding:8px;">\\(J_\\nu(j_{\\nu,m}x/a)\\)</td>
    <td style="padding:8px;">\\((j_{\\nu,m}/a)^2\\)</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:8px;">Fourier (\\(-\\pi,\\pi\\))</td>
    <td style="padding:8px;">\\(1\\)</td>
    <td style="padding:8px;">\\(1\\)</td>
    <td style="padding:8px;">\\(\\sin nx, \\cos nx\\)</td>
    <td style="padding:8px;">\\(n^2\\)</td>
</tr>
</tbody>
</table>

<p>The Sturm-Liouville theorem tells us that Fourier series, Legendre expansions, and Bessel-Fourier series are all instances of the same phenomenon. This unified perspective, connecting to spectral theory and functional analysis, will be developed further when we study PDEs.</p>

<div class="env-block remark">
    <div class="env-title">Looking Ahead</div>
    <div class="env-body">
        <p>The Frobenius method is a local tool: it finds solutions near a single singular point. The Laplace transform (Chapters 10--11) is a global tool: it converts an ODE into an algebraic equation. Together with the Sturm-Liouville framework, they form the core analytical toolkit for linear ODEs and the PDEs built upon them.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-sturm-liouville-preview"></div>
`,
            visualizations: [
                {
                    id: 'viz-sturm-liouville-preview',
                    title: 'Sturm-Liouville Eigenfunctions: A Unified View',
                    description: 'Compare the eigenfunctions of three Sturm-Liouville problems. Each eigenfunction has exactly n-1 zeros in the interior of the domain (oscillation theorem). Toggle between Fourier, Legendre, and Bessel.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 240, scale: 70
                        });

                        var eqType = 0;
                        var nShow = 4;

                        VizEngine.createButton(controls, 'Fourier', function() { eqType = 0; draw(); });
                        VizEngine.createButton(controls, 'Legendre', function() { eqType = 1; draw(); });
                        VizEngine.createButton(controls, 'Bessel (J_0)', function() { eqType = 2; draw(); });

                        VizEngine.createSlider(controls, '# modes', 1, 6, nShow, 1, function(v) {
                            nShow = Math.round(v);
                            draw();
                        });

                        function legendreP(n, x) {
                            if (n === 0) return 1;
                            if (n === 1) return x;
                            var pm2 = 1, pm1 = x;
                            for (var k = 2; k <= n; k++) {
                                var pk = ((2 * k - 1) * x * pm1 - (k - 1) * pm2) / k;
                                pm2 = pm1;
                                pm1 = pk;
                            }
                            return pm1;
                        }

                        function besselJ(nu, x) {
                            var sum = 0;
                            for (var m = 0; m <= 30; m++) {
                                var num = Math.pow(-1, m) * Math.pow(x / 2, 2 * m + nu);
                                var denom = 1;
                                for (var i = 1; i <= m; i++) denom *= i;
                                for (var i = 1; i <= m + Math.round(nu); i++) denom *= i;
                                sum += num / denom;
                            }
                            return sum;
                        }

                        // Known zeros of J_0
                        var j0zeros = [2.4048, 5.5201, 8.6537, 11.7915, 14.9309, 18.0711];

                        var modeColors = [
                            viz.colors.blue, viz.colors.teal, viz.colors.orange,
                            viz.colors.green, viz.colors.purple, viz.colors.pink
                        ];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var names = ['Fourier: sin(nx)', 'Legendre: P_n(x)', 'Bessel: J_0(j_{0,n}x)'];
                            viz.screenText(names[eqType], viz.width / 2, 20, viz.colors.white, 14);

                            if (eqType === 0) {
                                // Fourier on [0, pi], scale to [-2,2]
                                viz.drawGrid(0.5);
                                viz.drawAxes();
                                for (var n = 1; n <= nShow; n++) {
                                    (function(nn) {
                                        viz.drawFunction(function(x) {
                                            return Math.sin(nn * x * Math.PI / 2);
                                        }, -2, 2, modeColors[(nn - 1) % modeColors.length], 2, 300);
                                    })(n);
                                }
                                viz.screenText('Domain: [-\u03C0, \u03C0] (scaled)', viz.width / 2, viz.height - 15, viz.colors.text, 10);
                            } else if (eqType === 1) {
                                viz.drawGrid(0.5);
                                viz.drawAxes();
                                for (var n = 0; n < nShow; n++) {
                                    (function(nn) {
                                        viz.drawFunction(function(x) {
                                            return legendreP(nn, x);
                                        }, -1, 1, modeColors[nn % modeColors.length], 2, 200);
                                    })(n);
                                }
                                viz.screenText('Domain: [-1, 1]', viz.width / 2, viz.height - 15, viz.colors.text, 10);
                            } else {
                                viz.drawGrid(0.5);
                                viz.drawAxes();
                                for (var n = 0; n < nShow && n < j0zeros.length; n++) {
                                    (function(nn) {
                                        viz.drawFunction(function(x) {
                                            return besselJ(0, j0zeros[nn] * x);
                                        }, 0, 1.5, modeColors[nn % modeColors.length], 2, 200);
                                    })(n);
                                }
                                viz.screenText('Domain: [0, 1]', viz.width / 2, viz.height - 15, viz.colors.text, 10);
                            }

                            // Mode legend
                            for (var n = 0; n < nShow; n++) {
                                var label = eqType === 0 ? 'sin(' + (n + 1) + 'x)' :
                                           eqType === 1 ? 'P_' + n : 'J_0(j_{0,' + (n + 1) + '}x)';
                                ctx.fillStyle = modeColors[n % modeColors.length];
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText(label, 10, 50 + n * 15);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that Legendre\'s equation can be written in self-adjoint (Sturm-Liouville) form \\(\\frac{d}{dx}[(1-x^2)y\'] + \\ell(\\ell+1)y = 0\\) by verifying the product rule.',
                    hint: 'Expand \\(\\frac{d}{dx}[(1-x^2)y\']\\) using the product rule and compare with the standard form \\((1-x^2)y\'\' - 2xy\' + \\ell(\\ell+1)y = 0\\).',
                    solution: '\\(\\frac{d}{dx}[(1-x^2)y\'] = (1-x^2)y\'\' + (-2x)y\' = (1-x^2)y\'\' - 2xy\'\\). Adding \\(\\ell(\\ell+1)y\\) gives exactly Legendre\'s equation. \\(\\checkmark\\)'
                },
                {
                    question: 'The eigenvalue of the \\(n\\)-th Legendre polynomial is \\(\\lambda_n = n(n+1)\\). Verify that \\(P_3(x) = (5x^3-3x)/2\\) has exactly 2 zeros in \\((-1,1)\\), consistent with the oscillation theorem.',
                    hint: 'Set \\(P_3(x) = 0\\) and solve. Factor out \\(x\\).',
                    solution: '\\(P_3(x) = \\frac{x}{2}(5x^2-3) = 0\\) gives \\(x = 0\\) or \\(x^2 = 3/5\\), i.e., \\(x = \\pm\\sqrt{3/5} \\approx \\pm 0.775\\). All three zeros are in \\((-1,1)\\). Wait, that is 3 zeros, but \\(P_3\\) is the eigenfunction for \\(n=3\\), which should have \\(n = 3\\) zeros in \\((-1,1)\\) (since \\(P_n\\) is a degree-\\(n\\) polynomial with all \\(n\\) zeros in \\((-1,1)\\)). The oscillation theorem states the \\(n\\)-th eigenfunction has \\(n\\) interior zeros for this problem (counting starts at \\(n=0\\); \\(P_0 = 1\\) has 0 zeros). \\(\\checkmark\\)'
                },
                {
                    question: 'Write down the Sturm-Liouville form of Bessel\'s equation of order \\(\\nu\\) and identify \\(p(x)\\), \\(q(x)\\), \\(w(x)\\), and \\(\\lambda\\).',
                    hint: 'Start from \\(x^2y\'\' + xy\' + (\\lambda x^2 - \\nu^2)y = 0\\) and divide by \\(x\\) to get \\((xy\')\\prime + (\\lambda x - \\nu^2/x)y = 0\\).',
                    solution: 'Dividing \\(x^2y\'\' + xy\' + (\\lambda x^2 - \\nu^2)y = 0\\) by \\(x\\): \\(xy\'\' + y\' + (\\lambda x - \\nu^2/x)y = 0\\), which is \\(\\frac{d}{dx}[xy\'] + (\\lambda x - \\nu^2/x)y = 0\\). So \\(p(x) = x\\), \\(q(x) = -\\nu^2/x\\), \\(w(x) = x\\), \\(\\lambda = \\) eigenvalue parameter. The weight \\(w(x) = x\\) explains why Bessel orthogonality has the factor \\(x\\) in the integrand.'
                }
            ]
        }
    ]
});
