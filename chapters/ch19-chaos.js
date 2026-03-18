window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch19',
    number: 19,
    title: 'Chaos & Strange Attractors',
    subtitle: 'Deterministic yet unpredictable: the butterfly effect',
    sections: [
        // ================================================================
        // SECTION 1: Determinism vs Predictability
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Determinism vs Predictability',
            content: `
<h2>Determinism vs Predictability</h2>

<div class="env-block intuition">
    <div class="env-title">A Paradox</div>
    <div class="env-body">
        <p>Suppose you have an ODE \\(\\dot{\\mathbf{x}} = \\mathbf{f}(\\mathbf{x})\\) with a unique solution for every initial condition. The system is <em>deterministic</em>: once you fix \\(\\mathbf{x}(0)\\), the entire future trajectory is determined. Does this mean you can <em>predict</em> the long-term behavior? Remarkably, the answer is no. Some deterministic systems are inherently unpredictable in practice, because tiny measurement errors in the initial condition grow exponentially fast. This is the essence of chaos.</p>
    </div>
</div>

<p>Throughout this course we have studied ODEs by classifying their long-term behavior: fixed points, limit cycles, stability, bifurcations. In every case, nearby initial conditions led to qualitatively similar outcomes. A stable node attracts nearby trajectories; a limit cycle entrains them. Even in the Poincar&eacute;-Bendixson theorem (Chapter 17), we saw that bounded planar flows have orderly \\(\\omega\\)-limit sets.</p>

<p>Chaos shatters this expectation. In three or more dimensions, deterministic flows can exhibit <strong>sensitive dependence on initial conditions</strong>: two trajectories starting arbitrarily close will diverge exponentially, making long-term prediction impossible despite perfect knowledge of the governing equations.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Chaos, informal)</div>
    <div class="env-body">
        <p>A bounded, deterministic dynamical system is <strong>chaotic</strong> if it exhibits:</p>
        <ol>
            <li><strong>Sensitive dependence on initial conditions</strong>: nearby trajectories separate exponentially.</li>
            <li><strong>Topological transitivity</strong>: the system cannot be decomposed into two non-interacting open invariant sets.</li>
            <li><strong>Dense periodic orbits</strong>: periodic trajectories are densely woven throughout the attractor.</li>
        </ol>
        <p>(Devaney's definition. Other formulations exist; sensitive dependence is the hallmark.)</p>
    </div>
</div>

<h3>Why Three Dimensions?</h3>

<p>The Poincar&eacute;-Bendixson theorem forbids chaos in continuous-time planar (\\(\\mathbb{R}^2\\)) systems: every bounded trajectory must approach a fixed point or a limit cycle. Chaos requires at least \\(n \\geq 3\\) for continuous flows, or \\(n \\geq 1\\) for discrete maps. This is why the Lorenz system lives in \\(\\mathbb{R}^3\\), and the logistic map (a one-dimensional discrete system) can exhibit full chaos.</p>

<div class="env-block remark">
    <div class="env-title">Historical Context</div>
    <div class="env-body">
        <p>Henri Poincar&eacute; glimpsed chaos in the 1890s while studying the three-body problem, noting that "small differences in the initial conditions produce very great ones in the final phenomena." But the modern era of chaos began in 1963, when Edward Lorenz, a meteorologist at MIT, discovered sensitive dependence while running a simplified weather model on a Royal McBee LGP-30 computer. He re-entered initial data rounded to three decimal places instead of six, and the simulation diverged completely within a few "days" of model time. This accident launched an entire field.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-lorenz"></div>
`,
            visualizations: [
                {
                    id: 'viz-lorenz',
                    title: 'The Lorenz Attractor',
                    description: 'The Lorenz system projected from 3D onto the x-z plane. Adjust the parameters \\(\\sigma\\), \\(r\\), and \\(b\\) to explore different dynamical regimes. At the classic values \\(\\sigma=10, r=28, b=8/3\\), the trajectory traces the famous butterfly-shaped strange attractor, never repeating its path.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 700, height: 500,
                            originX: 350, originY: 420, scale: 8
                        });

                        var sigma = 10, r = 28, b = 8/3;
                        var trail = [];
                        var maxTrail = 8000;
                        var x = 1, y = 1, z = 1;
                        var dt = 0.005;
                        var stepsPerFrame = 8;
                        var running = true;

                        VizEngine.createSlider(controls, '\u03C3', 0, 30, sigma, 0.5, function(v) { sigma = v; resetTrail(); });
                        VizEngine.createSlider(controls, 'r', 0, 50, r, 0.5, function(v) { r = v; resetTrail(); });
                        VizEngine.createSlider(controls, 'b', 0, 8, b, 0.1, function(v) { b = v; resetTrail(); });
                        var playBtn = VizEngine.createButton(controls, 'Pause', function() {
                            running = !running;
                            playBtn.textContent = running ? 'Pause' : 'Play';
                        });
                        VizEngine.createButton(controls, 'Reset', function() { resetTrail(); });

                        function resetTrail() {
                            x = 1 + (Math.random() - 0.5) * 0.1;
                            y = 1 + (Math.random() - 0.5) * 0.1;
                            z = 1 + (Math.random() - 0.5) * 0.1;
                            trail = [];
                        }

                        function step() {
                            var dx = sigma * (y - x);
                            var dy = r * x - y - x * z;
                            var dz = x * y - b * z;
                            x += dx * dt;
                            y += dy * dt;
                            z += dz * dt;
                        }

                        function toScreenXZ(xx, zz) {
                            return [viz.originX + xx * viz.scale, viz.originY - zz * viz.scale];
                        }

                        viz.animate(function() {
                            if (running) {
                                for (var i = 0; i < stepsPerFrame; i++) {
                                    step();
                                    trail.push([x, z]);
                                    if (trail.length > maxTrail) trail.shift();
                                }
                            }

                            viz.clear();
                            var ctx = viz.ctx;

                            // Title
                            viz.screenText('Lorenz Attractor (x-z projection)', viz.width / 2, 18, viz.colors.white, 14);

                            // Draw trail with fading
                            if (trail.length > 1) {
                                for (var i = 1; i < trail.length; i++) {
                                    var alpha = (i / trail.length);
                                    var hue = 200 + 160 * (i / trail.length);
                                    ctx.strokeStyle = 'hsla(' + hue + ',80%,60%,' + (alpha * 0.8) + ')';
                                    ctx.lineWidth = 1.2;
                                    ctx.beginPath();
                                    var p0 = toScreenXZ(trail[i-1][0], trail[i-1][1]);
                                    var p1 = toScreenXZ(trail[i][0], trail[i][1]);
                                    ctx.moveTo(p0[0], p0[1]);
                                    ctx.lineTo(p1[0], p1[1]);
                                    ctx.stroke();
                                }
                            }

                            // Current point
                            if (trail.length > 0) {
                                var last = trail[trail.length - 1];
                                var sp = toScreenXZ(last[0], last[1]);
                                ctx.fillStyle = viz.colors.white;
                                ctx.beginPath();
                                ctx.arc(sp[0], sp[1], 3, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // Axes labels
                            viz.screenText('x', viz.width - 20, viz.originY + 15, viz.colors.text, 12);
                            viz.screenText('z', viz.originX + 15, 30, viz.colors.text, 12);

                            // Parameter display
                            viz.screenText(
                                '\u03C3=' + sigma.toFixed(1) + '  r=' + r.toFixed(1) + '  b=' + b.toFixed(2),
                                viz.width / 2, viz.height - 12, viz.colors.text, 11
                            );
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Why does the Poincar&eacute;-Bendixson theorem rule out chaos in \\(\\mathbb{R}^2\\) for continuous flows? What property of \\(\\mathbb{R}^2\\) is essential?',
                    hint: 'Think about what the Jordan curve theorem says about closed curves in the plane, and how trajectories interact with them.',
                    solution: 'In \\(\\mathbb{R}^2\\), a closed curve (limit cycle) divides the plane into inside and outside, so trajectories cannot cross it (by uniqueness of solutions). This constrains the topology of \\(\\omega\\)-limit sets to fixed points and periodic orbits. In \\(\\mathbb{R}^3\\), trajectories can "go around" closed curves by moving in the third dimension, allowing the stretching and folding that produces chaos.'
                }
            ]
        },

        // ================================================================
        // SECTION 2: The Lorenz System
        // ================================================================
        {
            id: 'sec-lorenz',
            title: 'The Lorenz System',
            content: `
<h2>The Lorenz System</h2>

<p>The most famous chaotic system is the Lorenz system, derived by Edward Lorenz (1963) as a drastically simplified model of atmospheric convection:</p>

\\[
\\begin{aligned}
\\dot{x} &= \\sigma(y - x), \\\\
\\dot{y} &= rx - y - xz, \\\\
\\dot{z} &= xy - bz.
\\end{aligned}
\\]

<p>Here \\(x\\) represents the intensity of convective motion, \\(y\\) the temperature difference between ascending and descending currents, and \\(z\\) the deviation of the vertical temperature profile from linearity. The parameters are:</p>
<ul>
    <li>\\(\\sigma\\) (Prandtl number): ratio of kinematic viscosity to thermal diffusivity.</li>
    <li>\\(r\\) (normalized Rayleigh number): measures the temperature difference driving convection.</li>
    <li>\\(b\\) (geometric factor): related to the aspect ratio of the convection rolls.</li>
</ul>

<h3>Fixed Points</h3>

<p>Setting \\(\\dot{x} = \\dot{y} = \\dot{z} = 0\\), we find:</p>
<ul>
    <li>The origin \\(\\mathbf{0} = (0,0,0)\\) is always a fixed point.</li>
    <li>For \\(r > 1\\), two additional fixed points appear: \\(C^{\\pm} = (\\pm\\sqrt{b(r-1)},\\, \\pm\\sqrt{b(r-1)},\\, r-1)\\).</li>
</ul>

<p>This is a <strong>pitchfork bifurcation</strong> at \\(r = 1\\) (Chapter 18). The origin is stable for \\(r < 1\\) and unstable for \\(r > 1\\).</p>

<h3>The Route to Chaos</h3>

<p>Fix \\(\\sigma = 10\\) and \\(b = 8/3\\) (Lorenz's original values). As \\(r\\) increases:</p>
<ol>
    <li><strong>\\(r < 1\\)</strong>: The origin is globally attracting. All motion decays.</li>
    <li><strong>\\(1 < r < r_H \\approx 24.74\\)</strong>: The fixed points \\(C^{\\pm}\\) are stable spirals. Trajectories wind into one or the other.</li>
    <li><strong>\\(r > r_H\\)</strong>: A subcritical Hopf bifurcation destabilizes \\(C^{\\pm}\\). For \\(r \\gtrsim 24.74\\), trajectories are attracted to a <strong>strange attractor</strong>: a fractal set on which the dynamics are chaotic.</li>
</ol>

<div class="env-block theorem">
    <div class="env-title">Theorem 19.1 (Lorenz System Properties)</div>
    <div class="env-body">
        <p>For the Lorenz system with \\(\\sigma, r, b > 0\\):</p>
        <ol>
            <li><strong>Dissipative</strong>: \\(\\nabla \\cdot \\mathbf{f} = -(\\sigma + 1 + b) < 0\\). Volumes in phase space contract exponentially at rate \\(\\sigma + 1 + b\\).</li>
            <li><strong>Bounded</strong>: All trajectories eventually enter a bounded ellipsoidal region (a trapping region exists via a Lyapunov-like argument).</li>
            <li><strong>Symmetric</strong>: The system is invariant under \\((x,y,z) \\mapsto (-x,-y,z)\\). The attractor inherits this symmetry.</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch (dissipativity)</div>
    <div class="env-body">
        <p>The divergence of the vector field is</p>
        \\[\\nabla \\cdot \\mathbf{f} = \\frac{\\partial \\dot{x}}{\\partial x} + \\frac{\\partial \\dot{y}}{\\partial y} + \\frac{\\partial \\dot{z}}{\\partial z} = -\\sigma + (-1) + (-b) = -(\\sigma + 1 + b).\\]
        <p>Since \\(\\sigma, b > 0\\), this is strictly negative. By Liouville's theorem, any volume \\(V(t)\\) of initial conditions satisfies \\(V(t) = V(0)e^{-(\\sigma+1+b)t} \\to 0\\). The attractor has zero volume (Lebesgue measure zero), consistent with it being a fractal.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">The Strange Attractor</div>
    <div class="env-body">
        <p>At \\(\\sigma = 10, r = 28, b = 8/3\\), the Lorenz attractor has fractal (Hausdorff) dimension approximately 2.06. It is not a surface, not a curve, not a solid, but something in between. Trajectories on it wind around two "lobes" in an apparently random fashion, switching from one to the other unpredictably. Yet the attractor itself is a well-defined geometric object: every trajectory from a large set of initial conditions converges to it.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-butterfly-effect"></div>
`,
            visualizations: [
                {
                    id: 'viz-butterfly-effect',
                    title: 'The Butterfly Effect: Sensitive Dependence',
                    description: 'Two Lorenz trajectories start with initial conditions differing by just 0.0001. Watch them track each other closely at first, then diverge completely. The red and blue dots mark the current positions. The separation distance (bottom) grows exponentially.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 700, height: 500,
                            originX: 350, originY: 400, scale: 8
                        });

                        var sigma = 10, r = 28, bParam = 8/3;
                        var dt = 0.005, stepsPerFrame = 6;
                        var eps0 = 0.0001;
                        var x1, y1, z1, x2, y2, z2;
                        var trail1, trail2, separations;
                        var maxTrail = 5000;
                        var running = true;
                        var time = 0;

                        function reset() {
                            x1 = 1; y1 = 1; z1 = 1;
                            x2 = 1 + eps0; y2 = 1; z2 = 1;
                            trail1 = []; trail2 = []; separations = [];
                            time = 0;
                        }
                        reset();

                        VizEngine.createSlider(controls, '\u0394x\u2080', 0.00001, 0.01, eps0, 0.00001, function(v) { eps0 = v; reset(); });
                        var playBtn = VizEngine.createButton(controls, 'Pause', function() {
                            running = !running;
                            playBtn.textContent = running ? 'Pause' : 'Play';
                        });
                        VizEngine.createButton(controls, 'Reset', reset);

                        function stepLorenz(xx, yy, zz) {
                            var dx = sigma * (yy - xx);
                            var dy = r * xx - yy - xx * zz;
                            var dz = xx * yy - bParam * zz;
                            return [xx + dx * dt, yy + dy * dt, zz + dz * dt];
                        }

                        function toScreenXZ(xx, zz) {
                            return [viz.originX + xx * viz.scale, viz.originY - zz * viz.scale];
                        }

                        viz.animate(function() {
                            if (running) {
                                for (var i = 0; i < stepsPerFrame; i++) {
                                    var s1 = stepLorenz(x1, y1, z1);
                                    x1 = s1[0]; y1 = s1[1]; z1 = s1[2];
                                    var s2 = stepLorenz(x2, y2, z2);
                                    x2 = s2[0]; y2 = s2[1]; z2 = s2[2];
                                    trail1.push([x1, z1]);
                                    trail2.push([x2, z2]);
                                    if (trail1.length > maxTrail) { trail1.shift(); trail2.shift(); }
                                    var sep = Math.sqrt((x1-x2)*(x1-x2) + (y1-y2)*(y1-y2) + (z1-z2)*(z1-z2));
                                    separations.push(sep);
                                    if (separations.length > maxTrail) separations.shift();
                                    time += dt;
                                }
                            }

                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Butterfly Effect: Two Nearly Identical Trajectories', viz.width / 2, 18, viz.colors.white, 13);

                            // Draw trails
                            function drawTrail(tr, color) {
                                if (tr.length < 2) return;
                                ctx.strokeStyle = color;
                                ctx.lineWidth = 1;
                                ctx.globalAlpha = 0.6;
                                ctx.beginPath();
                                var p = toScreenXZ(tr[0][0], tr[0][1]);
                                ctx.moveTo(p[0], p[1]);
                                for (var j = 1; j < tr.length; j++) {
                                    p = toScreenXZ(tr[j][0], tr[j][1]);
                                    ctx.lineTo(p[0], p[1]);
                                }
                                ctx.stroke();
                                ctx.globalAlpha = 1;
                            }
                            drawTrail(trail1, viz.colors.blue);
                            drawTrail(trail2, viz.colors.red);

                            // Current points
                            if (trail1.length > 0) {
                                var p1 = toScreenXZ(trail1[trail1.length-1][0], trail1[trail1.length-1][1]);
                                var p2 = toScreenXZ(trail2[trail2.length-1][0], trail2[trail2.length-1][1]);
                                ctx.fillStyle = viz.colors.blue;
                                ctx.beginPath(); ctx.arc(p1[0], p1[1], 4, 0, Math.PI * 2); ctx.fill();
                                ctx.fillStyle = viz.colors.red;
                                ctx.beginPath(); ctx.arc(p2[0], p2[1], 4, 0, Math.PI * 2); ctx.fill();
                            }

                            // Separation chart at bottom
                            var chartY = viz.height - 80;
                            var chartH = 55;
                            var chartW = viz.width - 60;
                            var chartX = 30;
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            ctx.strokeRect(chartX, chartY, chartW, chartH);
                            viz.screenText('Separation distance (log scale)', chartX + chartW / 2, chartY - 6, viz.colors.text, 10);
                            viz.screenText('t=' + time.toFixed(1), chartX + chartW - 20, chartY - 6, viz.colors.text, 10);

                            if (separations.length > 1) {
                                var maxSep = 0;
                                for (var k = 0; k < separations.length; k++) {
                                    if (separations[k] > maxSep) maxSep = separations[k];
                                }
                                var logMax = Math.log10(Math.max(maxSep, 1e-10));
                                var logMin = Math.log10(Math.max(eps0 * 0.1, 1e-12));
                                var logRange = logMax - logMin || 1;

                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (var k = 0; k < separations.length; k++) {
                                    var sx = chartX + (k / separations.length) * chartW;
                                    var logVal = Math.log10(Math.max(separations[k], 1e-12));
                                    var sy = chartY + chartH - ((logVal - logMin) / logRange) * chartH;
                                    sy = Math.max(chartY, Math.min(chartY + chartH, sy));
                                    if (k === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                            }
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the fixed points of the Lorenz system for general \\(\\sigma, r, b > 0\\). At what value of \\(r\\) do the non-trivial fixed points \\(C^{\\pm}\\) appear?',
                    hint: 'Set \\(\\dot{x} = \\dot{y} = \\dot{z} = 0\\). From the first equation, \\(y = x\\). Substitute into the third to get \\(z = x^2/b\\). Then use the second equation.',
                    solution: 'From \\(\\dot{x}=0\\): \\(y=x\\). From \\(\\dot{z}=0\\): \\(x^2 = bz\\), so \\(z = x^2/b\\). Substituting into \\(\\dot{y}=0\\): \\(rx - x - x(x^2/b) = 0\\), giving \\(x(r - 1 - x^2/b) = 0\\). Either \\(x = 0\\) (the origin) or \\(x^2 = b(r-1)\\), which has real solutions iff \\(r > 1\\). Hence \\(C^{\\pm} = (\\pm\\sqrt{b(r-1)}, \\pm\\sqrt{b(r-1)}, r-1)\\) appear via pitchfork bifurcation at \\(r = 1\\).'
                },
                {
                    question: 'Show that the Lorenz system is dissipative by computing \\(\\nabla \\cdot \\mathbf{f}\\). What does this imply about the volume of the Lorenz attractor?',
                    hint: 'Compute the three partial derivatives \\(\\partial \\dot{x}/\\partial x\\), \\(\\partial \\dot{y}/\\partial y\\), \\(\\partial \\dot{z}/\\partial z\\) and sum them.',
                    solution: '\\(\\nabla \\cdot \\mathbf{f} = -\\sigma - 1 - b = -(\\sigma + 1 + b)\\). For the standard Lorenz values, this is \\(-(10 + 1 + 8/3) \\approx -13.67\\). By Liouville\'s theorem, phase-space volumes shrink at this rate: \\(V(t) = V(0)e^{-(\\sigma+1+b)t}\\). The attractor has zero Lebesgue measure (zero volume), consistent with its fractal nature.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Sensitivity and Lyapunov Exponents
        // ================================================================
        {
            id: 'sec-sensitivity',
            title: 'Sensitivity & Lyapunov Exponents',
            content: `
<h2>Sensitivity & Lyapunov Exponents</h2>

<p>The butterfly effect is not just a metaphor; it can be quantified. The rate of exponential divergence of nearby trajectories is measured by <strong>Lyapunov exponents</strong>, which are among the most important invariants of a dynamical system.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Maximal Lyapunov Exponent)</div>
    <div class="env-body">
        <p>Let \\(\\mathbf{x}(t)\\) and \\(\\mathbf{x}(t) + \\boldsymbol{\\delta}(t)\\) be two nearby trajectories of \\(\\dot{\\mathbf{x}} = \\mathbf{f}(\\mathbf{x})\\), with initial separation \\(\\|\\boldsymbol{\\delta}(0)\\| = \\delta_0 \\to 0\\). The <strong>maximal Lyapunov exponent</strong> is</p>
        \\[\\lambda_{\\max} = \\lim_{t \\to \\infty} \\frac{1}{t} \\ln \\frac{\\|\\boldsymbol{\\delta}(t)\\|}{\\delta_0}.\\]
        <p>If \\(\\lambda_{\\max} > 0\\), perturbations grow exponentially: \\(\\|\\boldsymbol{\\delta}(t)\\| \\sim \\delta_0 \\, e^{\\lambda_{\\max} t}\\). The system is chaotic.</p>
    </div>
</div>

<h3>The Full Lyapunov Spectrum</h3>

<p>An \\(n\\)-dimensional system has \\(n\\) Lyapunov exponents \\(\\lambda_1 \\geq \\lambda_2 \\geq \\cdots \\geq \\lambda_n\\), measuring rates of expansion or contraction along different directions. The linearized dynamics along a trajectory \\(\\mathbf{x}(t)\\) are governed by</p>

\\[\\dot{\\boldsymbol{\\delta}} = D\\mathbf{f}(\\mathbf{x}(t))\\, \\boldsymbol{\\delta},\\]

<p>where \\(D\\mathbf{f}\\) is the Jacobian evaluated along the trajectory. The Lyapunov exponents are the time-averaged eigenvalue-like quantities of this non-autonomous linear system.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 19.2 (Lyapunov Exponent Classification)</div>
    <div class="env-body">
        <p>For a continuous flow \\(\\dot{\\mathbf{x}} = \\mathbf{f}(\\mathbf{x})\\) on a compact attractor:</p>
        <ul>
            <li>\\(\\lambda_{\\max} < 0\\): the attractor is a stable fixed point.</li>
            <li>\\(\\lambda_{\\max} = 0\\) and all others negative: the attractor is a stable limit cycle (the zero exponent corresponds to the direction along the orbit).</li>
            <li>\\(\\lambda_{\\max} > 0\\): the system exhibits <strong>sensitive dependence on initial conditions</strong> (chaos).</li>
        </ul>
        <p>The sum \\(\\sum_i \\lambda_i = \\langle \\nabla \\cdot \\mathbf{f} \\rangle\\) equals the time-averaged divergence. For a dissipative system, \\(\\sum_i \\lambda_i < 0\\).</p>
    </div>
</div>

<h3>Predictability Horizon</h3>

<p>If \\(\\lambda_{\\max} > 0\\) and our initial measurement has uncertainty \\(\\delta_0\\), then the time until the error grows to a macroscopic scale \\(\\Delta\\) is approximately</p>

\\[T_{\\text{predict}} \\approx \\frac{1}{\\lambda_{\\max}} \\ln \\frac{\\Delta}{\\delta_0}.\\]

<p>This is the <strong>predictability horizon</strong>. For the Lorenz system (\\(\\lambda_{\\max} \\approx 0.91\\)), doubling measurement precision (halving \\(\\delta_0\\)) buys only \\(\\ln 2 / 0.91 \\approx 0.76\\) additional time units of prediction. This logarithmic dependence on precision is why weather forecasting has a fundamental limit, regardless of computational power.</p>

<div class="env-block example">
    <div class="env-title">Example: Lorenz System Lyapunov Exponents</div>
    <div class="env-body">
        <p>At \\(\\sigma = 10, r = 28, b = 8/3\\), the three Lyapunov exponents are approximately:</p>
        \\[\\lambda_1 \\approx +0.91, \\quad \\lambda_2 \\approx 0.00, \\quad \\lambda_3 \\approx -14.57.\\]
        <p>Their sum is \\(0.91 + 0 - 14.57 = -13.66 \\approx -(10 + 1 + 8/3)\\), matching the divergence. The positive exponent confirms chaos; the zero exponent corresponds to the flow direction; the large negative exponent reflects rapid contraction onto the thin attractor.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-lyapunov-exponent"></div>
`,
            visualizations: [
                {
                    id: 'viz-lyapunov-exponent',
                    title: 'Lyapunov Exponent vs. r',
                    description: 'The maximal Lyapunov exponent \\(\\lambda_{\\max}\\) of the Lorenz system as a function of \\(r\\) (with \\(\\sigma=10, b=8/3\\)). Positive values indicate chaos; negative values indicate convergence to a fixed point or periodic orbit. Notice the intricate structure of chaotic and periodic windows.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 700, height: 400,
                            originX: 60, originY: 350, scale: 1
                        });

                        // Precompute Lyapunov exponents for r in [0, 50]
                        var sigma = 10, bParam = 8/3;
                        var rMin = 0, rMax = 50;
                        var nPoints = 400;
                        var lyapData = [];

                        function computeLyapunov(rVal) {
                            var x = 1, y = 0, z = 0;
                            var dx = 1, dy = 0, dz = 0;
                            var dt = 0.01;
                            var transient = 2000;
                            var compute = 5000;
                            var lyapSum = 0;

                            // Transient
                            for (var i = 0; i < transient; i++) {
                                var fx = sigma * (y - x);
                                var fy = rVal * x - y - x * z;
                                var fz = x * y - bParam * z;
                                x += fx * dt; y += fy * dt; z += fz * dt;
                            }

                            // Compute
                            for (var i = 0; i < compute; i++) {
                                var fx = sigma * (y - x);
                                var fy = rVal * x - y - x * z;
                                var fz = x * y - bParam * z;
                                // Jacobian times delta
                                var jdx = sigma * (dy - dx);
                                var jdy = (rVal - z) * dx - dy - x * dz;
                                var jdz = y * dx + x * dy - bParam * dz;

                                x += fx * dt; y += fy * dt; z += fz * dt;
                                dx += jdx * dt; dy += jdy * dt; dz += jdz * dt;

                                var norm = Math.sqrt(dx*dx + dy*dy + dz*dz);
                                if (norm > 0) {
                                    lyapSum += Math.log(norm);
                                    dx /= norm; dy /= norm; dz /= norm;
                                }
                            }
                            return lyapSum / (compute * dt);
                        }

                        // Compute on load (may take a moment)
                        for (var i = 0; i <= nPoints; i++) {
                            var rr = rMin + (rMax - rMin) * i / nPoints;
                            lyapData.push([rr, computeLyapunov(rr)]);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var plotX = 60, plotY = 40;
                            var plotW = viz.width - 90;
                            var plotH = 300;

                            // Find y range
                            var yMin = -20, yMax = 5;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var ly = -20; ly <= 5; ly += 5) {
                                var sy = plotY + plotH - ((ly - yMin) / (yMax - yMin)) * plotH;
                                ctx.beginPath(); ctx.moveTo(plotX, sy); ctx.lineTo(plotX + plotW, sy); ctx.stroke();
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'right';
                                ctx.textBaseline = 'middle';
                                ctx.fillText(ly.toString(), plotX - 5, sy);
                            }
                            for (var rx = 0; rx <= 50; rx += 10) {
                                var sx = plotX + ((rx - rMin) / (rMax - rMin)) * plotW;
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.beginPath(); ctx.moveTo(sx, plotY); ctx.lineTo(sx, plotY + plotH); ctx.stroke();
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'top';
                                ctx.fillText(rx.toString(), sx, plotY + plotH + 4);
                            }

                            // Zero line
                            var zeroY = plotY + plotH - ((0 - yMin) / (yMax - yMin)) * plotH;
                            ctx.strokeStyle = viz.colors.red + '88';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(plotX, zeroY); ctx.lineTo(plotX + plotW, zeroY); ctx.stroke();
                            ctx.setLineDash([]);

                            // Plot data
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i < lyapData.length; i++) {
                                var rr = lyapData[i][0];
                                var lam = lyapData[i][1];
                                if (!isFinite(lam)) { started = false; continue; }
                                lam = Math.max(yMin, Math.min(yMax, lam));
                                var sx = plotX + ((rr - rMin) / (rMax - rMin)) * plotW;
                                var sy = plotY + plotH - ((lam - yMin) / (yMax - yMin)) * plotH;
                                if (!started) { ctx.moveTo(sx, sy); started = true; } else { ctx.lineTo(sx, sy); }
                            }
                            ctx.stroke();

                            // Color regions: positive = red, negative = blue
                            for (var i = 0; i < lyapData.length - 1; i++) {
                                var rr = lyapData[i][0];
                                var lam = lyapData[i][1];
                                if (!isFinite(lam)) continue;
                                var sx = plotX + ((rr - rMin) / (rMax - rMin)) * plotW;
                                var sw = plotW / nPoints;
                                if (lam > 0) {
                                    ctx.fillStyle = viz.colors.red + '15';
                                    ctx.fillRect(sx, plotY, sw, plotH);
                                }
                            }

                            // Labels
                            viz.screenText('\u03BB_max', plotX - 35, plotY + plotH / 2, viz.colors.white, 12);
                            viz.screenText('r', plotX + plotW / 2, plotY + plotH + 22, viz.colors.white, 12);
                            viz.screenText('Maximal Lyapunov Exponent vs. r (Lorenz system)', viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText('\u03BB > 0: chaos', plotX + plotW - 60, plotY + 20, viz.colors.red, 10);
                            viz.screenText('\u03BB < 0: order', plotX + plotW - 60, plotY + 35, viz.colors.blue, 10);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'If the maximal Lyapunov exponent of a system is \\(\\lambda_{\\max} = 0.5\\) and our initial measurement error is \\(10^{-6}\\), how long until the error reaches order 1? What if we improve measurement to \\(10^{-12}\\)?',
                    hint: 'Use \\(T = \\frac{1}{\\lambda_{\\max}} \\ln(\\Delta/\\delta_0)\\) with \\(\\Delta = 1\\).',
                    solution: 'With \\(\\delta_0 = 10^{-6}\\): \\(T = \\frac{1}{0.5} \\ln(1/10^{-6}) = 2 \\times 6 \\ln 10 \\approx 27.6\\) time units. With \\(\\delta_0 = 10^{-12}\\): \\(T = 2 \\times 12 \\ln 10 \\approx 55.3\\). Doubling the number of decimal places only doubles the prediction time, illustrating the logarithmic penalty.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Strange Attractors and Fractal Dimension
        // ================================================================
        {
            id: 'sec-strange-attractors',
            title: 'Strange Attractors',
            content: `
<h2>Strange Attractors & Fractal Dimension</h2>

<p>A <strong>strange attractor</strong> is an attractor with fractal geometry: it has a non-integer dimension, exhibiting self-similar structure at all scales. Unlike a fixed point (dimension 0), a limit cycle (dimension 1), or a torus (dimension 2), a strange attractor occupies a fractional dimension.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Attractor)</div>
    <div class="env-body">
        <p>A compact invariant set \\(A\\) is an <strong>attractor</strong> if:</p>
        <ol>
            <li>\\(A\\) is invariant: trajectories starting on \\(A\\) remain on \\(A\\) for all time.</li>
            <li>\\(A\\) attracts an open neighborhood: there exists \\(U \\supset A\\) such that every trajectory starting in \\(U\\) converges to \\(A\\).</li>
            <li>\\(A\\) is minimal: no proper subset of \\(A\\) satisfies (1) and (2).</li>
        </ol>
        <p>An attractor is <strong>strange</strong> if it has fractal (non-integer) dimension.</p>
    </div>
</div>

<h3>Fractal Dimension</h3>

<p>There are several notions of dimension for fractals. The most commonly used in dynamical systems is the <strong>correlation dimension</strong> or the <strong>box-counting dimension</strong>:</p>

<div class="env-block definition">
    <div class="env-title">Definition (Box-Counting Dimension)</div>
    <div class="env-body">
        <p>Cover the set \\(A\\) with \\(N(\\epsilon)\\) boxes of side length \\(\\epsilon\\). The box-counting dimension is</p>
        \\[d_B = \\lim_{\\epsilon \\to 0} \\frac{\\ln N(\\epsilon)}{\\ln(1/\\epsilon)}.\\]
        <p>For a line segment, \\(N(\\epsilon) \\sim 1/\\epsilon\\) so \\(d_B = 1\\). For a filled square, \\(N(\\epsilon) \\sim 1/\\epsilon^2\\) so \\(d_B = 2\\). For a strange attractor, \\(d_B\\) is typically non-integer.</p>
    </div>
</div>

<h3>The Kaplan-Yorke Conjecture</h3>

<p>There is a beautiful connection between Lyapunov exponents and fractal dimension. The <strong>Kaplan-Yorke dimension</strong> is defined as</p>

\\[d_{KY} = j + \\frac{\\sum_{i=1}^{j} \\lambda_i}{|\\lambda_{j+1}|},\\]

<p>where \\(j\\) is the largest integer such that \\(\\sum_{i=1}^{j} \\lambda_i \\geq 0\\). For the Lorenz system at standard parameters:</p>

\\[d_{KY} = 2 + \\frac{0.91 + 0}{14.57} \\approx 2.06.\\]

<p>The attractor is slightly more than two-dimensional: it is a "thick" surface, folded infinitely many times.</p>

<div class="env-block remark">
    <div class="env-title">Stretching and Folding</div>
    <div class="env-body">
        <p>The mechanism behind strange attractors is <strong>stretching and folding</strong>. Nearby trajectories are stretched apart (sensitive dependence) while the overall attractor remains bounded (dissipation), so the phase space must be folded back on itself. This creates the characteristic layered, fractal structure. Think of kneading bread dough: stretch, fold, stretch, fold. After many iterations, the dough has infinitely many layers.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-strange-attractor-gallery"></div>
`,
            visualizations: [
                {
                    id: 'viz-strange-attractor-gallery',
                    title: 'Strange Attractor Gallery',
                    description: 'Three famous strange attractors: Lorenz, R&ouml;ssler, and H&eacute;non map. Click the buttons to switch between them. Each has its own characteristic geometry.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 700, height: 480,
                            originX: 350, originY: 380, scale: 8
                        });

                        var currentAttractor = 'lorenz';
                        var trail = [];
                        var maxTrail = 12000;
                        var running = true;

                        // Lorenz state
                        var lx = 1, ly = 1, lz = 1;
                        // Rossler state
                        var rx = 1, ry = 0, rz = 0;
                        // Henon state
                        var hx = 0, hy = 0;
                        var henonPoints = [];

                        VizEngine.createButton(controls, 'Lorenz', function() { currentAttractor = 'lorenz'; trail = []; lx = 1; ly = 1; lz = 1; });
                        VizEngine.createButton(controls, 'R\u00F6ssler', function() { currentAttractor = 'rossler'; trail = []; rx = 1; ry = 0; rz = 0; });
                        VizEngine.createButton(controls, 'H\u00E9non', function() { currentAttractor = 'henon'; computeHenon(); });

                        function computeHenon() {
                            henonPoints = [];
                            var hxx = 0, hyy = 0;
                            // Transient
                            for (var i = 0; i < 500; i++) {
                                var newX = 1 - 1.4 * hxx * hxx + hyy;
                                hyy = 0.3 * hxx;
                                hxx = newX;
                            }
                            for (var i = 0; i < 30000; i++) {
                                var newX = 1 - 1.4 * hxx * hxx + hyy;
                                hyy = 0.3 * hxx;
                                hxx = newX;
                                if (isFinite(hxx) && isFinite(hyy)) henonPoints.push([hxx, hyy]);
                            }
                        }

                        var dt = 0.005;
                        var stepsPerFrame = 10;

                        viz.animate(function() {
                            if (running && currentAttractor === 'lorenz') {
                                for (var i = 0; i < stepsPerFrame; i++) {
                                    var dx = 10*(ly-lx), dy = 28*lx-ly-lx*lz, dz = lx*ly-(8/3)*lz;
                                    lx += dx*dt; ly += dy*dt; lz += dz*dt;
                                    trail.push([lx, lz]);
                                    if (trail.length > maxTrail) trail.shift();
                                }
                            } else if (running && currentAttractor === 'rossler') {
                                for (var i = 0; i < stepsPerFrame; i++) {
                                    var a = 0.2, b = 0.2, c = 5.7;
                                    var dx = -ry - rz;
                                    var dy = rx + a * ry;
                                    var dz = b + rz * (rx - c);
                                    rx += dx*dt; ry += dy*dt; rz += dz*dt;
                                    trail.push([rx, ry]);
                                    if (trail.length > maxTrail) trail.shift();
                                }
                            }

                            viz.clear();
                            var ctx = viz.ctx;

                            if (currentAttractor === 'henon') {
                                if (henonPoints.length === 0) computeHenon();
                                viz.screenText('H\u00E9non Map: x\u2099\u208A\u2081 = 1 \u2212 1.4x\u00B2\u2099 + y\u2099,  y\u2099\u208A\u2081 = 0.3x\u2099', viz.width / 2, 20, viz.colors.white, 13);
                                var scaleH = 140;
                                var oxH = viz.width / 2;
                                var oyH = viz.height / 2;
                                for (var i = 0; i < henonPoints.length; i++) {
                                    var sx = oxH + henonPoints[i][0] * scaleH;
                                    var sy = oyH - henonPoints[i][1] * scaleH;
                                    var alpha = 0.4;
                                    ctx.fillStyle = 'rgba(88,166,255,' + alpha + ')';
                                    ctx.fillRect(sx, sy, 1, 1);
                                }
                                viz.screenText('Fractal dimension \u2248 1.26', viz.width / 2, viz.height - 20, viz.colors.text, 11);
                            } else if (currentAttractor === 'lorenz') {
                                viz.screenText('Lorenz Attractor (\u03C3=10, r=28, b=8/3)', viz.width / 2, 20, viz.colors.white, 13);
                                if (trail.length > 1) {
                                    for (var i = 1; i < trail.length; i++) {
                                        var alpha = 0.15 + 0.7 * (i / trail.length);
                                        var hue = 200 + 160 * (i / trail.length);
                                        ctx.strokeStyle = 'hsla(' + hue + ',70%,55%,' + alpha + ')';
                                        ctx.lineWidth = 1;
                                        ctx.beginPath();
                                        ctx.moveTo(viz.originX + trail[i-1][0]*viz.scale, viz.originY - trail[i-1][1]*viz.scale);
                                        ctx.lineTo(viz.originX + trail[i][0]*viz.scale, viz.originY - trail[i][1]*viz.scale);
                                        ctx.stroke();
                                    }
                                }
                                viz.screenText('Fractal dimension \u2248 2.06', viz.width / 2, viz.height - 20, viz.colors.text, 11);
                            } else if (currentAttractor === 'rossler') {
                                viz.screenText('R\u00F6ssler Attractor (a=0.2, b=0.2, c=5.7)', viz.width / 2, 20, viz.colors.white, 13);
                                var scaleR = 12;
                                var oxR = viz.width / 2;
                                var oyR = viz.height / 2 + 40;
                                if (trail.length > 1) {
                                    for (var i = 1; i < trail.length; i++) {
                                        var alpha = 0.15 + 0.7 * (i / trail.length);
                                        var hue = 120 + 120 * (i / trail.length);
                                        ctx.strokeStyle = 'hsla(' + hue + ',70%,55%,' + alpha + ')';
                                        ctx.lineWidth = 1;
                                        ctx.beginPath();
                                        ctx.moveTo(oxR + trail[i-1][0]*scaleR, oyR - trail[i-1][1]*scaleR);
                                        ctx.lineTo(oxR + trail[i][0]*scaleR, oyR - trail[i][1]*scaleR);
                                        ctx.stroke();
                                    }
                                }
                                viz.screenText('Fractal dimension \u2248 2.01', viz.width / 2, viz.height - 20, viz.colors.text, 11);
                            }
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'The Lorenz attractor has Lyapunov exponents approximately \\(+0.91, 0, -14.57\\). Use the Kaplan-Yorke formula to estimate the fractal dimension. Why is the result close to 2?',
                    hint: 'Find the largest \\(j\\) such that \\(\\sum_{i=1}^j \\lambda_i \\geq 0\\). Then apply \\(d_{KY} = j + \\frac{\\sum_{i=1}^j \\lambda_i}{|\\lambda_{j+1}|}\\).',
                    solution: '\\(\\lambda_1 + \\lambda_2 = 0.91 + 0 = 0.91 \\geq 0\\), so \\(j = 2\\). Then \\(d_{KY} = 2 + 0.91/14.57 \\approx 2.06\\). The dimension is close to 2 because the large negative exponent (\\(-14.57\\)) means the attractor is very "thin" in the contracting direction. It is essentially a surface with an infinitesimal thickness that has fractal structure.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: The Logistic Map
        // ================================================================
        {
            id: 'sec-logistic',
            title: 'The Logistic Map',
            content: `
<h2>The Logistic Map</h2>

<p>Chaos is not restricted to continuous flows in high dimensions. The <strong>logistic map</strong>, a one-dimensional discrete dynamical system, exhibits the full range of chaotic behavior:</p>

\\[x_{n+1} = r \\, x_n (1 - x_n), \\qquad x_n \\in [0, 1], \\quad r \\in [0, 4].\\]

<p>Despite its simplicity, this single equation contains an entire universe of dynamics. It was studied by Robert May (1976) as a model for population growth with density-dependent limitation, and became a cornerstone of chaos theory.</p>

<div class="env-block intuition">
    <div class="env-title">Population Dynamics Interpretation</div>
    <div class="env-body">
        <p>Let \\(x_n\\) be the population at generation \\(n\\) (as a fraction of the carrying capacity). The term \\(rx_n\\) represents growth; the term \\((1 - x_n)\\) represents the limiting effect of competition. When \\(r\\) is small, the population settles to a steady state. As \\(r\\) increases, the population oscillates between 2, then 4, then 8, ... values before becoming chaotic: the population fluctuates erratically despite being governed by a perfectly deterministic rule.</p>
    </div>
</div>

<h3>Fixed Points and Stability</h3>

<p>Let \\(f(x) = rx(1-x)\\). Fixed points satisfy \\(x^* = f(x^*)\\):</p>
<ul>
    <li>\\(x^* = 0\\) (always exists; stable for \\(r < 1\\)).</li>
    <li>\\(x^* = 1 - 1/r\\) (exists for \\(r > 1\\); stable when \\(|f'(x^*)| < 1\\), i.e., for \\(1 < r < 3\\)).</li>
</ul>

<p>The derivative \\(f'(x) = r(1 - 2x)\\). At \\(x^* = 1 - 1/r\\): \\(f'(x^*) = 2 - r\\). So the fixed point is stable when \\(|2 - r| < 1\\), i.e., \\(1 < r < 3\\).</p>

<h3>Period-Doubling Cascade</h3>

<p>At \\(r = 3\\), the fixed point loses stability via a <strong>period-doubling bifurcation</strong>: a stable 2-cycle is born. As \\(r\\) increases further:</p>

<ul>
    <li>\\(r \\approx 3.449\\): the 2-cycle loses stability; a 4-cycle appears.</li>
    <li>\\(r \\approx 3.544\\): 8-cycle.</li>
    <li>\\(r \\approx 3.564\\): 16-cycle.</li>
    <li>The period doublings accumulate at \\(r_\\infty \\approx 3.5699\\), beyond which chaos sets in.</li>
</ul>

<div class="env-block definition">
    <div class="env-title">Definition (Cobweb Diagram)</div>
    <div class="env-body">
        <p>A <strong>cobweb diagram</strong> graphically iterates a map \\(x_{n+1} = f(x_n)\\) by alternately drawing vertical lines (from \\((x_n, x_n)\\) to \\((x_n, f(x_n))\\)) and horizontal lines (from \\((x_n, f(x_n))\\) to \\((f(x_n), f(x_n))\\)). Fixed points are where the graph of \\(f\\) crosses the diagonal \\(y = x\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-logistic-map"></div>
`,
            visualizations: [
                {
                    id: 'viz-logistic-map',
                    title: 'Logistic Map: Cobweb Diagram',
                    description: 'The cobweb diagram for the logistic map \\(x_{n+1} = rx_n(1-x_n)\\). Adjust \\(r\\) to see the transition from a stable fixed point (\\(r < 3\\)) to period-2 oscillation (\\(r \\approx 3.2\\)) to chaos (\\(r > 3.57\\)). Drag the initial point \\(x_0\\) along the x-axis.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 500,
                            originX: 60, originY: 440, scale: 440
                        });

                        var rVal = 2.8;
                        var x0 = 0.2;
                        var nIter = 80;
                        var animStep = 0;
                        var animSpeed = 2;
                        var animating = false;

                        VizEngine.createSlider(controls, 'r', 0.5, 4.0, rVal, 0.01, function(v) { rVal = v; animStep = 0; draw(); });
                        VizEngine.createSlider(controls, 'x\u2080', 0.01, 0.99, x0, 0.01, function(v) { x0 = v; animStep = 0; draw(); });
                        var animBtn = VizEngine.createButton(controls, 'Animate', function() {
                            animating = !animating;
                            animBtn.textContent = animating ? 'Stop' : 'Animate';
                            if (animating) { animStep = 0; animLoop(); }
                        });
                        VizEngine.createButton(controls, 'Reset', function() { animStep = 0; animating = false; animBtn.textContent = 'Animate'; draw(); });

                        function f(x) { return rVal * x * (1 - x); }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var ox = 60, oy = 440, sc = 440;

                            function toS(x, y) { return [ox + x * sc, oy - y * sc]; }

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var g = 0; g <= 1; g += 0.25) {
                                var p1 = toS(g, 0), p2 = toS(g, 1);
                                ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
                                var p3 = toS(0, g), p4 = toS(1, g);
                                ctx.beginPath(); ctx.moveTo(p3[0], p3[1]); ctx.lineTo(p4[0], p4[1]); ctx.stroke();
                            }

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var g = 0; g <= 1; g += 0.25) {
                                var p = toS(g, 0);
                                ctx.fillText(g.toFixed(2), p[0], p[1] + 4);
                            }
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            for (var g = 0; g <= 1; g += 0.25) {
                                var p = toS(0, g);
                                ctx.fillText(g.toFixed(2), p[0] - 4, p[1]);
                            }

                            // Diagonal y=x
                            ctx.strokeStyle = viz.colors.text + '66';
                            ctx.lineWidth = 1;
                            var d0 = toS(0, 0), d1 = toS(1, 1);
                            ctx.beginPath(); ctx.moveTo(d0[0], d0[1]); ctx.lineTo(d1[0], d1[1]); ctx.stroke();

                            // Parabola f(x) = rx(1-x)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var xx = i / 200;
                                var yy = f(xx);
                                var p = toS(xx, Math.min(Math.max(yy, 0), 1.1));
                                if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
                            }
                            ctx.stroke();

                            // Cobweb
                            var maxShow = animating ? animStep : nIter;
                            var x = x0;
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 1;
                            ctx.globalAlpha = 0.8;
                            for (var i = 0; i < maxShow && i < nIter; i++) {
                                var y = f(x);
                                if (!isFinite(y) || y < -2 || y > 2) break;
                                // Vertical line from (x, x) to (x, f(x))
                                var p1 = toS(x, x);
                                var p2 = toS(x, y);
                                ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
                                // Horizontal line from (x, f(x)) to (f(x), f(x))
                                var p3 = toS(y, y);
                                ctx.beginPath(); ctx.moveTo(p2[0], p2[1]); ctx.lineTo(p3[0], p3[1]); ctx.stroke();
                                x = y;
                            }
                            ctx.globalAlpha = 1;

                            // Current point
                            if (isFinite(x) && x >= 0 && x <= 1) {
                                var pc = toS(x, x);
                                ctx.fillStyle = viz.colors.red;
                                ctx.beginPath(); ctx.arc(pc[0], pc[1], 4, 0, Math.PI * 2); ctx.fill();
                            }

                            // Title
                            viz.screenText('Cobweb: x\u2099\u208A\u2081 = ' + rVal.toFixed(2) + ' x\u2099(1\u2212x\u2099)', viz.width / 2, 15, viz.colors.white, 13);
                            viz.screenText('x\u2080 = ' + x0.toFixed(3), viz.width / 2, 32, viz.colors.text, 11);
                        }

                        function animLoop() {
                            if (!animating) return;
                            animStep += animSpeed;
                            if (animStep > nIter) animStep = nIter;
                            draw();
                            if (animStep < nIter) requestAnimationFrame(animLoop);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the logistic map \\(f(x) = rx(1-x)\\), find the non-trivial fixed point and determine the values of \\(r\\) for which it is stable.',
                    hint: 'Set \\(x = rx(1-x)\\) and discard \\(x=0\\). Then check \\(|f\'(x^*)| < 1\\).',
                    solution: 'Setting \\(x = rx(1-x)\\) gives \\(1 = r(1-x)\\), so \\(x^* = 1 - 1/r\\) (exists for \\(r > 1\\)). The derivative \\(f\'(x) = r(1-2x)\\), so \\(f\'(x^*) = r(1 - 2(1-1/r)) = r(2/r - 1) = 2 - r\\). For stability we need \\(|2 - r| < 1\\), giving \\(1 < r < 3\\). At \\(r = 3\\), the first period-doubling bifurcation occurs.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: The Feigenbaum Constants and Universality
        // ================================================================
        {
            id: 'sec-feigenbaum',
            title: 'Feigenbaum & Universality',
            content: `
<h2>The Feigenbaum Constants & Universality</h2>

<p>One of the most remarkable discoveries in chaos theory is that the period-doubling route to chaos is <strong>universal</strong>: the quantitative details are the same for a vast class of one-dimensional maps, regardless of their specific form.</p>

<h3>The Bifurcation Diagram</h3>

<p>Plot the long-term behavior of \\(x_n\\) as a function of \\(r\\): for each value of \\(r\\), iterate the logistic map many times, discard the transient, and plot the remaining values. The result is one of the most iconic images in mathematics.</p>

<h3>Period-Doubling Ratios</h3>

<p>Let \\(r_k\\) be the value of \\(r\\) at which the period-\\(2^k\\) cycle is born. Mitchell Feigenbaum (1975-1978) discovered that the ratios</p>

\\[\\delta_k = \\frac{r_k - r_{k-1}}{r_{k+1} - r_k}\\]

<p>converge to a universal constant:</p>

\\[\\delta = \\lim_{k \\to \\infty} \\delta_k = 4.669201609\\ldots\\]

<p>This is the <strong>first Feigenbaum constant</strong>. There is also a <strong>second Feigenbaum constant</strong> \\(\\alpha = 2.502907875\\ldots\\) governing the scaling of the attractor widths.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 19.3 (Feigenbaum Universality)</div>
    <div class="env-body">
        <p>Let \\(f_r: [0,1] \\to [0,1]\\) be a one-parameter family of maps with a single quadratic maximum (i.e., \\(f''(x_{\\max}) \\neq 0\\) at the critical point). Then the period-doubling cascade exhibits:</p>
        <ol>
            <li>\\(\\delta = 4.669\\ldots\\) (ratio of successive bifurcation intervals).</li>
            <li>\\(\\alpha = 2.503\\ldots\\) (scaling of attractor widths).</li>
        </ol>
        <p>These constants are the same for the logistic map, \\(\\sin(\\pi x)\\), \\(x^2 + c\\), or any smooth unimodal map. This universality is analogous to critical exponents in statistical mechanics.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Self-Similarity in the Bifurcation Diagram</div>
    <div class="env-body">
        <p>Zoom into the bifurcation diagram and you find smaller copies of the whole diagram nested within. The period-3 window near \\(r \\approx 3.83\\) contains its own period-doubling cascade, which in turn contains smaller copies, ad infinitum. This self-similar structure is related to the Mandelbrot set for complex quadratic maps.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">The Period-3 Theorem</div>
    <div class="env-body">
        <p>Li and Yorke (1975) proved: if a continuous map of an interval has a period-3 orbit, then it has periodic orbits of <em>every</em> period. Their paper was titled "Period Three Implies Chaos" and introduced the word "chaos" into the mathematical vocabulary. Sharkovskii's theorem (1964, known earlier in the Soviet literature) gives a complete ordering of which periods imply which others.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-bifurcation-logistic"></div>

<div class="viz-placeholder" data-viz="viz-period-doubling"></div>
`,
            visualizations: [
                {
                    id: 'viz-bifurcation-logistic',
                    title: 'The Bifurcation Diagram',
                    description: 'The classic bifurcation diagram of the logistic map. Each vertical slice shows the long-term iterates at that value of \\(r\\). Click and drag to zoom into any region; double-click to reset. Notice the period-doubling cascade, the onset of chaos, and the periodic windows within the chaotic regime.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 700, height: 450,
                            originX: 0, originY: 0, scale: 1
                        });

                        var rMinDefault = 2.5, rMaxDefault = 4.0;
                        var xMinDefault = 0, xMaxDefault = 1;
                        var rMin = rMinDefault, rMax = rMaxDefault;
                        var xMin = xMinDefault, xMax = xMaxDefault;
                        var plotX = 60, plotY = 30, plotW = 620, plotH = 380;
                        var dragStart = null;
                        var dragRect = null;

                        VizEngine.createButton(controls, 'Reset Zoom', function() {
                            rMin = rMinDefault; rMax = rMaxDefault;
                            xMin = xMinDefault; xMax = xMaxDefault;
                            draw();
                        });

                        // Mouse zoom
                        viz.canvas.addEventListener('mousedown', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            dragStart = { px: e.clientX - rect.left, py: e.clientY - rect.top };
                        });
                        viz.canvas.addEventListener('mousemove', function(e) {
                            if (!dragStart) return;
                            var rect = viz.canvas.getBoundingClientRect();
                            dragRect = { px: e.clientX - rect.left, py: e.clientY - rect.top };
                            draw();
                            // Draw selection rectangle
                            var ctx = viz.ctx;
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.strokeRect(
                                Math.min(dragStart.px, dragRect.px),
                                Math.min(dragStart.py, dragRect.py),
                                Math.abs(dragRect.px - dragStart.px),
                                Math.abs(dragRect.py - dragStart.py)
                            );
                            ctx.setLineDash([]);
                        });
                        viz.canvas.addEventListener('mouseup', function(e) {
                            if (!dragStart || !dragRect) { dragStart = null; dragRect = null; return; }
                            var x1 = Math.min(dragStart.px, dragRect.px);
                            var x2 = Math.max(dragStart.px, dragRect.px);
                            var y1 = Math.min(dragStart.py, dragRect.py);
                            var y2 = Math.max(dragStart.py, dragRect.py);
                            if (x2 - x1 < 5 || y2 - y1 < 5) { dragStart = null; dragRect = null; return; }
                            // Convert to data coordinates
                            var newRMin = rMin + (x1 - plotX) / plotW * (rMax - rMin);
                            var newRMax = rMin + (x2 - plotX) / plotW * (rMax - rMin);
                            var newXMax = xMin + (plotY + plotH - y1) / plotH * (xMax - xMin);
                            var newXMin = xMin + (plotY + plotH - y2) / plotH * (xMax - xMin);
                            rMin = Math.max(0, newRMin); rMax = Math.min(4, newRMax);
                            xMin = Math.max(0, newXMin); xMax = Math.min(1.5, newXMax);
                            dragStart = null; dragRect = null;
                            draw();
                        });
                        viz.canvas.addEventListener('dblclick', function() {
                            rMin = rMinDefault; rMax = rMaxDefault;
                            xMin = xMinDefault; xMax = xMaxDefault;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var nR = Math.min(800, plotW * 1.5);
                            var transient = 300;
                            var nPlot = 200;

                            // Background
                            ctx.fillStyle = '#0a0a18';
                            ctx.fillRect(plotX, plotY, plotW, plotH);

                            // Compute and plot
                            for (var i = 0; i < nR; i++) {
                                var rr = rMin + (rMax - rMin) * i / nR;
                                var x = 0.5;
                                for (var j = 0; j < transient; j++) {
                                    x = rr * x * (1 - x);
                                }
                                for (var j = 0; j < nPlot; j++) {
                                    x = rr * x * (1 - x);
                                    if (!isFinite(x)) break;
                                    var sx = plotX + (i / nR) * plotW;
                                    var sy = plotY + plotH - ((x - xMin) / (xMax - xMin)) * plotH;
                                    if (sy >= plotY && sy <= plotY + plotH) {
                                        ctx.fillStyle = 'rgba(88,166,255,0.15)';
                                        ctx.fillRect(sx, sy, 1.2, 1.2);
                                    }
                                }
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(plotX, plotY, plotW, plotH);

                            // Tick labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            var nTicks = 6;
                            for (var t = 0; t <= nTicks; t++) {
                                var rv = rMin + (rMax - rMin) * t / nTicks;
                                var tx = plotX + (t / nTicks) * plotW;
                                ctx.fillText(rv.toFixed(2), tx, plotY + plotH + 4);
                            }
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            for (var t = 0; t <= 4; t++) {
                                var xv = xMin + (xMax - xMin) * t / 4;
                                var ty = plotY + plotH - (t / 4) * plotH;
                                ctx.fillText(xv.toFixed(2), plotX - 4, ty);
                            }

                            // Labels
                            viz.screenText('r', plotX + plotW / 2, plotY + plotH + 22, viz.colors.white, 12);
                            viz.screenText('x', plotX - 30, plotY + plotH / 2, viz.colors.white, 12);
                            viz.screenText('Bifurcation Diagram of the Logistic Map', viz.width / 2, 14, viz.colors.white, 14);
                            viz.screenText('Drag to zoom, double-click to reset', viz.width / 2, plotY + plotH + 38, viz.colors.text, 10);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-period-doubling',
                    title: 'Period-Doubling Animation',
                    description: 'Watch orbits change as \\(r\\) increases. The time series of \\(x_n\\) (left) and the orbit on the parabola (right) show the transition from fixed point to 2-cycle to 4-cycle to chaos.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 700, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var rVal = 2.8;
                        var running = false;

                        VizEngine.createSlider(controls, 'r', 1.0, 4.0, rVal, 0.005, function(v) { rVal = v; draw(); });
                        var sweepBtn = VizEngine.createButton(controls, 'Sweep r', function() {
                            running = !running;
                            sweepBtn.textContent = running ? 'Stop' : 'Sweep r';
                            if (running) { rVal = 1.0; sweep(); }
                        });

                        function sweep() {
                            if (!running) return;
                            rVal += 0.003;
                            if (rVal > 4.0) { rVal = 4.0; running = false; sweepBtn.textContent = 'Sweep r'; return; }
                            draw();
                            requestAnimationFrame(sweep);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Compute orbit
                            var x = 0.5;
                            var transient = 500;
                            var orbit = [];
                            for (var i = 0; i < transient; i++) x = rVal * x * (1 - x);
                            for (var i = 0; i < 100; i++) {
                                x = rVal * x * (1 - x);
                                orbit.push(x);
                            }

                            // Left panel: time series
                            var lpX = 30, lpY = 40, lpW = 310, lpH = 300;
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            ctx.strokeRect(lpX, lpY, lpW, lpH);

                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var i = 0; i < orbit.length; i++) {
                                var sx = lpX + (i / orbit.length) * lpW;
                                var sy = lpY + lpH - orbit[i] * lpH;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Dots for distinct values
                            var distinct = [];
                            for (var i = orbit.length - 50; i < orbit.length; i++) {
                                var found = false;
                                for (var j = 0; j < distinct.length; j++) {
                                    if (Math.abs(orbit[i] - distinct[j]) < 0.005) { found = true; break; }
                                }
                                if (!found) distinct.push(orbit[i]);
                            }

                            viz.screenText('Time Series (n vs x\u2099)', lpX + lpW / 2, lpY - 12, viz.colors.white, 12);

                            // Right panel: final values as bars
                            var rpX = 380, rpY = 40, rpW = 280, rpH = 300;
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            ctx.strokeRect(rpX, rpY, rpW, rpH);

                            // Show last N iterates as points
                            var lastN = 50;
                            var startIdx = Math.max(0, orbit.length - lastN);
                            for (var i = startIdx; i < orbit.length; i++) {
                                var sx = rpX + rpW / 2;
                                var sy = rpY + rpH - orbit[i] * rpH;
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath(); ctx.arc(sx, sy, 3, 0, Math.PI * 2); ctx.fill();
                            }

                            viz.screenText('Attractor', rpX + rpW / 2, rpY - 12, viz.colors.white, 12);

                            // Period label
                            var period = distinct.length;
                            var periodLabel = period > 16 ? 'Chaos' : 'Period ' + period;
                            viz.screenText('r = ' + rVal.toFixed(3) + '   ' + periodLabel, viz.width / 2, viz.height - 15, viz.colors.white, 13);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify that the first Feigenbaum ratio \\(\\delta_k = (r_k - r_{k-1})/(r_{k+1} - r_k)\\) approaches \\(4.669\\ldots\\) using the bifurcation values \\(r_1 = 3, r_2 \\approx 3.449, r_3 \\approx 3.544, r_4 \\approx 3.564\\).',
                    hint: 'Compute \\(\\delta_2 = (r_2 - r_1)/(r_3 - r_2)\\) and \\(\\delta_3 = (r_3 - r_2)/(r_4 - r_3)\\).',
                    solution: '\\(\\delta_2 = (3.449 - 3)/(3.544 - 3.449) = 0.449/0.095 \\approx 4.73\\). \\(\\delta_3 = (3.544 - 3.449)/(3.564 - 3.544) = 0.095/0.020 \\approx 4.75\\). These are already close to the limiting value \\(\\delta = 4.669\\ldots\\); the convergence improves as \\(k \\to \\infty\\).'
                },
                {
                    question: '(Li-Yorke) The logistic map at \\(r = 1 + 2\\sqrt{2} \\approx 3.828\\) has a period-3 cycle. What does this imply about the dynamics at this parameter value?',
                    hint: 'Recall the Li-Yorke theorem: period 3 implies chaos. What specific consequences follow?',
                    solution: 'By the Li-Yorke theorem, if a continuous map has a period-3 orbit, then it has orbits of every period \\(n \\geq 1\\), and there exist uncountably many initial conditions giving rise to aperiodic (chaotic) orbits. More precisely, by Sharkovskii\'s theorem (which the Li-Yorke result is a special case of), period 3 is the "strongest" period in Sharkovskii\'s ordering, implying existence of all other periods.'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Coda - The Edge of Knowledge
        // ================================================================
        {
            id: 'sec-coda',
            title: 'The Edge of Knowledge',
            content: `
<h2>The Edge of Knowledge</h2>

<p>You have now traveled from the simplest differential equations to the frontier of mathematical understanding. Let us reflect on the journey and look ahead.</p>

<h3>What We Have Learned</h3>

<p>This course began with the question: given \\(\\dot{x} = f(x)\\), what happens? We developed a toolkit of increasing sophistication:</p>

<ol>
    <li><strong>Exact solutions</strong> (Chapters 1-7): When the equation is linear or has special structure, we can write down explicit formulas.</li>
    <li><strong>Series and transforms</strong> (Chapters 8-11): When explicit formulas fail, power series and Laplace transforms provide systematic approximation and computation methods.</li>
    <li><strong>Qualitative theory</strong> (Chapters 12-17): Phase portraits, stability analysis, and topological arguments tell us <em>what kind</em> of behavior to expect without solving the equation.</li>
    <li><strong>Bifurcations and chaos</strong> (Chapters 18-19): As parameters change, the qualitative behavior itself changes. In the end, deterministic systems can produce behavior that is, for all practical purposes, random.</li>
</ol>

<h3>Open Problems</h3>

<div class="env-block remark">
    <div class="env-title">The Lorenz Attractor: Proved at Last</div>
    <div class="env-body">
        <p>For decades, the existence of the Lorenz attractor was only established numerically. In 2002, Warwick Tucker provided a rigorous computer-assisted proof that the Lorenz system at its classical parameters does indeed have a strange attractor with a positive Lyapunov exponent. This required interval arithmetic and careful error bounds, as the attractor itself does not have a simple analytic description.</p>
    </div>
</div>

<p>Many fundamental questions remain open:</p>
<ul>
    <li><strong>Hilbert's 16th problem</strong> (second part): What is the maximum number of limit cycles for a polynomial planar system of degree \\(n\\)? Unknown even for \\(n = 2\\).</li>
    <li><strong>Navier-Stokes existence and smoothness</strong>: The equations governing fluid flow are a system of PDEs. Whether solutions remain smooth for all time in 3D is a Millennium Prize Problem worth \\$1,000,000.</li>
    <li><strong>Universality beyond period-doubling</strong>: Feigenbaum universality applies to unimodal maps. What about higher-dimensional systems? Universality in the transition to turbulence is partially understood but far from complete.</li>
    <li><strong>Quantum chaos</strong>: How does classical chaos manifest in quantum mechanics, where the Schr&ouml;dinger equation is linear? The field of quantum chaos studies spectral statistics, scarring, and semiclassical limits.</li>
</ul>

<h3>The Philosophical Message</h3>

<p>Chaos theory overturned the Laplacian dream of perfect predictability. Even in a universe governed by deterministic laws, <em>prediction</em> requires infinite precision of measurement, which is physically impossible. The distinction between determinism and predictability is not philosophical hair-splitting; it is a mathematical theorem with quantitative consequences (the predictability horizon).</p>

<p>Yet chaos is not merely the absence of order. Strange attractors have exquisite geometric structure. Feigenbaum universality reveals deep, unexpected connections between seemingly unrelated systems. The mathematics of chaos is simultaneously the mathematics of hidden order.</p>

<div class="env-block intuition">
    <div class="env-title">The Course in One Sentence</div>
    <div class="env-body">
        <p>Differential equations are the language in which nature expresses its laws; their solutions are the stories nature tells; and the qualitative theory of ODEs, from fixed points to chaos, is our attempt to understand the <em>grammar</em> of those stories.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Further Reading</div>
    <div class="env-body">
        <ul>
            <li><strong>Strogatz, Nonlinear Dynamics and Chaos</strong>: The best introductory textbook, with wonderful examples and exercises.</li>
            <li><strong>Perko, Differential Equations and Dynamical Systems</strong>: Rigorous graduate text covering the theory behind Chapters 12-19.</li>
            <li><strong>Gleick, Chaos: Making a New Science</strong>: Popular account of the history and ideas of chaos theory.</li>
            <li><strong>Lorenz, The Essence of Chaos</strong>: By the master himself, beautifully written.</li>
            <li><strong>Devaney, An Introduction to Chaotic Dynamical Systems</strong>: Rigorous treatment of discrete maps and the mathematical foundations of chaos.</li>
        </ul>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: '(Essay) Explain in your own words why sensitive dependence on initial conditions makes long-term weather prediction fundamentally limited, even with perfect models and arbitrarily powerful computers. What is the role of measurement precision?',
                    hint: 'Think about the predictability horizon formula \\(T_{\\text{predict}} \\approx \\frac{1}{\\lambda_{\\max}} \\ln(\\Delta/\\delta_0)\\) and the fact that measurement precision is always finite.',
                    solution: 'Even with a perfect model (no model error), measurement of the initial state has finite precision \\(\\delta_0 > 0\\). If the maximal Lyapunov exponent \\(\\lambda_{\\max} > 0\\), the error grows as \\(e^{\\lambda_{\\max} t}\\). The prediction becomes useless when the error reaches the scale \\(\\Delta\\) of the attractor, at time \\(T \\approx \\frac{1}{\\lambda_{\\max}} \\ln(\\Delta/\\delta_0)\\). Improving precision by a factor of 10 buys only \\(\\ln 10 / \\lambda_{\\max}\\) additional time units. For weather (\\(\\lambda_{\\max} \\sim 1/\\text{day}\\)), this means improving measurement by a million-fold extends forecasts by only about 14 days. No computer can overcome this; the limitation is in the physics, not the computation.'
                }
            ]
        }
    ]
});
