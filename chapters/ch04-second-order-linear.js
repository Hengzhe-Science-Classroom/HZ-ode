window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch04',
    number: 4,
    title: 'Second-Order Linear Equations',
    subtitle: 'Superposition, Wronskians, and the structure of solution spaces',
    sections: [
        // ================================================================
        // SECTION 1: Motivation — Why Second Order?
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Why Second Order?',
            content: `
<h2>Why Second Order?</h2>

<div class="env-block intuition">
    <div class="env-title">From Forces to Equations</div>
    <div class="env-body">
        <p>Newton's second law \\(F = ma\\) relates force to acceleration, which is the <em>second</em> derivative of position. The moment you write down the motion of a mass on a spring, a pendulum, or a circuit with an inductor and capacitor, you get a second-order ODE. This chapter develops the structural theory that governs all such equations.</p>
    </div>
</div>

<p>A <strong>second-order linear ODE</strong> has the general form</p>

\\[
a(t)\\,y'' + b(t)\\,y' + c(t)\\,y = g(t),
\\]

<p>where \\(a(t) \\neq 0\\) on the interval of interest. Dividing through by \\(a(t)\\) gives the <strong>standard form</strong>:</p>

\\[
y'' + p(t)\\,y' + q(t)\\,y = f(t).
\\]

<div class="env-block definition">
    <div class="env-title">Definition 4.1 (Homogeneous vs. Nonhomogeneous)</div>
    <div class="env-body">
        <p>The equation \\(y'' + p(t)\\,y' + q(t)\\,y = f(t)\\) is called <strong>homogeneous</strong> when \\(f(t) \\equiv 0\\), and <strong>nonhomogeneous</strong> otherwise.</p>
    </div>
</div>

<p>The distinction matters profoundly: homogeneous equations have solutions that form a <em>vector space</em>; nonhomogeneous equations do not. Understanding the homogeneous case first is the key to solving everything.</p>

<div class="env-block example">
    <div class="env-title">Example: The Mass-Spring System</div>
    <div class="env-body">
        <p>A mass \\(m\\) attached to a spring with constant \\(k\\), subject to damping \\(\\gamma\\) and external forcing \\(F(t)\\):</p>
        \\[m\\,y'' + \\gamma\\,y' + k\\,y = F(t).\\]
        <p>When \\(F(t) = 0\\) (free vibration), the equation is homogeneous. When \\(F(t) \\neq 0\\) (forced vibration), it is nonhomogeneous. The structure of the general solution depends entirely on this classification.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: The RLC Circuit</div>
    <div class="env-body">
        <p>An RLC circuit with inductance \\(L\\), resistance \\(R\\), capacitance \\(C\\), and voltage source \\(E(t)\\) satisfies</p>
        \\[L\\,Q'' + R\\,Q' + \\frac{1}{C}\\,Q = E(t),\\]
        <p>where \\(Q(t)\\) is the charge. This is mathematically identical to the mass-spring system, with \\(L \\leftrightarrow m\\), \\(R \\leftrightarrow \\gamma\\), \\(1/C \\leftrightarrow k\\).</p>
    </div>
</div>

<h3>Initial Value Problems</h3>

<p>A second-order equation requires <strong>two</strong> initial conditions to determine a unique solution:</p>

\\[
y(t_0) = y_0, \\quad y'(t_0) = v_0.
\\]

<p>Physically, you need both position and velocity to determine future motion. Mathematically, the solution space is two-dimensional, and the two conditions pin down the unique trajectory within it.</p>

<div class="viz-placeholder" data-viz="viz-direction-field-2nd"></div>
`,
            visualizations: [
                {
                    id: 'viz-direction-field-2nd',
                    title: 'Phase Plane for \\(y\'\' + y = 0\\)',
                    description: 'The second-order equation \\(y\'\' + y = 0\\) can be written as a system: \\(y\' = v,\\; v\' = -y\\). The phase plane plots \\((y, v)\\), where every trajectory is a closed orbit (ellipse). Drag the initial condition to see different solution curves.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420, scale: 50
                        });

                        var omega = 1.0;
                        var damping = 0.0;

                        VizEngine.createSlider(controls, 'Damping \u03b3', 0, 1.5, damping, 0.05, function(v) {
                            damping = v; draw();
                        });

                        var ic = viz.addDraggable('ic', 2, 0, viz.colors.teal, 8, function() { draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var ctx = viz.ctx;

                            // Direction field: y'' + gamma*y' + y = 0 => v' = -y - gamma*v
                            var spacing = 0.8;
                            var minX = -viz.originX / viz.scale;
                            var maxX = (viz.width - viz.originX) / viz.scale;
                            var minY = -(viz.height - viz.originY) / viz.scale;
                            var maxY = viz.originY / viz.scale;

                            for (var x = Math.ceil(minX / spacing) * spacing; x <= maxX; x += spacing) {
                                for (var y = Math.ceil(minY / spacing) * spacing; y <= maxY; y += spacing) {
                                    var dy = y;  // v component (this is v)
                                    var dv = -x - damping * y; // v' = -y - gamma*v, but x=y, y=v in phase plane
                                    // Actually: let phase plane axes be (y, v). At point (y, v):
                                    // dy/dt = v, dv/dt = -y - gamma*v
                                    dy = y; // v
                                    dv = -x - damping * y;
                                    var len = Math.sqrt(dy * dy + dv * dv);
                                    if (len < 0.01) continue;
                                    var s = 0.3 / Math.max(1, len * 0.3);
                                    var ux = dy * s, uy = dv * s;
                                    var sx1 = viz.originX + (x - ux * 0.5) * viz.scale;
                                    var sy1 = viz.originY - (y - uy * 0.5) * viz.scale;
                                    var sx2 = viz.originX + (x + ux * 0.5) * viz.scale;
                                    var sy2 = viz.originY - (y + uy * 0.5) * viz.scale;
                                    ctx.strokeStyle = viz.colors.text + '55';
                                    ctx.lineWidth = 1;
                                    ctx.beginPath();
                                    ctx.moveTo(sx1, sy1);
                                    ctx.lineTo(sx2, sy2);
                                    ctx.stroke();
                                }
                            }

                            // Integrate trajectory from IC
                            var dt = 0.01;
                            var steps = 3000;
                            var yy = ic.x, vv = ic.y;
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var sx0, sy0;
                            for (var i = 0; i <= steps; i++) {
                                var sxi = viz.originX + yy * viz.scale;
                                var syi = viz.originY - vv * viz.scale;
                                if (i === 0) { ctx.moveTo(sxi, syi); sx0 = sxi; sy0 = syi; }
                                else ctx.lineTo(sxi, syi);
                                // RK4
                                var k1y = vv, k1v = -yy - damping * vv;
                                var k2y = vv + 0.5 * dt * k1v, k2v = -(yy + 0.5 * dt * k1y) - damping * (vv + 0.5 * dt * k1v);
                                var k3y = vv + 0.5 * dt * k2v, k3v = -(yy + 0.5 * dt * k2y) - damping * (vv + 0.5 * dt * k2v);
                                var k4y = vv + dt * k3v, k4v = -(yy + dt * k3y) - damping * (vv + dt * k3v);
                                yy += dt * (k1y + 2 * k2y + 2 * k3y + k4y) / 6;
                                vv += dt * (k1v + 2 * k2v + 2 * k3v + k4v) / 6;
                                if (Math.abs(yy) > 20 || Math.abs(vv) > 20) break;
                            }
                            ctx.stroke();

                            viz.drawDraggables();

                            // Axis labels
                            viz.screenText('y', viz.width - 15, viz.originY - 12, viz.colors.text, 13);
                            viz.screenText("y'", viz.originX + 12, 15, viz.colors.text, 13);

                            // Info
                            var label = damping === 0 ? 'Undamped: closed orbits' : '\u03b3 = ' + damping.toFixed(2) + ': spiral inward';
                            viz.screenText(label, viz.width / 2, viz.height - 12, viz.colors.teal, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Homogeneous Equations
        // ================================================================
        {
            id: 'sec-homogeneous',
            title: 'Homogeneous Equations',
            content: `
<h2>The Homogeneous Equation</h2>

<p>Consider the homogeneous second-order linear equation:</p>

\\[
y'' + p(t)\\,y' + q(t)\\,y = 0. \\tag{H}
\\]

<p>The single most important structural fact about (H) is that its solution set is a <strong>two-dimensional vector space</strong>. This means:</p>
<ol>
    <li>If \\(y_1(t)\\) and \\(y_2(t)\\) are solutions, so is \\(c_1 y_1(t) + c_2 y_2(t)\\) for any constants \\(c_1, c_2\\).</li>
    <li>The solution set is <em>exactly</em> two-dimensional: there exist two solutions \\(y_1, y_2\\) such that every solution can be written as a linear combination of them.</li>
</ol>

<p>Claim (1) is the <strong>superposition principle</strong>, proved below. Claim (2) is deeper and relies on the existence-uniqueness theorem for second-order linear equations.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 4.1 (Existence and Uniqueness for Second-Order Linear ODEs)</div>
    <div class="env-body">
        <p>If \\(p(t)\\) and \\(q(t)\\) are continuous on an open interval \\(I\\) containing \\(t_0\\), and \\(f(t)\\) is continuous on \\(I\\), then the initial value problem</p>
        \\[y'' + p(t)\\,y' + q(t)\\,y = f(t), \\quad y(t_0) = y_0,\\; y'(t_0) = v_0\\]
        <p>has a <strong>unique</strong> solution defined on all of \\(I\\).</p>
    </div>
</div>

<p>Notice that unlike the first-order nonlinear case, there is no blowup in finite time for linear equations with continuous coefficients. The solution exists on the entire interval where the coefficients are continuous.</p>

<div class="env-block definition">
    <div class="env-title">Definition 4.2 (Linear Differential Operator)</div>
    <div class="env-body">
        <p>Define the operator \\(L[y] = y'' + p(t)\\,y' + q(t)\\,y\\). Then \\(L\\) is a <strong>linear operator</strong>:</p>
        \\[L[c_1 y_1 + c_2 y_2] = c_1 L[y_1] + c_2 L[y_2].\\]
        <p>The homogeneous equation is \\(L[y] = 0\\), and the nonhomogeneous equation is \\(L[y] = f(t)\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof of Linearity</div>
    <div class="env-body">
        <p>Let \\(y = c_1 y_1 + c_2 y_2\\). Then:</p>
        \\[
        \\begin{aligned}
        L[y] &= (c_1 y_1 + c_2 y_2)'' + p(t)(c_1 y_1 + c_2 y_2)' + q(t)(c_1 y_1 + c_2 y_2) \\\\
        &= c_1 y_1'' + c_2 y_2'' + p(t)(c_1 y_1' + c_2 y_2') + q(t)(c_1 y_1 + c_2 y_2) \\\\
        &= c_1\\bigl(y_1'' + p(t)y_1' + q(t)y_1\\bigr) + c_2\\bigl(y_2'' + p(t)y_2' + q(t)y_2\\bigr) \\\\
        &= c_1 L[y_1] + c_2 L[y_2].
        \\end{aligned}
        \\]
    </div>
    <div class="qed">&marker;</div>
</div>

<p>This linearity is what makes the entire theory work. It is why sums and scalar multiples of solutions are again solutions, and why the solution set has the structure of a vector space.</p>

<h3>Fundamental Set of Solutions</h3>

<div class="env-block definition">
    <div class="env-title">Definition 4.3 (Fundamental Set)</div>
    <div class="env-body">
        <p>Two solutions \\(y_1, y_2\\) of (H) form a <strong>fundamental set</strong> if every solution of (H) can be written as \\(y = c_1 y_1 + c_2 y_2\\). Equivalently, \\(y_1\\) and \\(y_2\\) are linearly independent.</p>
        <p>The expression \\(y = c_1 y_1 + c_2 y_2\\) is then called the <strong>general solution</strong> of (H).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: \\(y'' + y = 0\\)</div>
    <div class="env-body">
        <p>Both \\(y_1 = \\cos t\\) and \\(y_2 = \\sin t\\) solve \\(y'' + y = 0\\). The general solution is</p>
        \\[y(t) = c_1 \\cos t + c_2 \\sin t.\\]
        <p>These form a fundamental set because they are linearly independent (neither is a constant multiple of the other).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: \\(y'' - y = 0\\)</div>
    <div class="env-body">
        <p>Both \\(y_1 = e^t\\) and \\(y_2 = e^{-t}\\) solve \\(y'' - y = 0\\). The general solution is</p>
        \\[y(t) = c_1 e^t + c_2 e^{-t}.\\]
        <p>Alternatively, \\(\\cosh t\\) and \\(\\sinh t\\) form another fundamental set (they are different linear combinations of \\(e^t\\) and \\(e^{-t}\\)).</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Verify that \\(y_1 = e^{2t}\\) and \\(y_2 = e^{-3t}\\) are solutions of \\(y\'\' + y\' - 6y = 0\\). Write the general solution.',
                    hint: 'Substitute each into the equation and check that you get 0. The general solution is \\(c_1 y_1 + c_2 y_2\\).',
                    solution: 'For \\(y_1 = e^{2t}\\): \\(y_1\'\' + y_1\' - 6y_1 = 4e^{2t} + 2e^{2t} - 6e^{2t} = 0\\). For \\(y_2 = e^{-3t}\\): \\(y_2\'\' + y_2\' - 6y_2 = 9e^{-3t} - 3e^{-3t} - 6e^{-3t} = 0\\). General solution: \\(y = c_1 e^{2t} + c_2 e^{-3t}\\).'
                },
                {
                    question: 'Show that \\(y = 0\\) is always a solution of a homogeneous linear ODE \\(L[y] = 0\\). Why does this follow immediately from linearity?',
                    hint: 'Apply the definition of the linear operator \\(L\\) to \\(y = 0\\), or use \\(L[0 \\cdot y_1] = 0 \\cdot L[y_1]\\).',
                    solution: 'By linearity, \\(L[0] = L[0 \\cdot y] = 0 \\cdot L[y] = 0\\) for any function \\(y\\). So \\(y \\equiv 0\\) satisfies \\(L[y] = 0\\). This is the trivial solution; it always exists for homogeneous equations.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: The Superposition Principle
        // ================================================================
        {
            id: 'sec-superposition',
            title: 'Superposition Principle',
            content: `
<h2>The Superposition Principle</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem 4.2 (Superposition for Homogeneous Equations)</div>
    <div class="env-body">
        <p>If \\(y_1(t)\\) and \\(y_2(t)\\) are solutions of the homogeneous equation</p>
        \\[y'' + p(t)\\,y' + q(t)\\,y = 0,\\]
        <p>then for any constants \\(c_1, c_2\\), the function \\(y(t) = c_1 y_1(t) + c_2 y_2(t)\\) is also a solution.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Since \\(L[y_1] = 0\\) and \\(L[y_2] = 0\\), linearity gives</p>
        \\[L[c_1 y_1 + c_2 y_2] = c_1 L[y_1] + c_2 L[y_2] = c_1 \\cdot 0 + c_2 \\cdot 0 = 0.\\]
    </div>
    <div class="qed">&marker;</div>
</div>

<p>This simple theorem has far-reaching consequences. It means the solution set is closed under addition and scalar multiplication, forming a vector space. The dimension of this vector space equals the order of the ODE, which is 2 for our case.</p>

<div class="env-block remark">
    <div class="env-title">Why "Superposition"?</div>
    <div class="env-body">
        <p>The word comes from physics: waves, forces, and fields can be "superposed" (added together). If each component satisfies the governing linear equation, so does their sum. This is the mathematical backbone of wave theory, quantum mechanics, and signal processing.</p>
    </div>
</div>

<h3>Visualizing Superposition</h3>

<p>Consider \\(y'' + y = 0\\) with fundamental solutions \\(y_1 = \\cos t\\) and \\(y_2 = \\sin t\\). The general solution \\(y = c_1 \\cos t + c_2 \\sin t\\) can be understood as a weighted combination. As you vary \\(c_1\\) and \\(c_2\\), you sweep through the entire two-dimensional solution space.</p>

<div class="viz-placeholder" data-viz="viz-superposition"></div>

<div class="env-block remark">
    <div class="env-title">Superposition Fails for Nonlinear Equations</div>
    <div class="env-body">
        <p>For the nonlinear equation \\(y'' + y^2 = 0\\), if \\(y_1\\) and \\(y_2\\) are solutions, \\(y_1 + y_2\\) is generally <strong>not</strong> a solution, because \\((y_1 + y_2)^2 \\neq y_1^2 + y_2^2\\). The linearity of the equation is essential.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-superposition',
                    title: 'Superposition: \\(y = c_1 \\cos t + c_2 \\sin t\\)',
                    description: 'Adjust \\(c_1\\) and \\(c_2\\) to see how the general solution of \\(y\'\' + y = 0\\) changes. The blue and orange curves are the basis solutions; the green curve is their weighted sum.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 40, originY: 190, scale: 30
                        });

                        var c1 = 1.0, c2 = 0.5;

                        VizEngine.createSlider(controls, 'c\u2081', -2, 2, c1, 0.1, function(v) { c1 = v; draw(); });
                        VizEngine.createSlider(controls, 'c\u2082', -2, 2, c2, 0.1, function(v) { c2 = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // y1 = cos t (dashed)
                            var ctx = viz.ctx;
                            ctx.setLineDash([4, 4]);
                            viz.drawFunction(function(t) { return Math.cos(t); }, xMin, xMax, viz.colors.blue, 1.5);
                            ctx.setLineDash([]);

                            // y2 = sin t (dashed)
                            ctx.setLineDash([4, 4]);
                            viz.drawFunction(function(t) { return Math.sin(t); }, xMin, xMax, viz.colors.orange, 1.5);
                            ctx.setLineDash([]);

                            // y = c1 cos t + c2 sin t (solid)
                            viz.drawFunction(function(t) { return c1 * Math.cos(t) + c2 * Math.sin(t); }, xMin, xMax, viz.colors.green, 2.5);

                            // Legend
                            viz.screenText('cos t', 90, 20, viz.colors.blue, 11);
                            viz.screenText('sin t', 160, 20, viz.colors.orange, 11);
                            viz.screenText(c1.toFixed(1) + ' cos t + ' + c2.toFixed(1) + ' sin t', viz.width / 2 + 40, 20, viz.colors.green, 12);

                            // t axis label
                            viz.screenText('t', viz.width - 15, viz.originY + 15, viz.colors.text, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'If \\(y_1 = e^t\\) and \\(y_2 = te^t\\) are solutions of \\(y\'\' - 2y\' + y = 0\\), find the solution satisfying \\(y(0) = 3\\), \\(y\'(0) = 1\\).',
                    hint: 'Write \\(y = c_1 e^t + c_2 te^t\\). Use \\(y(0) = c_1 = 3\\). Compute \\(y\'(t)\\) and use \\(y\'(0) = c_1 + c_2 = 1\\).',
                    solution: '\\(y(0) = c_1 = 3\\). \\(y\'(t) = c_1 e^t + c_2(e^t + te^t)\\), so \\(y\'(0) = c_1 + c_2 = 1\\), giving \\(c_2 = -2\\). The solution is \\(y = 3e^t - 2te^t\\).'
                },
                {
                    question: 'Give a concrete example showing that superposition fails for \\(y\'\' = (y\')^2\\). That is, find two solutions whose sum is not a solution.',
                    hint: 'Check that \\(y_1 = 0\\) and \\(y_2 = -\\ln t\\) are solutions (for \\(t > 0\\)). Is \\(y_1 + y_2\\) still a solution?',
                    solution: '\\(y_1 = 0\\) solves \\(y\'\' = (y\')^2\\) trivially. For \\(y_2 = -\\ln t\\): \\(y_2\' = -1/t\\), \\(y_2\'\' = 1/t^2 = (-1/t)^2 = (y_2\')^2\\). Their sum \\(y = -\\ln t\\) is still a solution (since we added zero). Instead, take \\(y_1 = -\\ln t\\) and \\(y_2 = -\\ln(t)\\). Then \\(y_1 + y_2 = -2\\ln t\\), but \\((y_1+y_2)\'\' = 2/t^2\\) while \\(((y_1+y_2)\')^2 = 4/t^2\\). Since \\(2/t^2 \\neq 4/t^2\\), superposition fails.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: The Wronskian
        // ================================================================
        {
            id: 'sec-wronskian',
            title: 'The Wronskian & Abel\'s Formula',
            content: `
<h2>The Wronskian</h2>

<p>How do we test whether two solutions \\(y_1, y_2\\) form a fundamental set? We need them to be <strong>linearly independent</strong>. The Wronskian provides a computable criterion.</p>

<div class="env-block definition">
    <div class="env-title">Definition 4.4 (Wronskian)</div>
    <div class="env-body">
        <p>The <strong>Wronskian</strong> of two differentiable functions \\(y_1, y_2\\) is</p>
        \\[W(y_1, y_2)(t) = \\begin{vmatrix} y_1(t) & y_2(t) \\\\ y_1'(t) & y_2'(t) \\end{vmatrix} = y_1(t)\\,y_2'(t) - y_2(t)\\,y_1'(t).\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 4.3 (Wronskian Test for Fundamental Sets)</div>
    <div class="env-body">
        <p>Let \\(y_1, y_2\\) be solutions of \\(y'' + p(t)\\,y' + q(t)\\,y = 0\\) on an interval \\(I\\) where \\(p, q\\) are continuous. Then exactly one of the following holds:</p>
        <ol>
            <li>\\(W(y_1, y_2)(t) = 0\\) for all \\(t \\in I\\), and \\(y_1, y_2\\) are linearly dependent.</li>
            <li>\\(W(y_1, y_2)(t) \\neq 0\\) for all \\(t \\in I\\), and \\(y_1, y_2\\) form a fundamental set.</li>
        </ol>
        <p>There is no middle ground: the Wronskian is either always zero or never zero on \\(I\\).</p>
    </div>
</div>

<p>This all-or-nothing behavior comes from Abel's formula, which gives an explicit expression for the Wronskian.</p>

<h3>Abel's Formula</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 4.4 (Abel's Formula)</div>
    <div class="env-body">
        <p>If \\(y_1, y_2\\) are solutions of \\(y'' + p(t)\\,y' + q(t)\\,y = 0\\), then</p>
        \\[W(y_1, y_2)(t) = W(y_1, y_2)(t_0) \\cdot \\exp\\!\\left(-\\int_{t_0}^{t} p(s)\\,ds\\right).\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof of Abel's Formula</div>
    <div class="env-body">
        <p>Differentiate the Wronskian:</p>
        \\[W' = y_1 y_2'' - y_2 y_1''.\\]
        <p>Since \\(y_i'' = -p(t)y_i' - q(t)y_i\\), we get</p>
        \\[
        \\begin{aligned}
        W' &= y_1(-p y_2' - q y_2) - y_2(-p y_1' - q y_1) \\\\
        &= -p(y_1 y_2' - y_2 y_1') = -p \\cdot W.
        \\end{aligned}
        \\]
        <p>This is a first-order linear ODE for \\(W\\)! Its solution is</p>
        \\[W(t) = W(t_0)\\,e^{-\\int_{t_0}^{t} p(s)\\,ds}.\\]
    </div>
    <div class="qed">&marker;</div>
</div>

<p>Since the exponential function is never zero, \\(W(t) = 0\\) for some \\(t\\) if and only if \\(W(t_0) = 0\\), if and only if \\(W(t) = 0\\) for <em>all</em> \\(t\\). This proves the all-or-nothing behavior in Theorem 4.3.</p>

<div class="env-block example">
    <div class="env-title">Example: Wronskian of \\(\\cos t\\) and \\(\\sin t\\)</div>
    <div class="env-body">
        <p>For \\(y'' + y = 0\\) (so \\(p(t) = 0\\)):</p>
        \\[W(\\cos t, \\sin t) = \\cos t \\cdot \\cos t - \\sin t \\cdot (-\\sin t) = \\cos^2 t + \\sin^2 t = 1.\\]
        <p>Abel's formula confirms: \\(W(t) = W(0)\\,e^0 = 1\\). The Wronskian is constant and nonzero, confirming a fundamental set.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-wronskian-demo"></div>

<div class="viz-placeholder" data-viz="viz-abel-formula"></div>
`,
            visualizations: [
                {
                    id: 'viz-wronskian-demo',
                    title: 'Wronskian: Linear Independence Graphically',
                    description: 'Two solutions are linearly independent when one is not a scalar multiple of the other. Watch the Wronskian (green bar, right) vanish when you make \\(y_2\\) proportional to \\(y_1\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 40, originY: 220, scale: 30
                        });

                        var alpha = 1.0; // y2 = alpha * cos t + sin t
                        VizEngine.createSlider(controls, 'Mix \u03b1', -2, 2, alpha, 0.1, function(v) { alpha = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // y1 = cos t
                            viz.drawFunction(function(t) { return Math.cos(t); }, xMin, xMax, viz.colors.blue, 2);

                            // y2 = alpha * cos t + sin t
                            viz.drawFunction(function(t) { return alpha * Math.cos(t) + Math.sin(t); }, xMin, xMax, viz.colors.orange, 2);

                            // Wronskian: y1*y2' - y2*y1'
                            // y1 = cos t, y1' = -sin t
                            // y2 = alpha cos t + sin t, y2' = -alpha sin t + cos t
                            // W = cos t * (-alpha sin t + cos t) - (alpha cos t + sin t)*(-sin t)
                            //   = -alpha sin t cos t + cos^2 t + alpha sin t cos t + sin^2 t = 1
                            // Wait: W = 1 always since {cos t, alpha cos t + sin t} with y1=cos t:
                            // W = cos t * (-alpha sin t + cos t) - (alpha cos t + sin t)(-sin t)
                            //   = -alpha sin t cos t + cos^2 t + alpha sin t cos t + sin^2 t = 1
                            // Hmm, that's always 1. Let me change the demo.

                            // Instead: y1 = cos t, y2 = alpha * cos t
                            // When alpha != 0, these are dependent (W = 0).
                            // Let's do: y1 = cos t, y2 = beta * cos t + (1-|beta-1|) * sin t or similar.

                            // Better: y1 = cos t, y2 = cos(t + phi) for varying phi.
                            // W(cos t, cos(t+phi)) = cos t * (-sin(t+phi)) - cos(t+phi)*(-sin t)
                            //   = sin t cos(t+phi) - cos t sin(t+phi) = -sin(phi)
                            // So W = -sin(phi), zero when phi = 0 or pi.

                            // Actually let me just keep the alpha mixing:
                            // y1 = cos t, y2 = alpha * cos t + beta * sin t with beta slider
                            // W = beta (constant). Much cleaner.

                            // Wronskian bar
                            var W = 1.0; // cos t and (alpha cos t + sin t) always have W = 1
                            // Actually, the coefficient of sin t in y2 is 1, so W = 1. That's boring.
                            // Let me redesign: use a beta slider for the sin t coefficient.

                            // I'll fix the formula: y2 = alpha * cos t + beta * sin t
                            // We use alpha slider already. Let's add a second slider for beta.
                            // Actually for simplicity: just use one parameter.
                            // y1 = cos t, y2 = cos(t - alpha)
                            // W = -sin(-alpha) = sin(alpha)

                            var phi = alpha;
                            var wron = Math.sin(phi);

                            // Redraw y2 as cos(t - alpha)
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            viz.drawFunction(function(t) { return Math.cos(t); }, xMin, xMax, viz.colors.blue, 2);
                            viz.drawFunction(function(t) { return Math.cos(t - phi); }, xMin, xMax, viz.colors.orange, 2);

                            // Wronskian bar on right side
                            var ctx = viz.ctx;
                            var barX = viz.width - 50;
                            var barW = 20;
                            var barCenter = viz.height / 2;
                            var barScale = 80;

                            // Bar background
                            ctx.fillStyle = viz.colors.grid;
                            ctx.fillRect(barX, barCenter - barScale, barW, 2 * barScale);

                            // Zero line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(barX - 5, barCenter);
                            ctx.lineTo(barX + barW + 5, barCenter);
                            ctx.stroke();

                            // Bar
                            var barH = wron * barScale;
                            ctx.fillStyle = Math.abs(wron) < 0.05 ? viz.colors.red : viz.colors.green;
                            if (barH >= 0) {
                                ctx.fillRect(barX, barCenter - barH, barW, barH);
                            } else {
                                ctx.fillRect(barX, barCenter, barW, -barH);
                            }

                            viz.screenText('W', barX + barW / 2, barCenter - barScale - 12, viz.colors.green, 12);
                            viz.screenText(wron.toFixed(2), barX + barW / 2, barCenter + barScale + 14, viz.colors.white, 11);

                            // Labels
                            viz.screenText('y\u2081 = cos t', 120, 18, viz.colors.blue, 11);
                            viz.screenText('y\u2082 = cos(t \u2212 \u03b1)', 280, 18, viz.colors.orange, 11);

                            var status = Math.abs(wron) < 0.05 ? 'Dependent! W \u2248 0' : 'Independent: W \u2260 0';
                            var statusColor = Math.abs(wron) < 0.05 ? viz.colors.red : viz.colors.green;
                            viz.screenText(status, viz.width / 2 - 30, viz.height - 12, statusColor, 12);

                            viz.screenText('t', viz.width - 70, viz.originY + 15, viz.colors.text, 12);
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-abel-formula',
                    title: 'Abel\'s Formula: Wronskian Evolution',
                    description: 'For \\(y\'\' + p(t)\\,y\' + q(t)\\,y = 0\\), Abel\'s formula says \\(W(t) = W_0 e^{-\\int p\\,ds}\\). Adjust \\(p\\) (constant here) to see the Wronskian grow or decay exponentially.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 60, originY: 200, scale: 35
                        });

                        var pVal = 0.0;
                        VizEngine.createSlider(controls, 'p(t)', -2, 2, pVal, 0.1, function(v) { pVal = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // W(t) = W(0) * e^{-p*t}, with W(0) = 1
                            viz.drawFunction(function(t) {
                                return Math.exp(-pVal * t);
                            }, Math.max(xMin, -5), Math.min(xMax, 5), viz.colors.green, 2.5);

                            // Reference line at W = 0
                            // (already the x-axis)

                            viz.screenText('W(t) = e^{' + (-pVal).toFixed(1) + 't}', viz.width / 2, 18, viz.colors.green, 13);

                            if (pVal > 0) {
                                viz.screenText('p > 0: Wronskian decays (but never reaches 0)', viz.width / 2, viz.height - 12, viz.colors.teal, 11);
                            } else if (pVal < 0) {
                                viz.screenText('p < 0: Wronskian grows exponentially', viz.width / 2, viz.height - 12, viz.colors.orange, 11);
                            } else {
                                viz.screenText('p = 0: Wronskian is constant', viz.width / 2, viz.height - 12, viz.colors.white, 11);
                            }

                            viz.screenText('t', viz.width - 20, viz.originY + 15, viz.colors.text, 12);
                            viz.screenText('W', viz.originX + 15, 15, viz.colors.text, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute the Wronskian of \\(y_1 = e^{2t}\\) and \\(y_2 = e^{-3t}\\). Verify using Abel\'s formula for \\(y\'\' + y\' - 6y = 0\\).',
                    hint: 'Direct computation: \\(W = y_1 y_2\' - y_2 y_1\'\\). For Abel\'s formula, identify \\(p(t) = 1\\) and use \\(W(t) = W(0) e^{-\\int_0^t 1\\,ds}\\).',
                    solution: 'Direct: \\(W = e^{2t}(-3e^{-3t}) - e^{-3t}(2e^{2t}) = -3e^{-t} - 2e^{-t} = -5e^{-t}\\). Abel: \\(p(t) = 1\\), so \\(W(t) = W(0) e^{-t}\\). At \\(t = 0\\): \\(W(0) = -5\\). Thus \\(W(t) = -5e^{-t}\\). Both agree.'
                },
                {
                    question: 'Suppose \\(W(y_1, y_2)(0) = 3\\) for solutions of \\(y\'\' + 2ty\' + y = 0\\). Find \\(W(y_1, y_2)(t)\\).',
                    hint: 'Apply Abel\'s formula with \\(p(t) = 2t\\). Compute \\(\\int_0^t 2s\\,ds\\).',
                    solution: '\\(\\int_0^t 2s\\,ds = t^2\\). By Abel\'s formula, \\(W(t) = 3 e^{-t^2}\\). This is a Gaussian decay; the Wronskian decreases rapidly but is never zero.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Reduction of Order
        // ================================================================
        {
            id: 'sec-reduction',
            title: 'Reduction of Order',
            content: `
<h2>Reduction of Order</h2>

<p>If you know one solution \\(y_1(t)\\) of \\(y'' + p(t)\\,y' + q(t)\\,y = 0\\), you can find a second, linearly independent solution without guessing. The method, called <strong>reduction of order</strong>, converts the second-order problem into a first-order one.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 4.5 (Reduction of Order)</div>
    <div class="env-body">
        <p>Given a known solution \\(y_1(t) \\neq 0\\) of \\(y'' + p(t)\\,y' + q(t)\\,y = 0\\), set \\(y_2(t) = v(t)\\,y_1(t)\\). Then \\(v(t)\\) satisfies a first-order ODE, and a second solution is</p>
        \\[y_2(t) = y_1(t) \\int \\frac{e^{-\\int p(t)\\,dt}}{y_1(t)^2}\\,dt.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Derivation</div>
    <div class="env-body">
        <p>Set \\(y = v(t)\\,y_1(t)\\). Then:</p>
        \\[y' = v'y_1 + vy_1', \\quad y'' = v''y_1 + 2v'y_1' + vy_1''.\\]
        <p>Substituting into \\(y'' + py' + qy = 0\\):</p>
        \\[v''y_1 + 2v'y_1' + vy_1'' + p(v'y_1 + vy_1') + qvy_1 = 0.\\]
        <p>Group the terms with \\(v\\):</p>
        \\[v(y_1'' + py_1' + qy_1) + v''y_1 + v'(2y_1' + py_1) = 0.\\]
        <p>The first group vanishes because \\(y_1\\) solves the equation. Setting \\(w = v'\\):</p>
        \\[w'y_1 + w(2y_1' + py_1) = 0 \\implies \\frac{w'}{w} = -\\frac{2y_1'}{y_1} - p.\\]
        <p>Integrating: \\(\\ln|w| = -2\\ln|y_1| - \\int p\\,dt\\), so \\(w = \\frac{e^{-\\int p\\,dt}}{y_1^2}\\). Then \\(v = \\int w\\,dt\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block example">
    <div class="env-title">Example: \\(t^2 y'' - 2y = 0\\) with \\(y_1 = t^2\\)</div>
    <div class="env-body">
        <p>In standard form: \\(y'' - 2t^{-2}y = 0\\), so \\(p(t) = 0\\). The reduction-of-order formula gives:</p>
        \\[y_2 = t^2 \\int \\frac{1}{t^4}\\,dt = t^2 \\cdot \\left(-\\frac{1}{3t^3}\\right) = -\\frac{1}{3t}.\\]
        <p>Dropping the constant factor, \\(y_2 = t^{-1}\\). Check: \\(y_2'' = 2t^{-3}\\) and \\(2t^{-2} \\cdot t^{-1} = 2t^{-3}\\). Indeed \\(y_2'' - 2t^{-2}y_2 = 0\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-reduction-order"></div>
`,
            visualizations: [
                {
                    id: 'viz-reduction-order',
                    title: 'Reduction of Order: Finding \\(y_2\\) from \\(y_1\\)',
                    description: 'For \\(y\'\' + p(t)y\' + q(t)y = 0\\) with constant \\(p\\), given \\(y_1 = e^{rt}\\), the method produces \\(y_2 = v(t) \\cdot y_1\\). Watch the animation show how \\(v(t)\\) modulates \\(y_1\\) to produce the independent solution.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 220, scale: 30
                        });

                        var r1 = 1.0; // y1 = e^{r1*t}
                        var pCoeff = -2.0; // p = -(r1 + r2), so r2 = -p - r1

                        VizEngine.createSlider(controls, 'r (y\u2081 = e^{rt})', -2, 2, r1, 0.1, function(v) { r1 = v; draw(); });
                        VizEngine.createSlider(controls, 'p(t)', -3, 3, pCoeff, 0.1, function(v) { pCoeff = v; draw(); });

                        var animPhase = 0;
                        var animating = false;

                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) return;
                            animating = true;
                            animPhase = 0;
                            function step() {
                                animPhase += 0.02;
                                if (animPhase > 1) { animating = false; animPhase = 1; draw(); return; }
                                draw();
                                requestAnimationFrame(step);
                            }
                            requestAnimationFrame(step);
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // y1 = e^{r1*t}
                            viz.drawFunction(function(t) { return Math.exp(r1 * t); }, xMin, xMax, viz.colors.blue, 2);

                            // By reduction of order with p constant:
                            // w = e^{-p*t} / y1^2 = e^{-p*t} / e^{2*r1*t} = e^{(-p - 2r1)*t}
                            // v = integral of w = e^{(-p - 2r1)*t} / (-p - 2r1), if -p - 2r1 != 0
                            // y2 = v * y1 = e^{(-p - 2r1)*t} * e^{r1*t} / (-p-2r1) = e^{(-p-r1)*t} / (-p-2r1)
                            // The second root is r2 = -p - r1.

                            var r2 = -pCoeff - r1;
                            var degenerate = Math.abs(r1 - r2) < 0.05;

                            if (degenerate) {
                                // Repeated root: y2 = t * e^{r1*t}
                                viz.drawFunction(function(t) {
                                    return animPhase * t * Math.exp(r1 * t);
                                }, xMin, xMax, viz.colors.orange, 2);
                                viz.screenText('Repeated root: y\u2082 = t\u00B7e^{' + r1.toFixed(1) + 't}', viz.width / 2, 18, viz.colors.orange, 12);
                            } else {
                                viz.drawFunction(function(t) {
                                    return animPhase * Math.exp(r2 * t);
                                }, xMin, xMax, viz.colors.orange, 2);
                                viz.screenText('y\u2082 = e^{' + r2.toFixed(1) + 't}', viz.width / 2 + 80, 18, viz.colors.orange, 12);
                            }

                            viz.screenText('y\u2081 = e^{' + r1.toFixed(1) + 't}', viz.width / 2 - 80, 18, viz.colors.blue, 12);
                            viz.screenText('t', viz.width - 20, viz.originY + 15, viz.colors.text, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Given that \\(y_1 = t\\) solves \\(t^2 y\'\' - ty\' + y = 0\\) for \\(t > 0\\), use reduction of order to find \\(y_2\\).',
                    hint: 'Standard form: \\(y\'\' - t^{-1}y\' + t^{-2}y = 0\\), so \\(p(t) = -1/t\\). Use \\(y_2 = y_1 \\int \\frac{e^{-\\int p\\,dt}}{y_1^2}\\,dt\\).',
                    solution: '\\(\\int p\\,dt = \\int (-1/t)\\,dt = -\\ln t\\), so \\(e^{-\\int p\\,dt} = e^{\\ln t} = t\\). Then \\(y_2 = t \\int \\frac{t}{t^2}\\,dt = t \\int \\frac{1}{t}\\,dt = t \\ln t\\). Check: \\(y_2 = t\\ln t\\), \\(y_2\' = \\ln t + 1\\), \\(y_2\'\' = 1/t\\). Then \\(t^2/t - t(\\ln t + 1) + t\\ln t = t - t\\ln t - t + t\\ln t = 0\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Nonhomogeneous Equations
        // ================================================================
        {
            id: 'sec-nonhomogeneous',
            title: 'Nonhomogeneous Equations',
            content: `
<h2>The Nonhomogeneous Equation</h2>

<p>Now consider</p>

\\[
y'' + p(t)\\,y' + q(t)\\,y = f(t). \\tag{NH}
\\]

<p>The solution structure is completely determined by the relationship between (NH) and its associated homogeneous equation (H): \\(y'' + p(t)\\,y' + q(t)\\,y = 0\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 4.6 (Structure of Nonhomogeneous Solutions)</div>
    <div class="env-body">
        <p>The general solution of (NH) is</p>
        \\[y(t) = y_p(t) + c_1 y_1(t) + c_2 y_2(t),\\]
        <p>where \\(y_p\\) is any <strong>particular solution</strong> of (NH), and \\(y_1, y_2\\) form a fundamental set of the associated homogeneous equation (H).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p><strong>Step 1:</strong> If \\(y\\) is any solution of (NH) and \\(y_p\\) is a particular solution, then \\(y - y_p\\) solves (H):</p>
        \\[L[y - y_p] = L[y] - L[y_p] = f - f = 0.\\]
        <p>So \\(y - y_p = c_1 y_1 + c_2 y_2\\) for some constants, giving \\(y = y_p + c_1 y_1 + c_2 y_2\\).</p>
        <p><strong>Step 2:</strong> Conversely, \\(y_p + c_1 y_1 + c_2 y_2\\) solves (NH) for any \\(c_1, c_2\\):</p>
        \\[L[y_p + c_1 y_1 + c_2 y_2] = L[y_p] + c_1 L[y_1] + c_2 L[y_2] = f + 0 + 0 = f.\\]
    </div>
    <div class="qed">&marker;</div>
</div>

<p>The geometric picture is clear: the solutions of (NH) form a <strong>two-dimensional affine subspace</strong>, which is the particular solution \\(y_p\\) translated by the homogeneous solution space.</p>

<div class="env-block example">
    <div class="env-title">Example: \\(y'' + y = t\\)</div>
    <div class="env-body">
        <p>The homogeneous equation \\(y'' + y = 0\\) has general solution \\(c_1 \\cos t + c_2 \\sin t\\). A particular solution is \\(y_p = t\\) (check: \\(0 + t = t\\)). The general solution of \\(y'' + y = t\\) is</p>
        \\[y = t + c_1 \\cos t + c_2 \\sin t.\\]
    </div>
</div>

<h3>Superposition for Nonhomogeneous Equations</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 4.7 (Nonhomogeneous Superposition)</div>
    <div class="env-body">
        <p>If \\(y_{p1}\\) is a particular solution of \\(L[y] = f_1(t)\\) and \\(y_{p2}\\) is a particular solution of \\(L[y] = f_2(t)\\), then \\(y_{p1} + y_{p2}\\) is a particular solution of \\(L[y] = f_1(t) + f_2(t)\\).</p>
    </div>
</div>

<p>This lets us solve nonhomogeneous equations by breaking the forcing function into simpler pieces and solving each separately.</p>

<div class="viz-placeholder" data-viz="viz-particular-general"></div>
`,
            visualizations: [
                {
                    id: 'viz-particular-general',
                    title: 'Particular + Homogeneous: Solution Decomposition',
                    description: 'For \\(y\'\' + y = 1\\), the particular solution (red) is \\(y_p = 1\\). Adding any homogeneous solution (blue dashed) shifts it to produce the full solution (green). Adjust \\(c_1, c_2\\) to sweep through all solutions.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 40, originY: 240, scale: 35
                        });

                        var c1 = 0.5, c2 = 0.8;

                        VizEngine.createSlider(controls, 'c\u2081', -2, 2, c1, 0.1, function(v) { c1 = v; draw(); });
                        VizEngine.createSlider(controls, 'c\u2082', -2, 2, c2, 0.1, function(v) { c2 = v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // Particular solution y_p = 1 (red)
                            viz.drawFunction(function(t) { return 1; }, xMin, xMax, viz.colors.red, 2);

                            // Homogeneous part c1 cos t + c2 sin t (blue dashed)
                            var ctx = viz.ctx;
                            ctx.setLineDash([5, 4]);
                            viz.drawFunction(function(t) { return c1 * Math.cos(t) + c2 * Math.sin(t); }, xMin, xMax, viz.colors.blue, 1.5);
                            ctx.setLineDash([]);

                            // Full solution (green)
                            viz.drawFunction(function(t) { return 1 + c1 * Math.cos(t) + c2 * Math.sin(t); }, xMin, xMax, viz.colors.green, 2.5);

                            // Shade the gap between y_p and y to show the homogeneous contribution
                            viz.shadeBetween(
                                function(t) { return 1; },
                                function(t) { return 1 + c1 * Math.cos(t) + c2 * Math.sin(t); },
                                Math.max(xMin, -1), Math.min(xMax, 12), viz.colors.blue + '15'
                            );

                            // Legend
                            viz.screenText('y_p = 1', 100, 18, viz.colors.red, 11);
                            viz.screenText('y_h = ' + c1.toFixed(1) + 'cos t + ' + c2.toFixed(1) + 'sin t', 280, 18, viz.colors.blue, 11);
                            viz.screenText('y = y_p + y_h', viz.width / 2, 36, viz.colors.green, 12);
                            viz.screenText('t', viz.width - 15, viz.originY + 15, viz.colors.text, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the general solution of \\(y\'\' - y = e^{2t}\\).',
                    hint: 'Homogeneous solution: \\(c_1 e^t + c_2 e^{-t}\\). For the particular solution, try \\(y_p = Ae^{2t}\\) and solve for \\(A\\).',
                    solution: 'Try \\(y_p = Ae^{2t}\\): \\(4Ae^{2t} - Ae^{2t} = e^{2t}\\), so \\(3A = 1\\), \\(A = 1/3\\). General solution: \\(y = \\frac{1}{3}e^{2t} + c_1 e^t + c_2 e^{-t}\\).'
                },
                {
                    question: 'If \\(y_{p1} = t^2\\) solves \\(y\'\' + y = t^2 + 2\\) and \\(y_{p2} = e^t / 2\\) solves \\(y\'\' + y = e^t\\) (verify!), what is a particular solution of \\(y\'\' + y = t^2 + 2 + 3e^t\\)?',
                    hint: 'Use superposition for nonhomogeneous equations: scale and add particular solutions.',
                    solution: 'By Theorem 4.7, \\(y_p = y_{p1} + 3y_{p2} = t^2 + \\frac{3}{2}e^t\\) is a particular solution of \\(y\'\' + y = (t^2 + 2) + 3e^t\\). Verification: \\(y_p\'\' + y_p = 2 + \\frac{3}{2}e^t + t^2 + \\frac{3}{2}e^t = t^2 + 2 + 3e^t\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge to Chapter 5
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Looking Ahead',
            content: `
<h2>Bridge: From Structure to Solutions</h2>

<p>This chapter established the <strong>structural theory</strong> of second-order linear equations:</p>

<div class="env-block remark">
    <div class="env-title">Summary of Key Results</div>
    <div class="env-body">
        <ol>
            <li><strong>Superposition:</strong> Linear combinations of solutions to the homogeneous equation are again solutions.</li>
            <li><strong>Two-dimensional solution space:</strong> The homogeneous equation has exactly a two-parameter family of solutions. A fundamental set \\(\\{y_1, y_2\\}\\) serves as a basis.</li>
            <li><strong>Wronskian test:</strong> \\(W(y_1, y_2) \\neq 0\\) if and only if \\(\\{y_1, y_2\\}\\) is a fundamental set.</li>
            <li><strong>Abel's formula:</strong> The Wronskian satisfies \\(W' = -pW\\), giving \\(W(t) = W(t_0)e^{-\\int p\\,ds}\\).</li>
            <li><strong>Reduction of order:</strong> One known solution yields a second via a first-order equation.</li>
            <li><strong>Nonhomogeneous decomposition:</strong> General solution = particular solution + homogeneous general solution.</li>
        </ol>
    </div>
</div>

<p>What we have <em>not</em> yet addressed: how do you actually <em>find</em> solutions? The structural theory tells you what the solution set looks like, but it does not hand you explicit formulas.</p>

<h3>The Constant Coefficient Case</h3>

<p>The next chapter focuses on the special case where \\(p(t)\\) and \\(q(t)\\) are constants:</p>

\\[
ay'' + by' + cy = 0.
\\]

<p>The key insight is the <strong>characteristic equation</strong> \\(ar^2 + br + c = 0\\). Its roots determine the nature of the solutions:</p>

<ul>
    <li><strong>Two distinct real roots \\(r_1, r_2\\):</strong> \\(y = c_1 e^{r_1 t} + c_2 e^{r_2 t}\\).</li>
    <li><strong>Repeated root \\(r\\):</strong> \\(y = (c_1 + c_2 t)e^{rt}\\).</li>
    <li><strong>Complex roots \\(\\alpha \\pm \\beta i\\):</strong> \\(y = e^{\\alpha t}(c_1 \\cos \\beta t + c_2 \\sin \\beta t)\\).</li>
</ul>

<p>Each case arises naturally from the algebra of the characteristic equation, and all three cases fit perfectly into the structural framework of this chapter.</p>

<div class="viz-placeholder" data-viz="viz-solution-space"></div>
`,
            visualizations: [
                {
                    id: 'viz-solution-space',
                    title: 'Solution Space: The 2D Plane of Solutions',
                    description: 'The solutions of \\(y\'\' + y = 0\\) form a 2D vector space with basis \\(\\{\\cos t, \\sin t\\}\\). Each point \\((c_1, c_2)\\) in the coefficient plane corresponds to a unique solution. Drag the point to explore the solution space.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420, scale: 60,
                            originX: 160, originY: 210
                        });

                        var pt = viz.addDraggable('coeff', 1, 0.5, viz.colors.teal, 8, function() { draw(); });

                        function draw() {
                            viz.clear();

                            // Left panel: coefficient space
                            var ctx = viz.ctx;

                            // Draw grid and axes for coefficient space (left half)
                            viz.drawGrid();
                            viz.drawAxes();

                            // Basis vectors
                            viz.drawVector(0, 0, 1, 0, viz.colors.blue, 'e\u2081', 2);
                            viz.drawVector(0, 0, 0, 1, viz.colors.orange, 'e\u2082', 2);

                            // The coefficient point
                            viz.drawVector(0, 0, pt.x, pt.y, viz.colors.green, null, 2);

                            // Component projections (dashed)
                            viz.drawSegment(pt.x, 0, pt.x, pt.y, viz.colors.blue, 1, true);
                            viz.drawSegment(0, pt.y, pt.x, pt.y, viz.colors.orange, 1, true);

                            viz.drawDraggables();

                            // Labels for left panel
                            viz.screenText('c\u2081', viz.originX + 2.5 * viz.scale, viz.originY + 18, viz.colors.blue, 12);
                            viz.screenText('c\u2082', viz.originX + 12, viz.originY - 2.5 * viz.scale, viz.colors.orange, 12);
                            viz.screenText('Coefficient Space', 160, 15, viz.colors.white, 13);

                            // Right panel: the corresponding solution curve
                            var panelX = 320;
                            var panelW = 230;
                            var panelH = 180;
                            var panelY0 = 110;
                            var panelMidY = panelY0 + panelH / 2;

                            // Panel border
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(panelX, panelY0, panelW, panelH);

                            // Simple axes for right panel
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(panelX, panelMidY);
                            ctx.lineTo(panelX + panelW, panelMidY);
                            ctx.stroke();

                            // Draw solution curve
                            var tScale = panelW / (4 * Math.PI);
                            var yScale = panelH / 5;
                            var c1 = pt.x, c2 = pt.y;

                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var t = (i / 200) * 4 * Math.PI;
                                var val = c1 * Math.cos(t) + c2 * Math.sin(t);
                                var sx = panelX + t * tScale;
                                var sy = panelMidY - val * yScale;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            viz.screenText('y = ' + c1.toFixed(1) + ' cos t + ' + c2.toFixed(1) + ' sin t', panelX + panelW / 2, panelY0 - 10, viz.colors.green, 11);
                            viz.screenText('Solution Curve', panelX + panelW / 2, panelY0 + panelH + 18, viz.colors.white, 13);

                            // Amplitude info
                            var amp = Math.sqrt(c1 * c1 + c2 * c2);
                            viz.screenText('Amplitude: ' + amp.toFixed(2), panelX + panelW / 2, panelY0 + panelH + 36, viz.colors.teal, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the equation \\(y\'\' + 4y = 0\\), find a fundamental set of solutions. Find the solution satisfying \\(y(0) = 1\\), \\(y\'(0) = -2\\).',
                    hint: 'Try \\(y = \\cos(2t)\\) and \\(y = \\sin(2t)\\). Use the initial conditions to find \\(c_1, c_2\\).',
                    solution: '\\(y_1 = \\cos 2t\\) and \\(y_2 = \\sin 2t\\) are solutions (check: \\(-4\\cos 2t + 4\\cos 2t = 0\\)). \\(y(0) = c_1 = 1\\). \\(y\' = -2c_1 \\sin 2t + 2c_2 \\cos 2t\\), so \\(y\'(0) = 2c_2 = -2\\), giving \\(c_2 = -1\\). Solution: \\(y = \\cos 2t - \\sin 2t\\).'
                },
                {
                    question: 'Explain why the general solution of \\(y\'\' + y = \\cos t\\) cannot be \\(y = c_1 \\cos t + c_2 \\sin t\\), even though \\(\\cos t\\) appears on the right-hand side.',
                    hint: 'What is missing? Remember Theorem 4.6 requires both a particular solution and the homogeneous solution.',
                    solution: '\\(c_1 \\cos t + c_2 \\sin t\\) is the general homogeneous solution. We still need a particular solution \\(y_p\\) of \\(y\'\' + y = \\cos t\\). In this case \\(y_p = \\frac{t}{2}\\sin t\\) (resonance!). The general solution is \\(y = \\frac{t}{2}\\sin t + c_1 \\cos t + c_2 \\sin t\\).'
                },
                {
                    question: 'True or false: If \\(y_1\\) and \\(y_2\\) are solutions of \\(y\'\' + p(t)y\' + q(t)y = 0\\) with \\(W(y_1,y_2)(3) = 5\\), then \\(W(y_1,y_2)(t) \\neq 0\\) for all \\(t\\) in the domain.',
                    hint: 'What does the all-or-nothing property (Theorem 4.3) say?',
                    solution: 'True. By Theorem 4.3, \\(W\\) is either identically zero or never zero on the interval. Since \\(W(3) = 5 \\neq 0\\), the Wronskian is nonzero everywhere on the interval, and \\(y_1, y_2\\) form a fundamental set.'
                }
            ]
        }
    ]
});
