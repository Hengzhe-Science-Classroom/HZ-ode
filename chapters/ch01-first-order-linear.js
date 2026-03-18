window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch01',
    number: 1,
    title: 'First-Order Linear Equations',
    subtitle: 'The integrating factor method and its geometry',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why First-Order Linear Equations?</h2>

<div class="env-block intuition">
    <div class="env-title">A Story of Growth and Decay</div>
    <div class="env-body">
        <p>A cup of coffee cools according to Newton's law of cooling: the rate of temperature change is proportional to the difference between the coffee and the room. If \\(T(t)\\) is the coffee's temperature and \\(T_a\\) is the ambient temperature, then</p>
        \\[\\frac{dT}{dt} = -k(T - T_a),\\]
        <p>which rearranges to \\(T' + kT = kT_a\\). This is a <strong>first-order linear equation</strong>: it involves the first derivative of the unknown function, and both \\(T\\) and \\(T'\\) appear to the first power. The "forcing" right-hand side \\(kT_a\\) represents the influence of the environment.</p>
        <p>The same structure appears in population growth with harvesting, radioactive decay, drug metabolism, electrical circuits, and mixing problems. First-order linear equations are the workhorse of applied mathematics.</p>
    </div>
</div>

<p>In Chapter 0 we introduced the notion of a differential equation and saw examples of direction fields. Now we develop the first systematic solution method: the <strong>integrating factor</strong>. This method works for <em>every</em> first-order linear equation, without exception. It is both a practical algorithm and a window into the geometry of solutions.</p>

<h3>What Makes an Equation "Linear"?</h3>

<p>A first-order ODE is <strong>linear</strong> if it can be written in the form</p>
\\[y' + P(x)\\,y = Q(x)\\]
<p>where \\(P\\) and \\(Q\\) are given functions of \\(x\\) (but <em>not</em> of \\(y\\)). The crucial feature is that \\(y\\) and \\(y'\\) both appear to the first power and are not multiplied together.</p>

<div class="env-block example">
    <div class="env-title">Example: Recognizing Linearity</div>
    <div class="env-body">
        <ul>
            <li>\\(y' + 3y = e^x\\): linear, with \\(P(x)=3\\), \\(Q(x)=e^x\\).</li>
            <li>\\(xy' - 2y = x^2\\): dividing by \\(x\\) gives \\(y' - \\frac{2}{x}y = x\\). Linear.</li>
            <li>\\(y' + y^2 = x\\): <em>not</em> linear, because \\(y\\) appears squared (this is a Bernoulli equation).</li>
            <li>\\(y' = \\sin(y)\\): <em>not</em> linear, because \\(y\\) appears inside a nonlinear function.</li>
        </ul>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Linearity as Superposition</div>
    <div class="env-body">
        <p>Linearity is not just a classification label; it has deep consequences. If \\(y_1\\) and \\(y_2\\) are both solutions to the <em>homogeneous</em> equation \\(y' + Py = 0\\), then so is \\(c_1 y_1 + c_2 y_2\\) for any constants \\(c_1, c_2\\). This <strong>superposition principle</strong> is the backbone of linear ODE theory and fails completely for nonlinear equations.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Standard Form
        // ================================================================
        {
            id: 'sec-standard-form',
            title: 'Standard Form: y\' + Py = Q',
            content: `
<h2>Standard Form: \\(y' + P(x)\\,y = Q(x)\\)</h2>

<p>Every first-order linear equation can be written in the <strong>standard form</strong></p>
\\[y' + P(x)\\,y = Q(x).\\]
<p>The first step in solving any first-order linear equation is to put it in this form. This may require dividing by the coefficient of \\(y'\\), which must be nonzero.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Standard Form)</div>
    <div class="env-body">
        <p>A first-order linear ODE in <strong>standard form</strong> is</p>
        \\[y' + P(x)\\,y = Q(x),\\]
        <p>where \\(P(x)\\) and \\(Q(x)\\) are continuous functions on some interval \\(I\\). When \\(Q(x) = 0\\), the equation is called <strong>homogeneous</strong>; otherwise it is <strong>nonhomogeneous</strong> (or <strong>inhomogeneous</strong>).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Converting to Standard Form</div>
    <div class="env-body">
        <p><strong>(a)</strong> \\(2y' + 6y = 4e^x\\). Divide by 2: \\(y' + 3y = 2e^x\\). Here \\(P(x) = 3\\), \\(Q(x) = 2e^x\\).</p>
        <p><strong>(b)</strong> \\(x\\,y' + 2y = \\sin x\\). Divide by \\(x\\) (valid for \\(x \\neq 0\\)): \\(y' + \\frac{2}{x}y = \\frac{\\sin x}{x}\\). Here \\(P(x) = 2/x\\), \\(Q(x) = (\\sin x)/x\\).</p>
        <p><strong>(c)</strong> \\((1+x^2)y' = x - (1+x^2)y\\). Rearrange: \\((1+x^2)y' + (1+x^2)y = x\\), so \\(y' + y = \\frac{x}{1+x^2}\\).</p>
    </div>
</div>

<h3>The Homogeneous Case</h3>

<p>The homogeneous equation \\(y' + P(x)\\,y = 0\\) is separable:</p>
\\[\\frac{dy}{y} = -P(x)\\,dx \\quad\\implies\\quad \\ln|y| = -\\int P(x)\\,dx + C \\quad\\implies\\quad y = Ce^{-\\int P(x)\\,dx}.\\]
<p>This gives us the <strong>general solution of the homogeneous equation</strong>. Every solution is a constant multiple of the single function \\(e^{-\\int P(x)\\,dx}\\), which forms a one-dimensional solution space.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 1.1 (Homogeneous Solution)</div>
    <div class="env-body">
        <p>The general solution to \\(y' + P(x)\\,y = 0\\) on an interval where \\(P\\) is continuous is</p>
        \\[y_h(x) = Ce^{-\\int P(x)\\,dx}\\]
        <p>where \\(C\\) is an arbitrary constant.</p>
    </div>
</div>

<p>The real challenge is when \\(Q(x) \\neq 0\\). We need a method that handles the nonhomogeneous case just as systematically. That method is the integrating factor.</p>

<div class="viz-placeholder" data-viz="viz-solution-family-linear"></div>
`,
            visualizations: [
                {
                    id: 'viz-solution-family-linear',
                    title: 'Solution Family: Convergence and Divergence',
                    description: 'The sign of \\(P(x)\\) determines whether solutions converge or diverge. When \\(P > 0\\), the homogeneous solutions \\(Ce^{-\\int P\\,dx}\\) decay to zero. When \\(P < 0\\), they grow without bound. Drag the slider to change \\(P\\) and watch the solution curves respond.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 80, originY: 190, scale: 40
                        });

                        var pVal = 1.0;
                        VizEngine.createSlider(controls, 'P', -3, 3, pVal, 0.1, function(v) {
                            pVal = v;
                            draw();
                        });

                        var cValues = [-3, -2, -1, -0.5, 0, 0.5, 1, 2, 3];
                        var curveColors = [
                            viz.colors.blue, viz.colors.teal, viz.colors.orange,
                            viz.colors.purple, viz.colors.white,
                            viz.colors.green, viz.colors.pink, viz.colors.yellow, viz.colors.red
                        ];

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;

                            // Title
                            viz.screenText("y' + Py = 0,  P = " + pVal.toFixed(1), viz.width / 2, 18, viz.colors.white, 14);

                            // Draw solution curves y = C * exp(-P*x)
                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            for (var i = 0; i < cValues.length; i++) {
                                var C = cValues[i];
                                var col = curveColors[i % curveColors.length];
                                viz.drawFunction(function(x) {
                                    return C * Math.exp(-pVal * x);
                                }, xMin, xMax, col + 'cc', 1.5);
                            }

                            // Annotation
                            var behavior = pVal > 0.01 ? 'Solutions converge to 0 (stable)' :
                                           pVal < -0.01 ? 'Solutions diverge from 0 (unstable)' :
                                           'Constant solutions (neutral)';
                            viz.screenText(behavior, viz.width / 2, viz.height - 16, viz.colors.teal, 12);

                            // Axis labels
                            viz.screenText('x', viz.width - 15, viz.originY - 10, viz.colors.text, 11);
                            viz.screenText('y', viz.originX + 12, 12, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Put the equation \\(e^x y\' + 2e^x y = \\cos x\\) in standard form and identify \\(P(x)\\) and \\(Q(x)\\).',
                    hint: 'Divide through by the coefficient of \\(y\'\\), which is \\(e^x\\).',
                    solution: 'Dividing by \\(e^x\\): \\(y\' + 2y = e^{-x}\\cos x\\). So \\(P(x) = 2\\) and \\(Q(x) = e^{-x}\\cos x\\).'
                },
                {
                    question: 'Solve the homogeneous equation \\(y\' - 3y = 0\\) and describe the behavior of solutions as \\(x \\to \\infty\\).',
                    hint: 'This is separable: \\(dy/y = 3\\,dx\\).',
                    solution: 'Separating: \\(\\ln|y| = 3x + C_0\\), so \\(y = Ce^{3x}\\). Since \\(P(x) = -3 < 0\\), all nonzero solutions grow exponentially: \\(|y| \\to \\infty\\) as \\(x \\to \\infty\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: The Integrating Factor
        // ================================================================
        {
            id: 'sec-integrating-factor',
            title: 'The Integrating Factor',
            content: `
<h2>The Integrating Factor</h2>

<div class="env-block intuition">
    <div class="env-title">The Core Idea</div>
    <div class="env-body">
        <p>The equation \\(y' + P(x)y = Q(x)\\) does not look like the derivative of anything recognizable. But what if we could multiply both sides by a cleverly chosen function \\(\\mu(x)\\) so that the left side becomes the derivative of a product? Then we could integrate both sides directly.</p>
        <p>The product rule says \\(\\frac{d}{dx}[\\mu y] = \\mu y' + \\mu' y\\). We want \\(\\mu y' + \\mu P y\\) to equal \\(\\mu y' + \\mu' y\\). Comparing, we need \\(\\mu' = \\mu P\\), i.e., \\(\\mu(x) = e^{\\int P(x)\\,dx}\\). This is the <strong>integrating factor</strong>.</p>
    </div>
</div>

<h3>Derivation</h3>

<p>Start with the standard form:</p>
\\[y' + P(x)\\,y = Q(x).\\]
<p>Multiply both sides by \\(\\mu(x) = e^{\\int P(x)\\,dx}\\):</p>
\\[\\mu(x)\\,y' + \\mu(x)\\,P(x)\\,y = \\mu(x)\\,Q(x).\\]

<p>Since \\(\\mu'(x) = P(x)\\,\\mu(x)\\) by construction, the left side is exactly \\(\\frac{d}{dx}[\\mu(x)\\,y]\\) by the product rule:</p>
\\[\\frac{d}{dx}\\bigl[\\mu(x)\\,y\\bigr] = \\mu(x)\\,Q(x).\\]

<p>Integrate both sides:</p>
\\[\\mu(x)\\,y = \\int \\mu(x)\\,Q(x)\\,dx + C.\\]

<p>Divide by \\(\\mu(x)\\):</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 1.2 (General Solution via Integrating Factor)</div>
    <div class="env-body">
        <p>The general solution to \\(y' + P(x)\\,y = Q(x)\\) is</p>
        \\[y(x) = \\frac{1}{\\mu(x)}\\left[\\int \\mu(x)\\,Q(x)\\,dx + C\\right],\\]
        <p>where \\(\\mu(x) = e^{\\int P(x)\\,dx}\\) is the <strong>integrating factor</strong>.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (Verification)</div>
    <div class="env-body">
        <p>We verify that any function of the stated form satisfies the ODE. Let \\(\\mu = e^{\\int P\\,dx}\\), so \\(\\mu' = P\\mu\\). Define \\(y = \\mu^{-1}[\\int \\mu Q\\,dx + C]\\), i.e., \\(\\mu y = \\int \\mu Q\\,dx + C\\). Differentiate both sides:</p>
        \\[(\\mu y)' = \\mu Q.\\]
        <p>But \\((\\mu y)' = \\mu' y + \\mu y' = P\\mu y + \\mu y'\\), so \\(\\mu y' + P\\mu y = \\mu Q\\). Dividing by \\(\\mu > 0\\) gives \\(y' + Py = Q\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>The Algorithm</h3>

<p>Here is the step-by-step procedure:</p>
<ol>
    <li><strong>Standard form:</strong> Write the equation as \\(y' + P(x)\\,y = Q(x)\\).</li>
    <li><strong>Compute \\(\\mu\\):</strong> \\(\\mu(x) = e^{\\int P(x)\\,dx}\\). (No constant of integration needed here; any antiderivative works.)</li>
    <li><strong>Multiply:</strong> \\(\\frac{d}{dx}[\\mu y] = \\mu Q\\).</li>
    <li><strong>Integrate:</strong> \\(\\mu y = \\int \\mu Q\\,dx + C\\).</li>
    <li><strong>Solve for \\(y\\):</strong> \\(y = \\mu^{-1}[\\int \\mu Q\\,dx + C]\\).</li>
</ol>

<div class="env-block remark">
    <div class="env-title">Why No Constant in \\(\\mu\\)?</div>
    <div class="env-body">
        <p>When computing \\(\\mu = e^{\\int P\\,dx}\\), we omit the constant of integration. Different constants of integration give \\(\\mu_1 = e^{\\int P\\,dx + C_0} = e^{C_0}\\mu\\). Since we will multiply both sides of the equation by \\(\\mu\\) and then divide at the end, the constant \\(e^{C_0}\\) cancels. Any particular antiderivative of \\(P\\) suffices.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-integrating-factor"></div>
`,
            visualizations: [
                {
                    id: 'viz-integrating-factor',
                    title: 'The Integrating Factor in Action',
                    description: 'Watch the integrating factor transform the ODE \\(y\' + Py = Q\\) step by step. The animation shows how multiplying by \\(\\mu(x)\\) turns the left side into an exact derivative, making integration possible.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 80, originY: 260, scale: 35
                        });

                        var pVal = 2.0;
                        var qType = 0; // 0: Q=1, 1: Q=x, 2: Q=sin(x)
                        var showMu = true;
                        var showProduct = true;

                        VizEngine.createSlider(controls, 'P', -3, 3, pVal, 0.1, function(v) {
                            pVal = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Q=1', function() { qType = 0; draw(); });
                        VizEngine.createButton(controls, 'Q=x', function() { qType = 1; draw(); });
                        VizEngine.createButton(controls, 'Q=sin(x)', function() { qType = 2; draw(); });

                        function getQ(x) {
                            if (qType === 0) return 1;
                            if (qType === 1) return x;
                            return Math.sin(x);
                        }
                        function getQLabel() {
                            if (qType === 0) return '1';
                            if (qType === 1) return 'x';
                            return 'sin(x)';
                        }

                        function mu(x) { return Math.exp(pVal * x); }

                        // Numerical solution via Euler
                        function solveSolution(y0, xMin, xMax, steps) {
                            var pts = [];
                            var h = (xMax - xMin) / steps;
                            var x = xMin, y = y0;
                            for (var i = 0; i <= steps; i++) {
                                if (Math.abs(y) < 50) pts.push([x, y]);
                                var dy = -pVal * y + getQ(x);
                                y += dy * h;
                                x += h;
                            }
                            return pts;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // Title
                            viz.screenText("y' + " + pVal.toFixed(1) + "y = " + getQLabel(), viz.width / 2, 18, viz.colors.white, 14);

                            // Draw mu(x) scaled down
                            if (showMu) {
                                viz.drawFunction(function(x) {
                                    var v = mu(x);
                                    return Math.abs(v) > 100 ? NaN : v * 0.3;
                                }, xMin, xMax, viz.colors.purple + '88', 1.5);
                                viz.screenText('\u03BC(x) = e^{' + pVal.toFixed(1) + 'x} (scaled)', viz.width - 100, 40, viz.colors.purple, 10);
                            }

                            // Draw several solution curves
                            var initials = [-3, -2, -1, 0, 1, 2, 3];
                            for (var i = 0; i < initials.length; i++) {
                                var pts = solveSolution(initials[i], xMin, xMax, 500);
                                var col = i === 3 ? viz.colors.teal : viz.colors.blue + '99';
                                var lw = i === 3 ? 2.5 : 1.2;
                                if (pts.length > 1) {
                                    ctx.strokeStyle = col;
                                    ctx.lineWidth = lw;
                                    ctx.beginPath();
                                    for (var j = 0; j < pts.length; j++) {
                                        var sc = viz.toScreen(pts[j][0], pts[j][1]);
                                        if (j === 0) ctx.moveTo(sc[0], sc[1]);
                                        else ctx.lineTo(sc[0], sc[1]);
                                    }
                                    ctx.stroke();
                                }
                            }

                            // Draw the particular solution (steady state for constant Q)
                            if (Math.abs(pVal) > 0.01 && qType === 0) {
                                var yp = 1 / pVal;
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 1;
                                ctx.setLineDash([6, 4]);
                                var sy = viz.toScreen(0, yp)[1];
                                ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(viz.width, sy); ctx.stroke();
                                ctx.setLineDash([]);
                                viz.screenText('y_p = ' + yp.toFixed(2), viz.width - 70, sy - 12, viz.colors.orange, 10);
                            }

                            // Axis labels
                            viz.screenText('x', viz.width - 15, viz.originY - 10, viz.colors.text, 11);
                            viz.screenText('y', viz.originX + 12, 12, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(y\' + 2y = 6\\) with initial condition \\(y(0) = 1\\).',
                    hint: 'The integrating factor is \\(\\mu = e^{\\int 2\\,dx} = e^{2x}\\).',
                    solution: 'Multiply by \\(\\mu = e^{2x}\\): \\((e^{2x}y)\' = 6e^{2x}\\). Integrate: \\(e^{2x}y = 3e^{2x} + C\\). So \\(y = 3 + Ce^{-2x}\\). From \\(y(0) = 1\\): \\(1 = 3 + C\\), so \\(C = -2\\). The solution is \\(y = 3 - 2e^{-2x}\\).'
                },
                {
                    question: 'Solve \\(y\' - y = e^{2x}\\).',
                    hint: 'Here \\(P(x) = -1\\), so \\(\\mu = e^{-x}\\).',
                    solution: 'Multiply by \\(\\mu = e^{-x}\\): \\((e^{-x}y)\' = e^{2x} \\cdot e^{-x} = e^x\\). Integrate: \\(e^{-x}y = e^x + C\\). So \\(y = e^{2x} + Ce^x\\).'
                },
                {
                    question: 'Find the integrating factor for \\(xy\' + 3y = x^2\\) and write the equation in the form \\((\\mu y)\' = \\ldots\\)',
                    hint: 'First divide by \\(x\\) to get standard form, then compute \\(\\mu\\).',
                    solution: 'Standard form: \\(y\' + \\frac{3}{x}y = x\\). So \\(P(x) = 3/x\\) and \\(\\mu = e^{\\int 3/x\\,dx} = e^{3\\ln|x|} = |x|^3\\). For \\(x > 0\\), \\(\\mu = x^3\\). The equation becomes \\((x^3 y)\' = x^4\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Worked Examples
        // ================================================================
        {
            id: 'sec-examples',
            title: 'Worked Examples',
            content: `
<h2>Worked Examples</h2>

<p>The integrating factor method is mechanical once you recognize the pattern. Let us work through several examples of increasing complexity.</p>

<div class="env-block example">
    <div class="env-title">Example 1: Constant Coefficients</div>
    <div class="env-body">
        <p>Solve \\(y' + 3y = 12\\), \\(y(0) = 2\\).</p>
        <p><strong>Step 1.</strong> Already in standard form: \\(P = 3\\), \\(Q = 12\\).</p>
        <p><strong>Step 2.</strong> \\(\\mu = e^{\\int 3\\,dx} = e^{3x}\\).</p>
        <p><strong>Step 3.</strong> \\((e^{3x}y)' = 12e^{3x}\\).</p>
        <p><strong>Step 4.</strong> \\(e^{3x}y = 4e^{3x} + C\\).</p>
        <p><strong>Step 5.</strong> \\(y = 4 + Ce^{-3x}\\). From \\(y(0) = 2\\): \\(C = -2\\). So \\(y = 4 - 2e^{-3x}\\).</p>
        <p>As \\(x \\to \\infty\\), \\(y \\to 4\\). The constant \\(4 = Q/P = 12/3\\) is the <strong>steady-state</strong> value, and \\(-2e^{-3x}\\) is the <strong>transient</strong> that decays exponentially.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2: Variable Coefficient</div>
    <div class="env-body">
        <p>Solve \\(y' + \\frac{2}{x}y = \\frac{\\cos x}{x^2}\\) for \\(x > 0\\).</p>
        <p><strong>Step 1.</strong> Standard form with \\(P = 2/x\\), \\(Q = (\\cos x)/x^2\\).</p>
        <p><strong>Step 2.</strong> \\(\\mu = e^{\\int (2/x)\\,dx} = e^{2\\ln x} = x^2\\).</p>
        <p><strong>Step 3.</strong> \\((x^2 y)' = \\cos x\\).</p>
        <p><strong>Step 4.</strong> \\(x^2 y = \\sin x + C\\).</p>
        <p><strong>Step 5.</strong> \\(y = \\frac{\\sin x + C}{x^2}\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 3: Non-Constant Integrating Factor</div>
    <div class="env-body">
        <p>Solve \\(y' - 2xy = x\\).</p>
        <p><strong>Step 1.</strong> Standard form: \\(P = -2x\\), \\(Q = x\\).</p>
        <p><strong>Step 2.</strong> \\(\\mu = e^{\\int (-2x)\\,dx} = e^{-x^2}\\).</p>
        <p><strong>Step 3.</strong> \\((e^{-x^2}y)' = xe^{-x^2}\\).</p>
        <p><strong>Step 4.</strong> \\(e^{-x^2}y = -\\frac{1}{2}e^{-x^2} + C\\). (Substitution \\(u = -x^2\\).)</p>
        <p><strong>Step 5.</strong> \\(y = -\\frac{1}{2} + Ce^{x^2}\\).</p>
        <p>Note the dramatically different behavior depending on the sign of \\(C\\): the \\(e^{x^2}\\) growth is Gaussian-fast.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 4: Definite Integral Form</div>
    <div class="env-body">
        <p>Solve \\(y' + y = e^{-x^2}\\), \\(y(0) = 0\\).</p>
        <p>\\(\\mu = e^x\\). So \\((e^x y)' = e^{x - x^2}\\). The integral \\(\\int e^{x - x^2}\\,dx\\) has no elementary closed form. We write:</p>
        \\[e^x y = \\int_0^x e^{t - t^2}\\,dt \\quad\\implies\\quad y(x) = e^{-x}\\int_0^x e^{t - t^2}\\,dt.\\]
        <p>This is a perfectly valid solution. Not every ODE has a solution expressible in terms of elementary functions, but the integrating factor method always produces an answer in integral form.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-direction-field-linear"></div>
`,
            visualizations: [
                {
                    id: 'viz-direction-field-linear',
                    title: 'Direction Field Explorer',
                    description: 'The direction field shows the slope \\(y\' = Q(x) - P(x)\\,y\\) at every point. Click anywhere to trace the solution curve through that point. Adjust \\(P\\) and the forcing \\(Q\\) to see how the field changes.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 280, originY: 200, scale: 35
                        });

                        var pVal = 1.0;
                        var qType = 0;
                        var traceCurves = [];

                        VizEngine.createSlider(controls, 'P', -3, 3, pVal, 0.1, function(v) {
                            pVal = v;
                            traceCurves = [];
                            draw();
                        });
                        VizEngine.createButton(controls, 'Q=0', function() { qType = 0; traceCurves = []; draw(); });
                        VizEngine.createButton(controls, 'Q=1', function() { qType = 1; traceCurves = []; draw(); });
                        VizEngine.createButton(controls, 'Q=sin(x)', function() { qType = 2; traceCurves = []; draw(); });
                        VizEngine.createButton(controls, 'Clear', function() { traceCurves = []; draw(); });

                        function getQ(x) {
                            if (qType === 0) return 0;
                            if (qType === 1) return 1;
                            return Math.sin(x);
                        }

                        function slope(x, y) {
                            return getQ(x) - pVal * y;
                        }

                        // RK4 solver
                        function traceSolution(x0, y0) {
                            var pts = [[x0, y0]];
                            var h = 0.02;
                            // Forward
                            var x = x0, y = y0;
                            for (var i = 0; i < 500; i++) {
                                var k1 = slope(x, y);
                                var k2 = slope(x + h/2, y + h*k1/2);
                                var k3 = slope(x + h/2, y + h*k2/2);
                                var k4 = slope(x + h, y + h*k3);
                                y += h * (k1 + 2*k2 + 2*k3 + k4) / 6;
                                x += h;
                                if (Math.abs(y) > 20 || x > 10) break;
                                pts.push([x, y]);
                            }
                            // Backward
                            x = x0; y = y0;
                            for (var i = 0; i < 500; i++) {
                                var k1 = slope(x, y);
                                var k2 = slope(x - h/2, y - h*k1/2);
                                var k3 = slope(x - h/2, y - h*k2/2);
                                var k4 = slope(x - h, y - h*k3);
                                y -= h * (k1 + 2*k2 + 2*k3 + k4) / 6;
                                x -= h;
                                if (Math.abs(y) > 20 || x < -10) break;
                                pts.unshift([x, y]);
                            }
                            return pts;
                        }

                        // Click to add trace
                        viz.canvas.addEventListener('click', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            var mx = e.clientX - rect.left;
                            var my = e.clientY - rect.top;
                            var pt = viz.toMath(mx, my);
                            traceCurves.push(traceSolution(pt[0], pt[1]));
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;
                            var yMin = -(viz.height - viz.originY) / viz.scale;
                            var yMax = viz.originY / viz.scale;

                            // Title
                            var qlbl = qType === 0 ? '0' : (qType === 1 ? '1' : 'sin(x)');
                            viz.screenText("y' + " + pVal.toFixed(1) + "y = " + qlbl + "   (click to trace)", viz.width / 2, 15, viz.colors.white, 12);

                            // Direction field
                            var spacing = 0.6;
                            var segLen = 0.22;
                            ctx.strokeStyle = viz.colors.text + '66';
                            ctx.lineWidth = 1;
                            for (var x = Math.ceil(xMin / spacing) * spacing; x <= xMax; x += spacing) {
                                for (var y = Math.ceil(yMin / spacing) * spacing; y <= yMax; y += spacing) {
                                    var m = slope(x, y);
                                    var ang = Math.atan(m);
                                    var dx = segLen * Math.cos(ang);
                                    var dy = segLen * Math.sin(ang);
                                    var s1 = viz.toScreen(x - dx, y - dy);
                                    var s2 = viz.toScreen(x + dx, y + dy);
                                    ctx.beginPath();
                                    ctx.moveTo(s1[0], s1[1]);
                                    ctx.lineTo(s2[0], s2[1]);
                                    ctx.stroke();
                                }
                            }

                            // Draw traced curves
                            var traceColors = [viz.colors.teal, viz.colors.orange, viz.colors.blue, viz.colors.green, viz.colors.pink, viz.colors.purple, viz.colors.yellow, viz.colors.red];
                            for (var c = 0; c < traceCurves.length; c++) {
                                var pts = traceCurves[c];
                                var col = traceColors[c % traceColors.length];
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var j = 0; j < pts.length; j++) {
                                    var sc = viz.toScreen(pts[j][0], pts[j][1]);
                                    if (j === 0) ctx.moveTo(sc[0], sc[1]);
                                    else ctx.lineTo(sc[0], sc[1]);
                                }
                                ctx.stroke();
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(xy\' + y = x^2\\) for \\(x > 0\\) with \\(y(1) = 0\\).',
                    hint: 'Standard form: \\(y\' + (1/x)y = x\\). Integrating factor: \\(\\mu = x\\).',
                    solution: 'Standard form: \\(y\' + (1/x)y = x\\). \\(\\mu = e^{\\int 1/x\\,dx} = x\\). So \\((xy)\' = x^2\\), hence \\(xy = x^3/3 + C\\), giving \\(y = x^2/3 + C/x\\). From \\(y(1) = 0\\): \\(0 = 1/3 + C\\), so \\(C = -1/3\\) and \\(y = \\frac{x^2 - 1}{3x} = \\frac{x}{3} - \\frac{1}{3x}\\).'
                },
                {
                    question: 'Solve \\(y\' + (\\tan x)\\,y = \\cos^2 x\\) on \\((-\\pi/2, \\pi/2)\\).',
                    hint: '\\(\\int \\tan x\\,dx = -\\ln|\\cos x|\\), so \\(\\mu = 1/\\cos x = \\sec x\\).',
                    solution: '\\(\\mu = e^{-\\ln|\\cos x|} = \\sec x\\). The equation becomes \\((y\\sec x)\' = \\cos^2 x \\cdot \\sec x = \\cos x\\). Integrate: \\(y\\sec x = \\sin x + C\\), so \\(y = \\sin x \\cos x + C\\cos x = \\frac{1}{2}\\sin(2x) + C\\cos x\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Applications
        // ================================================================
        {
            id: 'sec-applications',
            title: 'Applications',
            content: `
<h2>Applications</h2>

<p>First-order linear equations model many real-world processes. We explore three classic applications: mixing problems, RL electrical circuits, and drug dosage kinetics. In each case the equation takes the form \\(y' + Py = Q\\), where \\(P\\) represents a "loss rate" and \\(Q\\) represents an "input rate."</p>

<h3>Mixing Problems</h3>

<div class="env-block example">
    <div class="env-title">Example: The Mixing Tank</div>
    <div class="env-body">
        <p>A tank initially holds 100 L of pure water. Brine containing 2 kg/L of salt flows in at 3 L/min. The well-stirred mixture flows out at 3 L/min. Find the amount of salt \\(Q(t)\\) in the tank at time \\(t\\).</p>
        <p><strong>Model:</strong> \\(\\frac{dQ}{dt} = \\text{rate in} - \\text{rate out} = (2)(3) - \\frac{Q}{100}(3) = 6 - \\frac{3Q}{100}\\).</p>
        <p>In standard form: \\(Q' + \\frac{3}{100}Q = 6\\), with \\(Q(0) = 0\\).</p>
        <p><strong>Solve:</strong> \\(\\mu = e^{3t/100}\\). Then \\((e^{3t/100}Q)' = 6e^{3t/100}\\), so \\(e^{3t/100}Q = 200e^{3t/100} + C\\), giving \\(Q = 200 + Ce^{-3t/100}\\). From \\(Q(0) = 0\\): \\(C = -200\\).</p>
        \\[Q(t) = 200(1 - e^{-3t/100}).\\]
        <p>As \\(t \\to \\infty\\), \\(Q \\to 200\\) kg, which matches the equilibrium: (2 kg/L)(100 L) = 200 kg.</p>
    </div>
</div>

<h3>RL Circuits</h3>

<div class="env-block example">
    <div class="env-title">Example: RL Circuit</div>
    <div class="env-body">
        <p>An RL circuit consists of a resistor \\(R\\), an inductor \\(L\\), and a voltage source \\(E(t)\\) in series. Kirchhoff's voltage law gives</p>
        \\[L\\frac{dI}{dt} + RI = E(t),\\]
        <p>or in standard form: \\(\\frac{dI}{dt} + \\frac{R}{L}I = \\frac{E(t)}{L}\\).</p>
        <p>With constant voltage \\(E_0\\), initial current \\(I(0) = 0\\):</p>
        \\[I(t) = \\frac{E_0}{R}\\left(1 - e^{-Rt/L}\\right).\\]
        <p>The current rises from 0 toward the steady-state value \\(E_0/R\\) (Ohm's law). The time constant is \\(\\tau = L/R\\): after \\(t = \\tau\\), the current has reached about 63% of its final value.</p>
    </div>
</div>

<h3>Drug Dosage (One-Compartment Model)</h3>

<div class="env-block example">
    <div class="env-title">Example: Drug Kinetics</div>
    <div class="env-body">
        <p>A drug is administered by continuous IV infusion at rate \\(r\\) (mg/hr) and eliminated at a rate proportional to its concentration \\(C\\) in the bloodstream (with elimination constant \\(k\\)). The volume of distribution is \\(V\\). Then</p>
        \\[V\\frac{dC}{dt} = r - kVC,\\]
        <p>i.e., \\(C' + kC = r/V\\). With \\(C(0) = 0\\):</p>
        \\[C(t) = \\frac{r}{kV}(1 - e^{-kt}).\\]
        <p>The steady-state concentration is \\(C_{ss} = r/(kV)\\), reached exponentially with time constant \\(1/k\\). This is the basis for determining dosage rates to maintain a therapeutic window.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">The Universal Pattern</div>
    <div class="env-body">
        <p>All three applications share the same mathematical structure: \\(y' + ay = b\\) with \\(a, b > 0\\), giving \\(y = (b/a)(1 - e^{-at})\\) starting from \\(y(0) = 0\\). The steady state is \\(b/a\\), the time constant is \\(1/a\\), and the transient is the exponential approach. This universality is the power of mathematical modeling.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-mixing-tank"></div>
<div class="viz-placeholder" data-viz="viz-rl-circuit"></div>
`,
            visualizations: [
                {
                    id: 'viz-mixing-tank',
                    title: 'Mixing Tank Simulator',
                    description: 'Simulate a mixing tank with salt brine flowing in and well-stirred mixture flowing out. Watch the salt concentration approach steady state. Adjust the flow rate and input concentration.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 0, originY: 0, scale: 1
                        });

                        var flowRate = 3;    // L/min
                        var concIn = 2;      // kg/L
                        var tankVol = 100;   // L
                        var animTime = 0;
                        var playing = false;

                        VizEngine.createSlider(controls, 'Flow (L/min)', 1, 10, flowRate, 0.5, function(v) {
                            flowRate = v; animTime = 0; draw();
                        });
                        VizEngine.createSlider(controls, 'Input conc (kg/L)', 0.5, 5, concIn, 0.5, function(v) {
                            concIn = v; animTime = 0; draw();
                        });

                        var playBtn = VizEngine.createButton(controls, 'Play', function() {
                            playing = !playing;
                            playBtn.textContent = playing ? 'Pause' : 'Play';
                        });

                        function Q(t) {
                            var Qss = concIn * tankVol;
                            var k = flowRate / tankVol;
                            return Qss * (1 - Math.exp(-k * t));
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // === Left side: Tank diagram ===
                            var tankX = 40, tankY = 60, tankW = 160, tankH = 200;
                            var Qss = concIn * tankVol;
                            var currentQ = Q(animTime);
                            var fillFrac = currentQ / Qss;
                            var currentConc = currentQ / tankVol;

                            // Tank outline
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(tankX, tankY, tankW, tankH);

                            // Fill level (always full of liquid, color represents concentration)
                            var blue = Math.round(255 * (1 - Math.min(fillFrac, 1)));
                            var green = Math.round(100 * Math.min(fillFrac, 1));
                            ctx.fillStyle = 'rgba(' + (50 + green) + ', ' + (100 + Math.round(blue * 0.3)) + ', ' + blue + ', 0.5)';
                            ctx.fillRect(tankX + 2, tankY + 2, tankW - 4, tankH - 4);

                            // Inflow arrow
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(tankX + tankW / 2 - 30, tankY - 30);
                            ctx.lineTo(tankX + tankW / 2 - 30, tankY);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.teal;
                            ctx.beginPath();
                            ctx.moveTo(tankX + tankW / 2 - 30, tankY + 5);
                            ctx.lineTo(tankX + tankW / 2 - 37, tankY - 5);
                            ctx.lineTo(tankX + tankW / 2 - 23, tankY - 5);
                            ctx.closePath();
                            ctx.fill();
                            viz.screenText('In: ' + flowRate.toFixed(1) + ' L/min', tankX + tankW / 2 - 30, tankY - 38, viz.colors.teal, 9);
                            viz.screenText(concIn.toFixed(1) + ' kg/L', tankX + tankW / 2 - 30, tankY - 50, viz.colors.teal, 9);

                            // Outflow arrow
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(tankX + tankW / 2 + 30, tankY + tankH);
                            ctx.lineTo(tankX + tankW / 2 + 30, tankY + tankH + 30);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.moveTo(tankX + tankW / 2 + 30, tankY + tankH + 35);
                            ctx.lineTo(tankX + tankW / 2 + 23, tankY + tankH + 25);
                            ctx.lineTo(tankX + tankW / 2 + 37, tankY + tankH + 25);
                            ctx.closePath();
                            ctx.fill();
                            viz.screenText('Out: ' + flowRate.toFixed(1) + ' L/min', tankX + tankW / 2 + 30, tankY + tankH + 45, viz.colors.orange, 9);

                            // Tank labels
                            viz.screenText('V = ' + tankVol + ' L', tankX + tankW / 2, tankY + tankH / 2 - 15, viz.colors.white, 12);
                            viz.screenText('Q = ' + currentQ.toFixed(1) + ' kg', tankX + tankW / 2, tankY + tankH / 2 + 5, viz.colors.white, 12);
                            viz.screenText('[' + currentConc.toFixed(3) + ' kg/L]', tankX + tankW / 2, tankY + tankH / 2 + 22, viz.colors.text, 10);

                            // === Right side: Q(t) graph ===
                            var gx = 260, gy = 50, gw = 270, gh = 220;
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(gx, gy, gw, gh);

                            // Graph axes
                            viz.screenText('Salt Q(t) (kg)', gx + gw / 2, gy - 10, viz.colors.white, 11);
                            viz.screenText('t (min)', gx + gw / 2, gy + gh + 20, viz.colors.text, 10);

                            var tMax = Math.max(200, animTime * 1.2);
                            var QMax = Qss * 1.1;

                            // Steady state dashed line
                            var ssY = gy + gh - (Qss / QMax) * gh;
                            ctx.strokeStyle = viz.colors.orange + '88';
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(gx, ssY); ctx.lineTo(gx + gw, ssY); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('Q_ss = ' + Qss.toFixed(0), gx + gw + 5, ssY, viz.colors.orange, 9, 'left', 'middle');

                            // Solution curve
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var t = tMax * i / 200;
                                var val = Q(t);
                                var px = gx + (t / tMax) * gw;
                                var py = gy + gh - (val / QMax) * gh;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Current time marker
                            var cx = gx + (animTime / tMax) * gw;
                            var cy = gy + gh - (currentQ / QMax) * gh;
                            ctx.fillStyle = viz.colors.white;
                            ctx.beginPath();
                            ctx.arc(cx, cy, 4, 0, Math.PI * 2);
                            ctx.fill();

                            // Time display
                            viz.screenText('t = ' + animTime.toFixed(0) + ' min', gx + gw / 2, gy + gh + 38, viz.colors.white, 11);

                            // Equation
                            viz.screenText("Q' + (" + (flowRate / tankVol).toFixed(3) + ")Q = " + (concIn * flowRate).toFixed(1), viz.width / 2, viz.height - 20, viz.colors.purple, 11);
                        }

                        viz.animate(function() {
                            if (playing) {
                                animTime += 0.5;
                            }
                            draw();
                        });
                        return viz;
                    }
                },
                {
                    id: 'viz-rl-circuit',
                    title: 'RL Circuit Response',
                    description: 'Visualize the current response of an RL circuit when a voltage is applied. The current rises exponentially toward the steady-state value \\(E_0/R\\) with time constant \\(\\tau = L/R\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var R = 10;    // Ohms
                        var L = 2;     // Henrys
                        var E0 = 12;   // Volts
                        var animTime = 0;
                        var playing = false;

                        VizEngine.createSlider(controls, 'R (Ohms)', 1, 30, R, 1, function(v) {
                            R = v; animTime = 0; draw();
                        });
                        VizEngine.createSlider(controls, 'L (H)', 0.1, 10, L, 0.1, function(v) {
                            L = v; animTime = 0; draw();
                        });
                        VizEngine.createSlider(controls, 'E\u2080 (V)', 1, 30, E0, 1, function(v) {
                            E0 = v; animTime = 0; draw();
                        });

                        var playBtn = VizEngine.createButton(controls, 'Play', function() {
                            playing = !playing;
                            playBtn.textContent = playing ? 'Pause' : 'Play';
                        });

                        function I(t) {
                            return (E0 / R) * (1 - Math.exp(-R * t / L));
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // === Circuit diagram (left) ===
                            var cx = 30, cy = 50, cw = 180, ch = 160;

                            // Wires
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            // Top wire
                            ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + cw, cy); ctx.stroke();
                            // Right wire
                            ctx.beginPath(); ctx.moveTo(cx + cw, cy); ctx.lineTo(cx + cw, cy + ch); ctx.stroke();
                            // Bottom wire
                            ctx.beginPath(); ctx.moveTo(cx + cw, cy + ch); ctx.lineTo(cx, cy + ch); ctx.stroke();
                            // Left wire
                            ctx.beginPath(); ctx.moveTo(cx, cy + ch); ctx.lineTo(cx, cy); ctx.stroke();

                            // Battery (left side)
                            var bx = cx, by = cy + ch / 2 - 15;
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(bx - 6, by); ctx.lineTo(bx + 6, by); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(bx - 12, by + 8); ctx.lineTo(bx + 12, by + 8); ctx.stroke();
                            viz.screenText('E\u2080=' + E0 + 'V', cx - 5, by + 22, viz.colors.yellow, 9, 'center');

                            // Resistor (top)
                            var rx = cx + cw / 2 - 30, ry = cy;
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(rx, ry);
                            for (var zi = 0; zi < 6; zi++) {
                                ctx.lineTo(rx + 10 * (zi + 0.5), ry + (zi % 2 === 0 ? -8 : 8));
                            }
                            ctx.lineTo(rx + 60, ry);
                            ctx.stroke();
                            viz.screenText('R=' + R + '\u03A9', cx + cw / 2, ry - 16, viz.colors.orange, 9);

                            // Inductor (right side)
                            var lx = cx + cw, ly = cy + ch / 2 - 25;
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(lx, ly);
                            for (var li = 0; li < 4; li++) {
                                ctx.arc(lx + 8, ly + li * 12, 6, -Math.PI / 2, Math.PI / 2);
                            }
                            ctx.stroke();
                            viz.screenText('L=' + L.toFixed(1) + 'H', lx + 22, ly + 24, viz.colors.blue, 9);

                            // Current arrow
                            var curI = I(animTime);
                            var arrowLen = Math.min(30, curI * 20);
                            if (arrowLen > 2) {
                                ctx.fillStyle = viz.colors.teal;
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 2;
                                var ax = cx + cw / 2, ay = cy + ch + 3;
                                ctx.beginPath(); ctx.moveTo(ax - arrowLen, ay); ctx.lineTo(ax + arrowLen, ay); ctx.stroke();
                                ctx.beginPath();
                                ctx.moveTo(ax - arrowLen - 2, ay);
                                ctx.lineTo(ax - arrowLen + 6, ay - 4);
                                ctx.lineTo(ax - arrowLen + 6, ay + 4);
                                ctx.closePath(); ctx.fill();
                                viz.screenText('I=' + curI.toFixed(3) + 'A', ax, ay + 15, viz.colors.teal, 10);
                            }

                            // === Graph (right side) ===
                            var gx = 250, gy = 40, gw = 280, gh = 200;
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(gx, gy, gw, gh);

                            var tau = L / R;
                            var tMax = Math.max(5 * tau, animTime * 1.2);
                            var Iss = E0 / R;
                            var IMax = Iss * 1.15;

                            // Title
                            viz.screenText('Current I(t)', gx + gw / 2, gy - 12, viz.colors.white, 12);

                            // Steady state line
                            var ssY = gy + gh - (Iss / IMax) * gh;
                            ctx.strokeStyle = viz.colors.orange + '88';
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(gx, ssY); ctx.lineTo(gx + gw, ssY); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('E\u2080/R = ' + Iss.toFixed(2) + 'A', gx + gw + 5, ssY, viz.colors.orange, 9, 'left', 'middle');

                            // Time constant marker
                            var tauX = gx + (tau / tMax) * gw;
                            ctx.strokeStyle = viz.colors.purple + '66';
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath(); ctx.moveTo(tauX, gy); ctx.lineTo(tauX, gy + gh); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('\u03C4=L/R=' + tau.toFixed(2) + 's', tauX, gy + gh + 12, viz.colors.purple, 9);

                            // I(t) curve
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var t = tMax * i / 200;
                                var val = I(t);
                                var px = gx + (t / tMax) * gw;
                                var py = gy + gh - (val / IMax) * gh;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Current time marker
                            var mx = gx + (animTime / tMax) * gw;
                            var my = gy + gh - (curI / IMax) * gh;
                            ctx.fillStyle = viz.colors.white;
                            ctx.beginPath(); ctx.arc(mx, my, 4, 0, Math.PI * 2); ctx.fill();

                            // Time / equation
                            viz.screenText('t = ' + animTime.toFixed(2) + ' s', gx + gw / 2, gy + gh + 28, viz.colors.white, 11);
                            viz.screenText("L\u00B7I' + R\u00B7I = E\u2080", viz.width / 2, viz.height - 16, viz.colors.purple, 11);
                        }

                        viz.animate(function() {
                            if (playing) {
                                animTime += 0.02;
                            }
                            draw();
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A tank contains 50 L of water with 10 kg of dissolved salt. Pure water flows in at 2 L/min, and the well-stirred mixture flows out at 2 L/min. Find \\(Q(t)\\), the amount of salt at time \\(t\\).',
                    hint: 'Rate in = 0 (pure water). Rate out = \\((Q/50)(2) = Q/25\\). The volume stays constant at 50 L.',
                    solution: '\\(Q\' = 0 - Q/25 = -Q/25\\). This is homogeneous: \\(Q = Q(0)e^{-t/25} = 10e^{-t/25}\\). The salt washes out exponentially with time constant 25 min.'
                },
                {
                    question: 'An RL circuit has \\(R = 5\\,\\Omega\\), \\(L = 0.5\\) H, and \\(E(t) = 10\\sin(100t)\\) V. Write the ODE in standard form and identify the integrating factor. (You do not need to solve the integral.)',
                    hint: 'The ODE is \\(LI\' + RI = E(t)\\). Divide by \\(L\\).',
                    solution: '\\(I\' + 10I = 20\\sin(100t)\\). Here \\(P = 10\\), so \\(\\mu = e^{10t}\\). The equation becomes \\((e^{10t}I)\' = 20e^{10t}\\sin(100t)\\), which can be integrated by parts or complex exponentials.'
                },
                {
                    question: 'A patient receives a continuous IV infusion of drug at rate \\(r = 50\\) mg/hr. The drug is eliminated with constant \\(k = 0.1\\) hr\\(^{-1}\\) and volume of distribution \\(V = 20\\) L. What is the steady-state plasma concentration?',
                    hint: 'At steady state, \\(C\' = 0\\), so \\(kC_{ss} = r/V\\).',
                    solution: '\\(C_{ss} = r/(kV) = 50/(0.1 \\times 20) = 25\\) mg/L.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge to Next Chapter
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Transient vs. Steady State and Beyond',
            content: `
<h2>Transient vs. Steady State, and What Comes Next</h2>

<p>The general solution to \\(y' + P(x)\\,y = Q(x)\\) always has the form</p>
\\[y(x) = \\underbrace{y_p(x)}_{\\text{particular solution}} + \\underbrace{C\\,e^{-\\int P\\,dx}}_{\\text{homogeneous solution}}.\\]
<p>When \\(P(x) = a > 0\\) (constant), the homogeneous part \\(Ce^{-ax}\\) decays to zero as \\(x \\to \\infty\\). This is the <strong>transient</strong>. The remaining particular solution \\(y_p\\) is the <strong>steady state</strong> that the system approaches regardless of initial conditions.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 1.3 (Transient-Steady State Decomposition)</div>
    <div class="env-body">
        <p>For the equation \\(y' + ay = Q(x)\\) with \\(a > 0\\):</p>
        <ol>
            <li>Every solution can be written as \\(y = y_p + Ce^{-ax}\\).</li>
            <li>All solutions converge to the same function \\(y_p(x)\\) as \\(x \\to \\infty\\), regardless of the initial condition.</li>
            <li>The "memory" of the initial condition is erased at rate \\(a\\).</li>
        </ol>
    </div>
</div>

<p>This decomposition is not just a mathematical curiosity; it is the basis for understanding stability, equilibrium, and control in engineering and science.</p>

<div class="viz-placeholder" data-viz="viz-transient-steady"></div>

<h3>Structure of the Solution</h3>

<div class="env-block remark">
    <div class="env-title">The Integrating Factor as a Lens</div>
    <div class="env-body">
        <p>Think of the integrating factor \\(\\mu(x) = e^{\\int P\\,dx}\\) as a "magnifying glass." When \\(P > 0\\), \\(\\mu\\) grows, amplifying the equation so that the product \\(\\mu y\\) becomes smooth and integrable. The exponential growth of \\(\\mu\\) exactly compensates the exponential decay of the homogeneous solution. This balance between growth and decay is a recurring theme in differential equations.</p>
    </div>
</div>

<h3>What Comes Next?</h3>

<p>The integrating factor works perfectly for first-order linear equations. But many first-order equations are <em>not</em> linear. In Chapter 2, we study two important nonlinear classes:</p>
<ul>
    <li><strong>Separable equations</strong>: \\(\\frac{dy}{dx} = f(x)g(y)\\), solved by separating variables.</li>
    <li><strong>Exact equations</strong>: \\(M(x,y)\\,dx + N(x,y)\\,dy = 0\\) where \\(M_y = N_x\\), solved by finding a potential function.</li>
</ul>
<p>These methods extend the toolkit beyond linearity. Later, in Chapter 3, we address the deeper question: <em>when does a solution exist, and when is it unique?</em> The Picard-Lindelof theorem provides the answer and reveals why first-order linear equations are so well-behaved: \\(f(x,y) = Q(x) - P(x)y\\) is globally Lipschitz in \\(y\\), guaranteeing existence and uniqueness on the entire interval where \\(P\\) and \\(Q\\) are continuous.</p>

<div class="env-block remark">
    <div class="env-title">Looking Ahead</div>
    <div class="env-body">
        <p>The integrating factor for first-order equations has no direct analogue for higher-order equations. Instead, Part B of this course develops different tools: the characteristic equation (Chapter 5), undetermined coefficients (Chapter 6), and variation of parameters (Chapter 7). But the decomposition into homogeneous + particular solution, and the transient/steady-state interpretation, carry over to every linear equation of every order.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-transient-steady',
                    title: 'Transient and Steady-State Decomposition',
                    description: 'Every solution is the sum of a particular (steady-state) solution and a decaying homogeneous (transient) part. The animation shows how different initial conditions produce different transients, but all solutions converge to the same steady state.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 80, originY: 260, scale: 35
                        });

                        var aVal = 1.5;
                        var qAmp = 2.0;
                        var animTime = 0;
                        var playing = false;

                        VizEngine.createSlider(controls, 'a (decay rate)', 0.1, 4, aVal, 0.1, function(v) {
                            aVal = v; animTime = 0; draw();
                        });
                        VizEngine.createSlider(controls, 'Q amplitude', 0.5, 5, qAmp, 0.1, function(v) {
                            qAmp = v; animTime = 0; draw();
                        });

                        var playBtn = VizEngine.createButton(controls, 'Play', function() {
                            playing = !playing;
                            playBtn.textContent = playing ? 'Pause' : 'Play';
                        });

                        // y' + a*y = qAmp, constant forcing
                        // yp = qAmp / a (steady state)
                        // y = yp + C*exp(-a*x)
                        var initialConditions = [-3, -1.5, 0, 1.5, 3, 4.5];

                        function yp() { return qAmp / aVal; }

                        function solution(y0, x) {
                            var C = y0 - yp();
                            return yp() + C * Math.exp(-aVal * x);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var xMin = -0.5;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // Title
                            viz.screenText("y' + " + aVal.toFixed(1) + "y = " + qAmp.toFixed(1) + "   (steady state: y = " + yp().toFixed(2) + ")", viz.width / 2, 15, viz.colors.white, 12);

                            // Steady state line
                            var ypVal = yp();
                            if (Math.abs(ypVal) < 20) {
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 2;
                                ctx.setLineDash([6, 4]);
                                var sy = viz.toScreen(0, ypVal)[1];
                                ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(viz.width, sy); ctx.stroke();
                                ctx.setLineDash([]);
                                viz.screenText('y_p = ' + ypVal.toFixed(2), viz.width - 60, sy - 12, viz.colors.orange, 10);
                            }

                            // Solution curves for each IC
                            var curveColors = [
                                viz.colors.blue, viz.colors.teal, viz.colors.green,
                                viz.colors.purple, viz.colors.pink, viz.colors.yellow
                            ];
                            for (var i = 0; i < initialConditions.length; i++) {
                                var y0 = initialConditions[i];
                                var col = curveColors[i % curveColors.length];

                                // Full solution
                                viz.drawFunction(function(x) {
                                    if (x < 0) return y0;
                                    return solution(y0, x);
                                }.bind(null), xMin, xMax, col, 2);

                                // Mark initial point
                                viz.drawPoint(0, y0, col, null, 3);

                                // Mark animated time position
                                if (playing || animTime > 0) {
                                    var yNow = solution(y0, Math.max(0, animTime));
                                    if (Math.abs(yNow) < 15 && animTime >= 0) {
                                        viz.drawPoint(animTime, yNow, col, null, 4);
                                    }
                                }
                            }

                            // Time cursor
                            if (animTime > 0) {
                                var tScreen = viz.toScreen(animTime, 0)[0];
                                ctx.strokeStyle = viz.colors.white + '44';
                                ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(tScreen, 0); ctx.lineTo(tScreen, viz.height); ctx.stroke();
                                viz.screenText('t = ' + animTime.toFixed(1), tScreen, viz.height - 15, viz.colors.white, 10);
                            }

                            // Legend
                            viz.screenText('All solutions converge to the steady state y_p', viz.width / 2, viz.height - 16, viz.colors.teal, 11);

                            // Axis labels
                            viz.screenText('x', viz.width - 15, viz.originY - 10, viz.colors.text, 11);
                            viz.screenText('y', viz.originX + 12, 12, viz.colors.text, 11);
                        }

                        viz.animate(function() {
                            if (playing) {
                                animTime += 0.015;
                                if (animTime > 10) animTime = 0;
                            }
                            draw();
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(y\' + 5y = 10\\), find the steady-state solution, the transient, and the time constant.',
                    hint: 'At steady state \\(y\' = 0\\), so \\(5y_{ss} = 10\\). The transient has the form \\(Ce^{-5x}\\).',
                    solution: 'Steady state: \\(y_{ss} = 10/5 = 2\\). General solution: \\(y = 2 + Ce^{-5x}\\). Transient: \\(Ce^{-5x}\\). Time constant: \\(\\tau = 1/5 = 0.2\\). After \\(x = 0.2\\), the transient has decayed to about 37% of its initial value.'
                },
                {
                    question: 'Show that if \\(P(x) = a < 0\\) (constant, negative), then solutions of \\(y\' + ay = Q(x)\\) with different initial conditions <em>diverge</em> from each other as \\(x \\to \\infty\\).',
                    hint: 'Two solutions \\(y_1, y_2\\) satisfy the same ODE. What ODE does their difference \\(z = y_1 - y_2\\) satisfy?',
                    solution: 'Let \\(z = y_1 - y_2\\). Then \\(z\' + az = 0\\), so \\(z = z(0)e^{-ax}\\). Since \\(a < 0\\), \\(-a > 0\\), so \\(|z| = |z(0)|e^{|a|x} \\to \\infty\\). Different initial conditions lead to exponentially diverging solutions.'
                },
                {
                    question: 'A mixing tank has volume \\(V\\) L, input flow rate \\(r\\) L/min at concentration \\(c_0\\) kg/L, and output at the same rate. Show that the time to reach 95% of the steady-state concentration is \\(t = -\\frac{V}{r}\\ln(0.05) \\approx \\frac{3V}{r}\\).',
                    hint: 'The salt amount satisfies \\(Q\' + (r/V)Q = rc_0\\) with \\(Q_{ss} = c_0 V\\).',
                    solution: '\\(Q(t) = c_0 V(1 - e^{-rt/V})\\). We need \\(Q(t)/Q_{ss} = 0.95\\), i.e., \\(1 - e^{-rt/V} = 0.95\\), so \\(e^{-rt/V} = 0.05\\), giving \\(t = -(V/r)\\ln(0.05) = (V/r)\\ln(20) \\approx 3V/r\\).'
                }
            ]
        }
    ]
});
