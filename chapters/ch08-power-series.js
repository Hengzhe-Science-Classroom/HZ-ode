window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch08',
    number: 8,
    title: 'Power Series Solutions',
    subtitle: 'When closed-form solutions don\'t exist, series save the day',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why Power Series?</h2>

<div class="env-block intuition">
    <div class="env-title">The Limits of Closed Form</div>
    <div class="env-body">
        <p>Every technique we have learned so far (integrating factors, characteristic equations, undetermined coefficients, variation of parameters) produces solutions in terms of elementary functions: exponentials, sines, cosines, polynomials. But most differential equations do not have elementary solutions. Consider the innocent-looking equation</p>
        \\[y'' - xy = 0.\\]
        <p>No combination of exponentials, trig functions, or polynomials solves it. Yet the equation arises naturally in quantum mechanics (the Airy equation), optics, and fluid dynamics. We need a more general approach.</p>
    </div>
</div>

<p>The idea is simple and powerful: assume the solution can be written as a power series</p>
\\[y(x) = \\sum_{n=0}^{\\infty} a_n x^n = a_0 + a_1 x + a_2 x^2 + a_3 x^3 + \\cdots\\]
<p>and then determine the coefficients \\(a_n\\) by substituting into the ODE. This converts a differential equation into an algebraic recurrence relation for the coefficients.</p>

<h3>What Power Series Offer</h3>

<ul>
    <li><strong>Universality:</strong> Every analytic ODE has power series solutions near ordinary points, even when no closed-form expression exists.</li>
    <li><strong>Computability:</strong> The recurrence relation lets us compute as many terms as needed for any desired accuracy.</li>
    <li><strong>Structure:</strong> The radius of convergence reveals the solution's domain, and the coefficients encode all the equation's information.</li>
</ul>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>Power series solutions were pioneered by Euler and systematized by Fuchs and Frobenius in the 19th century. The method connects differential equations to complex analysis: the radius of convergence is determined by singularities in the complex plane, even when we only care about real solutions.</p>
    </div>
</div>

<h3>A Preview of the Method</h3>

<p>Consider the simple equation \\(y' = y\\) with \\(y(0) = 1\\). We know the answer is \\(e^x\\), but let us rediscover it via series. Assume \\(y = \\sum a_n x^n\\). Then \\(y' = \\sum_{n=1}^{\\infty} n a_n x^{n-1} = \\sum_{n=0}^{\\infty} (n+1)a_{n+1} x^n\\). Setting \\(y' = y\\):</p>
\\[(n+1)a_{n+1} = a_n \\quad \\Longrightarrow \\quad a_{n+1} = \\frac{a_n}{n+1}.\\]
<p>With \\(a_0 = 1\\): \\(a_1 = 1,\\; a_2 = 1/2,\\; a_3 = 1/6, \\ldots\\), giving \\(a_n = 1/n!\\). The series is \\(\\sum x^n/n! = e^x\\). The method works.</p>

<div class="viz-placeholder" data-viz="viz-series-convergence"></div>
`,
            visualizations: [
                {
                    id: 'viz-series-convergence',
                    title: 'Power Series Partial Sums Converging to a Solution',
                    description: 'Watch successive partial sums of the power series \\(e^x = \\sum_{n=0}^{N} x^n/n!\\) converge to the true solution. Increase N to see the approximation improve. The series converges for all \\(x\\), but convergence is slower for larger \\(|x|\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 200, originY: 280, scale: 50
                        });

                        var N = 3;
                        var animating = false;
                        var animN = 0;

                        var slider = VizEngine.createSlider(controls, 'Terms N', 1, 15, N, 1, function(v) {
                            N = Math.round(v);
                            draw();
                        });

                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) return;
                            animating = true;
                            animN = 1;
                            function step() {
                                if (animN > 15) { animating = false; return; }
                                N = animN;
                                slider.value = N;
                                slider.dispatchEvent(new Event('input'));
                                draw();
                                animN++;
                                setTimeout(step, 400);
                            }
                            step();
                        });

                        function factorial(n) {
                            var r = 1;
                            for (var i = 2; i <= n; i++) r *= i;
                            return r;
                        }

                        function partialExp(x, terms) {
                            var s = 0;
                            for (var n = 0; n < terms; n++) {
                                s += Math.pow(x, n) / factorial(n);
                            }
                            return s;
                        }

                        var seriesColors = [
                            viz.colors.blue, viz.colors.teal, viz.colors.green, viz.colors.orange,
                            viz.colors.purple, viz.colors.red, viz.colors.yellow, viz.colors.pink,
                            viz.colors.blue, viz.colors.teal, viz.colors.green, viz.colors.orange,
                            viz.colors.purple, viz.colors.red, viz.colors.yellow, viz.colors.pink
                        ];

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // True e^x
                            viz.drawFunction(Math.exp, -4, 3, viz.colors.white, 2.5);

                            // Partial sums
                            for (var k = 1; k <= N; k++) {
                                var kk = k;
                                (function(terms) {
                                    var alpha = terms === N ? 'cc' : '44';
                                    var lw = terms === N ? 2.5 : 1;
                                    viz.drawFunction(function(x) { return partialExp(x, terms); }, -4, 3, seriesColors[terms - 1] + alpha, lw);
                                })(kk);
                            }

                            // Labels
                            var ctx = viz.ctx;
                            viz.screenText('e^x (exact)', viz.width - 70, 30, viz.colors.white, 12);
                            viz.screenText('S_' + N + '(x) = sum of ' + N + ' terms', viz.width - 120, 50, seriesColors[N - 1], 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use the power series method to solve \\(y\' = 2xy\\) with \\(y(0)=1\\). Find the first five nonzero terms and identify the function.',
                    hint: 'Substitute \\(y = \\sum a_n x^n\\), compute \\(y\'\\), and match coefficients of \\(x^n\\). You should find \\(a_{n+1} = \\frac{2a_{n-1}}{n+1}\\) (with appropriate index shifts).',
                    solution: 'Setting \\(y = \\sum a_n x^n\\) and \\(y\' = \\sum (n+1)a_{n+1}x^n\\), the equation \\(y\' = 2xy\\) gives \\((n+1)a_{n+1} = 2a_{n-1}\\) for \\(n \\geq 1\\), with \\(a_1 = 0\\). Only even-indexed coefficients survive: \\(a_0 = 1, a_2 = 1, a_4 = 1/2, a_6 = 1/6, a_8 = 1/24\\). The series is \\(\\sum x^{2n}/n! = e^{x^2}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Ordinary Points
        // ================================================================
        {
            id: 'sec-ordinary-points',
            title: 'Ordinary Points',
            content: `
<h2>Ordinary and Singular Points</h2>

<p>Before applying the power series method, we need to know <em>where</em> it works. The answer depends on whether the expansion point is ordinary or singular.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Ordinary and Singular Points)</div>
    <div class="env-body">
        <p>Consider the second-order linear ODE in standard form:</p>
        \\[y'' + P(x)y' + Q(x)y = 0.\\]
        <p>A point \\(x_0\\) is an <strong>ordinary point</strong> if both \\(P(x)\\) and \\(Q(x)\\) are analytic (have convergent Taylor series) at \\(x_0\\). Otherwise, \\(x_0\\) is a <strong>singular point</strong>.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Classifying Points</div>
    <div class="env-body">
        <p>For \\(y'' + \\frac{1}{1-x^2}y = 0\\), we have \\(P(x) = 0\\) and \\(Q(x) = \\frac{1}{1-x^2}\\). The function \\(Q(x)\\) is analytic everywhere except \\(x = \\pm 1\\). So every point except \\(x = \\pm 1\\) is ordinary; the points \\(x = 1\\) and \\(x = -1\\) are singular.</p>
    </div>
</div>

<h3>The Guarantee: Existence of Series Solutions</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 8.1 (Existence of Power Series Solutions)</div>
    <div class="env-body">
        <p>If \\(x_0\\) is an ordinary point of</p>
        \\[y'' + P(x)y' + Q(x)y = 0,\\]
        <p>then the equation has two linearly independent solutions of the form</p>
        \\[y(x) = \\sum_{n=0}^{\\infty} a_n (x - x_0)^n,\\]
        <p>and each series converges at least on the interval \\(|x - x_0| < R\\), where \\(R\\) is the distance from \\(x_0\\) to the nearest singular point (in the complex plane).</p>
    </div>
</div>

<p>This theorem is remarkable: the radius of convergence is determined by singularities, potentially including complex ones. The equation \\(y'' + \\frac{1}{1+x^2}y = 0\\) has no real singular points, but \\(Q(x) = 1/(1+x^2)\\) has singularities at \\(x = \\pm i\\). Expanding about \\(x_0 = 0\\), the radius of convergence is \\(R = |i - 0| = 1\\), even though nothing "goes wrong" on the real line at \\(x = 1\\).</p>

<div class="env-block warning">
    <div class="env-title">Standard Form First</div>
    <div class="env-body">
        <p>Always convert to standard form \\(y'' + P(x)y' + Q(x)y = 0\\) before classifying points. For example, \\((1-x^2)y'' - 2xy' + \\ell(\\ell+1)y = 0\\) (Legendre's equation) has \\(P(x) = -2x/(1-x^2)\\) and \\(Q(x) = \\ell(\\ell+1)/(1-x^2)\\), which are singular at \\(x = \\pm 1\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-ordinary-vs-singular"></div>

<div class="viz-placeholder" data-viz="viz-radius-convergence"></div>
`,
            visualizations: [
                {
                    id: 'viz-ordinary-vs-singular',
                    title: 'Ordinary vs Singular Points',
                    description: 'Visualize the coefficient functions \\(P(x)\\) and \\(Q(x)\\) for several classic ODEs. Singular points appear as vertical asymptotes. Ordinary points are everywhere else.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 190, scale: 50
                        });

                        var eqIdx = 0;
                        var equations = [
                            {
                                name: 'Legendre: (1-x^2)y\'\' - 2xy\' + l(l+1)y = 0',
                                P: function(x) { return -2*x/(1-x*x); },
                                Q: function(x) { return 2/(1-x*x); },
                                singularities: [-1, 1],
                                pLabel: 'P(x) = -2x/(1-x^2)',
                                qLabel: 'Q(x) = 2/(1-x^2)'
                            },
                            {
                                name: 'Bessel: x^2 y\'\' + xy\' + (x^2 - n^2)y = 0',
                                P: function(x) { return 1/x; },
                                Q: function(x) { return 1 - 1/(x*x); },
                                singularities: [0],
                                pLabel: 'P(x) = 1/x',
                                qLabel: 'Q(x) = 1 - 1/x^2'
                            },
                            {
                                name: 'Airy: y\'\' - xy = 0',
                                P: function(x) { return 0; },
                                Q: function(x) { return -x; },
                                singularities: [],
                                pLabel: 'P(x) = 0',
                                qLabel: 'Q(x) = -x'
                            }
                        ];

                        VizEngine.createButton(controls, 'Legendre', function() { eqIdx = 0; draw(); });
                        VizEngine.createButton(controls, 'Bessel', function() { eqIdx = 1; draw(); });
                        VizEngine.createButton(controls, 'Airy', function() { eqIdx = 2; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var eq = equations[eqIdx];

                            // Draw P(x) in blue
                            viz.drawFunction(eq.P, -5, 5, viz.colors.blue, 2);
                            // Draw Q(x) in teal
                            viz.drawFunction(eq.Q, -5, 5, viz.colors.teal, 2);

                            // Mark singular points
                            for (var i = 0; i < eq.singularities.length; i++) {
                                var xs = eq.singularities[i];
                                var sx = viz.toScreen(xs, 0);
                                var ctx = viz.ctx;
                                ctx.strokeStyle = viz.colors.red;
                                ctx.lineWidth = 2;
                                ctx.setLineDash([6, 4]);
                                ctx.beginPath();
                                ctx.moveTo(sx[0], 0);
                                ctx.lineTo(sx[0], viz.height);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                viz.drawText(xs.toString(), xs, -3.2, viz.colors.red, 11);
                            }

                            // Labels
                            viz.screenText(eq.name, viz.width / 2, 18, viz.colors.white, 12);
                            viz.screenText(eq.pLabel, 100, viz.height - 40, viz.colors.blue, 11);
                            viz.screenText(eq.qLabel, 100, viz.height - 22, viz.colors.teal, 11);

                            if (eq.singularities.length === 0) {
                                viz.screenText('No singular points -- R = infinity', viz.width - 140, viz.height - 30, viz.colors.green, 11);
                            } else {
                                viz.screenText('Singular: x = ' + eq.singularities.join(', '), viz.width - 140, viz.height - 30, viz.colors.red, 11);
                            }
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-radius-convergence',
                    title: 'Radius of Convergence: Distance to Nearest Singularity',
                    description: 'The radius of convergence equals the distance from the expansion point \\(x_0\\) to the nearest singular point in the complex plane. Drag \\(x_0\\) to see how the radius changes. Even complex singularities (shown as crosses) limit the radius.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 190, scale: 60
                        });

                        // Singularities for (1+x^2)(1-x) = 0: x = i, -i, 1
                        var singReal = [[1, 0]];
                        var singComplex = [[0, 1], [0, -1]];
                        var allSing = singReal.concat(singComplex);

                        var x0 = viz.addDraggable('x0', 0, 0, viz.colors.green, 8, function() { draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var ctx = viz.ctx;

                            // Find nearest singularity
                            var minDist = Infinity;
                            for (var i = 0; i < allSing.length; i++) {
                                var dx = allSing[i][0] - x0.x;
                                var dy = allSing[i][1] - x0.y;
                                var d = Math.sqrt(dx * dx + dy * dy);
                                if (d < minDist) minDist = d;
                            }

                            // Draw convergence disk
                            if (minDist > 0.01 && minDist < 20) {
                                viz.drawCircle(x0.x, x0.y, minDist, viz.colors.green + '15', viz.colors.green + '66', 2);
                            }

                            // Draw real singularities as red dots
                            for (var j = 0; j < singReal.length; j++) {
                                viz.drawPoint(singReal[j][0], singReal[j][1], viz.colors.red, 'x=' + singReal[j][0], 6);
                            }

                            // Draw complex singularities as crosses
                            for (var k = 0; k < singComplex.length; k++) {
                                var sc = singComplex[k];
                                var sp = viz.toScreen(sc[0], sc[1]);
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 3;
                                ctx.beginPath();
                                ctx.moveTo(sp[0] - 6, sp[1] - 6); ctx.lineTo(sp[0] + 6, sp[1] + 6); ctx.stroke();
                                ctx.beginPath();
                                ctx.moveTo(sp[0] + 6, sp[1] - 6); ctx.lineTo(sp[0] - 6, sp[1] + 6); ctx.stroke();
                                var label = sc[1] > 0 ? 'x=i' : 'x=-i';
                                viz.drawText(label, sc[0] + 0.4, sc[1], viz.colors.orange, 11, 'left');
                            }

                            // Draw x0
                            viz.drawDraggables();

                            // Labels
                            viz.screenText('Equation: y\'\' + y/((1+x^2)(1-x)) = 0', viz.width / 2, 18, viz.colors.white, 12);
                            viz.screenText('Singularities: x = 1, x = +/-i', viz.width / 2, 36, viz.colors.text, 11);
                            viz.screenText('x_0 = (' + x0.x.toFixed(2) + ', ' + x0.y.toFixed(2) + ')', 80, viz.height - 40, viz.colors.green, 11);
                            viz.screenText('R = ' + minDist.toFixed(3), 80, viz.height - 22, viz.colors.green, 12);

                            // Axis labels
                            viz.drawText('Re', 4, 0.15, viz.colors.text, 11);
                            viz.drawText('Im', 0.15, 2.8, viz.colors.text, 11);
                        }
                        draw();
                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Classify \\(x=0\\) as ordinary or singular for Hermite\'s equation \\(y\'\' - 2xy\' + 2ny = 0\\). What is the radius of convergence of a power series solution about \\(x_0 = 0\\)?',
                    hint: 'Write in standard form: \\(P(x) = -2x\\), \\(Q(x) = 2n\\). Are these analytic at \\(x=0\\)?',
                    solution: 'In standard form, \\(P(x) = -2x\\) and \\(Q(x) = 2n\\) are both polynomials, hence analytic everywhere. So \\(x=0\\) is ordinary, and there are no singular points at all. The radius of convergence is \\(R = \\infty\\).'
                },
                {
                    question: 'For the equation \\((x^2 - 4)y\'\' + 3xy\' + y = 0\\), find all singular points and determine the radius of convergence of a series solution about \\(x_0 = 0\\).',
                    hint: 'Divide by \\(x^2 - 4\\) to get standard form. Where does the denominator vanish?',
                    solution: 'Standard form: \\(P(x) = 3x/(x^2-4)\\), \\(Q(x) = 1/(x^2-4)\\). Both are singular at \\(x = \\pm 2\\). The nearest singular point to \\(x_0 = 0\\) is at distance 2, so \\(R = 2\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: The Method
        // ================================================================
        {
            id: 'sec-method',
            title: 'The Method',
            content: `
<h2>Power Series Method: Step by Step</h2>

<div class="env-block intuition">
    <div class="env-title">The Core Idea</div>
    <div class="env-body">
        <p>Substitute \\(y = \\sum_{n=0}^{\\infty} a_n x^n\\) into the ODE, then match coefficients of each power \\(x^n\\) on both sides. Since a power series is zero if and only if all its coefficients are zero, this yields a system of equations (usually a recurrence relation) for the \\(a_n\\).</p>
    </div>
</div>

<h3>The Algorithm</h3>

<div class="env-block definition">
    <div class="env-title">Power Series Method (about \\(x_0 = 0\\))</div>
    <div class="env-body">
        <ol>
            <li><strong>Assume</strong> \\(y = \\sum_{n=0}^{\\infty} a_n x^n\\).</li>
            <li><strong>Differentiate</strong> term by term:
                \\[y' = \\sum_{n=1}^{\\infty} n a_n x^{n-1}, \\quad y'' = \\sum_{n=2}^{\\infty} n(n-1) a_n x^{n-2}.\\]
            </li>
            <li><strong>Substitute</strong> into the ODE.</li>
            <li><strong>Re-index</strong> all sums so they are indexed by the same power of \\(x\\).</li>
            <li><strong>Combine</strong> and set the coefficient of each \\(x^n\\) to zero.</li>
            <li><strong>Solve</strong> the resulting recurrence relation for \\(a_n\\) in terms of \\(a_0\\) and \\(a_1\\) (the two free constants for a second-order ODE).</li>
        </ol>
    </div>
</div>

<h3>Worked Example: \\(y'' + y = 0\\)</h3>

<p>We know the answer is \\(y = a_0 \\cos x + a_1 \\sin x\\). Let us verify with the power series method.</p>

<p><strong>Step 1-2.</strong> Let \\(y = \\sum a_n x^n\\), so \\(y'' = \\sum_{n=2}^{\\infty} n(n-1)a_n x^{n-2}\\).</p>

<p><strong>Step 3.</strong> Substituting into \\(y'' + y = 0\\):</p>
\\[\\sum_{n=2}^{\\infty} n(n-1)a_n x^{n-2} + \\sum_{n=0}^{\\infty} a_n x^n = 0.\\]

<p><strong>Step 4.</strong> Re-index the first sum: let \\(m = n-2\\), so \\(n = m+2\\):</p>
\\[\\sum_{m=0}^{\\infty} (m+2)(m+1)a_{m+2} x^m + \\sum_{m=0}^{\\infty} a_m x^m = 0.\\]

<p><strong>Step 5.</strong> Combine:</p>
\\[\\sum_{m=0}^{\\infty} \\left[(m+2)(m+1)a_{m+2} + a_m\\right] x^m = 0.\\]

<p><strong>Step 6.</strong> Recurrence: \\(a_{m+2} = -\\frac{a_m}{(m+2)(m+1)}\\).</p>

<p>Starting from \\(a_0\\): \\(a_2 = -a_0/2!\\), \\(a_4 = a_0/4!\\), \\(a_6 = -a_0/6!\\), ... This gives \\(y_1 = a_0 \\sum_{k=0}^{\\infty} \\frac{(-1)^k x^{2k}}{(2k)!} = a_0 \\cos x\\).</p>

<p>Starting from \\(a_1\\): \\(a_3 = -a_1/3!\\), \\(a_5 = a_1/5!\\), ... This gives \\(y_2 = a_1 \\sum_{k=0}^{\\infty} \\frac{(-1)^k x^{2k+1}}{(2k+1)!} = a_1 \\sin x\\).</p>

<div class="env-block remark">
    <div class="env-title">Key Observation</div>
    <div class="env-body">
        <p>A second-order ODE at an ordinary point always yields a recurrence with two free parameters (\\(a_0\\) and \\(a_1\\)), producing two linearly independent solutions. The general solution is their linear combination.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-recurrence-table"></div>
`,
            visualizations: [
                {
                    id: 'viz-recurrence-table',
                    title: 'Recurrence Relation: Step-by-Step Coefficient Builder',
                    description: 'Watch the recurrence relation generate coefficients one at a time. Choose an equation and see how each \\(a_n\\) is computed from previous coefficients. The two independent chains (even and odd) are shown in different colors.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 0, originY: 0, scale: 1
                        });

                        var eqIdx = 0;
                        var maxTerms = 8;

                        var equations = [
                            {
                                name: 'y\'\' + y = 0  =>  a_{n+2} = -a_n / ((n+2)(n+1))',
                                recurrence: function(coeffs, n) {
                                    if (n < 2) return coeffs[n];
                                    return -coeffs[n - 2] / (n * (n - 1));
                                }
                            },
                            {
                                name: 'y\'\' - y = 0  =>  a_{n+2} = a_n / ((n+2)(n+1))',
                                recurrence: function(coeffs, n) {
                                    if (n < 2) return coeffs[n];
                                    return coeffs[n - 2] / (n * (n - 1));
                                }
                            },
                            {
                                name: 'y\'\' - xy = 0 (Airy)  =>  a_{n+3}... (see text)',
                                recurrence: function(coeffs, n) {
                                    if (n < 2) return coeffs[n];
                                    if (n === 2) return 0;
                                    // a_{n} = a_{n-3}/((n)(n-1)) for n >= 3
                                    return coeffs[n - 3] / (n * (n - 1));
                                }
                            }
                        ];

                        VizEngine.createButton(controls, 'y\'\'+y=0', function() { eqIdx = 0; draw(); });
                        VizEngine.createButton(controls, 'y\'\'-y=0', function() { eqIdx = 1; draw(); });
                        VizEngine.createButton(controls, 'Airy', function() { eqIdx = 2; draw(); });
                        VizEngine.createSlider(controls, 'Terms', 4, 16, maxTerms, 1, function(v) {
                            maxTerms = Math.round(v);
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var eq = equations[eqIdx];

                            viz.screenText(eq.name, viz.width / 2, 22, viz.colors.white, 12);

                            // Compute coefficients with a_0 = 1, a_1 = 1
                            var coeffs = [1, 1];
                            for (var n = 2; n < maxTerms; n++) {
                                coeffs.push(eq.recurrence(coeffs, n));
                            }

                            // Draw table
                            var startY = 55;
                            var rowH = 22;
                            var colW = Math.min(80, (viz.width - 40) / 4);
                            var startX = 30;

                            // Header
                            ctx.font = 'bold 11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('n', startX + colW * 0.5, startY);
                            ctx.fillText('a_n', startX + colW * 1.5, startY);
                            ctx.fillText('Decimal', startX + colW * 2.5, startY);
                            ctx.fillText('Source', startX + colW * 3.5, startY);

                            // Separator
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(startX, startY + 10);
                            ctx.lineTo(startX + colW * 4.5, startY + 10);
                            ctx.stroke();

                            for (var i = 0; i < coeffs.length; i++) {
                                var y = startY + (i + 1) * rowH + 5;
                                var isEven = (i % 2 === 0);
                                var color = isEven ? viz.colors.blue : viz.colors.teal;
                                if (eqIdx === 2) {
                                    // Airy: 3-chain coloring
                                    color = [viz.colors.blue, viz.colors.teal, viz.colors.orange][i % 3];
                                }

                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center';

                                ctx.fillStyle = viz.colors.white;
                                ctx.fillText(i.toString(), startX + colW * 0.5, y);

                                ctx.fillStyle = color;
                                ctx.fillText(coeffs[i].toFixed(6), startX + colW * 1.5, y);
                                ctx.fillText(coeffs[i].toFixed(6), startX + colW * 2.5, y);

                                // Source annotation
                                ctx.fillStyle = viz.colors.text;
                                if (i === 0) ctx.fillText('free (a_0)', startX + colW * 3.5, y);
                                else if (i === 1) ctx.fillText('free (a_1)', startX + colW * 3.5, y);
                                else {
                                    if (eqIdx === 2) {
                                        ctx.fillText('from a_' + (i - 3 >= 0 ? i - 3 : '?'), startX + colW * 3.5, y);
                                    } else {
                                        ctx.fillText('from a_' + (i - 2), startX + colW * 3.5, y);
                                    }
                                }
                            }

                            // Show partial sum plot
                            var plotX = viz.width * 0.55;
                            var plotW = viz.width * 0.4;
                            var plotY = 55;
                            var plotH = viz.height - 80;
                            var plotCX = plotX + plotW / 2;
                            var plotCY = plotY + plotH / 2;
                            var pScale = plotH / 6;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(plotX, plotCY);
                            ctx.lineTo(plotX + plotW, plotCY);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(plotCX, plotY);
                            ctx.lineTo(plotCX, plotY + plotH);
                            ctx.stroke();

                            // Plot y1 (a_0=1, a_1=0) and y2 (a_0=0, a_1=1)
                            function evalSeries(a0, a1, x) {
                                var c = [a0, a1];
                                for (var nn = 2; nn < maxTerms; nn++) {
                                    c.push(eq.recurrence(c, nn));
                                }
                                var s = 0;
                                for (var nn = 0; nn < c.length; nn++) {
                                    s += c[nn] * Math.pow(x, nn);
                                }
                                return s;
                            }

                            // y1
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var started1 = false;
                            for (var px = 0; px <= plotW; px += 2) {
                                var xv = (px - plotW / 2) / (plotW / 6);
                                var yv = evalSeries(1, 0, xv);
                                var sy = plotCY - yv * pScale;
                                if (!isFinite(sy) || sy < plotY - 10 || sy > plotY + plotH + 10) { started1 = false; continue; }
                                if (!started1) { ctx.moveTo(plotX + px, sy); started1 = true; } else { ctx.lineTo(plotX + px, sy); }
                            }
                            ctx.stroke();

                            // y2
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var started2 = false;
                            for (var px = 0; px <= plotW; px += 2) {
                                var xv = (px - plotW / 2) / (plotW / 6);
                                var yv = evalSeries(0, 1, xv);
                                var sy = plotCY - yv * pScale;
                                if (!isFinite(sy) || sy < plotY - 10 || sy > plotY + plotH + 10) { started2 = false; continue; }
                                if (!started2) { ctx.moveTo(plotX + px, sy); started2 = true; } else { ctx.lineTo(plotX + px, sy); }
                            }
                            ctx.stroke();

                            viz.screenText('y_1 (a_0=1, a_1=0)', plotX + 60, plotY + plotH + 12, viz.colors.blue, 10);
                            viz.screenText('y_2 (a_0=0, a_1=1)', plotX + plotW - 50, plotY + plotH + 12, viz.colors.teal, 10);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Apply the power series method to \\(y\'\' - y = 0\\) about \\(x_0 = 0\\). Find the recurrence and identify the two solutions.',
                    hint: 'You should get \\(a_{n+2} = a_n/((n+2)(n+1))\\). Separate even and odd chains.',
                    solution: 'The recurrence is \\(a_{n+2} = a_n/((n+2)(n+1))\\). Even chain (\\(a_0 = 1\\)): \\(a_{2k} = 1/(2k)!\\), giving \\(y_1 = \\cosh x\\). Odd chain (\\(a_1 = 1\\)): \\(a_{2k+1} = 1/(2k+1)!\\), giving \\(y_2 = \\sinh x\\).'
                },
                {
                    question: 'Find the first four nonzero terms of the power series solution to \\(y\'\' + xy\' + y = 0\\) about \\(x_0 = 0\\) with \\(y(0) = 1, y\'(0) = 0\\).',
                    hint: 'Substitute \\(y = \\sum a_n x^n\\). Note that \\(xy\' = \\sum na_n x^n\\). The recurrence is \\((n+2)(n+1)a_{n+2} + (n+1)a_n = 0\\).',
                    solution: 'The recurrence gives \\(a_{n+2} = -a_n/(n+2)\\). With \\(a_0 = 1, a_1 = 0\\): \\(a_2 = -1/2, a_3 = 0, a_4 = 1/8, a_6 = -1/48\\). So \\(y \\approx 1 - \\frac{x^2}{2} + \\frac{x^4}{8} - \\frac{x^6}{48} + \\cdots\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Recurrence Relations
        // ================================================================
        {
            id: 'sec-recurrence',
            title: 'Recurrence Relations',
            content: `
<h2>Solving Recurrence Relations</h2>

<p>The power series method converts a differential equation into a recurrence relation for the coefficients. Understanding recurrence relations is therefore essential.</p>

<h3>Two-Term Recurrences</h3>

<p>The simplest case is a recurrence of the form \\(a_{n+2} = f(n) \\cdot a_n\\), which separates into two independent chains: the even-indexed terms (determined by \\(a_0\\)) and odd-indexed terms (determined by \\(a_1\\)).</p>

<div class="env-block example">
    <div class="env-title">Example: \\(y'' + y = 0\\) Revisited</div>
    <div class="env-body">
        <p>Recurrence: \\(a_{n+2} = -a_n/((n+2)(n+1))\\).</p>
        <p><strong>Even chain (\\(a_0\\) arbitrary):</strong></p>
        \\[a_0 \\to a_2 = -\\frac{a_0}{2!} \\to a_4 = \\frac{a_0}{4!} \\to a_6 = -\\frac{a_0}{6!} \\to \\cdots\\]
        <p>Pattern: \\(a_{2k} = (-1)^k a_0/(2k)!\\).</p>
        <p><strong>Odd chain (\\(a_1\\) arbitrary):</strong></p>
        \\[a_1 \\to a_3 = -\\frac{a_1}{3!} \\to a_5 = \\frac{a_1}{5!} \\to a_7 = -\\frac{a_1}{7!} \\to \\cdots\\]
        <p>Pattern: \\(a_{2k+1} = (-1)^k a_1/(2k+1)!\\).</p>
    </div>
</div>

<h3>Three-Term and More Complex Recurrences</h3>

<p>When the ODE has variable coefficients (like \\(y'' - xy = 0\\)), multiplication by \\(x\\) shifts indices, producing recurrences that involve non-adjacent terms.</p>

<div class="env-block example">
    <div class="env-title">Example: Airy Equation \\(y'' - xy = 0\\)</div>
    <div class="env-body">
        <p>Substituting \\(y = \\sum a_n x^n\\):</p>
        \\[\\sum_{n=2}^{\\infty} n(n-1)a_n x^{n-2} = \\sum_{n=0}^{\\infty} a_n x^{n+1}.\\]
        <p>Re-indexing (\\(m = n-2\\) on the left, \\(m = n+1\\) on the right):</p>
        \\[\\sum_{m=0}^{\\infty}(m+2)(m+1)a_{m+2} x^m = \\sum_{m=1}^{\\infty} a_{m-1} x^m.\\]
        <p>Setting \\(m=0\\): \\(2a_2 = 0\\), so \\(a_2 = 0\\). For \\(m \\geq 1\\):</p>
        \\[a_{m+2} = \\frac{a_{m-1}}{(m+2)(m+1)}.\\]
        <p>This is a three-step recurrence: \\(a_{m+2}\\) depends on \\(a_{m-1}\\). The coefficients split into three chains (\\(n \\bmod 3\\)).</p>
    </div>
</div>

<h3>Recognizing Closed Forms</h3>

<div class="env-block remark">
    <div class="env-title">Pattern Recognition</div>
    <div class="env-body">
        <p>When the pattern in the coefficients involves factorials, try to match known series:</p>
        <ul>
            <li>\\(a_n = 1/n!\\) corresponds to \\(e^x\\)</li>
            <li>\\(a_{2k} = (-1)^k/(2k)!\\) corresponds to \\(\\cos x\\)</li>
            <li>\\(a_{2k+1} = (-1)^k/(2k+1)!\\) corresponds to \\(\\sin x\\)</li>
            <li>\\(a_n = (-1)^n x^n\\) corresponds to \\(1/(1+x)\\)</li>
        </ul>
        <p>When no closed form exists (as for the Airy equation), the series itself defines a new special function.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 8.2 (Ratio Test for Radius of Convergence)</div>
    <div class="env-body">
        <p>For a power series \\(\\sum a_n x^n\\), the radius of convergence is</p>
        \\[R = \\lim_{n \\to \\infty} \\left|\\frac{a_n}{a_{n+1}}\\right|\\]
        <p>when this limit exists. If \\(|a_n/a_{n+1}| \\to \\infty\\), then \\(R = \\infty\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-hermite"></div>
`,
            visualizations: [
                {
                    id: 'viz-hermite',
                    title: 'Hermite Equation and Polynomial Solutions',
                    description: 'Hermite\'s equation \\(y\'\' - 2xy\' + 2ny = 0\\) has polynomial solutions when \\(n\\) is a non-negative integer (the Hermite polynomials). Adjust \\(n\\) to see how the series terminates. For non-integer \\(n\\), the series does not terminate and the solution grows like \\(e^{x^2}\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 250, scale: 60
                        });

                        var nParam = 2;

                        VizEngine.createSlider(controls, 'n', 0, 6, nParam, 1, function(v) {
                            nParam = Math.round(v);
                            draw();
                        });

                        // Hermite polynomials H_n(x) (physicist's convention)
                        function hermite(n, x) {
                            if (n === 0) return 1;
                            if (n === 1) return 2 * x;
                            var h0 = 1, h1 = 2 * x;
                            for (var k = 2; k <= n; k++) {
                                var h2 = 2 * x * h1 - 2 * (k - 1) * h0;
                                h0 = h1;
                                h1 = h2;
                            }
                            return h1;
                        }

                        // Compute series solution with maxTerms terms
                        function seriesSolution(nVal, x, maxTerms) {
                            // Recurrence: a_{m+2} = (2m - 2n)/((m+2)(m+1)) * a_m
                            var a = [1, 0]; // y1: even solution
                            for (var m = 0; m < maxTerms - 2; m++) {
                                if (m < a.length - 2) continue;
                                var next = (2 * (m) - 2 * nVal) / ((m + 2) * (m + 1)) * a[m];
                                a.push(0); // odd placeholder
                                a[m + 2] = next;
                            }
                            var s = 0;
                            for (var k = 0; k < a.length; k++) {
                                s += (a[k] || 0) * Math.pow(x, k);
                            }
                            return s;
                        }

                        var hermColors = [
                            viz.colors.blue, viz.colors.teal, viz.colors.green,
                            viz.colors.orange, viz.colors.purple, viz.colors.red, viz.colors.yellow
                        ];

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Draw all Hermite polynomials up to current n
                            for (var k = 0; k <= nParam; k++) {
                                var kk = k;
                                var lw = (kk === nParam) ? 2.5 : 1;
                                var alpha = (kk === nParam) ? '' : '66';
                                (function(kVal, lineW, al) {
                                    // Normalize for display
                                    var maxVal = Math.abs(hermite(kVal, 2));
                                    var scale = maxVal > 0 ? Math.min(2, 3 / maxVal) : 1;
                                    viz.drawFunction(function(x) {
                                        return hermite(kVal, x) * scale;
                                    }, -3, 3, hermColors[kVal] + al, lineW);
                                })(kk, lw, alpha);
                            }

                            viz.screenText('Hermite Polynomial H_' + nParam + '(x)', viz.width / 2, 18, hermColors[nParam], 13);
                            viz.screenText('Degree ' + nParam + ' polynomial (series terminates)', viz.width / 2, 36, viz.colors.text, 11);

                            // Legend
                            for (var j = 0; j <= nParam; j++) {
                                viz.screenText('H_' + j, viz.width - 60, 60 + j * 18, hermColors[j], 11);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the recurrence \\(a_{n+2} = \\frac{2(n - N)}{(n+2)(n+1)} a_n\\) (from Hermite\'s equation with parameter \\(N\\)), show that when \\(N\\) is a non-negative even integer, the even-chain coefficients terminate and yield a polynomial.',
                    hint: 'When \\(n = N\\), what happens to \\(a_{N+2}\\)?',
                    solution: 'When \\(n = N\\), the numerator \\(2(n - N) = 0\\), so \\(a_{N+2} = 0\\), and all subsequent even coefficients are zero. The even chain becomes a polynomial of degree \\(N\\). Similarly for odd \\(N\\), the odd chain terminates.'
                },
                {
                    question: 'Use the ratio test to find the radius of convergence of the power series for \\(\\cos x = \\sum_{k=0}^{\\infty} \\frac{(-1)^k x^{2k}}{(2k)!}\\).',
                    hint: 'Compute \\(|a_{2(k+1)}/a_{2k}|\\) and take the limit as \\(k \\to \\infty\\).',
                    solution: '\\(|a_{2k+2}/a_{2k}| = \\frac{(2k)!}{(2k+2)!} = \\frac{1}{(2k+2)(2k+1)} \\to 0\\). The ratio \\(|a_n/a_{n+1}| \\to \\infty\\), so \\(R = \\infty\\). The cosine series converges for all \\(x\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: The Airy Equation
        // ================================================================
        {
            id: 'sec-airy',
            title: 'Airy Functions',
            content: `
<h2>The Airy Equation: \\(y'' - xy = 0\\)</h2>

<div class="env-block intuition">
    <div class="env-title">A Genuinely New Function</div>
    <div class="env-body">
        <p>The Airy equation \\(y'' - xy = 0\\) cannot be solved in terms of elementary functions. Its solutions, the Airy functions \\(\\mathrm{Ai}(x)\\) and \\(\\mathrm{Bi}(x)\\), are fundamentally new. They appear in quantum mechanics (turning points of the WKB approximation), optics (diffraction near caustics), and fluid mechanics. This is the power series method's finest showcase: producing well-defined, computable solutions where other methods fail.</p>
    </div>
</div>

<h3>Deriving the Series Solutions</h3>

<p>From the previous section, the recurrence is \\(a_2 = 0\\) and for \\(n \\geq 1\\):</p>
\\[a_{n+2} = \\frac{a_{n-1}}{(n+2)(n+1)}.\\]

<p>The coefficients group into three chains modulo 3. Since \\(a_2 = 0\\), the chain \\(a_2, a_5, a_8, \\ldots\\) is identically zero.</p>

<p><strong>Solution \\(y_1\\) (set \\(a_0 = 1, a_1 = 0\\)):</strong></p>
\\[y_1(x) = 1 + \\frac{x^3}{2 \\cdot 3} + \\frac{x^6}{2 \\cdot 3 \\cdot 5 \\cdot 6} + \\frac{x^9}{2 \\cdot 3 \\cdot 5 \\cdot 6 \\cdot 8 \\cdot 9} + \\cdots\\]

<p><strong>Solution \\(y_2\\) (set \\(a_0 = 0, a_1 = 1\\)):</strong></p>
\\[y_2(x) = x + \\frac{x^4}{3 \\cdot 4} + \\frac{x^7}{3 \\cdot 4 \\cdot 6 \\cdot 7} + \\frac{x^{10}}{3 \\cdot 4 \\cdot 6 \\cdot 7 \\cdot 9 \\cdot 10} + \\cdots\\]

<p>Both series converge for all \\(x\\) (since there are no singular points).</p>

<h3>The Standard Airy Functions</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Airy Functions)</div>
    <div class="env-body">
        <p>The standard Airy functions are specific linear combinations of \\(y_1\\) and \\(y_2\\), normalized so that:</p>
        <ul>
            <li>\\(\\mathrm{Ai}(x)\\) decays exponentially as \\(x \\to +\\infty\\)</li>
            <li>\\(\\mathrm{Bi}(x)\\) grows exponentially as \\(x \\to +\\infty\\)</li>
        </ul>
        <p>Both oscillate for \\(x < 0\\). Explicitly:</p>
        \\[\\mathrm{Ai}(x) = c_1 y_1(x) - c_2 y_2(x), \\quad \\mathrm{Bi}(x) = \\sqrt{3}\\left(c_1 y_1(x) + c_2 y_2(x)\\right)\\]
        <p>where \\(c_1 = \\mathrm{Ai}(0) = \\frac{1}{3^{2/3}\\Gamma(2/3)}\\) and \\(c_2 = -\\mathrm{Ai}'(0) = \\frac{1}{3^{1/3}\\Gamma(1/3)}\\).</p>
    </div>
</div>

<h3>Qualitative Behavior</h3>

<p>For \\(x > 0\\): the equation \\(y'' = xy\\) says curvature has the same sign as \\(y\\). If \\(y > 0\\), the curve is concave up, causing exponential growth (Bi) or exponential decay (Ai). For \\(x < 0\\): the equation becomes \\(y'' = xy\\) with \\(x < 0\\), so curvature opposes \\(y\\), creating oscillations. The transition at \\(x = 0\\) is a "turning point."</p>

<div class="viz-placeholder" data-viz="viz-airy-functions"></div>
`,
            visualizations: [
                {
                    id: 'viz-airy-functions',
                    title: 'Airy Functions Ai(x) and Bi(x)',
                    description: 'The Airy functions oscillate for \\(x < 0\\) and exhibit exponential behavior for \\(x > 0\\). Ai(x) decays while Bi(x) grows. Adjust the number of series terms to see convergence. The transition at \\(x = 0\\) is the turning point.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 320, originY: 200, scale: 40
                        });

                        var maxTerms = 30;

                        VizEngine.createSlider(controls, 'Series Terms', 5, 60, maxTerms, 1, function(v) {
                            maxTerms = Math.round(v);
                            draw();
                        });

                        // Compute y1 and y2 via recurrence
                        function airyY1(x, terms) {
                            // a_0 = 1, a_1 = 0
                            var coeffs = [1, 0];
                            for (var n = 1; n < terms; n++) {
                                var next;
                                if (n + 2 - 1 < 0 || n - 1 < 0) {
                                    next = 0;
                                } else {
                                    next = (n - 1 < coeffs.length) ? coeffs[n - 1] / ((n + 2) * (n + 1)) : 0;
                                }
                                coeffs.push(next);
                            }
                            var s = 0;
                            for (var k = 0; k < coeffs.length; k++) {
                                s += coeffs[k] * Math.pow(x, k);
                            }
                            return s;
                        }

                        function airyY2(x, terms) {
                            // a_0 = 0, a_1 = 1
                            var coeffs = [0, 1];
                            for (var n = 1; n < terms; n++) {
                                var next;
                                if (n - 1 < 0) {
                                    next = 0;
                                } else {
                                    next = (n - 1 < coeffs.length) ? coeffs[n - 1] / ((n + 2) * (n + 1)) : 0;
                                }
                                coeffs.push(next);
                            }
                            var s = 0;
                            for (var k = 0; k < coeffs.length; k++) {
                                s += coeffs[k] * Math.pow(x, k);
                            }
                            return s;
                        }

                        // Normalization constants
                        // Ai(0) = 1/(3^{2/3} Gamma(2/3)) ~ 0.3550
                        // Ai'(0) = -1/(3^{1/3} Gamma(1/3)) ~ -0.2588
                        var c1 = 0.3550280539;
                        var c2 = 0.2588194038;

                        function aiFunc(x) {
                            return c1 * airyY1(x, maxTerms) - c2 * airyY2(x, maxTerms);
                        }

                        function biFunc(x) {
                            return Math.sqrt(3) * (c1 * airyY1(x, maxTerms) + c2 * airyY2(x, maxTerms));
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Draw turning point line
                            var ctx = viz.ctx;
                            var sx0 = viz.toScreen(0, 0);
                            ctx.strokeStyle = viz.colors.yellow + '44';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.moveTo(sx0[0], 0);
                            ctx.lineTo(sx0[0], viz.height);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Region labels
                            viz.screenText('Oscillatory', 100, viz.height - 20, viz.colors.text, 10);
                            viz.screenText('Exponential', viz.width - 80, viz.height - 20, viz.colors.text, 10);

                            // Draw Ai(x)
                            viz.drawFunction(aiFunc, -10, 6, viz.colors.blue, 2.5);

                            // Draw Bi(x)
                            viz.drawFunction(biFunc, -10, 4, viz.colors.teal, 2.5);

                            // Labels
                            viz.screenText('Ai(x)', 60, 30, viz.colors.blue, 13);
                            viz.screenText('Bi(x)', 120, 30, viz.colors.teal, 13);
                            viz.screenText('y\'\' - xy = 0 (' + maxTerms + ' terms)', viz.width / 2, 18, viz.colors.white, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify that the Airy recurrence \\(a_{n+2} = a_{n-1}/((n+2)(n+1))\\) gives \\(a_2 = 0\\) and compute \\(a_3, a_4, a_5, a_6, a_7\\) starting from \\(a_0 = 1, a_1 = 1\\).',
                    hint: 'Apply the recurrence step by step. Remember that \\(a_2 = 0\\) comes from the \\(m=0\\) equation.',
                    solution: 'From \\(a_0=1, a_1=1, a_2=0\\): \\(a_3 = a_0/(3 \\cdot 2) = 1/6\\), \\(a_4 = a_1/(4 \\cdot 3) = 1/12\\), \\(a_5 = a_2/(5 \\cdot 4) = 0\\), \\(a_6 = a_3/(6 \\cdot 5) = 1/180\\), \\(a_7 = a_4/(7 \\cdot 6) = 1/504\\).'
                },
                {
                    question: 'Explain qualitatively why \\(\\mathrm{Ai}(x)\\) oscillates for \\(x < 0\\) but decays for \\(x > 0\\). Use the equation \\(y\'\' = xy\\) directly.',
                    hint: 'Consider the sign of \\(y\'\'\\) relative to \\(y\\) when \\(x > 0\\) vs \\(x < 0\\).',
                    solution: 'For \\(x > 0\\): \\(y\'\' = xy\\) means curvature has the same sign as \\(y\\). Positive \\(y\\) is concave up, pushing further from zero (exponential growth or decay depending on direction). Ai is the unique solution that decays. For \\(x < 0\\): \\(y\'\' = xy\\) with \\(x < 0\\) gives curvature opposite to \\(y\\). Positive \\(y\\) is concave down, creating oscillation (like \\(y\'\' + |x|y = 0\\)).'
                },
                {
                    question: 'Show that the Airy series both converge for all \\(x\\) (i.e., \\(R = \\infty\\)).',
                    hint: 'Use the ratio test on \\(a_{n+3}/a_n\\) and show the ratio goes to zero.',
                    solution: 'For the \\(y_1\\) series, consecutive nonzero terms are \\(a_0, a_3, a_6, \\ldots\\) with \\(a_{3(k+1)} = a_{3k}/((3k+2)(3k+3))\\). The ratio \\(|a_{3(k+1)} x^{3(k+1)}/(a_{3k} x^{3k})| = |x|^3/((3k+2)(3k+3)) \\to 0\\) as \\(k \\to \\infty\\) for any fixed \\(x\\). By the ratio test, the series converges absolutely for all \\(x\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge to Singular Points
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge: Beyond Ordinary Points',
            content: `
<h2>What Happens at Singular Points?</h2>

<div class="env-block intuition">
    <div class="env-title">The Boundary of the Method</div>
    <div class="env-body">
        <p>The power series method works beautifully at ordinary points, but many important equations (Bessel, Legendre, hypergeometric) have the singular point as the most interesting expansion center. What do we do when \\(P(x)\\) or \\(Q(x)\\) blow up?</p>
    </div>
</div>

<h3>Regular vs Irregular Singular Points</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Regular Singular Point)</div>
    <div class="env-body">
        <p>A singular point \\(x_0\\) of \\(y'' + P(x)y' + Q(x)y = 0\\) is <strong>regular singular</strong> if</p>
        \\[(x - x_0)P(x) \\quad \\text{and} \\quad (x-x_0)^2 Q(x)\\]
        <p>are both analytic at \\(x_0\\). Otherwise, \\(x_0\\) is an <strong>irregular singular point</strong>.</p>
    </div>
</div>

<p>At a regular singular point, the singularity is "mild enough" that a modified series method (the Frobenius method) still works. The idea is to try \\(y = x^r \\sum a_n x^n = \\sum a_n x^{n+r}\\) where \\(r\\) is determined by an "indicial equation."</p>

<div class="env-block example">
    <div class="env-title">Example: Classifying \\(x=0\\) for Bessel's Equation</div>
    <div class="env-body">
        <p>Bessel's equation: \\(x^2 y'' + xy' + (x^2 - \\nu^2)y = 0\\).</p>
        <p>Standard form: \\(P(x) = 1/x\\), \\(Q(x) = (x^2 - \\nu^2)/x^2\\).</p>
        <p>Check: \\(xP(x) = 1\\) (analytic) and \\(x^2 Q(x) = x^2 - \\nu^2\\) (analytic). So \\(x = 0\\) is a <strong>regular singular point</strong>.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Irregular Singular Point</div>
    <div class="env-body">
        <p>Consider \\(x^3 y'' + y = 0\\), i.e., \\(y'' + x^{-3}y = 0\\). Here \\(P(x) = 0\\) and \\(Q(x) = 1/x^3\\).</p>
        <p>Check: \\(x^2 Q(x) = 1/x\\), which is <strong>not</strong> analytic at \\(x = 0\\). So \\(x=0\\) is irregular. The Frobenius method does not apply here; the solutions involve essential singularities.</p>
    </div>
</div>

<h3>Preview: The Frobenius Method</h3>

<p>For a regular singular point at \\(x_0 = 0\\), the Frobenius method assumes</p>
\\[y = x^r \\sum_{n=0}^{\\infty} a_n x^n = \\sum_{n=0}^{\\infty} a_n x^{n+r}, \\quad a_0 \\neq 0.\\]

<p>Substitution yields an indicial equation for \\(r\\) (a quadratic), whose roots \\(r_1\\) and \\(r_2\\) determine the form of the two solutions. The details are the subject of Chapter 9.</p>

<h3>Summary: When Each Method Applies</h3>

<table style="width:100%; border-collapse:collapse; margin:12px 0; font-size:0.9em;">
    <tr style="border-bottom:2px solid var(--border-default);">
        <th style="padding:8px; text-align:left;">Point Type</th>
        <th style="padding:8px; text-align:center;">Method</th>
        <th style="padding:8px; text-align:center;">Solution Form</th>
    </tr>
    <tr style="border-bottom:1px solid var(--border-subtle);">
        <td style="padding:8px;">Ordinary</td>
        <td style="padding:8px; text-align:center;">Power Series (Ch 8)</td>
        <td style="padding:8px; text-align:center;">\\(y = \\sum a_n (x-x_0)^n\\)</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border-subtle);">
        <td style="padding:8px;">Regular Singular</td>
        <td style="padding:8px; text-align:center;">Frobenius (Ch 9)</td>
        <td style="padding:8px; text-align:center;">\\(y = x^r \\sum a_n x^n\\)</td>
    </tr>
    <tr>
        <td style="padding:8px;">Irregular Singular</td>
        <td style="padding:8px; text-align:center;">Asymptotic / special methods</td>
        <td style="padding:8px; text-align:center;">Often divergent series</td>
    </tr>
</table>

<div class="env-block remark">
    <div class="env-title">The Big Picture</div>
    <div class="env-body">
        <p>Chapters 8 and 9 together cover the classical theory of series solutions. The power series method (this chapter) handles ordinary points. The Frobenius method (Chapter 9) extends to regular singular points. Between them, they cover virtually every linear ODE that arises in physics and engineering. The remaining irregular singular points require fundamentally different techniques (asymptotic analysis, WKB approximation, or Stokes phenomena).</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Classify \\(x = 0\\) for the equation \\(x^2 y\'\' + (\\sin x)y\' + (1 - \\cos x)y = 0\\) as ordinary, regular singular, or irregular singular.',
                    hint: 'Write in standard form and check if \\(xP(x)\\) and \\(x^2Q(x)\\) are analytic at \\(x=0\\). Use the Taylor series \\(\\sin x = x - x^3/6 + \\cdots\\) and \\(1-\\cos x = x^2/2 - x^4/24 + \\cdots\\).',
                    solution: 'Standard form: \\(P(x) = \\sin x / x^2\\), \\(Q(x) = (1-\\cos x)/x^2\\). Check: \\(xP(x) = \\sin x / x = 1 - x^2/6 + \\cdots\\) (analytic). \\(x^2 Q(x) = 1 - \\cos x = x^2/2 - \\cdots\\) wait, \\(x^2 Q(x) = (1 - \\cos x) = x^2/2 - x^4/24 + \\cdots\\) (analytic). So \\(x = 0\\) is a <strong>regular singular point</strong>.'
                },
                {
                    question: 'For Legendre\'s equation \\((1-x^2)y\'\' - 2xy\' + \\ell(\\ell+1)y = 0\\), find the radius of convergence of the power series solution about \\(x_0 = 0\\). About \\(x_0 = 1/2\\)?',
                    hint: 'The singular points are at \\(x = \\pm 1\\).',
                    solution: 'Singular points are \\(x = \\pm 1\\). About \\(x_0 = 0\\): nearest singularity is at distance 1, so \\(R = 1\\). About \\(x_0 = 1/2\\): nearest singularity is \\(x = 1\\), at distance \\(1/2\\), so \\(R = 1/2\\).'
                }
            ]
        }
    ]
});
