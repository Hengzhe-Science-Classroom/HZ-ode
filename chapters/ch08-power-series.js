window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch08',
    number: 8,
    title: 'Power Series Solutions',
    subtitle: "When closed-form solutions don't exist, series save the day",
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Motivation: Why Series?</h2>

<div class="env-block intuition">
    <div class="env-title">The Problem with Closed Form</div>
    <div class="env-body">
        <p>We have a rich toolkit for linear ODEs with constant coefficients: characteristic equations, undetermined coefficients, variation of parameters. But what happens when the coefficients are not constant? Consider</p>
        \\[ y'' - xy = 0. \\]
        <p>This is Airy's equation. No elementary function solves it. Yet it arises in optics, quantum mechanics, and the theory of rainbows. The power series method lets us write down an exact solution as an infinite sum, compute as many terms as we need, and prove that the series converges.</p>
    </div>
</div>

<p>The idea is ancient but powerful: represent the unknown function as a power series
\\[
y(x) = \\sum_{n=0}^{\\infty} a_n x^n = a_0 + a_1 x + a_2 x^2 + a_3 x^3 + \\cdots,
\\]
substitute into the ODE, and determine the coefficients \\(a_n\\) one by one by matching powers of \\(x\\). The result is not a single formula but a <em>recipe</em> for computing \\(y(x)\\) to any desired precision.</p>

<h3>When Does This Work?</h3>

<p>For the method to succeed, we need the ODE's coefficients to be <strong>analytic</strong> near the expansion point: that is, they themselves have convergent power series representations. Points where this holds are called <em>ordinary points</em>. Points where it fails require the more powerful Frobenius method (Chapter 9).</p>

<div class="env-block example">
    <div class="env-title">Example: A Simple ODE We Already Know</div>
    <div class="env-body">
        <p>Consider \\(y' = y\\) with \\(y(0)=1\\). We already know the answer: \\(y = e^x\\). Let's recover it via power series. Substituting \\(y = \\sum a_n x^n\\):</p>
        \\[
        \\sum_{n=1}^{\\infty} n a_n x^{n-1} = \\sum_{n=0}^{\\infty} a_n x^n.
        \\]
        <p>Re-indexing the left side: \\(\\sum_{n=0}^{\\infty} (n+1)a_{n+1} x^n = \\sum_{n=0}^{\\infty} a_n x^n\\). Matching coefficients gives \\(a_{n+1} = a_n/(n+1)\\). With \\(a_0=1\\) this yields \\(a_n = 1/n!\\), so \\(y = \\sum x^n/n! = e^x\\). The method works.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Scope of This Chapter</div>
    <div class="env-body">
        <p>We focus on <strong>ordinary points</strong> of second-order linear ODEs of the form</p>
        \\[
        P(x)y'' + Q(x)y' + R(x)y = 0.
        \\]
        <p>The key objects are: the radius of convergence \\(\\rho\\) of the series solution, the recurrence relation for \\(a_n\\), and the two linearly independent solutions determined by initial conditions \\(y(0)\\) and \\(y'(0)\\).</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-series-convergence',
                    title: 'Partial Sums Converging to a Solution',
                    description: 'Watch how partial sums of a power series solution accumulate toward the exact answer. Use the N slider to add more terms. The Airy function Ai(x) is shown as ground truth.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 280, originY: 220, scale: 55
                        });

                        var N = 4;
                        VizEngine.createSlider(controls, 'Terms N', 1, 20, N, 1, function(v) {
                            N = Math.round(v); draw();
                        });

                        // Airy Ai(x) series: sum_{k=0}^inf c_k x^k
                        // a_0=Ai(0), a_1=Ai'(0), rest from recurrence a_{n+2} = x*a_{n}/(n+1)(n+2) shifted
                        // Use recurrence: a_{n+3} = a_n / ((n+2)(n+3))  (for y''-xy=0)
                        // y = a_0*f(x) + a_1*g(x) where:
                        // f: a_0=1,a_1=0 and g: a_0=0,a_1=1
                        // f coefficients: a_0=1,a_1=0, a_{n+3}=a_n/((n+2)(n+3))
                        // g coefficients: a_0=0,a_1=1, a_{n+3}=a_n/((n+2)(n+3))

                        function airyCoeffs(a0, a1, nTerms) {
                            var a = new Array(nTerms + 1).fill(0);
                            a[0] = a0; a[1] = a1;
                            for (var n = 0; n + 2 < nTerms; n++) {
                                a[n + 3] = a[n] / ((n + 2) * (n + 3));
                            }
                            return a;
                        }

                        function evalSeries(coeffs, x, nTerms) {
                            var s = 0, xn = 1;
                            for (var n = 0; n < Math.min(nTerms + 1, coeffs.length); n++) {
                                s += coeffs[n] * xn;
                                xn *= x;
                                if (!isFinite(s)) return NaN;
                            }
                            return s;
                        }

                        // Ai(0) = 3^(-2/3)/Gamma(2/3), Ai'(0) = -3^(-1/3)/Gamma(1/3)
                        var Ai0 = 0.35502805388781723926;
                        var Aip0 = -0.25881940379280679841;
                        var Bi0 = 0.61492663483438896820;
                        var Bip0 = 0.44828835735382635439;

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var xMin = -4, xMax = 3;
                            var fCoeffs = airyCoeffs(1, 0, N + 4);
                            var gCoeffs = airyCoeffs(0, 1, N + 4);

                            // Partial sum for Ai: Ai0*f + Aip0*g
                            var colors = [viz.colors.red, viz.colors.orange, viz.colors.yellow, viz.colors.teal, viz.colors.blue];
                            var showN = Math.min(N, 20);

                            // Draw exact Ai(x) approximated with many terms (40 terms)
                            var fFull = airyCoeffs(1, 0, 40);
                            var gFull = airyCoeffs(0, 1, 40);
                            viz.drawFunction(function(x) {
                                if (Math.abs(x) > 3.5) return NaN;
                                return Ai0 * evalSeries(fFull, x, 40) + Aip0 * evalSeries(gFull, x, 40);
                            }, xMin, xMax, viz.colors.white, 2, 400);

                            // Draw partial sum
                            var col = colors[Math.min(4, Math.floor(showN / 4))];
                            viz.drawFunction(function(x) {
                                if (Math.abs(x) > 3.8) return NaN;
                                var s = Ai0 * evalSeries(fCoeffs, x, showN) + Aip0 * evalSeries(gCoeffs, x, showN);
                                if (Math.abs(s) > 4) return NaN;
                                return s;
                            }, xMin, xMax, viz.colors.blue, 2.5, 400);

                            // Labels
                            var ctx = viz.ctx;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';

                            ctx.fillStyle = viz.colors.white;
                            ctx.fillRect(viz.width - 165, 8, 155, 44);
                            ctx.fillStyle = viz.colors.bg;
                            ctx.fillText('', 0, 0);

                            // Legend box
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(viz.width - 165, 8, 155, 44);

                            ctx.fillStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(viz.width - 158, 22); ctx.lineTo(viz.width - 130, 22); ctx.strokeStyle = viz.colors.white; ctx.stroke();
                            ctx.fillStyle = viz.colors.white;
                            ctx.textBaseline = 'middle';
                            ctx.fillText('Ai(x) exact', viz.width - 124, 22);

                            ctx.beginPath(); ctx.moveTo(viz.width - 158, 42); ctx.lineTo(viz.width - 130, 42); ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5; ctx.stroke();
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('Partial sum N=' + showN, viz.width - 124, 42);

                            viz.screenText("y'' - xy = 0  (Airy's equation)", viz.width / 2, viz.height - 14, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Substitute \\(y = \\sum_{n=0}^\\infty a_n x^n\\) into \\(y\' + 2y = 0\\). Derive the recurrence relation for \\(a_n\\) and identify the closed-form solution.',
                    hint: 'After substituting and re-indexing, match coefficients of \\(x^n\\) on both sides. You should find \\(a_{n+1} = -2a_n/(n+1)\\).',
                    solution: 'The recurrence is \\(a_{n+1} = -2a_n/(n+1)\\). Starting from \\(a_0\\), we get \\(a_n = a_0(-2)^n/n!\\). Therefore \\(y = a_0 \\sum (-2x)^n/n! = a_0 e^{-2x}\\), confirming the result from separation of variables.'
                },
                {
                    question: 'For the ODE \\((1-x^2)y\'\' - 2xy\' = 0\\) (related to Legendre), verify that \\(x=0\\) is an ordinary point by checking that the coefficient functions are analytic at 0.',
                    hint: 'Rewrite in standard form \\(y\'\' + P(x)y\' + Q(x)y = 0\\) and check that \\(P\\) and \\(Q\\) have power series convergent near 0.',
                    solution: 'Standard form: \\(y\'\' - \\frac{2x}{1-x^2}y\' = 0\\). We have \\(P(x) = -2x/(1-x^2)\\) and \\(Q(x)=0\\). Since \\(1-x^2 \\neq 0\\) at \\(x=0\\), both \\(P\\) and \\(Q\\) are analytic there. \\(x=0\\) is an ordinary point, and the radius of convergence is at least 1 (distance to the nearest singularity at \\(x=\\pm 1\\)).'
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
<h2>Ordinary Points</h2>

<p>Consider the second-order linear ODE in standard form:
\\[
y'' + P(x)y' + Q(x)y = 0.
\\]
</p>

<div class="env-block definition">
    <div class="env-title">Definition 8.1 (Ordinary Point)</div>
    <div class="env-body">
        <p>A point \\(x_0\\) is an <strong>ordinary point</strong> of the ODE if both \\(P(x)\\) and \\(Q(x)\\) are analytic at \\(x_0\\), meaning each has a convergent power series in some neighborhood of \\(x_0\\). If \\(P\\) or \\(Q\\) fails to be analytic at \\(x_0\\), then \\(x_0\\) is a <strong>singular point</strong>.</p>
    </div>
</div>

<p>The key theorem guarantees not just existence, but a power series solution with a quantifiable radius of convergence:</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 8.1 (Existence of Power Series Solutions)</div>
    <div class="env-body">
        <p>If \\(x_0\\) is an ordinary point of \\(y'' + P(x)y' + Q(x)y = 0\\), then the general solution has the form</p>
        \\[
        y = a_0 y_1(x) + a_1 y_2(x),
        \\]
        <p>where \\(y_1, y_2\\) are power series solutions centered at \\(x_0\\), both convergent in the interval \\(|x - x_0| < \\rho\\). Here \\(\\rho\\) is at least as large as the distance from \\(x_0\\) to the nearest singularity of \\(P\\) or \\(Q\\) in the complex plane.</p>
        <p>The constants \\(a_0 = y(x_0)\\) and \\(a_1 = y'(x_0)\\) are freely choosable initial conditions.</p>
    </div>
</div>

<h3>Why the Complex Distance?</h3>

<p>The radius of convergence is determined by the <em>nearest singularity in the complex plane</em>, not just on the real line. For example, \\(P(x) = 1/(1+x^2)\\) has singularities at \\(x = \\pm i\\) in \\(\\mathbb{C}\\), so a series centered at \\(x_0=0\\) converges only for \\(|x| < 1\\), even though \\(P\\) is smooth on all of \\(\\mathbb{R}\\).</p>

<div class="env-block example">
    <div class="env-title">Example: Identifying Singular Points</div>
    <div class="env-body">
        <p>For \\((x^2-4)y'' + xy' + y = 0\\), divide by \\(x^2-4\\) to get standard form with \\(P(x) = x/(x^2-4)\\), \\(Q(x) = 1/(x^2-4)\\). Both are undefined at \\(x = \\pm 2\\). These are singular points. All other real \\(x\\) are ordinary points.</p>
        <p>A series solution centered at \\(x_0=0\\) converges for \\(|x| < 2\\).</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-radius-convergence',
                    title: 'Radius of Convergence = Distance to Nearest Singularity',
                    description: 'The radius of convergence of the power series solution equals the distance from the expansion center to the nearest singularity, even in the complex plane. Drag the center point to explore.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 190, scale: 60
                        });

                        // Singularities in complex plane: +2i, -2i, 3 (real)
                        var sings = [{x:0, y:2, label:'2i'}, {x:0, y:-2, label:'-2i'}, {x:3, y:0, label:'3'}];

                        var center = {x: 0.5, y: 0};
                        var d = viz.addDraggable('center', center.x, center.y, viz.colors.blue, 8, function(wx, wy) {
                            center.x = wx; center.y = wy; draw();
                        });

                        function dist(ax, ay, bx, by) { return Math.sqrt((ax-bx)**2+(ay-by)**2); }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Draw imaginary axis label
                            viz.screenText('Im', viz.originX + 8, 14, viz.colors.text, 11);
                            viz.screenText('Re', viz.width - 14, viz.originY - 8, viz.colors.text, 11);

                            // Find nearest singularity
                            var minD = Infinity, nearest = null;
                            for (var s of sings) {
                                var dd = dist(center.x, center.y, s.x, s.y);
                                if (dd < minD) { minD = dd; nearest = s; }
                            }

                            // Draw convergence disk
                            viz.drawCircle(center.x, center.y, minD, viz.colors.teal + '18', viz.colors.teal, 1.5);

                            // Draw singularities
                            for (var s of sings) {
                                var [sx, sy] = viz.toScreen(s.x, s.y);
                                var ctx = viz.ctx;
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.moveTo(sx-6, sy-6); ctx.lineTo(sx+6, sy+6); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(sx+6, sy-6); ctx.lineTo(sx-6, sy+6); ctx.stroke();
                                ctx.fillStyle = viz.colors.red; ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
                                ctx.fillText(s.label, sx+8, sy-2);
                            }

                            // Draw line to nearest
                            if (nearest) {
                                viz.drawSegment(center.x, center.y, nearest.x, nearest.y, viz.colors.yellow, 1.5, true);
                                var mx = (center.x + nearest.x) / 2, my = (center.y + nearest.y) / 2;
                                viz.drawText('\u03c1 = ' + minD.toFixed(2), mx + 0.1, my + 0.15, viz.colors.yellow, 12);
                            }

                            viz.drawDraggables();

                            // Label
                            var ctx2 = viz.ctx;
                            ctx2.fillStyle = viz.colors.blue; ctx2.font = '11px -apple-system,sans-serif';
                            ctx2.textAlign = 'center'; ctx2.textBaseline = 'top';
                            var [bsx, bsy] = viz.toScreen(center.x, center.y);
                            ctx2.fillText('x\u2080', bsx, bsy + 10);

                            viz.screenText('Drag center x\u2080 \u2014 disk shows convergence region', viz.width/2, viz.height-14, viz.colors.text, 11);
                            viz.screenText('\u00d7 = singularity', 48, 14, viz.colors.red, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find all singular points of \\((x^2+1)y\'\' + xy\' - y = 0\\). What is the radius of convergence of a power series solution centered at \\(x_0=0\\)?',
                    hint: 'Put the equation in standard form by dividing by \\(x^2+1\\). Find where the coefficient functions are undefined.',
                    solution: 'Standard form: \\(y\'\' + \\frac{x}{x^2+1}y\' - \\frac{1}{x^2+1}y = 0\\). The coefficients are undefined where \\(x^2+1=0\\), i.e., at \\(x=\\pm i\\). These complex singularities are distance 1 from the origin, so a series centered at 0 converges for \\(|x|<1\\).'
                },
                {
                    question: 'Classify each point as ordinary or singular for the Legendre equation \\((1-x^2)y\'\' - 2xy\' + n(n+1)y = 0\\). What is the radius of convergence of the series solution at \\(x_0=0\\)?',
                    hint: 'Divide through by \\(1-x^2\\). The singularities are at the zeros of the leading coefficient.',
                    solution: 'Standard form has \\(P(x)=-2x/(1-x^2)\\), \\(Q(x)=n(n+1)/(1-x^2)\\). Singular points are \\(x=\\pm 1\\). All other points, including \\(x=0\\), are ordinary. The nearest singularities to \\(x_0=0\\) are at distance 1, so the series converges for \\(|x|<1\\).'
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
<h2>The Method: Substituting y = \\(\\sum a_n x^n\\)</h2>

<p>The algorithm has three steps: substitute, differentiate term-by-term, then match coefficients.</p>

<h3>Step 1: Write the Series and Its Derivatives</h3>

<p>Assume \\(y = \\sum_{n=0}^{\\infty} a_n x^n\\). Then:
\\[
y' = \\sum_{n=1}^{\\infty} n a_n x^{n-1} = \\sum_{n=0}^{\\infty} (n+1)a_{n+1} x^n,
\\]
\\[
y'' = \\sum_{n=2}^{\\infty} n(n-1) a_n x^{n-2} = \\sum_{n=0}^{\\infty} (n+2)(n+1)a_{n+2} x^n.
\\]
The re-indexing (shift \\(n \\mapsto n+1\\) or \\(n \\mapsto n+2\\)) is the key manipulation that lets everything start at \\(n=0\\) with the same power \\(x^n\\).</p>

<h3>Step 2: Substitute and Collect</h3>

<p>Substitute \\(y, y', y''\\) into the ODE. Write every term as a series in \\(x^n\\). Combine into a single sum.</p>

<h3>Step 3: Match Coefficients</h3>

<p>Since a power series is identically zero if and only if every coefficient is zero, set the coefficient of each power \\(x^n\\) equal to zero. This yields a <em>recurrence relation</em> for \\(a_n\\).</p>

<div class="env-block example">
    <div class="env-title">Example: The Hermite Equation</div>
    <div class="env-body">
        <p>\\(y'' - 2xy' + 2\\lambda y = 0\\) (\\(\\lambda\\) a parameter). Substituting:
        \\[
        \\sum_{n=0}^\\infty (n+2)(n+1)a_{n+2}x^n - 2x\\sum_{n=0}^\\infty(n+1)a_{n+1}x^n + 2\\lambda\\sum_{n=0}^\\infty a_n x^n = 0.
        \\]
        The middle term: \\(-2x\\sum(n+1)a_{n+1}x^n = -2\\sum(n+1)a_{n+1}x^{n+1} = -2\\sum n a_n x^n\\) (re-index). So the coefficient of \\(x^n\\) is:
        \\[
        (n+2)(n+1)a_{n+2} - 2n a_n + 2\\lambda a_n = 0
        \\quad \\Longrightarrow \\quad
        a_{n+2} = \\frac{2(n-\\lambda)}{(n+1)(n+2)}a_n.
        \\]
        </p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Key Fact: Two Independent Solutions from One Recurrence</div>
    <div class="env-body">
        <p>Because the recurrence relates \\(a_{n+2}\\) to \\(a_n\\), the even-indexed coefficients \\(a_0, a_2, a_4, \\ldots\\) and odd-indexed coefficients \\(a_1, a_3, a_5, \\ldots\\) form two independent chains. Choosing \\(a_0=1, a_1=0\\) gives one solution; \\(a_0=0, a_1=1\\) gives the other. Together they form a basis for the solution space.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-ordinary-vs-singular',
                    title: 'Ordinary Point vs. Singular Point: What the Solutions Look Like',
                    description: 'At an ordinary point the two solutions are both analytic (Taylor series). Near a singular point one solution may blow up or involve logarithms. Compare the behavior.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 100, originY: 180, scale: 50
                        });

                        var mode = 'ordinary';
                        var btnOrd = VizEngine.createButton(controls, 'Ordinary point x\u2080=0', function() { mode='ordinary'; draw(); });
                        var btnSing = VizEngine.createButton(controls, 'Singular point example', function() { mode='singular'; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            if (mode === 'ordinary') {
                                // y'' + y = 0 at x0=0: solutions sin(x), cos(x) — both analytic
                                viz.drawFunction(function(x) { return Math.cos(x); }, -1.8, 8.5, viz.colors.blue, 2.5);
                                viz.drawFunction(function(x) { return Math.sin(x); }, -1.8, 8.5, viz.colors.teal, 2.5);

                                viz.screenText("y'' + y = 0  (ordinary point at x\u2080=0)", viz.width/2, 16, viz.colors.white, 13);
                                viz.screenText('Both solutions are analytic everywhere', viz.width/2, 34, viz.colors.text, 11);

                                var ctx = viz.ctx;
                                ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                                ctx.fillStyle = viz.colors.blue; ctx.fillText('y\u2081 = cos(x)', 20, viz.height - 46);
                                ctx.fillStyle = viz.colors.teal; ctx.fillText('y\u2082 = sin(x)', 20, viz.height - 28);
                                ctx.fillStyle = viz.colors.text; ctx.fillText('Radius of convergence: \u221e', 20, viz.height - 10);
                            } else {
                                // Euler equation x^2 y'' - y = 0: solutions x^r with r(r-1)-1=0 => r^2-r-1=0
                                // r = (1 + sqrt(5))/2 (golden ratio) and (1-sqrt(5))/2
                                var r1 = (1 + Math.sqrt(5)) / 2;   // ~1.618
                                var r2 = (1 - Math.sqrt(5)) / 2;   // ~-0.618
                                viz.drawFunction(function(x) {
                                    if (x <= 0.05) return NaN;
                                    return Math.pow(x, r1);
                                }, 0.05, 4, viz.colors.blue, 2.5);
                                viz.drawFunction(function(x) {
                                    if (x <= 0.05) return NaN;
                                    return Math.pow(x, r2);
                                }, 0.05, 4, viz.colors.orange, 2.5);

                                // Divergence indicator at x=0
                                var [sx0] = viz.toScreen(0, 0);
                                viz.ctx.strokeStyle = viz.colors.red; viz.ctx.lineWidth = 2; viz.ctx.setLineDash([4,3]);
                                viz.ctx.beginPath(); viz.ctx.moveTo(sx0, 0); viz.ctx.lineTo(sx0, viz.height); viz.ctx.stroke();
                                viz.ctx.setLineDash([]);

                                viz.screenText("x\u00b2y'' - y = 0  (singular point at x=0)", viz.width/2, 16, viz.colors.white, 13);
                                viz.screenText('One solution blows up at the singular point', viz.width/2, 34, viz.colors.text, 11);

                                var ctx = viz.ctx;
                                ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                                ctx.fillStyle = viz.colors.blue; ctx.fillText('y\u2081 = x^' + r1.toFixed(3) + ' (bounded)', 20, viz.height - 46);
                                ctx.fillStyle = viz.colors.orange; ctx.fillText('y\u2082 = x^' + r2.toFixed(3) + ' (diverges)', 20, viz.height - 28);
                                ctx.fillStyle = viz.colors.red; ctx.fillText('singular at x=0 \u2192', 20, viz.height - 10);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Substitute \\(y = \\sum a_n x^n\\) into \\(y\'\' + xy\' + y = 0\\). Show that the recurrence is \\(a_{n+2} = -\\frac{n+1}{(n+2)(n+1)}a_n = -\\frac{a_n}{n+2}\\).',
                    hint: 'Write \\(y\'\' = \\sum (n+2)(n+1)a_{n+2}x^n\\) and \\(xy\' = \\sum n a_n x^n\\) (after re-indexing). Then match coefficients of \\(x^n\\).',
                    solution: 'From \\(xy\'\\): \\(x \\sum_{n=1}^\\infty na_n x^{n-1} = \\sum_{n=1}^\\infty na_n x^n = \\sum_{n=0}^\\infty na_n x^n\\). Substituting all three terms and collecting: \\((n+2)(n+1)a_{n+2} + na_n + a_n = 0\\), so \\((n+2)(n+1)a_{n+2} = -(n+1)a_n\\), giving \\(a_{n+2} = -a_n/(n+2)\\). This yields a solution expressible in terms of the incomplete gamma function.'
                },
                {
                    question: 'For \\(y\'\' - x^2 y = 0\\), the recurrence links \\(a_{n+4}\\) to \\(a_n\\) (not \\(a_{n+2}\\) to \\(a_n\\)). Why? Write out the first four nonzero terms of each of the two independent solutions.',
                    hint: 'The coefficient of \\(y\\) is \\(x^2\\), so substituting introduces a shift of 2 extra powers. Work out what power of \\(x\\) appears in each term after substitution.',
                    solution: 'Substituting: \\(\\sum(n+2)(n+1)a_{n+2}x^n - x^2\\sum a_n x^n = \\sum(n+2)(n+1)a_{n+2}x^n - \\sum a_n x^{n+2} = 0\\). Re-index the second sum: \\(\\sum a_{n-2}x^n\\) (with \\(a_n=0\\) for \\(n<0\\)). Matching: \\(a_{n+2} = a_{n-2}/[(n+2)(n+1)]\\) for \\(n\\geq 2\\), i.e., \\(a_{n+4} = a_n/[(n+4)(n+3)]\\). Solution 1 (\\(a_0=1, a_1=0\\)): \\(1 + x^4/(4\\cdot 3) + \\ldots\\). Solution 2 (\\(a_0=0, a_1=1\\)): \\(x + x^5/(5\\cdot 4) + \\ldots\\).'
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
<h2>Recurrence Relations</h2>

<p>After substituting \\(y = \\sum a_n x^n\\) and matching coefficients of \\(x^n\\), we obtain a <strong>recurrence relation</strong> expressing \\(a_{n+k}\\) in terms of earlier \\(a_j\\). The structure of this recurrence determines everything: how many free parameters exist (two, for a second-order ODE), how fast the coefficients grow, and whether the series terminates into a polynomial.</p>

<h3>Reading the Recurrence</h3>

<p>A typical second-order recurrence has the form
\\[
a_{n+2} = f(n)\\, a_n + g(n)\\, a_{n-1} + \\cdots
\\]
The <em>free parameters</em> are \\(a_0\\) and \\(a_1\\), which are unconstrained. Every other coefficient is determined by these two via the recurrence. Two independent solutions arise by the choices \\((a_0, a_1) = (1, 0)\\) and \\((a_0, a_1) = (0, 1)\\).</p>

<h3>Polynomial Solutions via Termination</h3>

<p>If for some integer \\(N\\) we have \\(f(N) = 0\\) (and \\(a_{N+1} = 0\\) for an odd-series), then \\(a_{N+2} = a_{N+4} = \\cdots = 0\\). The series <em>terminates</em> at degree \\(N\\), giving a polynomial solution. This is how the Hermite polynomials arise from the Hermite equation and the Legendre polynomials from the Legendre equation.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 8.2 (Hermite Polynomials from Termination)</div>
    <div class="env-body">
        <p>The Hermite equation \\(y'' - 2xy' + 2\\lambda y = 0\\) has recurrence</p>
        \\[
        a_{n+2} = \\frac{2(n - \\lambda)}{(n+1)(n+2)}\\,a_n.
        \\]
        <p>When \\(\\lambda = m\\) is a nonneg integer and we choose the appropriate parity: if \\(m\\) is even, take \\(a_1=0\\); if \\(m\\) is odd, take \\(a_0=0\\). Then \\(a_{m+2} = 0\\) and the series terminates at degree \\(m\\). After normalization, the resulting polynomial is \\(H_m(x)\\), the \\(m\\)th Hermite polynomial.</p>
        <ul>
            <li>\\(H_0(x) = 1\\)</li>
            <li>\\(H_1(x) = 2x\\)</li>
            <li>\\(H_2(x) = 4x^2 - 2\\)</li>
            <li>\\(H_3(x) = 8x^3 - 12x\\)</li>
            <li>\\(H_4(x) = 16x^4 - 48x^2 + 12\\)</li>
        </ul>
    </div>
</div>

<h3>Ratio Test and Radius of Convergence</h3>

<p>For the recurrence \\(a_{n+2} = c(n)\\, a_n\\), the ratio \\(|a_{n+2}x^{n+2}|/|a_n x^n| = |c(n)| x^2\\). If \\(|c(n)| \\to L\\) as \\(n \\to \\infty\\), the radius of convergence satisfies \\(\\rho^2 = 1/L\\), i.e., \\(\\rho = 1/\\sqrt{L}\\). When \\(c(n) \\to 0\\) (as in Airy's equation, where \\(c(n) = 1/[(n+2)(n+3)] \\to 0\\)), the series converges for all \\(x\\) and \\(\\rho = \\infty\\).</p>
`,
            visualizations: [
                {
                    id: 'viz-recurrence-table',
                    title: 'Step-by-Step Coefficient Computation',
                    description: 'Watch the recurrence relation build the power series coefficients one by one. Choose an equation and an initial condition, then step through the computation.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 40, originY: 190, scale: 1
                        });

                        var step = 0, maxStep = 7;
                        var eqn = 'hermite';

                        var btnHerm = VizEngine.createButton(controls, 'Hermite (\u03bb=2)', function() { eqn='hermite'; step=0; draw(); });
                        var btnAiry = VizEngine.createButton(controls, "Airy y''-xy=0", function() { eqn='airy'; step=0; draw(); });
                        var btnNext = VizEngine.createButton(controls, 'Next term \u2192', function() { if(step<maxStep) step++; draw(); });
                        var btnReset = VizEngine.createButton(controls, 'Reset', function() { step=0; draw(); });

                        function hermiteCoeff(n, a0, a1) {
                            // lambda=2, recurrence: a_{n+2} = 2(n-2)/((n+1)(n+2)) * a_n
                            var a = [a0, a1];
                            for (var k = 0; k <= n; k++) {
                                a.push(2 * (k - 2) / ((k + 1) * (k + 2)) * a[k]);
                            }
                            return a;
                        }
                        function airyCoeff(n, a0, a1) {
                            // y'' - xy = 0: a_{n+3} = a_n / ((n+2)(n+3))
                            var a = [a0, a1, 0];
                            for (var k = 0; k + 2 < n + 3; k++) {
                                a.push(a[k] / ((k + 2) * (k + 3)));
                            }
                            return a;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var a0 = 1, a1 = 0;
                            var coeffs, recStr, titleStr;
                            if (eqn === 'hermite') {
                                coeffs = hermiteCoeff(maxStep + 2, a0, a1);
                                recStr = 'a\u2099\u208a\u00b2 = 2(n\u22122)/[(n+1)(n+2)] \u00b7 a\u2099';
                                titleStr = "Hermite equation y'' \u2212 2xy' + 4y = 0  (\u03bb=2)";
                            } else {
                                coeffs = airyCoeff(maxStep + 3, a0, a1);
                                recStr = "a\u2099\u208a\u00b3 = a\u2099 / [(n+2)(n+3)]";
                                titleStr = "Airy's equation y'' \u2212 xy = 0";
                            }

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText(titleStr, viz.width / 2, 12);

                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = '12px monospace';
                            ctx.fillText(recStr, viz.width / 2, 32);

                            // Table header
                            var colW = 70, startX = 30, rowH = 38, tableTop = 60;
                            var headers = ['n', 'a\u2099', 'a\u2099 \u00d7 x\u207f', 'status'];
                            var colXs = [startX, startX+80, startX+210, startX+380];

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = 'bold 11px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
                            headers.forEach(function(h, i) { ctx.fillText(h, colXs[i], tableTop + rowH/2); });

                            // Separator line
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(startX-5, tableTop+rowH); ctx.lineTo(viz.width-10, tableTop+rowH); ctx.stroke();

                            var showN = eqn === 'hermite' ? Math.min(step + 2, maxStep) : Math.min(step + 2, maxStep);

                            for (var n = 0; n <= showN; n++) {
                                var y = tableTop + rowH * (n + 1) + rowH / 2;
                                if (y > viz.height - 20) break;
                                var an = coeffs[n];
                                var isZero = Math.abs(an) < 1e-12;
                                var color = n <= 1 ? viz.colors.orange : (isZero ? viz.colors.text : viz.colors.blue);
                                var label = n <= 1 ? ' (free)' : '';

                                ctx.fillStyle = color;
                                ctx.font = '11px monospace'; ctx.textAlign = 'left';
                                ctx.fillText(String(n), colXs[0], y);
                                ctx.fillText(an.toFixed(5) + label, colXs[1], y);
                                ctx.fillText(isZero ? '0' : an.toFixed(4) + 'x^' + n, colXs[2], y);

                                ctx.font = '10px -apple-system,sans-serif';
                                if (n <= 1) {
                                    ctx.fillStyle = viz.colors.orange;
                                    ctx.fillText('initial condition', colXs[3], y);
                                } else if (isZero) {
                                    ctx.fillStyle = viz.colors.green;
                                    ctx.fillText('terminates!', colXs[3], y);
                                } else {
                                    ctx.fillStyle = viz.colors.blue;
                                    ctx.fillText('from recurrence', colXs[3], y);
                                }

                                // Horizontal line
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(startX-5, y+rowH/2); ctx.lineTo(viz.width-10, y+rowH/2); ctx.stroke();
                            }

                            viz.screenText('Step ' + step + ' / ' + maxStep, viz.width - 60, viz.height - 14, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the Hermite equation with \\(\\lambda=3\\), find the recurrence and identify the polynomial solution. Write out \\(H_3(x)\\) up to normalization.',
                    hint: 'The recurrence is \\(a_{n+2} = 2(n-3)/[(n+1)(n+2)]a_n\\). Since \\(\\lambda=3\\) is odd, take \\(a_0=0, a_1=1\\). Check when \\(a_{n+2}=0\\).',
                    solution: 'With \\(a_0=0, a_1=1\\): \\(a_3 = 2(1-3)/(2\\cdot3) = -4/6 = -2/3\\). Then \\(a_5 = 2(3-3)/(4\\cdot5)\\cdot a_3 = 0\\). So \\(y = x + (-2/3)x^3/1 \\cdot \\ldots\\). More carefully: \\(y = a_1(x - (2/3)x^3)\\). Normalized (convention: leading coefficient \\(2^n\\)), \\(H_3(x) = 8x^3 - 12x\\), obtained by rescaling \\(a_1\\).'
                },
                {
                    question: 'Show that the recurrence for Airy\'s equation \\(y\'\' - xy = 0\\) has \\(\\rho = \\infty\\) (the series converges for all \\(x\\)).',
                    hint: 'Use the ratio test on \\(|a_{n+3}x^{n+3}|/|a_n x^n|\\) and let \\(n\\to\\infty\\).',
                    solution: '\\(|a_{n+3}/a_n| = 1/[(n+2)(n+3)] \\to 0\\) as \\(n\\to\\infty\\). The ratio of consecutive nonzero terms is \\(|a_{n+3}x^{n+3}/(a_n x^n)| = |x|^3/[(n+2)(n+3)] \\to 0\\) for any fixed \\(x\\). By the ratio test, the series converges absolutely for all \\(x \\in \\mathbb{R}\\), so \\(\\rho = \\infty\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Airy's Equation
        // ================================================================
        {
            id: 'sec-airy',
            title: "Airy's Equation",
            content: `
<h2>Airy's Equation: \\(y'' - xy = 0\\)</h2>

<p>Airy's equation is the canonical example of a linear ODE whose solutions cannot be expressed in elementary functions, yet have precise power series representations and beautiful asymptotic behavior.</p>

<div class="env-block intuition">
    <div class="env-title">Why Airy?</div>
    <div class="env-body">
        <p>Airy's equation arises when linearizing the Schr&ouml;dinger equation near a classical turning point (where kinetic energy goes to zero), in the optics of caustics and rainbows, and in the theory of diffraction. Its solutions \\(\\text{Ai}(x)\\) and \\(\\text{Bi}(x)\\) are as fundamental to mathematical physics as \\(\\sin\\) and \\(\\cos\\).</p>
    </div>
</div>

<h3>Deriving the Power Series</h3>

<p>At \\(x=0\\), the coefficient of \\(y\\) is \\(-x\\), which is analytic. So \\(x_0=0\\) is an ordinary point. Substitute \\(y = \\sum a_n x^n\\):
\\[
\\sum_{n=0}^\\infty (n+2)(n+1)a_{n+2}x^n - x \\sum_{n=0}^\\infty a_n x^n = 0.
\\]
The product \\(x \\cdot \\sum a_n x^n = \\sum a_n x^{n+1} = \\sum_{n=1}^\\infty a_{n-1}x^n\\). Matching coefficients of \\(x^n\\) for \\(n \\geq 1\\):
\\[
(n+2)(n+1)a_{n+2} = a_{n-1}
\\quad \\Longrightarrow \\quad
a_{n+3} = \\frac{a_n}{(n+2)(n+3)}.
\\]
And from the \\(n=0\\) term: \\(2 \\cdot 1 \\cdot a_2 = 0\\), so \\(a_2 = 0\\).</p>

<h3>The Two Solutions</h3>

<p>With \\(a_2=0\\), the recurrence \\(a_{n+3} = a_n/[(n+2)(n+3)]\\) generates three interleaved families based on \\(n \\pmod{3}\\). Starting from \\(a_0=1, a_1=0\\):</p>
\\[
y_1(x) = 1 + \\frac{x^3}{2\\cdot 3} + \\frac{x^6}{2\\cdot 3\\cdot 5\\cdot 6} + \\frac{x^9}{2\\cdot 3\\cdot 5\\cdot 6\\cdot 8\\cdot 9} + \\cdots
\\]
Starting from \\(a_0=0, a_1=1\\):
\\[
y_2(x) = x + \\frac{x^4}{3\\cdot 4} + \\frac{x^7}{3\\cdot 4\\cdot 6\\cdot 7} + \\frac{x^{10}}{3\\cdot 4\\cdot 6\\cdot 7\\cdot 9\\cdot 10} + \\cdots
\\]

<h3>Airy Functions</h3>

<p>The standard Airy functions are specific linear combinations of \\(y_1, y_2\\) normalized by values at 0:
\\[
\\text{Ai}(x) = c_1 y_1(x) + c_2 y_2(x), \\quad c_1 = \\frac{\\text{Ai}(0)}{y_1(0)} = \\text{Ai}(0), \\quad c_2 = \\text{Ai}'(0),
\\]
where \\(\\text{Ai}(0) = 3^{-2/3}/\\Gamma(2/3) \\approx 0.3550\\) and \\(\\text{Ai}'(0) = -3^{-1/3}/\\Gamma(1/3) \\approx -0.2588\\).</p>

<div class="env-block remark">
    <div class="env-title">Asymptotic Behavior</div>
    <div class="env-body">
        <p>For large positive \\(x\\): \\(\\text{Ai}(x) \\sim \\frac{1}{2\\sqrt{\\pi}}x^{-1/4}e^{-2x^{3/2}/3}\\) (decays). For large negative \\(x\\): \\(\\text{Ai}(x) \\sim \\frac{1}{\\sqrt{\\pi}}|x|^{-1/4}\\sin(2|x|^{3/2}/3 + \\pi/4)\\) (oscillates). \\(\\text{Bi}(x)\\) grows exponentially for \\(x \\to +\\infty\\).</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-airy-functions',
                    title: 'Airy Functions and Power Series Partial Sums',
                    description: 'Plot Ai(x) and Bi(x) along with partial sums of their power series. Adjust the number of terms to see convergence. The series converges globally but is accurate only within the visible window for moderate N.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 200, originY: 200, scale: 50
                        });

                        var N = 12, showBi = false;
                        VizEngine.createSlider(controls, 'Terms N', 3, 40, N, 1, function(v) { N = Math.round(v); draw(); });
                        VizEngine.createButton(controls, 'Toggle Bi(x)', function() { showBi = !showBi; draw(); });

                        var Ai0 = 0.35502805388781723926;
                        var Aip0 = -0.25881940379280679841;
                        var Bi0 = 0.61492663483438896820;
                        var Bip0 = 0.44828835735382635439;

                        function airyBasisCoeffs(a0, a1, nTerms) {
                            var a = new Array(nTerms + 1).fill(0);
                            a[0] = a0; if (nTerms >= 1) a[1] = a1;
                            // a_2 = 0 always
                            for (var n = 0; n + 3 <= nTerms; n++) {
                                a[n + 3] = a[n] / ((n + 2) * (n + 3));
                            }
                            return a;
                        }

                        function evalPoly(a, x) {
                            var s = 0, xn = 1;
                            for (var i = 0; i < a.length; i++) {
                                s += a[i] * xn;
                                xn *= x;
                                if (!isFinite(s)) return NaN;
                            }
                            return s;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var xMin = -5, xMax = 4;
                            var f1 = airyBasisCoeffs(1, 0, N + 2);
                            var f2 = airyBasisCoeffs(0, 1, N + 2);

                            // Exact Ai via many terms
                            var f1full = airyBasisCoeffs(1, 0, 60);
                            var f2full = airyBasisCoeffs(0, 1, 60);

                            viz.drawFunction(function(x) {
                                var v = Ai0 * evalPoly(f1full, x) + Aip0 * evalPoly(f2full, x);
                                return Math.abs(v) > 3 ? NaN : v;
                            }, xMin, xMax, viz.colors.blue, 2, 500);

                            // Partial sum Ai
                            viz.drawFunction(function(x) {
                                var v = Ai0 * evalPoly(f1, x) + Aip0 * evalPoly(f2, x);
                                return Math.abs(v) > 3 ? NaN : v;
                            }, xMin, xMax, viz.colors.teal, 1.5, 500);

                            if (showBi) {
                                viz.drawFunction(function(x) {
                                    var v = Bi0 * evalPoly(f1full, x) + Bip0 * evalPoly(f2full, x);
                                    return Math.abs(v) > 3 ? NaN : v;
                                }, xMin, 2, viz.colors.orange, 2, 500);

                                viz.drawFunction(function(x) {
                                    var v = Bi0 * evalPoly(f1, x) + Bip0 * evalPoly(f2, x);
                                    return Math.abs(v) > 3 ? NaN : v;
                                }, xMin, 2, viz.colors.yellow, 1.5, 500);
                            }

                            // Oscillation region marker
                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.teal + '15';
                            var [sx0] = viz.toScreen(xMin, 0);
                            var [sx1] = viz.toScreen(0, 0);
                            ctx.fillRect(sx0, 0, sx1 - sx0, viz.height);

                            viz.screenText('oscillates (x<0)', (xMin / 2) * 0 + viz.originX / 4, viz.height - 14, viz.colors.text, 10);

                            // Legend
                            ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath(); ctx.moveTo(12, 18); ctx.lineTo(40, 18); ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2; ctx.stroke();
                            ctx.fillText('Ai(x) exact (N=60)', 44, 18);

                            ctx.beginPath(); ctx.moveTo(12, 36); ctx.lineTo(40, 36); ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 1.5; ctx.stroke();
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('Ai(x) partial sum N=' + N, 44, 36);

                            if (showBi) {
                                ctx.beginPath(); ctx.moveTo(12, 54); ctx.lineTo(40, 54); ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2; ctx.stroke();
                                ctx.fillStyle = viz.colors.orange;
                                ctx.fillText('Bi(x) exact', 44, 54);
                            }

                            viz.screenText("Airy equation y'' \u2212 xy = 0", viz.width / 2, viz.height - 14, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: "Write out the first 6 terms (degrees 0 through 8, skipping zeros) of the power series solution \\(y_1(x)\\) to Airy's equation with \\(y_1(0)=1, y_1'(0)=0\\).",
                    hint: "Use the recurrence \\(a_{n+3} = a_n/[(n+2)(n+3)]\\) starting from \\(a_0=1, a_1=a_2=0\\). Only multiples of 3 survive.",
                    solution: "\\(a_0=1, a_3=1/(2\\cdot3)=1/6, a_6=a_3/(5\\cdot6)=1/180, a_9=a_6/(8\\cdot9)=1/12960, \\ldots\\). So \\(y_1(x)=1+\\frac{x^3}{6}+\\frac{x^6}{180}+\\frac{x^9}{12960}+\\cdots\\)."
                },
                {
                    question: "Verify numerically that \\(y_1(1) \\approx 1 + 1/6 + 1/180 \\approx 1.1722\\). Compare to \\(\\text{Ai}(1)/\\text{Ai}(0) \\approx 0.1353/0.3550 \\approx 0.3811\\). Why do they differ?",
                    hint: "\\(y_1\\) is not Ai; it is one of the two basis solutions. Ai is a specific linear combination \\(\\text{Ai}(0)y_1 + \\text{Ai}'(0)y_2\\).",
                    solution: "\\(y_1\\) corresponds to setting \\(a_0=1, a_1=0\\), while Ai has \\(a_0=\\text{Ai}(0)\\approx0.3550\\) and \\(a_1=\\text{Ai}'(0)\\approx-0.2588\\). At \\(x=1\\): \\(\\text{Ai}(1) = 0.3550 \\cdot y_1(1) + (-0.2588)\\cdot y_2(1)\\). The negative contribution from \\(y_2\\) (which is \\(x + x^4/12 + \\ldots \\approx 1.089\\) at \\(x=1\\)) gives \\(0.3550 \\times 1.172 - 0.2588 \\times 1.089 \\approx 0.416 - 0.282 \\approx 0.134\\), consistent with the known value."
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge: Hermite Polynomials & What Comes Next',
            content: `
<h2>Hermite Polynomials and the Road to Frobenius</h2>

<p>We close by seeing how two recurring themes in ODEs, polynomial solutions and special functions, emerge naturally from the power series method.</p>

<h3>Hermite Polynomials in Physics</h3>

<p>The quantum harmonic oscillator in one dimension has stationary states satisfying</p>
\\[
\\psi'' + (E - x^2)\\psi = 0.
\\]
Substituting \\(\\psi = e^{-x^2/2}H(x)\\) transforms this into the Hermite equation \\(H'' - 2xH' + 2\\lambda H = 0\\) with \\(\\lambda = E - 1/2\\). Physical (normalizable) wavefunctions require \\(\\lambda\\) to be a nonneg integer, forcing \\(H\\) to be a Hermite polynomial. The energy levels \\(E_n = n + 1/2\\) emerge directly from the termination condition of the power series!</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 8.3 (Hermite Orthogonality)</div>
    <div class="env-body">
        <p>The Hermite polynomials satisfy the orthogonality relation</p>
        \\[
        \\int_{-\\infty}^{\\infty} H_m(x) H_n(x) e^{-x^2} \\,dx = \\sqrt{\\pi}\\, 2^n n! \\,\\delta_{mn}.
        \\]
        <p>This is a consequence of the Sturm-Liouville structure of the Hermite equation: it is self-adjoint with weight \\(w(x) = e^{-x^2}\\) on \\((-\\infty, \\infty)\\).</p>
    </div>
</div>

<h3>The Limit of the Power Series Method</h3>

<p>Everything in this chapter assumed \\(x_0\\) is an <em>ordinary</em> point. What if it is not? Consider \\(xy'' + y' + xy = 0\\) (Bessel's equation of order 0). At \\(x=0\\) we have a <em>regular singular point</em> (the coefficient of \\(y''\\) vanishes). A naive power series \\(\\sum a_n x^n\\) fails to capture the logarithmic solution \\(J_0(x)\\ln x + \\ldots\\). Chapter 9 introduces the <strong>Frobenius method</strong>, which modifies the ansatz to</p>
\\[
y = x^r \\sum_{n=0}^\\infty a_n x^n,
\\]
for an exponent \\(r\\) determined by the <em>indicial equation</em>. The power series method of this chapter is the \\(r=0\\) special case.</p>

<div class="env-block intuition">
    <div class="env-title">What to Take Away</div>
    <div class="env-body">
        <ul>
            <li>Power series convert an ODE into algebra: a recurrence relation.</li>
            <li>The radius of convergence equals the distance to the nearest (possibly complex) singularity.</li>
            <li>Integer parameter values cause series termination, giving polynomial solutions.</li>
            <li>Airy, Hermite, Legendre, Chebyshev functions all arise this way.</li>
            <li>Ordinary points yield Taylor series; singular points need Frobenius (Ch 9).</li>
        </ul>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-hermite',
                    title: 'Hermite Polynomials: Series Termination in Action',
                    description: 'As the parameter lambda passes through integer values, the power series terminates into a polynomial. Compare the polynomial (exact) with the diverging non-polynomial solution.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 280, originY: 210, scale: 42
                        });

                        var lam = 2;
                        VizEngine.createSlider(controls, '\u03bb', 0, 5, lam, 1, function(v) { lam = Math.round(v); draw(); });

                        function hermiteCoeffs(lambda, a0, a1, nTerms) {
                            var a = [a0, a1];
                            for (var n = 0; n < nTerms; n++) {
                                a.push(2 * (n - lambda) / ((n + 1) * (n + 2)) * a[n]);
                            }
                            return a;
                        }

                        function evalPoly(a, x, n) {
                            var s = 0, xk = 1;
                            for (var k = 0; k <= Math.min(n, a.length - 1); k++) {
                                s += a[k] * xk; xk *= x;
                                if (!isFinite(s)) return NaN;
                            }
                            return s;
                        }

                        var hColors = [viz.colors.blue, viz.colors.teal, viz.colors.green, viz.colors.yellow, viz.colors.orange, viz.colors.red];

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var xMin = -3, xMax = 3;

                            // Polynomial solution (terminates at n=lam)
                            var isEven = (lam % 2 === 0);
                            var a0poly = isEven ? 1 : 0, a1poly = isEven ? 0 : 1;
                            var cpoly = hermiteCoeffs(lam, a0poly, a1poly, lam + 4);

                            viz.drawFunction(function(x) {
                                var v = evalPoly(cpoly, x, lam);
                                return Math.abs(v) > 5 ? NaN : v / Math.max(1, Math.abs(cpoly[lam])) * 1.5;
                            }, xMin, xMax, hColors[lam], 2.5, 300);

                            // Non-polynomial (other parity, diverges)
                            var a0div = isEven ? 0 : 1, a1div = isEven ? 1 : 0;
                            var cdiv = hermiteCoeffs(lam, a0div, a1div, 28);
                            viz.drawFunction(function(x) {
                                var v = evalPoly(cdiv, x, 28);
                                return Math.abs(v) > 5 ? NaN : v;
                            }, xMin, xMax, viz.colors.text, 1, 300);

                            var ctx = viz.ctx;
                            ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
                            ctx.fillStyle = hColors[lam];
                            ctx.fillText('H_' + lam + '(x)  (terminates at degree ' + lam + ')', 12, 20);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('Other solution (diverges, 28 terms)', 12, 38);

                            viz.screenText("Hermite equation y'' \u2212 2xy' + 2\u03bby = 0,  \u03bb=" + lam, viz.width/2, viz.height - 14, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'The quantum harmonic oscillator ground state has energy \\(E_0 = 1/2\\). Show that \\(\\lambda = E_0 - 1/2 = 0\\) corresponds to the Hermite polynomial \\(H_0(x) = 1\\), so the wavefunction is \\(\\psi_0(x) = C e^{-x^2/2}\\).',
                    hint: 'Substitute \\(\\lambda=0\\) into the recurrence \\(a_{n+2} = 2(n-0)/[(n+1)(n+2)]a_n\\). Take \\(a_0=1, a_1=0\\). What is \\(a_2\\)?',
                    solution: '\\(a_2 = 2(0-0)/(1\\cdot2)\\cdot a_0 = 0\\). Then all subsequent even coefficients are zero, so \\(y = 1 = H_0\\). The wavefunction \\(\\psi_0 = e^{-x^2/2}H_0(x) = e^{-x^2/2}\\) is the familiar Gaussian ground state.'
                },
                {
                    question: 'Why does the power series method fail to give the general solution to \\(xy\'\' + y\' = 0\\) centered at \\(x_0=0\\)? What is the actual general solution?',
                    hint: 'Check whether \\(x=0\\) is an ordinary or singular point. Note the equation is exact: it can be written as \\((xy\')\' = 0\\).',
                    solution: 'Standard form: \\(y\'\' + (1/x)y\' = 0\\). Here \\(P(x) = 1/x\\) is not analytic at \\(x=0\\), so \\(x=0\\) is a singular point. The power series method does not apply there. Integrating: \\((xy\')\'=0 \\Rightarrow xy\' = c_1 \\Rightarrow y\' = c_1/x \\Rightarrow y = c_1 \\ln x + c_2\\). The logarithmic solution \\(\\ln x\\) cannot be captured by \\(\\sum a_n x^n\\). This requires the Frobenius method (Chapter 9).'
                },
                {
                    question: 'Compute the first four nonzero Hermite polynomial coefficients of \\(H_4(x)\\) using the recurrence, then verify the standard formula \\(H_4(x) = 16x^4 - 48x^2 + 12\\).',
                    hint: 'Use \\(\\lambda=4\\), \\(a_0=1, a_1=0\\). Apply \\(a_{n+2}=2(n-4)/[(n+1)(n+2)]a_n\\) for \\(n=0,2,4\\).',
                    solution: '\\(a_0=1\\). \\(a_2=2(0-4)/(1\\cdot2)=-4\\). \\(a_4=2(2-4)/(3\\cdot4)\\cdot(-4)=(-4/6)\\cdot(-4)=8/3\\). \\(a_6=2(4-4)/(5\\cdot6)\\cdot(8/3)=0\\). So \\(y=1-4x^2+(8/3)x^4\\). Scaling by \\(6\\) gives \\(6-24x^2+16x^4=16x^4-24x^2\\cdot 2+12\\cdot1\\). The standard normalization multiplies by 3: \\(H_4=16x^4-48x^2+12\\). Verified.'
                },
                {
                    question: "Use the first five terms of the power series for \\(\\text{Ai}(x)\\) to estimate \\(\\text{Ai}(0.5)\\). Compare with the known value \\(\\text{Ai}(0.5) \\approx 0.2316\\).",
                    hint: "Use \\(\\text{Ai}(x) = \\text{Ai}(0)y_1(x) + \\text{Ai}'(0)y_2(x)\\) with \\(\\text{Ai}(0)\\approx0.3550\\) and \\(\\text{Ai}'(0)\\approx -0.2588\\). Compute \\(y_1(0.5)\\) and \\(y_2(0.5)\\) using the first few terms of each.",
                    solution: "\\(y_1(0.5)\\approx 1 + 0.5^3/6 = 1 + 0.02083 = 1.02083\\). \\(y_2(0.5)\\approx 0.5 + 0.5^4/12 = 0.5+0.005208=0.505208\\). Then \\(\\text{Ai}(0.5)\\approx 0.3550\\times1.02083+(-0.2588)\\times0.505208\\approx0.3624-0.1308=0.2316\\). This matches the exact value to four decimal places with just two terms in each series."
                }
            ]
        }
    ]
});
