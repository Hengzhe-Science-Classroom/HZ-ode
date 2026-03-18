window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch18',
    number: 18,
    title: 'Bifurcation Theory',
    subtitle: 'How qualitative behavior changes as parameters vary',
    sections: [
        // ================================================================
        // SECTION 1: Motivation — Why Parameters Matter
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Why Parameters Matter',
            content: `
<h2>Why Parameters Matter</h2>

<div class="env-block intuition">
    <div class="env-title">The Central Question</div>
    <div class="env-body">
        <p>Throughout this course, we have studied specific differential equations and their solutions. But real systems depend on <em>parameters</em>: the stiffness of a spring, the growth rate of a population, the gain of a feedback loop. What happens when these parameters change? Can the qualitative behavior of a system change suddenly as a parameter crosses a critical value?</p>
    </div>
</div>

<p>Consider the simple one-dimensional ODE</p>

\\[
\\dot{x} = f(x, r)
\\]

<p>where \\(r\\) is a parameter. For a fixed \\(r\\), the equilibria are the roots of \\(f(x,r) = 0\\), and their stability is determined by the sign of \\(f'(x,r)\\) (the partial derivative with respect to \\(x\\)). As \\(r\\) varies continuously, the equilibria move, appear, disappear, or exchange stability. A value \\(r = r_0\\) at which the <em>qualitative</em> structure of the phase portrait changes is called a <strong>bifurcation point</strong>.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Bifurcation)</div>
    <div class="env-body">
        <p>A <strong>bifurcation</strong> of the system \\(\\dot{x} = f(x,r)\\) occurs at \\(r = r_0\\) if the number or stability of equilibria changes as \\(r\\) passes through \\(r_0\\).</p>
    </div>
</div>

<p>The word "bifurcation" comes from the Latin <em>bifurcus</em> (two-pronged), suggesting a fork or branching. The metaphor is apt: at a bifurcation point, the system's behavior branches into qualitatively different regimes.</p>

<h3>A Necessary Condition</h3>

<p>For a one-dimensional system \\(\\dot{x} = f(x,r)\\), a bifurcation at \\((x_0, r_0)\\) requires:</p>

\\[
f(x_0, r_0) = 0 \\quad \\text{and} \\quad \\frac{\\partial f}{\\partial x}(x_0, r_0) = 0.
\\]

<p>The first condition says \\(x_0\\) is an equilibrium. The second says the linearization is degenerate (the eigenvalue is zero). If \\(\\partial f / \\partial x \\neq 0\\), the implicit function theorem guarantees that the equilibrium persists and retains its stability type for nearby \\(r\\), so no bifurcation occurs.</p>

<h3>The Four Classic Bifurcations</h3>

<p>In one dimension, there are four generic (codimension-one) bifurcations:</p>
<ol>
    <li><strong>Saddle-node</strong>: Two equilibria collide and annihilate.</li>
    <li><strong>Transcritical</strong>: Two equilibria exchange stability.</li>
    <li><strong>Supercritical pitchfork</strong>: A stable equilibrium loses stability and spawns two stable branches.</li>
    <li><strong>Subcritical pitchfork</strong>: An unstable pair collapses into a stable equilibrium, which then becomes unstable.</li>
</ol>

<p>In two dimensions, a fifth type appears:</p>
<ol start="5">
    <li><strong>Hopf bifurcation</strong>: A stable equilibrium becomes unstable and gives birth to a limit cycle (or vice versa).</li>
</ol>

<p>We will study each in turn, building normal forms, drawing bifurcation diagrams, and understanding the physical implications.</p>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>Henri Poincar&eacute; first studied bifurcations in the 1880s while analyzing the three-body problem. The modern theory was developed systematically by Andronov and Leontovich (1930s), and later by Arnold, Guckenheimer, and Holmes. The term "codimension" refers to the number of conditions that must be satisfied for a bifurcation to occur generically.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Saddle-Node Bifurcation
        // ================================================================
        {
            id: 'sec-saddle-node',
            title: 'Saddle-Node Bifurcation',
            content: `
<h2>Saddle-Node Bifurcation</h2>

<div class="env-block intuition">
    <div class="env-title">Collide and Vanish</div>
    <div class="env-body">
        <p>Imagine two equilibria, one stable and one unstable, sitting on a number line. As a parameter changes, they drift toward each other, merge into a single half-stable point, and then both disappear. This is the saddle-node bifurcation: the most basic mechanism by which equilibria are created or destroyed.</p>
    </div>
</div>

<h3>The Normal Form</h3>

<p>The prototypical saddle-node bifurcation is given by</p>

\\[
\\dot{x} = r + x^2.
\\]

<p>Setting \\(\\dot{x} = 0\\) gives \\(x^2 = -r\\), so equilibria exist only when \\(r \\leq 0\\):</p>

<ul>
    <li>If \\(r < 0\\): two equilibria at \\(x^* = \\pm\\sqrt{-r}\\). Since \\(f'(x) = 2x\\), the equilibrium at \\(x^* = -\\sqrt{-r}\\) has \\(f' < 0\\) (stable), and \\(x^* = +\\sqrt{-r}\\) has \\(f' > 0\\) (unstable).</li>
    <li>If \\(r = 0\\): a single half-stable equilibrium at \\(x^* = 0\\).</li>
    <li>If \\(r > 0\\): no equilibria. The system satisfies \\(\\dot{x} > 0\\) everywhere, so all trajectories escape to \\(+\\infty\\).</li>
</ul>

<div class="env-block theorem">
    <div class="env-title">Theorem 18.1 (Saddle-Node Bifurcation)</div>
    <div class="env-body">
        <p>Suppose \\(f(x_0, r_0) = 0\\), \\(\\frac{\\partial f}{\\partial x}(x_0, r_0) = 0\\), and the non-degeneracy conditions</p>
        \\[
        \\frac{\\partial f}{\\partial r}(x_0, r_0) \\neq 0, \\qquad \\frac{\\partial^2 f}{\\partial x^2}(x_0, r_0) \\neq 0
        \\]
        <p>hold. Then near \\((x_0, r_0)\\), the system \\(\\dot{x} = f(x,r)\\) undergoes a saddle-node bifurcation. Locally, there is a smooth change of coordinates reducing the system to \\(\\dot{x} = r + x^2\\) (up to sign and rescaling).</p>
    </div>
</div>

<p>The condition \\(\\partial f/\\partial r \\neq 0\\) ensures the equilibria genuinely move as \\(r\\) varies. The condition \\(\\partial^2 f/\\partial x^2 \\neq 0\\) ensures the equilibria collide quadratically (not at a cubic or higher tangency).</p>

<h3>Physical Interpretation</h3>

<p>Saddle-node bifurcations appear throughout science:</p>
<ul>
    <li><strong>Laser threshold</strong>: Below a pump threshold, no lasing occurs. Above it, a stable lasing mode appears.</li>
    <li><strong>Population collapse</strong>: A harvested population can sustain itself until the harvesting rate exceeds a critical value, after which the population crashes to extinction.</li>
    <li><strong>Structural buckling</strong>: A loaded beam has two equilibrium shapes until the load exceeds a critical value.</li>
</ul>

<div class="viz-placeholder" data-viz="viz-saddle-node"></div>
`,
            visualizations: [
                {
                    id: 'viz-saddle-node',
                    title: 'Saddle-Node Bifurcation: \\(\\dot{x} = r + x^2\\)',
                    description: 'Drag the slider to vary \\(r\\). Watch two equilibria collide and vanish at \\(r = 0\\). The phase line shows flow direction, stable (filled) and unstable (open) equilibria.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 280, originY: 200, scale: 60
                        });

                        var rVal = -1;
                        VizEngine.createSlider(controls, 'r', -2, 2, rVal, 0.05, function(v) {
                            rVal = v; draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw f(x) = r + x^2
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -3, xMax = 3;
                            viz.drawFunction(function(x) { return rVal + x * x; }, xMin, xMax, viz.colors.blue, 2.5);

                            // Zero line
                            viz.drawSegment(xMin, 0, xMax, 0, viz.colors.axis, 1, true);

                            // Labels
                            viz.drawText('x', 4.2, 0.2, viz.colors.text, 13, 'left');
                            viz.drawText('dx/dt', 0.15, 2.5, viz.colors.text, 13, 'left');

                            // Equilibria
                            if (rVal < 0) {
                                var xStable = -Math.sqrt(-rVal);
                                var xUnstable = Math.sqrt(-rVal);
                                viz.drawPoint(xStable, 0, viz.colors.green, 'stable', 6);
                                viz.drawPoint(xUnstable, 0, viz.colors.red, 'unstable', 6);
                                // Draw open circle for unstable
                                var su = viz.toScreen(xUnstable, 0);
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.arc(su[0], su[1], 6, 0, Math.PI * 2); ctx.stroke();
                                ctx.fillStyle = viz.colors.bg;
                                ctx.beginPath(); ctx.arc(su[0], su[1], 4, 0, Math.PI * 2); ctx.fill();
                            } else if (Math.abs(rVal) < 0.05) {
                                viz.drawPoint(0, 0, viz.colors.yellow, 'half-stable', 6);
                            }

                            // Phase line at bottom
                            var phY = viz.height - 40;
                            ctx.strokeStyle = viz.colors.white; ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(viz.toScreen(-3, 0)[0], phY);
                            ctx.lineTo(viz.toScreen(3, 0)[0], phY);
                            ctx.stroke();

                            viz.screenText('Phase line', viz.width / 2, phY - 18, viz.colors.text, 11);

                            // Flow arrows on phase line
                            for (var xi = -2.8; xi <= 2.8; xi += 0.4) {
                                var fVal = rVal + xi * xi;
                                var sx = viz.toScreen(xi, 0)[0];
                                if (Math.abs(fVal) < 0.02) continue;
                                var arrowLen = Math.min(8, Math.abs(fVal) * 4);
                                var dir = fVal > 0 ? 1 : -1;
                                ctx.strokeStyle = fVal > 0 ? viz.colors.teal + 'aa' : viz.colors.orange + 'aa';
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.moveTo(sx, phY);
                                ctx.lineTo(sx + dir * arrowLen, phY);
                                ctx.stroke();
                                // arrowhead
                                ctx.beginPath();
                                ctx.moveTo(sx + dir * arrowLen, phY);
                                ctx.lineTo(sx + dir * arrowLen - dir * 4, phY - 3);
                                ctx.lineTo(sx + dir * arrowLen - dir * 4, phY + 3);
                                ctx.closePath();
                                ctx.fillStyle = fVal > 0 ? viz.colors.teal + 'aa' : viz.colors.orange + 'aa';
                                ctx.fill();
                            }

                            // Equilibria on phase line
                            if (rVal < -0.01) {
                                var xs = -Math.sqrt(-rVal);
                                var xu = Math.sqrt(-rVal);
                                var sxs = viz.toScreen(xs, 0)[0];
                                var sxu = viz.toScreen(xu, 0)[0];
                                ctx.fillStyle = viz.colors.green;
                                ctx.beginPath(); ctx.arc(sxs, phY, 5, 0, Math.PI * 2); ctx.fill();
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.arc(sxu, phY, 5, 0, Math.PI * 2); ctx.stroke();
                            } else if (Math.abs(rVal) < 0.05) {
                                ctx.fillStyle = viz.colors.yellow;
                                ctx.beginPath(); ctx.arc(viz.toScreen(0, 0)[0], phY, 5, 0, Math.PI * 2); ctx.fill();
                            }

                            // Info
                            var label = rVal < -0.05 ? 'r < 0: two equilibria' : (Math.abs(rVal) < 0.05 ? 'r = 0: bifurcation point' : 'r > 0: no equilibria');
                            viz.screenText(label, viz.width / 2, 22, viz.colors.white, 14);
                            viz.screenText('r = ' + rVal.toFixed(2), viz.width / 2, 42, viz.colors.yellow, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the system \\(\\dot{x} = r - x^2\\), find all equilibria, determine their stability, and identify the bifurcation value of \\(r\\).',
                    hint: 'Set \\(\\dot{x} = 0\\) to get \\(x^2 = r\\). Consider when this has real solutions.',
                    solution: 'Equilibria: \\(x^* = \\pm\\sqrt{r}\\), existing only for \\(r \\geq 0\\). Since \\(f\'(x) = -2x\\), the point \\(x^* = \\sqrt{r}\\) is stable (\\(f\' < 0\\)) and \\(x^* = -\\sqrt{r}\\) is unstable (\\(f\' > 0\\)). At \\(r = 0\\) the two equilibria merge: this is a saddle-node bifurcation. For \\(r < 0\\), \\(\\dot{x} < 0\\) everywhere, so all solutions drift to \\(-\\infty\\).'
                },
                {
                    question: 'A population model with harvesting is \\(\\dot{N} = rN(1 - N/K) - H\\), where \\(H\\) is a constant harvest rate. Find the critical \\(H\\) at which a saddle-node bifurcation occurs.',
                    hint: 'Set \\(\\dot{N} = 0\\) and find when the resulting quadratic in \\(N\\) has a double root (discriminant = 0).',
                    solution: 'Setting \\(\\dot{N} = 0\\): \\(rN - rN^2/K = H\\), i.e., \\(rN^2/K - rN + H = 0\\). Discriminant: \\(\\Delta = r^2 - 4rH/K = r(r - 4H/K)\\). Bifurcation occurs when \\(\\Delta = 0\\), giving \\(H_c = rK/4\\). For \\(H < H_c\\), two positive equilibria exist (the larger is stable). At \\(H = H_c\\), they merge at \\(N^* = K/2\\). For \\(H > H_c\\), no equilibria exist and the population crashes to zero.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Transcritical Bifurcation
        // ================================================================
        {
            id: 'sec-transcritical',
            title: 'Transcritical Bifurcation',
            content: `
<h2>Transcritical Bifurcation</h2>

<div class="env-block intuition">
    <div class="env-title">Exchange of Stability</div>
    <div class="env-body">
        <p>In many physical systems, certain equilibria cannot disappear (e.g., the zero state of a population, or the trivial solution of a linearized system). Instead of being created or destroyed, two equilibria pass through each other and <em>exchange their stability</em>. This is the transcritical bifurcation.</p>
    </div>
</div>

<h3>The Normal Form</h3>

<p>The prototypical transcritical bifurcation is</p>

\\[
\\dot{x} = rx - x^2.
\\]

<p>Factoring: \\(\\dot{x} = x(r - x)\\), so the equilibria are \\(x^* = 0\\) and \\(x^* = r\\) for all values of \\(r\\). No equilibria appear or vanish; instead, they exchange stability at \\(r = 0\\).</p>

<ul>
    <li>\\(f'(x) = r - 2x\\).</li>
    <li>At \\(x^* = 0\\): \\(f'(0) = r\\). Stable if \\(r < 0\\), unstable if \\(r > 0\\).</li>
    <li>At \\(x^* = r\\): \\(f'(r) = -r\\). Stable if \\(r > 0\\), unstable if \\(r < 0\\).</li>
</ul>

<p>At \\(r = 0\\), the two equilibria coincide at the origin, and both have zero eigenvalue.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 18.2 (Transcritical Bifurcation)</div>
    <div class="env-body">
        <p>Suppose \\(f(0, r_0) = 0\\) for all \\(r\\) near \\(r_0\\) (so the origin is always an equilibrium), and at \\((0, r_0)\\):</p>
        \\[
        \\frac{\\partial f}{\\partial x} = 0, \\quad \\frac{\\partial^2 f}{\\partial x \\,\\partial r} \\neq 0, \\quad \\frac{\\partial^2 f}{\\partial x^2} \\neq 0.
        \\]
        <p>Then a transcritical bifurcation occurs at \\(r = r_0\\): a second branch of equilibria passes through the origin, and stability is exchanged.</p>
    </div>
</div>

<h3>Physical Examples</h3>

<ul>
    <li><strong>Logistic growth with variable growth rate</strong>: \\(\\dot{N} = rN(1 - N/K)\\). The zero population is always an equilibrium. For \\(r > 0\\), the carrying capacity \\(K\\) is stable and the origin is unstable. For \\(r < 0\\), the origin is stable (extinction is the steady state).</li>
    <li><strong>Laser models</strong>: Below threshold, the "off" state is stable. At threshold, it exchanges stability with the "on" state.</li>
</ul>

<div class="viz-placeholder" data-viz="viz-transcritical"></div>
`,
            visualizations: [
                {
                    id: 'viz-transcritical',
                    title: 'Transcritical Bifurcation: \\(\\dot{x} = rx - x^2\\)',
                    description: 'Vary \\(r\\) to see the two equilibria exchange stability at \\(r = 0\\). The origin is always an equilibrium but switches from stable to unstable.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 280, originY: 200, scale: 40
                        });

                        var rVal = 1;
                        VizEngine.createSlider(controls, 'r', -3, 3, rVal, 0.1, function(v) {
                            rVal = v; draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -4, xMax = 5;
                            viz.drawFunction(function(x) { return rVal * x - x * x; }, xMin, xMax, viz.colors.blue, 2.5);

                            viz.drawText('x', 5, 0.3, viz.colors.text, 13, 'left');
                            viz.drawText('dx/dt', 0.2, 3.5, viz.colors.text, 13, 'left');

                            // Equilibria
                            var ctx = viz.ctx;
                            // x=0
                            var stab0 = rVal < 0;
                            if (stab0) {
                                viz.drawPoint(0, 0, viz.colors.green, null, 6);
                            } else if (Math.abs(rVal) < 0.1) {
                                viz.drawPoint(0, 0, viz.colors.yellow, null, 6);
                            } else {
                                var s0 = viz.toScreen(0, 0);
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.arc(s0[0], s0[1], 6, 0, Math.PI * 2); ctx.stroke();
                            }

                            // x=r
                            if (Math.abs(rVal) > 0.1) {
                                var stabR = rVal > 0;
                                if (stabR) {
                                    viz.drawPoint(rVal, 0, viz.colors.green, null, 6);
                                } else {
                                    var sr = viz.toScreen(rVal, 0);
                                    ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                                    ctx.beginPath(); ctx.arc(sr[0], sr[1], 6, 0, Math.PI * 2); ctx.stroke();
                                }
                            }

                            // Phase line
                            var phY = viz.height - 40;
                            ctx.strokeStyle = viz.colors.white; ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(viz.toScreen(-4, 0)[0], phY);
                            ctx.lineTo(viz.toScreen(5, 0)[0], phY);
                            ctx.stroke();
                            viz.screenText('Phase line', viz.width / 2, phY - 18, viz.colors.text, 11);

                            for (var xi = -3.5; xi <= 4.5; xi += 0.5) {
                                var fVal = rVal * xi - xi * xi;
                                var sx = viz.toScreen(xi, 0)[0];
                                if (Math.abs(fVal) < 0.05) continue;
                                var arrowLen = Math.min(8, Math.abs(fVal) * 2);
                                var dir = fVal > 0 ? 1 : -1;
                                ctx.strokeStyle = fVal > 0 ? viz.colors.teal + 'aa' : viz.colors.orange + 'aa';
                                ctx.lineWidth = 1.5;
                                ctx.beginPath(); ctx.moveTo(sx, phY); ctx.lineTo(sx + dir * arrowLen, phY); ctx.stroke();
                                ctx.beginPath();
                                ctx.moveTo(sx + dir * arrowLen, phY);
                                ctx.lineTo(sx + dir * arrowLen - dir * 4, phY - 3);
                                ctx.lineTo(sx + dir * arrowLen - dir * 4, phY + 3);
                                ctx.closePath();
                                ctx.fillStyle = fVal > 0 ? viz.colors.teal + 'aa' : viz.colors.orange + 'aa';
                                ctx.fill();
                            }

                            // Phase line equilibria
                            if (Math.abs(rVal) > 0.1) {
                                var sxO = viz.toScreen(0, 0)[0];
                                var sxR = viz.toScreen(rVal, 0)[0];
                                if (rVal < 0) {
                                    ctx.fillStyle = viz.colors.green;
                                    ctx.beginPath(); ctx.arc(sxO, phY, 5, 0, Math.PI * 2); ctx.fill();
                                    ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                                    ctx.beginPath(); ctx.arc(sxR, phY, 5, 0, Math.PI * 2); ctx.stroke();
                                } else {
                                    ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                                    ctx.beginPath(); ctx.arc(sxO, phY, 5, 0, Math.PI * 2); ctx.stroke();
                                    ctx.fillStyle = viz.colors.green;
                                    ctx.beginPath(); ctx.arc(sxR, phY, 5, 0, Math.PI * 2); ctx.fill();
                                }
                            } else {
                                ctx.fillStyle = viz.colors.yellow;
                                ctx.beginPath(); ctx.arc(viz.toScreen(0, 0)[0], phY, 5, 0, Math.PI * 2); ctx.fill();
                            }

                            var label = Math.abs(rVal) < 0.1 ? 'r = 0: stability exchange' : (rVal < 0 ? 'r < 0: origin stable, x=r unstable' : 'r > 0: origin unstable, x=r stable');
                            viz.screenText(label, viz.width / 2, 22, viz.colors.white, 14);
                            viz.screenText('r = ' + rVal.toFixed(1), viz.width / 2, 42, viz.colors.yellow, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the system \\(\\dot{x} = x(r - e^x)\\), show that a transcritical bifurcation occurs at \\(r = 1\\). What are the equilibria for \\(r\\) near 1?',
                    hint: 'Note that \\(x = 0\\) is always an equilibrium. For the other branch, solve \\(r = e^x\\), i.e., \\(x = \\ln r\\).',
                    solution: 'Equilibria: \\(x = 0\\) (always) and \\(x = \\ln r\\) (for \\(r > 0\\)). These coincide when \\(\\ln r = 0\\), i.e., \\(r = 1\\). For \\(f(x,r) = x(r - e^x)\\), \\(f_x = r - e^x - xe^x\\). At \\((0,1)\\): \\(f_x = 0\\). Also \\(f_{xr} = 1 \\neq 0\\) and \\(f_{xx} = -2e^0 = -2 \\neq 0\\). Transcritical conditions are satisfied. For \\(r < 1\\): origin stable, \\(x = \\ln r < 0\\) unstable. For \\(r > 1\\): origin unstable, \\(x = \\ln r > 0\\) stable.'
                },
                {
                    question: 'Why can\'t a saddle-node bifurcation occur for the logistic equation \\(\\dot{N} = rN(1-N/K)\\)? What type of bifurcation does occur?',
                    hint: 'Think about whether the trivial equilibrium \\(N = 0\\) can ever disappear.',
                    solution: 'Since \\(f(0, r) = 0\\) for all \\(r\\), the equilibrium \\(N = 0\\) exists for all parameter values and cannot be created or destroyed. This rules out a saddle-node bifurcation (which involves creation/annihilation of equilibria). Instead, at \\(r = 0\\), the equilibria \\(N = 0\\) and \\(N = K\\) meet and exchange stability: a transcritical bifurcation.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Pitchfork Bifurcation
        // ================================================================
        {
            id: 'sec-pitchfork',
            title: 'Pitchfork Bifurcation',
            content: `
<h2>Pitchfork Bifurcation</h2>

<div class="env-block intuition">
    <div class="env-title">Symmetry Breaking</div>
    <div class="env-body">
        <p>Pitchfork bifurcations arise in systems with a <em>symmetry</em>: if \\(f(-x, r) = -f(x, r)\\) (the vector field is odd in \\(x\\)), then \\(x = 0\\) is always an equilibrium and equilibria come in symmetric pairs \\(\\pm x^*\\). When the origin loses stability, it must do so symmetrically, spawning two new equilibria. The resulting bifurcation diagram looks like a pitchfork.</p>
    </div>
</div>

<h3>Supercritical Pitchfork</h3>

<p>The normal form is</p>

\\[
\\dot{x} = rx - x^3.
\\]

<p>Note the symmetry \\(f(-x,r) = -f(x,r)\\). Factoring: \\(\\dot{x} = x(r - x^2)\\).</p>

<ul>
    <li>For \\(r \\leq 0\\): the only equilibrium is \\(x^* = 0\\), which is stable (\\(f'(0) = r < 0\\)).</li>
    <li>For \\(r > 0\\): three equilibria: \\(x^* = 0\\) (now unstable, \\(f'(0) = r > 0\\)) and \\(x^* = \\pm\\sqrt{r}\\) (both stable, \\(f'(\\pm\\sqrt{r}) = -2r < 0\\)).</li>
</ul>

<p>The term "supercritical" means the new equilibria appear on the stable side of the bifurcation. The transition is <em>soft</em>: the system gently migrates from \\(x = 0\\) to \\(x = \\pm\\sqrt{r}\\) as \\(r\\) increases through zero.</p>

<h3>Subcritical Pitchfork</h3>

<p>The normal form is</p>

\\[
\\dot{x} = rx + x^3.
\\]

<p>Now \\(\\dot{x} = x(r + x^2)\\).</p>

<ul>
    <li>For \\(r < 0\\): three equilibria: \\(x^* = 0\\) (stable) and \\(x^* = \\pm\\sqrt{-r}\\) (both unstable).</li>
    <li>For \\(r \\geq 0\\): only \\(x^* = 0\\), which is unstable. For any nonzero initial condition, \\(\\dot{x}\\) drives \\(x\\) away from the origin, and the cubic term accelerates the escape: solutions blow up in finite time.</li>
</ul>

<div class="env-block theorem">
    <div class="env-title">Theorem 18.3 (Pitchfork Bifurcation)</div>
    <div class="env-body">
        <p>Suppose \\(f(x,r)\\) satisfies \\(f(-x,r) = -f(x,r)\\) (odd symmetry in \\(x\\)), and at \\((0, r_0)\\):</p>
        \\[
        \\frac{\\partial f}{\\partial x} = 0, \\quad \\frac{\\partial^2 f}{\\partial x \\,\\partial r} \\neq 0, \\quad \\frac{\\partial^3 f}{\\partial x^3} \\neq 0.
        \\]
        <p>Then a pitchfork bifurcation occurs at \\(r = r_0\\). It is supercritical if \\(\\frac{\\partial^3 f}{\\partial x^3} < 0\\) and subcritical if \\(\\frac{\\partial^3 f}{\\partial x^3} > 0\\).</p>
    </div>
</div>

<h3>Danger of Subcritical Bifurcations</h3>

<p>The subcritical pitchfork is <em>dangerous</em> because the system has no nearby stable state once the origin loses stability. The system makes a dramatic, large-amplitude jump to a distant attractor (if one exists) or blows up. This is the mechanism behind <strong>hysteresis</strong> and <strong>catastrophic transitions</strong> in many engineering systems.</p>

<div class="viz-placeholder" data-viz="viz-pitchfork-super"></div>
<div class="viz-placeholder" data-viz="viz-pitchfork-sub"></div>
`,
            visualizations: [
                {
                    id: 'viz-pitchfork-super',
                    title: 'Supercritical Pitchfork: \\(\\dot{x} = rx - x^3\\)',
                    description: 'A stable origin smoothly gives way to two symmetric stable branches. The transition is gentle.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 280, originY: 200, scale: 50
                        });

                        var rVal = -0.5;
                        VizEngine.createSlider(controls, 'r', -2, 2, rVal, 0.05, function(v) {
                            rVal = v; draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -3, xMax = 3;
                            viz.drawFunction(function(x) { return rVal * x - x * x * x; }, xMin, xMax, viz.colors.blue, 2.5);

                            viz.drawText('x', 3.5, 0.3, viz.colors.text, 13, 'left');
                            viz.drawText('dx/dt', 0.2, 2.5, viz.colors.text, 13, 'left');

                            var ctx = viz.ctx;

                            if (rVal <= 0.05) {
                                viz.drawPoint(0, 0, viz.colors.green, null, 6);
                            } else {
                                // origin unstable
                                var so = viz.toScreen(0, 0);
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.arc(so[0], so[1], 6, 0, Math.PI * 2); ctx.stroke();
                                // two stable
                                var xs = Math.sqrt(rVal);
                                viz.drawPoint(xs, 0, viz.colors.green, null, 6);
                                viz.drawPoint(-xs, 0, viz.colors.green, null, 6);
                            }

                            var label = rVal <= 0.05 ? 'r <= 0: origin stable' : 'r > 0: origin unstable, two stable branches';
                            viz.screenText(label, viz.width / 2, 22, viz.colors.white, 14);
                            viz.screenText('r = ' + rVal.toFixed(2), viz.width / 2, 42, viz.colors.yellow, 12);
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-pitchfork-sub',
                    title: 'Subcritical Pitchfork: \\(\\dot{x} = rx + x^3\\)',
                    description: 'The unstable branches guard the origin. When \\(r\\) passes 0, the origin loses stability with no nearby safe haven, leading to blow-up or a dramatic jump.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 280, originY: 200, scale: 50
                        });

                        var rVal = -1;
                        VizEngine.createSlider(controls, 'r', -2, 1, rVal, 0.05, function(v) {
                            rVal = v; draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -2.5, xMax = 2.5;
                            viz.drawFunction(function(x) { return rVal * x + x * x * x; }, xMin, xMax, viz.colors.blue, 2.5);

                            viz.drawText('x', 3, 0.3, viz.colors.text, 13, 'left');
                            viz.drawText('dx/dt', 0.2, 2.5, viz.colors.text, 13, 'left');

                            var ctx = viz.ctx;

                            if (rVal < -0.05) {
                                // origin stable, two unstable
                                viz.drawPoint(0, 0, viz.colors.green, null, 6);
                                var xu = Math.sqrt(-rVal);
                                var s1 = viz.toScreen(xu, 0);
                                var s2 = viz.toScreen(-xu, 0);
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.arc(s1[0], s1[1], 6, 0, Math.PI * 2); ctx.stroke();
                                ctx.beginPath(); ctx.arc(s2[0], s2[1], 6, 0, Math.PI * 2); ctx.stroke();
                            } else if (Math.abs(rVal) < 0.05) {
                                viz.drawPoint(0, 0, viz.colors.yellow, 'bifurcation', 6);
                            } else {
                                // origin unstable, no other equilibria
                                var so = viz.toScreen(0, 0);
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.arc(so[0], so[1], 6, 0, Math.PI * 2); ctx.stroke();
                            }

                            // Danger zone shading for r > 0
                            if (rVal > 0.05) {
                                ctx.fillStyle = viz.colors.red + '11';
                                ctx.fillRect(0, 0, viz.width, viz.height);
                                viz.screenText('DANGER: no nearby stable state!', viz.width / 2, viz.height - 30, viz.colors.red, 13);
                            }

                            var label = rVal < -0.05 ? 'r < 0: origin stable, guarded by unstable pair' : (Math.abs(rVal) < 0.05 ? 'r = 0: subcritical bifurcation' : 'r > 0: all trajectories escape');
                            viz.screenText(label, viz.width / 2, 22, viz.colors.white, 14);
                            viz.screenText('r = ' + rVal.toFixed(2), viz.width / 2, 42, viz.colors.yellow, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the system \\(\\dot{x} = -x + \\beta \\tanh(x)\\) undergoes a supercritical pitchfork bifurcation at \\(\\beta = 1\\). (This models a single neuron with sigmoidal activation.)',
                    hint: 'Expand \\(\\tanh(x) \\approx x - x^3/3\\) for small \\(x\\). Note the odd symmetry.',
                    solution: 'Let \\(f(x,\\beta) = -x + \\beta\\tanh(x)\\). Since \\(\\tanh\\) is odd, \\(f(-x,\\beta) = -f(x,\\beta)\\). At \\(x=0\\): \\(f_x = -1 + \\beta\\), so \\(f_x = 0\\) at \\(\\beta = 1\\). Also \\(f_{x\\beta} = \\text{sech}^2(0) = 1 \\neq 0\\), and \\(f_{xxx} = \\beta \\cdot (-2\\text{sech}^2(0)\\tanh(0)) \\cdot\\) ... Computing: \\(\\frac{d^3}{dx^3}[\\beta\\tanh x]|_0 = -2\\beta\\). So \\(f_{xxx}(0,1) = -2 < 0\\). Supercritical. The neuron transitions from a single resting state to bistable activity.'
                },
                {
                    question: 'Consider \\(\\dot{x} = rx + x^3 - x^5\\). Sketch the bifurcation diagram. What happens at \\(r = 0\\) and why is this safer than the pure subcritical normal form \\(rx + x^3\\)?',
                    hint: 'The \\(-x^5\\) term provides a large-amplitude stabilizing mechanism. Look for additional equilibria that serve as "catchers."',
                    solution: 'The \\(-x^5\\) term ensures \\(\\dot{x} \\to -\\infty\\) as \\(|x| \\to \\infty\\), so solutions cannot blow up. For \\(r < 0\\): the origin is stable, flanked by unstable equilibria, then stable equilibria further out. At \\(r = 0\\): subcritical pitchfork, origin loses stability. But the outer stable equilibria "catch" the trajectory, so instead of blow-up, the system jumps to a large-amplitude stable state. This is a realistic model of hysteresis. The jump is discontinuous but finite.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Hopf Bifurcation
        // ================================================================
        {
            id: 'sec-hopf',
            title: 'Hopf Bifurcation',
            content: `
<h2>Hopf Bifurcation</h2>

<div class="env-block intuition">
    <div class="env-title">From Equilibrium to Oscillation</div>
    <div class="env-body">
        <p>All bifurcations so far have been in one dimension, involving real eigenvalues passing through zero. The Hopf bifurcation is fundamentally two-dimensional: a pair of complex conjugate eigenvalues crosses the imaginary axis, causing a stable spiral to lose stability and give birth to a <em>limit cycle</em>.</p>
    </div>
</div>

<h3>The Setup</h3>

<p>Consider a planar system</p>

\\[
\\dot{\\mathbf{x}} = f(\\mathbf{x}, \\mu)
\\]

<p>with an equilibrium at the origin for all \\(\\mu\\) near \\(\\mu_0\\). Suppose the Jacobian \\(Df(0, \\mu)\\) has eigenvalues \\(\\lambda(\\mu) = \\alpha(\\mu) \\pm i\\omega(\\mu)\\) with:</p>

<ul>
    <li>\\(\\alpha(\\mu_0) = 0\\) (eigenvalues are purely imaginary at the bifurcation)</li>
    <li>\\(\\omega(\\mu_0) \\neq 0\\) (nonzero frequency)</li>
    <li>\\(\\alpha'(\\mu_0) \\neq 0\\) (eigenvalues cross the imaginary axis with nonzero speed)</li>
</ul>

<h3>The Normal Form</h3>

<p>In polar coordinates, the normal form near a Hopf bifurcation is</p>

\\[
\\dot{r} = \\mu r + a r^3, \\qquad \\dot{\\theta} = \\omega + b r^2.
\\]

<p>The key parameter is the sign of \\(a\\):</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 18.4 (Hopf Bifurcation Theorem)</div>
    <div class="env-body">
        <p>Under the conditions above, a unique limit cycle bifurcates from the equilibrium at \\(\\mu = \\mu_0\\).</p>
        <ul>
            <li>If \\(a < 0\\) (<strong>supercritical</strong>): a stable limit cycle appears for \\(\\mu > \\mu_0\\), with amplitude \\(r \\approx \\sqrt{\\mu/|a|}\\).</li>
            <li>If \\(a > 0\\) (<strong>subcritical</strong>): an unstable limit cycle exists for \\(\\mu < \\mu_0\\) and disappears at the bifurcation.</li>
        </ul>
    </div>
</div>

<h3>Canonical Example</h3>

<p>The system in Cartesian coordinates:</p>

\\[
\\begin{cases}
\\dot{x} = \\mu x - y - x(x^2 + y^2) \\\\
\\dot{y} = x + \\mu y - y(x^2 + y^2)
\\end{cases}
\\]

<p>In polar form, this becomes \\(\\dot{r} = \\mu r - r^3\\), \\(\\dot{\\theta} = 1\\). For \\(\\mu \\leq 0\\), the origin is a stable spiral. For \\(\\mu > 0\\), the origin is unstable and a stable limit cycle exists at \\(r = \\sqrt{\\mu}\\).</p>

<h3>Physical Examples</h3>

<ul>
    <li><strong>Flutter</strong>: An aircraft wing is stable at low speeds. Above a critical speed, the equilibrium becomes unstable and oscillations (flutter) emerge.</li>
    <li><strong>Predator-prey cycles</strong>: In Lotka-Volterra-type models, steady coexistence can transition to periodic population cycles.</li>
    <li><strong>Chemical oscillations</strong>: The Belousov-Zhabotinsky reaction transitions from a steady state to sustained oscillations.</li>
</ul>

<div class="viz-placeholder" data-viz="viz-hopf"></div>
`,
            visualizations: [
                {
                    id: 'viz-hopf',
                    title: 'Hopf Bifurcation: Stable Spiral to Limit Cycle',
                    description: 'Vary \\(\\mu\\) to watch a stable spiral give way to a limit cycle. Trajectories are animated in the 2D phase plane.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 280, originY: 200, scale: 80
                        });

                        var mu = -0.3;
                        VizEngine.createSlider(controls, '\u03BC', -1, 1, mu, 0.05, function(v) {
                            mu = v;
                        });

                        // Trajectories
                        var trails = [];
                        var nTrails = 5;
                        function resetTrails() {
                            trails = [];
                            for (var i = 0; i < nTrails; i++) {
                                var angle = 2 * Math.PI * i / nTrails;
                                var r0 = 0.5 + Math.random() * 1.5;
                                trails.push({
                                    x: r0 * Math.cos(angle),
                                    y: r0 * Math.sin(angle),
                                    path: []
                                });
                            }
                        }
                        resetTrails();

                        VizEngine.createButton(controls, 'Reset', function() {
                            resetTrails();
                        });

                        var dt = 0.02;

                        viz.animate(function(t) {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            var ctx = viz.ctx;

                            // Draw limit cycle if mu > 0
                            if (mu > 0.01) {
                                var lcR = Math.sqrt(mu);
                                ctx.strokeStyle = viz.colors.green + '66';
                                ctx.lineWidth = 2;
                                ctx.setLineDash([6, 4]);
                                var sc = viz.toScreen(0, 0);
                                ctx.beginPath();
                                ctx.arc(sc[0], sc[1], lcR * viz.scale, 0, Math.PI * 2);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                viz.drawText('r = ' + lcR.toFixed(2), lcR + 0.15, -0.15, viz.colors.green, 11, 'left');
                            }

                            // Integrate and draw trails
                            for (var i = 0; i < trails.length; i++) {
                                var tr = trails[i];
                                var x = tr.x, y = tr.y;

                                // RK4 step
                                for (var step = 0; step < 3; step++) {
                                    var fx = function(xx, yy) { return mu * xx - yy - xx * (xx * xx + yy * yy); };
                                    var fy = function(xx, yy) { return xx + mu * yy - yy * (xx * xx + yy * yy); };

                                    var k1x = fx(x, y), k1y = fy(x, y);
                                    var k2x = fx(x + dt/2*k1x, y + dt/2*k1y), k2y = fy(x + dt/2*k1x, y + dt/2*k1y);
                                    var k3x = fx(x + dt/2*k2x, y + dt/2*k2y), k3y = fy(x + dt/2*k2x, y + dt/2*k2y);
                                    var k4x = fx(x + dt*k3x, y + dt*k3y), k4y = fy(x + dt*k3x, y + dt*k3y);

                                    x += dt/6*(k1x + 2*k2x + 2*k3x + k4x);
                                    y += dt/6*(k1y + 2*k2y + 2*k3y + k4y);
                                }

                                tr.x = x; tr.y = y;
                                tr.path.push([x, y]);
                                if (tr.path.length > 300) tr.path.shift();

                                // Draw trail
                                var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.pink];
                                var col = colors[i % colors.length];
                                ctx.strokeStyle = col + '88';
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (var j = 0; j < tr.path.length; j++) {
                                    var sp = viz.toScreen(tr.path[j][0], tr.path[j][1]);
                                    if (j === 0) ctx.moveTo(sp[0], sp[1]);
                                    else ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();

                                // Draw current point
                                viz.drawPoint(tr.x, tr.y, col, null, 4);
                            }

                            // Origin marker
                            if (mu <= 0) {
                                viz.drawPoint(0, 0, viz.colors.green, null, 5);
                            } else {
                                var so = viz.toScreen(0, 0);
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.arc(so[0], so[1], 5, 0, Math.PI * 2); ctx.stroke();
                            }

                            var label = mu <= -0.05 ? '\u03BC < 0: stable spiral' : (Math.abs(mu) < 0.05 ? '\u03BC = 0: bifurcation (center)' : '\u03BC > 0: limit cycle');
                            viz.screenText(label, viz.width / 2, 22, viz.colors.white, 14);
                            viz.screenText('\u03BC = ' + mu.toFixed(2), viz.width / 2, 42, viz.colors.yellow, 12);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the system \\(\\dot{r} = \\mu r + r^3 - r^5\\), \\(\\dot{\\theta} = 1\\), find the equilibria (fixed radii) and determine the type of Hopf bifurcation.',
                    hint: 'Set \\(\\dot{r} = 0\\): \\(r(\\mu + r^2 - r^4) = 0\\). Solve the quartic in \\(r^2\\) for positive roots.',
                    solution: 'At \\(r = 0\\): eigenvalue \\(\\mu\\), stable for \\(\\mu < 0\\). For \\(r \\neq 0\\): \\(\\mu + r^2 - r^4 = 0\\), i.e., \\(r^2 = (1 \\pm \\sqrt{1+4\\mu})/2\\). The \\(+r^3\\) term indicates subcritical Hopf at \\(\\mu = 0\\). But the \\(-r^5\\) stabilizes large amplitudes, so an unstable limit cycle coexists with the stable origin for \\(-1/4 < \\mu < 0\\), and merges with a stable large-amplitude cycle. At \\(\\mu = 0\\): subcritical Hopf, but the trajectory jumps to the large stable cycle rather than blowing up.'
                },
                {
                    question: 'The Van der Pol oscillator is \\(\\ddot{x} + \\mu(x^2 - 1)\\dot{x} + x = 0\\). Write it as a system and argue (without computing \\(a\\)) that a Hopf bifurcation occurs at \\(\\mu = 0\\).',
                    hint: 'Write as \\(\\dot{x} = y\\), \\(\\dot{y} = -x - \\mu(x^2-1)y\\). Compute the Jacobian at the origin.',
                    solution: 'System: \\(\\dot{x} = y\\), \\(\\dot{y} = -x - \\mu(x^2-1)y\\). At origin: Jacobian \\(J = \\begin{pmatrix} 0 & 1 \\\\ -1 & \\mu \\end{pmatrix}\\). Eigenvalues: \\(\\lambda = \\frac{\\mu \\pm \\sqrt{\\mu^2 - 4}}{2}\\). For small \\(|\\mu|\\): \\(\\lambda \\approx \\mu/2 \\pm i\\). At \\(\\mu = 0\\): eigenvalues \\(\\pm i\\) (purely imaginary). The real part \\(\\alpha(\\mu) = \\mu/2\\) crosses zero with speed \\(1/2 \\neq 0\\). All conditions for Hopf are met. (The bifurcation is supercritical; a stable limit cycle appears for \\(\\mu > 0\\).)'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bifurcation Diagrams
        // ================================================================
        {
            id: 'sec-diagrams',
            title: 'Bifurcation Diagrams',
            content: `
<h2>Bifurcation Diagrams</h2>

<div class="env-block intuition">
    <div class="env-title">The Complete Picture</div>
    <div class="env-body">
        <p>A <strong>bifurcation diagram</strong> plots equilibrium values \\(x^*\\) (vertical axis) against the parameter \\(r\\) (horizontal axis). Stable branches are drawn as solid curves, unstable branches as dashed. This single picture captures the entire story of how the system's behavior changes with the parameter.</p>
    </div>
</div>

<h3>Reading a Bifurcation Diagram</h3>

<p>For each value of \\(r\\), draw a vertical line. The intersections with the curves give the equilibria at that \\(r\\), and the line style tells their stability. Key features to look for:</p>

<ul>
    <li><strong>Saddle-node</strong>: A parabola-like curve with a fold (turning point). Two branches meet and end.</li>
    <li><strong>Transcritical</strong>: Two branches cross. Before the crossing, one is stable and one unstable; after, they swap.</li>
    <li><strong>Supercritical pitchfork</strong>: A straight branch loses stability, and two new stable branches emerge symmetrically.</li>
    <li><strong>Subcritical pitchfork</strong>: Unstable branches merge into the main branch, which then loses stability.</li>
</ul>

<div class="env-block definition">
    <div class="env-title">Definition (Codimension)</div>
    <div class="env-body">
        <p>The <strong>codimension</strong> of a bifurcation is the number of independent conditions that must be satisfied for it to occur. All four one-dimensional bifurcations above are codimension-one: they occur generically along curves in parameter space and are structurally stable to small perturbations of the equation.</p>
    </div>
</div>

<h3>Structural Stability of Bifurcation Types</h3>

<p>The saddle-node bifurcation is the most robust: it persists under arbitrary small perturbations. The transcritical and pitchfork bifurcations require additional structure (a persistent equilibrium for transcritical, symmetry for pitchfork). Breaking these constraints turns them into saddle-node bifurcations.</p>

<div class="env-block example">
    <div class="env-title">Example: Imperfect Pitchfork</div>
    <div class="env-body">
        <p>Adding a small asymmetric perturbation \\(h\\) to the supercritical pitchfork:</p>
        \\[
        \\dot{x} = h + rx - x^3.
        \\]
        <p>For \\(h \\neq 0\\), the pitchfork breaks into a smooth curve and an isolated saddle-node branch. This "imperfect bifurcation" shows why pitchforks are structurally unstable to symmetry-breaking perturbations.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-bifurcation-diagram"></div>
`,
            visualizations: [
                {
                    id: 'viz-bifurcation-diagram',
                    title: 'Bifurcation Diagrams: All Four Types',
                    description: 'Select a bifurcation type to see its diagram. Solid = stable, dashed = unstable. The red vertical line shows the current parameter value.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 190, scale: 50
                        });

                        var mode = 0;
                        var modes = ['Saddle-Node', 'Transcritical', 'Pitchfork (Super)', 'Pitchfork (Sub)'];
                        var rVal = 0;

                        var modeBtn;
                        modeBtn = VizEngine.createButton(controls, modes[mode], function() {
                            mode = (mode + 1) % 4;
                            modeBtn.textContent = modes[mode];
                            draw();
                        });

                        VizEngine.createSlider(controls, 'r', -3, 3, rVal, 0.1, function(v) {
                            rVal = v; draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.drawGrid(1);
                            viz.drawAxes();

                            viz.drawText('r', 4.5, 0.3, viz.colors.text, 13, 'left');
                            viz.drawText('x*', 0.2, 3.2, viz.colors.text, 13, 'left');

                            // Current r line
                            var sr = viz.toScreen(rVal, 0);
                            ctx.strokeStyle = viz.colors.red + '44'; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(sr[0], 0); ctx.lineTo(sr[0], viz.height); ctx.stroke();

                            var steps = 400;

                            if (mode === 0) {
                                // Saddle-node: x* = +/- sqrt(-r) for r <= 0
                                viz.screenText('Saddle-Node: r + x\u00B2 = 0', viz.width / 2, 22, viz.colors.white, 14);
                                // Stable branch (lower)
                                ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                for (var i = 0; i <= steps; i++) {
                                    var rr = -4 + i * 4 / steps;
                                    if (rr > 0) break;
                                    var xr = -Math.sqrt(-rr);
                                    var sp = viz.toScreen(rr, xr);
                                    if (i === 0) ctx.moveTo(sp[0], sp[1]); else ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();
                                // Unstable branch (upper)
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                                ctx.setLineDash([6, 4]);
                                ctx.beginPath();
                                for (var i = 0; i <= steps; i++) {
                                    var rr = -4 + i * 4 / steps;
                                    if (rr > 0) break;
                                    var xr = Math.sqrt(-rr);
                                    var sp = viz.toScreen(rr, xr);
                                    if (i === 0) ctx.moveTo(sp[0], sp[1]); else ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);
                            } else if (mode === 1) {
                                // Transcritical: x*=0 and x*=r
                                viz.screenText('Transcritical: rx - x\u00B2 = 0', viz.width / 2, 22, viz.colors.white, 14);
                                // x=0 branch: stable for r<0, unstable for r>0
                                ctx.lineWidth = 2.5;
                                // stable part (r < 0)
                                ctx.strokeStyle = viz.colors.green;
                                ctx.beginPath();
                                ctx.moveTo(viz.toScreen(-4, 0)[0], viz.toScreen(-4, 0)[1]);
                                ctx.lineTo(viz.toScreen(0, 0)[0], viz.toScreen(0, 0)[1]);
                                ctx.stroke();
                                // unstable part (r > 0)
                                ctx.strokeStyle = viz.colors.red;
                                ctx.setLineDash([6, 4]);
                                ctx.beginPath();
                                ctx.moveTo(viz.toScreen(0, 0)[0], viz.toScreen(0, 0)[1]);
                                ctx.lineTo(viz.toScreen(4, 0)[0], viz.toScreen(4, 0)[1]);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                // x=r branch: unstable for r<0, stable for r>0
                                ctx.strokeStyle = viz.colors.red;
                                ctx.setLineDash([6, 4]);
                                ctx.beginPath();
                                ctx.moveTo(viz.toScreen(-4, -4)[0], viz.toScreen(-4, -4)[1]);
                                ctx.lineTo(viz.toScreen(0, 0)[0], viz.toScreen(0, 0)[1]);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                ctx.strokeStyle = viz.colors.green;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                ctx.moveTo(viz.toScreen(0, 0)[0], viz.toScreen(0, 0)[1]);
                                ctx.lineTo(viz.toScreen(4, 4)[0], viz.toScreen(4, 4)[1]);
                                ctx.stroke();
                            } else if (mode === 2) {
                                // Super pitchfork: x=0 (stable r<0, unstable r>0), x=+/-sqrt(r) stable for r>0
                                viz.screenText('Supercritical Pitchfork: rx - x\u00B3 = 0', viz.width / 2, 22, viz.colors.white, 14);
                                // x=0 stable for r<0
                                ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                ctx.moveTo(viz.toScreen(-4, 0)[0], viz.toScreen(-4, 0)[1]);
                                ctx.lineTo(viz.toScreen(0, 0)[0], viz.toScreen(0, 0)[1]);
                                ctx.stroke();
                                // x=0 unstable for r>0
                                ctx.strokeStyle = viz.colors.red; ctx.setLineDash([6, 4]); ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(viz.toScreen(0, 0)[0], viz.toScreen(0, 0)[1]);
                                ctx.lineTo(viz.toScreen(4, 0)[0], viz.toScreen(4, 0)[1]);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                // Upper branch
                                ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                for (var i = 0; i <= steps; i++) {
                                    var rr = i * 4 / steps;
                                    var sp = viz.toScreen(rr, Math.sqrt(rr));
                                    if (i === 0) ctx.moveTo(sp[0], sp[1]); else ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();
                                // Lower branch
                                ctx.beginPath();
                                for (var i = 0; i <= steps; i++) {
                                    var rr = i * 4 / steps;
                                    var sp = viz.toScreen(rr, -Math.sqrt(rr));
                                    if (i === 0) ctx.moveTo(sp[0], sp[1]); else ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();
                            } else {
                                // Sub pitchfork: x=0 (stable r<0, unstable r>0), x=+/-sqrt(-r) unstable for r<0
                                viz.screenText('Subcritical Pitchfork: rx + x\u00B3 = 0', viz.width / 2, 22, viz.colors.white, 14);
                                // x=0 stable for r<0
                                ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                ctx.moveTo(viz.toScreen(-4, 0)[0], viz.toScreen(-4, 0)[1]);
                                ctx.lineTo(viz.toScreen(0, 0)[0], viz.toScreen(0, 0)[1]);
                                ctx.stroke();
                                // x=0 unstable for r>0
                                ctx.strokeStyle = viz.colors.red; ctx.setLineDash([6, 4]); ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(viz.toScreen(0, 0)[0], viz.toScreen(0, 0)[1]);
                                ctx.lineTo(viz.toScreen(4, 0)[0], viz.toScreen(4, 0)[1]);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                // Upper unstable branch
                                ctx.strokeStyle = viz.colors.red; ctx.setLineDash([6, 4]); ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var i = 0; i <= steps; i++) {
                                    var rr = -4 + i * 4 / steps;
                                    if (rr > 0) break;
                                    var sp = viz.toScreen(rr, Math.sqrt(-rr));
                                    if (i === 0) ctx.moveTo(sp[0], sp[1]); else ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();
                                // Lower unstable branch
                                ctx.beginPath();
                                for (var i = 0; i <= steps; i++) {
                                    var rr = -4 + i * 4 / steps;
                                    if (rr > 0) break;
                                    var sp = viz.toScreen(rr, -Math.sqrt(-rr));
                                    if (i === 0) ctx.moveTo(sp[0], sp[1]); else ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            // Bifurcation point marker
                            viz.drawPoint(0, 0, viz.colors.yellow, null, 5);
                            viz.screenText('r = ' + rVal.toFixed(1), viz.width / 2, viz.height - 20, viz.colors.yellow, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Sketch the bifurcation diagram for \\(\\dot{x} = r - x - e^{-x}\\). Identify the bifurcation type and critical \\(r\\).',
                    hint: 'Note that \\(f(0, r) = r - 1\\), so \\(x = 0\\) is an equilibrium when \\(r = 1\\). Compute \\(f_x\\) and check the conditions for saddle-node.',
                    solution: 'Setting \\(\\dot{x} = 0\\): \\(r = x + e^{-x}\\). The function \\(g(x) = x + e^{-x}\\) has \\(g\'(x) = 1 - e^{-x}\\), so \\(g\'(0) = 0\\) (minimum at \\(x=0\\)) and \\(g(0) = 1\\). The minimum value is \\(r_c = 1\\). For \\(r > 1\\): two equilibria (one stable, one unstable). At \\(r = 1\\): they merge (saddle-node). For \\(r < 1\\): no equilibria. The bifurcation diagram is a U-shaped curve opening rightward with vertex at \\((r, x) = (1, 0)\\).'
                },
                {
                    question: 'For the imperfect bifurcation \\(\\dot{x} = h + rx - x^3\\) with \\(h = 0.1\\), sketch the bifurcation diagram. How does it differ from the perfect pitchfork (\\(h = 0\\))?',
                    hint: 'For \\(h \\neq 0\\), the symmetry \\(x \\to -x\\) is broken. Try solving \\(h + rx - x^3 = 0\\) numerically for several values of \\(r\\).',
                    solution: 'For \\(h = 0\\), the pitchfork has three branches meeting at the origin. For \\(h = 0.1\\), the upper branch connects smoothly to the lower-right stable branch (no bifurcation along this path). The lower-left branch terminates in a saddle-node fold. The pitchfork splits into: (1) a smooth monotone curve (no bifurcation), and (2) an isolated S-shaped branch with two saddle-node bifurcation points. This is the "imperfect pitchfork" or "cusp catastrophe" when viewed in \\((r, h)\\) parameter space.'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge — Toward Chaos
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Toward Chaos',
            content: `
<h2>Toward Chaos: Cascades and Beyond</h2>

<div class="env-block intuition">
    <div class="env-title">The Road from Order to Chaos</div>
    <div class="env-body">
        <p>Bifurcation theory does not end with the four types we have studied. As parameters continue to vary, systems can undergo <em>sequences</em> of bifurcations. One of the most celebrated phenomena in all of dynamics is the <strong>period-doubling cascade</strong>: an infinite sequence of pitchfork bifurcations in which the period of oscillation doubles at each step, accumulating at a finite parameter value beyond which the system becomes chaotic.</p>
    </div>
</div>

<h3>Period-Doubling and Feigenbaum's Constant</h3>

<p>Consider a discrete map \\(x_{n+1} = f(x_n, r)\\) (such as the logistic map \\(x_{n+1} = rx_n(1-x_n)\\)). As \\(r\\) increases:</p>

<ol>
    <li>A stable fixed point undergoes a period-doubling bifurcation, becoming an unstable fixed point and a stable 2-cycle.</li>
    <li>The 2-cycle undergoes its own period-doubling, spawning a stable 4-cycle.</li>
    <li>This cascades: 8-cycle, 16-cycle, ..., doubling at ever-faster rates.</li>
</ol>

<p>Mitchell Feigenbaum (1978) discovered that the ratios of successive bifurcation intervals converge to a universal constant:</p>

\\[
\\delta = \\lim_{n \\to \\infty} \\frac{r_n - r_{n-1}}{r_{n+1} - r_n} \\approx 4.6692...
\\]

<p>This constant is <em>universal</em>: it appears in any smooth, unimodal map regardless of the specific function. This universality connects bifurcation theory to the deep structure of chaos.</p>

<h3>Hysteresis</h3>

<p>Subcritical bifurcations give rise to <strong>hysteresis</strong>: the phenomenon where the system's state depends on its history. If you slowly increase a parameter past a subcritical bifurcation, the system jumps to a distant attractor. If you then decrease the parameter, the system does not jump back at the same value; it stays on the distant branch until a different (saddle-node) bifurcation occurs. The result is a hysteresis loop.</p>

<div class="viz-placeholder" data-viz="viz-hysteresis"></div>

<h3>Global Bifurcations</h3>

<p>All bifurcations studied so far are <strong>local</strong>: they can be detected by analyzing the system near an equilibrium or limit cycle. <strong>Global bifurcations</strong> involve large-scale rearrangements of the phase portrait:</p>

<ul>
    <li><strong>Homoclinic bifurcation</strong>: A limit cycle collides with a saddle point, forming a homoclinic orbit, and then disappears.</li>
    <li><strong>Heteroclinic bifurcation</strong>: Connections between different saddle points are created or broken.</li>
    <li><strong>SNIPER (saddle-node infinite-period)</strong>: A saddle-node bifurcation occurs on a limit cycle, producing an infinite-period oscillation.</li>
</ul>

<p>These global bifurcations are harder to analyze but essential for understanding the full repertoire of dynamical transitions.</p>

<h3>Looking Ahead</h3>

<p>In Chapter 19, we will see what happens after the cascade: strange attractors, sensitive dependence on initial conditions, and the geometry of chaos. Bifurcation theory is the gateway; chaos is the destination.</p>

<div class="env-block remark">
    <div class="env-title">Summary of Bifurcation Types</div>
    <div class="env-body">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;">
            <tr style="border-bottom:1px solid #30363d;">
                <th style="text-align:left;padding:6px;">Type</th>
                <th style="text-align:left;padding:6px;">Normal Form</th>
                <th style="text-align:left;padding:6px;">What Happens</th>
                <th style="text-align:left;padding:6px;">Requires</th>
            </tr>
            <tr style="border-bottom:1px solid #1a1a40;">
                <td style="padding:6px;">Saddle-node</td>
                <td style="padding:6px;">\\(r + x^2\\)</td>
                <td style="padding:6px;">Two equilibria collide, annihilate</td>
                <td style="padding:6px;">Nothing special</td>
            </tr>
            <tr style="border-bottom:1px solid #1a1a40;">
                <td style="padding:6px;">Transcritical</td>
                <td style="padding:6px;">\\(rx - x^2\\)</td>
                <td style="padding:6px;">Exchange stability</td>
                <td style="padding:6px;">Persistent equilibrium</td>
            </tr>
            <tr style="border-bottom:1px solid #1a1a40;">
                <td style="padding:6px;">Pitchfork (super)</td>
                <td style="padding:6px;">\\(rx - x^3\\)</td>
                <td style="padding:6px;">Stable splits into two</td>
                <td style="padding:6px;">\\(x \\to -x\\) symmetry</td>
            </tr>
            <tr style="border-bottom:1px solid #1a1a40;">
                <td style="padding:6px;">Pitchfork (sub)</td>
                <td style="padding:6px;">\\(rx + x^3\\)</td>
                <td style="padding:6px;">Unstable pair collapses, jump</td>
                <td style="padding:6px;">\\(x \\to -x\\) symmetry</td>
            </tr>
            <tr>
                <td style="padding:6px;">Hopf</td>
                <td style="padding:6px;">\\(\\mu r - r^3\\) (polar)</td>
                <td style="padding:6px;">Spiral becomes limit cycle</td>
                <td style="padding:6px;">2D, complex eigenvalues</td>
            </tr>
        </table>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-hysteresis',
                    title: 'Hysteresis: Forward and Backward Sweeps',
                    description: 'Watch the system jump at different parameter values depending on whether \\(r\\) is increasing or decreasing. The model is \\(\\dot{x} = r + x - x^3\\) (subcritical fold + stabilization).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 190, scale: 60
                        });

                        var sweepDir = 1; // 1 = forward, -1 = backward
                        var rVal = -2;
                        var xState = -1.5; // track current state
                        var sweeping = false;
                        var sweepTimer = null;

                        VizEngine.createButton(controls, 'Sweep Forward', function() {
                            if (sweeping) return;
                            sweeping = true; sweepDir = 1;
                            rVal = -2; xState = findStable(rVal, xState);
                            sweepStep();
                        });
                        VizEngine.createButton(controls, 'Sweep Backward', function() {
                            if (sweeping) return;
                            sweeping = true; sweepDir = -1;
                            rVal = 2; xState = findStable(rVal, xState);
                            sweepStep();
                        });
                        VizEngine.createButton(controls, 'Reset', function() {
                            sweeping = false;
                            if (sweepTimer) clearTimeout(sweepTimer);
                            rVal = -2; xState = -1.5;
                            pathHistory = [];
                            draw();
                        });

                        var pathHistory = [];

                        function f(x, r) { return r + x - x * x * x; }

                        function findStable(r, xGuess) {
                            // Simple Euler relaxation
                            var x = xGuess;
                            for (var i = 0; i < 500; i++) {
                                var dx = f(x, r);
                                x += 0.01 * dx;
                                if (Math.abs(dx) < 1e-8) break;
                            }
                            return x;
                        }

                        function sweepStep() {
                            if (!sweeping) return;
                            rVal += sweepDir * 0.03;
                            if (rVal > 2.5 || rVal < -2.5) { sweeping = false; draw(); return; }

                            // Evolve state
                            for (var i = 0; i < 20; i++) {
                                var dx = f(xState, rVal);
                                xState += 0.01 * dx;
                                xState = Math.max(-2.5, Math.min(2.5, xState));
                            }
                            pathHistory.push([rVal, xState]);
                            if (pathHistory.length > 2000) pathHistory.shift();

                            draw();
                            sweepTimer = setTimeout(sweepStep, 30);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.drawGrid(1);
                            viz.drawAxes();

                            viz.drawText('r', 4, 0.3, viz.colors.text, 13, 'left');
                            viz.drawText('x*', 0.2, 2.8, viz.colors.text, 13, 'left');

                            // Draw the S-curve: r + x - x^3 = 0 => r = x^3 - x
                            var steps = 500;
                            // Stable upper branch
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= steps; i++) {
                                var xr = -2.5 + 5 * i / steps;
                                var rr = xr * xr * xr - xr;
                                var dfx = 1 - 3 * xr * xr; // f_x
                                if (dfx >= 0) { started = false; continue; }
                                var sp = viz.toScreen(rr, xr);
                                if (sp[0] < 0 || sp[0] > viz.width) { started = false; continue; }
                                if (!started) { ctx.moveTo(sp[0], sp[1]); started = true; }
                                else ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.stroke();

                            // Unstable middle branch
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            started = false;
                            for (var i = 0; i <= steps; i++) {
                                var xr = -2.5 + 5 * i / steps;
                                var rr = xr * xr * xr - xr;
                                var dfx = 1 - 3 * xr * xr;
                                if (dfx <= 0) { started = false; continue; }
                                var sp = viz.toScreen(rr, xr);
                                if (sp[0] < 0 || sp[0] > viz.width) { started = false; continue; }
                                if (!started) { ctx.moveTo(sp[0], sp[1]); started = true; }
                                else ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Path history
                            if (pathHistory.length > 1) {
                                ctx.strokeStyle = viz.colors.yellow + 'cc'; ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var j = 0; j < pathHistory.length; j++) {
                                    var sp = viz.toScreen(pathHistory[j][0], pathHistory[j][1]);
                                    if (j === 0) ctx.moveTo(sp[0], sp[1]);
                                    else ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();
                            }

                            // Current state
                            viz.drawPoint(rVal, xState, viz.colors.yellow, null, 6);

                            viz.screenText('Hysteresis Loop: \u1E8B = r + x - x\u00B3', viz.width / 2, 22, viz.colors.white, 14);
                            viz.screenText('r = ' + rVal.toFixed(2) + ', x = ' + xState.toFixed(2), viz.width / 2, viz.height - 15, viz.colors.yellow, 12);

                            // Fold point labels
                            // Folds at x = +/- 1/sqrt(3), r = x^3 - x
                            var xf = 1 / Math.sqrt(3);
                            var rf = xf * xf * xf - xf;
                            viz.drawPoint(rf, xf, viz.colors.orange, null, 4);
                            viz.drawPoint(-rf, -xf, viz.colors.orange, null, 4);
                            viz.drawText('fold', rf + 0.2, xf + 0.2, viz.colors.orange, 10, 'left');
                            viz.drawText('fold', -rf - 0.2, -xf - 0.2, viz.colors.orange, 10, 'right');
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the system \\(\\dot{x} = r + x - x^3\\), find the fold (saddle-node) bifurcation points. At what values of \\(r\\) do jumps occur in the forward and backward sweeps?',
                    hint: 'The equilibrium curve is \\(r = x^3 - x\\). Find the local extrema of this function of \\(x\\).',
                    solution: 'The equilibrium curve \\(r(x) = x^3 - x\\) has \\(r\'(x) = 3x^2 - 1 = 0\\) at \\(x = \\pm 1/\\sqrt{3}\\). The fold values are \\(r = \\pm 2/(3\\sqrt{3}) \\approx \\pm 0.385\\). Forward sweep: the system follows the lower stable branch until \\(r \\approx 0.385\\), then jumps up. Backward sweep: it follows the upper branch until \\(r \\approx -0.385\\), then jumps down. The hysteresis loop spans \\(-0.385 < r < 0.385\\).'
                },
                {
                    question: 'Explain why the saddle-node bifurcation is considered "structurally stable" but the transcritical and pitchfork are not. What happens to \\(\\dot{x} = rx - x^2\\) if we perturb it to \\(\\dot{x} = \\epsilon + rx - x^2\\)?',
                    hint: 'Try drawing the bifurcation diagram for the perturbed system. Does the crossing at the origin persist?',
                    solution: 'The perturbed system \\(\\dot{x} = \\epsilon + rx - x^2\\) no longer has \\(x = 0\\) as a universal equilibrium (\\(f(0,r) = \\epsilon \\neq 0\\)). The transcritical crossing breaks apart into a pair of saddle-node bifurcations. For small \\(\\epsilon > 0\\), the equilibria are approximately \\(x \\approx \\epsilon/r\\) (near origin, for \\(r \\neq 0\\)) and \\(x \\approx r\\). They no longer cross; instead, there is a gap near \\(r = 0\\) with two saddle-node folds. The transcritical bifurcation is structurally unstable because it requires the special condition \\(f(0,r) = 0\\) for all \\(r\\). The saddle-node requires no such symmetry, so it persists.'
                },
                {
                    question: 'The Euler buckling of a column under load \\(P\\) can be modeled as \\(\\dot{\\theta} = P\\sin\\theta - k\\theta\\) for small deflection angle \\(\\theta\\). What type of bifurcation occurs at \\(P = k\\)? Why is the symmetry \\(\\theta \\to -\\theta\\) essential?',
                    hint: 'For small \\(\\theta\\), expand \\(\\sin\\theta \\approx \\theta - \\theta^3/6\\). Note the odd symmetry.',
                    solution: 'Expanding: \\(\\dot{\\theta} \\approx (P - k)\\theta - P\\theta^3/6\\). This has the form \\(r\\theta - c\\theta^3\\) with \\(r = P - k\\) and \\(c = P/6 > 0\\). This is a supercritical pitchfork. At \\(P = k\\), the straight configuration \\(\\theta = 0\\) loses stability, and two buckled states \\(\\theta \\approx \\pm\\sqrt{6(P-k)/P}\\) appear. The symmetry \\(\\theta \\to -\\theta\\) is essential because the column can buckle equally to left or right, requiring the odd symmetry that produces a pitchfork rather than a transcritical bifurcation.'
                }
            ]
        }
    ]
});
