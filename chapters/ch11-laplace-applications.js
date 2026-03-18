window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch11',
    number: 11,
    title: 'Applications of Laplace Transforms',
    subtitle: 'Discontinuous forcing, impulses, and convolution',
    sections: [
        // ================================================================
        // SECTION 1: Motivation — Why Laplace Transforms Shine
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why Laplace Transforms Shine</h2>

<div class="env-block intuition">
    <div class="env-title">The Engineer's Dilemma</div>
    <div class="env-body">
        <p>Consider a spring-mass system happily oscillating, when suddenly a hammer blow strikes the mass, or a motor switches on at time \\(t = 5\\). The forcing function is <em>discontinuous</em>: it jumps, spikes, or abruptly changes character. Classical methods (undetermined coefficients, variation of parameters) demand that the forcing be continuous and "nice." They do not handle jumps or instantaneous impulses gracefully.</p>
        <p>The Laplace transform was built for exactly this situation. It converts piecewise-defined, discontinuous forcing into simple algebraic expressions in \\(s\\), solves the algebra, and transforms back. No case-splitting, no matching boundary conditions at discontinuities.</p>
    </div>
</div>

<p>In Chapter 10 we developed the Laplace transform \\(\\mathcal{L}\\{f(t)\\} = F(s) = \\int_0^\\infty e^{-st} f(t)\\, dt\\) and its basic properties. Now we put the machinery to work on the problems it handles best:</p>

<ol>
    <li><strong>Discontinuous forcing</strong> via the Heaviside step function \\(u_c(t)\\)</li>
    <li><strong>Impulsive forcing</strong> via the Dirac delta function \\(\\delta(t - c)\\)</li>
    <li><strong>The convolution theorem</strong>, which links multiplication in \\(s\\)-domain to a special integral in \\(t\\)-domain</li>
    <li><strong>Transfer functions</strong>, which characterize a system's input-output behavior entirely in the frequency domain</li>
</ol>

<h3>The Laplace Transform as a Problem-Solving Pipeline</h3>

<p>The workflow is always the same three steps:</p>

<div class="env-block definition">
    <div class="env-title">The Laplace Pipeline</div>
    <div class="env-body">
        <ol>
            <li><strong>Transform:</strong> Apply \\(\\mathcal{L}\\) to the ODE. Derivatives become polynomials in \\(s\\), initial conditions are absorbed automatically.</li>
            <li><strong>Solve algebraically:</strong> Rearrange for \\(Y(s)\\), use partial fractions.</li>
            <li><strong>Invert:</strong> Apply \\(\\mathcal{L}^{-1}\\) using tables and properties to recover \\(y(t)\\).</li>
        </ol>
    </div>
</div>

<p>What makes this chapter different from Chapter 10 is the <em>types of forcing</em> we handle. The algebraic step stays the same; what changes is what \\(F(s)\\) looks like and how we invert it.</p>

<h3>A Motivating Example</h3>

<div class="env-block example">
    <div class="env-title">Example: A Switched Forcing</div>
    <div class="env-body">
        <p>Solve \\(y'' + 4y = g(t)\\), \\(y(0) = 0\\), \\(y'(0) = 0\\), where</p>
        \\[
        g(t) = \\begin{cases} 0 & 0 \\le t < \\pi \\\\ 1 & t \\ge \\pi \\end{cases}
        \\]
        <p>Without Laplace transforms, you would solve two separate IVPs and match \\(y\\) and \\(y'\\) at \\(t = \\pi\\). With Laplace transforms, you write \\(g(t) = u_\\pi(t)\\) (the Heaviside function), transform to get</p>
        \\[
        s^2 Y + 4Y = \\frac{e^{-\\pi s}}{s}, \\quad Y(s) = \\frac{e^{-\\pi s}}{s(s^2 + 4)}.
        \\]
        <p>Partial fractions and the second shifting theorem give the answer in one pass. We will develop this technique systematically in the next section.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>Oliver Heaviside (1850-1925) developed operational calculus, an informal but effective precursor to the Laplace transform method. He introduced the step function that bears his name and routinely solved telegraph equations that baffled his contemporaries. The mathematical community initially dismissed his methods as non-rigorous; it took decades for the theory to catch up with his results.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Discontinuous Forcing — Step Functions
        // ================================================================
        {
            id: 'sec-discontinuous',
            title: 'Discontinuous Forcing',
            content: `
<h2>Discontinuous Forcing: Step Functions</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Heaviside Step Function)</div>
    <div class="env-body">
        <p>The <strong>Heaviside step function</strong> (or unit step function) with jump at \\(c \\ge 0\\) is</p>
        \\[
        u_c(t) = \\begin{cases} 0 & t < c \\\\ 1 & t \\ge c \\end{cases}
        \\]
        <p>When \\(c = 0\\) we write simply \\(u(t)\\) or \\(H(t)\\).</p>
    </div>
</div>

<p>Any piecewise-constant function can be written as a sum of shifted step functions. For instance, a "pulse" that is on during \\([a, b)\\) is \\(u_a(t) - u_b(t)\\).</p>

<div class="env-block example">
    <div class="env-title">Example: Piecewise Representation</div>
    <div class="env-body">
        <p>The function</p>
        \\[
        f(t) = \\begin{cases} 2 & 0 \\le t < 3 \\\\ 5 & 3 \\le t < 7 \\\\ 0 & t \\ge 7 \\end{cases}
        \\]
        <p>can be written as \\(f(t) = 2 + 3\\,u_3(t) - 5\\,u_7(t)\\). Verify: for \\(t < 3\\), both step functions are 0, so \\(f = 2\\). For \\(3 \\le t < 7\\), \\(u_3 = 1\\) and \\(u_7 = 0\\), so \\(f = 2 + 3 = 5\\). For \\(t \\ge 7\\), both are 1, so \\(f = 2 + 3 - 5 = 0\\). \\(\\checkmark\\)</p>
    </div>
</div>

<h3>Laplace Transform of the Step Function</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.1 (Transform of \\(u_c(t)\\))</div>
    <div class="env-body">
        <p>For \\(c \\ge 0\\),</p>
        \\[
        \\mathcal{L}\\{u_c(t)\\} = \\frac{e^{-cs}}{s}, \\quad s > 0.
        \\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        \\[
        \\mathcal{L}\\{u_c(t)\\} = \\int_0^\\infty e^{-st} u_c(t)\\, dt = \\int_c^\\infty e^{-st}\\, dt = \\left[-\\frac{e^{-st}}{s}\\right]_c^\\infty = \\frac{e^{-cs}}{s}.
        \\]
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>The Second Shifting Theorem</h3>

<p>The key result for handling discontinuous forcing is:</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.2 (Second Shifting Theorem / \\(t\\)-Shifting)</div>
    <div class="env-body">
        <p>If \\(\\mathcal{L}\\{f(t)\\} = F(s)\\), then</p>
        \\[
        \\mathcal{L}\\{u_c(t)\\, f(t - c)\\} = e^{-cs} F(s).
        \\]
        <p>Equivalently, for inversion:</p>
        \\[
        \\mathcal{L}^{-1}\\{e^{-cs} F(s)\\} = u_c(t)\\, f(t - c).
        \\]
    </div>
</div>

<p>This says: multiplication by \\(e^{-cs}\\) in the \\(s\\)-domain corresponds to a time delay of \\(c\\) in the \\(t\\)-domain. The step function \\(u_c(t)\\) ensures the delayed signal is zero before "turn on."</p>

<div class="env-block example">
    <div class="env-title">Example: Solving with a Step Forcing</div>
    <div class="env-body">
        <p>Solve \\(y'' + y = u_\\pi(t)\\), \\(y(0) = 0\\), \\(y'(0) = 1\\).</p>
        <p><strong>Step 1 (Transform):</strong></p>
        \\[
        s^2 Y - 1 + Y = \\frac{e^{-\\pi s}}{s} \\implies Y = \\frac{1}{s^2 + 1} + \\frac{e^{-\\pi s}}{s(s^2 + 1)}.
        \\]
        <p><strong>Step 2 (Partial fractions):</strong> \\(\\frac{1}{s(s^2+1)} = \\frac{1}{s} - \\frac{s}{s^2+1}\\).</p>
        <p><strong>Step 3 (Invert):</strong></p>
        \\[
        y(t) = \\sin t + u_\\pi(t)\\bigl[1 - \\cos(t - \\pi)\\bigr] = \\sin t + u_\\pi(t)[1 + \\cos t].
        \\]
        <p>For \\(t < \\pi\\), \\(y = \\sin t\\) (free oscillation). For \\(t \\ge \\pi\\), the step forcing adds a constant offset and modifies the oscillation.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-step-response"></div>
`,
            visualizations: [
                {
                    id: 'viz-step-response',
                    title: 'Step Response: Forcing Turns On',
                    description: 'Watch the solution to y\'\' + \u03c9\u00b2y = u_c(t). Before t = c the system oscillates freely; after t = c the step forcing shifts the equilibrium. Drag the sliders to change the natural frequency and the step time.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 60, originY: 200, scale: 30
                        });

                        var omega = 2.0;
                        var cVal = 3.0;
                        var tMax = 12;
                        var animTime = 0;
                        var animating = false;

                        VizEngine.createSlider(controls, '\u03c9', 0.5, 5, omega, 0.1, function(v) {
                            omega = v; drawFrame();
                        });
                        VizEngine.createSlider(controls, 'c (step time)', 1, 8, cVal, 0.5, function(v) {
                            cVal = v; drawFrame();
                        });
                        var animBtn = VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) { viz.stopAnimation(); animating = false; animBtn.textContent = 'Animate'; return; }
                            animating = true; animBtn.textContent = 'Stop';
                            animTime = 0;
                            viz.animate(function() {
                                animTime += 0.04;
                                if (animTime > tMax) { animTime = 0; }
                                drawFrame();
                            });
                        });

                        function solution(t) {
                            var w = omega;
                            // y'' + w^2 y = u_c(t), y(0)=0, y'(0)=0
                            // For t < c: y = 0
                            // For t >= c: y = (1/w^2)(1 - cos(w(t-c)))
                            if (t < cVal) return 0;
                            return (1 / (w * w)) * (1 - Math.cos(w * (t - cVal)));
                        }

                        function forcing(t) {
                            return t >= cVal ? 1 : 0;
                        }

                        function drawFrame() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Custom axes for t >= 0
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(60, 200); ctx.lineTo(viz.width - 10, 200); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(60, 10); ctx.lineTo(60, viz.height - 10); ctx.stroke();

                            // t-axis labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            var dt = tMax <= 8 ? 1 : 2;
                            for (var t = 0; t <= tMax; t += dt) {
                                var sx = 60 + t * (viz.width - 80) / tMax;
                                ctx.fillText(t.toString(), sx, 204);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(sx, 10); ctx.lineTo(sx, viz.height - 10); ctx.stroke();
                            }
                            viz.screenText('t', viz.width - 10, 214, viz.colors.text, 12, 'right');

                            // y-axis labels
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            var yScale = 150 / Math.max(2 / (omega * omega), 1);
                            for (var yv = -2; yv <= 3; yv++) {
                                var sy = 200 - yv * yScale / 2;
                                if (sy > 10 && sy < viz.height - 10) {
                                    ctx.fillStyle = viz.colors.text;
                                    ctx.fillText((yv / 2).toFixed(1), 56, sy);
                                }
                            }

                            // Draw forcing function (shaded region)
                            var forceStart = 60 + cVal * (viz.width - 80) / tMax;
                            ctx.fillStyle = viz.colors.orange + '22';
                            ctx.fillRect(forceStart, 10, viz.width - 10 - forceStart, 190);
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1; ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(forceStart, 10); ctx.lineTo(forceStart, 350); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('t = c', forceStart, viz.height - 15, viz.colors.orange, 11, 'center');
                            viz.screenText('forcing ON', (forceStart + viz.width - 10) / 2, 20, viz.colors.orange, 10, 'center');

                            // Plot solution curve
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var steps = 400;
                            var tLimit = animating ? Math.min(animTime, tMax) : tMax;
                            for (var i = 0; i <= steps; i++) {
                                var tt = tLimit * i / steps;
                                var yy = solution(tt);
                                var sx = 60 + tt * (viz.width - 80) / tMax;
                                var sy = 200 - yy * yScale;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Draw moving dot if animating
                            if (animating && animTime <= tMax) {
                                var dotX = 60 + animTime * (viz.width - 80) / tMax;
                                var dotY = 200 - solution(animTime) * yScale;
                                ctx.fillStyle = viz.colors.blue;
                                ctx.beginPath(); ctx.arc(dotX, dotY, 5, 0, Math.PI * 2); ctx.fill();
                            }

                            // Steady-state line
                            var ySteady = 1 / (omega * omega);
                            var sySteady = 200 - ySteady * yScale;
                            if (sySteady > 10 && sySteady < 350) {
                                ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
                                ctx.beginPath(); ctx.moveTo(forceStart, sySteady); ctx.lineTo(viz.width - 10, sySteady); ctx.stroke();
                                ctx.setLineDash([]);
                                viz.screenText('1/\u03c9\u00b2 = ' + ySteady.toFixed(2), viz.width - 14, sySteady - 12, viz.colors.teal, 10, 'right');
                            }

                            viz.screenText("y'' + \u03c9\u00b2y = u_c(t),  y(0)=0, y'(0)=0", viz.width / 2, viz.height - 5, viz.colors.white, 11, 'center');
                        }
                        drawFrame();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Write the following piecewise function using Heaviside step functions: \\(f(t) = \\begin{cases} 1 & 0 \\le t < 2 \\\\ t & 2 \\le t < 5 \\\\ 0 & t \\ge 5 \\end{cases}\\).',
                    hint: 'Express each "piece" as the new value minus the old value, multiplied by the appropriate step function. For the piece \\(t\\) on \\([2,5)\\), you need \\(u_2(t)(t - 1)\\) to cancel the previous constant.',
                    solution: '\\(f(t) = 1 + u_2(t)(t - 1) - u_5(t) \\cdot t = 1 + (t-1)u_2(t) - t\\,u_5(t)\\). Verify each interval: for \\(t < 2\\): \\(1\\). For \\(2 \\le t < 5\\): \\(1 + (t-1) = t\\). For \\(t \\ge 5\\): \\(1 + (t-1) - t = 0\\). \\(\\checkmark\\)'
                },
                {
                    question: 'Solve \\(y\' + 2y = u_3(t)\\), \\(y(0) = 0\\), using Laplace transforms.',
                    hint: 'Transform to get \\((s+2)Y = \\frac{e^{-3s}}{s}\\). Use partial fractions on \\(\\frac{1}{s(s+2)}\\), then apply the second shifting theorem.',
                    solution: '\\(Y = \\frac{e^{-3s}}{s(s+2)} = e^{-3s}\\left(\\frac{1/2}{s} - \\frac{1/2}{s+2}\\right)\\). Inverting: \\(y(t) = u_3(t) \\cdot \\frac{1}{2}\\left(1 - e^{-2(t-3)}\\right)\\). The solution is zero for \\(t < 3\\), then exponentially approaches \\(1/2\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Impulse Forcing — The Dirac Delta
        // ================================================================
        {
            id: 'sec-impulse',
            title: 'Impulse Forcing',
            content: `
<h2>Impulse Forcing: The Dirac Delta Function</h2>

<div class="env-block intuition">
    <div class="env-title">What Is an "Instantaneous" Force?</div>
    <div class="env-body">
        <p>A hammer blow, a lightning strike, an injection of drug into the bloodstream: these are forces that act over an infinitesimally short time but deliver a finite "total impulse." Mathematically, we want a forcing \\(f(t)\\) concentrated at \\(t = c\\) with \\(\\int_{-\\infty}^{\\infty} f(t)\\, dt = 1\\). No ordinary function can do this, but the <em>Dirac delta</em> can.</p>
    </div>
</div>

<h3>The Dirac Delta as a Limit</h3>

<p>Consider the "narrow pulse" of width \\(\\epsilon\\) and height \\(1/\\epsilon\\):</p>
\\[
d_\\epsilon(t) = \\begin{cases} 1/\\epsilon & 0 \\le t < \\epsilon \\\\ 0 & \\text{otherwise} \\end{cases}
\\]
<p>This pulse has area 1 for every \\(\\epsilon > 0\\). The Dirac delta is the idealized limit: \\(\\delta(t) = \\lim_{\\epsilon \\to 0^+} d_\\epsilon(t)\\).</p>

<div class="env-block definition">
    <div class="env-title">Definition (Dirac Delta Function)</div>
    <div class="env-body">
        <p>The <strong>Dirac delta function</strong> \\(\\delta(t - c)\\) (technically a distribution, not a function) is characterized by:</p>
        <ol>
            <li>\\(\\delta(t - c) = 0\\) for \\(t \\ne c\\)</li>
            <li>\\(\\displaystyle\\int_{-\\infty}^{\\infty} \\delta(t - c)\\, \\phi(t)\\, dt = \\phi(c)\\) for any continuous function \\(\\phi\\) (the <strong>sifting property</strong>)</li>
        </ol>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.3 (Laplace Transform of \\(\\delta(t-c)\\))</div>
    <div class="env-body">
        <p>For \\(c \\ge 0\\),</p>
        \\[
        \\mathcal{L}\\{\\delta(t - c)\\} = e^{-cs}.
        \\]
        <p>In particular, \\(\\mathcal{L}\\{\\delta(t)\\} = 1\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>By the sifting property with \\(\\phi(t) = e^{-st}\\):</p>
        \\[
        \\mathcal{L}\\{\\delta(t-c)\\} = \\int_0^\\infty e^{-st} \\delta(t-c)\\, dt = e^{-sc}.
        \\]
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>The Impulse Response</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Impulse Response)</div>
    <div class="env-body">
        <p>The <strong>impulse response</strong> (or Green's function) \\(h(t)\\) of a linear system \\(Ly = f\\) is the solution when \\(f(t) = \\delta(t)\\) and all initial conditions are zero. It completely characterizes the system.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Impulse Response of a Damped Oscillator</div>
    <div class="env-body">
        <p>Solve \\(y'' + 2y' + 5y = \\delta(t)\\), \\(y(0) = 0\\), \\(y'(0) = 0\\).</p>
        <p><strong>Transform:</strong> \\(s^2 Y + 2sY + 5Y = 1\\), so \\(Y = \\frac{1}{s^2 + 2s + 5} = \\frac{1}{(s+1)^2 + 4}\\).</p>
        <p><strong>Invert:</strong> \\(y(t) = h(t) = \\frac{1}{2} e^{-t} \\sin 2t\\), for \\(t \\ge 0\\).</p>
        <p>The impulse "kicks" the system, which then undergoes damped oscillation. The response decays at rate \\(e^{-t}\\) while oscillating with frequency 2.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Why the Impulse Response Matters</div>
    <div class="env-body">
        <p>If you know \\(h(t)\\), you can find the response to <em>any</em> forcing \\(f(t)\\) via the convolution \\(y(t) = (h * f)(t)\\). This is the subject of the next section. The impulse response is the system's "DNA."</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-impulse-response"></div>
`,
            visualizations: [
                {
                    id: 'viz-impulse-response',
                    title: 'Impulse Response of a Damped Oscillator',
                    description: 'The impulse response h(t) of y\'\' + 2\u03b6\u03c9y\' + \u03c9\u00b2y = \u03b4(t). Adjust damping ratio \u03b6 and natural frequency \u03c9 to see underdamped, critically damped, and overdamped responses.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 60, originY: 180, scale: 30
                        });

                        var zeta = 0.3;
                        var omega = 3.0;
                        var tMax = 8;

                        VizEngine.createSlider(controls, '\u03b6 (damping)', 0.05, 2.0, zeta, 0.05, function(v) {
                            zeta = v; draw();
                        });
                        VizEngine.createSlider(controls, '\u03c9 (frequency)', 1, 6, omega, 0.1, function(v) {
                            omega = v; draw();
                        });

                        function impulseResponse(t) {
                            if (t < 0) return 0;
                            var z = zeta, w = omega;
                            if (z < 1) {
                                // Underdamped
                                var wd = w * Math.sqrt(1 - z * z);
                                return (1 / wd) * Math.exp(-z * w * t) * Math.sin(wd * t);
                            } else if (Math.abs(z - 1) < 0.01) {
                                // Critically damped
                                return t * Math.exp(-w * t);
                            } else {
                                // Overdamped
                                var s1 = -z * w + w * Math.sqrt(z * z - 1);
                                var s2 = -z * w - w * Math.sqrt(z * z - 1);
                                return (Math.exp(s1 * t) - Math.exp(s2 * t)) / (s1 - s2);
                            }
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(60, 180); ctx.lineTo(viz.width - 10, 180); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(60, 10); ctx.lineTo(60, viz.height - 10); ctx.stroke();

                            // t-axis ticks
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var t = 0; t <= tMax; t++) {
                                var sx = 60 + t * (viz.width - 80) / tMax;
                                ctx.fillText(t.toString(), sx, 184);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(sx, 10); ctx.lineTo(sx, viz.height - 10); ctx.stroke();
                            }
                            viz.screenText('t', viz.width - 10, 194, viz.colors.text, 12, 'right');

                            // Find max for scaling
                            var hMax = 0;
                            for (var i = 0; i <= 200; i++) {
                                var tt = tMax * i / 200;
                                hMax = Math.max(hMax, Math.abs(impulseResponse(tt)));
                            }
                            var yScale = hMax > 0.01 ? 140 / hMax : 140;

                            // Draw impulse arrow at t=0
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(60, 180); ctx.lineTo(60, 30); ctx.stroke();
                            ctx.fillStyle = viz.colors.red;
                            ctx.beginPath(); ctx.moveTo(60, 25); ctx.lineTo(54, 38); ctx.lineTo(66, 38); ctx.closePath(); ctx.fill();
                            viz.screenText('\u03b4(t)', 74, 28, viz.colors.red, 11, 'left');

                            // Plot impulse response
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var steps = 500;
                            for (var i = 0; i <= steps; i++) {
                                var tt = tMax * i / steps;
                                var hh = impulseResponse(tt);
                                var sx = 60 + tt * (viz.width - 80) / tMax;
                                var sy = 180 - hh * yScale;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Envelope for underdamped
                            if (zeta < 1) {
                                var wd = omega * Math.sqrt(1 - zeta * zeta);
                                ctx.strokeStyle = viz.colors.teal + '66'; ctx.lineWidth = 1; ctx.setLineDash([4, 3]);
                                ctx.beginPath();
                                for (var i = 0; i <= steps; i++) {
                                    var tt = tMax * i / steps;
                                    var env = (1 / wd) * Math.exp(-zeta * omega * tt);
                                    var sx = 60 + tt * (viz.width - 80) / tMax;
                                    var sy = 180 - env * yScale;
                                    if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                                ctx.beginPath();
                                for (var i = 0; i <= steps; i++) {
                                    var tt = tMax * i / steps;
                                    var env = -(1 / wd) * Math.exp(-zeta * omega * tt);
                                    var sx = 60 + tt * (viz.width - 80) / tMax;
                                    var sy = 180 - env * yScale;
                                    if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            // Label
                            var regime = zeta < 0.99 ? 'underdamped' : (zeta < 1.01 ? 'critically damped' : 'overdamped');
                            viz.screenText('h(t) = impulse response (' + regime + ')', viz.width / 2, viz.height - 10, viz.colors.white, 11, 'center');
                            viz.screenText('\u03b6 = ' + zeta.toFixed(2) + ', \u03c9 = ' + omega.toFixed(1), viz.width / 2, viz.height - 26, viz.colors.teal, 10, 'center');
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(y\' + 3y = 4\\delta(t - 2)\\), \\(y(0) = 1\\).',
                    hint: 'Transform: \\((s+3)Y - 1 = 4e^{-2s}\\). Solve for \\(Y\\) and invert each term.',
                    solution: '\\(Y = \\frac{1}{s+3} + \\frac{4e^{-2s}}{s+3}\\). Inverting: \\(y(t) = e^{-3t} + 4\\,u_2(t)\\,e^{-3(t-2)}\\). Before the impulse (\\(t < 2\\)), the solution decays exponentially. At \\(t = 2\\), the delta impulse causes a jump of magnitude 4 in \\(y\'\\), which manifests as a discontinuity in the solution\'s derivative and a sudden increase in \\(y\\).'
                },
                {
                    question: 'Show that the impulse response of \\(y\'\' + \\omega^2 y = \\delta(t)\\) is \\(h(t) = \\frac{1}{\\omega}\\sin(\\omega t)\\) for \\(t \\ge 0\\). What happens as \\(\\omega \\to 0\\)?',
                    hint: 'Transform with zero ICs to get \\(Y = \\frac{1}{s^2 + \\omega^2}\\). Use the standard inverse. For the limit, recall \\(\\lim_{\\omega \\to 0} \\frac{\\sin(\\omega t)}{\\omega} = t\\).',
                    solution: 'With zero ICs: \\(s^2 Y + \\omega^2 Y = 1\\), so \\(Y = \\frac{1}{s^2 + \\omega^2}\\). Inverse: \\(h(t) = \\frac{1}{\\omega}\\sin(\\omega t)\\). As \\(\\omega \\to 0\\), \\(h(t) \\to t\\), which is the impulse response of \\(y\'\' = \\delta(t)\\), i.e., a ramp. The "stiffer" the spring (larger \\(\\omega\\)), the smaller and faster the oscillations.'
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
<h2>Convolution and the Convolution Theorem</h2>

<div class="env-block intuition">
    <div class="env-title">The Big Idea</div>
    <div class="env-body">
        <p>The impulse response \\(h(t)\\) tells you what the system does when you flick it once. If you apply a continuous forcing \\(f(t)\\), think of \\(f\\) as a continuous stream of tiny impulses: at each moment \\(\\tau\\), a small impulse of strength \\(f(\\tau)\\,d\\tau\\) is applied. Each impulse produces a delayed copy of \\(h\\), scaled by \\(f(\\tau)\\). The total response is the integral of all these copies: that integral is the <em>convolution</em>.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Convolution)</div>
    <div class="env-body">
        <p>The <strong>convolution</strong> of two functions \\(f\\) and \\(g\\) is</p>
        \\[
        (f * g)(t) = \\int_0^t f(\\tau)\\, g(t - \\tau)\\, d\\tau.
        \\]
    </div>
</div>

<p>The convolution is commutative: \\(f * g = g * f\\). To see this, substitute \\(u = t - \\tau\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.4 (Convolution Theorem)</div>
    <div class="env-body">
        <p>If \\(\\mathcal{L}\\{f\\} = F(s)\\) and \\(\\mathcal{L}\\{g\\} = G(s)\\), then</p>
        \\[
        \\mathcal{L}\\{f * g\\} = F(s) \\cdot G(s).
        \\]
        <p>Equivalently, \\(\\mathcal{L}^{-1}\\{F(s)\\,G(s)\\} = (f * g)(t)\\).</p>
    </div>
</div>

<p>This is remarkable: convolution (an integral) in the time domain corresponds to simple multiplication in the \\(s\\)-domain. This is the frequency-domain analogue of the fact that the Laplace transform turns differentiation into multiplication by \\(s\\).</p>

<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body">
        \\[
        F(s)G(s) = \\int_0^\\infty e^{-s\\tau} f(\\tau)\\,d\\tau \\cdot \\int_0^\\infty e^{-su} g(u)\\,du = \\int_0^\\infty \\int_0^\\infty e^{-s(\\tau + u)} f(\\tau)\\,g(u)\\,d\\tau\\,du.
        \\]
        <p>Change variables: \\(t = \\tau + u\\), \\(\\tau = \\tau\\). The region \\(\\tau \\ge 0, u \\ge 0\\) becomes \\(0 \\le \\tau \\le t\\), \\(t \\ge 0\\):</p>
        \\[
        = \\int_0^\\infty e^{-st} \\int_0^t f(\\tau)\\,g(t - \\tau)\\,d\\tau\\,dt = \\mathcal{L}\\{f * g\\}.
        \\]
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>Using Convolution to Solve IVPs</h3>

<div class="env-block example">
    <div class="env-title">Example: Response via Convolution</div>
    <div class="env-body">
        <p>Find \\(\\mathcal{L}^{-1}\\left\\{\\frac{1}{s^2(s^2 + 1)}\\right\\}\\).</p>
        <p>Write this as \\(F(s) \\cdot G(s)\\) where \\(F = 1/s^2\\) and \\(G = 1/(s^2 + 1)\\). Then \\(f(t) = t\\) and \\(g(t) = \\sin t\\).</p>
        \\[
        (f * g)(t) = \\int_0^t \\tau \\sin(t - \\tau)\\, d\\tau = t - \\sin t.
        \\]
        <p>(Evaluate by integration by parts.)</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: General Forcing via Convolution</div>
    <div class="env-body">
        <p>The solution to \\(y'' + \\omega^2 y = f(t)\\), \\(y(0) = 0\\), \\(y'(0) = 0\\) is</p>
        \\[
        y(t) = \\frac{1}{\\omega} \\int_0^t f(\\tau) \\sin\\bigl(\\omega(t - \\tau)\\bigr)\\, d\\tau = \\frac{1}{\\omega}(f * \\sin \\omega t).
        \\]
        <p>This holds for <em>any</em> forcing \\(f(t)\\) whatsoever, including discontinuous and impulsive ones. The impulse response \\(h(t) = \\frac{1}{\\omega}\\sin(\\omega t)\\) does all the work.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-convolution-animation"></div>
`,
            visualizations: [
                {
                    id: 'viz-convolution-animation',
                    title: 'Convolution: Flip, Shift, Multiply, Integrate',
                    description: 'Watch convolution (f*g)(t) being computed. The blue curve is f(\u03c4), the orange curve is g(t\u2212\u03c4) (g flipped and shifted). The green shaded area is the product f(\u03c4)\u00b7g(t\u2212\u03c4), whose integral gives the convolution value at the current t (red dot on the bottom plot).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            originX: 60, originY: 140, scale: 40
                        });

                        var tSlide = 1.0;
                        var funcChoice = 0; // 0: f=1[0,1]*g=1[0,1], 1: f=exp(-t)*g=sin(t), 2: f=t*g=sin(t)

                        var funcNames = ['f=pulse, g=pulse', 'f=e^(-t), g=sin(t)', 'f=t, g=sin(t)'];
                        VizEngine.createSlider(controls, 't', 0, 6, tSlide, 0.05, function(v) {
                            tSlide = v; draw();
                        });

                        var funcBtn = VizEngine.createButton(controls, funcNames[funcChoice], function() {
                            funcChoice = (funcChoice + 1) % 3;
                            funcBtn.textContent = funcNames[funcChoice];
                            draw();
                        });

                        function fFunc(tau) {
                            if (funcChoice === 0) return (tau >= 0 && tau <= 1) ? 1 : 0;
                            if (funcChoice === 1) return tau >= 0 ? Math.exp(-tau) : 0;
                            return tau >= 0 ? tau : 0;
                        }

                        function gFunc(tau) {
                            if (funcChoice === 0) return (tau >= 0 && tau <= 1) ? 1 : 0;
                            return tau >= 0 ? Math.sin(tau) : 0;
                        }

                        function gFlipped(tau, t) {
                            return gFunc(t - tau);
                        }

                        function convolution(t) {
                            // Numerical integration
                            var n = 200;
                            var a = 0, b = Math.max(t, 0);
                            if (b <= 0) return 0;
                            var dt = b / n;
                            var sum = 0;
                            for (var i = 0; i <= n; i++) {
                                var tau = a + i * dt;
                                var val = fFunc(tau) * gFunc(t - tau);
                                sum += val * (i === 0 || i === n ? 0.5 : 1);
                            }
                            return sum * dt;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var t = tSlide;

                            // Top panel: f(tau), g(t-tau), and product
                            var topY = 130; // y-axis zero
                            var topH = 100;
                            var leftX = 60;
                            var plotW = viz.width - 80;
                            var tauMax = 6;

                            // Top panel axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(leftX, topY); ctx.lineTo(leftX + plotW, topY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(leftX, topY - topH); ctx.lineTo(leftX, topY + 40); ctx.stroke();
                            viz.screenText('\u03c4', leftX + plotW + 5, topY, viz.colors.text, 11, 'left');
                            viz.screenText('Top: f(\u03c4) and g(t\u2212\u03c4)', viz.width / 2, 10, viz.colors.white, 11, 'center');

                            function tauToX(tau) { return leftX + (tau / tauMax) * plotW; }
                            function valToY(v) { return topY - v * topH / 1.5; }

                            // Draw f(tau) - blue
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath();
                            var steps = 300;
                            for (var i = 0; i <= steps; i++) {
                                var tau = tauMax * i / steps;
                                var val = fFunc(tau);
                                var sx = tauToX(tau), sy = valToY(val);
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();
                            viz.screenText('f(\u03c4)', tauToX(0.5), valToY(1.3), viz.colors.blue, 10, 'center');

                            // Draw g(t - tau) - orange
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var tau = tauMax * i / steps;
                                var val = gFlipped(tau, t);
                                var sx = tauToX(tau), sy = valToY(val);
                                if (!isFinite(sy)) continue;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();
                            viz.screenText('g(t\u2212\u03c4)', tauToX(Math.max(t - 0.5, 0.5)), valToY(1.3), viz.colors.orange, 10, 'center');

                            // Shade product region - green
                            ctx.fillStyle = viz.colors.green + '44';
                            ctx.beginPath();
                            ctx.moveTo(tauToX(0), topY);
                            for (var i = 0; i <= steps; i++) {
                                var tau = Math.max(t, 0) * i / steps;
                                var prod = fFunc(tau) * gFlipped(tau, t);
                                ctx.lineTo(tauToX(tau), valToY(prod));
                            }
                            ctx.lineTo(tauToX(Math.max(t, 0)), topY);
                            ctx.closePath();
                            ctx.fill();

                            // Vertical line at current t
                            ctx.strokeStyle = viz.colors.red + '88'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
                            ctx.beginPath(); ctx.moveTo(tauToX(t), topY - topH); ctx.lineTo(tauToX(t), topY + 40); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('t=' + t.toFixed(1), tauToX(t), topY + 38, viz.colors.red, 10, 'center');

                            // Bottom panel: convolution result
                            var botY = 330;
                            var botH = 80;

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(leftX, botY); ctx.lineTo(leftX + plotW, botY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(leftX, botY - botH); ctx.lineTo(leftX, botY + 30); ctx.stroke();
                            viz.screenText('t', leftX + plotW + 5, botY, viz.colors.text, 11, 'left');
                            viz.screenText('Bottom: (f*g)(t)', viz.width / 2, botY - botH - 15, viz.colors.white, 11, 'center');

                            // t-axis ticks
                            ctx.fillStyle = viz.colors.text; ctx.font = '9px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var ti = 0; ti <= 6; ti++) {
                                var sx = tauToX(ti);
                                ctx.fillText(ti.toString(), sx, botY + 3);
                            }

                            // Compute convolution curve and find max for scaling
                            var convVals = [];
                            var convMax = 0.01;
                            for (var i = 0; i <= steps; i++) {
                                var tt = tauMax * i / steps;
                                var cv = convolution(tt);
                                convVals.push(cv);
                                convMax = Math.max(convMax, Math.abs(cv));
                            }

                            // Plot convolution curve up to current t
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var tIdx = Math.round(t / tauMax * steps);
                            for (var i = 0; i <= Math.min(tIdx, steps); i++) {
                                var tt = tauMax * i / steps;
                                var sx = tauToX(tt);
                                var sy = botY - convVals[i] * botH / (convMax * 1.2);
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Future part as dashed
                            if (tIdx < steps) {
                                ctx.strokeStyle = viz.colors.red + '44'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
                                ctx.beginPath();
                                for (var i = tIdx; i <= steps; i++) {
                                    var tt = tauMax * i / steps;
                                    var sx = tauToX(tt);
                                    var sy = botY - convVals[i] * botH / (convMax * 1.2);
                                    if (i === tIdx) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            // Current point
                            var currConv = convolution(t);
                            var dotX = tauToX(t);
                            var dotY = botY - currConv * botH / (convMax * 1.2);
                            ctx.fillStyle = viz.colors.red;
                            ctx.beginPath(); ctx.arc(dotX, dotY, 5, 0, Math.PI * 2); ctx.fill();
                            viz.screenText('(f*g)(' + t.toFixed(1) + ') = ' + currConv.toFixed(3), dotX + 10, dotY - 10, viz.colors.red, 10, 'left');
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute the convolution \\((f * g)(t)\\) where \\(f(t) = e^{-t}\\) and \\(g(t) = \\sin t\\) for \\(t \\ge 0\\), both by direct integration and by using the convolution theorem.',
                    hint: 'For the direct method, integrate \\(\\int_0^t e^{-\\tau} \\sin(t - \\tau)\\, d\\tau\\) using the product-to-sum identity or integration by parts twice. For the convolution theorem, multiply \\(F(s) = 1/(s+1)\\) by \\(G(s) = 1/(s^2+1)\\) and invert.',
                    solution: 'By the convolution theorem: \\(\\mathcal{L}\\{f * g\\} = \\frac{1}{(s+1)(s^2+1)}\\). Partial fractions: \\(\\frac{1}{(s+1)(s^2+1)} = \\frac{1/2}{s+1} - \\frac{s-1}{2(s^2+1)} = \\frac{1/2}{s+1} - \\frac{1}{2}\\frac{s}{s^2+1} + \\frac{1}{2}\\frac{1}{s^2+1}\\). Inverting: \\((f*g)(t) = \\frac{1}{2}(e^{-t} - \\cos t + \\sin t)\\).'
                },
                {
                    question: 'Use the convolution theorem to solve \\(y\'\' + 4y = g(t)\\), \\(y(0) = 0\\), \\(y\'(0) = 0\\), expressing the answer as an integral involving \\(g\\).',
                    hint: 'The transfer function is \\(H(s) = 1/(s^2 + 4)\\), so \\(Y(s) = H(s)G(s)\\). Invert using convolution.',
                    solution: 'Transforming: \\(Y(s) = \\frac{G(s)}{s^2 + 4}\\). Since \\(\\mathcal{L}^{-1}\\{1/(s^2+4)\\} = \\frac{1}{2}\\sin 2t\\), the convolution theorem gives \\(y(t) = \\frac{1}{2}\\int_0^t g(\\tau) \\sin 2(t - \\tau)\\, d\\tau\\). This is valid for <em>any</em> forcing \\(g(t)\\).'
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
<h2>Transfer Functions and System Characterization</h2>

<div class="env-block intuition">
    <div class="env-title">The System as a Black Box</div>
    <div class="env-body">
        <p>From the convolution theorem, a linear time-invariant (LTI) system with zero initial conditions satisfies \\(Y(s) = H(s) \\cdot F(s)\\), where \\(H(s) = \\mathcal{L}\\{h(t)\\}\\) is the Laplace transform of the impulse response. The function \\(H(s)\\) is called the <strong>transfer function</strong>. It encodes <em>everything</em> about the system's input-output behavior. You do not need to know the internal structure; \\(H(s)\\) suffices.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Transfer Function)</div>
    <div class="env-body">
        <p>For the linear constant-coefficient ODE \\(a_n y^{(n)} + \\cdots + a_1 y' + a_0 y = f(t)\\) with zero initial conditions, the <strong>transfer function</strong> is</p>
        \\[
        H(s) = \\frac{Y(s)}{F(s)} = \\frac{1}{a_n s^n + \\cdots + a_1 s + a_0} = \\frac{1}{P(s)},
        \\]
        <p>where \\(P(s)\\) is the characteristic polynomial.</p>
    </div>
</div>

<h3>Poles, Zeros, and Stability</h3>

<p>The transfer function is a rational function of \\(s\\). Its properties are determined by:</p>

<ul>
    <li><strong>Poles:</strong> values of \\(s\\) where \\(H(s) \\to \\infty\\), i.e., roots of the characteristic polynomial \\(P(s)\\). These determine the system's natural modes.</li>
    <li><strong>Zeros:</strong> values of \\(s\\) where \\(H(s) = 0\\). These determine which input frequencies are blocked.</li>
</ul>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.5 (Stability from Poles)</div>
    <div class="env-body">
        <p>The system is <strong>BIBO stable</strong> (bounded input produces bounded output) if and only if all poles of \\(H(s)\\) have negative real parts, i.e., all poles lie in the open left half of the complex \\(s\\)-plane.</p>
    </div>
</div>

<h3>Frequency Response and Bode Plots</h3>

<p>To see how the system responds to a sinusoidal input \\(f(t) = \\sin(\\omega t)\\), evaluate \\(H(s)\\) at \\(s = j\\omega\\) (where \\(j = \\sqrt{-1}\\)):</p>

<div class="env-block definition">
    <div class="env-title">Definition (Frequency Response)</div>
    <div class="env-body">
        <p>The <strong>frequency response</strong> is \\(H(j\\omega)\\). Its magnitude \\(|H(j\\omega)|\\) gives the <strong>gain</strong> (amplitude ratio) and its argument \\(\\angle H(j\\omega)\\) gives the <strong>phase shift</strong> at frequency \\(\\omega\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Second-Order System</div>
    <div class="env-body">
        <p>For \\(y'' + 2\\zeta\\omega_n y' + \\omega_n^2 y = f(t)\\):</p>
        \\[
        H(s) = \\frac{1}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}, \\quad H(j\\omega) = \\frac{1}{\\omega_n^2 - \\omega^2 + 2j\\zeta\\omega_n\\omega}.
        \\]
        <p>The gain is</p>
        \\[
        |H(j\\omega)| = \\frac{1}{\\sqrt{(\\omega_n^2 - \\omega^2)^2 + (2\\zeta\\omega_n\\omega)^2}}.
        \\]
        <p>At \\(\\omega = \\omega_n\\) (resonance): \\(|H(j\\omega_n)| = \\frac{1}{2\\zeta\\omega_n^2}\\). Small damping (\\(\\zeta \\ll 1\\)) produces a large resonance peak.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Bode Plots</div>
    <div class="env-body">
        <p>A <strong>Bode plot</strong> displays gain (in decibels: \\(20\\log_{10}|H|\\)) and phase (in degrees) versus \\(\\log\\omega\\). These are the standard tool in control engineering for analyzing how a system amplifies or attenuates different frequency components of the input.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-transfer-function"></div>
`,
            visualizations: [
                {
                    id: 'viz-transfer-function',
                    title: 'Transfer Function: Pole-Zero Map and Bode Plot',
                    description: 'Left: poles (\u00d7) in the complex s-plane. Poles in the left half-plane mean stability. Right: Bode magnitude plot showing gain |H(j\u03c9)| vs frequency. Adjust damping \u03b6 and natural frequency \u03c9n.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var zeta = 0.2;
                        var wn = 3.0;

                        VizEngine.createSlider(controls, '\u03b6 (damping)', 0.05, 2.0, zeta, 0.05, function(v) {
                            zeta = v; draw();
                        });
                        VizEngine.createSlider(controls, '\u03c9n', 1, 8, wn, 0.1, function(v) {
                            wn = v; draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // === Left panel: s-plane pole-zero map ===
                            var paneW = 240, paneH = 340;
                            var pcx = 120, pcy = 190;
                            var pscale = 25;

                            // Frame
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            ctx.strokeRect(10, 20, paneW, paneH);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(10, pcy); ctx.lineTo(10 + paneW, pcy); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(pcx, 20); ctx.lineTo(pcx, 20 + paneH); ctx.stroke();
                            viz.screenText('Re(s)', 10 + paneW - 5, pcy + 14, viz.colors.text, 9, 'right');
                            viz.screenText('Im(s)', pcx + 8, 28, viz.colors.text, 9, 'left');
                            viz.screenText('s-plane', pcx, 14, viz.colors.white, 11, 'center');

                            // Shade left half plane (stable region)
                            ctx.fillStyle = viz.colors.green + '11';
                            ctx.fillRect(10, 20, pcx - 10, paneH);

                            // Grid
                            ctx.fillStyle = viz.colors.text; ctx.font = '8px -apple-system,sans-serif';
                            for (var gv = -4; gv <= 4; gv++) {
                                if (gv === 0) continue;
                                var gx = pcx + gv * pscale;
                                if (gx > 10 && gx < 10 + paneW) {
                                    ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.3;
                                    ctx.beginPath(); ctx.moveTo(gx, 20); ctx.lineTo(gx, 20 + paneH); ctx.stroke();
                                    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                    ctx.fillText(gv.toString(), gx, pcy + 3);
                                }
                                var gy = pcy - gv * pscale;
                                if (gy > 20 && gy < 20 + paneH) {
                                    ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.3;
                                    ctx.beginPath(); ctx.moveTo(10, gy); ctx.lineTo(10 + paneW, gy); ctx.stroke();
                                    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                                    ctx.fillText(gv + 'j', pcx - 3, gy);
                                }
                            }

                            // Compute poles: s = -zeta*wn +/- wn*sqrt(zeta^2 - 1)
                            var sigma = -zeta * wn;
                            var poles = [];
                            if (zeta < 1) {
                                var wd = wn * Math.sqrt(1 - zeta * zeta);
                                poles.push([sigma, wd]);
                                poles.push([sigma, -wd]);
                            } else if (Math.abs(zeta - 1) < 0.02) {
                                poles.push([sigma, 0]);
                                poles.push([sigma, 0]); // repeated
                            } else {
                                var disc = wn * Math.sqrt(zeta * zeta - 1);
                                poles.push([sigma + disc, 0]);
                                poles.push([sigma - disc, 0]);
                            }

                            // Draw poles
                            for (var pi = 0; pi < poles.length; pi++) {
                                var px = pcx + poles[pi][0] * pscale;
                                var py = pcy - poles[pi][1] * pscale;
                                var pColor = poles[pi][0] < 0 ? viz.colors.green : viz.colors.red;
                                // Draw X
                                ctx.strokeStyle = pColor; ctx.lineWidth = 2.5;
                                var cs = 6;
                                ctx.beginPath(); ctx.moveTo(px - cs, py - cs); ctx.lineTo(px + cs, py + cs); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(px + cs, py - cs); ctx.lineTo(px - cs, py + cs); ctx.stroke();
                            }

                            var stableText = poles.every(function(p) { return p[0] < 0; }) ? 'STABLE' : 'UNSTABLE';
                            var stableColor = stableText === 'STABLE' ? viz.colors.green : viz.colors.red;
                            viz.screenText(stableText, pcx, 20 + paneH - 10, stableColor, 12, 'center');

                            // === Right panel: Bode magnitude plot ===
                            var rLeft = 280, rTop = 30, rW = 260, rH = 300;

                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            ctx.strokeRect(rLeft, rTop, rW, rH);
                            viz.screenText('Bode Magnitude', rLeft + rW / 2, 14, viz.colors.white, 11, 'center');

                            // Log frequency axis: omega from 0.1 to 50
                            var wMin = 0.1, wMax = 50;
                            var logMin = Math.log10(wMin), logMax = Math.log10(wMax);
                            var dbMin = -40, dbMax = 40;

                            function wToX(w) { return rLeft + (Math.log10(w) - logMin) / (logMax - logMin) * rW; }
                            function dbToY(db) { return rTop + rH - (db - dbMin) / (dbMax - dbMin) * rH; }

                            // Grid lines
                            ctx.fillStyle = viz.colors.text; ctx.font = '8px -apple-system,sans-serif';
                            // Frequency grid
                            var wTicks = [0.1, 0.5, 1, 2, 5, 10, 20, 50];
                            for (var wi = 0; wi < wTicks.length; wi++) {
                                var wx = wToX(wTicks[wi]);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.3;
                                ctx.beginPath(); ctx.moveTo(wx, rTop); ctx.lineTo(wx, rTop + rH); ctx.stroke();
                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText(wTicks[wi].toString(), wx, rTop + rH + 3);
                            }
                            viz.screenText('\u03c9 (rad/s)', rLeft + rW / 2, rTop + rH + 18, viz.colors.text, 9, 'center');

                            // dB grid
                            for (var db = -40; db <= 40; db += 10) {
                                var dy = dbToY(db);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.3;
                                ctx.beginPath(); ctx.moveTo(rLeft, dy); ctx.lineTo(rLeft + rW, dy); ctx.stroke();
                                ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                                ctx.fillText(db + ' dB', rLeft - 3, dy);
                            }

                            // 0 dB line
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            var zeroDbY = dbToY(0);
                            ctx.beginPath(); ctx.moveTo(rLeft, zeroDbY); ctx.lineTo(rLeft + rW, zeroDbY); ctx.stroke();

                            // Plot |H(jw)| in dB
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var bSteps = 400;
                            for (var i = 0; i <= bSteps; i++) {
                                var logW = logMin + (logMax - logMin) * i / bSteps;
                                var w = Math.pow(10, logW);
                                var denom2 = Math.pow(wn * wn - w * w, 2) + Math.pow(2 * zeta * wn * w, 2);
                                var mag = 1 / Math.sqrt(denom2);
                                var db = 20 * Math.log10(mag);
                                db = Math.max(dbMin - 5, Math.min(dbMax + 5, db));
                                var bx = wToX(w), by = dbToY(db);
                                if (i === 0) ctx.moveTo(bx, by); else ctx.lineTo(bx, by);
                            }
                            ctx.stroke();

                            // Mark resonance peak
                            if (zeta < 1 / Math.sqrt(2)) {
                                var wRes = wn * Math.sqrt(1 - 2 * zeta * zeta);
                                if (wRes > wMin && wRes < wMax) {
                                    var denom2Res = Math.pow(wn * wn - wRes * wRes, 2) + Math.pow(2 * zeta * wn * wRes, 2);
                                    var peakMag = 1 / Math.sqrt(denom2Res);
                                    var peakDb = 20 * Math.log10(peakMag);
                                    var prx = wToX(wRes), pry = dbToY(peakDb);
                                    ctx.fillStyle = viz.colors.orange;
                                    ctx.beginPath(); ctx.arc(prx, pry, 4, 0, Math.PI * 2); ctx.fill();
                                    viz.screenText('peak: ' + peakDb.toFixed(1) + ' dB', prx + 5, pry - 10, viz.colors.orange, 9, 'left');
                                }
                            }

                            // Mark natural frequency
                            var wnX = wToX(wn);
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
                            ctx.beginPath(); ctx.moveTo(wnX, rTop); ctx.lineTo(wnX, rTop + rH); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('\u03c9n', wnX, rTop + rH + 28, viz.colors.teal, 9, 'center');
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the transfer function \\(H(s)\\) for the system \\(y\'\' + 3y\' + 2y = f(t)\\). Locate the poles and determine stability.',
                    hint: 'The characteristic polynomial is \\(s^2 + 3s + 2 = (s+1)(s+2)\\). The poles are the roots.',
                    solution: '\\(H(s) = \\frac{1}{s^2 + 3s + 2} = \\frac{1}{(s+1)(s+2)}\\). Poles at \\(s = -1\\) and \\(s = -2\\), both in the left half-plane. The system is BIBO stable. Partial fractions: \\(H(s) = \\frac{1}{s+1} - \\frac{1}{s+2}\\), so the impulse response is \\(h(t) = e^{-t} - e^{-2t}\\), which decays to zero.'
                },
                {
                    question: 'For the system \\(y\'\' + 2\\zeta\\omega_n y\' + \\omega_n^2 y = f(t)\\) with \\(\\omega_n = 4\\) and \\(\\zeta = 0.1\\), find the resonance frequency and the peak gain \\(|H(j\\omega)|\\).',
                    hint: 'The resonance frequency for an underdamped second-order system is \\(\\omega_r = \\omega_n\\sqrt{1 - 2\\zeta^2}\\). The peak gain is \\(|H(j\\omega_r)| = \\frac{1}{2\\zeta\\omega_n^2\\sqrt{1-\\zeta^2}}\\).',
                    solution: '\\(\\omega_r = 4\\sqrt{1 - 2(0.1)^2} = 4\\sqrt{0.98} \\approx 3.96\\) rad/s. Peak gain: \\(|H(j\\omega_r)| = \\frac{1}{2(0.1)(16)\\sqrt{1 - 0.01}} = \\frac{1}{3.2 \\cdot 0.995} \\approx 0.314\\). In dB: \\(20\\log_{10}(0.314) \\approx -10.1\\) dB. With light damping \\(\\zeta = 0.1\\), the resonance peak is sharp but not extremely tall since the gain normalization already includes \\(\\omega_n^2 = 16\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge to Systems
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge to Systems',
            content: `
<h2>Bridge: From Transforms to Systems of ODEs</h2>

<div class="env-block intuition">
    <div class="env-title">Two Paths Forward</div>
    <div class="env-body">
        <p>We have now completed the "transforms" toolkit. Looking back at Chapters 10-11, the Laplace transform gave us a systematic way to handle initial value problems, discontinuous forcing, impulses, and frequency-domain analysis. Looking forward, Chapter 12 opens a fundamentally different perspective: instead of one higher-order ODE, we work with <em>systems</em> of first-order ODEs.</p>
        <p>These two perspectives are not in competition; they are deeply intertwined. The transfer function \\(H(s)\\) is the scalar version of a matrix transfer function. Phase portraits generalize the \\(s\\)-plane pole analysis. And convolution becomes matrix convolution.</p>
    </div>
</div>

<h3>Converting a Single ODE to a System</h3>

<p>Any \\(n\\)-th order ODE can be rewritten as a system of \\(n\\) first-order ODEs. For example, \\(y'' + 2\\zeta\\omega y' + \\omega^2 y = f(t)\\) becomes:</p>

\\[
\\begin{cases}
x_1' = x_2 \\\\
x_2' = -\\omega^2 x_1 - 2\\zeta\\omega\\, x_2 + f(t)
\\end{cases}
\\quad \\text{where } x_1 = y,\\; x_2 = y'.
\\]

<p>In matrix form: \\(\\mathbf{x}' = A\\mathbf{x} + \\mathbf{f}(t)\\), where</p>
\\[
A = \\begin{pmatrix} 0 & 1 \\\\ -\\omega^2 & -2\\zeta\\omega \\end{pmatrix}.
\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 11.6 (Eigenvalues = Poles)</div>
    <div class="env-body">
        <p>The eigenvalues of \\(A\\) are exactly the poles of the transfer function \\(H(s)\\). The characteristic polynomial \\(\\det(sI - A) = s^2 + 2\\zeta\\omega s + \\omega^2\\) is the same polynomial that appears in the denominator of \\(H(s)\\).</p>
    </div>
</div>

<p>This is not a coincidence. It is a fundamental structural fact that will become clearer in Chapter 12 when we study the matrix exponential \\(e^{At}\\).</p>

<h3>What the Laplace Transform Cannot Do</h3>

<p>The Laplace transform is powerful but has limits:</p>
<ul>
    <li><strong>Nonlinear ODEs:</strong> The transform relies on linearity. For \\(y' = y^2\\), there is no simple algebraic equation in \\(s\\).</li>
    <li><strong>Non-constant coefficients:</strong> If the ODE has variable coefficients (\\(t\\,y'' + y = 0\\)), the transform turns multiplication by \\(t\\) into \\(-d/ds\\), creating an ODE in \\(s\\) that may be no easier.</li>
    <li><strong>Qualitative behavior:</strong> Phase portraits and stability analysis of nonlinear systems require geometric methods, not transform methods.</li>
</ul>

<p>Chapters 12-19 develop the tools (systems, phase portraits, stability theory, bifurcations) needed for these problems.</p>

<h3>Summary of Key Results</h3>

<div class="env-block definition">
    <div class="env-title">Quick Reference: Laplace Transform Pairs (Chapter 11)</div>
    <div class="env-body">
        <table style="width:100%; border-collapse:collapse; margin:10px 0;">
            <tr style="border-bottom:1px solid #333;">
                <th style="text-align:left; padding:4px;">\\(f(t)\\)</th>
                <th style="text-align:left; padding:4px;">\\(F(s)\\)</th>
            </tr>
            <tr><td style="padding:4px;">\\(u_c(t)\\)</td><td style="padding:4px;">\\(e^{-cs}/s\\)</td></tr>
            <tr><td style="padding:4px;">\\(u_c(t)\\,f(t-c)\\)</td><td style="padding:4px;">\\(e^{-cs}F(s)\\)</td></tr>
            <tr><td style="padding:4px;">\\(\\delta(t - c)\\)</td><td style="padding:4px;">\\(e^{-cs}\\)</td></tr>
            <tr><td style="padding:4px;">\\((f * g)(t)\\)</td><td style="padding:4px;">\\(F(s)\\,G(s)\\)</td></tr>
        </table>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-ramp-response"></div>
<div class="viz-placeholder" data-viz="viz-periodic-forcing"></div>
`,
            visualizations: [
                {
                    id: 'viz-ramp-response',
                    title: 'Ramp Response: Gradual Turn-On',
                    description: 'Response of y\'\' + 2\u03b6\u03c9y\' + \u03c9\u00b2y to a ramp input r(t) = t\u00b7u(t). The ramp is the integral of a step, so the ramp response is the integral of the step response. Compare with the step response behavior.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 60, originY: 220, scale: 30
                        });

                        var zeta = 0.3;
                        var omega = 2.0;
                        var tMax = 10;

                        VizEngine.createSlider(controls, '\u03b6', 0.1, 2.0, zeta, 0.1, function(v) {
                            zeta = v; draw();
                        });
                        VizEngine.createSlider(controls, '\u03c9', 1, 5, omega, 0.1, function(v) {
                            omega = v; draw();
                        });

                        function rampResponse(t) {
                            if (t < 0) return 0;
                            var w = omega, z = zeta;
                            // Numerical simulation via RK4
                            // y'' + 2zw y' + w^2 y = t
                            var dt = 0.005;
                            var y = 0, v = 0;
                            var steps = Math.floor(t / dt);
                            for (var i = 0; i < steps; i++) {
                                var tt = i * dt;
                                var f1 = tt;
                                var k1v = f1 - 2 * z * w * v - w * w * y;
                                var k1y = v;
                                var f2 = tt + dt / 2;
                                var k2v = f2 - 2 * z * w * (v + k1v * dt / 2) - w * w * (y + k1y * dt / 2);
                                var k2y = v + k1v * dt / 2;
                                var k3v = f2 - 2 * z * w * (v + k2v * dt / 2) - w * w * (y + k2y * dt / 2);
                                var k3y = v + k2v * dt / 2;
                                var f4 = tt + dt;
                                var k4v = f4 - 2 * z * w * (v + k3v * dt) - w * w * (y + k3y * dt);
                                var k4y = v + k3v * dt;
                                v += dt / 6 * (k1v + 2 * k2v + 2 * k3v + k4v);
                                y += dt / 6 * (k1y + 2 * k2y + 2 * k3y + k4y);
                            }
                            return y;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(60, 220); ctx.lineTo(viz.width - 10, 220); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(60, 10); ctx.lineTo(60, viz.height - 10); ctx.stroke();

                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var t = 0; t <= tMax; t += 2) {
                                var sx = 60 + t * (viz.width - 80) / tMax;
                                ctx.fillText(t.toString(), sx, 224);
                            }

                            // Compute and find max
                            var vals = [];
                            var yMax = 0.01;
                            var steps = 200;
                            for (var i = 0; i <= steps; i++) {
                                var tt = tMax * i / steps;
                                var yy = rampResponse(tt);
                                vals.push(yy);
                                yMax = Math.max(yMax, Math.abs(yy));
                            }
                            var yScale = 180 / yMax;

                            // Plot ramp input
                            ctx.strokeStyle = viz.colors.orange + '88'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var tt = tMax * i / steps;
                                var sx = 60 + tt * (viz.width - 80) / tMax;
                                var ramp = tt;
                                var sy = 220 - ramp * yScale;
                                if (sy < 10) break;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('input: r(t) = t', viz.width - 60, 30, viz.colors.orange, 10, 'center');

                            // Plot response
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var tt = tMax * i / steps;
                                var sx = 60 + tt * (viz.width - 80) / tMax;
                                var sy = 220 - vals[i] * yScale;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            viz.screenText('y(t) (ramp response)', viz.width / 2, 10, viz.colors.blue, 11, 'center');
                            viz.screenText('\u03b6 = ' + zeta.toFixed(1) + ', \u03c9 = ' + omega.toFixed(1), viz.width / 2, viz.height - 8, viz.colors.teal, 10, 'center');
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-periodic-forcing',
                    title: 'Periodic Forcing: Square, Sawtooth, Triangle Waves',
                    description: 'Response of a damped oscillator y\'\' + 2\u03b6\u03c9y\' + \u03c9\u00b2y = f(t) to periodic forcing. Each periodic wave can be decomposed into a sum of step functions. Switch between wave types to see how the system responds.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 200, scale: 30
                        });

                        var zeta = 0.15;
                        var omega = 3.0;
                        var waveType = 0; // 0=square, 1=sawtooth, 2=triangle
                        var wavePeriod = 3.0;
                        var tMax = 15;

                        var waveNames = ['Square wave', 'Sawtooth wave', 'Triangle wave'];

                        VizEngine.createSlider(controls, '\u03b6', 0.05, 1.0, zeta, 0.05, function(v) {
                            zeta = v; draw();
                        });
                        VizEngine.createSlider(controls, '\u03c9', 1, 6, omega, 0.1, function(v) {
                            omega = v; draw();
                        });
                        VizEngine.createSlider(controls, 'Period T', 1, 6, wavePeriod, 0.5, function(v) {
                            wavePeriod = v; draw();
                        });
                        var waveBtn = VizEngine.createButton(controls, waveNames[waveType], function() {
                            waveType = (waveType + 1) % 3;
                            waveBtn.textContent = waveNames[waveType];
                            draw();
                        });

                        function forcing(t) {
                            var T = wavePeriod;
                            var phase = ((t % T) + T) % T; // phase in [0, T)
                            if (waveType === 0) { // square
                                return phase < T / 2 ? 1 : -1;
                            } else if (waveType === 1) { // sawtooth
                                return 2 * phase / T - 1;
                            } else { // triangle
                                return phase < T / 2 ? (4 * phase / T - 1) : (3 - 4 * phase / T);
                            }
                        }

                        function simulate() {
                            // RK4 simulation
                            var dt = 0.005;
                            var nSteps = Math.floor(tMax / dt);
                            var result = [];
                            var y = 0, v = 0;
                            var w = omega, z = zeta;
                            for (var i = 0; i <= nSteps; i++) {
                                var tt = i * dt;
                                if (i % 5 === 0) result.push([tt, y, forcing(tt)]);
                                var f1 = forcing(tt);
                                var k1v = f1 - 2 * z * w * v - w * w * y;
                                var k1y = v;
                                var f2 = forcing(tt + dt / 2);
                                var k2v = f2 - 2 * z * w * (v + k1v * dt / 2) - w * w * (y + k1y * dt / 2);
                                var k2y = v + k1v * dt / 2;
                                var k3v = f2 - 2 * z * w * (v + k2v * dt / 2) - w * w * (y + k2y * dt / 2);
                                var k3y = v + k2v * dt / 2;
                                var f4 = forcing(tt + dt);
                                var k4v = f4 - 2 * z * w * (v + k3v * dt) - w * w * (y + k3y * dt);
                                var k4y = v + k3v * dt;
                                v += dt / 6 * (k1v + 2 * k2v + 2 * k3v + k4v);
                                y += dt / 6 * (k1y + 2 * k2y + 2 * k3y + k4y);
                            }
                            return result;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var data = simulate();

                            // Find max y for scaling
                            var yMax = 0.1;
                            for (var i = 0; i < data.length; i++) {
                                yMax = Math.max(yMax, Math.abs(data[i][1]), Math.abs(data[i][2]));
                            }
                            var yScale = 160 / yMax;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(60, 200); ctx.lineTo(viz.width - 10, 200); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(60, 10); ctx.lineTo(60, viz.height - 10); ctx.stroke();

                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            var tickDt = tMax <= 10 ? 2 : 5;
                            for (var t = 0; t <= tMax; t += tickDt) {
                                var sx = 60 + t * (viz.width - 80) / tMax;
                                ctx.fillText(t.toString(), sx, 204);
                            }

                            // Plot forcing
                            ctx.strokeStyle = viz.colors.orange + '88'; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var i = 0; i < data.length; i++) {
                                var sx = 60 + data[i][0] * (viz.width - 80) / tMax;
                                var sy = 200 - data[i][2] * yScale;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Plot response
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i < data.length; i++) {
                                var sx = 60 + data[i][0] * (viz.width - 80) / tMax;
                                var sy = 200 - data[i][1] * yScale;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Legend
                            ctx.fillStyle = viz.colors.orange; ctx.fillRect(viz.width - 160, 15, 12, 3);
                            viz.screenText('forcing f(t)', viz.width - 90, 16, viz.colors.orange, 10, 'center');
                            ctx.fillStyle = viz.colors.blue; ctx.fillRect(viz.width - 160, 30, 12, 3);
                            viz.screenText('response y(t)', viz.width - 90, 31, viz.colors.blue, 10, 'center');

                            viz.screenText(waveNames[waveType] + '  |  \u03b6=' + zeta.toFixed(2) + ', \u03c9=' + omega.toFixed(1) + ', T=' + wavePeriod.toFixed(1), viz.width / 2, viz.height - 8, viz.colors.teal, 10, 'center');
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Convert the third-order ODE \\(y\'\'\' + 6y\'\' + 11y\' + 6y = f(t)\\) to a first-order system \\(\\mathbf{x}\' = A\\mathbf{x} + \\mathbf{b}f(t)\\). Find \\(A\\) and verify that the eigenvalues of \\(A\\) match the roots of the characteristic polynomial.',
                    hint: 'Let \\(x_1 = y\\), \\(x_2 = y\'\\), \\(x_3 = y\'\'\\). Then \\(x_3\' = y\'\'\' = -6x_3 - 11x_2 - 6x_1 + f(t)\\). The characteristic polynomial factors as \\((s+1)(s+2)(s+3)\\).',
                    solution: '\\(A = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 1 \\\\ -6 & -11 & -6 \\end{pmatrix}\\), \\(\\mathbf{b} = (0, 0, 1)^T\\). The characteristic polynomial is \\(\\det(sI - A) = s^3 + 6s^2 + 11s + 6 = (s+1)(s+2)(s+3)\\). Eigenvalues: \\(s = -1, -2, -3\\), all in the left half-plane, confirming stability. These are the same as the poles of \\(H(s) = 1/(s^3 + 6s^2 + 11s + 6)\\).'
                },
                {
                    question: 'A system has transfer function \\(H(s) = \\frac{s + 1}{s^2 + 4s + 13}\\). Is it stable? Find the impulse response \\(h(t)\\).',
                    hint: 'Complete the square: \\(s^2 + 4s + 13 = (s+2)^2 + 9\\). The numerator \\(s + 1 = (s+2) - 1\\) splits into standard forms.',
                    solution: 'Poles: \\(s = -2 \\pm 3j\\), both with \\(\\text{Re}(s) = -2 < 0\\), so the system is stable. Write \\(H(s) = \\frac{(s+2) - 1}{(s+2)^2 + 9} = \\frac{s+2}{(s+2)^2+9} - \\frac{1}{(s+2)^2+9}\\). Inverting: \\(h(t) = e^{-2t}\\cos 3t - \\frac{1}{3}e^{-2t}\\sin 3t\\). The zero at \\(s = -1\\) modifies the amplitude balance between cosine and sine components.'
                }
            ]
        }
    ]
});
