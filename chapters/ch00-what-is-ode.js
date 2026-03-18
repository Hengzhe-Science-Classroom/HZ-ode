window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch00',
    number: 0,
    title: 'What Is a Differential Equation?',
    subtitle: 'Equations that describe change',
    sections: [
        // ================================================================
        // SECTION 1: The Language of Change
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'The Language of Change',
            content: `
<h2>The Language of Change</h2>

<div class="env-block intuition">
    <div class="env-title">A Question to Start</div>
    <div class="env-body">
        <p>A population of bacteria doubles every hour. If you start with 1000 bacteria, how many will there be after 3 hours? After 10 hours? That question is easy: \\(1000 \\cdot 2^3 = 8000\\) and \\(1000 \\cdot 2^{10} = 1{,}024{,}000\\).</p>
        <p>But here is the deeper question: <strong>what rule governs the growth?</strong> The rate at which the population grows is proportional to how large it currently is. If \\(P(t)\\) is the population at time \\(t\\), then</p>
        \\[\\frac{dP}{dt} = rP\\]
        <p>for some constant \\(r > 0\\). This is a <em>differential equation</em>: an equation relating a function to its own derivatives. The entire subject of ordinary differential equations (ODEs) begins here.</p>
    </div>
</div>

<p>Classical physics, biology, chemistry, economics, and engineering are all, at their core, sciences of <strong>change</strong>. The language of change is the derivative, and the equations that describe change are differential equations.</p>

<h3>Three Foundational Examples</h3>

<p><strong>1. Population growth.</strong> If a population grows at a rate proportional to its size:</p>
\\[\\frac{dP}{dt} = rP.\\]
<p>Solution: \\(P(t) = P_0 e^{rt}\\), where \\(P_0 = P(0)\\) is the initial population. This is <em>exponential growth</em> (or decay, if \\(r < 0\\)).</p>

<p><strong>2. Newton's second law.</strong> Force equals mass times acceleration:</p>
\\[F = ma = m\\frac{d^2 x}{dt^2}.\\]
<p>If the force depends on position (e.g., a spring: \\(F = -kx\\)), we get</p>
\\[m\\frac{d^2 x}{dt^2} = -kx,\\]
<p>a second-order ODE whose solutions are sinusoidal oscillations.</p>

<p><strong>3. Radioactive decay.</strong> A radioactive substance decays at a rate proportional to the amount remaining:</p>
\\[\\frac{dN}{dt} = -\\lambda N,\\]
<p>where \\(\\lambda > 0\\) is the decay constant. The solution \\(N(t) = N_0 e^{-\\lambda t}\\) gives exponential decay and the concept of <em>half-life</em>: the time \\(t_{1/2} = \\ln 2 / \\lambda\\) for half the substance to decay.</p>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>Differential equations arose alongside calculus itself. Newton and Leibniz developed calculus in the late 17th century, and the study of ODEs was immediately central. The Bernoulli brothers, Euler, Lagrange, and Cauchy all made foundational contributions. For three centuries, differential equations have been the primary mathematical language of the natural sciences.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Ordinary Differential Equation)</div>
    <div class="env-body">
        <p>An <strong>ordinary differential equation (ODE)</strong> is an equation involving an unknown function \\(y(t)\\) of a single independent variable \\(t\\) and one or more of its derivatives \\(y', y'', \\ldots, y^{(n)}\\). In general form:</p>
        \\[F\\bigl(t, y, y', y'', \\ldots, y^{(n)}\\bigr) = 0.\\]
        <p>The word "ordinary" distinguishes these from <em>partial</em> differential equations (PDEs), which involve functions of several independent variables and their partial derivatives.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-population-growth',
                    title: 'Exponential Growth: dP/dt = rP',
                    description: 'Watch exponential growth or decay unfold. The growth rate r controls how fast the population changes. Positive r gives growth; negative r gives decay. Drag the slider to see the effect.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 330, scale: 50
                        });

                        var rVal = 0.5;
                        var P0 = 1;

                        VizEngine.createSlider(controls, 'r', -2, 2, rVal, 0.1, function(v) {
                            rVal = v;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Axis labels
                            viz.screenText('t', viz.width - 15, viz.originY - 10, viz.colors.text, 12);
                            viz.screenText('P(t)', viz.originX + 25, 15, viz.colors.text, 12);

                            // Draw the exponential curve P(t) = P0 * e^(rt)
                            var tMin = -0.5;
                            var tMax = (viz.width - viz.originX) / viz.scale;
                            viz.drawFunction(function(t) {
                                return P0 * Math.exp(rVal * t);
                            }, tMin, tMax, viz.colors.blue, 2.5);

                            // Title and info
                            viz.screenText("dP/dt = rP,  P(0) = " + P0, viz.width / 2, 18, viz.colors.white, 14);

                            var label = rVal > 0 ? 'Exponential Growth' : (rVal < 0 ? 'Exponential Decay' : 'Constant (r = 0)');
                            var col = rVal > 0 ? viz.colors.green : (rVal < 0 ? viz.colors.red : viz.colors.yellow);
                            viz.screenText(label, viz.width / 2, 38, col, 12);

                            // Show solution formula
                            viz.screenText('P(t) = e^(' + rVal.toFixed(1) + 't)', viz.width / 2, viz.height - 15, viz.colors.teal, 12);

                            // If decay, show half-life
                            if (rVal < 0) {
                                var halfLife = Math.log(2) / (-rVal);
                                viz.screenText('Half-life: ' + halfLife.toFixed(2), viz.width / 2, viz.height - 35, viz.colors.orange, 11);
                                // Draw half-life marker
                                if (halfLife < tMax) {
                                    var yHalf = P0 * Math.exp(rVal * halfLife);
                                    viz.drawPoint(halfLife, yHalf, viz.colors.orange, 't\u2081/\u2082', 4);
                                    viz.drawSegment(halfLife, 0, halfLife, yHalf, viz.colors.orange, 1, true);
                                    viz.drawSegment(0, yHalf, halfLife, yHalf, viz.colors.orange, 1, true);
                                }
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A radioactive isotope has a half-life of 5 years. Write the differential equation governing the amount \\(N(t)\\), find the decay constant \\(\\lambda\\), and determine what fraction remains after 15 years.',
                    hint: 'The half-life satisfies \\(e^{-\\lambda t_{1/2}} = 1/2\\), so \\(\\lambda = \\ln 2 / t_{1/2}\\). After 15 years, 3 half-lives have passed.',
                    solution: 'The ODE is \\(dN/dt = -\\lambda N\\) with \\(\\lambda = \\ln 2 / 5 \\approx 0.1386\\). After 15 years (3 half-lives): \\(N(15) = N_0 e^{-\\lambda \\cdot 15} = N_0 (e^{-\\lambda \\cdot 5})^3 = N_0 (1/2)^3 = N_0/8\\). One-eighth remains.'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Classification of ODEs
        // ================================================================
        {
            id: 'sec-classification',
            title: 'Classification of ODEs',
            content: `
<h2>Classification of ODEs</h2>

<div class="env-block intuition">
    <div class="env-title">Why Classify?</div>
    <div class="env-body">
        <p>Not all differential equations are alike. Some have known solution formulas; others require numerical approximation. Knowing what <em>type</em> of equation you are dealing with tells you which tools to reach for. Classification is the first step of every ODE problem.</p>
    </div>
</div>

<h3>Order</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Order of an ODE)</div>
    <div class="env-body">
        <p>The <strong>order</strong> of an ODE is the highest derivative that appears. For example:</p>
        <ul>
            <li>\\(y' = 2y\\) is first-order.</li>
            <li>\\(y'' + 3y' + 2y = 0\\) is second-order.</li>
            <li>\\(y''' - y = \\sin t\\) is third-order.</li>
        </ul>
    </div>
</div>

<h3>Linearity</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Linear ODE)</div>
    <div class="env-body">
        <p>An ODE is <strong>linear</strong> if it can be written in the form</p>
        \\[a_n(t) y^{(n)} + a_{n-1}(t) y^{(n-1)} + \\cdots + a_1(t) y' + a_0(t) y = g(t),\\]
        <p>where the coefficients \\(a_i(t)\\) and forcing function \\(g(t)\\) depend only on \\(t\\), not on \\(y\\) or its derivatives. The unknown \\(y\\) and all its derivatives appear to the first power only, with no products like \\(yy'\\) or \\((y')^2\\).</p>
        <p>An ODE that is not linear is called <strong>nonlinear</strong>.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Examples</div>
    <div class="env-body">
        <ul>
            <li>\\(y' + 2ty = t^3\\) is linear (first-order).</li>
            <li>\\(y'' + \\sin(t)\\,y = 0\\) is linear (second-order).</li>
            <li>\\(y' = y^2\\) is nonlinear (because of \\(y^2\\)).</li>
            <li>\\(yy' = 1\\) is nonlinear (because of the product \\(yy'\\)).</li>
            <li>\\((y')^2 + y = t\\) is nonlinear (because \\(y'\\) is squared).</li>
        </ul>
    </div>
</div>

<h3>Autonomous vs. Non-Autonomous</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Autonomous ODE)</div>
    <div class="env-body">
        <p>An ODE is <strong>autonomous</strong> if the independent variable \\(t\\) does not appear explicitly. That is, \\(y' = f(y)\\) rather than \\(y' = f(t, y)\\). Autonomous equations have the special property that their direction fields are "horizontally invariant": the slope depends only on \\(y\\), not on where you are along the \\(t\\)-axis.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Examples</div>
    <div class="env-body">
        <ul>
            <li>\\(y' = y(1 - y)\\) is autonomous: the right side depends only on \\(y\\).</li>
            <li>\\(y' = ty\\) is non-autonomous: the right side depends on \\(t\\).</li>
        </ul>
    </div>
</div>

<h3>Homogeneous vs. Nonhomogeneous</h3>

<p>For a linear ODE \\(a_n y^{(n)} + \\cdots + a_0 y = g(t)\\):</p>
<ul>
    <li>If \\(g(t) = 0\\), the equation is <strong>homogeneous</strong>.</li>
    <li>If \\(g(t) \\neq 0\\), it is <strong>nonhomogeneous</strong> (or <em>inhomogeneous</em>).</li>
</ul>

<div class="viz-placeholder" data-viz="viz-classification-gallery"></div>
`,
            visualizations: [
                {
                    id: 'viz-classification-gallery',
                    title: 'ODE Classification Gallery',
                    description: 'Browse 8 different ODEs and see their classifications. Each ODE is shown with its type (order, linear/nonlinear, autonomous/non-autonomous) and a representative solution curve.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            originX: 0, originY: 0, scale: 1
                        });

                        var odes = [
                            { eq: "y' = 2y", order: 1, linear: true, auto: true, homo: true,
                              f: function(t, y) { return Math.exp(2*t); }, label: "y = e^(2t)", tRange: [-0.5, 2] },
                            { eq: "y' + y = sin(t)", order: 1, linear: true, auto: false, homo: false,
                              f: function(t) { return 0.5*(Math.sin(t) - Math.cos(t)) + 1.5*Math.exp(-t); }, label: "particular + transient", tRange: [-1, 8] },
                            { eq: "y'' + y = 0", order: 2, linear: true, auto: true, homo: true,
                              f: function(t) { return Math.cos(t); }, label: "y = cos(t)", tRange: [-1, 8] },
                            { eq: "y'' + 0.3y' + y = 0", order: 2, linear: true, auto: true, homo: true,
                              f: function(t) { return Math.exp(-0.15*t)*Math.cos(0.989*t); }, label: "damped oscillation", tRange: [-0.5, 15] },
                            { eq: "y' = y\u00B2", order: 1, linear: false, auto: true, homo: false,
                              f: function(t) { return t < 0.95 ? 1/(1-t) : NaN; }, label: "y = 1/(1-t), blowup!", tRange: [-2, 0.95] },
                            { eq: "y' = y(1 - y)", order: 1, linear: false, auto: true, homo: false,
                              f: function(t) { var e = Math.exp(t); return e/(1+e); }, label: "logistic (S-curve)", tRange: [-6, 6] },
                            { eq: "y' = t\u00B2 - y", order: 1, linear: true, auto: false, homo: false,
                              f: function(t) { return t*t - 2*t + 2 - Math.exp(-t); }, label: "y = t\u00B2 - 2t + 2 - e^(-t)", tRange: [-1, 4] },
                            { eq: "y'' = -sin(y)", order: 2, linear: false, auto: true, homo: false,
                              f: function(t) { // pendulum approx
                                  var y = 0.5; var v = 0; var dt = 0.01;
                                  for (var i = 0; i < Math.round(t/dt); i++) { var a = -Math.sin(y); v += a*dt; y += v*dt; }
                                  return y;
                              }, label: "nonlinear pendulum", tRange: [0, 15] }
                        ];

                        var selected = 0;

                        // Create dropdown
                        var sel = document.createElement('select');
                        sel.style.cssText = 'padding:4px 8px;border:1px solid #30363d;border-radius:4px;background:#1a1a40;color:#c9d1d9;font-size:0.8rem;';
                        odes.forEach(function(ode, i) {
                            var opt = document.createElement('option');
                            opt.value = i;
                            opt.textContent = ode.eq;
                            sel.appendChild(opt);
                        });
                        sel.addEventListener('change', function() { selected = parseInt(sel.value); draw(); });
                        controls.appendChild(sel);

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var ode = odes[selected];

                            // Title
                            viz.screenText(ode.eq, viz.width / 2, 25, viz.colors.white, 18);

                            // Classification badges
                            var badgeY = 55;
                            var badges = [
                                { text: 'Order ' + ode.order, color: viz.colors.blue },
                                { text: ode.linear ? 'Linear' : 'Nonlinear', color: ode.linear ? viz.colors.green : viz.colors.red },
                                { text: ode.auto ? 'Autonomous' : 'Non-autonomous', color: ode.auto ? viz.colors.teal : viz.colors.orange },
                            ];
                            var totalBW = badges.length * 130;
                            var bStartX = (viz.width - totalBW) / 2;
                            badges.forEach(function(b, i) {
                                var bx = bStartX + i * 140 + 65;
                                ctx.fillStyle = b.color + '33';
                                ctx.beginPath();
                                ctx.roundRect(bx - 55, badgeY - 12, 110, 24, 6);
                                ctx.fill();
                                ctx.strokeStyle = b.color;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.roundRect(bx - 55, badgeY - 12, 110, 24, 6);
                                ctx.stroke();
                                ctx.fillStyle = b.color;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'middle';
                                ctx.fillText(b.text, bx, badgeY);
                            });

                            // Plot area
                            var plotL = 60, plotR = viz.width - 30;
                            var plotT = 90, plotB = viz.height - 50;
                            var plotW = plotR - plotL, plotH = plotB - plotT;

                            // Compute values
                            var tRange = ode.tRange;
                            var vals = [];
                            var yMin = Infinity, yMax = -Infinity;
                            var steps = 400;
                            for (var i = 0; i <= steps; i++) {
                                var t = tRange[0] + (tRange[1] - tRange[0]) * i / steps;
                                var y = ode.f(t);
                                if (isFinite(y) && Math.abs(y) < 100) {
                                    vals.push([t, y]);
                                    yMin = Math.min(yMin, y);
                                    yMax = Math.max(yMax, y);
                                } else {
                                    vals.push(null);
                                }
                            }
                            if (yMin === yMax) { yMin -= 1; yMax += 1; }
                            var yPad = (yMax - yMin) * 0.1;
                            yMin -= yPad; yMax += yPad;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var g = 0; g <= 4; g++) {
                                var gy = plotT + g * plotH / 4;
                                ctx.beginPath(); ctx.moveTo(plotL, gy); ctx.lineTo(plotR, gy); ctx.stroke();
                                var gv = yMax - (yMax - yMin) * g / 4;
                                ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                                ctx.fillText(gv.toFixed(1), plotL - 5, gy);
                            }
                            for (var g = 0; g <= 5; g++) {
                                var gx = plotL + g * plotW / 5;
                                ctx.beginPath(); ctx.moveTo(gx, plotT); ctx.lineTo(gx, plotB); ctx.stroke();
                                var gt = tRange[0] + (tRange[1] - tRange[0]) * g / 5;
                                ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText(gt.toFixed(1), gx, plotB + 3);
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotL, plotB); ctx.lineTo(plotR, plotB); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotL, plotT); ctx.lineTo(plotL, plotB); ctx.stroke();

                            // Zero line if visible
                            if (yMin < 0 && yMax > 0) {
                                var zeroY = plotT + (yMax / (yMax - yMin)) * plotH;
                                ctx.strokeStyle = viz.colors.axis + '88'; ctx.lineWidth = 1;
                                ctx.setLineDash([4, 4]);
                                ctx.beginPath(); ctx.moveTo(plotL, zeroY); ctx.lineTo(plotR, zeroY); ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            // Plot curve
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            vals.forEach(function(v) {
                                if (!v) { started = false; return; }
                                var sx = plotL + (v[0] - tRange[0]) / (tRange[1] - tRange[0]) * plotW;
                                var sy = plotT + (yMax - v[1]) / (yMax - yMin) * plotH;
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else { ctx.lineTo(sx, sy); }
                            });
                            ctx.stroke();

                            // Label
                            viz.screenText(ode.label, viz.width / 2, viz.height - 15, viz.colors.teal, 12);
                            viz.screenText('t', plotR + 10, plotB, viz.colors.text, 11);
                            viz.screenText('y', plotL, plotT - 10, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Classify each ODE by order, linearity, and whether it is autonomous: (a) \\(y\' = t^2 + y\\); (b) \\(y\'\' + yy\' = 0\\); (c) \\(y\' = 3y - 7\\); (d) \\(y^{(4)} + y = \\cos t\\).',
                    hint: 'Check: does \\(t\\) appear explicitly? Are \\(y\\) and its derivatives multiplied together or raised to powers other than 1?',
                    solution: '(a) First-order, linear, non-autonomous (\\(t^2\\) appears). (b) Second-order, nonlinear (\\(yy\'\\) is a product), autonomous. (c) First-order, linear, autonomous (no \\(t\\)). (d) Fourth-order, linear, non-autonomous (\\(\\cos t\\) forces it).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Solutions and Initial Conditions
        // ================================================================
        {
            id: 'sec-solutions',
            title: 'Solutions and Initial Conditions',
            content: `
<h2>Solutions and Initial Conditions</h2>

<div class="env-block intuition">
    <div class="env-title">What Does It Mean to "Solve" an ODE?</div>
    <div class="env-body">
        <p>In algebra, you solve for a number. In differential equations, you solve for a <em>function</em>. A solution to \\(y' = 2y\\) is not a number but a function \\(y(t) = Ce^{2t}\\), for any constant \\(C\\). This is a whole <em>family</em> of solutions: one curve for each value of \\(C\\). An initial condition picks out a single curve from this family.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Solution)</div>
    <div class="env-body">
        <p>A <strong>solution</strong> to the ODE \\(F(t, y, y', \\ldots, y^{(n)}) = 0\\) on an interval \\(I\\) is a function \\(y = \\phi(t)\\) defined on \\(I\\) such that substituting \\(\\phi\\) and its derivatives into the equation yields an identity for all \\(t \\in I\\).</p>
    </div>
</div>

<h3>General Solutions and Particular Solutions</h3>

<div class="env-block definition">
    <div class="env-title">Definition (General and Particular Solutions)</div>
    <div class="env-body">
        <p>The <strong>general solution</strong> of an \\(n\\)-th order ODE is a family of solutions containing \\(n\\) arbitrary constants \\(C_1, C_2, \\ldots, C_n\\). A <strong>particular solution</strong> is obtained by specifying values for all these constants.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example</div>
    <div class="env-body">
        <p>The ODE \\(y'' + y = 0\\) has general solution \\(y(t) = C_1 \\cos t + C_2 \\sin t\\). Every choice of \\(C_1\\) and \\(C_2\\) gives a particular solution. For instance, \\(C_1 = 1, C_2 = 0\\) gives \\(y = \\cos t\\); \\(C_1 = 0, C_2 = 3\\) gives \\(y = 3\\sin t\\).</p>
    </div>
</div>

<h3>Initial Value Problems</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Initial Value Problem)</div>
    <div class="env-body">
        <p>An <strong>initial value problem (IVP)</strong> consists of an ODE together with initial conditions specifying the value of \\(y\\) (and its derivatives, if the ODE is higher-order) at a single point \\(t_0\\):</p>
        \\[y^{(n)} = f(t, y, y', \\ldots, y^{(n-1)}), \\qquad y(t_0) = y_0,\\; y'(t_0) = y_1,\\; \\ldots,\\; y^{(n-1)}(t_0) = y_{n-1}.\\]
        <p>The initial conditions "pin down" the arbitrary constants and select a unique solution from the general solution family.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 0.1 (Existence and Uniqueness, Picard-Lindel&ouml;f)</div>
    <div class="env-body">
        <p>If \\(f(t,y)\\) and \\(\\partial f / \\partial y\\) are continuous in a rectangle around \\((t_0, y_0)\\), then the IVP</p>
        \\[y' = f(t, y), \\quad y(t_0) = y_0\\]
        <p>has a <strong>unique</strong> solution in some interval around \\(t_0\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">When Uniqueness Fails</div>
    <div class="env-body">
        <p>The ODE \\(y' = \\sqrt{|y|}\\) with \\(y(0) = 0\\) has the trivial solution \\(y(t) = 0\\) and also \\(y(t) = t^2/4\\) (for \\(t \\geq 0\\)). Here \\(\\partial f / \\partial y = 1/(2\\sqrt{|y|})\\) is not continuous at \\(y = 0\\), so the Picard-Lindel&ouml;f conditions fail and uniqueness is lost.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-solution-family"></div>
`,
            visualizations: [
                {
                    id: 'viz-solution-family',
                    title: 'Family of Solutions: y\' = 2y',
                    description: 'The general solution y = Ce^(2t) is a one-parameter family of curves. Each value of C gives one curve. Click on the canvas to select an initial condition (t\u2080, y\u2080) and see the unique solution through that point.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 200, originY: 190, scale: 40
                        });

                        var selectedC = null;
                        var clickT = null, clickY = null;

                        viz.canvas.addEventListener('click', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            var mx = e.clientX - rect.left;
                            var my = e.clientY - rect.top;
                            var pt = viz.toMath(mx, my);
                            clickT = pt[0]; clickY = pt[1];
                            // y(t0) = y0 => C e^(2 t0) = y0 => C = y0 e^(-2 t0)
                            if (Math.abs(clickY) > 0.001) {
                                selectedC = clickY * Math.exp(-2 * clickT);
                            } else {
                                selectedC = 0;
                            }
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var tMin = -viz.originX / viz.scale;
                            var tMax = (viz.width - viz.originX) / viz.scale;

                            // Draw family of curves for various C values
                            var cValues = [-3, -2, -1.5, -1, -0.5, -0.2, 0.2, 0.5, 1, 1.5, 2, 3];
                            cValues.forEach(function(C) {
                                viz.drawFunction(function(t) {
                                    var y = C * Math.exp(2 * t);
                                    return Math.abs(y) < 20 ? y : NaN;
                                }, tMin, tMax, viz.colors.blue + '44', 1);
                            });

                            // Draw selected solution
                            if (selectedC !== null) {
                                viz.drawFunction(function(t) {
                                    var y = selectedC * Math.exp(2 * t);
                                    return Math.abs(y) < 20 ? y : NaN;
                                }, tMin, tMax, viz.colors.teal, 3);
                                viz.drawPoint(clickT, clickY, viz.colors.orange, '(' + clickT.toFixed(1) + ', ' + clickY.toFixed(1) + ')', 5);
                                viz.screenText('C = ' + selectedC.toFixed(3), viz.width / 2, viz.height - 15, viz.colors.teal, 12);
                            }

                            viz.screenText("y' = 2y:  general solution y = Ce^(2t)", viz.width / 2, 18, viz.colors.white, 13);
                            if (selectedC === null) {
                                viz.screenText('Click to choose an initial condition', viz.width / 2, viz.height - 15, viz.colors.text, 11);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify that \\(y(t) = 3e^{-t} + t - 1\\) is a solution to \\(y\' + y = t\\). Then find the value of the constant \\(C\\) in the general solution \\(y = Ce^{-t} + t - 1\\) that satisfies \\(y(0) = 5\\).',
                    hint: 'Compute \\(y\'\\) and substitute into \\(y\' + y\\) to check. For the IVP, set \\(t = 0\\) and \\(y = 5\\).',
                    solution: '\\(y\' = -3e^{-t} + 1\\). Then \\(y\' + y = (-3e^{-t} + 1) + (3e^{-t} + t - 1) = t\\). Verified. For \\(y(0) = 5\\): \\(C \\cdot 1 + 0 - 1 = 5\\), so \\(C = 6\\). The particular solution is \\(y = 6e^{-t} + t - 1\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Direction Fields
        // ================================================================
        {
            id: 'sec-direction-fields',
            title: 'Direction Fields',
            content: `
<h2>Direction Fields</h2>

<div class="env-block intuition">
    <div class="env-title">Seeing the ODE</div>
    <div class="env-body">
        <p>A first-order ODE \\(y' = f(t, y)\\) tells you the <em>slope</em> of the solution at every point \\((t, y)\\) in the plane. If you draw a tiny line segment with that slope at each point, you get a <strong>direction field</strong> (also called a <em>slope field</em>). The solution curves are the paths that are tangent to these segments everywhere. You can "read off" the qualitative behavior of solutions without solving the equation.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Direction Field)</div>
    <div class="env-body">
        <p>Given \\(y' = f(t, y)\\), the <strong>direction field</strong> is the collection of short line segments at each point \\((t, y)\\) with slope \\(f(t, y)\\). A solution curve is a curve that is tangent to the direction field at every point.</p>
    </div>
</div>

<p>Direction fields are especially useful when:</p>
<ul>
    <li>The ODE has no closed-form solution.</li>
    <li>You want qualitative understanding (does the solution grow? oscillate? approach an equilibrium?).</li>
    <li>You need to check whether a numerical or analytical solution looks right.</li>
</ul>

<h3>How to Read a Direction Field</h3>

<p>Look for:</p>
<ul>
    <li><strong>Equilibrium solutions</strong>: horizontal segments (\\(y' = 0\\)) indicate constant solutions. For autonomous ODEs \\(y' = f(y)\\), these are the values of \\(y\\) where \\(f(y) = 0\\).</li>
    <li><strong>Funneling</strong>: segments that converge suggest a <em>stable</em> equilibrium (nearby solutions approach it). Diverging segments suggest an <em>unstable</em> equilibrium.</li>
    <li><strong>Isoclines</strong>: curves along which the slope is constant. For \\(y' = f(t,y)\\), the isocline for slope \\(m\\) is the curve \\(f(t,y) = m\\).</li>
</ul>

<div class="viz-placeholder" data-viz="viz-direction-field"></div>
`,
            visualizations: [
                {
                    id: 'viz-direction-field',
                    title: 'Interactive Direction Field',
                    description: 'Choose an ODE from the dropdown. The direction field shows the slope at each grid point. Click anywhere to trace a solution curve forward and backward using the RK4 method.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            originX: 280, originY: 210, scale: 35
                        });

                        var odeList = [
                            { name: "y' = y", f: function(t, y) { return y; } },
                            { name: "y' = -y", f: function(t, y) { return -y; } },
                            { name: "y' = t - y", f: function(t, y) { return t - y; } },
                            { name: "y' = y(1-y)", f: function(t, y) { return y*(1-y); } },
                            { name: "y' = sin(y)", f: function(t, y) { return Math.sin(y); } },
                            { name: "y' = y\u00B2 - t", f: function(t, y) { return y*y - t; } },
                            { name: "y' = t\u00B2 + y\u00B2", f: function(t, y) { return t*t + y*y; } },
                            { name: "y' = y/t", f: function(t, y) { return Math.abs(t) < 0.01 ? NaN : y/t; } }
                        ];
                        var selIdx = 0;
                        var traces = [];

                        var sel = document.createElement('select');
                        sel.style.cssText = 'padding:4px 8px;border:1px solid #30363d;border-radius:4px;background:#1a1a40;color:#c9d1d9;font-size:0.8rem;margin-right:8px;';
                        odeList.forEach(function(ode, i) {
                            var opt = document.createElement('option');
                            opt.value = i;
                            opt.textContent = ode.name;
                            sel.appendChild(opt);
                        });
                        sel.addEventListener('change', function() {
                            selIdx = parseInt(sel.value);
                            traces = [];
                            draw();
                        });
                        controls.appendChild(sel);

                        VizEngine.createButton(controls, 'Clear traces', function() {
                            traces = [];
                            draw();
                        });

                        // RK4 solver
                        function rk4Step(f, t, y, h) {
                            var k1 = f(t, y);
                            var k2 = f(t + h/2, y + h*k1/2);
                            var k3 = f(t + h/2, y + h*k2/2);
                            var k4 = f(t + h, y + h*k3);
                            if (!isFinite(k1) || !isFinite(k2) || !isFinite(k3) || !isFinite(k4)) return NaN;
                            return y + h*(k1 + 2*k2 + 2*k3 + k4)/6;
                        }

                        function traceSolution(f, t0, y0) {
                            var pts = [[t0, y0]];
                            var h = 0.02;
                            // Forward
                            var t = t0, y = y0;
                            for (var i = 0; i < 500; i++) {
                                y = rk4Step(f, t, y, h);
                                t += h;
                                if (!isFinite(y) || Math.abs(y) > 50) break;
                                pts.push([t, y]);
                            }
                            // Backward
                            t = t0; y = y0;
                            var backPts = [];
                            for (var i = 0; i < 500; i++) {
                                y = rk4Step(f, t, y, -h);
                                t -= h;
                                if (!isFinite(y) || Math.abs(y) > 50) break;
                                backPts.unshift([t, y]);
                            }
                            return backPts.concat(pts);
                        }

                        viz.canvas.addEventListener('click', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            var mx = e.clientX - rect.left;
                            var my = e.clientY - rect.top;
                            var pt = viz.toMath(mx, my);
                            var curve = traceSolution(odeList[selIdx].f, pt[0], pt[1]);
                            var colors = [viz.colors.teal, viz.colors.orange, viz.colors.green, viz.colors.purple, viz.colors.pink, viz.colors.yellow];
                            traces.push({ pts: curve, color: colors[traces.length % colors.length], origin: pt });
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var f = odeList[selIdx].f;

                            // Direction field
                            var tMin = -viz.originX / viz.scale;
                            var tMax = (viz.width - viz.originX) / viz.scale;
                            var yMin = -(viz.height - viz.originY) / viz.scale;
                            var yMax = viz.originY / viz.scale;
                            var spacing = 0.5;
                            var segLen = 10;

                            for (var t = Math.ceil(tMin / spacing) * spacing; t <= tMax; t += spacing) {
                                for (var y = Math.ceil(yMin / spacing) * spacing; y <= yMax; y += spacing) {
                                    var slope = f(t, y);
                                    if (!isFinite(slope)) continue;
                                    var angle = Math.atan(slope);
                                    var dx = Math.cos(angle) * segLen;
                                    var dy = Math.sin(angle) * segLen;
                                    var sc = viz.toScreen(t, y);

                                    // Color by slope magnitude
                                    var mag = Math.abs(slope);
                                    var alpha = Math.min(1, 0.3 + mag * 0.15);
                                    ctx.strokeStyle = 'rgba(88, 166, 255, ' + alpha + ')';
                                    ctx.lineWidth = 1.2;
                                    ctx.beginPath();
                                    ctx.moveTo(sc[0] - dx, sc[1] + dy);
                                    ctx.lineTo(sc[0] + dx, sc[1] - dy);
                                    ctx.stroke();
                                }
                            }

                            // Draw traces
                            traces.forEach(function(trace) {
                                ctx.strokeStyle = trace.color;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                var started = false;
                                trace.pts.forEach(function(p) {
                                    var sc = viz.toScreen(p[0], p[1]);
                                    if (!started) { ctx.moveTo(sc[0], sc[1]); started = true; }
                                    else ctx.lineTo(sc[0], sc[1]);
                                });
                                ctx.stroke();
                                // Draw initial point
                                viz.drawPoint(trace.origin[0], trace.origin[1], trace.color, null, 4);
                            });

                            viz.screenText(odeList[selIdx].name, viz.width / 2, 15, viz.colors.white, 14);
                            if (traces.length === 0) {
                                viz.screenText('Click to trace a solution curve', viz.width / 2, viz.height - 12, viz.colors.text, 11);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the ODE \\(y\' = y(1 - y)\\), find all equilibrium solutions. For each, determine by inspecting the direction field (or the sign of \\(f(y)\\)) whether it is stable or unstable.',
                    hint: 'Set \\(y\' = 0\\) to find equilibria. Then check: if \\(y\\) is slightly above the equilibrium, is \\(y\'\\) positive or negative? If \\(y\'\\) pushes \\(y\\) back toward the equilibrium, it is stable.',
                    solution: 'Equilibria: \\(y = 0\\) and \\(y = 1\\). For \\(0 < y < 1\\): \\(y\' > 0\\) (solutions increase toward 1). For \\(y > 1\\): \\(y\' < 0\\) (solutions decrease toward 1). For \\(y < 0\\): \\(y\' < 0\\) (solutions move away from 0). So \\(y = 1\\) is stable and \\(y = 0\\) is unstable.'
                },
                {
                    question: 'Sketch the direction field for \\(y\' = t - y\\). What happens to all solutions as \\(t \\to \\infty\\)? Identify the isocline of slope 0.',
                    hint: 'The isocline of slope \\(m\\) is \\(t - y = m\\), i.e., \\(y = t - m\\). For slope 0, this is the line \\(y = t\\).',
                    solution: 'The isocline of slope 0 is \\(y = t\\). Above this line (\\(y > t\\)), \\(y\' < 0\\) (solutions decrease). Below it (\\(y < t\\)), \\(y\' > 0\\) (solutions increase). All solutions are funneled toward the line \\(y = t - 1\\). Indeed, the general solution is \\(y = t - 1 + Ce^{-t}\\), and as \\(t \\to \\infty\\), \\(y \\to t - 1\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Euler's Method
        // ================================================================
        {
            id: 'sec-euler-method',
            title: "Euler's Method",
            content: `
<h2>Euler's Method</h2>

<div class="env-block intuition">
    <div class="env-title">Walking Along the Slope Field</div>
    <div class="env-body">
        <p>Imagine you are standing at the initial point \\((t_0, y_0)\\). The ODE \\(y' = f(t, y)\\) tells you the slope at your current position. Take a small step in that direction: this is Euler's method. It is the simplest numerical method for ODEs and the starting point for understanding all others.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Euler's Method)</div>
    <div class="env-body">
        <p>Given \\(y' = f(t, y)\\), \\(y(t_0) = y_0\\), and a step size \\(h > 0\\), Euler's method generates a sequence of approximations:</p>
        \\[t_{n+1} = t_n + h, \\qquad y_{n+1} = y_n + h \\, f(t_n, y_n).\\]
        <p>At each step, we follow the tangent line for a distance \\(h\\), then re-evaluate the slope at the new point.</p>
    </div>
</div>

<p>Euler's method is a <strong>first-order method</strong>: the global error is \\(O(h)\\). Halving the step size roughly halves the error. This is adequate for understanding but too crude for serious computation. Higher-order methods like the classical Runge-Kutta (RK4) method achieve \\(O(h^4)\\) accuracy at modest extra cost.</p>

<h3>Error Analysis</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 0.2 (Euler's Method Error Bound)</div>
    <div class="env-body">
        <p>If \\(f\\) is Lipschitz in \\(y\\) with constant \\(L\\) and \\(|f_{tt}|, |f_{ty}|, |f_{yy}|\\) are bounded, then the global error of Euler's method on \\([t_0, T]\\) satisfies</p>
        \\[\\max_n |y(t_n) - y_n| \\leq C h\\]
        <p>for a constant \\(C\\) depending on \\(f\\), \\(L\\), and \\(T - t_0\\), but not on \\(h\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Why Step Size Matters</div>
    <div class="env-body">
        <p>A large step size makes Euler's method fast but inaccurate. A small step size is more accurate but requires more computation. The visualization below lets you see this tradeoff directly.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-euler-method"></div>
`,
            visualizations: [
                {
                    id: 'viz-euler-method',
                    title: "Euler's Method: Step by Step",
                    description: "Watch Euler's method approximate the solution to y' = -y, y(0) = 1 (exact solution: y = e^(-t)). Adjust the step size h to see how accuracy changes. The method is animated step by step.",
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 60, originY: 340, scale: 55
                        });

                        var hVal = 0.5;
                        var animating = false;
                        var animStep = 0;
                        var maxT = 5;

                        VizEngine.createSlider(controls, 'h (step size)', 0.05, 1.0, hVal, 0.05, function(v) {
                            hVal = v;
                            animStep = 0;
                            draw();
                        });

                        var animBtn = VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) return;
                            animating = true;
                            animStep = 0;
                            function step() {
                                var nSteps = Math.ceil(maxT / hVal);
                                if (animStep > nSteps) { animating = false; return; }
                                draw();
                                animStep++;
                                setTimeout(step, Math.max(100, 800 * hVal));
                            }
                            step();
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            animating = false;
                            animStep = 0;
                            draw();
                        });

                        // The ODE: y' = -y, y(0) = 1, exact: y = e^(-t)
                        var f = function(t, y) { return -y; };
                        var exact = function(t) { return Math.exp(-t); };

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var tMin = -0.5;
                            var tMax = (viz.width - viz.originX) / viz.scale;

                            // Draw exact solution
                            viz.drawFunction(exact, tMin, tMax, viz.colors.green, 2);

                            // Euler steps
                            var nSteps = Math.ceil(maxT / hVal);
                            var showSteps = animating ? Math.min(animStep, nSteps) : nSteps;

                            var t = 0, y = 1;
                            var eulerPts = [[t, y]];
                            for (var i = 0; i < showSteps; i++) {
                                var slope = f(t, y);
                                var yNew = y + hVal * slope;
                                var tNew = t + hVal;
                                eulerPts.push([tNew, yNew]);
                                t = tNew; y = yNew;
                                if (Math.abs(y) > 20) break;
                            }

                            // Draw Euler path
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i < eulerPts.length; i++) {
                                var sc = viz.toScreen(eulerPts[i][0], eulerPts[i][1]);
                                if (i === 0) ctx.moveTo(sc[0], sc[1]);
                                else ctx.lineTo(sc[0], sc[1]);
                            }
                            ctx.stroke();

                            // Draw points
                            eulerPts.forEach(function(p, i) {
                                viz.drawPoint(p[0], p[1], viz.colors.orange, null, 3);
                            });

                            // Draw tangent lines at each step (faint)
                            if (showSteps <= 15) {
                                for (var i = 0; i < eulerPts.length - 1; i++) {
                                    var pt = eulerPts[i];
                                    var slope = f(pt[0], pt[1]);
                                    ctx.strokeStyle = viz.colors.orange + '33';
                                    ctx.lineWidth = 1;
                                    ctx.setLineDash([3, 3]);
                                    var sc1 = viz.toScreen(pt[0] - 0.2, pt[1] - 0.2 * slope);
                                    var sc2 = viz.toScreen(pt[0] + hVal + 0.2, pt[1] + (hVal + 0.2) * slope);
                                    ctx.beginPath(); ctx.moveTo(sc1[0], sc1[1]); ctx.lineTo(sc2[0], sc2[1]); ctx.stroke();
                                    ctx.setLineDash([]);
                                }
                            }

                            // Error at last point
                            var lastEuler = eulerPts[eulerPts.length - 1];
                            var exactAtLast = exact(lastEuler[0]);
                            var error = Math.abs(lastEuler[1] - exactAtLast);

                            // Legend
                            viz.screenText("y' = -y,  y(0) = 1", viz.width / 2, 15, viz.colors.white, 14);

                            ctx.fillStyle = viz.colors.green;
                            ctx.fillRect(viz.width - 180, 32, 12, 12);
                            ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillText('Exact: y = e^(-t)', viz.width - 164, 42);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(viz.width - 180, 50, 12, 12);
                            ctx.fillText('Euler (h = ' + hVal.toFixed(2) + ')', viz.width - 164, 60);

                            viz.screenText('Error at t = ' + lastEuler[0].toFixed(1) + ': ' + error.toFixed(4), viz.width / 2, viz.height - 12, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: "Use Euler's method with \\(h = 0.5\\) to approximate \\(y(2)\\) for the IVP \\(y' = t + y\\), \\(y(0) = 1\\). Show your work for each step.",
                    hint: 'At each step, compute \\(y_{n+1} = y_n + h(t_n + y_n)\\). You need 4 steps to reach \\(t = 2\\).',
                    solution: 'Step 0: \\(t_0 = 0, y_0 = 1\\). Step 1: \\(y_1 = 1 + 0.5(0 + 1) = 1.5\\). Step 2: \\(y_2 = 1.5 + 0.5(0.5 + 1.5) = 2.5\\). Step 3: \\(y_3 = 2.5 + 0.5(1 + 2.5) = 4.25\\). Step 4: \\(y_4 = 4.25 + 0.5(1.5 + 4.25) = 7.125\\). So \\(y(2) \\approx 7.125\\). (The exact solution is \\(y = 2e^t - t - 1\\), giving \\(y(2) \\approx 11.78\\). The large error reflects the exponentially growing solution.)'
                },
                {
                    question: "If you halve the step size in Euler's method from \\(h\\) to \\(h/2\\), by approximately what factor does the global error decrease? What if you use the classical RK4 method instead?",
                    hint: "Euler's method is first-order (error \\(\\sim h\\)). RK4 is fourth-order (error \\(\\sim h^4\\)).",
                    solution: "Euler: global error is \\(O(h)\\), so halving \\(h\\) halves the error (factor 2). RK4: global error is \\(O(h^4)\\), so halving \\(h\\) reduces error by a factor of \\(2^4 = 16\\). This is why RK4 is vastly more practical despite requiring 4 function evaluations per step vs. Euler's 1."
                }
            ]
        },

        // ================================================================
        // SECTION 6: Mathematical Modeling
        // ================================================================
        {
            id: 'sec-modeling',
            title: 'Mathematical Modeling',
            content: `
<h2>Mathematical Modeling with ODEs</h2>

<div class="env-block intuition">
    <div class="env-title">From Words to Equations</div>
    <div class="env-body">
        <p>The power of differential equations lies not in solving them (though that matters) but in <em>formulating</em> them. A mathematical model translates a verbal description of a process into a differential equation. The key skill: identify what quantity is changing and express the rate of change in terms of the current state.</p>
    </div>
</div>

<h3>1. Population Models</h3>

<p><strong>Exponential growth</strong> (Malthus, 1798): \\(dP/dt = rP\\). Unrealistic for large populations, since resources are finite.</p>

<p><strong>Logistic growth</strong> (Verhulst, 1838): \\(dP/dt = rP(1 - P/K)\\), where \\(K\\) is the <em>carrying capacity</em>. When \\(P \\ll K\\), growth is approximately exponential. As \\(P \\to K\\), the growth rate slows to zero. The solution is the <em>logistic curve</em> (S-shaped):</p>
\\[P(t) = \\frac{K}{1 + \\left(\\frac{K - P_0}{P_0}\\right) e^{-rt}}.\\]

<h3>2. Newton's Law of Cooling</h3>

<p>The rate of change of an object's temperature is proportional to the difference between its temperature and the ambient temperature:</p>
\\[\\frac{dT}{dt} = -k(T - T_{\\text{env}}),\\]
<p>where \\(k > 0\\) is a constant. Solution: \\(T(t) = T_{\\text{env}} + (T_0 - T_{\\text{env}})e^{-kt}\\). The temperature exponentially approaches the environment.</p>

<h3>3. Mixing Problems</h3>

<p>A tank contains \\(V\\) liters of water with \\(A(t)\\) grams of salt at time \\(t\\). Saltwater flows in at rate \\(r_{\\text{in}}\\) liters/min with concentration \\(c_{\\text{in}}\\) g/L, and well-mixed solution flows out at rate \\(r_{\\text{out}}\\) liters/min. Then:</p>
\\[\\frac{dA}{dt} = \\underbrace{r_{\\text{in}} \\cdot c_{\\text{in}}}_{\\text{rate in}} - \\underbrace{r_{\\text{out}} \\cdot \\frac{A(t)}{V(t)}}_{\\text{rate out}}.\\]

<div class="env-block remark">
    <div class="env-title">The Modeling Recipe</div>
    <div class="env-body">
        <ol>
            <li>Identify the quantity that changes (\\(P, T, A, \\ldots\\)).</li>
            <li>Write down what makes it increase and what makes it decrease.</li>
            <li>Express these rates in terms of the current state.</li>
            <li>Combine: \\(\\frac{d(\\text{quantity})}{dt} = \\text{rate in} - \\text{rate out}\\).</li>
        </ol>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-logistic"></div>
<div class="viz-placeholder" data-viz="viz-newtons-cooling"></div>
`,
            visualizations: [
                {
                    id: 'viz-logistic',
                    title: 'Logistic Growth: dP/dt = rP(1 - P/K)',
                    description: 'The logistic equation produces an S-shaped growth curve. Adjust the growth rate r and carrying capacity K. Watch how the population approaches but never exceeds K.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 340, scale: 1
                        });

                        var rVal = 0.5;
                        var kVal = 100;
                        var p0 = 5;

                        VizEngine.createSlider(controls, 'r', 0.1, 2.0, rVal, 0.1, function(v) { rVal = v; draw(); });
                        VizEngine.createSlider(controls, 'K', 20, 200, kVal, 10, function(v) { kVal = v; draw(); });

                        function logistic(t) {
                            return kVal / (1 + ((kVal - p0) / p0) * Math.exp(-rVal * t));
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var plotL = 60, plotR = viz.width - 30;
                            var plotT = 50, plotB = viz.height - 40;
                            var plotW = plotR - plotL, plotH = plotB - plotT;

                            var tMax = 20;
                            var yMax = kVal * 1.2;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var g = 0; g <= 5; g++) {
                                var gy = plotT + g * plotH / 5;
                                ctx.beginPath(); ctx.moveTo(plotL, gy); ctx.lineTo(plotR, gy); ctx.stroke();
                                var gv = yMax * (1 - g/5);
                                ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                                ctx.fillText(gv.toFixed(0), plotL - 5, gy);
                            }
                            for (var g = 0; g <= 5; g++) {
                                var gx = plotL + g * plotW / 5;
                                ctx.beginPath(); ctx.moveTo(gx, plotT); ctx.lineTo(gx, plotB); ctx.stroke();
                                ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText((tMax * g / 5).toFixed(0), gx, plotB + 3);
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotL, plotB); ctx.lineTo(plotR, plotB); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotL, plotT); ctx.lineTo(plotL, plotB); ctx.stroke();

                            // Carrying capacity line
                            var kY = plotT + (1 - kVal / yMax) * plotH;
                            ctx.strokeStyle = viz.colors.red + '88'; ctx.lineWidth = 1;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(plotL, kY); ctx.lineTo(plotR, kY); ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.red; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.fillText('K = ' + kVal, plotR + 3, kY);

                            // Logistic curve
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 400; i++) {
                                var t = tMax * i / 400;
                                var p = logistic(t);
                                var sx = plotL + (t / tMax) * plotW;
                                var sy = plotT + (1 - p / yMax) * plotH;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Inflection point at P = K/2
                            var tInflection = Math.log((kVal - p0) / p0) / rVal;
                            if (tInflection > 0 && tInflection < tMax) {
                                var pInflection = kVal / 2;
                                var sx = plotL + (tInflection / tMax) * plotW;
                                var sy = plotT + (1 - pInflection / yMax) * plotH;
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath(); ctx.arc(sx, sy, 5, 0, Math.PI * 2); ctx.fill();
                                ctx.fillStyle = viz.colors.orange; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'left'; ctx.fillText('Inflection (P = K/2)', sx + 8, sy - 5);
                            }

                            // Labels
                            viz.screenText('Logistic Growth: dP/dt = rP(1 - P/K)', viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText('t', plotR + 10, plotB, viz.colors.text, 11);
                            viz.screenText('P(t)', plotL, plotT - 12, viz.colors.text, 11);
                            viz.screenText('P\u2080 = ' + p0 + ',  r = ' + rVal.toFixed(1) + ',  K = ' + kVal, viz.width / 2, viz.height - 8, viz.colors.teal, 11);
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-newtons-cooling',
                    title: "Newton's Law of Cooling",
                    description: "An object cools (or warms) toward ambient temperature. Adjust the cooling constant k and ambient temperature T_env. The animation shows the temperature approaching equilibrium exponentially.",
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 340, scale: 1
                        });

                        var kVal = 0.3;
                        var Tenv = 20;
                        var T0 = 90;
                        var animTime = 0;
                        var animating = false;

                        VizEngine.createSlider(controls, 'k', 0.05, 1.0, kVal, 0.05, function(v) { kVal = v; draw(); });
                        VizEngine.createSlider(controls, 'T_env', 0, 40, Tenv, 5, function(v) { Tenv = v; draw(); });

                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) return;
                            animating = true;
                            animTime = 0;
                            function step() {
                                if (animTime > 15) { animating = false; draw(); return; }
                                animTime += 0.1;
                                draw();
                                requestAnimationFrame(step);
                            }
                            step();
                        });

                        function temp(t) {
                            return Tenv + (T0 - Tenv) * Math.exp(-kVal * t);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var plotL = 60, plotR = viz.width - 30;
                            var plotT = 50, plotB = viz.height - 40;
                            var plotW = plotR - plotL, plotH = plotB - plotT;

                            var tMax = 15;
                            var yMin = Math.min(Tenv - 10, 0);
                            var yMax = T0 + 10;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var g = 0; g <= 4; g++) {
                                var gy = plotT + g * plotH / 4;
                                ctx.beginPath(); ctx.moveTo(plotL, gy); ctx.lineTo(plotR, gy); ctx.stroke();
                                var gv = yMax - (yMax - yMin) * g / 4;
                                ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                                ctx.fillText(gv.toFixed(0) + '\u00B0', plotL - 5, gy);
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotL, plotB); ctx.lineTo(plotR, plotB); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotL, plotT); ctx.lineTo(plotL, plotB); ctx.stroke();

                            // Ambient temperature line
                            var envY = plotT + (yMax - Tenv) / (yMax - yMin) * plotH;
                            ctx.strokeStyle = viz.colors.teal + '88'; ctx.lineWidth = 1;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(plotL, envY); ctx.lineTo(plotR, envY); ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.teal; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.fillText('T_env = ' + Tenv + '\u00B0', plotR + 3, envY);

                            // Temperature curve
                            var endT = animating ? animTime : tMax;
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 400; i++) {
                                var t = endT * i / 400;
                                var T = temp(t);
                                var sx = plotL + (t / tMax) * plotW;
                                var sy = plotT + (yMax - T) / (yMax - yMin) * plotH;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Current point during animation
                            if (animating) {
                                var curT = temp(animTime);
                                var sx = plotL + (animTime / tMax) * plotW;
                                var sy = plotT + (yMax - curT) / (yMax - yMin) * plotH;
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath(); ctx.arc(sx, sy, 5, 0, Math.PI * 2); ctx.fill();
                                ctx.fillStyle = viz.colors.white; ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'left'; ctx.fillText(curT.toFixed(1) + '\u00B0', sx + 8, sy - 5);
                            }

                            // Thermometer icon
                            var thermoX = plotL + 30;
                            var thermoTop = plotT + 10;
                            var thermoH = 80;
                            var currentT = animating ? temp(animTime) : T0;
                            var fillFrac = (currentT - yMin) / (yMax - yMin);
                            ctx.fillStyle = viz.colors.red + '33';
                            ctx.fillRect(thermoX - 6, thermoTop, 12, thermoH);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillRect(thermoX - 6, thermoTop + thermoH * (1 - fillFrac), 12, thermoH * fillFrac);
                            ctx.strokeStyle = viz.colors.text; ctx.lineWidth = 1;
                            ctx.strokeRect(thermoX - 6, thermoTop, 12, thermoH);

                            // Labels
                            viz.screenText("Newton's Cooling: dT/dt = -k(T - T_env)", viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText('t (min)', plotR + 10, plotB, viz.colors.text, 10);
                            viz.screenText('T\u2080 = ' + T0 + '\u00B0,  k = ' + kVal.toFixed(2), viz.width / 2, viz.height - 8, viz.colors.teal, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A cup of coffee at 90\u00B0C is placed in a room at 20\u00B0C. After 5 minutes, the coffee is at 60\u00B0C. Find the cooling constant \\(k\\) and predict the temperature after 10 minutes.',
                    hint: 'Use \\(T(t) = T_{\\text{env}} + (T_0 - T_{\\text{env}})e^{-kt}\\). Plug in \\(T(5) = 60\\) to solve for \\(k\\).',
                    solution: '\\(60 = 20 + 70e^{-5k}\\), so \\(e^{-5k} = 40/70 = 4/7\\), giving \\(k = -\\ln(4/7)/5 \\approx 0.1120\\). At \\(t = 10\\): \\(T(10) = 20 + 70e^{-10k} = 20 + 70(4/7)^2 = 20 + 70 \\cdot 16/49 \\approx 42.9\\)\u00B0C.'
                },
                {
                    question: 'A tank initially contains 100 liters of pure water. Brine with 3 g/L of salt flows in at 5 L/min, and well-mixed solution drains out at 5 L/min. Write the ODE for the amount of salt \\(A(t)\\) and find \\(A(t)\\).',
                    hint: 'Since inflow rate = outflow rate, the volume stays at 100 L. Rate in = 5 \\(\\cdot\\) 3 = 15 g/min. Rate out = 5 \\(\\cdot\\) \\(A/100\\) g/min.',
                    solution: '\\(dA/dt = 15 - A/20\\). This is a linear first-order ODE. Equilibrium: \\(A = 300\\) g. General solution: \\(A(t) = 300 + Ce^{-t/20}\\). With \\(A(0) = 0\\): \\(C = -300\\). So \\(A(t) = 300(1 - e^{-t/20})\\). The salt level exponentially approaches 300 g (= 3 g/L \\(\\times\\) 100 L).'
                },
                {
                    question: 'The logistic equation \\(dP/dt = rP(1 - P/K)\\) has an inflection point (maximum growth rate) at \\(P = K/2\\). Prove this by computing \\(d^2P/dt^2\\) and setting it to zero.',
                    hint: 'Differentiate \\(dP/dt = rP - rP^2/K\\) with respect to \\(t\\), using the chain rule: \\(d^2P/dt^2 = (dP/dt) \\cdot d/dP[rP(1-P/K)]\\).',
                    solution: 'Let \\(f(P) = rP(1 - P/K)\\). Then \\(d^2P/dt^2 = f\'(P) \\cdot f(P)\\). We have \\(f\'(P) = r(1 - 2P/K)\\). Setting \\(d^2P/dt^2 = 0\\) requires \\(f\'(P) = 0\\) or \\(f(P) = 0\\). The non-trivial root of \\(f\'(P) = 0\\) gives \\(P = K/2\\). At this point, the growth rate \\(dP/dt = r(K/2)(1/2) = rK/4\\) is at its maximum.'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge to Chapter 1
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Looking Ahead',
            content: `
<h2>Looking Ahead</h2>

<p>This chapter introduced differential equations as the mathematical language of change. We saw how they arise naturally in population dynamics, physics, and engineering. We classified ODEs by order, linearity, and autonomy, and we saw how direction fields and Euler's method let us understand and approximate solutions even when closed-form answers are unavailable.</p>

<h3>Summary of Key Concepts</h3>

<table style="width:100%;border-collapse:collapse;margin:1em 0;">
    <tr style="border-bottom:2px solid #30363d;">
        <td style="padding:8px;font-weight:bold;">Concept</td>
        <td style="padding:8px;font-weight:bold;">Description</td>
    </tr>
    <tr style="border-bottom:1px solid #21262d;">
        <td style="padding:8px;">ODE</td>
        <td style="padding:8px;">Equation relating a function and its derivatives (one independent variable)</td>
    </tr>
    <tr style="border-bottom:1px solid #21262d;">
        <td style="padding:8px;">Order</td>
        <td style="padding:8px;">Highest derivative present</td>
    </tr>
    <tr style="border-bottom:1px solid #21262d;">
        <td style="padding:8px;">Linear vs. Nonlinear</td>
        <td style="padding:8px;">Whether \\(y\\) and its derivatives appear linearly</td>
    </tr>
    <tr style="border-bottom:1px solid #21262d;">
        <td style="padding:8px;">Autonomous</td>
        <td style="padding:8px;">Independent variable \\(t\\) does not appear explicitly</td>
    </tr>
    <tr style="border-bottom:1px solid #21262d;">
        <td style="padding:8px;">Direction field</td>
        <td style="padding:8px;">Visual map of slopes; solution curves follow the field</td>
    </tr>
    <tr style="border-bottom:1px solid #21262d;">
        <td style="padding:8px;">Euler's method</td>
        <td style="padding:8px;">Simplest numerical solver; \\(y_{n+1} = y_n + h f(t_n, y_n)\\)</td>
    </tr>
    <tr style="border-bottom:1px solid #21262d;">
        <td style="padding:8px;">IVP</td>
        <td style="padding:8px;">ODE + initial conditions; determines a unique solution</td>
    </tr>
    <tr style="border-bottom:1px solid #21262d;">
        <td style="padding:8px;">Modeling</td>
        <td style="padding:8px;">rate of change = rate in - rate out</td>
    </tr>
</table>

<div class="env-block remark">
    <div class="env-title">What Comes Next</div>
    <div class="env-body">
        <p>In <strong>Chapter 1</strong>, we develop systematic methods for solving first-order ODEs: separable equations, integrating factors for linear equations, and exact equations. These techniques turn the qualitative understanding from direction fields into precise analytical solutions.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Match each ODE with its physical context: (a) \\(y\' = -0.1y\\); (b) \\(my\'\' = -ky\\); (c) \\(y\' = ry(1 - y/K)\\); (d) \\(y\' = -k(y - 20)\\).',
                    hint: 'Think about what quantity each equation is modeling and what the terms represent.',
                    solution: '(a) Radioactive decay or any exponential decay process. (b) A mass-spring system (simple harmonic oscillator). (c) Population growth with a carrying capacity (logistic growth). (d) Newton\'s law of cooling with ambient temperature 20.'
                }
            ]
        }
    ]
});
