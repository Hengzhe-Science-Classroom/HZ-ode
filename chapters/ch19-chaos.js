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
    <div class="env-title">A Philosophical Puzzle</div>
    <div class="env-body">
        <p>Laplace famously imagined a demon who knew the position and velocity of every particle in the universe. Given the laws of physics, the demon could compute the future with perfect certainty. This is the promise of determinism: equations determine everything.</p>
        <p>And yet the weather forecast is wrong after a week. The solar system may become chaotic on billion-year timescales. A dripping faucet can produce irregular, seemingly random drips. How can deterministic equations produce behavior that looks random?</p>
    </div>
</div>

<p>For most of the history of differential equations, mathematicians and physicists assumed that simple equations produce simple, predictable behavior. A small change in initial conditions should produce a correspondingly small change in the solution. This intuition is reasonable, and for many systems it is correct.</p>

<p>It is not always correct.</p>

<h3>What Is Chaos?</h3>

<p>Informally, a dynamical system is <em>chaotic</em> if it is:</p>
<ol>
    <li><strong>Deterministic</strong>: governed by exact equations with no randomness.</li>
    <li><strong>Sensitive to initial conditions</strong>: two trajectories starting arbitrarily close together eventually diverge exponentially.</li>
    <li><strong>Topologically mixing</strong>: trajectories from any region eventually pass through every other region.</li>
    <li><strong>Dense periodic orbits</strong>: periodic trajectories are dense in the attractor.</li>
</ol>

<p>Sensitivity to initial conditions is the most practically important property. It means that long-term prediction is impossible in practice, even though the equations are perfectly deterministic. This is not a failure of mathematics; it is a fundamental feature of the dynamics.</p>

<h3>The History</h3>

<p>Henri Poincaré first glimpsed chaos around 1890 while studying the three-body problem. He realized that small perturbations could lead to wildly different orbits, a result so disturbing he initially tried to suppress the published paper. The subject lay dormant for decades.</p>

<p>The modern era began in 1963 when meteorologist Edward Lorenz, working with a primitive computer, discovered that rounding initial conditions to three decimal places instead of six completely changed the long-term weather simulation. He published "Deterministic Nonperiodic Flow," describing what we now call the Lorenz system. Within twenty years, chaos had transformed physics, biology, economics, and engineering.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Chaotic Dynamical System)</div>
    <div class="env-body">
        <p>A dynamical system \\(\\dot{\\mathbf{x}} = \\mathbf{f}(\\mathbf{x})\\) (or map \\(\\mathbf{x}_{n+1} = \\mathbf{f}(\\mathbf{x}_n)\\)) is <strong>chaotic</strong> on an invariant set \\(\\Lambda\\) if:</p>
        <ol>
            <li>\\(\\mathbf{f}\\) is sensitive to initial conditions on \\(\\Lambda\\): there exists \\(\\delta > 0\\) such that for every \\(x \\in \\Lambda\\) and every \\(\\epsilon > 0\\), there exists \\(y\\) with \\(|x - y| < \\epsilon\\) and \\(n \\geq 0\\) such that \\(|f^n(x) - f^n(y)| > \\delta\\).</li>
            <li>\\(\\mathbf{f}\\) is topologically transitive on \\(\\Lambda\\).</li>
            <li>The periodic points of \\(\\mathbf{f}\\) are dense in \\(\\Lambda\\).</li>
        </ol>
    </div>
</div>

<p>This chapter explores chaos through three complementary lenses: the Lorenz system (a continuous-time ODE), the logistic map (a discrete-time map), and the geometric structure of strange attractors. Together they reveal a landscape more intricate and beautiful than anyone expected from simple deterministic equations.</p>

<div class="viz-placeholder" data-viz="viz-lorenz"></div>
`,
            visualizations: [
                {
                    id: 'viz-lorenz',
                    title: 'The Lorenz Attractor — Showpiece',
                    description: 'The iconic butterfly-shaped attractor. Adjust \\(\\sigma\\), \\(r\\), \\(b\\) with sliders. Watch the trajectory spiral around one lobe, then jump unpredictably to the other. Press Reset to restart from near the same initial condition.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 680, height: 460, originX: 340, originY: 230, scale: 1 });

                        var sigma = 10, r = 28, b = 8/3;
                        var trail = [];
                        var maxTrail = 3000;
                        var t = 0, dt = 0.005;

                        // project 3D (x,y,z) -> 2D using oblique projection
                        function project(x, y, z) {
                            var px = x * 5 + y * (-3);
                            var py = -z * 6 + (x + y) * 1.2;
                            return [px, py];
                        }

                        var state = [0.1, 0, 0];
                        function lorenzStep(s) {
                            var dx = sigma * (s[1] - s[0]);
                            var dy = s[0] * (r - s[2]) - s[1];
                            var dz = s[0] * s[1] - b * s[2];
                            // RK4
                            var k1 = [dx, dy, dz];
                            var s2 = [s[0] + dt/2*k1[0], s[1] + dt/2*k1[1], s[2] + dt/2*k1[2]];
                            var k2 = [sigma*(s2[1]-s2[0]), s2[0]*(r-s2[2])-s2[1], s2[0]*s2[1]-b*s2[2]];
                            var s3 = [s[0] + dt/2*k2[0], s[1] + dt/2*k2[1], s[2] + dt/2*k2[2]];
                            var k3 = [sigma*(s3[1]-s3[0]), s3[0]*(r-s3[2])-s3[1], s3[0]*s3[1]-b*s3[2]];
                            var s4 = [s[0] + dt*k3[0], s[1] + dt*k3[1], s[2] + dt*k3[2]];
                            var k4 = [sigma*(s4[1]-s4[0]), s4[0]*(r-s4[2])-s4[1], s4[0]*s4[1]-b*s4[2]];
                            return [
                                s[0] + dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]),
                                s[1] + dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1]),
                                s[2] + dt/6*(k1[2]+2*k2[2]+2*k3[2]+k4[2])
                            ];
                        }

                        VizEngine.createSlider(controls, '\u03c3', 1, 20, sigma, 0.5, function(v) { sigma = v; trail = []; state = [0.1, 0, 0]; });
                        VizEngine.createSlider(controls, 'r', 1, 50, r, 0.5, function(v) { r = v; trail = []; state = [0.1, 0, 0]; });
                        VizEngine.createSlider(controls, 'b', 0.5, 5, b, 0.1, function(v) { b = v; trail = []; state = [0.1, 0, 0]; });
                        VizEngine.createButton(controls, 'Reset', function() { trail = []; state = [0.1, 0, 0]; t = 0; });

                        viz.animate(function() {
                            // step several times per frame
                            for (var i = 0; i < 8; i++) {
                                state = lorenzStep(state);
                                var p = project(state[0], state[1], state[2]);
                                trail.push([p[0], p[1], t]);
                                t += dt;
                            }
                            if (trail.length > maxTrail) trail.splice(0, trail.length - maxTrail);

                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw faded trail
                            for (var j = 1; j < trail.length; j++) {
                                var age = j / trail.length;
                                var alpha = Math.min(1, age * 2);
                                // color shifts from purple to teal based on lobe
                                var hue = trail[j][0] > 0 ? 200 : 280;
                                ctx.strokeStyle = 'hsla(' + hue + ',80%,65%,' + alpha.toFixed(2) + ')';
                                ctx.lineWidth = 1.2;
                                ctx.beginPath();
                                var sc1 = viz.toScreen(trail[j-1][0], trail[j-1][1]);
                                var sc2 = viz.toScreen(trail[j][0], trail[j][1]);
                                ctx.moveTo(sc1[0], sc1[1]);
                                ctx.lineTo(sc2[0], sc2[1]);
                                ctx.stroke();
                            }

                            // Current point
                            var cur = viz.toScreen(trail[trail.length-1][0], trail[trail.length-1][1]);
                            ctx.fillStyle = '#ffffff';
                            ctx.beginPath(); ctx.arc(cur[0], cur[1], 3, 0, Math.PI*2); ctx.fill();

                            // Labels
                            viz.screenText('Lorenz Attractor   \u03c3=' + sigma.toFixed(1) + '  r=' + r.toFixed(1) + '  b=' + b.toFixed(2),
                                viz.width/2, 18, viz.colors.white, 13);
                            viz.screenText('x\u2032 = \u03c3(y \u2212 x)', viz.width - 10, viz.height - 50, viz.colors.text, 11, 'right');
                            viz.screenText('y\u2032 = rx \u2212 y \u2212 xz', viz.width - 10, viz.height - 35, viz.colors.text, 11, 'right');
                            viz.screenText('z\u2032 = xy \u2212 bz', viz.width - 10, viz.height - 20, viz.colors.text, 11, 'right');
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Explain in your own words why a deterministic system can be unpredictable in practice. What does "sensitive dependence on initial conditions" mean mathematically?',
                    hint: 'Think about what happens to the distance between two nearby trajectories as time increases.',
                    solution: 'A deterministic system has unique solutions for each initial condition, so in principle the future is determined. However, if two trajectories starting a distance \\(\\epsilon\\) apart diverge as \\(\\epsilon e^{\\lambda t}\\) with \\(\\lambda > 0\\) (the Lyapunov exponent), then any finite measurement error in the initial condition grows exponentially. After time \\(T \\sim \\lambda^{-1} \\ln(L/\\epsilon)\\) (where \\(L\\) is the attractor size), the error is comparable to the full range of the dynamics, and prediction is impossible. Determinism guarantees unique solutions, not that those solutions are computable from imprecise data.'
                },
                {
                    question: 'The Lorenz system with \\(\\sigma = 10\\), \\(r = 28\\), \\(b = 8/3\\) has three equilibrium points. Find them.',
                    hint: 'Set \\(\\dot{x} = \\dot{y} = \\dot{z} = 0\\). The origin is one. For the others, use \\(\\sigma(y-x) = 0\\) to get \\(y = x\\), then substitute into the remaining equations.',
                    solution: 'Setting \\(\\dot{x} = 0\\) gives \\(y = x\\). Setting \\(\\dot{z} = 0\\) gives \\(x^2 = bz\\), so \\(z = x^2/b\\). Setting \\(\\dot{y} = 0\\) gives \\(x(r - z) - y = 0\\), so \\(x(r - x^2/b) - x = 0\\), giving \\(x = 0\\) (the origin) or \\(x^2 = b(r-1)\\). For \\(r = 28\\), \\(b = 8/3\\): \\(x = \\pm\\sqrt{8/3 \\cdot 27} = \\pm 6\\sqrt{2}\\). The three equilibria are \\((0,0,0)\\) and \\((\\pm 6\\sqrt{2}, \\pm 6\\sqrt{2}, 27)\\).'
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

<div class="env-block intuition">
    <div class="env-title">From Weather to Waterwheels</div>
    <div class="env-body">
        <p>Lorenz derived his famous equations from a drastic simplification of atmospheric convection: warm air rises from the ground, cool air descends from above. Truncating a Fourier expansion to just three modes gives three coupled ODEs. The same equations also describe a chaotic waterwheel: a wheel with leaky buckets around its rim, filled by a steady stream of water from above.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Lorenz System)</div>
    <div class="env-body">
        <p>The Lorenz system is:</p>
        \\[
        \\dot{x} = \\sigma(y - x), \\quad
        \\dot{y} = rx - y - xz, \\quad
        \\dot{z} = xy - bz,
        \\]
        <p>where \\(\\sigma > 0\\) is the Prandtl number, \\(r > 0\\) is the Rayleigh number (normalized), and \\(b > 0\\) is a geometric parameter. Lorenz's original choice was \\(\\sigma = 10\\), \\(r = 28\\), \\(b = 8/3\\).</p>
    </div>
</div>

<h3>Physical Interpretation</h3>

<p>In the convection model: \\(x\\) is proportional to the intensity of the convective motion, \\(y\\) is proportional to the temperature difference between ascending and descending currents, and \\(z\\) measures the departure from linearity of the vertical temperature profile.</p>

<h3>Equilibria and Their Stability</h3>

<p>The origin \\((0,0,0)\\) is always an equilibrium. For \\(r > 1\\), two additional equilibria appear:</p>
\\[
C^\\pm = (\\pm\\sqrt{b(r-1)},\\ \\pm\\sqrt{b(r-1)},\\ r-1).
\\]

<p>For \\(\\sigma = 10\\), \\(b = 8/3\\), linearization at \\(C^\\pm\\) shows these are stable spirals for \\(1 < r < r_H\\) and unstable (with a Hopf bifurcation) at \\(r_H = \\sigma(\\sigma + b + 3)/(\\sigma - b - 1) \\approx 24.74\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 19.1 (Lorenz Attractor)</div>
    <div class="env-body">
        <p>For \\(\\sigma = 10\\), \\(r = 28\\), \\(b = 8/3\\), the Lorenz system has a compact, invariant, attracting set \\(\\mathcal{A}\\) with the following properties:</p>
        <ol>
            <li>All trajectories enter a bounded ellipsoid and remain there for all future time.</li>
            <li>\\(\\mathcal{A}\\) has zero volume (the system is dissipative: \\(\\nabla \\cdot \\mathbf{f} = -(\\sigma + 1 + b) < 0\\)).</li>
            <li>\\(\\mathcal{A}\\) has a fractal (non-integer) Hausdorff dimension, approximately \\(2.06\\).</li>
            <li>The dynamics on \\(\\mathcal{A}\\) are chaotic: the largest Lyapunov exponent is approximately \\(0.906\\).</li>
        </ol>
    </div>
</div>

<h3>Dissipative Structure</h3>

<p>The divergence of the vector field is constant:</p>
\\[
\\nabla \\cdot \\mathbf{f} = \\frac{\\partial \\dot{x}}{\\partial x} + \\frac{\\partial \\dot{y}}{\\partial y} + \\frac{\\partial \\dot{z}}{\\partial z} = -\\sigma - 1 - b.
\\]

<p>By Liouville's theorem, a volume element \\(V(t)\\) evolves as \\(V(t) = V(0) e^{-(\\sigma + 1 + b)t}\\). For \\(\\sigma = 10\\), \\(b = 8/3\\), this is \\(V(t) = V(0) e^{-13.67 t}\\). Volumes shrink to zero exponentially fast. The attractor must therefore have zero volume — it is a fractal set embedded in three dimensions.</p>

<div class="env-block remark">
    <div class="env-title">The Two-Lobe Structure</div>
    <div class="env-body">
        <p>A trajectory on the Lorenz attractor spirals outward around one of the two unstable equilibria \\(C^\\pm\\), then jumps to the neighborhood of the other. The number of revolutions around each lobe before switching appears to follow no periodic pattern, despite being completely determined by the initial condition. This is the essence of chaos in continuous time: infinite sensitivity encoded in the topology of a fractal set.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-butterfly-effect"></div>
`,
            visualizations: [
                {
                    id: 'viz-butterfly-effect',
                    title: 'Butterfly Effect: Two Trajectories Diverge',
                    description: 'Two trajectories start a tiny distance \\(\\epsilon\\) apart. Watch them follow nearly identical paths at first, then diverge completely. The slider controls the initial separation \\(\\epsilon\\). The distance between them grows exponentially.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 680, height: 500, originX: 340, originY: 250, scale: 1 });

                        var sigma = 10, r = 28, b = 8/3;
                        var eps = 1e-5;
                        var trail1 = [], trail2 = [], distTrail = [];
                        var maxTrail = 2500;
                        var s1 = [0.1, 0, 0], s2 = [0.1 + eps, 0, 0];
                        var running = true;

                        function rk4(s) {
                            var dt = 0.005;
                            function f(s) { return [sigma*(s[1]-s[0]), s[0]*(r-s[2])-s[1], s[0]*s[1]-b*s[2]]; }
                            var k1 = f(s);
                            var s2b = [s[0]+dt/2*k1[0], s[1]+dt/2*k1[1], s[2]+dt/2*k1[2]];
                            var k2 = f(s2b);
                            var s3b = [s[0]+dt/2*k2[0], s[1]+dt/2*k2[1], s[2]+dt/2*k2[2]];
                            var k3 = f(s3b);
                            var s4b = [s[0]+dt*k3[0], s[1]+dt*k3[1], s[2]+dt*k3[2]];
                            var k4 = f(s4b);
                            return [s[0]+dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]),
                                    s[1]+dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1]),
                                    s[2]+dt/6*(k1[2]+2*k2[2]+2*k3[2]+k4[2])];
                        }

                        function project(x, y, z) {
                            return [x * 5 + y * (-3), -z * 6 + (x + y) * 1.2];
                        }

                        var epsOptions = [1e-8, 1e-6, 1e-5, 1e-4, 1e-3, 0.01];
                        var epsIdx = 2;

                        function reset() {
                            trail1 = []; trail2 = []; distTrail = [];
                            s1 = [0.1, 0, 0]; s2 = [0.1 + epsOptions[epsIdx], 0, 0];
                        }

                        VizEngine.createSlider(controls, '\u03b5 (10\u207f)', 0, epsOptions.length - 1, epsIdx, 1, function(v) {
                            epsIdx = Math.round(v); reset();
                        });
                        VizEngine.createButton(controls, 'Reset', reset);

                        viz.animate(function() {
                            if (!running) return;
                            for (var i = 0; i < 6; i++) {
                                s1 = rk4(s1); s2 = rk4(s2);
                                var p1 = project(s1[0], s1[1], s1[2]);
                                var p2 = project(s2[0], s2[1], s2[2]);
                                var d = Math.sqrt((s1[0]-s2[0])**2+(s1[1]-s2[1])**2+(s1[2]-s2[2])**2);
                                trail1.push(p1); trail2.push(p2); distTrail.push(d);
                            }
                            if (trail1.length > maxTrail) {
                                trail1.splice(0, 6); trail2.splice(0, 6); distTrail.splice(0, 6);
                            }

                            viz.clear();
                            var ctx = viz.ctx;

                            // Split canvas: top 65% for trajectories, bottom 35% for distance
                            var splitY = Math.round(viz.height * 0.63);

                            // Trajectory panel
                            ctx.save();
                            ctx.beginPath(); ctx.rect(0, 0, viz.width, splitY); ctx.clip();

                            for (var j = 1; j < trail1.length; j++) {
                                var age = j / trail1.length;
                                var a = Math.min(1, age * 2.5);
                                ctx.strokeStyle = 'rgba(88,166,255,' + a.toFixed(2) + ')';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                var sc = viz.toScreen(trail1[j-1][0], trail1[j-1][1]);
                                var sc2 = viz.toScreen(trail1[j][0], trail1[j][1]);
                                ctx.moveTo(sc[0], sc[1]); ctx.lineTo(sc2[0], sc2[1]); ctx.stroke();
                            }
                            for (var j = 1; j < trail2.length; j++) {
                                var age2 = j / trail2.length;
                                var a2 = Math.min(1, age2 * 2.5);
                                ctx.strokeStyle = 'rgba(248,129,74,' + a2.toFixed(2) + ')';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                var sc3 = viz.toScreen(trail2[j-1][0], trail2[j-1][1]);
                                var sc4 = viz.toScreen(trail2[j][0], trail2[j][1]);
                                ctx.moveTo(sc3[0], sc3[1]); ctx.lineTo(sc4[0], sc4[1]); ctx.stroke();
                            }
                            ctx.restore();

                            // Legend for trajectories
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(10, 12, 18, 3);
                            viz.screenText('Trajectory 1 (x\u2080 = 0.1)', 34, 14, viz.colors.blue, 11, 'left');
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(10, 26, 18, 3);
                            viz.screenText('Trajectory 2 (x\u2080 = 0.1 + \u03b5,  \u03b5 = ' + epsOptions[epsIdx].toExponential(0) + ')', 34, 28, viz.colors.orange, 11, 'left');

                            // Distance panel
                            ctx.fillStyle = '#0c0c20';
                            ctx.fillRect(0, splitY, viz.width, viz.height - splitY);
                            ctx.strokeStyle = '#1a1a40'; ctx.lineWidth = 0.5;
                            ctx.beginPath(); ctx.moveTo(0, splitY); ctx.lineTo(viz.width, splitY); ctx.stroke();

                            viz.screenText('Distance |x\u2081(t) \u2212 x\u2082(t)| between trajectories', viz.width/2, splitY + 12, viz.colors.text, 11);

                            if (distTrail.length > 2) {
                                var maxD = Math.max.apply(null, distTrail);
                                var panH = viz.height - splitY - 30;
                                var panY0 = splitY + 25;
                                var ww = viz.width - 60;
                                var x0 = 50;

                                // Log scale
                                var logMax = Math.log10(Math.max(maxD, 1));
                                var logMin = Math.log10(Math.max(epsOptions[epsIdx], 1e-10));
                                var logRange = logMax - logMin || 1;

                                ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (var k = 0; k < distTrail.length; k++) {
                                    var xp = x0 + (k / (distTrail.length - 1)) * ww;
                                    var logD = Math.log10(Math.max(distTrail[k], 1e-15));
                                    var yp = panY0 + panH - ((logD - logMin) / logRange) * panH;
                                    yp = Math.max(panY0, Math.min(panY0 + panH, yp));
                                    k === 0 ? ctx.moveTo(xp, yp) : ctx.lineTo(xp, yp);
                                }
                                ctx.stroke();

                                // Y axis labels
                                ctx.fillStyle = viz.colors.text; ctx.font = '9px -apple-system,sans-serif';
                                ctx.textAlign = 'right';
                                for (var p = Math.ceil(logMin); p <= Math.ceil(logMax); p++) {
                                    var yy = panY0 + panH - ((p - logMin) / logRange) * panH;
                                    if (yy < panY0 || yy > panY0 + panH) continue;
                                    ctx.fillText('10\u207b' + Math.abs(p < 0 ? -p : '') + (p >= 0 ? p : ''), x0 - 4, yy + 3);
                                }
                            }
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the Lorenz system is dissipative by computing \\(\\nabla \\cdot \\mathbf{f}\\), and deduce that phase volumes shrink. What does this imply about the dimension of any attractor?',
                    hint: 'Compute the sum of partial derivatives \\(\\partial\\dot{x}/\\partial x + \\partial\\dot{y}/\\partial y + \\partial\\dot{z}/\\partial z\\), then use Liouville\'s theorem.',
                    solution: '\\(\\partial\\dot{x}/\\partial x = -\\sigma\\), \\(\\partial\\dot{y}/\\partial y = -1\\), \\(\\partial\\dot{z}/\\partial z = -b\\). So \\(\\nabla\\cdot\\mathbf{f} = -(\\sigma+1+b) < 0\\). By Liouville\'s theorem, a volume element satisfies \\(\\dot{V} = (\\nabla\\cdot\\mathbf{f})V\\), giving \\(V(t) = V(0)e^{-(\\sigma+1+b)t} \\to 0\\). Any invariant set that attracts orbits must therefore have zero volume — it cannot contain an open set, so its Hausdorff dimension is strictly less than 3. For the Lorenz attractor, the dimension is approximately 2.06.'
                },
                {
                    question: 'The Lorenz equations are invariant under the transformation \\((x,y,z) \\mapsto (-x,-y,z)\\). What does this symmetry imply about the attractor?',
                    hint: 'Substitute \\(-x\\) for \\(x\\) and \\(-y\\) for \\(y\\) into each equation.',
                    solution: 'Under \\((x,y,z)\\mapsto(-x,-y,z)\\): \\(\\dot{x}\\mapsto\\sigma(-y-(-x))=\\sigma(y-x)=-\\dot{x}|_{(x,y,z)}\\) — wait, \\(\\frac{d(-x)}{dt} = -\\dot{x} = -\\sigma(y-x) = \\sigma(-y-(-x))\\) which is \\(\\sigma\\) times (new \\(y\\) minus new \\(x\\)). Similarly for the other components. So if \\((x(t),y(t),z(t))\\) is a solution, so is \\((-x(t),-y(t),z(t))\\). This \\(\\mathbb{Z}_2\\) symmetry means the attractor is symmetric: if a point is on the attractor, so is its image under this rotation by \\(\\pi\\) about the \\(z\\)-axis. The two lobes of the butterfly are related by this symmetry.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Sensitive Dependence on Initial Conditions
        // ================================================================
        {
            id: 'sec-sensitivity',
            title: 'Sensitive Dependence on Initial Conditions',
            content: `
<h2>Sensitive Dependence on Initial Conditions</h2>

<div class="env-block intuition">
    <div class="env-title">The Butterfly Effect</div>
    <div class="env-body">
        <p>Lorenz asked in a 1972 talk: "Does the flap of a butterfly's wings in Brazil set off a tornado in Texas?" The answer implicit in his work is: in principle, yes. A sufficiently small perturbation anywhere can cascade through the atmosphere's chaotic dynamics into a large effect. The atmosphere is a system with positive Lyapunov exponents, so long-range weather forecasting is fundamentally limited, not just technologically.</p>
    </div>
</div>

<h3>Lyapunov Exponents</h3>

<p>The <em>Lyapunov exponents</em> quantify the average rate of divergence (or convergence) of nearby trajectories. For a flow in \\(\\mathbb{R}^n\\), there are \\(n\\) Lyapunov exponents \\(\\lambda_1 \\geq \\lambda_2 \\geq \\cdots \\geq \\lambda_n\\).</p>

<div class="env-block definition">
    <div class="env-title">Definition (Lyapunov Exponent)</div>
    <div class="env-body">
        <p>Let \\(\\Phi^t\\) be the flow of \\(\\dot{\\mathbf{x}} = \\mathbf{f}(\\mathbf{x})\\). For an initial condition \\(\\mathbf{x}_0\\) and a tangent vector \\(\\mathbf{v}\\), the <strong>Lyapunov exponent</strong> in direction \\(\\mathbf{v}\\) is</p>
        \\[
        \\lambda = \\lim_{t \\to \\infty} \\frac{1}{t} \\ln \\frac{\\|D\\Phi^t(\\mathbf{x}_0)\\mathbf{v}\\|}{\\|\\mathbf{v}\\|},
        \\]
        <p>when this limit exists. The largest Lyapunov exponent \\(\\lambda_1\\) determines the exponential rate at which nearby trajectories diverge. If \\(\\lambda_1 > 0\\), the system is chaotic (in the sense of sensitive dependence).</p>
    </div>
</div>

<p>By Oseledets's multiplicative ergodic theorem, for almost every initial condition on an ergodic attractor, the Lyapunov exponents are the same and independent of the initial condition.</p>

<h3>Predictability Horizon</h3>

<p>If two initial conditions differ by \\(\\epsilon\\) and the attractor has size \\(L\\), the <em>predictability horizon</em> is</p>
\\[
T_{\\text{pred}} \\approx \\frac{1}{\\lambda_1} \\ln \\frac{L}{\\epsilon}.
\\]

<p>For the atmosphere, \\(\\lambda_1^{-1} \\approx 5\\) days and \\(L/\\epsilon \\approx 10^7\\), giving \\(T_{\\text{pred}} \\approx 5 \\times 7 \\times \\ln 10 \\approx 80\\) days. In practice, uncertainty amplification in the atmosphere limits reliable weather forecasting to about 10--14 days. The logarithmic dependence on \\(\\epsilon\\) is decisive: even infinite precision in measurements improves the horizon only logarithmically.</p>

<h3>Lorenz Exponents</h3>

<p>For the Lorenz system with \\(\\sigma = 10\\), \\(r = 28\\), \\(b = 8/3\\), the three Lyapunov exponents are approximately:</p>
\\[
\\lambda_1 \\approx 0.906, \\quad \\lambda_2 \\approx 0, \\quad \\lambda_3 \\approx -14.57.
\\]

<p>The first is positive (chaotic), the second is zero (corresponds to motion along the flow), and the third is strongly negative (volumes contract). Their sum equals \\(-(\\sigma+1+b) = -13.67\\), consistent with the dissipative structure.</p>

<div class="env-block remark">
    <div class="env-title">Computing Lyapunov Exponents</div>
    <div class="env-body">
        <p>In practice, one integrates the original ODE together with the <em>variational equations</em> (the linearization along the trajectory), periodically renormalizing the tangent vectors using Gram-Schmidt orthogonalization. The average log-growth rate of each orthonormal vector converges to a Lyapunov exponent. This is the QR method of Benettin et al. (1980).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-lyapunov-exponent"></div>
`,
            visualizations: [
                {
                    id: 'viz-lyapunov-exponent',
                    title: 'Largest Lyapunov Exponent of the Logistic Map vs r',
                    description: 'For the logistic map \\(x_{n+1} = rx_n(1-x_n)\\), the largest Lyapunov exponent \\(\\lambda = \\lim_{N\\to\\infty}\\frac{1}{N}\\sum_n \\ln|r(1-2x_n)|\\). Positive \\(\\lambda\\) means chaos; negative means stable orbit; \\(\\lambda=0\\) marks bifurcation points.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 680, height: 360, originX: 60, originY: 280, scale: 1 });

                        var rMin = 2.5, rMax = 4.0;
                        var nR = 600;
                        var warmup = 500, compute = 1000;

                        var lyapData = [];
                        function computeLyapunov() {
                            lyapData = [];
                            for (var i = 0; i <= nR; i++) {
                                var rv = rMin + (rMax - rMin) * i / nR;
                                var x = 0.5;
                                for (var j = 0; j < warmup; j++) x = rv * x * (1 - x);
                                var sum = 0, valid = true;
                                for (var j = 0; j < compute; j++) {
                                    var deriv = Math.abs(rv * (1 - 2 * x));
                                    if (deriv < 1e-15) { valid = false; break; }
                                    sum += Math.log(deriv);
                                    x = rv * x * (1 - x);
                                }
                                lyapData.push(valid ? sum / compute : -Infinity);
                            }
                        }
                        computeLyapunov();

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width - 80, H = 240;
                            var x0 = 60, y0 = 30, yAxis = y0 + H * 0.4;

                            // Background panels
                            ctx.fillStyle = '#1a1a2e';
                            ctx.fillRect(x0, y0, W, H);

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.4;
                            for (var yl = -1.5; yl <= 1.0; yl += 0.5) {
                                var yp = yAxis - yl * (H * 0.4) / 1.5;
                                if (yp < y0 || yp > y0 + H) continue;
                                ctx.beginPath(); ctx.moveTo(x0, yp); ctx.lineTo(x0 + W, yp); ctx.stroke();
                                ctx.fillStyle = viz.colors.text; ctx.font = '9px -apple-system,sans-serif';
                                ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                                ctx.fillText(yl.toFixed(1), x0 - 4, yp);
                            }

                            // Zero line
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.setLineDash([4,3]);
                            ctx.beginPath(); ctx.moveTo(x0, yAxis); ctx.lineTo(x0+W, yAxis); ctx.stroke();
                            ctx.setLineDash([]);

                            // Shade chaos regions (lambda > 0)
                            for (var i = 0; i < lyapData.length - 1; i++) {
                                if (lyapData[i] > 0) {
                                    var xp = x0 + (i / nR) * W;
                                    ctx.fillStyle = 'rgba(248,81,73,0.12)';
                                    ctx.fillRect(xp, y0, W/nR+1, H);
                                }
                            }

                            // Lyapunov curve
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i < lyapData.length; i++) {
                                var lv = lyapData[i];
                                if (!isFinite(lv) || lv < -2.5) { started = false; continue; }
                                var xp = x0 + (i / nR) * W;
                                var yp2 = yAxis - lv * (H * 0.4) / 1.5;
                                yp2 = Math.max(y0, Math.min(y0 + H, yp2));
                                ctx.strokeStyle = lv > 0 ? viz.colors.red : viz.colors.teal;
                                if (!started) { ctx.beginPath(); ctx.moveTo(xp, yp2); started = true; }
                                else ctx.lineTo(xp, yp2);
                                ctx.stroke();
                                if (started) { ctx.beginPath(); ctx.moveTo(xp, yp2); }
                            }

                            // X axis labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var rv = 2.5; rv <= 4.0; rv += 0.25) {
                                var xp3 = x0 + ((rv - rMin) / (rMax - rMin)) * W;
                                ctx.fillText(rv.toFixed(2), xp3, y0 + H + 5);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.4;
                                ctx.beginPath(); ctx.moveTo(xp3, y0); ctx.lineTo(xp3, y0+H); ctx.stroke();
                            }

                            viz.screenText('r', x0 + W/2, y0 + H + 26, viz.colors.white, 13);
                            viz.screenText('\u03bb (Lyapunov exponent)', 14, y0 + H/2, viz.colors.text, 10, 'center');
                            viz.screenText('Largest Lyapunov Exponent of the Logistic Map', viz.width/2, 14, viz.colors.white, 13);

                            // Annotations
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.teal; ctx.textAlign = 'left';
                            ctx.fillText('\u03bb < 0: stable', x0 + 5, y0 + H * 0.7);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillText('\u03bb > 0: chaos', x0 + W * 0.75, y0 + 6);

                            // Color legend
                            viz.screenText('\u2014 stable (\u03bb<0)', viz.width - 150, viz.height - 30, viz.colors.teal, 11, 'left');
                            viz.screenText('\u2014 chaotic (\u03bb>0)', viz.width - 150, viz.height - 16, viz.colors.red, 11, 'left');
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'The largest Lyapunov exponent of the Lorenz system is \\(\\lambda_1 \\approx 0.906\\). If your initial condition has an error of \\(\\epsilon = 10^{-8}\\) and the attractor has size \\(L \\approx 50\\), estimate the predictability horizon.',
                    hint: 'Use \\(T_{\\text{pred}} \\approx \\lambda_1^{-1} \\ln(L/\\epsilon)\\).',
                    solution: '\\(T_{\\text{pred}} \\approx \\frac{1}{0.906} \\ln\\frac{50}{10^{-8}} = \\frac{1}{0.906} \\ln(5 \\times 10^9) \\approx \\frac{1}{0.906} \\times 23.03 \\approx 25.4\\) time units. Since each Lorenz time unit corresponds to roughly a few days in the atmospheric model, this gives a forecast window of weeks at most, regardless of measurement precision.'
                },
                {
                    question: 'Explain why the second Lyapunov exponent \\(\\lambda_2 = 0\\) for the Lorenz attractor. What geometric direction does it correspond to?',
                    hint: 'Consider the tangent vector that points along the flow direction.',
                    solution: 'The tangent vector aligned with the flow (the velocity vector \\(\\mathbf{f}(\\mathbf{x})\\) itself) gets mapped to \\(\\mathbf{f}(\\Phi^t(\\mathbf{x}))\\) under the linearized flow. On a bounded attractor, the magnitude of the velocity fluctuates but does not grow or decay on average, so the Lyapunov exponent in the flow direction is exactly 0. This is a general result: any continuous-time flow on a compact set has at least one zero Lyapunov exponent (corresponding to time-translation along the orbit).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Strange Attractors
        // ================================================================
        {
            id: 'sec-strange-attractors',
            title: 'Strange Attractors',
            content: `
<h2>Strange Attractors</h2>

<div class="env-block intuition">
    <div class="env-title">An Attractor That Is Not a Surface</div>
    <div class="env-body">
        <p>A point attractor has dimension 0. A limit cycle has dimension 1. A torus attractor has dimension 2. But the Lorenz attractor has dimension approximately 2.06 — more than a surface but less than a volume. It is a fractal: zooming in reveals more and more fine structure, self-similar across scales. This is the signature of a <em>strange attractor</em>.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Strange Attractor)</div>
    <div class="env-body">
        <p>An <strong>attractor</strong> is a compact invariant set \\(\\mathcal{A}\\) with a neighborhood \\(U\\) (basin of attraction) such that every trajectory starting in \\(U\\) converges to \\(\\mathcal{A}\\). An attractor is <strong>strange</strong> if it has a non-integer Hausdorff dimension (it is a fractal set) and the dynamics on it are chaotic.</p>
    </div>
</div>

<h3>Fractal Dimension</h3>

<p>The <em>box-counting dimension</em> (or Minkowski dimension) of a set \\(S\\) is</p>
\\[
d_B = \\lim_{\\epsilon \\to 0} \\frac{\\ln N(\\epsilon)}{\\ln(1/\\epsilon)},
\\]
<p>where \\(N(\\epsilon)\\) is the number of boxes of side \\(\\epsilon\\) needed to cover \\(S\\).</p>

<p>The Kaplan-Yorke formula gives an estimate of the attractor dimension from the Lyapunov exponents. If \\(\\lambda_1 \\geq \\lambda_2 \\geq \\cdots \\geq \\lambda_n\\) and \\(j\\) is the largest index such that \\(\\sum_{i=1}^j \\lambda_i \\geq 0\\), then</p>
\\[
d_{KY} = j + \\frac{\\sum_{i=1}^j \\lambda_i}{|\\lambda_{j+1}|}.
\\]

<p>For the Lorenz system: \\(j = 2\\) (since \\(\\lambda_1 + \\lambda_2 \\approx 0.906 > 0\\) but \\(\\lambda_1 + \\lambda_2 + \\lambda_3 < 0\\)), and</p>
\\[
d_{KY} = 2 + \\frac{\\lambda_1 + \\lambda_2}{|\\lambda_3|} = 2 + \\frac{0.906 + 0}{14.57} \\approx 2.062.
\\]

<h3>Self-Similarity</h3>

<p>The Lorenz attractor's fractal nature comes from the repeated folding and stretching of phase-space volumes. At each crossing of the Poincaré section, the attractor resembles a Cantor set in the transverse direction (infinitely many layers, zero measure), while being smooth in the tangential direction. This is the geometric signature of a strange attractor: stretch + fold, iterated infinitely.</p>

<h3>A Gallery of Strange Attractors</h3>

<p>The Lorenz system is not unique. Many simple ODE systems produce strange attractors:</p>

<ul>
    <li><strong>Rössler attractor</strong>: \\(\\dot{x} = -y - z\\), \\(\\dot{y} = x + ay\\), \\(\\dot{z} = b + z(x-c)\\). One of the simplest chaotic flows; for \\(a = 0.2\\), \\(b = 0.2\\), \\(c = 5.7\\), dimension \\(\\approx 2.01\\).</li>
    <li><strong>Hénon map</strong>: \\(x_{n+1} = 1 - ax_n^2 + y_n\\), \\(y_{n+1} = bx_n\\). A 2D discrete map with a strange attractor for \\(a = 1.4\\), \\(b = 0.3\\), dimension \\(\\approx 1.26\\).</li>
    <li><strong>Duffing oscillator</strong>: \\(\\ddot{x} + \\delta\\dot{x} - x + x^3 = \\gamma\\cos(\\omega t)\\). A driven nonlinear oscillator producing chaotic trajectories.</li>
</ul>

<div class="viz-placeholder" data-viz="viz-strange-attractor-gallery"></div>
`,
            visualizations: [
                {
                    id: 'viz-strange-attractor-gallery',
                    title: 'Strange Attractor Gallery',
                    description: 'Select from Lorenz, Rössler, and Hénon attractors. Each is deterministic, each is chaotic, each has fractal structure. Watch the trajectory trace out the attractor.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 680, height: 460, originX: 340, originY: 230, scale: 1 });

                        var selected = 0;
                        var names = ['Lorenz', 'R\xf6ssler', 'H\xe9non'];
                        var dims = ['d \u2248 2.06', 'd \u2248 2.01', 'd \u2248 1.26'];

                        var trail = [];
                        var maxTrail = 3000;
                        var stateC = null; // continuous
                        var stateD = null; // discrete

                        function resetState() {
                            trail = [];
                            if (selected === 0) stateC = [0.1, 0.0, 0.0];
                            else if (selected === 1) stateC = [0.1, 0.0, 0.0];
                            else { stateD = [0.1, 0.0]; }
                        }
                        resetState();

                        var btnRow = document.createElement('div');
                        btnRow.style.display = 'inline-flex'; btnRow.style.gap = '8px';
                        controls.appendChild(btnRow);
                        var btns = names.map(function(nm, idx) {
                            var b = document.createElement('button');
                            b.style.cssText = 'padding:4px 12px;border:1px solid #30363d;border-radius:4px;background:' + (idx===0?'#2a2a60':'#1a1a40') + ';color:#c9d1d9;font-size:0.78rem;cursor:pointer;';
                            b.textContent = nm;
                            b.addEventListener('click', function() {
                                selected = idx;
                                btns.forEach(function(bb, ii) { bb.style.background = ii===idx ? '#2a2a60' : '#1a1a40'; });
                                resetState();
                            });
                            btnRow.appendChild(b); return b;
                        });

                        function rk4C(s, f, dt) {
                            var k1 = f(s);
                            var s2 = [s[0]+dt/2*k1[0], s[1]+dt/2*k1[1], s[2]+dt/2*k1[2]];
                            var k2 = f(s2);
                            var s3 = [s[0]+dt/2*k2[0], s[1]+dt/2*k2[1], s[2]+dt/2*k2[2]];
                            var k3 = f(s3);
                            var s4 = [s[0]+dt*k3[0], s[1]+dt*k3[1], s[2]+dt*k3[2]];
                            var k4 = f(s4);
                            return [s[0]+dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]),
                                    s[1]+dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1]),
                                    s[2]+dt/6*(k1[2]+2*k2[2]+2*k3[2]+k4[2])];
                        }

                        function lorenzF(s) {
                            var sg=10,r=28,b=8/3;
                            return [sg*(s[1]-s[0]), s[0]*(r-s[2])-s[1], s[0]*s[1]-b*s[2]];
                        }
                        function rosslerF(s) {
                            var a=0.2,b=0.2,c=5.7;
                            return [-s[1]-s[2], s[0]+a*s[1], b+s[2]*(s[0]-c)];
                        }

                        viz.animate(function() {
                            if (selected < 2) {
                                // continuous
                                var f = selected === 0 ? lorenzF : rosslerF;
                                var dt = selected === 0 ? 0.005 : 0.01;
                                for (var i = 0; i < 8; i++) {
                                    stateC = rk4C(stateC, f, dt);
                                    var p;
                                    if (selected === 0) p = [stateC[0]*5+stateC[1]*(-3), -stateC[2]*6+(stateC[0]+stateC[1])*1.2];
                                    else p = [stateC[0]*9, -stateC[2]*8+stateC[1]*3];
                                    trail.push(p);
                                }
                            } else {
                                // Henon - iterate many per frame
                                var a=1.4, b=0.3;
                                for (var i = 0; i < 40; i++) {
                                    var xn = 1 - a*stateD[0]*stateD[0] + stateD[1];
                                    var yn = b*stateD[0];
                                    stateD = [xn, yn];
                                    trail.push([stateD[0] * 150, stateD[1] * 500]);
                                }
                            }
                            if (trail.length > maxTrail) trail.splice(0, trail.length - maxTrail);

                            viz.clear();
                            var ctx = viz.ctx;
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange];
                            var col = colors[selected];

                            if (selected === 2) {
                                // Henon: draw as dots
                                for (var j = 0; j < trail.length; j++) {
                                    var age = j / trail.length;
                                    var alpha = 0.3 + 0.7 * age;
                                    ctx.fillStyle = 'rgba(240,136,62,' + alpha.toFixed(2) + ')';
                                    var sc = viz.toScreen(trail[j][0], trail[j][1]);
                                    ctx.beginPath(); ctx.arc(sc[0], sc[1], 1.2, 0, Math.PI*2); ctx.fill();
                                }
                            } else {
                                for (var j = 1; j < trail.length; j++) {
                                    var age2 = j / trail.length;
                                    var a2 = Math.min(1, age2 * 2.5);
                                    ctx.globalAlpha = a2;
                                    ctx.strokeStyle = col;
                                    ctx.lineWidth = 1.2;
                                    ctx.beginPath();
                                    var sc1 = viz.toScreen(trail[j-1][0], trail[j-1][1]);
                                    var sc2 = viz.toScreen(trail[j][0], trail[j][1]);
                                    ctx.moveTo(sc1[0], sc1[1]); ctx.lineTo(sc2[0], sc2[1]); ctx.stroke();
                                }
                                ctx.globalAlpha = 1;
                            }

                            viz.screenText(names[selected] + ' Attractor   ' + dims[selected],
                                viz.width/2, 18, viz.colors.white, 14);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use the Kaplan-Yorke formula with the Lorenz Lyapunov exponents \\(\\lambda_1 \\approx 0.906\\), \\(\\lambda_2 \\approx 0\\), \\(\\lambda_3 \\approx -14.57\\) to compute the dimension of the Lorenz attractor.',
                    hint: 'Find the largest \\(j\\) such that \\(\\sum_{i=1}^j \\lambda_i \\geq 0\\), then apply the formula.',
                    solution: '\\(\\lambda_1 = 0.906 \\geq 0\\), so \\(j \\geq 1\\). \\(\\lambda_1 + \\lambda_2 = 0.906 + 0 = 0.906 \\geq 0\\), so \\(j \\geq 2\\). \\(\\lambda_1+\\lambda_2+\\lambda_3 = 0.906-14.57 < 0\\), so \\(j = 2\\). The Kaplan-Yorke dimension is \\(d_{KY} = 2 + (0.906+0)/14.57 \\approx 2.062\\). This matches the numerically computed fractal dimension of the attractor.'
                },
                {
                    question: 'Explain the "stretch and fold" mechanism that creates fractal structure in strange attractors. How does this relate to the coexistence of sensitivity to initial conditions and boundedness of trajectories?',
                    hint: 'Consider what must happen to keep trajectories bounded while nearby trajectories diverge.',
                    solution: 'Sensitivity requires nearby trajectories to separate (stretching in some directions). But the attractor is bounded, so trajectories cannot escape to infinity. The resolution is folding: stretched segments are folded back into the attractor. The resulting geometry, repeated infinitely, is fractal — like a Cantor set in the transverse direction. At each fold, trajectories that were on different branches of the fold may have come from the same neighborhood, while trajectories that were close together end up on different branches. This creates the topology of a horseshoe map and is the geometric mechanism behind chaos: stretching causes sensitivity, folding keeps everything bounded, and iteration creates fractal structure.'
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

<div class="env-block intuition">
    <div class="env-title">Simplest Route to Chaos</div>
    <div class="env-body">
        <p>Continuous-time chaos requires at least three dimensions. But discrete maps can be chaotic in just one dimension. The logistic map</p>
        \\[x_{n+1} = rx_n(1 - x_n)\\]
        <p>was proposed by biologist Robert May in 1976 as a model of population dynamics: \\(x_n \\in [0,1]\\) is population (relative to carrying capacity), and \\(r\\) is the growth rate. May's 1976 paper "Simple mathematical models with very complicated dynamics" (Nature) introduced chaos to the biological sciences.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Logistic Map)</div>
    <div class="env-body">
        <p>The <strong>logistic map</strong> is the discrete dynamical system</p>
        \\[f_r(x) = rx(1-x), \\quad x \\in [0,1], \\quad r \\in [0,4].\\]
        <p>For \\(r \\leq 4\\), \\(f_r\\) maps \\([0,1]\\) into itself. The long-term behavior of the orbit \\(x_0, x_1 = f_r(x_0), x_2 = f_r(x_1), \\ldots\\) depends sensitively on \\(r\\).</p>
    </div>
</div>

<h3>Fixed Points and Period Doubling</h3>

<p>A <em>fixed point</em> satisfies \\(f_r(x^*) = x^*\\). The logistic map has fixed points \\(x^* = 0\\) and \\(x^* = 1 - 1/r\\) (for \\(r > 1\\)). The non-trivial fixed point is stable when \\(|f_r'(x^*)| < 1\\), i.e., \\(|r(1-2x^*)| = |2-r| < 1\\), giving \\(1 < r < 3\\).</p>

<p>At \\(r = 3\\), the fixed point loses stability through a period-doubling bifurcation: the orbit of period 1 becomes an orbit of period 2. As \\(r\\) increases further, the period-2 orbit itself undergoes a period-doubling, and the sequence continues:</p>

<table style="border-collapse:collapse;margin:1em 0;font-size:0.85em;">
    <tr style="border-bottom:1px solid #30363d;">
        <th style="padding:6px 16px;text-align:left;color:#8b949e;">Bifurcation</th>
        <th style="padding:6px 16px;text-align:left;color:#8b949e;">Period becomes</th>
        <th style="padding:6px 16px;text-align:left;color:#8b949e;">r value</th>
    </tr>
    <tr><td style="padding:4px 16px;">1st</td><td style="padding:4px 16px;">2</td><td style="padding:4px 16px;">3.000</td></tr>
    <tr><td style="padding:4px 16px;">2nd</td><td style="padding:4px 16px;">4</td><td style="padding:4px 16px;">3.449</td></tr>
    <tr><td style="padding:4px 16px;">3rd</td><td style="padding:4px 16px;">8</td><td style="padding:4px 16px;">3.544</td></tr>
    <tr><td style="padding:4px 16px;">4th</td><td style="padding:4px 16px;">16</td><td style="padding:4px 16px;">3.5644</td></tr>
    <tr><td style="padding:4px 16px;">\\(\\infty\\)</td><td style="padding:4px 16px;">\\(\\infty\\) (onset of chaos)</td><td style="padding:4px 16px;">3.5699...</td></tr>
</table>

<p>Beyond \\(r_\\infty \\approx 3.5699\\), the behavior is chaotic for most values of \\(r\\), interspersed with windows of periodic behavior (most notably a period-3 window near \\(r = 3.83\\)).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem (Li-Yorke, 1975): Period Three Implies Chaos</div>
    <div class="env-body">
        <p>If a continuous map \\(f: \\mathbb{R} \\to \\mathbb{R}\\) has a period-3 orbit, then it has periodic orbits of every period, and there exists an uncountable set \\(S\\) (a "scrambled set") such that for all \\(x, y \\in S\\) with \\(x \\neq y\\):</p>
        \\[
        \\limsup_{n\\to\\infty} |f^n(x) - f^n(y)| > 0 \\quad \\text{and} \\quad \\liminf_{n\\to\\infty} |f^n(x) - f^n(y)| = 0.
        \\]
        <p>This is one definition of chaos for one-dimensional maps.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-logistic-map"></div>
<div class="viz-placeholder" data-viz="viz-period-doubling"></div>
`,
            visualizations: [
                {
                    id: 'viz-logistic-map',
                    title: 'Logistic Map: Cobweb Diagram',
                    description: 'The cobweb diagram traces orbits of \\(x_{n+1} = rx_n(1-x_n)\\). Start from \\(x_0\\), draw vertically to the parabola, then horizontally to the diagonal \\(y = x\\) to read off \\(x_1\\), and repeat. Watch the orbit converge, cycle, or go chaotic as you change \\(r\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 500, originX: 50, originY: 480, scale: 420 });

                        var rVal = 3.2;
                        var x0 = 0.3;
                        var nSteps = 40;
                        var animating = true;
                        var frame = 0;

                        VizEngine.createSlider(controls, 'r', 0.5, 4.0, rVal, 0.01, function(v) { rVal = v; frame = 0; });
                        VizEngine.createSlider(controls, 'x\u2080', 0.01, 0.99, x0, 0.01, function(v) { x0 = v; frame = 0; });
                        VizEngine.createSlider(controls, 'steps', 5, 80, nSteps, 1, function(v) { nSteps = Math.round(v); frame = 0; });

                        function draw() {
                            viz.clear();

                            // Parabola
                            viz.drawFunction(function(x) { return rVal * x * (1 - x); }, 0, 1, viz.colors.teal, 2.5);

                            // Diagonal
                            viz.drawSegment(0, 0, 1, 1, viz.colors.axis, 1.5);

                            // Axes
                            viz.drawSegment(0, 0, 1, 0, viz.colors.axis, 1.5);
                            viz.drawSegment(0, 0, 0, 1, viz.colors.axis, 1.5);

                            // Axis ticks
                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            [0, 0.25, 0.5, 0.75, 1].forEach(function(v) {
                                var sc = viz.toScreen(v, 0);
                                ctx.fillText(v.toFixed(2), sc[0], sc[1] + 4);
                            });
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            [0.25, 0.5, 0.75, 1].forEach(function(v) {
                                var sc = viz.toScreen(0, v);
                                ctx.fillText(v.toFixed(2), sc[0] - 6, sc[1]);
                            });

                            // Cobweb
                            var steps = Math.min(nSteps, Math.floor(frame / 2) + 1);
                            var x = x0;
                            var cobX = [x], cobY = [0];
                            for (var i = 0; i < steps; i++) {
                                var y = rVal * x * (1 - x);
                                cobX.push(x); cobY.push(y);
                                cobX.push(y); cobY.push(y);
                                x = y;
                            }

                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1.8;
                            ctx.beginPath();
                            for (var i = 0; i < cobX.length; i++) {
                                var sc = viz.toScreen(cobX[i], cobY[i]);
                                i === 0 ? ctx.moveTo(sc[0], sc[1]) : ctx.lineTo(sc[0], sc[1]);
                            }
                            ctx.stroke();

                            // Current point
                            if (cobX.length > 0) {
                                var last = viz.toScreen(x, 0);
                                ctx.fillStyle = viz.colors.red;
                                ctx.beginPath(); ctx.arc(last[0], last[1], 4, 0, Math.PI*2); ctx.fill();
                            }

                            // Labels
                            viz.screenText('Cobweb: r = ' + rVal.toFixed(3) + '   x\u2080 = ' + x0.toFixed(3), viz.width/2, 12, viz.colors.white, 13);
                            viz.screenText('x\u2099', viz.width - 30, viz.height - 40, viz.colors.text, 13);
                            viz.screenText('x\u2099\u208a\u2081', 14, 30, viz.colors.text, 13);

                            frame++;
                        }

                        viz.animate(draw);
                        return viz;
                    }
                },
                {
                    id: 'viz-period-doubling',
                    title: 'Period Doubling Route to Chaos',
                    description: 'Animated orbits showing period 1 \\(\\to\\) 2 \\(\\to\\) 4 \\(\\to\\) 8 \\(\\to\\) chaos as \\(r\\) increases. The color of each point shows its period. Press Play/Pause to animate \\(r\\) sweeping from 2.8 to 4.0.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 680, height: 380, originX: 60, originY: 320, scale: 1 });

                        var rVal = 2.9;
                        var playing = true;
                        var direction = 1;

                        var rSlider = VizEngine.createSlider(controls, 'r', 2.5, 4.0, rVal, 0.001, function(v) { rVal = v; });
                        var playBtn = VizEngine.createButton(controls, 'Pause', function() {
                            playing = !playing;
                            playBtn.textContent = playing ? 'Pause' : 'Play';
                        });

                        var W = viz.width - 80, H = 280;
                        var x0 = 60, y0 = 20;

                        function detectPeriod(rv) {
                            var x = 0.5;
                            for (var i = 0; i < 2000; i++) x = rv * x * (1 - x);
                            var orbit = [];
                            for (var i = 0; i < 32; i++) { x = rv*x*(1-x); orbit.push(x); }
                            for (var p = 1; p <= 16; p++) {
                                var ok = true;
                                for (var i = 0; i < 8; i++) if (Math.abs(orbit[i] - orbit[i+p]) > 1e-6) { ok = false; break; }
                                if (ok) return p;
                            }
                            return 0; // chaotic
                        }

                        var periodColors = {0: '#f85149', 1: '#3fb9a0', 2: '#58a6ff', 4: '#d29922', 8: '#bc8cff', 16: '#f778ba'};

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            if (playing) {
                                rVal += direction * 0.0015;
                                if (rVal >= 4.0) { rVal = 4.0; direction = -1; }
                                if (rVal <= 2.5) { rVal = 2.5; direction = 1; }
                                rSlider.value = rVal;
                                rSlider.nextElementSibling && (rSlider.nextElementSibling.textContent = rVal.toFixed(3));
                            }

                            // Compute orbit
                            var x = 0.5;
                            for (var i = 0; i < 500; i++) x = rVal*x*(1-x);
                            var points = [];
                            for (var i = 0; i < 200; i++) { x = rVal*x*(1-x); points.push(x); }

                            var period = detectPeriod(rVal);
                            var col = periodColors[period] || '#f85149';

                            // Draw orbit points
                            var barW = W / 200;
                            for (var i = 0; i < points.length; i++) {
                                var xp = x0 + (i / 200) * W;
                                var yp = y0 + (1 - points[i]) * H;
                                ctx.fillStyle = col;
                                ctx.beginPath(); ctx.arc(xp, yp, 2.5, 0, Math.PI*2); ctx.fill();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(x0, y0+H); ctx.lineTo(x0+W, y0+H); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y0+H); ctx.stroke();

                            // Y ticks
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            [0, 0.25, 0.5, 0.75, 1].forEach(function(v) {
                                var yp = y0 + (1 - v) * H;
                                ctx.fillText(v.toFixed(2), x0 - 6, yp + 3);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.4;
                                ctx.beginPath(); ctx.moveTo(x0, yp); ctx.lineTo(x0+W, yp); ctx.stroke();
                            });

                            // X label
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Iteration n (after transient)', x0 + W/2, y0 + H + 22);
                            ctx.textAlign = 'right';
                            ctx.fillText('x\u2099', x0 - 12, y0 + H/2);

                            // Period label
                            var label = period === 0 ? 'Chaotic' : 'Period ' + period;
                            viz.screenText('r = ' + rVal.toFixed(4) + '   \u2192   ' + label, viz.width/2, 12, col, 14);

                            // Period color legend
                            var legItems = [[1,'teal','Period 1'],[2,'blue','Period 2'],[4,'yellow','Period 4'],[8,'purple','Period 8'],[0,'red','Chaos']];
                            var legX = x0, legY = y0 + H + 38;
                            legItems.forEach(function(item, idx) {
                                var lx = legX + idx * 120;
                                ctx.fillStyle = periodColors[item[0]];
                                ctx.beginPath(); ctx.arc(lx + 6, legY + 5, 4, 0, Math.PI*2); ctx.fill();
                                ctx.fillText(item[2], lx + 14, legY + 8);
                                ctx.textAlign = 'left';
                                ctx.fillStyle = viz.colors.text;
                            });
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find all fixed points of \\(f_r(x) = rx(1-x)\\) and determine for which values of \\(r\\) the non-trivial fixed point \\(x^* = 1 - 1/r\\) is stable.',
                    hint: 'A fixed point is stable if \\(|f_r\'(x^*)| < 1\\). Compute the derivative.',
                    solution: 'Fixed points satisfy \\(rx(1-x) = x\\), giving \\(x = 0\\) and \\(x(r(1-x)-1) = 0\\), so \\(x^* = 1 - 1/r\\) (for \\(r \\neq 0\\)). The derivative is \\(f_r\'(x) = r(1-2x)\\). At \\(x^* = 1-1/r\\): \\(f_r\'(x^*) = r(1-2(1-1/r)) = r(2/r-1) = 2-r\\). Stability requires \\(|2-r| < 1\\), i.e., \\(1 < r < 3\\). At \\(r = 3\\), the fixed point becomes unstable and a period-2 cycle bifurcates.'
                },
                {
                    question: 'For the logistic map with \\(r = 4\\) (fully developed chaos), show that the map \\(f_4(x) = 4x(1-x)\\) is topologically conjugate to the tent map via the change of variables \\(x = \\sin^2(\\pi\\theta/2)\\), and describe what this implies for the dynamics.',
                    hint: 'Substitute \\(x_n = \\sin^2(\\pi\\theta_n/2)\\) into \\(x_{n+1} = 4x_n(1-x_n)\\) and use the identity \\(\\sin^2(\\alpha)(1-\\sin^2(\\alpha)) = \\sin^2(\\alpha)\\cos^2(\\alpha) = \\frac{1}{4}\\sin^2(2\\alpha)\\).',
                    solution: 'Setting \\(x_n = \\sin^2(\\pi\\theta_n/2)\\), we get \\(x_{n+1} = 4\\sin^2(\\pi\\theta_n/2)\\cos^2(\\pi\\theta_n/2) = \\sin^2(\\pi\\theta_n)\\). So \\(\\sin^2(\\pi\\theta_{n+1}/2) = \\sin^2(\\pi\\theta_n)\\), giving \\(\\theta_{n+1} = 2\\theta_n \\pmod{2}\\) (the doubling map). The doubling map is chaotic: it shifts binary digits, so any rational initial condition gives an eventually periodic orbit, and any irrational initial condition gives a non-periodic orbit. This conjugacy proves that \\(f_4\\) is chaotic, with Lyapunov exponent \\(\\lambda = \\ln 2\\) (the Lyapunov exponent of the doubling map).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Feigenbaum's Constants
        // ================================================================
        {
            id: 'sec-feigenbaum',
            title: "Feigenbaum's Constants",
            content: `
<h2>Feigenbaum's Constants</h2>

<div class="env-block intuition">
    <div class="env-title">Universality: The Same Number Everywhere</div>
    <div class="env-body">
        <p>In 1975, Mitchell Feigenbaum was computing the period-doubling bifurcations of the logistic map on a pocket calculator. He noticed that the successive bifurcation values converged geometrically, with the same ratio each time: about 4.669. He then tried the map \\(r\\sin(\\pi x)\\) and found the same ratio. He tried dozens of other maps — all gave 4.669. He had discovered a universal constant of chaos.</p>
    </div>
</div>

<p>Let \\(r_n\\) denote the parameter value at the \\(n\\)-th period-doubling bifurcation. The sequence satisfies</p>
\\[
\\lim_{n \\to \\infty} \\frac{r_n - r_{n-1}}{r_{n+1} - r_n} = \\delta \\approx 4.66920160910299\\ldots
\\]

<p>This is the <strong>Feigenbaum delta constant</strong>. It is universal: any one-parameter family of maps \\(f_r\\) with a single quadratic maximum undergoes period-doubling with the same asymptotic ratio \\(\\delta\\).</p>

<h3>The Second Feigenbaum Constant</h3>

<p>There is a second constant \\(\\alpha \\approx 2.5029\\ldots\\) that measures the ratio of successive orbit widths at bifurcation points:</p>
\\[
\\lim_{n \\to \\infty} \\frac{d_n}{d_{n+1}} = \\alpha,
\\]
<p>where \\(d_n\\) is the width of the period-\\(2^n\\) orbit at the \\(n\\)-th bifurcation.</p>

<h3>Renormalization Group Theory</h3>

<p>Feigenbaum's discovery was explained by renormalization group theory (Feigenbaum 1978, Coullet-Tresser 1978). The key idea: define an operator \\(\\mathcal{T}\\) that doubles the period of a map. Feigenbaum's constants are the eigenvalues of the linearization of \\(\\mathcal{T}\\) at its fixed point \\(g^*\\), the universal function satisfying</p>
\\[
g^*(x) = -\\frac{1}{\\alpha} g^*(g^*(-\\alpha x)).
\\]
<p>The relevant unstable eigenvalue is \\(\\delta\\) and the stable eigenvalue is \\(1/\\alpha\\). This places period-doubling universality in the same mathematical framework as the renormalization group in statistical mechanics (critical phenomena, universality classes).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem (Feigenbaum, 1978; Lanford, 1982)</div>
    <div class="env-body">
        <p>For any one-parameter family \\(f_r\\) of unimodal maps (one hump, quadratic maximum), the period-doubling bifurcation cascade converges geometrically with ratio \\(\\delta = 4.6692\\ldots\\) and the orbit rescaling ratio is \\(\\alpha = 2.5029\\ldots\\). These constants are universal — independent of the specific family.</p>
        <p>The proof (Lanford, computer-assisted) established the existence and hyperbolicity of the fixed point \\(g^*\\) of the renormalization operator.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Experimental Confirmation</div>
    <div class="env-body">
        <p>Feigenbaum's constants have been measured in physical experiments: electronic circuits (Linsay, 1981), dripping faucets, convection in fluid layers, and heart rhythm models all show the universal ratio \\(\\delta \\approx 4.67\\). This is one of the most remarkable cases of a mathematical constant appearing in physical reality across wildly different systems.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-bifurcation-logistic"></div>
`,
            visualizations: [
                {
                    id: 'viz-bifurcation-logistic',
                    title: 'Bifurcation Diagram of the Logistic Map',
                    description: 'The canonical diagram of chaos. For each \\(r\\), plot the long-run values of \\(x\\). Drag the zoom selector to explore finer structure. The self-similarity at each scale reveals the fractal geometry of the period-doubling cascade.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 680, height: 460, originX: 0, originY: 0, scale: 1 });

                        var rMin = 2.5, rMax = 4.0;
                        var xMin = 0.0, xMax = 1.0;
                        var dirty = true;
                        var bitmap = null;

                        function computeBitmap(w, h) {
                            var data = new Uint8ClampedArray(w * h * 4);
                            var nR = w;
                            var warmup = 400, nPlot = 400;

                            for (var i = 0; i < nR; i++) {
                                var rv = rMin + (rMax - rMin) * i / nR;
                                var x = 0.5;
                                for (var j = 0; j < warmup; j++) x = rv*x*(1-x);
                                for (var j = 0; j < nPlot; j++) {
                                    x = rv*x*(1-x);
                                    if (x < xMin || x > xMax) continue;
                                    var py = Math.floor((1 - (x - xMin) / (xMax - xMin)) * (h - 1));
                                    if (py < 0 || py >= h) continue;
                                    var idx = (py * w + i) * 4;
                                    // color by density
                                    data[idx]   = Math.min(255, data[idx] + 80);
                                    data[idx+1] = Math.min(255, data[idx+1] + 120);
                                    data[idx+2] = Math.min(255, data[idx+2] + 180);
                                    data[idx+3] = 255;
                                }
                            }
                            // Fill remaining alpha
                            for (var k = 0; k < w*h; k++) {
                                if (data[k*4+3] === 0) {
                                    data[k*4] = 12; data[k*4+1] = 12; data[k*4+2] = 32; data[k*4+3] = 255;
                                }
                            }
                            return data;
                        }

                        var margin = {l:60, r:20, t:30, b:50};
                        var W = viz.width - margin.l - margin.r;
                        var H = viz.height - margin.t - margin.b;

                        // Zoom state
                        var zooming = false, zx0 = null, zy0 = null, zx1 = null, zy1 = null;
                        var history = [];

                        function screenToData(sx, sy) {
                            var dr = rMin + (sx - margin.l) / W * (rMax - rMin);
                            var dx = xMax - (sy - margin.t) / H * (xMax - xMin);
                            return [dr, dx];
                        }

                        viz.canvas.addEventListener('mousedown', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            var sx = e.clientX - rect.left, sy = e.clientY - rect.top;
                            if (sx < margin.l || sx > margin.l+W || sy < margin.t || sy > margin.t+H) return;
                            zooming = true; zx0 = sx; zy0 = sy; zx1 = sx; zy1 = sy;
                        });
                        viz.canvas.addEventListener('mousemove', function(e) {
                            if (!zooming) return;
                            var rect = viz.canvas.getBoundingClientRect();
                            zx1 = e.clientX - rect.left; zy1 = e.clientY - rect.top;
                        });
                        viz.canvas.addEventListener('mouseup', function(e) {
                            if (!zooming) return;
                            zooming = false;
                            var rect = viz.canvas.getBoundingClientRect();
                            zx1 = e.clientX - rect.left; zy1 = e.clientY - rect.top;
                            if (Math.abs(zx1-zx0) < 5 || Math.abs(zy1-zy0) < 5) return;
                            var d0 = screenToData(Math.min(zx0,zx1), Math.min(zy0,zy1));
                            var d1 = screenToData(Math.max(zx0,zx1), Math.max(zy0,zy1));
                            history.push({rMin:rMin,rMax:rMax,xMin:xMin,xMax:xMax});
                            rMin = Math.max(0, d0[0]); rMax = Math.min(4, d1[0]);
                            xMin = Math.max(0, d0[1]); xMax = Math.min(1, d1[1]);
                            dirty = true;
                        });

                        VizEngine.createButton(controls, 'Zoom Out', function() {
                            if (history.length > 0) {
                                var prev = history.pop();
                                rMin=prev.rMin; rMax=prev.rMax; xMin=prev.xMin; xMax=prev.xMax;
                                dirty = true;
                            } else {
                                rMin=2.5;rMax=4.0;xMin=0;xMax=1;dirty=true;
                            }
                        });
                        VizEngine.createButton(controls, 'Reset', function() {
                            rMin=2.5;rMax=4.0;xMin=0;xMax=1;history=[];dirty=true;
                        });

                        var cachedData = null, cachedKey = '';

                        viz.animate(function() {
                            var key = rMin.toFixed(6)+'_'+rMax.toFixed(6)+'_'+xMin.toFixed(6)+'_'+xMax.toFixed(6);
                            if (dirty || cachedKey !== key) {
                                cachedData = computeBitmap(W, H);
                                cachedKey = key; dirty = false;
                            }

                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw bitmap
                            var imgData = ctx.createImageData(W, H);
                            imgData.data.set(cachedData);
                            ctx.putImageData(imgData, margin.l, margin.t);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.strokeRect(margin.l, margin.t, W, H);

                            // X axis ticks
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            var nr = 6;
                            for (var i = 0; i <= nr; i++) {
                                var rv = rMin + (rMax-rMin)*i/nr;
                                var xp = margin.l + (i/nr)*W;
                                ctx.fillText(rv.toFixed(3), xp, margin.t+H+5);
                            }
                            ctx.fillText('r', margin.l+W/2, margin.t+H+22);

                            // Y axis ticks
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            var nx = 5;
                            for (var i = 0; i <= nx; i++) {
                                var xv = xMin + (xMax-xMin)*i/nx;
                                var yp = margin.t + H - (i/nx)*H;
                                ctx.fillText(xv.toFixed(3), margin.l-5, yp);
                            }
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.save(); ctx.translate(14, margin.t+H/2); ctx.rotate(-Math.PI/2);
                            ctx.fillText('x (long-run)', 0, 0); ctx.restore();

                            // Title
                            viz.screenText('Bifurcation Diagram   r \u2208 [' + rMin.toFixed(3) + ', ' + rMax.toFixed(3) + ']', viz.width/2, 14, viz.colors.white, 13);

                            // Zoom rectangle
                            if (zooming && zx0 !== null) {
                                ctx.strokeStyle = 'rgba(255,255,100,0.8)'; ctx.lineWidth = 1.5;
                                ctx.setLineDash([4,3]);
                                ctx.strokeRect(Math.min(zx0,zx1), Math.min(zy0,zy1),
                                    Math.abs(zx1-zx0), Math.abs(zy1-zy0));
                                ctx.setLineDash([]);
                            }

                            viz.screenText('Drag to zoom in \u2022 Zoom Out to go back', viz.width/2, viz.height-8, viz.colors.text, 10);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'The first four period-doubling bifurcation values for the logistic map are approximately \\(r_1 = 3.000\\), \\(r_2 = 3.449\\), \\(r_3 = 3.544\\), \\(r_4 = 3.5644\\). Estimate the Feigenbaum constant \\(\\delta\\) from these values.',
                    hint: 'Compute the ratio \\((r_2-r_1)/(r_3-r_2)\\) and \\((r_3-r_2)/(r_4-r_3)\\).',
                    solution: '\\(\\delta_1 = (r_2-r_1)/(r_3-r_2) = 0.449/0.095 \\approx 4.73\\). \\(\\delta_2 = (r_3-r_2)/(r_4-r_3) = 0.095/0.0204 \\approx 4.66\\). The ratio is converging to \\(\\delta = 4.6692\\ldots\\). The estimate from just four bifurcations is already within 1% of the true value.'
                },
                {
                    question: 'Why is Feigenbaum\'s discovery surprising from the perspective of classical analysis? What does universality mean here, and what does it imply for the study of chaos?',
                    hint: 'Consider that the logistic map \\(rx(1-x)\\) and the sine map \\(r\\sin(\\pi x)\\) are algebraically completely different functions.',
                    solution: 'Classical analysis focuses on properties specific to a given function. Feigenbaum found that the ratio of bifurcation intervals is the same (to arbitrary precision) for any smooth map with a single quadratic maximum, regardless of all other details. This universality means that many different physical systems (circuits, fluids, lasers) must undergo their period-doubling cascades with the same scaling, allowing experimental verification from disparate systems. It also means that detailed knowledge of the exact equations is unnecessary for predicting the route to chaos — only the topology (unimodal with quadratic peak) matters. This places chaos theory in the tradition of universality classes in statistical mechanics, where critical exponents depend only on symmetry and dimension, not on microscopic details.'
                }
            ]
        },

        // ================================================================
        // SECTION 7: The Edge of Knowledge (Coda)
        // ================================================================
        {
            id: 'sec-coda',
            title: 'The Edge of Knowledge',
            content: `
<h2>The Edge of Knowledge</h2>

<div class="env-block intuition">
    <div class="env-title">What the Course Has Covered</div>
    <div class="env-body">
        <p>You began with a single question: given a rule for how things change, can we find the state at any future time? Through twenty chapters, you have developed an answer of astonishing richness. Simple equations can do anything: converge, oscillate, explode, orbit on tori, or trace fractal sets through phase space. The structure of this answer is the subject of dynamical systems theory.</p>
    </div>
</div>

<h3>The Arc of the Course</h3>

<p><strong>Part A (Chapters 0--3)</strong> established the foundations: what differential equations are, how first-order linear equations can be solved exactly, and why solutions exist and are unique. These are the axioms of the subject.</p>

<p><strong>Part B (Chapters 4--7)</strong> solved second-order linear equations in detail, including the undamped and damped harmonic oscillator, forced oscillations and resonance, and the general variation-of-parameters formula. The superposition principle made everything tractable.</p>

<p><strong>Part C (Chapters 8--11)</strong> extended the toolbox to series solutions near singular points (Frobenius method), and to the Laplace transform, which converts ODEs into algebraic equations and handles initial-value problems with discontinuous forcing.</p>

<p><strong>Part D (Chapters 12--14)</strong> moved to systems: matrix ODEs, eigenvalue methods, phase portraits for linear systems (nodes, spirals, saddles, centers), and the matrix exponential \\(e^{At}\\) as the fundamental solution operator.</p>

<p><strong>Part E (Chapters 15--17)</strong> entered the nonlinear world: linearization near equilibria (Hartman-Grobman), Lyapunov stability, limit cycles, and the Poincaré-Bendixson theorem which limits the long-term behavior of planar systems.</p>

<p><strong>Part F (Chapters 18--19)</strong> pushed beyond regularity: bifurcation theory (how qualitative behavior changes with parameters) and chaos (how deterministic equations can produce unpredictable trajectories on fractal attractors).</p>

<h3>What Remains Unknown</h3>

<p>Many fundamental questions in dynamical systems remain open:</p>

<ul>
    <li><strong>Lorenz conjecture</strong>: The existence and properties of the "geometric Lorenz attractor" were only rigorously proved by Tucker (2002), using interval arithmetic on a computer. Many natural questions about the original Lorenz system remain difficult.</li>
    <li><strong>Hilbert's 16th problem (part 2)</strong>: What is the maximum number of limit cycles of a planar polynomial ODE of degree \\(n\\)? Unsolved for \\(n \\geq 2\\).</li>
    <li><strong>Navier-Stokes</strong>: Do smooth solutions to the 3D Navier-Stokes equations (which govern turbulent fluid flow) exist for all time? This is one of the seven Millennium Prize Problems.</li>
    <li><strong>KAM theory</strong>: The Kolmogorov-Arnold-Moser theorem tells us which quasi-periodic orbits in nearly integrable Hamiltonian systems survive perturbation, but the boundary between order and chaos in Hamiltonian systems is subtle and not fully understood.</li>
</ul>

<h3>Directions for Further Study</h3>

<p>If chaos has captured your interest, the natural next steps are:</p>

<ul>
    <li><strong>Strogatz, "Nonlinear Dynamics and Chaos"</strong>: The most accessible and beautiful introduction, starting from first principles.</li>
    <li><strong>Guckenheimer and Holmes, "Nonlinear Oscillations, Dynamical Systems, and Bifurcations of Vector Fields"</strong>: The rigorous treatment, including horseshoes, symbolic dynamics, and bifurcation theory.</li>
    <li><strong>Ott, "Chaos in Dynamical Systems"</strong>: A physicist's treatment with emphasis on fractals, Lyapunov exponents, and applications.</li>
    <li><strong>Katok and Hasselblatt, "Introduction to the Modern Theory of Dynamical Systems"</strong>: The graduate-level text, covering ergodic theory, hyperbolic systems, and smooth dynamics.</li>
    <li><strong>Arnold, "Mathematical Methods of Classical Mechanics"</strong>: Chaos in the Hamiltonian setting, symplectic geometry, KAM theory.</li>
</ul>

<h3>The Deeper Lesson</h3>

<p>Chaos teaches something profound about the relationship between mathematics and the world. Laplace's demon was wrong: even perfect knowledge of the equations of motion does not give perfect knowledge of the future, because infinitely precise measurement is impossible, and arbitrarily small errors amplify exponentially. But determinism is not destroyed — it is merely made inaccessible.</p>

<p>What chaos gives us instead is a different kind of knowledge: the geometry of the attractor, the spectrum of Lyapunov exponents, the statistics of the invariant measure. These are the things that can be predicted even when individual trajectories cannot. The logistic map at \\(r = 4\\) is perfectly chaotic and perfectly understood — simultaneously.</p>

<p>This tension — between what equations determine and what we can know — is one of the deepest lessons mathematics has to offer about the limits and the power of human understanding.</p>

<div class="env-block remark">
    <div class="env-title">A Final Remark</div>
    <div class="env-body">
        <p>The study of differential equations is, in the end, the study of change: how things evolve, what they converge to, what they cannot escape, and what they can never settle into. From \\(\\dot{x} = x\\) to the Lorenz attractor, from exact solutions to fractal geometry, the field has grown from the calculus of Newton and Leibniz into one of the richest branches of mathematics. You are at the beginning of a very long road — and that is where all the best journeys start.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Describe, in a paragraph, the "route to chaos" via period doubling. What sequence of behaviors does a system exhibit as a parameter increases past the onset of chaos?',
                    hint: 'Trace the sequence: fixed point, period-2, period-4, ..., accumulation point, chaos, with windows.',
                    solution: 'As the parameter \\(r\\) increases from 1 to 4 in the logistic map: (1) For \\(1 < r < 3\\), all orbits converge to the stable fixed point \\(x^* = 1-1/r\\). (2) At \\(r=3\\), the fixed point loses stability and a stable period-2 cycle is born (first period-doubling bifurcation). (3) The period-2 cycle undergoes a further period-doubling at \\(r \\approx 3.449\\), giving period 4. (4) This cascade continues, with each period-\\(2^n\\) orbit becoming unstable and giving birth to a period-\\(2^{n+1}\\) orbit. The bifurcation values accumulate at \\(r_\\infty \\approx 3.5699\\) (the onset of chaos). (5) Beyond \\(r_\\infty\\), the behavior is chaotic for most values of \\(r\\), but interspersed with windows of periodic behavior (period-3 near \\(r \\approx 3.83\\), period-5, etc.). (6) Inside each window, the same period-doubling cascade repeats at smaller scale — the bifurcation diagram is self-similar.'
                },
                {
                    question: 'The Lorenz system is a system of ODEs in \\(\\mathbb{R}^3\\). Why can a continuous-time system in \\(\\mathbb{R}^2\\) (a planar system) not be chaotic, while a system in \\(\\mathbb{R}^3\\) can be?',
                    hint: 'Invoke the Poincaré-Bendixson theorem from Chapter 17.',
                    solution: 'The Poincaré-Bendixson theorem states that in \\(\\mathbb{R}^2\\), any bounded orbit of a continuous flow must converge to either a fixed point, a limit cycle, or a homoclinic/heteroclinic orbit. None of these permit sensitive dependence on initial conditions, so chaos is impossible. In \\(\\mathbb{R}^3\\), trajectories have an extra dimension in which to "fold" past each other without crossing (since continuous flows preserve non-crossing). This folding is the geometric mechanism of the Lorenz attractor and strange attractors in general. A Poincaré section of a 3D flow is 2D, and a 2D area-contracting map can be chaotic (as the Hénon map demonstrates), so the cross-sectional dynamics are rich enough to sustain chaos.'
                },
                {
                    question: 'Explain why the Feigenbaum constant \\(\\delta \\approx 4.669\\) can be measured in a physical experiment on an electronic circuit, even though it was derived from a purely mathematical analysis of the logistic map.',
                    hint: 'Think about what "universality" means in the context of renormalization group theory.',
                    solution: 'Universality means that \\(\\delta\\) depends only on the local structure of the map near its quadratic maximum — not on the global form of the map or the physical system generating it. Any physical system that can be modeled (at least locally) by a one-parameter family of maps with a smooth quadratic peak must exhibit the same period-doubling cascade with the same asymptotic ratio \\(\\delta\\). An electronic circuit with a nonlinear element can create such a map as part of its return map, and as one varies the circuit parameter (say, a resistor value), the circuit undergoes period-doubling bifurcations in a cascade with ratio \\(\\delta\\). This is the same universality that explains why critical exponents in statistical mechanics (the Ising model, liquid-gas transition) are universal across wildly different physical systems: only the symmetry class and dimension matter, not the microscopic details.'
                },
                {
                    question: 'Compare the Lorenz attractor and the bifurcation diagram of the logistic map as objects of mathematical study. What do they have in common geometrically?',
                    hint: 'Think about self-similarity, fractal dimension, and the "stretch and fold" mechanism.',
                    solution: 'Both are fractals: the Lorenz attractor has Hausdorff dimension \\(\\approx 2.06\\), and the logistic bifurcation diagram is a fractal subset of the parameter-phase space rectangle. Both exhibit self-similarity: zooming into any portion of the bifurcation diagram reveals smaller copies of the whole pattern, with period-doubling cascades at every scale; zooming into the transverse cross-section of the Lorenz attractor reveals a Cantor-like structure. Both arise from the "stretch and fold" mechanism: the logistic map stretches the interval and folds it back on itself with each iteration; the Lorenz flow stretches volumes in the unstable direction and folds them back via the two-lobe topology. Both have zero Lebesgue measure (zero length on the x-axis for the chaotic set, zero volume for the attractor) but are uncountably large. Both carry natural invariant measures that describe the statistical distribution of long-run orbits, even though individual orbits are unpredictable.',
                },
                {
                    question: '(Essay) Argue for or against the claim: "Chaos does not refute determinism; it refutes Laplace\'s demon." Discuss what determinism means, what Laplace\'s demon requires, and what chaos contributes to this philosophical question. Write approximately 300 words.',
                    hint: 'Distinguish between determinism (equations have unique solutions) and predictability (solutions can be computed from imprecise initial data).',
                    solution: 'A strong answer should: (1) Define determinism as the existence and uniqueness of solutions to ODEs given initial conditions, noting this is a mathematical theorem (Picard-Lindelöf) not a metaphysical claim. (2) Describe Laplace\'s demon as requiring both determinism and perfect computability from finite-precision initial data. (3) Explain that chaos — positive Lyapunov exponents — means that even an infinitesimally small error in initial conditions grows exponentially, making long-term prediction impossible with any finite-precision measurement, since the predictability horizon scales only logarithmically with precision. (4) Conclude that chaos does not undermine determinism: the equations still have unique solutions, and the future is still "determined" in the mathematical sense. What chaos refutes is the Laplacean vision that determinism implies practical predictability. The demon would need infinite precision — true real-valued initial data, not floating-point approximations — which is physically impossible. (5) A sophisticated answer may note that quantum mechanics introduces genuine indeterminism at the microscopic level, but classical chaos is distinct: it is a deterministic theory whose practical predictions are bounded. The two effects (quantum uncertainty and classical chaos) interact in the study of quantum chaos, an active research area.'
                }
            ]
        }
    ]
});
