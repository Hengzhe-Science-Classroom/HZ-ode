window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch18',
    number: 18,
    title: 'Bifurcation Theory',
    subtitle: 'How qualitative behavior changes as parameters vary',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>When Qualitative Behavior Changes</h2>

<div class="env-block intuition">
    <div class="env-title">A Thought Experiment</div>
    <div class="env-body">
        <p>Imagine slowly heating a ferromagnet. For a long time nothing dramatic happens: the material stays magnetized and the equations describing it have a stable equilibrium. Then, at a critical temperature (the Curie point), everything changes. The magnetization vanishes abruptly, two stable directions become one, and the material is now a paramagnet.</p>
        <p>This is a bifurcation: a sudden, qualitative change in the number or stability of equilibria as a parameter (temperature) crosses a critical value. No amount of perturbation theory around the old solution would have predicted it.</p>
    </div>
</div>

<p>Throughout the previous chapters we studied fixed points and their stability for a given system. But real systems contain <strong>parameters</strong>: spring constants, population growth rates, control voltages, friction coefficients. As those parameters change, the qualitative picture can change abruptly.</p>

<h3>What Is a Bifurcation?</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Bifurcation)</div>
    <div class="env-body">
        <p>Let \\(\\dot{x} = f(x, r)\\) depend on a parameter \\(r\\). A <strong>bifurcation</strong> occurs at \\(r = r_c\\) if the number or stability type of equilibria (or limit cycles) changes qualitatively as \\(r\\) passes through \\(r_c\\). The value \\(r_c\\) is the <strong>bifurcation value</strong>.</p>
    </div>
</div>

<p>A necessary condition for a bifurcation at an equilibrium \\(x^*\\) when \\(r = r_c\\) is that the linearization fails: the Jacobian \\(f_x(x^*, r_c) = 0\\) (in 1D). When the derivative is zero, the usual stability argument breaks down and genuinely new phenomena can emerge.</p>

<h3>Why This Chapter Matters</h3>

<p>Bifurcation theory is the bridge between local stability analysis and global dynamics. It tells us:</p>
<ul>
    <li><strong>How many</strong> equilibria exist for each parameter value.</li>
    <li><strong>Which</strong> equilibria are stable or unstable.</li>
    <li><strong>How</strong> stability transfers when equilibria collide or are created.</li>
    <li><strong>When</strong> oscillations emerge spontaneously from an equilibrium (Hopf).</li>
</ul>

<p>We study four fundamental types of bifurcation in 1D: saddle-node, transcritical, pitchfork (supercritical and subcritical). Then we study the Hopf bifurcation in 2D, where a limit cycle is born. Throughout, the <strong>bifurcation diagram</strong> (a plot of equilibria versus parameter) is our central tool.</p>

<div class="env-block remark">
    <div class="env-title">Normal Forms</div>
    <div class="env-body">
        <p>Each bifurcation type has a <em>normal form</em>: the simplest equation that captures the essential behavior. Near a bifurcation point, any smooth system looks locally like its normal form after an appropriate coordinate change (the center manifold theorem). So understanding the normal forms gives us insight into an enormous class of systems.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Consider \\(\\dot{x} = r - x^2\\). Find all equilibria as a function of \\(r\\) and identify the bifurcation value.',
                    hint: 'Set \\(\\dot{x} = 0\\) and solve. Think about when the discriminant changes sign.',
                    solution: 'Equilibria satisfy \\(x^2 = r\\), so \\(x^* = \\pm\\sqrt{r}\\) when \\(r > 0\\), no equilibria when \\(r < 0\\), and a single equilibrium \\(x^* = 0\\) when \\(r = 0\\). The bifurcation value is \\(r_c = 0\\): for \\(r < 0\\) there are no fixed points; for \\(r > 0\\) there are two. This is a saddle-node bifurcation.'
                }
            ]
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
    <div class="env-title">The Key Picture</div>
    <div class="env-body">
        <p>Two equilibria approach each other, collide, and annihilate. Before the collision there are two fixed points (one stable, one unstable). At the bifurcation there is exactly one (a <em>half-stable</em> node). After the bifurcation there are none. The system has nowhere to go: solutions that were captured by the stable node must now escape to infinity.</p>
    </div>
</div>

<h3>Normal Form</h3>

<p>The prototypical saddle-node bifurcation is:</p>
\\[\\dot{x} = r + x^2.\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 18.1 (Saddle-Node Bifurcation)</div>
    <div class="env-body">
        <p>For \\(\\dot{x} = r + x^2\\):</p>
        <ul>
            <li>\\(r < 0\\): two fixed points \\(x^* = \\pm\\sqrt{-r}\\). The negative one is stable (\\(f'(x^*) < 0\\)), the positive one is unstable.</li>
            <li>\\(r = 0\\): one half-stable fixed point \\(x^* = 0\\).</li>
            <li>\\(r > 0\\): no fixed points; all solutions blow up in finite time.</li>
        </ul>
        <p>The bifurcation occurs at \\(r_c = 0\\).</p>
    </div>
</div>

<p>To verify stability: \\(f(x) = r + x^2\\) gives \\(f'(x) = 2x\\). At \\(x^* = -\\sqrt{-r}\\), \\(f'(x^*) = -2\\sqrt{-r} < 0\\) (stable). At \\(x^* = +\\sqrt{-r}\\), \\(f'(x^*) = +2\\sqrt{-r} > 0\\) (unstable).</p>

<h3>The Bifurcation Diagram</h3>

<p>The bifurcation diagram plots \\(x^*\\) (vertical) versus \\(r\\) (horizontal). For the saddle-node:</p>
<ul>
    <li>The lower branch (stable) is drawn solid.</li>
    <li>The upper branch (unstable) is drawn dashed.</li>
    <li>The two branches meet at the parabola tip \\((r, x^*) = (0, 0)\\).</li>
</ul>

<div class="env-block example">
    <div class="env-title">Example: Overdamped Pendulum with Torque</div>
    <div class="env-body">
        <p>An overdamped pendulum driven by a constant torque \\(\\Gamma\\) satisfies \\(\\dot{\\theta} = \\Gamma - \\sin\\theta\\). Fixed points satisfy \\(\\sin\\theta^* = \\Gamma\\). For \\(|\\Gamma| < 1\\) there are two fixed points; at \\(|\\Gamma| = 1\\) they collide in a saddle-node bifurcation; for \\(|\\Gamma| > 1\\) no equilibrium exists and the pendulum spins forever.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-saddle-node"></div>

<h3>General Conditions</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 18.2 (Saddle-Node Conditions)</div>
    <div class="env-body">
        <p>A smooth system \\(\\dot{x} = f(x, r)\\) undergoes a saddle-node bifurcation at \\((x_0, r_0)\\) if:</p>
        <ol>
            <li>\\(f(x_0, r_0) = 0\\) (equilibrium exists).</li>
            <li>\\(f_x(x_0, r_0) = 0\\) (non-hyperbolicity).</li>
            <li>\\(f_{xx}(x_0, r_0) \\neq 0\\) (quadratic tangency).</li>
            <li>\\(f_r(x_0, r_0) \\neq 0\\) (parameter moves the curve).</li>
        </ol>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-saddle-node',
                    title: 'Saddle-Node Bifurcation: x\u0307 = r + x\u00b2',
                    description: 'Drag the slider to change r. Watch the two fixed points (filled = stable, open = unstable) approach, collide at r = 0, and vanish. The arrows on the phase line show the direction of flow.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 280, originY: 170, scale: 55
                        });

                        var r = -1.0;
                        var slider = VizEngine.createSlider(controls, 'r', -2, 1, r, 0.05, function(v) {
                            r = v; draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;

                            // Label axes
                            viz.screenText('x', viz.width - 12, viz.originY - 8, viz.colors.text, 12);
                            viz.screenText('x\u0307', viz.originX + 8, 12, viz.colors.text, 12);
                            viz.screenText('f(x) = ' + r.toFixed(2) + ' + x\u00b2', viz.width / 2, 18, viz.colors.white, 13);

                            // Draw f(x) = r + x^2
                            viz.drawFunction(function(x) { return r + x * x; }, -3, 3, viz.colors.blue, 2.5);

                            // Fixed points
                            if (r < 0) {
                                var xStable = -Math.sqrt(-r);
                                var xUnstable = Math.sqrt(-r);

                                // Stable (filled)
                                viz.drawPoint(xStable, 0, viz.colors.green, null, 7);
                                viz.drawText('stable', xStable, -0.45, viz.colors.green, 11);

                                // Unstable (open circle)
                                var [ux, uy] = viz.toScreen(xUnstable, 0);
                                ctx.beginPath(); ctx.arc(ux, uy, 7, 0, Math.PI * 2);
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2; ctx.stroke();
                                ctx.fillStyle = viz.colors.bg; ctx.fill();
                                viz.drawText('unstable', xUnstable, -0.45, viz.colors.red, 11);

                                // Flow arrows on x-axis
                                var arrowPositions = [-2.5, -1.5, (xStable + xUnstable) / 2, xUnstable + 0.5, 2.0];
                                arrowPositions.forEach(function(ax) {
                                    if (Math.abs(ax - xStable) < 0.2 || Math.abs(ax - xUnstable) < 0.2) return;
                                    var fval = r + ax * ax;
                                    var dir = fval > 0 ? 0.3 : -0.3;
                                    viz.drawVector(ax, 0, ax + dir, 0, viz.colors.teal, null, 1.5);
                                });

                            } else if (r === 0 || Math.abs(r) < 0.01) {
                                // Half-stable
                                var [hx, hy] = viz.toScreen(0, 0);
                                ctx.beginPath(); ctx.arc(hx, hy, 7, 0, Math.PI * 2);
                                ctx.strokeStyle = viz.colors.yellow; ctx.lineWidth = 2; ctx.stroke();
                                // half filled
                                ctx.save(); ctx.clip();
                                ctx.fillStyle = viz.colors.yellow;
                                ctx.beginPath(); ctx.arc(hx, hy, 7, Math.PI / 2, 3 * Math.PI / 2); ctx.fill();
                                ctx.restore();
                                viz.drawText('half-stable', 0, -0.45, viz.colors.yellow, 11);
                                viz.drawText('(r = 0)', 0, -0.75, viz.colors.yellow, 10);
                            } else {
                                // r > 0: no fixed points
                                viz.screenText('No fixed points \u2014 all solutions escape', viz.width / 2, viz.height - 20, viz.colors.orange, 12);
                                // Show arrows (all pointing right since r + x^2 > 0 everywhere)
                                [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].forEach(function(ax) {
                                    viz.drawVector(ax, 0, ax + 0.3, 0, viz.colors.teal, null, 1.5);
                                });
                            }

                            // x-axis label
                            viz.drawText('x\u2081*', -1.5, 0.25, viz.colors.text, 10);
                            viz.drawText('x\u2082*', 1.5, 0.25, viz.colors.text, 10);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(\\dot{x} = r - x^2\\) (note the sign change), sketch the bifurcation diagram. Which branch is stable?',
                    hint: 'Fixed points satisfy \\(x^2 = r\\). Compute \\(f\'(x^*) = -2x^*\\) to determine stability.',
                    solution: 'Fixed points: \\(x^* = \\pm\\sqrt{r}\\) for \\(r > 0\\), none for \\(r < 0\\). At \\(x^* = +\\sqrt{r}\\): \\(f\'= -2\\sqrt{r} < 0\\) (stable). At \\(x^* = -\\sqrt{r}\\): \\(f\' = 2\\sqrt{r} > 0\\) (unstable). The bifurcation diagram is the same parabola as in the notes but opening to the right, and now the upper branch is stable and the lower branch unstable.'
                },
                {
                    question: 'Show that \\(\\dot{x} = r - x - e^{-x}\\) has a saddle-node bifurcation. Find the bifurcation point \\((x_c, r_c)\\).',
                    hint: 'Simultaneously solve \\(f = 0\\) and \\(f_x = 0\\).',
                    solution: '\\(f_x = -1 + e^{-x} = 0 \\Rightarrow e^{-x} = 1 \\Rightarrow x_c = 0\\). Then \\(f(0,r_c) = r_c - 0 - 1 = 0 \\Rightarrow r_c = 1\\). Check: \\(f_{xx}(0,1) = -e^{0} = -1 \\neq 0\\) and \\(f_r(0,1) = 1 \\neq 0\\), confirming a saddle-node at \\((x_c, r_c) = (0, 1)\\).'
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
    <div class="env-title">Stability Swap</div>
    <div class="env-body">
        <p>Unlike the saddle-node, in a transcritical bifurcation two equilibria always exist (one on each side of the bifurcation). But at the critical parameter they coincide, and they swap stability: the stable one becomes unstable and vice versa. Think of two cars approaching on the same road, passing through each other, and each continuing in its original direction but with the roles of "driver" and "passenger" exchanged.</p>
    </div>
</div>

<h3>Normal Form</h3>

\\[\\dot{x} = rx - x^2.\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 18.3 (Transcritical Bifurcation)</div>
    <div class="env-body">
        <p>For \\(\\dot{x} = rx - x^2 = x(r - x)\\), there are always two fixed points: \\(x_1^* = 0\\) and \\(x_2^* = r\\).</p>
        <ul>
            <li>\\(r < 0\\): \\(x^* = 0\\) is stable; \\(x^* = r < 0\\) is unstable.</li>
            <li>\\(r = 0\\): both coincide at 0 (half-stable).</li>
            <li>\\(r > 0\\): \\(x^* = 0\\) is unstable; \\(x^* = r > 0\\) is stable.</li>
        </ul>
        <p>Stability has been exchanged: the two branches cross and swap at \\(r_c = 0\\).</p>
    </div>
</div>

<p>Stability check: \\(f(x) = rx - x^2\\) gives \\(f'(x) = r - 2x\\). At \\(x^* = 0\\): \\(f'(0) = r\\). At \\(x^* = r\\): \\(f'(r) = r - 2r = -r\\). So the signs are opposite for any \\(r \\neq 0\\), confirming the swap.</p>

<div class="env-block example">
    <div class="env-title">Example: Logistic Growth</div>
    <div class="env-body">
        <p>The logistic equation \\(\\dot{N} = rN(1 - N/K)\\) has fixed points \\(N^* = 0\\) (extinction) and \\(N^* = K\\) (carrying capacity). The parameter \\(r\\) does not change qualitative structure here, but if we instead let \\(\\dot{N} = rN - N^2/K\\), the system undergoes a transcritical bifurcation as \\(r\\) passes through 0. For \\(r < 0\\) the population always goes extinct; for \\(r > 0\\) the nonzero equilibrium is stable.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-transcritical"></div>

<h3>General Conditions</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 18.4 (Transcritical Conditions)</div>
    <div class="env-body">
        <p>A system \\(\\dot{x} = f(x,r)\\) with a fixed point at \\(x^* = 0\\) for all \\(r\\) undergoes a transcritical bifurcation at \\(r = r_0\\) if:</p>
        <ol>
            <li>\\(f_x(0, r_0) = 0\\).</li>
            <li>\\(f_{rx}(0, r_0) \\neq 0\\) (the eigenvalue crosses zero at nonzero speed).</li>
            <li>\\(f_{xx}(0, r_0) \\neq 0\\).</li>
        </ol>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-transcritical',
                    title: 'Transcritical Bifurcation: x\u0307 = rx \u2212 x\u00b2',
                    description: 'Move the slider to watch stability exchange at r = 0. The equilibrium at x* = 0 is solid (stable) for r < 0 and open (unstable) for r > 0. The equilibrium at x* = r does the opposite.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 280, originY: 170, scale: 55
                        });

                        var r = -1.0;
                        VizEngine.createSlider(controls, 'r', -2, 2, r, 0.05, function(v) {
                            r = v; draw();
                        });

                        function drawEquil(x, stable) {
                            var ctx = viz.ctx;
                            var [sx, sy] = viz.toScreen(x, 0);
                            if (stable) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.beginPath(); ctx.arc(sx, sy, 7, 0, Math.PI * 2); ctx.fill();
                            } else {
                                ctx.beginPath(); ctx.arc(sx, sy, 7, 0, Math.PI * 2);
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2; ctx.stroke();
                                ctx.fillStyle = viz.colors.bg; ctx.fill();
                            }
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            viz.screenText('f(x) = ' + r.toFixed(2) + 'x \u2212 x\u00b2', viz.width / 2, 18, viz.colors.white, 13);
                            viz.screenText('x', viz.width - 12, viz.originY - 8, viz.colors.text, 12);
                            viz.screenText('x\u0307', viz.originX + 8, 12, viz.colors.text, 12);

                            // Draw f(x)
                            viz.drawFunction(function(x) { return r * x - x * x; }, -2.5, 3.5, viz.colors.blue, 2.5);

                            // x* = 0: stable if r < 0
                            var zero_stable = (r < 0);
                            // x* = r: stable if r > 0
                            var r_stable = (r > 0);

                            if (Math.abs(r) < 0.02) {
                                // At bifurcation: half-stable at 0
                                var ctx = viz.ctx;
                                var [hx, hy] = viz.toScreen(0, 0);
                                ctx.beginPath(); ctx.arc(hx, hy, 7, 0, Math.PI * 2);
                                ctx.strokeStyle = viz.colors.yellow; ctx.lineWidth = 2.5; ctx.stroke();
                                ctx.fillStyle = viz.colors.bg; ctx.fill();
                                viz.drawText('r \u2248 0: bifurcation', 0, -0.5, viz.colors.yellow, 11);
                            } else {
                                drawEquil(0, zero_stable);
                                drawEquil(r, r_stable);

                                var lbl0 = zero_stable ? 'stable' : 'unstable';
                                var lblr = r_stable ? 'stable' : 'unstable';
                                var col0 = zero_stable ? viz.colors.green : viz.colors.red;
                                var colr = r_stable ? viz.colors.green : viz.colors.red;

                                viz.drawText('x*=0 (' + lbl0 + ')', 0, -0.5, col0, 10);
                                viz.drawText('x*=r (' + lblr + ')', r, 0.4, colr, 10);
                            }

                            // Flow arrows
                            var testPoints = [-2.0, -0.8, 0.5 * r, r * 1.5, 2.5];
                            testPoints.forEach(function(ax) {
                                var skip = Math.abs(ax) < 0.25 || (r !== 0 && Math.abs(ax - r) < 0.25);
                                if (skip) return;
                                var fval = r * ax - ax * ax;
                                var dir = fval > 0 ? 0.3 : -0.3;
                                viz.drawVector(ax, 0, ax + dir, 0, viz.colors.teal, null, 1.5);
                            });
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(\\dot{x} = x(r - x)\\), draw the bifurcation diagram showing both branches \\(x^* = 0\\) and \\(x^* = r\\). Use solid lines for stable branches and dashed for unstable.',
                    hint: 'Recall that stability of \\(x^*=0\\) switches at \\(r=0\\) and stability of \\(x^*=r\\) also switches at \\(r=0\\).',
                    solution: 'The diagram has two lines in the \\((r, x^*)\\) plane: the horizontal line \\(x^*=0\\) (solid for \\(r<0\\), dashed for \\(r>0\\)) and the diagonal line \\(x^*=r\\) (dashed for \\(r<0\\), solid for \\(r>0\\)). They cross at the origin, which is the bifurcation point. Stability swaps at the crossing.'
                },
                {
                    question: 'The equation \\(\\dot{N} = N(1 - N) - hN\\) models a harvested population. Show that this is transcritical in \\(h\\) and find the bifurcation value.',
                    hint: 'Rewrite as \\(\\dot{N} = N(1 - h - N)\\). Fixed points are \\(N^* = 0\\) and \\(N^* = 1 - h\\).',
                    solution: 'Fixed points: \\(N^*=0\\) (always exists) and \\(N^*=1-h\\). At \\(h=1\\) they coincide at 0. Stability: \\(f\'(N)=(1-h)-2N\\). At \\(N^*=0\\): eigenvalue \\(1-h\\). At \\(N^*=1-h\\): eigenvalue \\(-(1-h)\\). These have opposite signs for \\(h\\neq1\\) and both zero at \\(h=1\\): transcritical bifurcation at \\(h_c=1\\).'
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
        <p>Push down on the top of a thin elastic rod standing vertically. For small loads nothing dramatic happens; the rod stays straight (one stable equilibrium at \\(x=0\\)). Beyond the Euler buckling load, the straight position becomes <em>unstable</em>, and two new stable equilibria appear: the rod buckles left or right. The symmetry \\(x \\to -x\\) of the system is "broken" in each individual state, even though the equations respect it. This is the essence of the pitchfork bifurcation.</p>
    </div>
</div>

<h3>Supercritical Pitchfork</h3>

<p>Normal form: \\(\\dot{x} = rx - x^3\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 18.5 (Supercritical Pitchfork)</div>
    <div class="env-body">
        <p>For \\(\\dot{x} = rx - x^3\\):</p>
        <ul>
            <li>\\(r \\leq 0\\): one fixed point \\(x^* = 0\\), which is stable for \\(r < 0\\) and half-stable at \\(r = 0\\).</li>
            <li>\\(r > 0\\): three fixed points. \\(x^* = 0\\) is <em>unstable</em>; \\(x^* = \\pm\\sqrt{r}\\) are stable.</li>
        </ul>
        <p>The bifurcation is <strong>supercritical</strong> ("soft"): the new branches are stable, so the transition is gradual and safe.</p>
    </div>
</div>

<p>Verification: \\(f'(x) = r - 3x^2\\). At \\(x^*=0\\): \\(f'(0)=r\\) (stable iff \\(r<0\\)). At \\(x^*=\\pm\\sqrt{r}\\): \\(f'(\\pm\\sqrt{r})=r-3r=-2r<0\\) (always stable for \\(r>0\\)).</p>

<h3>Subcritical Pitchfork</h3>

<p>Normal form: \\(\\dot{x} = rx + x^3\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 18.6 (Subcritical Pitchfork)</div>
    <div class="env-body">
        <p>For \\(\\dot{x} = rx + x^3\\):</p>
        <ul>
            <li>\\(r < 0\\): three fixed points. \\(x^* = 0\\) is stable; \\(x^* = \\pm\\sqrt{-r}\\) are <em>unstable</em>.</li>
            <li>\\(r = 0\\): one fixed point \\(x^*=0\\), half-stable.</li>
            <li>\\(r > 0\\): one fixed point \\(x^*=0\\), now <em>unstable</em>; no stable equilibrium nearby.</li>
        </ul>
        <p>The bifurcation is <strong>subcritical</strong> ("hard"): the unstable branches exist below \\(r=0\\), and the transition at \\(r=0\\) is abrupt (the solution jumps to infinity or a distant attractor).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Subcritical = Dangerous</div>
    <div class="env-body">
        <p>In the subcritical case, even for \\(r < 0\\) (where \\(x^*=0\\) is locally stable), a large perturbation can push the state outside the basin of attraction bounded by the unstable equilibria \\(\\pm\\sqrt{-r}\\), causing the system to escape catastrophically. Engineers call this <em>snap-through buckling</em>.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-pitchfork-super"></div>
<div class="viz-placeholder" data-viz="viz-pitchfork-sub"></div>
`,
            visualizations: [
                {
                    id: 'viz-pitchfork-super',
                    title: 'Supercritical Pitchfork: x\u0307 = rx \u2212 x\u00b3',
                    description: 'Increase r past 0: the stable origin loses stability and two new stable branches bifurcate symmetrically. A "safe" bifurcation.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 280, originY: 170, scale: 55
                        });
                        var r = -1.0;
                        VizEngine.createSlider(controls, 'r', -2, 2, r, 0.05, function(v) { r = v; draw(); });

                        function drawFP(x, stable) {
                            var [sx, sy] = viz.toScreen(x, 0);
                            var ctx = viz.ctx;
                            if (stable) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.beginPath(); ctx.arc(sx, sy, 7, 0, Math.PI * 2); ctx.fill();
                            } else {
                                ctx.beginPath(); ctx.arc(sx, sy, 7, 0, Math.PI * 2);
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2; ctx.stroke();
                                ctx.fillStyle = viz.colors.bg; ctx.fill();
                            }
                        }

                        function draw() {
                            viz.clear(); viz.drawGrid(1); viz.drawAxes();
                            viz.screenText('f(x) = ' + r.toFixed(2) + 'x \u2212 x\u00b3  (supercritical)', viz.width / 2, 16, viz.colors.white, 13);

                            viz.drawFunction(function(x) { return r * x - x * x * x; }, -2.5, 2.5, viz.colors.blue, 2.5);

                            if (r < 0) {
                                drawFP(0, true);
                                viz.drawText('x*=0 (stable)', 0, -0.5, viz.colors.green, 10);
                            } else if (r > 0) {
                                var sq = Math.sqrt(r);
                                drawFP(0, false);
                                drawFP(sq, true);
                                drawFP(-sq, true);
                                viz.drawText('unstable', 0, 0.4, viz.colors.red, 10);
                                viz.drawText('+\u221ar', sq, -0.5, viz.colors.green, 10);
                                viz.drawText('-\u221ar', -sq, -0.5, viz.colors.green, 10);
                            } else {
                                drawFP(0, false);
                                viz.drawText('r=0: half-stable', 0, -0.5, viz.colors.yellow, 10);
                            }

                            // Flow arrows
                            [-2.2, -1.2, -0.4, 0.4, 1.2, 2.2].forEach(function(ax) {
                                var fval = r * ax - ax * ax * ax;
                                var dir = fval > 0 ? 0.28 : -0.28;
                                viz.drawVector(ax, 0, ax + dir, 0, viz.colors.teal, null, 1.5);
                            });
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-pitchfork-sub',
                    title: 'Subcritical Pitchfork: x\u0307 = rx + x\u00b3',
                    description: 'For r < 0 the origin is stable but surrounded by unstable barriers at \u00b1\u221a(\u2212r). When r crosses 0 the origin becomes unstable and there are no nearby attractors: the system jumps catastrophically. This is a "dangerous" bifurcation.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 280, originY: 170, scale: 55
                        });
                        var r = -1.0;
                        VizEngine.createSlider(controls, 'r', -2, 0.5, r, 0.05, function(v) { r = v; draw(); });

                        function drawFP(x, stable) {
                            var [sx, sy] = viz.toScreen(x, 0);
                            var ctx = viz.ctx;
                            if (stable) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.beginPath(); ctx.arc(sx, sy, 7, 0, Math.PI * 2); ctx.fill();
                            } else {
                                ctx.beginPath(); ctx.arc(sx, sy, 7, 0, Math.PI * 2);
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2; ctx.stroke();
                                ctx.fillStyle = viz.colors.bg; ctx.fill();
                            }
                        }

                        function draw() {
                            viz.clear(); viz.drawGrid(1); viz.drawAxes();
                            viz.screenText('f(x) = ' + r.toFixed(2) + 'x + x\u00b3  (subcritical)', viz.width / 2, 16, viz.colors.white, 13);

                            viz.drawFunction(function(x) { return r * x + x * x * x; }, -2.2, 2.2, viz.colors.orange, 2.5);

                            if (r < 0) {
                                var sq = Math.sqrt(-r);
                                drawFP(0, true);
                                drawFP(sq, false);
                                drawFP(-sq, false);
                                viz.drawText('stable', 0, 0.4, viz.colors.green, 10);
                                viz.drawText('unstable', sq, -0.5, viz.colors.red, 10);
                                viz.drawText('unstable', -sq, -0.5, viz.colors.red, 10);
                                viz.screenText('\u26a0 Large perturbations escape past \u00b1\u221a(\u2212r)', viz.width / 2, viz.height - 18, viz.colors.orange, 11);
                            } else if (r > 0) {
                                drawFP(0, false);
                                viz.drawText('unstable', 0, 0.4, viz.colors.red, 10);
                                viz.screenText('\u26a0 No nearby stable equilibrium \u2014 escape!', viz.width / 2, viz.height - 18, viz.colors.red, 12);
                            } else {
                                drawFP(0, false);
                                viz.drawText('r=0', 0, -0.5, viz.colors.yellow, 10);
                            }

                            [-2.0, -1.3, -0.5, 0.5, 1.3, 2.0].forEach(function(ax) {
                                var fval = r * ax + ax * ax * ax;
                                if (!isFinite(fval)) return;
                                var dir = fval > 0 ? 0.28 : -0.28;
                                viz.drawVector(ax, 0, ax + dir, 0, viz.colors.teal, null, 1.5);
                            });
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the supercritical pitchfork \\(\\dot{x} = rx - x^3\\), verify that the two new equilibria \\(x^* = \\pm\\sqrt{r}\\) born at \\(r=0\\) are indeed stable by computing \\(f\'(x^*)\\).',
                    hint: '\\(f\'(x) = r - 3x^2\\). Substitute \\(x^* = \\sqrt{r}\\).',
                    solution: '\\(f\'(\\sqrt{r}) = r - 3r = -2r\\). For \\(r > 0\\), this is negative, confirming stability. By symmetry \\(f\'(-\\sqrt{r}) = -2r < 0\\) as well. Both new branches are stable immediately after the bifurcation.'
                },
                {
                    question: 'An imperfect pitchfork: \\(\\dot{x} = h + rx - x^3\\) where \\(h\\) is a small imperfection that breaks the \\(x \\to -x\\) symmetry. What happens to the pitchfork diagram when \\(h \\neq 0\\)?',
                    hint: 'The equation \\(h + rx - x^3 = 0\\) is a cubic in \\(x\\). Think about how many real roots a cubic has.',
                    solution: 'When \\(h \\neq 0\\), the symmetry is broken. For \\(h > 0\\): one branch shifts up and one shifts down. The perfect bifurcation at \\(r=0\\) is destroyed; instead one branch is always present and the other pair of branches appears in a saddle-node bifurcation at some \\(r = r_s(h) > 0\\). This is called an "imperfect bifurcation" and is typical in applications where exact symmetry is rare.'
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
    <div class="env-title">Birth of Oscillation</div>
    <div class="env-body">
        <p>In the 1D bifurcations above, the only thing that can happen at a bifurcation is equilibria being created or destroyed. In 2D, something richer is possible: as a parameter varies, a stable equilibrium can lose stability and give birth to a <em>limit cycle</em>. Tiny oscillations grow from nothing; a steady state spontaneously becomes periodic. This is the Hopf bifurcation, and it underlies heartbeats, laser dynamics, chemical oscillations, and predator-prey cycles.</p>
    </div>
</div>

<h3>Setup</h3>

<p>Consider a 2D system with an equilibrium at the origin. The Jacobian at the origin has eigenvalues \\(\\lambda(\\mu) = \\alpha(\\mu) \\pm i\\omega(\\mu)\\) where \\(\\mu\\) is the bifurcation parameter. When \\(\\alpha(\\mu) < 0\\) the origin is a stable spiral; when \\(\\alpha(\\mu) > 0\\) it is an unstable spiral.</p>

<h3>Prototype System</h3>

<p>In polar coordinates \\((r, \\theta)\\), the normal form of the supercritical Hopf bifurcation is:</p>
\\[\\dot{r} = \\mu r - r^3, \\qquad \\dot{\\theta} = \\omega.\\]

<p>This is just the 1D supercritical pitchfork equation for \\(r\\)! The bifurcation for \\(r\\) is:</p>
<ul>
    <li>\\(\\mu < 0\\): \\(r^* = 0\\) stable (spiral sink).</li>
    <li>\\(\\mu > 0\\): \\(r^* = 0\\) unstable, and a stable limit cycle at \\(r^* = \\sqrt{\\mu}\\) is born.</li>
</ul>

<div class="env-block theorem">
    <div class="env-title">Theorem 18.7 (Hopf Bifurcation Theorem)</div>
    <div class="env-body">
        <p>Suppose \\(\\dot{\\mathbf{x}} = f(\\mathbf{x}, \\mu)\\) has an equilibrium at the origin for all \\(\\mu\\), and the Jacobian \\(J(\\mu)\\) has eigenvalues \\(\\alpha(\\mu) \\pm i\\omega(\\mu)\\) with \\(\\omega(0) \\neq 0\\) and \\(\\alpha'(0) \\neq 0\\) (the eigenvalues cross the imaginary axis at nonzero speed). Then at \\(\\mu = 0\\) a family of periodic orbits bifurcates from the equilibrium.</p>
        <ul>
            <li><strong>Supercritical</strong>: the limit cycles are stable and exist for \\(\\mu > 0\\). Amplitude \\(\\sim \\sqrt{\\mu}\\).</li>
            <li><strong>Subcritical</strong>: the limit cycles are unstable and exist for \\(\\mu < 0\\).</li>
        </ul>
    </div>
</div>

<h3>Cartesian Normal Form</h3>

<p>In Cartesian coordinates the normal form is:</p>
\\[\\dot{x} = \\mu x - \\omega y - x(x^2 + y^2), \\qquad \\dot{y} = \\omega x + \\mu y - y(x^2 + y^2).\\]

<p>Converting: \\(\\dot{r} = \\mu r - r^3\\) and \\(\\dot{\\theta} = \\omega\\), which is exactly the polar form above.</p>

<div class="env-block example">
    <div class="env-title">Example: Van der Pol Oscillator Near Rest</div>
    <div class="env-body">
        <p>The van der Pol oscillator \\(\\ddot{x} - \\varepsilon(1 - x^2)\\dot{x} + x = 0\\) has an unstable equilibrium at the origin for \\(\\varepsilon > 0\\) (all eigenvalues have positive real part), so it generates a limit cycle. As \\(\\varepsilon \\to 0^+\\) from below, the cycle shrinks and the system undergoes a Hopf bifurcation at \\(\\varepsilon = 0\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-hopf"></div>
`,
            visualizations: [
                {
                    id: 'viz-hopf',
                    title: 'Hopf Bifurcation: spiral sink \u2192 limit cycle',
                    description: 'The 2D system r\u0307 = \u03bcr \u2212 r\u00b3, \u03b8\u0307 = \u03c9 in polar form. For \u03bc < 0 the origin is a stable spiral. As \u03bc crosses 0 a limit cycle of radius \u221a\u03bc is born. Watch multiple trajectories evolve.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 280, originY: 200, scale: 80
                        });

                        var mu = -0.5;
                        var omega = 1.5;
                        var trails = [];
                        var NTRAILS = 6;
                        var t = 0;

                        VizEngine.createSlider(controls, '\u03bc', -1.5, 1.5, mu, 0.05, function(v) {
                            mu = v;
                            initTrails();
                        });

                        function initTrails() {
                            trails = [];
                            t = 0;
                            for (var i = 0; i < NTRAILS; i++) {
                                var angle = (i / NTRAILS) * 2 * Math.PI;
                                var rad = 0.3 + (i % 3) * 0.6;
                                trails.push({
                                    x: rad * Math.cos(angle),
                                    y: rad * Math.sin(angle),
                                    history: [],
                                    color: [viz.colors.blue, viz.colors.teal, viz.colors.orange,
                                            viz.colors.purple, viz.colors.green, viz.colors.pink][i % 6]
                                });
                            }
                        }

                        function step(tr, dt) {
                            var x = tr.x, y = tr.y;
                            var r2 = x * x + y * y;
                            var dx = mu * x - omega * y - x * r2;
                            var dy = omega * x + mu * y - y * r2;
                            tr.x += dx * dt;
                            tr.y += dy * dt;
                            tr.history.push([tr.x, tr.y]);
                            if (tr.history.length > 300) tr.history.shift();
                        }

                        initTrails();

                        viz.animate(function(ts) {
                            t += 0.016;
                            var DT = 0.03;
                            for (var s = 0; s < 3; s++) {
                                trails.forEach(function(tr) { step(tr, DT); });
                            }

                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var title = '\u03bc = ' + mu.toFixed(2) + (mu < 0 ? '  (stable spiral)' : mu > 0 ? '  (limit cycle, r = \u221a\u03bc = ' + Math.sqrt(mu).toFixed(2) + ')' : '  (bifurcation)');
                            viz.screenText(title, viz.width / 2, 16, viz.colors.white, 12);

                            // Draw limit cycle if mu > 0
                            if (mu > 0) {
                                var R = Math.sqrt(mu);
                                viz.drawCircle(0, 0, R, null, viz.colors.yellow + '88', 2);
                                ctx.setLineDash([6, 4]);
                                viz.drawCircle(0, 0, R, null, viz.colors.yellow, 1.5);
                                ctx.setLineDash([]);
                            }

                            // Draw trails
                            trails.forEach(function(tr) {
                                if (tr.history.length < 2) return;
                                ctx.strokeStyle = tr.color + 'aa';
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                tr.history.forEach(function(pt, i) {
                                    var [sx, sy] = viz.toScreen(pt[0], pt[1]);
                                    i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                                });
                                ctx.stroke();

                                // Current position
                                var [cx2, cy2] = viz.toScreen(tr.x, tr.y);
                                ctx.fillStyle = tr.color;
                                ctx.beginPath(); ctx.arc(cx2, cy2, 4, 0, Math.PI * 2); ctx.fill();
                            });

                            // Origin marker
                            if (mu < 0) {
                                viz.drawPoint(0, 0, viz.colors.green, null, 5);
                            } else if (mu > 0) {
                                var [ox, oy] = viz.toScreen(0, 0);
                                ctx.beginPath(); ctx.arc(ox, oy, 5, 0, Math.PI * 2);
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2; ctx.stroke();
                                ctx.fillStyle = viz.colors.bg; ctx.fill();
                            }
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the normal form \\(\\dot{r} = \\mu r - r^3\\), find the amplitude of the limit cycle as a function of \\(\\mu\\) and determine its stability.',
                    hint: 'Set \\(\\dot{r} = 0\\) with \\(r > 0\\).',
                    solution: '\\(r(\\mu r - r^3) = 0\\) gives \\(r = 0\\) or \\(r = \\sqrt{\\mu}\\) (for \\(\\mu > 0\\)). For the limit cycle \\(r^* = \\sqrt{\\mu}\\): \\(\\frac{d\\dot{r}}{dr}\\big|_{r^*} = \\mu - 3r^{*2} = \\mu - 3\\mu = -2\\mu < 0\\) for \\(\\mu > 0\\). The limit cycle is stable (attracting). Its amplitude grows as \\(\\sqrt{\\mu}\\), which is the hallmark of a supercritical Hopf bifurcation.'
                },
                {
                    question: 'Consider the system \\(\\dot{x} = \\mu x - y - x(x^2+y^2)\\), \\(\\dot{y} = x + \\mu y - y(x^2+y^2)\\). Convert to polar coordinates and confirm it undergoes a supercritical Hopf bifurcation at \\(\\mu = 0\\).',
                    hint: 'Use \\(r\\dot{r} = x\\dot{x} + y\\dot{y}\\) and \\(\\dot{\\theta} = (x\\dot{y} - y\\dot{x})/r^2\\).',
                    solution: '\\(r\\dot{r} = x(\\mu x - y - xr^2) + y(x + \\mu y - yr^2) = \\mu(x^2+y^2) - r^4 = \\mu r^2 - r^4\\). So \\(\\dot{r} = \\mu r - r^3\\). Similarly \\(x\\dot{y} - y\\dot{x} = x(x + \\mu y - yr^2) - y(\\mu x - y - xr^2) = x^2 + y^2 = r^2\\), giving \\(\\dot{\\theta} = 1\\). This is exactly the supercritical Hopf normal form with \\(\\omega=1\\).'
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
    <div class="env-title">The Global Portrait</div>
    <div class="env-body">
        <p>A bifurcation diagram is a map of the parameter space. The horizontal axis is the parameter \\(r\\); the vertical axis is the equilibrium value \\(x^*\\). Each point on the diagram represents an equilibrium at that parameter value. Solid curves = stable; dashed curves = unstable. At a bifurcation value, solid and dashed curves meet or cross. The diagram is a compact summary of the entire dynamics as \\(r\\) varies.</p>
    </div>
</div>

<h3>How to Construct a Bifurcation Diagram</h3>

<ol>
    <li><strong>Find equilibria</strong>: solve \\(f(x, r) = 0\\) for \\(x\\) as a function of \\(r\\).</li>
    <li><strong>Classify stability</strong>: compute \\(f_x(x^*, r)\\); negative = stable (solid), positive = unstable (dashed).</li>
    <li><strong>Find bifurcation points</strong>: where \\(f = 0\\) and \\(f_x = 0\\) simultaneously.</li>
    <li><strong>Track branches</strong>: follow each solution curve through the parameter space.</li>
</ol>

<h3>Summary of Normal Forms</h3>

<p>Each of the three 1D bifurcation types has a characteristic diagram shape:</p>

<table style="width:100%; border-collapse:collapse; margin: 1em 0;">
  <tr style="border-bottom:1px solid #30363d;">
    <th style="text-align:left; padding:6px; color:#8b949e;">Type</th>
    <th style="text-align:left; padding:6px; color:#8b949e;">Normal Form</th>
    <th style="text-align:left; padding:6px; color:#8b949e;">Diagram Shape</th>
    <th style="text-align:left; padding:6px; color:#8b949e;">Key Feature</th>
  </tr>
  <tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px; color:#f0f6fc;">Saddle-Node</td>
    <td style="padding:6px; color:#58a6ff;">\\(\\dot{x} = r + x^2\\)</td>
    <td style="padding:6px; color:#c9d1d9;">Parabola opening left</td>
    <td style="padding:6px; color:#c9d1d9;">Two branches collide and vanish</td>
  </tr>
  <tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px; color:#f0f6fc;">Transcritical</td>
    <td style="padding:6px; color:#58a6ff;">\\(\\dot{x} = rx - x^2\\)</td>
    <td style="padding:6px; color:#c9d1d9;">Two lines crossing at origin</td>
    <td style="padding:6px; color:#c9d1d9;">Stability exchanged at crossing</td>
  </tr>
  <tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px; color:#f0f6fc;">Supercritical Pitchfork</td>
    <td style="padding:6px; color:#58a6ff;">\\(\\dot{x} = rx - x^3\\)</td>
    <td style="padding:6px; color:#c9d1d9;">Pitchfork (two prongs right)</td>
    <td style="padding:6px; color:#c9d1d9;">Safe: stable branches born</td>
  </tr>
  <tr>
    <td style="padding:6px; color:#f0f6fc;">Subcritical Pitchfork</td>
    <td style="padding:6px; color:#58a6ff;">\\(\\dot{x} = rx + x^3\\)</td>
    <td style="padding:6px; color:#c9d1d9;">Inverted pitchfork (prongs left)</td>
    <td style="padding:6px; color:#c9d1d9;">Dangerous: unstable branches preexist</td>
  </tr>
</table>

<div class="viz-placeholder" data-viz="viz-bifurcation-diagram"></div>
`,
            visualizations: [
                {
                    id: 'viz-bifurcation-diagram',
                    title: 'Interactive Bifurcation Diagram',
                    description: 'Select a bifurcation type and see its diagram. Solid lines = stable equilibria, dashed = unstable. The bifurcation point is highlighted.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 200, originY: 190, scale: 60
                        });

                        var mode = 'saddle-node';
                        var btnBar = document.createElement('div');
                        btnBar.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;';
                        controls.appendChild(btnBar);

                        var types = [
                            { id: 'saddle-node', label: 'Saddle-Node' },
                            { id: 'transcritical', label: 'Transcritical' },
                            { id: 'pitchfork-super', label: 'Pitchfork (super)' },
                            { id: 'pitchfork-sub', label: 'Pitchfork (sub)' }
                        ];
                        var btns = {};
                        types.forEach(function(t) {
                            var b = VizEngine.createButton(btnBar, t.label, function() {
                                mode = t.id; draw();
                                Object.keys(btns).forEach(function(k) {
                                    btns[k].style.borderColor = k === mode ? '#58a6ff' : '#30363d';
                                    btns[k].style.color = k === mode ? '#58a6ff' : '#c9d1d9';
                                });
                            });
                            if (t.id === mode) {
                                b.style.borderColor = '#58a6ff';
                                b.style.color = '#58a6ff';
                            }
                            btns[t.id] = b;
                        });

                        function drawCurve(pts, stable) {
                            if (pts.length < 2) return;
                            var ctx = viz.ctx;
                            ctx.strokeStyle = stable ? viz.colors.green : viz.colors.red;
                            ctx.lineWidth = 2.5;
                            if (!stable) ctx.setLineDash([8, 5]);
                            ctx.beginPath();
                            pts.forEach(function(p, i) {
                                var [sx, sy] = viz.toScreen(p[0], p[1]);
                                i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                            });
                            ctx.stroke();
                            ctx.setLineDash([]);
                        }

                        function draw() {
                            viz.clear();

                            // Custom axes with labels
                            var ctx = viz.ctx;
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(0, viz.originY); ctx.lineTo(viz.width, viz.originY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(viz.originX, 0); ctx.lineTo(viz.originX, viz.height); ctx.stroke();

                            viz.screenText('r  (parameter)', viz.width - 50, viz.originY + 18, viz.colors.text, 12);
                            viz.screenText('x*  (equilibrium)', viz.originX + 12, 14, viz.colors.text, 12);

                            var N = 300;

                            if (mode === 'saddle-node') {
                                // x* = +-sqrt(-r) for r <= 0
                                var stable = [], unstable = [];
                                for (var i = 0; i <= N; i++) {
                                    var r2 = -2.5 + i * 0 / N; // r from -2.5 to 0
                                    var rr = -2.5 * (1 - i / N);
                                    if (rr > 0) break;
                                    stable.push([rr, -Math.sqrt(-rr)]);
                                    unstable.push([rr, Math.sqrt(-rr)]);
                                }
                                drawCurve(stable, true);
                                drawCurve(unstable, false);
                                // Bifurcation point
                                viz.drawPoint(0, 0, viz.colors.yellow, null, 6);
                                viz.drawText('(0, 0)', 0.15, 0.2, viz.colors.yellow, 10);
                                viz.screenText('Saddle-Node:  x\u0307 = r + x\u00b2', viz.width / 2, 20, viz.colors.white, 13);

                                var s2 = [], u2 = [];
                                for (var j = 0; j <= N; j++) {
                                    var rv = -2.5 + j * 2.5 / N;
                                    if (rv > 0.001) break;
                                    s2.push([rv, -Math.sqrt(-rv)]);
                                    u2.push([rv, Math.sqrt(-rv)]);
                                }
                                drawCurve(s2, true);
                                drawCurve(u2, false);

                            } else if (mode === 'transcritical') {
                                // Branch x*=0: stable r<0, unstable r>0
                                var zStable = [], zUnstable = [], rStable = [], rUnstable = [];
                                for (var i = 0; i <= N; i++) {
                                    var rv = -2.5 + i * 5.0 / N;
                                    if (rv < 0) { zStable.push([rv, 0]); rUnstable.push([rv, rv]); }
                                    else if (rv > 0) { zUnstable.push([rv, 0]); rStable.push([rv, rv]); }
                                }
                                drawCurve(zStable, true);
                                drawCurve(rStable, true);
                                drawCurve(zUnstable, false);
                                drawCurve(rUnstable, false);
                                viz.drawPoint(0, 0, viz.colors.yellow, null, 6);
                                viz.drawText('(0,0)', 0.2, 0.2, viz.colors.yellow, 10);
                                viz.screenText('Transcritical:  x\u0307 = rx \u2212 x\u00b2', viz.width / 2, 20, viz.colors.white, 13);

                            } else if (mode === 'pitchfork-super') {
                                // x*=0 stable r<0, unstable r>0; x*=+-sqrt(r) stable r>0
                                var z0s = [], z0u = [], top = [], bot = [];
                                for (var i = 0; i <= N; i++) {
                                    var rv = -2.5 + i * 5.0 / N;
                                    if (rv < 0) z0s.push([rv, 0]);
                                    else if (rv > 0) {
                                        z0u.push([rv, 0]);
                                        top.push([rv, Math.sqrt(rv)]);
                                        bot.push([rv, -Math.sqrt(rv)]);
                                    }
                                }
                                drawCurve(z0s, true);
                                drawCurve(z0u, false);
                                drawCurve(top, true);
                                drawCurve(bot, true);
                                viz.drawPoint(0, 0, viz.colors.yellow, null, 6);
                                viz.screenText('Supercritical Pitchfork:  x\u0307 = rx \u2212 x\u00b3', viz.width / 2, 20, viz.colors.white, 13);

                            } else if (mode === 'pitchfork-sub') {
                                // x*=0 stable r<0, unstable r>0; x*=+-sqrt(-r) unstable r<0
                                var z0s = [], z0u = [], top = [], bot = [];
                                for (var i = 0; i <= N; i++) {
                                    var rv = -2.5 + i * 5.0 / N;
                                    if (rv < 0) {
                                        z0s.push([rv, 0]);
                                        top.push([rv, Math.sqrt(-rv)]);
                                        bot.push([rv, -Math.sqrt(-rv)]);
                                    } else {
                                        z0u.push([rv, 0]);
                                    }
                                }
                                drawCurve(z0s, true);
                                drawCurve(z0u, false);
                                drawCurve(top, false);
                                drawCurve(bot, false);
                                viz.drawPoint(0, 0, viz.colors.yellow, null, 6);
                                viz.screenText('Subcritical Pitchfork:  x\u0307 = rx + x\u00b3', viz.width / 2, 20, viz.colors.white, 13);
                            }

                            // Axis tick labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            [-2,-1,1,2].forEach(function(v) {
                                var [sx] = viz.toScreen(v, 0);
                                ctx.fillText(v, sx, viz.originY + 4);
                            });
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            [-2,-1,1,2].forEach(function(v) {
                                var [,sy] = viz.toScreen(0, v);
                                ctx.fillText(v, viz.originX - 5, sy);
                            });

                            // Legend
                            var ly = viz.height - 28;
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2.5; ctx.setLineDash([]);
                            ctx.beginPath(); ctx.moveTo(20, ly); ctx.lineTo(48, ly); ctx.stroke();
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
                            ctx.fillText('stable', 52, ly);
                            ctx.strokeStyle = viz.colors.red; ctx.setLineDash([6,4]);
                            ctx.beginPath(); ctx.moveTo(110, ly); ctx.lineTo(138, ly); ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillText('unstable', 142, ly);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(\\dot{x} = rx - x^3\\) (supercritical pitchfork), sketch by hand the bifurcation diagram and label all four qualitatively distinct regions of the \\((r, x^*)\\) plane.',
                    hint: 'Regions: \\(r < 0\\) (one stable fp), near \\(r=0\\), \\(r > 0\\) with \\(|x| < \\sqrt{r}\\) and \\(|x| > \\sqrt{r}\\).',
                    solution: 'For \\(r < 0\\): a single stable branch at \\(x^*=0\\). At \\(r=0\\): bifurcation point. For \\(r > 0\\): three branches: \\(x^*=0\\) (dashed, unstable) and \\(x^*=\\pm\\sqrt{r}\\) (solid, stable). The four qualitative regions are: (1) \\(r < 0\\): flow toward \\(x^*=0\\); (2) \\(r > 0, |x| < \\sqrt{r}\\): flow away from 0; (3) \\(r > 0, |x| > \\sqrt{r}\\): flow toward \\(\\pm\\sqrt{r}\\); (4) \\(r = 0\\): transitional.'
                },
                {
                    question: 'A system has \\(f(x,r) = x(r-x)(r+x)\\). Find all equilibria, their stability, and the bifurcation values.',
                    hint: 'Factor: \\(x^* = 0, \\pm r\\). Compute \\(f_x\\) at each.',
                    solution: 'Equilibria: \\(x^*=0\\) and \\(x^*=\\pm r\\) (real when \\(r > 0\\)). \\(f_x = (r-x)(r+x) + x[-(r+x)] + x[(r-x)] = r^2 - 3x^2\\). At \\(x^*=0\\): eigenvalue \\(r^2 > 0\\) for \\(r\\neq0\\) (unstable). At \\(x^*=\\pm r\\): eigenvalue \\(r^2 - 3r^2 = -2r^2 < 0\\) (stable for \\(r\\neq0\\)). Bifurcations at \\(r=0\\): all three merge at origin. This is like two saddle-node bifurcations coinciding.'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge to Chaos',
            content: `
<h2>Bridge: From Bifurcations to Chaos</h2>

<div class="env-block intuition">
    <div class="env-title">The Period-Doubling Route to Chaos</div>
    <div class="env-body">
        <p>Bifurcations do not only create or destroy equilibria and limit cycles. They can cascade. In many 1D maps and 2D flows, as a parameter increases, a stable fixed point loses stability to a period-2 orbit, which then loses stability to a period-4 orbit, then period-8, and so on. This <em>period-doubling cascade</em> converges to a finite parameter value beyond which the dynamics become chaotic. This is the Feigenbaum route to chaos, and it is universal.</p>
    </div>
</div>

<h3>Hysteresis and the Subcritical Pitchfork</h3>

<p>One of the most striking consequences of bifurcation theory is <strong>hysteresis</strong>: the path you took to reach a parameter value determines your current state. The subcritical pitchfork makes this concrete.</p>

<p>Consider \\(\\dot{x} = rx + x^3 - x^5\\) (the subcritical pitchfork stabilized by a quintic term). The bifurcation diagram has two saddle-node bifurcations at \\(r = r_1 < 0\\) and \\(r = r_2 > 0\\), creating a region \\([r_1, r_2]\\) where both a stable equilibrium and an unstable limit cycle coexist (bistability).</p>

<ul>
    <li><strong>Forward path</strong> (increasing \\(r\\)): the system stays near \\(x^*=0\\) until \\(r = r_2\\), then jumps to the large-amplitude branch.</li>
    <li><strong>Backward path</strong> (decreasing \\(r\\)): the system stays on the large-amplitude branch until \\(r = r_1 < r_2\\), then jumps back down.</li>
</ul>

<p>The two paths trace different routes through parameter space: a hysteresis loop. The system's history matters.</p>

<div class="viz-placeholder" data-viz="viz-hysteresis"></div>

<h3>Looking Ahead: Chaos</h3>

<p>Chapter 19 takes the next step. When bifurcations stack up, the system can enter a regime where:</p>
<ul>
    <li>Trajectories never settle to equilibria or periodic orbits.</li>
    <li>Nearby initial conditions diverge exponentially (sensitive dependence).</li>
    <li>The attractor has fractal structure (strange attractor).</li>
</ul>

<p>The Lorenz system, the logistic map, and the double pendulum are canonical examples. All of them can be reached via bifurcation cascades of the type we have studied in this chapter.</p>

<div class="env-block remark">
    <div class="env-title">Codimension</div>
    <div class="env-body">
        <p>The bifurcations in this chapter are <em>codimension-1</em>: they require tuning exactly one parameter. More complex bifurcations (Bogdanov-Takens, cusp, fold-Hopf) are codimension-2: you need two parameters to hit them. These arise in applications with multiple control parameters and can produce extremely rich dynamics including homoclinic orbits and chaos in bounded regions.</p>
    </div>
</div>

<h3>Key Takeaways</h3>

<ul>
    <li><strong>Saddle-node</strong>: equilibria created/destroyed; no exchange of stability.</li>
    <li><strong>Transcritical</strong>: exchange of stability between two equilibria that always exist.</li>
    <li><strong>Pitchfork</strong>: symmetry breaking; supercritical is safe, subcritical is dangerous.</li>
    <li><strong>Hopf</strong>: equilibrium becomes a limit cycle; amplitude grows as \\(\\sqrt{\\mu}\\).</li>
    <li><strong>Hysteresis</strong> arises from bistability and is a signature of subcritical bifurcations.</li>
    <li>The <strong>bifurcation diagram</strong> (\\(x^*\\) vs \\(r\\)) is the central tool for organizing this knowledge.</li>
</ul>
`,
            visualizations: [
                {
                    id: 'viz-hysteresis',
                    title: 'Hysteresis: Subcritical Pitchfork with Quintic Stabilization',
                    description: 'x\u0307 = rx + x\u00b3 \u2212 x\u2075. Two saddle-node bifurcations create a bistable region. Animate the forward sweep (r increasing) and backward sweep (r decreasing) to see the hysteresis loop: the two paths jump at different values of r.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 200, originY: 180, scale: 55
                        });

                        // saddle-node bifurcations for x' = rx + x^3 - x^5
                        // d/dx (rx + x^3 - x^5) = r + 3x^2 - 5x^4 = 0 at bifurcation
                        // Simultaneous: r = -3x^2 + 5x^4, so parametric in x
                        // r_SN at x where f=0 and f_x=0
                        // From f_x=0: r = 5x^4 - 3x^2
                        // From f=0: rx + x^3 - x^5 = 0 => r = x^4 - x^2 (for x!=0)
                        // Both: 5x^4-3x^2 = x^4-x^2 => 4x^4-2x^2=0 => x^2(4x^2-2)=0 => x=+-1/sqrt(2)
                        // r_c = (1/sqrt(2))^4 - (1/sqrt(2))^2 = 1/4 - 1/2 = -1/4
                        var r1 = -0.25, r2 = 0.25; // by symmetry

                        var state = 'idle'; // 'forward', 'backward'
                        var rCurrent = -1.0;
                        var xCurrent = 0;
                        var animT = 0;
                        var fwdPath = [], bwdPath = [];
                        var animId = null;

                        // Find stable equilibria numerically
                        function findEquilibria(r) {
                            // f(x) = rx + x^3 - x^5
                            // look for sign changes in [-1.6, 1.6]
                            var roots = [];
                            var N = 2000;
                            var prev = null;
                            for (var i = 0; i <= N; i++) {
                                var x = -1.7 + i * 3.4 / N;
                                var val = r * x + x * x * x - x * x * x * x * x;
                                if (prev !== null && prev.val * val < 0) {
                                    // bisect
                                    var a = prev.x, b = x;
                                    for (var k = 0; k < 30; k++) {
                                        var m = (a + b) / 2;
                                        var fm = r * m + m * m * m - m * m * m * m * m;
                                        if ((r * a + a * a * a - a * a * a * a * a) * fm < 0) b = m; else a = m;
                                    }
                                    roots.push((a + b) / 2);
                                }
                                prev = { x: x, val: val };
                            }
                            return roots;
                        }

                        function stability(x, r) {
                            return r + 3 * x * x - 5 * x * x * x * x;
                        }

                        function trackNearest(roots, xPrev) {
                            // Among stable roots, pick the one closest to xPrev
                            var stableRoots = roots.filter(function(x) { return stability(x, arguments[1]) < 0; }.bind(null));
                            // Re-filter with current r captured
                            // just filter by stability sign:
                            var stable = roots.filter(function(x) { return stability(x, r_animate) < 0; });
                            if (stable.length === 0) return null;
                            var best = stable[0];
                            stable.forEach(function(x) { if (Math.abs(x - xPrev) < Math.abs(best - xPrev)) best = x; });
                            return best;
                        }

                        var r_animate = -1.0;

                        function runAnimation(forward) {
                            if (animId) cancelAnimationFrame(animId);
                            if (forward) {
                                r_animate = -1.0; xCurrent = 0; fwdPath = [];
                            } else {
                                r_animate = 1.0; xCurrent = 1.0; bwdPath = [];
                            }
                            var speed = 0.008;
                            function frame() {
                                if (forward) {
                                    r_animate += speed;
                                    if (r_animate > 1.0) { draw(); return; }
                                } else {
                                    r_animate -= speed;
                                    if (r_animate < -1.0) { draw(); return; }
                                }
                                var roots = findEquilibria(r_animate);
                                var stable = roots.filter(function(x) { return stability(x, r_animate) < 0; });
                                if (stable.length > 0) {
                                    var best = stable[0];
                                    stable.forEach(function(x) { if (Math.abs(x - xCurrent) < Math.abs(best - xCurrent)) best = x; });
                                    xCurrent = best;
                                }
                                if (forward) fwdPath.push([r_animate, xCurrent]);
                                else bwdPath.push([r_animate, xCurrent]);
                                draw();
                                animId = requestAnimationFrame(frame);
                            }
                            animId = requestAnimationFrame(frame);
                        }

                        var btnFwd = VizEngine.createButton(controls, '\u25b6 Forward sweep (r: -1 \u2192 +1)', function() { runAnimation(true); });
                        var btnBwd = VizEngine.createButton(controls, '\u25c0 Backward sweep (r: +1 \u2192 -1)', function() { runAnimation(false); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(0, viz.originY); ctx.lineTo(viz.width, viz.originY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(viz.originX, 0); ctx.lineTo(viz.originX, viz.height); ctx.stroke();

                            viz.screenText('r  (parameter)', viz.width - 50, viz.originY + 18, viz.colors.text, 12);
                            viz.screenText('x*', viz.originX + 10, 14, viz.colors.text, 12);
                            viz.screenText('Hysteresis Loop:  x\u0307 = rx + x\u00b3 \u2212 x\u2075', viz.width / 2, 16, viz.colors.white, 13);

                            // Draw full bifurcation diagram background
                            var N = 600;
                            var stablePts = [], unstablePts = [];
                            var topStable = [], topUnstable = [], btmStable = [], btmUnstable = [];

                            for (var i = 0; i <= N; i++) {
                                var rv = -1.2 + i * 2.4 / N;
                                var roots = findEquilibria(rv);
                                roots.forEach(function(x) {
                                    var s = stability(x, rv);
                                    if (Math.abs(x) < 0.1) {
                                        if (s < 0) stablePts.push([rv, x]); else unstablePts.push([rv, x]);
                                    } else if (x > 0) {
                                        if (s < 0) topStable.push([rv, x]); else topUnstable.push([rv, x]);
                                    } else {
                                        if (s < 0) btmStable.push([rv, x]); else btmUnstable.push([rv, x]);
                                    }
                                });
                            }

                            function drawPts(pts, stable) {
                                if (pts.length < 2) return;
                                ctx.strokeStyle = stable ? viz.colors.green + '55' : viz.colors.red + '55';
                                ctx.lineWidth = 2;
                                if (!stable) ctx.setLineDash([6, 4]);
                                ctx.beginPath();
                                pts.forEach(function(p, i) {
                                    var [sx, sy] = viz.toScreen(p[0], p[1]);
                                    i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                                });
                                ctx.stroke(); ctx.setLineDash([]);
                            }
                            drawPts(stablePts, true); drawPts(unstablePts, false);
                            drawPts(topStable, true); drawPts(topUnstable, false);
                            drawPts(btmStable, true); drawPts(btmUnstable, false);

                            // Bifurcation markers
                            viz.drawPoint(r1, 0, viz.colors.yellow, null, 5);
                            viz.drawPoint(r2, 0, viz.colors.yellow, null, 5);

                            // Draw traced paths
                            if (fwdPath.length > 1) {
                                ctx.strokeStyle = viz.colors.blue;
                                ctx.lineWidth = 3;
                                ctx.beginPath();
                                fwdPath.forEach(function(p, i) {
                                    var [sx, sy] = viz.toScreen(p[0], p[1]);
                                    i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                                });
                                ctx.stroke();
                            }
                            if (bwdPath.length > 1) {
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 3;
                                ctx.beginPath();
                                bwdPath.forEach(function(p, i) {
                                    var [sx, sy] = viz.toScreen(p[0], p[1]);
                                    i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                                });
                                ctx.stroke();
                            }

                            // Current position marker
                            if (fwdPath.length > 0) {
                                var lf = fwdPath[fwdPath.length - 1];
                                viz.drawPoint(lf[0], lf[1], viz.colors.blue, null, 6);
                            }
                            if (bwdPath.length > 0) {
                                var lb = bwdPath[bwdPath.length - 1];
                                viz.drawPoint(lb[0], lb[1], viz.colors.orange, null, 6);
                            }

                            // Legend
                            var ly = viz.height - 28;
                            ctx.lineWidth = 3; ctx.strokeStyle = viz.colors.blue; ctx.setLineDash([]);
                            ctx.beginPath(); ctx.moveTo(20, ly); ctx.lineTo(48, ly); ctx.stroke();
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
                            ctx.fillText('forward', 52, ly);
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.beginPath(); ctx.moveTo(120, ly); ctx.lineTo(148, ly); ctx.stroke();
                            ctx.fillText('backward', 152, ly);

                            // r labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            [-1, -0.5, 0.5, 1].forEach(function(v) {
                                var [sx] = viz.toScreen(v, 0);
                                ctx.fillText(v, sx, viz.originY + 4);
                            });
                        }

                        draw();

                        // Return a fake viz with stopAnimation
                        return {
                            stopAnimation: function() { if (animId) cancelAnimationFrame(animId); }
                        };
                    }
                }
            ],
            exercises: [
                {
                    question: 'Explain in words why hysteresis implies that the "current state" of a system depends not only on the current parameter value but also on its history.',
                    hint: 'Think about the bistable region \\([r_1, r_2]\\) in the subcritical pitchfork diagram.',
                    solution: 'In the bistable region \\(r \\in [r_1, r_2]\\), two stable equilibria coexist. If you arrived at \\(r\\) by increasing from below, you are on the lower branch. If you arrived by decreasing from above, you are on the upper branch. The parameter value alone does not specify the state; the trajectory through parameter space (the history) determines which attractor the system is on. This is hysteresis, and it is a direct consequence of the subcritical bifurcation creating a region of bistability.'
                },
                {
                    question: 'The logistic map \\(x_{n+1} = rx_n(1 - x_n)\\) undergoes period-doubling bifurcations at \\(r_1 = 3\\), \\(r_2 \\approx 3.449\\), \\(r_3 \\approx 3.544\\), \\ldots The ratios \\((r_{n+1} - r_n)/(r_{n+2} - r_{n+1})\\) converge to the Feigenbaum constant \\(\\delta \\approx 4.669\\). Use \\(r_1\\) and \\(r_2\\) to estimate \\(r_3\\) via the Feigenbaum constant.',
                    hint: '\\(r_3 \\approx r_2 + (r_2 - r_1)/\\delta\\).',
                    solution: '\\(r_3 \\approx r_2 + (r_2 - r_1)/\\delta = 3.449 + (3.449 - 3)/4.669 = 3.449 + 0.449/4.669 \\approx 3.449 + 0.096 = 3.545\\). This matches the known value \\(r_3 \\approx 3.5441\\) very closely, confirming the universality of Feigenbaum scaling.'
                },
                {
                    question: 'For the system \\(\\dot{x} = \\mu x - y - x(x^2+y^2)^2\\), \\(\\dot{y} = x + \\mu y - y(x^2+y^2)^2\\), convert to polar form and identify the bifurcation type and the radius of any limit cycle.',
                    hint: 'Compute \\(r\\dot{r} = x\\dot{x} + y\\dot{y}\\).',
                    solution: '\\(r\\dot{r} = \\mu(x^2+y^2) - r^4 \\cdot r^0 \\cdot (x^2+y^2)\\)... wait, \\((x^2+y^2)^2 = r^4\\), so \\(r\\dot{r} = \\mu r^2 - r^5\\), giving \\(\\dot{r} = \\mu r - r^4\\). Fixed points of \\(\\dot{r}\\): \\(r = 0\\) and \\(r^3 = \\mu\\), i.e. \\(r = \\mu^{1/3}\\) for \\(\\mu > 0\\). Stability at \\(r^*=\\mu^{1/3}\\): \\(d\\dot{r}/dr = \\mu - 4r^3 = \\mu - 4\\mu = -3\\mu < 0\\) for \\(\\mu > 0\\). This is a supercritical Hopf bifurcation; the limit cycle has radius \\(r^* = \\mu^{1/3}\\) (grows more slowly than the standard \\(\\sqrt{\\mu}\\)).'
                }
            ]
        }
    ]
});
