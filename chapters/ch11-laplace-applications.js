window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch11',
    number: 11,
    title: 'Applications of Laplace Transforms',
    subtitle: 'Discontinuous forcing, impulses, and convolution',
    sections: [

        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why Apply the Laplace Transform?</h2>

<div class="env-block intuition">
    <div class="env-title">The Engineer's Secret Weapon</div>
    <div class="env-body">
        <p>An electrical engineer designs a circuit filter. A mechanical engineer studies vibrations in a bridge. A control engineer stabilizes a rocket. All three face the same mathematical challenge: a linear ODE with a complicated forcing function, possibly discontinuous or impulsive. Classical methods (undetermined coefficients, variation of parameters) struggle. The Laplace transform handles all of these with algebraic elegance.</p>
    </div>
</div>

<p>In Chapter 10 we built the Laplace transform as a tool: \\(\\mathcal{L}\\{f(t)\\}(s) = \\int_0^\\infty e^{-st} f(t)\\,dt\\). We learned the basic table entries and the key theorems. Now we put the transform to work on problems where it genuinely shines.</p>

<h3>Three Scenarios Where Laplace Dominates</h3>

<p><strong>Discontinuous forcing.</strong> Suppose a machine is switched on at time \\(t = 3\\). The forcing function is zero for \\(t < 3\\) and nonzero afterward. The Heaviside step function \\(u_c(t) = u(t-c)\\) describes this cleanly, and the Laplace transform handles it with the second shifting theorem \\(\\mathcal{L}\\{u_c(t)f(t-c)\\} = e^{-cs}F(s)\\).</p>

<p><strong>Impulse forcing.</strong> A hammer strikes a beam. An electrical spike hits a circuit. The forcing is enormous for an infinitesimally short time. The Dirac delta \\(\\delta(t-c)\\) models this, and \\(\\mathcal{L}\\{\\delta(t-c)\\} = e^{-cs}\\) is remarkably simple.</p>

<p><strong>Convolution integrals.</strong> The output of a linear system is always a convolution of the input with the system's impulse response. The Laplace transform converts convolution to multiplication: \\(\\mathcal{L}\\{f * g\\} = F(s) \\cdot G(s)\\). This is the deepest theorem in the chapter.</p>

<h3>The Standard Setup</h3>

<p>Consider the general second-order IVP with forcing \\(g(t)\\):</p>
\\[
ay'' + by' + cy = g(t), \\quad y(0) = y_0,\\; y'(0) = y_1.
\\]
<p>Applying \\(\\mathcal{L}\\{\\cdot\\}\\) to both sides and using the derivative rules:</p>
\\[
(as^2 + bs + c)Y(s) = G(s) + a(sy_0 + y_1) + by_0.
\\]
<p>Solving for \\(Y(s)\\) and inverting gives the complete solution, initial conditions included, in one algebraic step. No homogeneous/particular decomposition needed.</p>

<div class="env-block definition">
    <div class="env-title">Definition 11.1 (Transfer Function)</div>
    <div class="env-body">
        <p>For a linear ODE \\(ay'' + by' + cy = g(t)\\) with zero initial conditions, the <strong>transfer function</strong> is</p>
        \\[H(s) = \\frac{1}{as^2 + bs + c} = \\frac{Y(s)}{G(s)}.\\]
        <p>It depends only on the system, not the input. The output transform is always \\(Y(s) = H(s)G(s)\\).</p>
    </div>
</div>

<p>This chapter develops each application in depth, building to the convolution theorem that unifies them all.</p>
`,
            visualizations: [],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Discontinuous Forcing
        // ================================================================
        {
            id: 'sec-discontinuous',
            title: 'Discontinuous Forcing',
            content: `
<h2>Discontinuous Forcing</h2>

<div class="env-block intuition">
    <div class="env-title">Switches and Step Functions</div>
    <div class="env-body">
        <p>Real systems are switched on and off. A heater activates at \\(t = 2\\). A voltage source is applied at \\(t = 5\\) and removed at \\(t = 8\\). These "piecewise constant" forcings are discontinuous, yet the Laplace transform handles them cleanly via the <strong>unit step function</strong> and the <strong>second shifting theorem</strong>.</p>
    </div>
</div>

<h3>The Heaviside Step Function</h3>

<div class="env-block definition">
    <div class="env-title">Definition 11.2 (Unit Step Function)</div>
    <div class="env-body">
        <p>The <strong>unit step function</strong> (Heaviside function) centered at \\(c \\geq 0\\) is</p>
        \\[u_c(t) = u(t-c) = \\begin{cases} 0 & t < c \\\\ 1 & t \\geq c. \\end{cases}\\]
        <p>Its Laplace transform is \\(\\mathcal{L}\\{u_c(t)\\} = \\dfrac{e^{-cs}}{s}\\) for \\(s > 0\\).</p>
    </div>
</div>

<p>Any piecewise function can be written in terms of step functions. The key identity is:</p>
\\[
f(t) = \\begin{cases} g(t) & 0 \\leq t < c \\\\ h(t) & t \\geq c \\end{cases}
\\;=\\; g(t) + u_c(t)\\bigl[h(t) - g(t)\\bigr].
\\]

<h3>The Second Shifting Theorem</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.1 (Second Shifting Theorem)</div>
    <div class="env-body">
        <p>If \\(\\mathcal{L}\\{f(t)\\} = F(s)\\), then</p>
        \\[\\mathcal{L}\\{u_c(t)\\,f(t-c)\\} = e^{-cs}F(s).\\]
        <p>Equivalently, a delay of \\(c\\) in the time domain corresponds to multiplication by \\(e^{-cs}\\) in the \\(s\\)-domain.</p>
    </div>
</div>

<p><strong>Proof sketch.</strong> Substitute \\(\\tau = t - c\\):</p>
\\[
\\int_0^\\infty e^{-st}u_c(t)f(t-c)\\,dt = \\int_c^\\infty e^{-st}f(t-c)\\,dt = e^{-cs}\\int_0^\\infty e^{-s\\tau}f(\\tau)\\,d\\tau = e^{-cs}F(s). \\quad \\square
\\]

<h3>Worked Example: Switch-On Forcing</h3>

<div class="env-block example">
    <div class="env-title">Example 11.1</div>
    <div class="env-body">
        <p>Solve \\(y'' + 4y = u_2(t),\\; y(0) = 0,\\; y'(0) = 0\\).</p>
        <p><strong>Transform.</strong> \\((s^2+4)Y = e^{-2s}/s\\), so \\(Y(s) = \\dfrac{e^{-2s}}{s(s^2+4)}\\).</p>
        <p><strong>Partial fractions (without the exponential).</strong> \\(\\dfrac{1}{s(s^2+4)} = \\dfrac{1/4}{s} - \\dfrac{s/4}{s^2+4}\\), so \\[\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s(s^2+4)}\\right\\} = \\tfrac{1}{4}(1 - \\cos 2t).\\]</p>
        <p><strong>Apply the shift.</strong> \\(y(t) = u_2(t)\\cdot\\tfrac{1}{4}(1 - \\cos 2(t-2))\\).</p>
        <p>The system is at rest until \\(t = 2\\), then begins oscillating.</p>
    </div>
</div>

<h3>Building Rectangular Pulses</h3>

<p>A pulse active on \\([a, b)\\) is \\(u_a(t) - u_b(t)\\). Its transform is \\((e^{-as} - e^{-bs})/s\\). Combining pulses lets us model square waves, sawtooth waves, and any piecewise forcing.</p>

<div class="viz-placeholder" data-viz="viz-step-response"></div>
`,
            visualizations: [
                {
                    id: 'viz-step-response',
                    title: 'System Response to Step Input',
                    description: 'Animates y\u2033 + 2\u03b6\u03c9y\u2032 + \u03c9\u00b2y = u_c(t). Drag the step-onset slider to change c. Adjust \u03b6 (damping) and \u03c9 (natural frequency) to see underdamped, critically damped, and overdamped responses.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 320, originX: 60, originY: 260, scale: 48 });
                        var zeta = 0.3, omega = 1.5, c = 1.0;
                        VizEngine.createSlider(controls, 'c (step onset)', 0, 4, c, 0.1, function(v) { c = v; });
                        VizEngine.createSlider(controls, '\u03b6 (damping)', 0, 2, zeta, 0.05, function(v) { zeta = v; });
                        VizEngine.createSlider(controls, '\u03c9\u2099 (frequency)', 0.5, 4, omega, 0.1, function(v) { omega = v; });

                        // Numerical solution via RK4
                        function solveStepResponse(zeta, omega, c, tMax, dt) {
                            var pts = [];
                            var y = 0, yp = 0, t = 0;
                            while (t <= tMax) {
                                pts.push([t, y]);
                                var step = function(y, yp, t) {
                                    var f = (t >= c ? 1 : 0);
                                    return f - 2*zeta*omega*yp - omega*omega*y;
                                };
                                // RK4
                                var k1y = yp, k1v = step(y, yp, t);
                                var k2y = yp + 0.5*dt*k1v, k2v = step(y+0.5*dt*k1y, yp+0.5*dt*k1v, t+0.5*dt);
                                var k3y = yp + 0.5*dt*k2v, k3v = step(y+0.5*dt*k2y, yp+0.5*dt*k2v, t+0.5*dt);
                                var k4y = yp + dt*k3v, k4v = step(y+dt*k3y, yp+dt*k3v, t+dt);
                                y  += dt*(k1y + 2*k2y + 2*k3y + k4y)/6;
                                yp += dt*(k1v + 2*k2v + 2*k3v + k4v)/6;
                                t  += dt;
                            }
                            return pts;
                        }

                        viz.animate(function(ts) {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var tMax = (viz.width - viz.originX) / viz.scale;
                            var pts = solveStepResponse(zeta, omega, c, tMax, 0.01);

                            // Draw steady-state reference line
                            var ss = (omega > 0) ? 1.0/(omega*omega) : 0;
                            viz.drawSegment(0, ss, tMax, ss, viz.colors.text + '55', 1, true);

                            // Shade input (step function)
                            var ctx = viz.ctx;
                            var [sxc] = viz.toScreen(c, 0);
                            var [sx0, sy0] = viz.toScreen(0, 0);
                            ctx.fillStyle = viz.colors.teal + '18';
                            ctx.fillRect(sxc, 0, viz.width - sxc, viz.height);

                            // Draw step function (input)
                            viz.drawSegment(0, 0, c, 0, viz.colors.teal, 2);
                            viz.drawSegment(c, 1, tMax, 1, viz.colors.teal, 2);
                            var [sxc2, syc] = viz.toScreen(c, 0);
                            var [, syc1] = viz.toScreen(c, 1);
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2; ctx.setLineDash([3,3]);
                            ctx.beginPath(); ctx.moveTo(sxc2, syc); ctx.lineTo(sxc2, syc1); ctx.stroke(); ctx.setLineDash([]);

                            // Draw response curve
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5; ctx.beginPath();
                            var started = false;
                            pts.forEach(function(p) {
                                var [sx, sy] = viz.toScreen(p[0], p[1]);
                                if (!started) { ctx.moveTo(sx, sy); started = true; } else { ctx.lineTo(sx, sy); }
                            });
                            ctx.stroke();

                            // Animated dot
                            var period = 4000;
                            var tCur = ((ts % period) / period) * tMax;
                            var idx = Math.min(Math.round(tCur / 0.01), pts.length - 1);
                            if (idx >= 0) {
                                viz.drawPoint(pts[idx][0], pts[idx][1], viz.colors.orange, null, 5);
                            }

                            // Labels
                            viz.screenText('y(t) response', viz.width * 0.65, 18, viz.colors.blue, 11);
                            viz.screenText('u_c(t) input', viz.width * 0.65, 32, viz.colors.teal, 11);
                            viz.screenText('\u03b6=' + zeta.toFixed(2) + '  \u03c9\u2099=' + omega.toFixed(1) + '  c=' + c.toFixed(1), viz.width/2, viz.height - 8, viz.colors.text, 10);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use the Laplace transform to solve \\(y\' + 2y = u_3(t)\\) with \\(y(0) = 0\\). Write the answer using the Heaviside function.',
                    hint: 'Transform both sides: \\((s+2)Y = e^{-3s}/s\\). Use partial fractions on \\(1/(s(s+2))\\) and then apply the second shifting theorem.',
                    solution: '\\(Y(s) = \\dfrac{e^{-3s}}{s(s+2)} = e^{-3s}\\!\\left(\\dfrac{1/2}{s} - \\dfrac{1/2}{s+2}\\right)\\). Inverting: \\(y(t) = \\tfrac{1}{2}u_3(t)\\bigl(1 - e^{-2(t-3)}\\bigr)\\). The system is at rest until \\(t = 3\\), then rises exponentially to the steady state \\(y = 1/2\\).'
                },
                {
                    question: 'A forcing function is \\(g(t) = 1\\) for \\(2 \\leq t < 5\\) and \\(0\\) otherwise. Write \\(g\\) using step functions and find \\(\\mathcal{L}\\{g(t)\\}\\).',
                    hint: 'A rectangular pulse on \\([a,b)\\) is \\(u_a(t) - u_b(t)\\).',
                    solution: '\\(g(t) = u_2(t) - u_5(t)\\). Its transform is \\(\\mathcal{L}\\{g\\} = (e^{-2s} - e^{-5s})/s\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Impulse Forcing
        // ================================================================
        {
            id: 'sec-impulse',
            title: 'Impulse Forcing',
            content: `
<h2>Impulse Forcing</h2>

<div class="env-block intuition">
    <div class="env-title">Hitting Something Very Hard, Very Fast</div>
    <div class="env-body">
        <p>A bat strikes a baseball in roughly 1 millisecond, yet imparts enough force to accelerate the ball to 100 mph. A surge protector absorbs a voltage spike in microseconds. In both cases the forcing is enormous over a tiny interval. As the interval shrinks to zero while keeping the total impulse (the integral) constant, we arrive at the <strong>Dirac delta function</strong>.</p>
    </div>
</div>

<h3>The Dirac Delta</h3>

<div class="env-block definition">
    <div class="env-title">Definition 11.3 (Dirac Delta)</div>
    <div class="env-body">
        <p>The <strong>Dirac delta</strong> \\(\\delta(t-c)\\) is defined by the limiting process: for each \\(\\epsilon > 0\\), consider the "spike" function</p>
        \\[d_\\epsilon(t) = \\frac{1}{2\\epsilon}\\mathbf{1}_{[c-\\epsilon,c+\\epsilon]}(t).\\]
        <p>Then \\(\\delta(t-c) = \\lim_{\\epsilon \\to 0} d_\\epsilon(t)\\) in the distributional sense, with the defining property:</p>
        \\[\\int_{-\\infty}^{\\infty} \\delta(t-c)\\,f(t)\\,dt = f(c)\\]
        <p>for every continuous \\(f\\). In particular, \\(\\int_{-\\infty}^{\\infty} \\delta(t-c)\\,dt = 1\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.2 (Laplace Transform of the Delta)</div>
    <div class="env-body">
        <p>For \\(c \\geq 0\\):</p>
        \\[\\mathcal{L}\\{\\delta(t-c)\\} = e^{-cs}.\\]
        <p>In particular, \\(\\mathcal{L}\\{\\delta(t)\\} = 1\\).</p>
    </div>
</div>

<p><strong>Proof.</strong> By the sifting property: \\(\\int_0^\\infty e^{-st}\\delta(t-c)\\,dt = e^{-sc}\\). \\(\\square\\)</p>

<h3>The Impulse Response</h3>

<div class="env-block definition">
    <div class="env-title">Definition 11.4 (Impulse Response)</div>
    <div class="env-body">
        <p>The <strong>impulse response</strong> \\(h(t)\\) of a linear system \\(L[y] = g\\) is the solution when \\(g(t) = \\delta(t)\\) and all initial conditions are zero. It satisfies \\(\\mathcal{L}\\{h\\} = H(s)\\), the transfer function.</p>
    </div>
</div>

<p>The impulse response completely characterizes the system: once you know \\(h(t)\\), the response to any input \\(g(t)\\) is the convolution \\(y(t) = (h * g)(t)\\) (Section 4).</p>

<h3>Worked Example: Strike at t = 0</h3>

<div class="env-block example">
    <div class="env-title">Example 11.2</div>
    <div class="env-body">
        <p>Solve \\(y'' + 2y' + 5y = \\delta(t)\\) with \\(y(0) = 0,\\; y'(0) = 0\\).</p>
        <p><strong>Transform.</strong> \\((s^2 + 2s + 5)Y = 1\\), so \\(Y(s) = \\dfrac{1}{(s+1)^2 + 4}\\).</p>
        <p><strong>Invert.</strong> \\(y(t) = \\tfrac{1}{2}e^{-t}\\sin 2t \\cdot u(t)\\).</p>
        <p>This is the impulse response for this system: the system begins oscillating from rest immediately after the impulse.</p>
    </div>
</div>

<h3>Comparison: Step vs. Impulse</h3>

<p>Note that \\(\\dfrac{d}{dt}u(t) = \\delta(t)\\) in the distributional sense. Correspondingly, the impulse response \\(h(t)\\) is the derivative of the step response (when initial conditions are zero). This is a useful check.</p>

<div class="viz-placeholder" data-viz="viz-impulse-response"></div>
`,
            visualizations: [
                {
                    id: 'viz-impulse-response',
                    title: 'System Response to Impulse Input',
                    description: 'Solve y\u2033 + 2\u03b6\u03c9y\u2032 + \u03c9\u00b2y = \u03b4(t\u2212c) numerically by replacing \u03b4 with a narrow Gaussian spike. Adjust damping and the impulse time c. The spike is shown in orange, the response in blue.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 300, originX: 60, originY: 230, scale: 48 });
                        var zeta = 0.2, omega = 2.0, c = 0.5;
                        VizEngine.createSlider(controls, 'c (impulse time)', 0, 3, c, 0.1, function(v) { c = v; });
                        VizEngine.createSlider(controls, '\u03b6 (damping)', 0, 2, zeta, 0.05, function(v) { zeta = v; });
                        VizEngine.createSlider(controls, '\u03c9\u2099', 0.5, 5, omega, 0.1, function(v) { omega = v; });

                        var eps = 0.05; // spike half-width

                        function impulseApprox(t, c) {
                            // Narrow Gaussian approximation to delta
                            var s = eps;
                            return (1.0/(s*Math.sqrt(2*Math.PI)))*Math.exp(-0.5*((t-c)/s)*((t-c)/s));
                        }

                        function solve(zeta, omega, c, tMax, dt) {
                            var pts = [], y = 0, yp = 0, t = 0;
                            while (t <= tMax) {
                                pts.push([t, y]);
                                var step = function(y, yp, t) {
                                    return impulseApprox(t, c) - 2*zeta*omega*yp - omega*omega*y;
                                };
                                var k1y = yp, k1v = step(y,yp,t);
                                var k2y = yp+0.5*dt*k1v, k2v = step(y+0.5*dt*k1y, yp+0.5*dt*k1v, t+0.5*dt);
                                var k3y = yp+0.5*dt*k2v, k3v = step(y+0.5*dt*k2y, yp+0.5*dt*k2v, t+0.5*dt);
                                var k4y = yp+dt*k3v,     k4v = step(y+dt*k3y,     yp+dt*k3v,     t+dt);
                                y  += dt*(k1y+2*k2y+2*k3y+k4y)/6;
                                yp += dt*(k1v+2*k2v+2*k3v+k4v)/6;
                                t  += dt;
                            }
                            return pts;
                        }

                        viz.animate(function(ts) {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var tMax = (viz.width - viz.originX) / viz.scale;
                            var dt = 0.005;
                            var pts = solve(zeta, omega, c, tMax, dt);

                            // Draw spike schematic (scaled for visibility)
                            var ctx = viz.ctx;
                            var spikeH = 0.8; // visual height in math coords
                            var [sxc, syc] = viz.toScreen(c, 0);
                            var [, sy_top] = viz.toScreen(c, spikeH);
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            ctx.moveTo(sxc, syc); ctx.lineTo(sxc, sy_top); ctx.stroke();
                            // Arrow head
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath();
                            ctx.moveTo(sxc, sy_top - 10);
                            ctx.lineTo(sxc - 5, sy_top + 2);
                            ctx.lineTo(sxc + 5, sy_top + 2);
                            ctx.closePath(); ctx.fill();
                            viz.screenText('\u03b4(t\u2212' + c.toFixed(1) + ')', sxc + 12, sy_top - 4, viz.colors.orange, 11);

                            // Draw response
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5; ctx.beginPath();
                            var started = false;
                            pts.forEach(function(p) {
                                var [sx, sy] = viz.toScreen(p[0], p[1]);
                                if (!started) { ctx.moveTo(sx, sy); started = true; } else { ctx.lineTo(sx, sy); }
                            });
                            ctx.stroke();

                            // Animated dot
                            var tCur = ((ts % 3500) / 3500) * tMax;
                            var idx = Math.min(Math.round(tCur / dt), pts.length - 1);
                            if (idx >= 0) viz.drawPoint(pts[idx][0], pts[idx][1], viz.colors.green, null, 5);

                            viz.screenText('\u03b6=' + zeta.toFixed(2) + '  \u03c9\u2099=' + omega.toFixed(1), viz.width/2, viz.height - 8, viz.colors.text, 10);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(y\'\' + 4y = \\delta(t - \\pi)\\) with \\(y(0) = 0,\\; y\'(0) = 0\\).',
                    hint: 'Transform: \\((s^2+4)Y = e^{-\\pi s}\\). The inverse of \\(\\frac{e^{-\\pi s}}{s^2+4}\\) uses the second shifting theorem with \\(\\mathcal{L}^{-1}\\{1/(s^2+4)\\} = \\sin(2t)/2\\).',
                    solution: '\\(Y(s) = \\frac{e^{-\\pi s}}{s^2+4}\\). So \\(y(t) = u_\\pi(t)\\cdot\\frac{1}{2}\\sin(2(t-\\pi)) = -\\frac{1}{2}u_\\pi(t)\\sin(2t)\\). The system is at rest until \\(t = \\pi\\), then oscillates with amplitude \\(1/2\\).'
                },
                {
                    question: 'A unit impulse strikes the system \\(y\'\' + 6y\' + 9y = \\delta(t)\\) at \\(t = 0\\). Find the impulse response \\(h(t)\\).',
                    hint: 'The characteristic polynomial is \\((s+3)^2\\), a repeated root. The transform is \\(Y = 1/(s+3)^2\\).',
                    solution: '\\(Y(s) = 1/(s+3)^2\\). Inverting: \\(h(t) = t e^{-3t}\\) for \\(t \\geq 0\\). This is a critically damped system; the response rises briefly then decays without oscillation.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Convolution
        // ================================================================
        {
            id: 'sec-convolution',
            title: 'Convolution',
            content: `
<h2>Convolution</h2>

<div class="env-block intuition">
    <div class="env-title">Sliding, Flipping, Multiplying, Integrating</div>
    <div class="env-body">
        <p>Suppose you want to know the output of a system with impulse response \\(h\\) when driven by input \\(f\\). Think of \\(f\\) as a sequence of infinitesimal impulses. Each impulse at time \\(\\tau\\) with strength \\(f(\\tau)\\,d\\tau\\) produces a scaled, delayed copy of \\(h\\): namely \\(f(\\tau)h(t-\\tau)\\,d\\tau\\). The total response is the integral over all such contributions. That integral is the convolution.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 11.5 (Convolution)</div>
    <div class="env-body">
        <p>For functions \\(f, g : [0, \\infty) \\to \\mathbb{R}\\), their <strong>convolution</strong> is</p>
        \\[(f * g)(t) = \\int_0^t f(\\tau)\\,g(t-\\tau)\\,d\\tau.\\]
        <p>This is the one-sided convolution appropriate for causal systems (where \\(f(t) = g(t) = 0\\) for \\(t < 0\\)).</p>
    </div>
</div>

<h3>Basic Properties</h3>

<p>Convolution is <strong>commutative</strong>: \\(f * g = g * f\\) (substitute \\(u = t - \\tau\\)). It is also <strong>associative</strong> and <strong>distributes</strong> over addition. The delta function is the convolution identity: \\(f * \\delta = f\\).</p>

<h3>The Convolution Theorem</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.3 (Convolution Theorem)</div>
    <div class="env-body">
        <p>If \\(\\mathcal{L}\\{f\\} = F(s)\\) and \\(\\mathcal{L}\\{g\\} = G(s)\\), then</p>
        \\[\\mathcal{L}\\{f * g\\} = F(s)\\,G(s).\\]
        <p>Equivalently, \\(\\mathcal{L}^{-1}\\{F(s)G(s)\\} = (f * g)(t) = \\displaystyle\\int_0^t f(\\tau)g(t-\\tau)\\,d\\tau\\).</p>
    </div>
</div>

<p><strong>Proof sketch.</strong> Write the Laplace integral and interchange order of integration (Fubini):</p>
\\[
\\mathcal{L}\\{f*g\\} = \\int_0^\\infty e^{-st}\\int_0^t f(\\tau)g(t-\\tau)\\,d\\tau\\,dt
= \\int_0^\\infty f(\\tau)e^{-s\\tau}\\int_\\tau^\\infty e^{-s(t-\\tau)}g(t-\\tau)\\,dt\\,d\\tau = F(s)G(s).\\quad\\square
\\]

<h3>Why This is Powerful</h3>

<p>The convolution theorem turns hard integral problems into easy algebra. Whenever you see a product \\(F(s)G(s)\\) in the \\(s\\)-domain, its inverse transform is a convolution. This often avoids painful partial fractions.</p>

<div class="env-block example">
    <div class="env-title">Example 11.3</div>
    <div class="env-body">
        <p>Find \\(\\mathcal{L}^{-1}\\!\\left\\{\\dfrac{1}{s^2(s^2+1)}\\right\\}\\).</p>
        <p>Write \\(F(s) = 1/s^2\\) and \\(G(s) = 1/(s^2+1)\\), so \\(f(t) = t\\) and \\(g(t) = \\sin t\\). Then</p>
        \\[(f*g)(t) = \\int_0^t \\tau \\sin(t-\\tau)\\,d\\tau = \\int_0^t \\tau \\sin(t-\\tau)\\,d\\tau = t - \\sin t.\\]
        <p>(Integrate by parts or use the formula for \\(\\int \\tau \\sin(a - \\tau)\\,d\\tau\\).)</p>
    </div>
</div>

<h3>Convolution as System Output</h3>

<p>For the ODE \\(ay''+by'+cy = g(t)\\) with zero initial conditions, the output is</p>
\\[y(t) = (h * g)(t) = \\int_0^t h(\\tau)\\,g(t-\\tau)\\,d\\tau,\\]
<p>where \\(h = \\mathcal{L}^{-1}\\{H(s)\\}\\) is the impulse response. This is the fundamental input-output representation of any linear system.</p>

<div class="viz-placeholder" data-viz="viz-convolution-animation"></div>
`,
            visualizations: [
                {
                    id: 'viz-convolution-animation',
                    title: 'Convolution: Flip, Shift, Multiply, Integrate',
                    description: 'Animates the four steps of computing (f*g)(t). The orange curve is g(\u03c4), the blue curve is f(t\u2212\u03c4) (flipped and shifted by t). The green shaded area is the product; its area is (f*g)(t). The result builds up in the lower panel.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 400, originX: 60, originY: 170, scale: 42 });
                        var paused = false;
                        var tVal = 0;
                        var funcF = 'exp', funcG = 'rect';

                        var btnRow = document.createElement('div');
                        btnRow.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px;';
                        controls.appendChild(btnRow);

                        VizEngine.createButton(btnRow, 'f: e^{-t}', function() { funcF = 'exp'; });
                        VizEngine.createButton(btnRow, 'f: sin(t)', function() { funcF = 'sin'; });
                        VizEngine.createButton(btnRow, 'g: rect', function() { funcG = 'rect'; });
                        VizEngine.createButton(btnRow, 'g: triangle', function() { funcG = 'tri'; });
                        VizEngine.createButton(btnRow, paused ? 'Play' : 'Pause', function(e) {
                            paused = !paused;
                            e.target.textContent = paused ? 'Play' : 'Pause';
                        });

                        var tMax = 6, lastTs = null;

                        function fFunc(tau) {
                            if (funcF === 'exp') return Math.exp(-tau) * (tau >= 0 ? 1 : 0);
                            if (funcF === 'sin') return Math.sin(tau) * (tau >= 0 && tau <= Math.PI * 1.5 ? 1 : 0);
                            return 0;
                        }
                        function gFunc(tau) {
                            if (funcG === 'rect') return (tau >= 0 && tau <= 1.5) ? 0.8 : 0;
                            if (funcG === 'tri') return (tau >= 0 && tau <= 2) ? 0.6*Math.min(tau, 2-tau) : 0;
                            return 0;
                        }

                        // Compute convolution at t
                        function conv(t) {
                            var sum = 0, dtau = 0.02;
                            for (var tau = 0; tau <= t; tau += dtau) {
                                sum += fFunc(t - tau) * gFunc(tau) * dtau;
                            }
                            return sum;
                        }

                        // Precompute result curve
                        var resultPts = [];
                        var N = 120;
                        for (var i = 0; i <= N; i++) {
                            var tt = i / N * tMax;
                            resultPts.push([tt, conv(tt)]);
                        }

                        // Result panel origin
                        var resOriginY = 340;

                        viz.animate(function(ts) {
                            if (!paused) {
                                if (lastTs === null) lastTs = ts;
                                tVal = ((ts / 4000) % 1) * tMax;
                            }
                            lastTs = ts;

                            viz.clear();
                            var ctx = viz.ctx;

                            // --- Top panel: overlap ---
                            viz.drawGrid(1);
                            viz.drawAxes();
                            viz.screenText('\u03c4', viz.width - 20, viz.originY - 6, viz.colors.text, 11);

                            var tauMax = (viz.width - viz.originX) / viz.scale;

                            // Draw g(tau) in orange
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2; ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 200; i++) {
                                var tau = i / 200 * tauMax;
                                var y = gFunc(tau);
                                var [sx, sy] = viz.toScreen(tau, y);
                                if (!started) { ctx.moveTo(sx, sy); started = true; } else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke();

                            // Draw f(t-tau) in blue (flipped and shifted)
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2; ctx.beginPath();
                            started = false;
                            for (var i = 0; i <= 200; i++) {
                                var tau = i / 200 * tauMax;
                                var y = fFunc(tVal - tau);
                                var [sx, sy] = viz.toScreen(tau, y);
                                if (!started) { ctx.moveTo(sx, sy); started = true; } else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke();

                            // Shade product (green)
                            ctx.fillStyle = viz.colors.green + '40';
                            ctx.beginPath();
                            var [sx0, sy0_axis] = viz.toScreen(0, 0);
                            ctx.moveTo(sx0, sy0_axis);
                            for (var i = 0; i <= 200; i++) {
                                var tau = i / 200 * tauMax;
                                var prod = fFunc(tVal - tau) * gFunc(tau);
                                if (tau > tVal) prod = 0;
                                var [sx, sy] = viz.toScreen(tau, prod);
                                ctx.lineTo(sx, sy);
                            }
                            var [sxEnd] = viz.toScreen(tauMax, 0);
                            ctx.lineTo(sxEnd, sy0_axis); ctx.closePath(); ctx.fill();

                            // Labels
                            viz.screenText('g(\u03c4)', 10 + viz.originX + 1.8*viz.scale, viz.originY - 0.8*viz.scale, viz.colors.orange, 11, 'left');
                            viz.screenText('f(t\u2212\u03c4)', 10 + viz.originX + 0.5*viz.scale, viz.originY - 1.1*viz.scale, viz.colors.blue, 11, 'left');
                            viz.screenText('product', 10 + viz.originX + 2.5*viz.scale, viz.originY - 0.35*viz.scale, viz.colors.green, 11, 'left');
                            viz.screenText('t = ' + tVal.toFixed(2), viz.width - 10, 10, viz.colors.white, 12, 'right', 'top');

                            // Vertical line at t
                            var [stx] = viz.toScreen(tVal, 0);
                            ctx.strokeStyle = viz.colors.white + '66'; ctx.lineWidth = 1; ctx.setLineDash([4,3]);
                            ctx.beginPath(); ctx.moveTo(stx, 0); ctx.lineTo(stx, viz.originY); ctx.stroke(); ctx.setLineDash([]);

                            // --- Bottom panel: result curve ---
                            var resScale = 42;
                            ctx.fillStyle = viz.colors.bg;
                            ctx.fillRect(0, resOriginY - 60, viz.width, 70);
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(viz.originX, resOriginY); ctx.lineTo(viz.width - 10, resOriginY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(viz.originX, resOriginY - 55); ctx.lineTo(viz.originX, resOriginY + 5); ctx.stroke();
                            viz.screenText('(f\u2217g)(t)', viz.width - 12, resOriginY - 50, viz.colors.purple, 11, 'right');

                            ctx.strokeStyle = viz.colors.purple; ctx.lineWidth = 2; ctx.beginPath();
                            started = false;
                            for (var i = 0; i <= N; i++) {
                                if (resultPts[i][0] > tVal + 0.05) break;
                                var px = viz.originX + resultPts[i][0] / tMax * (viz.width - viz.originX - 10);
                                var py = resOriginY - Math.min(resultPts[i][1] * 30, 50);
                                if (!started) { ctx.moveTo(px, py); started = true; } else { ctx.lineTo(px, py); }
                            }
                            ctx.stroke();

                            // Current dot on result
                            var curIdx = Math.min(Math.round(tVal / tMax * N), N);
                            if (curIdx >= 0 && curIdx <= N) {
                                var px = viz.originX + resultPts[curIdx][0] / tMax * (viz.width - viz.originX - 10);
                                var py = resOriginY - Math.min(resultPts[curIdx][1] * 30, 50);
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI*2); ctx.fill();
                            }
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use the convolution theorem to find \\(\\mathcal{L}^{-1}\\!\\left\\{\\dfrac{1}{(s+1)(s+3)}\\right\\}\\). Verify by partial fractions.',
                    hint: 'Write as \\(F(s) = 1/(s+1)\\) and \\(G(s) = 1/(s+3)\\), so \\(f(t) = e^{-t}\\) and \\(g(t) = e^{-3t}\\). Compute \\(\\int_0^t e^{-(t-\\tau)}e^{-3\\tau}\\,d\\tau\\).',
                    solution: '\\(\\int_0^t e^{-(t-\\tau)}e^{-3\\tau}\\,d\\tau = e^{-t}\\int_0^t e^{-2\\tau}\\,d\\tau = \\tfrac{1}{2}e^{-t}(1 - e^{-2t}) = \\tfrac{1}{2}(e^{-t} - e^{-3t})\\). Partial fractions: \\(1/((s+1)(s+3)) = \\tfrac{1}{2}(1/(s+1) - 1/(s+3))\\), confirming the same answer.'
                },
                {
                    question: 'Compute the convolution \\(t * e^{-t} = \\int_0^t \\tau e^{-(t-\\tau)}\\,d\\tau\\).',
                    hint: 'Factor out \\(e^{-t}\\) and compute \\(e^{-t}\\int_0^t \\tau e^{\\tau}\\,d\\tau\\) by integration by parts.',
                    solution: '\\(e^{-t}\\int_0^t \\tau e^\\tau\\,d\\tau = e^{-t}[\\tau e^\\tau - e^\\tau]_0^t = e^{-t}[(te^t - e^t) - (0-1)] = e^{-t}(te^t - e^t + 1) = t - 1 + e^{-t}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Transfer Functions
        // ================================================================
        {
            id: 'sec-transfer',
            title: 'Transfer Functions',
            content: `
<h2>Transfer Functions</h2>

<div class="env-block intuition">
    <div class="env-title">The System as a Black Box</div>
    <div class="env-body">
        <p>Engineers think of a linear system as a black box: input \\(G(s)\\) goes in, output \\(Y(s) = H(s) G(s)\\) comes out. The transfer function \\(H(s)\\) is the complete mathematical description of the box. Its <strong>poles</strong> (where \\(H \\to \\infty\\)) control stability and oscillation; its <strong>zeros</strong> (where \\(H = 0\\)) control what inputs the system rejects.</p>
    </div>
</div>

<h3>Definition and Basic Properties</h3>

<div class="env-block definition">
    <div class="env-title">Definition 11.6 (Transfer Function)</div>
    <div class="env-body">
        <p>For the ODE \\(P(D)y = Q(D)g\\) where \\(P\\) and \\(Q\\) are polynomials and \\(D = d/dt\\), with zero initial conditions:</p>
        \\[H(s) = \\frac{Y(s)}{G(s)} = \\frac{Q(s)}{P(s)}.\\]
        <p>The <strong>poles</strong> of \\(H\\) are the roots of \\(P(s)\\) (the characteristic roots). The <strong>zeros</strong> are the roots of \\(Q(s)\\).</p>
    </div>
</div>

<h3>Stability from Poles</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.4 (Pole Stability)</div>
    <div class="env-body">
        <ul>
            <li>If all poles have <strong>negative real part</strong>, the system is <strong>asymptotically stable</strong> (impulse response decays to zero).</li>
            <li>If any pole has <strong>positive real part</strong>, the system is <strong>unstable</strong> (response grows).</li>
            <li>Simple poles on the <strong>imaginary axis</strong> (real part zero) give <strong>marginal stability</strong> (oscillation without growth or decay).</li>
        </ul>
    </div>
</div>

<h3>Second-Order Standard Form</h3>

<p>The canonical second-order system is \\(y'' + 2\\zeta\\omega_n y' + \\omega_n^2 y = \\omega_n^2 g\\), giving</p>
\\[H(s) = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}.\\]
<p>The poles are at \\(s = -\\zeta\\omega_n \\pm \\omega_n\\sqrt{\\zeta^2-1}\\). The behavior depends entirely on \\(\\zeta\\):</p>

<table style="width:100%;border-collapse:collapse;font-size:0.9rem;margin:12px 0;">
<tr style="border-bottom:1px solid #30363d;"><th style="text-align:left;padding:4px 8px;color:#8b949e;">Damping ratio</th><th style="text-align:left;padding:4px 8px;color:#8b949e;">Pole location</th><th style="text-align:left;padding:4px 8px;color:#8b949e;">Behavior</th></tr>
<tr style="border-bottom:1px solid #21262d;"><td style="padding:4px 8px;">\\(\\zeta > 1\\)</td><td style="padding:4px 8px;">Two real negative poles</td><td style="padding:4px 8px;">Overdamped: exponential decay</td></tr>
<tr style="border-bottom:1px solid #21262d;"><td style="padding:4px 8px;">\\(\\zeta = 1\\)</td><td style="padding:4px 8px;">Repeated real pole at \\(-\\omega_n\\)</td><td style="padding:4px 8px;">Critically damped: fastest non-oscillatory decay</td></tr>
<tr style="border-bottom:1px solid #21262d;"><td style="padding:4px 8px;">\\(0 < \\zeta < 1\\)</td><td style="padding:4px 8px;">Complex conjugate poles (left half-plane)</td><td style="padding:4px 8px;">Underdamped: oscillates, decays</td></tr>
<tr><td style="padding:4px 8px;">\\(\\zeta = 0\\)</td><td style="padding:4px 8px;">Pure imaginary poles \\(\\pm i\\omega_n\\)</td><td style="padding:4px 8px;">Undamped: permanent oscillation</td></tr>
</table>

<h3>Frequency Response and Bode Plots</h3>

<p>Evaluate \\(H(s)\\) on the imaginary axis: \\(H(i\\omega)\\) gives the steady-state response to a sinusoidal input at frequency \\(\\omega\\). The <strong>magnitude</strong> \\(|H(i\\omega)|\\) is the gain and the <strong>argument</strong> \\(\\angle H(i\\omega)\\) is the phase shift. A Bode plot shows \\(20\\log_{10}|H(i\\omega)|\\) (in decibels) vs. \\(\\log_{10}\\omega\\).</p>

<div class="viz-placeholder" data-viz="viz-transfer-function"></div>
`,
            visualizations: [
                {
                    id: 'viz-transfer-function',
                    title: 'Transfer Function: Poles, Zeros, and Frequency Response',
                    description: 'Left panel: pole-zero diagram in the s-plane. Right panel: Bode magnitude plot. Adjust damping \u03b6 and natural frequency \u03c9 to see how pole locations control the frequency response.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 340, originX: 140, originY: 170, scale: 50 });
                        var zeta = 0.3, omega = 2.0;
                        VizEngine.createSlider(controls, '\u03b6 (damping)', 0.0, 1.5, zeta, 0.05, function(v) { zeta = v; });
                        VizEngine.createSlider(controls, '\u03c9\u2099', 0.5, 4, omega, 0.1, function(v) { omega = v; });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // === Left panel: s-plane ===
                            var pW = viz.width * 0.45;

                            // Background
                            ctx.fillStyle = '#0d0d25';
                            ctx.fillRect(0, 0, pW, viz.height);

                            // Stability shading (left half plane = stable)
                            ctx.fillStyle = viz.colors.green + '0c';
                            ctx.fillRect(0, 0, viz.originX, viz.height);
                            ctx.fillStyle = viz.colors.red + '0c';
                            ctx.fillRect(viz.originX, 0, pW - viz.originX, viz.height);

                            // Grid and axes for s-plane
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var xi = -2; xi <= 2; xi++) {
                                var [sxi] = viz.toScreen(xi, 0);
                                if (sxi < 0 || sxi > pW) continue;
                                ctx.beginPath(); ctx.moveTo(sxi, 0); ctx.lineTo(sxi, viz.height); ctx.stroke();
                            }
                            for (var yi = -3; yi <= 3; yi++) {
                                var [, syi] = viz.toScreen(0, yi);
                                if (syi < 0 || syi > viz.height) continue;
                                ctx.beginPath(); ctx.moveTo(0, syi); ctx.lineTo(pW, syi); ctx.stroke();
                            }
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(0, viz.originY); ctx.lineTo(pW, viz.originY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(viz.originX, 0); ctx.lineTo(viz.originX, viz.height); ctx.stroke();

                            ctx.fillStyle = viz.colors.text; ctx.font = '10px sans-serif';
                            ctx.textAlign = 'center';
                            for (var xi = -2; xi <= 1; xi++) {
                                if (xi === 0) continue;
                                var [sxi] = viz.toScreen(xi, 0);
                                if (sxi > 0 && sxi < pW) ctx.fillText(xi, sxi, viz.originY + 12);
                            }
                            ctx.textAlign = 'right';
                            for (var yi = -2; yi <= 2; yi++) {
                                if (yi === 0) continue;
                                var [, syi] = viz.toScreen(0, yi);
                                if (syi > 0 && syi < viz.height) ctx.fillText(yi+'i', viz.originX - 4, syi + 4);
                            }

                            viz.screenText('\u03c3', pW - 8, viz.originY - 8, viz.colors.text, 10);
                            viz.screenText('j\u03c9', viz.originX + 6, 10, viz.colors.text, 10);
                            viz.screenText('s-plane', pW/2, 12, viz.colors.white, 11);

                            // Draw poles
                            var disc = zeta*zeta - 1;
                            var re = -zeta * omega;
                            if (disc < 0) {
                                // Complex conjugate poles
                                var im = omega * Math.sqrt(-disc);
                                [im, -im].forEach(function(imag) {
                                    var [sx, sy] = viz.toScreen(re, imag);
                                    if (sx >= 0 && sx <= pW) {
                                        ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2.5;
                                        ctx.beginPath(); ctx.moveTo(sx-7, sy-7); ctx.lineTo(sx+7, sy+7); ctx.stroke();
                                        ctx.beginPath(); ctx.moveTo(sx+7, sy-7); ctx.lineTo(sx-7, sy+7); ctx.stroke();
                                        ctx.fillStyle = viz.colors.text; ctx.font = '9px sans-serif'; ctx.textAlign = 'left';
                                        var label = '(' + re.toFixed(1) + (imag >= 0 ? '+' : '') + imag.toFixed(1) + 'i)';
                                        ctx.fillText(label, sx + 10, sy + 4);
                                    }
                                });
                                // Draw damping angle
                                ctx.strokeStyle = viz.colors.yellow + '66'; ctx.lineWidth = 1; ctx.setLineDash([3,3]);
                                ctx.beginPath(); ctx.moveTo(viz.originX, viz.originY);
                                var [spx, spy] = viz.toScreen(re, im);
                                ctx.lineTo(spx, spy); ctx.stroke(); ctx.setLineDash([]);
                            } else {
                                // Real poles
                                var sq = omega * Math.sqrt(disc);
                                [re+sq, re-sq].forEach(function(r) {
                                    var [sx, sy] = viz.toScreen(r, 0);
                                    if (sx >= 0 && sx <= pW) {
                                        ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2.5;
                                        ctx.beginPath(); ctx.moveTo(sx-7, sy-7); ctx.lineTo(sx+7, sy+7); ctx.stroke();
                                        ctx.beginPath(); ctx.moveTo(sx+7, sy-7); ctx.lineTo(sx-7, sy+7); ctx.stroke();
                                    }
                                });
                            }

                            // Legend
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(12, viz.height-22); ctx.lineTo(24, viz.height-10); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(24, viz.height-22); ctx.lineTo(12, viz.height-10); ctx.stroke();
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px sans-serif'; ctx.textAlign = 'left';
                            ctx.fillText('pole (x)', 28, viz.height-12);

                            // === Right panel: Bode magnitude ===
                            var bx0 = pW + 20, bw = viz.width - bx0 - 10;
                            var by0 = 20, bh = viz.height - 40;

                            ctx.fillStyle = '#0d0d25';
                            ctx.fillRect(bx0, by0, bw, bh);

                            // dB range: -40 to +10
                            var dbMin = -40, dbMax = 15;
                            // log freq range
                            var logMin = -1.5, logMax = 1.5; // 0.032 to 32 rad/s

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            [-1, 0, 1].forEach(function(lf) {
                                var px = bx0 + (lf - logMin)/(logMax - logMin)*bw;
                                ctx.beginPath(); ctx.moveTo(px, by0); ctx.lineTo(px, by0+bh); ctx.stroke();
                                ctx.fillStyle = viz.colors.text; ctx.font = '9px sans-serif'; ctx.textAlign = 'center';
                                ctx.fillText(Math.pow(10,lf).toFixed(lf >= 0 ? 0 : 2), px, by0+bh+11);
                            });
                            [-20, -10, 0, 10].forEach(function(db) {
                                var py = by0 + bh - (db - dbMin)/(dbMax - dbMin)*bh;
                                ctx.beginPath(); ctx.moveTo(bx0, py); ctx.lineTo(bx0+bw, py); ctx.stroke();
                                ctx.fillStyle = viz.colors.text; ctx.font = '9px sans-serif'; ctx.textAlign = 'right';
                                ctx.fillText(db+'dB', bx0 - 3, py + 4);
                            });

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.strokeRect(bx0, by0, bw, bh);

                            // 0dB reference
                            var py0db = by0 + bh - (0 - dbMin)/(dbMax - dbMin)*bh;
                            ctx.strokeStyle = viz.colors.text + '44'; ctx.lineWidth = 1; ctx.setLineDash([4,3]);
                            ctx.beginPath(); ctx.moveTo(bx0, py0db); ctx.lineTo(bx0+bw, py0db); ctx.stroke(); ctx.setLineDash([]);

                            viz.screenText('Bode Magnitude', bx0 + bw/2, by0 - 8, viz.colors.white, 11);
                            viz.screenText('\u03c9 (rad/s)', bx0 + bw/2, by0+bh+22, viz.colors.text, 9);

                            // Plot |H(jw)| in dB
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2; ctx.beginPath();
                            var bStarted = false;
                            for (var i = 0; i <= 200; i++) {
                                var logW = logMin + (logMax - logMin)*i/200;
                                var w = Math.pow(10, logW);
                                // H(jw) = wn^2 / ((jw)^2 + 2*zeta*wn*(jw) + wn^2)
                                var re2 = omega*omega - w*w;
                                var im2 = 2*zeta*omega*w;
                                var mag2 = re2*re2 + im2*im2;
                                var mag = Math.sqrt(mag2);
                                var gain = omega*omega / mag;
                                var db = 20 * Math.log10(Math.max(gain, 1e-6));
                                db = Math.max(dbMin, Math.min(dbMax, db));
                                var px = bx0 + (logW - logMin)/(logMax - logMin)*bw;
                                var py = by0 + bh - (db - dbMin)/(dbMax - dbMin)*bh;
                                if (!bStarted) { ctx.moveTo(px, py); bStarted = true; } else { ctx.lineTo(px, py); }
                            }
                            ctx.stroke();

                            // Resonance peak marker
                            if (zeta < 1/Math.sqrt(2)) {
                                var wr = omega * Math.sqrt(1 - 2*zeta*zeta);
                                if (wr > 0) {
                                    var re3 = omega*omega - wr*wr;
                                    var im3 = 2*zeta*omega*wr;
                                    var peakGain = omega*omega / Math.sqrt(re3*re3 + im3*im3);
                                    var peakDb = 20*Math.log10(peakGain);
                                    var logWr = Math.log10(wr);
                                    if (logWr > logMin && logWr < logMax) {
                                        var ppx = bx0 + (logWr - logMin)/(logMax - logMin)*bw;
                                        var ppy = by0 + bh - (Math.max(dbMin, Math.min(dbMax, peakDb)) - dbMin)/(dbMax - dbMin)*bh;
                                        ctx.fillStyle = viz.colors.orange;
                                        ctx.beginPath(); ctx.arc(ppx, ppy, 4, 0, Math.PI*2); ctx.fill();
                                        ctx.fillStyle = viz.colors.orange; ctx.font = '9px sans-serif'; ctx.textAlign = 'left';
                                        ctx.fillText(peakDb.toFixed(1)+'dB', ppx+6, ppy+3);
                                    }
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
                    question: 'Find the transfer function of \\(y\'\' + 5y\' + 6y = g(t)\\). Locate its poles and determine whether the system is stable.',
                    hint: 'The characteristic polynomial is \\(s^2 + 5s + 6 = (s+2)(s+3)\\). Poles are at \\(s = -2\\) and \\(s = -3\\).',
                    solution: '\\(H(s) = 1/(s^2+5s+6) = 1/((s+2)(s+3))\\). Both poles are at \\(s = -2\\) and \\(s = -3\\), which have negative real parts. The system is asymptotically stable: any bounded input produces a bounded output, and the impulse response \\(h(t) = e^{-2t} - e^{-3t}\\) decays to zero.'
                },
                {
                    question: 'For the system \\(H(s) = \\omega_n^2/(s^2 + 2\\zeta\\omega_n s + \\omega_n^2)\\), find the resonance frequency \\(\\omega_r\\) (the frequency at which \\(|H(i\\omega)|\\) is maximized) in terms of \\(\\zeta\\) and \\(\\omega_n\\).',
                    hint: 'Minimize the denominator \\((\\omega_n^2 - \\omega^2)^2 + 4\\zeta^2\\omega_n^2\\omega^2\\) over \\(\\omega > 0\\) by differentiating and setting equal to zero.',
                    solution: 'Differentiating and setting to zero yields \\(\\omega_r = \\omega_n\\sqrt{1 - 2\\zeta^2}\\), valid for \\(\\zeta < 1/\\sqrt{2} \\approx 0.707\\). For heavier damping (\\(\\zeta \\geq 1/\\sqrt{2}\\)), \\(|H|\\) is maximized at \\(\\omega = 0\\) (no resonance peak). The peak gain is \\(|H(i\\omega_r)| = 1/(2\\zeta\\sqrt{1-\\zeta^2})\\), which grows as \\(\\zeta \\to 0\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge (Synthesis + Additional Visualizations)
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Putting It Together',
            content: `
<h2>Putting It Together</h2>

<div class="env-block intuition">
    <div class="env-title">The Complete Picture</div>
    <div class="env-body">
        <p>We now have a complete toolkit for linear systems. Discontinuous inputs are handled by step functions and the second shifting theorem. Impulses use the delta function and its Laplace transform. The convolution theorem connects input, output, and the impulse response. The transfer function summarizes a system's behavior via its poles and zeros. Every piece interlocks.</p>
    </div>
</div>

<h3>The Fundamental Equation of Linear Systems</h3>

<p>For a stable linear system with transfer function \\(H(s)\\) and arbitrary forcing \\(g(t)\\):</p>
\\[
\\underbrace{Y(s) = H(s) G(s)}_{\\text{algebra in }s} \\quad \\Longleftrightarrow \\quad \\underbrace{y(t) = (h * g)(t)}_{\\text{convolution in }t}.
\\]
<p>This duality, algebra versus convolution, is the deepest result of the Laplace theory.</p>

<h3>Ramp and Periodic Inputs</h3>

<p>The same machinery handles ramp inputs \\(g(t) = t\\) (transform \\(1/s^2\\)) and periodic inputs built from Fourier series. The Laplace transform of a period-\\(T\\) function with one-period definition \\(f_T(t)\\) is</p>
\\[
\\mathcal{L}\\{f\\} = \\frac{\\mathcal{L}\\{f_T\\}}{1 - e^{-Ts}}.
\\]
<p>This extends the transform to square waves, sawtooth waves, and all periodic forcings.</p>

<h3>Complete Worked Example</h3>

<div class="env-block example">
    <div class="env-title">Example 11.4 (Complete System Response)</div>
    <div class="env-body">
        <p>Solve \\(y'' + 2y' + 2y = u_1(t) - u_3(t)\\) with \\(y(0) = 1,\\; y'(0) = 0\\).</p>
        <p><strong>Transform.</strong> \\((s^2+2s+2)Y = (sy_0 + y'_0 + 2y_0) + \\frac{e^{-s}-e^{-3s}}{s}\\), i.e.,</p>
        \\[Y(s) = \\frac{s+2}{s^2+2s+2} + \\frac{e^{-s}-e^{-3s}}{s(s^2+2s+2)}.\\]
        <p><strong>Invert each piece.</strong> \\(\\mathcal{L}^{-1}\\{(s+2)/((s+1)^2+1)\\} = e^{-t}(\\cos t + \\sin t)\\).</p>
        <p>For the forcing piece, \\(\\mathcal{L}^{-1}\\{1/(s(s^2+2s+2))\\}\\): partial fractions give \\(y_p(t) = \\tfrac{1}{2}(1 - e^{-t}\\cos t - e^{-t}\\sin t)\\).</p>
        <p><strong>Final answer.</strong></p>
        \\[y(t) = e^{-t}(\\cos t + \\sin t) + u_1(t)\\,y_p(t-1) - u_3(t)\\,y_p(t-3).\\]
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-ramp-response"></div>
<div class="viz-placeholder" data-viz="viz-periodic-forcing"></div>
`,
            visualizations: [
                {
                    id: 'viz-ramp-response',
                    title: 'Response to Ramp Input',
                    description: 'Compares step, ramp (g = t), and parabolic (g = t\u00b2/2) inputs to a second-order system. Drag the damping slider. Notice how the steady-state error grows with the order of the input.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 300, originX: 60, originY: 260, scale: 38 });
                        var zeta = 0.5, omega = 1.5;
                        VizEngine.createSlider(controls, '\u03b6', 0.05, 2, zeta, 0.05, function(v) { zeta = v; });
                        VizEngine.createSlider(controls, '\u03c9\u2099', 0.5, 3, omega, 0.1, function(v) { omega = v; });

                        function solve(inputFn) {
                            var pts = [], y = 0, yp = 0, t = 0, dt = 0.02;
                            var tMax = (viz.width - viz.originX) / viz.scale;
                            while (t <= tMax) {
                                pts.push([t, y]);
                                var f = function(y,yp,t) { return omega*omega*inputFn(t) - 2*zeta*omega*yp - omega*omega*y; };
                                var k1y=yp, k1v=f(y,yp,t);
                                var k2y=yp+0.5*dt*k1v, k2v=f(y+0.5*dt*k1y,yp+0.5*dt*k1v,t+0.5*dt);
                                var k3y=yp+0.5*dt*k2v, k3v=f(y+0.5*dt*k2y,yp+0.5*dt*k2v,t+0.5*dt);
                                var k4y=yp+dt*k3v,     k4v=f(y+dt*k3y,    yp+dt*k3v,    t+dt);
                                y  += dt*(k1y+2*k2y+2*k3y+k4y)/6;
                                yp += dt*(k1v+2*k2v+2*k3v+k4v)/6;
                                t  += dt;
                            }
                            return pts;
                        }

                        viz.animate(function(ts) {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var tMax = (viz.width - viz.originX) / viz.scale;
                            var ctx = viz.ctx;

                            var inputs = [
                                { fn: function(t) { return 1; }, color: viz.colors.teal,   label: 'step', pts: null },
                                { fn: function(t) { return t; }, color: viz.colors.orange, label: 'ramp', pts: null },
                            ];
                            inputs.forEach(function(inp) { inp.pts = solve(inp.fn); });

                            // Draw input references
                            viz.drawSegment(0, 0, 0, 1, viz.colors.teal + '55', 1, true);
                            viz.drawFunction(function(t) { return t; }, 0, tMax, viz.colors.orange + '55', 1);

                            // Draw responses
                            inputs.forEach(function(inp) {
                                ctx.strokeStyle = inp.color; ctx.lineWidth = 2.5; ctx.beginPath();
                                var started = false;
                                inp.pts.forEach(function(p) {
                                    if (p[1] > 4 || p[1] < -4) { started = false; return; }
                                    var [sx, sy] = viz.toScreen(p[0], p[1]);
                                    if (!started) { ctx.moveTo(sx, sy); started = true; } else { ctx.lineTo(sx, sy); }
                                });
                                ctx.stroke();
                            });

                            // Animated dot on ramp response
                            var tDot = ((ts % 4500) / 4500) * tMax;
                            var rampPts = inputs[1].pts;
                            var idx = Math.min(Math.round(tDot / 0.02), rampPts.length-1);
                            if (idx >= 0) viz.drawPoint(rampPts[idx][0], rampPts[idx][1], viz.colors.yellow, null, 5);

                            // Steady-state tracking error annotation
                            var lastRamp = rampPts[rampPts.length-1];
                            var errY = tMax - lastRamp[1];
                            if (Math.abs(errY) < 3) {
                                var [sxE, syR] = viz.toScreen(lastRamp[0], lastRamp[1]);
                                var [, syI] = viz.toScreen(tMax, tMax);
                                ctx.strokeStyle = viz.colors.red + 'aa'; ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(sxE, syI); ctx.lineTo(sxE, syR); ctx.stroke();
                                ctx.fillStyle = viz.colors.red; ctx.font = '10px sans-serif'; ctx.textAlign = 'right';
                                ctx.fillText('e\u2099(\u221e)=' + errY.toFixed(2), sxE - 3, (syI+syR)/2 + 4);
                            }

                            viz.screenText('y for step', 30 + viz.originX + 2*viz.scale, viz.originY - 1.1*viz.scale, viz.colors.teal, 10, 'left');
                            viz.screenText('y for ramp', 30 + viz.originX + 3*viz.scale, viz.originY - 2.2*viz.scale, viz.colors.orange, 10, 'left');
                            viz.screenText('\u03b6='+zeta.toFixed(2)+'  \u03c9\u2099='+omega.toFixed(1), viz.width/2, viz.height-6, viz.colors.text, 10);
                        });
                        return viz;
                    }
                },
                {
                    id: 'viz-periodic-forcing',
                    title: 'Response to Periodic Forcing',
                    description: 'Animated response of y\u2033 + 2\u03b6\u03c9y\u2032 + \u03c9\u00b2y = g(t) where g is a square wave or sawtooth. Toggle the input type. Watch the system track the periodic input after a transient.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 320, originX: 60, originY: 240, scale: 38 });
                        var zeta = 0.3, omega = 2.0, inputType = 'square', period = 2.0;
                        VizEngine.createSlider(controls, '\u03b6', 0.05, 1.5, zeta, 0.05, function(v) { zeta = v; });
                        VizEngine.createSlider(controls, '\u03c9\u2099', 0.5, 4, omega, 0.1, function(v) { omega = v; });
                        VizEngine.createSlider(controls, 'Period T', 0.5, 4, period, 0.1, function(v) { period = v; });

                        var btnRow = document.createElement('div');
                        btnRow.style.cssText = 'display:flex;gap:6px;margin-bottom:4px;';
                        controls.appendChild(btnRow);
                        VizEngine.createButton(btnRow, 'Square wave', function() { inputType = 'square'; });
                        VizEngine.createButton(btnRow, 'Sawtooth', function() { inputType = 'saw'; });
                        VizEngine.createButton(btnRow, 'Triangle', function() { inputType = 'tri'; });

                        function periodicInput(t, type, T) {
                            var phase = (t % T) / T;
                            if (type === 'square') return phase < 0.5 ? 1 : -1;
                            if (type === 'saw')    return 2*phase - 1;
                            if (type === 'tri')    return phase < 0.5 ? 4*phase - 1 : 3 - 4*phase;
                            return 0;
                        }

                        viz.animate(function(ts) {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var tMax = (viz.width - viz.originX) / viz.scale;
                            var dt = 0.01;
                            var y = 0, yp = 0, t = 0;
                            var yPts = [], gPts = [];

                            while (t <= tMax) {
                                yPts.push([t, y]);
                                gPts.push([t, periodicInput(t, inputType, period)]);
                                var g = periodicInput(t, inputType, period);
                                var f = function(y,yp,t) { return omega*omega*periodicInput(t,inputType,period) - 2*zeta*omega*yp - omega*omega*y; };
                                var k1y=yp, k1v=f(y,yp,t);
                                var k2y=yp+0.5*dt*k1v, k2v=f(y+0.5*dt*k1y,yp+0.5*dt*k1v,t+0.5*dt);
                                var k3y=yp+0.5*dt*k2v, k3v=f(y+0.5*dt*k2y,yp+0.5*dt*k2v,t+0.5*dt);
                                var k4y=yp+dt*k3v,     k4v=f(y+dt*k3y,    yp+dt*k3v,    t+dt);
                                y  += dt*(k1y+2*k2y+2*k3y+k4y)/6;
                                yp += dt*(k1v+2*k2v+2*k3v+k4v)/6;
                                t  += dt;
                            }

                            // Draw input in teal (dashed, scaled to 0.5 amplitude for clarity)
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 1.5; ctx.setLineDash([4,3]); ctx.beginPath();
                            var started = false;
                            gPts.forEach(function(p) {
                                var [sx, sy] = viz.toScreen(p[0], p[1] * 0.5);
                                if (!started) { ctx.moveTo(sx, sy); started = true; } else { ctx.lineTo(sx, sy); }
                            });
                            ctx.stroke(); ctx.setLineDash([]);

                            // Draw response in blue
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5; ctx.beginPath();
                            started = false;
                            yPts.forEach(function(p) {
                                if (Math.abs(p[1]) > 5) { started = false; return; }
                                var [sx, sy] = viz.toScreen(p[0], p[1]);
                                if (!started) { ctx.moveTo(sx, sy); started = true; } else { ctx.lineTo(sx, sy); }
                            });
                            ctx.stroke();

                            // Animated dot
                            var tDot = ((ts % 5000) / 5000) * tMax;
                            var idx = Math.min(Math.round(tDot / dt), yPts.length-1);
                            if (idx >= 0) viz.drawPoint(yPts[idx][0], yPts[idx][1], viz.colors.orange, null, 5);

                            viz.screenText('y(t)', viz.width * 0.75, 18, viz.colors.blue, 11);
                            viz.screenText('g(t) \xd70.5', viz.width * 0.75, 32, viz.colors.teal, 11);
                            viz.screenText(inputType + ' wave  T=' + period.toFixed(1) + '  \u03b6=' + zeta.toFixed(2) + '  \u03c9\u2099=' + omega.toFixed(1),
                                viz.width/2, viz.height - 6, viz.colors.text, 10);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the Laplace transform of \\(f(t) = \\sin t\\) for \\(0 \\leq t < \\pi\\) and \\(f(t) = 0\\) for \\(\\pi \\leq t < 2\\pi\\), extended periodically with period \\(2\\pi\\). Use the formula for periodic functions.',
                    hint: 'The one-period transform is \\(\\mathcal{L}\\{f_{2\\pi}\\} = \\mathcal{L}\\{\\sin(t)(1 - u_\\pi(t))\\}\\). Apply the second shifting theorem and the periodic formula \\(\\mathcal{L}\\{f\\} = F_{2\\pi}(s)/(1 - e^{-2\\pi s})\\).',
                    solution: '\\(\\mathcal{L}\\{\\sin t \\cdot (1 - u_\\pi(t))\\} = \\frac{1}{s^2+1} - e^{-\\pi s}\\mathcal{L}\\{\\sin(t+\\pi)\\} = \\frac{1}{s^2+1}(1 + e^{-\\pi s})\\). So \\(\\mathcal{L}\\{f\\} = \\dfrac{1+e^{-\\pi s}}{(s^2+1)(1-e^{-2\\pi s})} = \\dfrac{1}{(s^2+1)(1-e^{-\\pi s})}\\).'
                },
                {
                    question: 'A system with \\(H(s) = 1/(s^2+1)\\) is driven by a square wave of period \\(2\\pi\\): \\(g(t) = 1\\) for \\(0 \\leq t < \\pi\\) and \\(-1\\) for \\(\\pi \\leq t < 2\\pi\\). Explain qualitatively why the amplitude of the response grows over time. (This is resonance.)',
                    hint: 'The Fourier series of the square wave contains an odd harmonic at \\(\\omega = 1\\), which is exactly the natural frequency of \\(H(s)\\).',
                    solution: 'The Fourier series of the square wave is \\(g(t) = \\tfrac{4}{\\pi}(\\sin t + \\tfrac{1}{3}\\sin 3t + \\cdots)\\). The fundamental frequency \\(\\omega = 1\\) matches the natural frequency \\(\\omega_n = 1\\) of the system (poles at \\(\\pm i\\)). Since the system has no damping (\\(\\zeta = 0\\)), the response to a \\(\\sin t\\) input grows as \\(t \\cos t\\) (secular growth). Each cycle adds more energy, producing unbounded amplitude: resonance driven by an undamped system at its natural frequency.'
                },
                {
                    question: 'Solve the IVP \\(y\'\' + y = \\delta(t - 2\\pi) + \\cos t,\\; y(0) = 0,\\; y\'(0) = 1\\) using the Laplace transform.',
                    hint: 'Transform: \\((s^2+1)Y = 1 + e^{-2\\pi s} + s/(s^2+1)\\). The term \\(s/(s^2+1)^2\\) inverts to \\((t/2)\\sin t\\) (resonance). The delta shifts this response by \\(2\\pi\\).',
                    solution: '\\(Y = \\frac{1}{s^2+1} + \\frac{e^{-2\\pi s}}{s^2+1} + \\frac{s}{(s^2+1)^2}\\). Inverting: \\(y(t) = \\sin t + u_{2\\pi}(t)\\sin(t-2\\pi) + \\frac{t}{2}\\sin t = \\sin t + u_{2\\pi}(t)\\sin t + \\frac{t}{2}\\sin t\\). Note \\(\\sin(t-2\\pi) = \\sin t\\), so after \\(t = 2\\pi\\) the response amplitude increases. The \\(t\\sin t/2\\) term reflects continuous resonance from the \\(\\cos t\\) forcing.'
                }
            ]
        }

    ]
});
