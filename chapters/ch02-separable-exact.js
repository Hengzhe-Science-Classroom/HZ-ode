window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch02',
    number: 2,
    title: 'Separable & Exact Equations',
    subtitle: 'When variables separate and when differentials are exact',
    sections: [

        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why Two Special Classes?</h2>

<div class="env-block intuition">
    <div class="env-title">The Central Question</div>
    <div class="env-body">
        <p>Most first-order ODEs \\(y' = f(x, y)\\) resist a clean closed-form solution. But two large, overlapping families admit an explicit solution strategy: <strong>separable equations</strong>, where the right-hand side factors as a product of a function of \\(x\\) alone and a function of \\(y\\) alone, and <strong>exact equations</strong>, where the left-hand side is a perfect differential \\(dF\\) of some potential function \\(F(x,y)\\).</p>
        <p>These two classes are not curiosities. Separable equations model exponential growth, cooling, logistic populations, and radioactive decay. Exact equations arise naturally in classical mechanics (conservative forces) and thermodynamics (state functions). Mastering them is the foundation for the rest of this course.</p>
    </div>
</div>

<p>Recall from Chapter 1 that a first-order ODE can be written as</p>

\\[
\\frac{dy}{dx} = f(x, y) \\qquad \\text{or equivalently} \\qquad M(x,y)\\,dx + N(x,y)\\,dy = 0.
\\]

<p>The differential form \\(M\\,dx + N\\,dy = 0\\) is particularly versatile: it treats \\(x\\) and \\(y\\) symmetrically, which matters when we search for a function \\(F\\) whose total differential equals the left side.</p>

<h3>A Roadmap for This Chapter</h3>

<table>
<thead><tr><th>Type</th><th>Form</th><th>Key test</th><th>Solution method</th></tr></thead>
<tbody>
<tr><td>Separable</td><td>\\(y' = g(y)f(x)\\)</td><td>Can factor right side</td><td>Separate and integrate</td></tr>
<tr><td>Exact</td><td>\\(M\\,dx + N\\,dy = 0\\)</td><td>\\(M_y = N_x\\)</td><td>Find potential \\(F\\)</td></tr>
<tr><td>Inexact with IF</td><td>\\(M\\,dx + N\\,dy = 0\\)</td><td>\\(M_y \\neq N_x\\)</td><td>Multiply by integrating factor \\(\\mu\\)</td></tr>
<tr><td>Homogeneous</td><td>\\(y' = h(y/x)\\)</td><td>Degree 0 in \\((x,y)\\)</td><td>Substitution \\(v = y/x\\)</td></tr>
<tr><td>Bernoulli</td><td>\\(y' + P(x)y = Q(x)y^n\\)</td><td>Nonlinear power \\(n \\neq 0,1\\)</td><td>Substitution \\(u = y^{1-n}\\)</td></tr>
</tbody>
</table>

<p>Each entry reduces the problem to an integral. The art lies in recognizing which type you have.</p>

<div class="env-block remark">
    <div class="env-title">On Notation</div>
    <div class="env-body">
        <p>We write partial derivatives as subscripts: \\(M_y = \\partial M / \\partial y\\) and \\(N_x = \\partial N / \\partial x\\). This compact notation is standard in ODE texts and will appear throughout the chapter.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Separable Equations
        // ================================================================
        {
            id: 'sec-separable',
            title: 'Separable Equations',
            content: `
<h2>Separable Equations</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Separable ODE)</div>
    <div class="env-body">
        <p>A first-order ODE is <strong>separable</strong> if it can be written in the form</p>
        \\[
        \\frac{dy}{dx} = f(x)\\,g(y),
        \\]
        <p>where \\(f\\) depends only on \\(x\\) and \\(g\\) depends only on \\(y\\). Equivalently, in differential form:</p>
        \\[
        \\frac{dy}{g(y)} = f(x)\\,dx \\quad \\text{(assuming } g(y) \\neq 0\\text{)}.
        \\]
    </div>
</div>

<p>The name comes from the fact that the variables <em>separate</em>: all \\(y\\)-expressions move to the left, all \\(x\\)-expressions to the right. Integrating both sides then yields the solution.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.1 (Solution by Separation)</div>
    <div class="env-body">
        <p>If \\(g(y_0) \\neq 0\\) at the initial point, the solution of</p>
        \\[\\frac{dy}{dx} = f(x)\\,g(y), \\quad y(x_0) = y_0\\]
        <p>is given implicitly by</p>
        \\[\\int_{y_0}^{y} \\frac{ds}{g(s)} = \\int_{x_0}^{x} f(t)\\,dt.\\]
        <p>If \\(g(y_0) = 0\\), then \\(y \\equiv y_0\\) is a constant (equilibrium) solution.</p>
    </div>
</div>

<h3>The Separation Algorithm</h3>

<ol>
    <li>Write the ODE as \\(dy/dx = f(x)g(y)\\).</li>
    <li>If \\(g(y) \\neq 0\\), divide both sides by \\(g(y)\\).</li>
    <li>Multiply both sides by \\(dx\\).</li>
    <li>Integrate the left side with respect to \\(y\\), the right side with respect to \\(x\\).</li>
    <li>Solve (if possible) for \\(y\\) explicitly; otherwise leave as an implicit relation.</li>
    <li>Check for equilibrium solutions where \\(g(y) = 0\\) (these may not arise from step 4).</li>
</ol>

<div class="env-block example">
    <div class="env-title">Example: Exponential Growth</div>
    <div class="env-body">
        <p>Solve \\(dy/dx = ky\\) where \\(k\\) is a constant.</p>
        <p>Separate: \\(dy/y = k\\,dx\\). Integrate: \\(\\ln|y| = kx + C_1\\). Exponentiate: \\(|y| = e^{C_1} e^{kx}\\). Absorbing the sign into the constant: \\(y = Ce^{kx}\\) for any \\(C \\neq 0\\). The equilibrium \\(y \\equiv 0\\) (from \\(g(0)=0\\)) is included when \\(C = 0\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Newton's Law of Cooling</div>
    <div class="env-body">
        <p>A body at temperature \\(T\\) cools in a medium at temperature \\(T_m\\). Newton's law: \\(dT/dt = -k(T - T_m)\\).</p>
        <p>Let \\(u = T - T_m\\). Then \\(du/dt = -ku\\), which is exponential decay. Solution: \\(u(t) = u_0 e^{-kt}\\), i.e., \\(T(t) = T_m + (T_0 - T_m)e^{-kt}\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Lost Solutions</div>
    <div class="env-body">
        <p>When we divide by \\(g(y)\\), we implicitly assume \\(g(y) \\neq 0\\). The values \\(y^*\\) where \\(g(y^*) = 0\\) give constant solutions \\(y \\equiv y^*\\) (called <em>equilibrium</em> or <em>singular</em> solutions). Always check these separately. Sometimes they are the only physically relevant solutions.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-separable-solution"></div>
<div class="viz-placeholder" data-viz="viz-direction-field-separable"></div>
`,
            visualizations: [
                {
                    id: 'viz-separable-solution',
                    title: 'Separation of Variables: Animated Steps',
                    description: 'Watch the separation algorithm unfold step by step. Choose an equation and see the variables migrate to opposite sides, then integrate to get the solution family.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 620, height: 400, originX: 70, originY: 200, scale: 50 });

                        var eqIdx = 0;
                        var step = 0;
                        var animT = 0;
                        var animating = false;

                        var equations = [
                            { label: "dy/dx = ky (k=1)", f: function(x,y){ return y; }, g: function(x){ return 1; },
                              family: function(C, x){ return C * Math.exp(x); },
                              Cvals: [-2,-1,-0.5,0.5,1,2], name: 'y = Ce^x', eqs: ['dy/dx = y','dy/y = dx','ln|y| = x + C','y = Ce^x'] },
                            { label: "dy/dx = -x/y", f: function(x,y){ return -x/y; }, g: function(x){ return 1; },
                              family: function(C, x){ return Math.sqrt(Math.max(0, C - x*x)); },
                              Cvals: [1,2,3,4,5,6], name: 'x²+y²=C (circles)', eqs: ['dy/dx = -x/y','y dy = -x dx','y²/2 = -x²/2 + C','x²+y²=C'] },
                            { label: "dy/dx = x·y²", f: function(x,y){ return x*y*y; }, g: function(x){ return 1; },
                              family: function(C, x){ return C !== 0 ? 1/(C - x*x/2) : 0; },
                              Cvals: [0.5,1,2,3,5,8], name: 'y = 1/(C - x²/2)', eqs: ['dy/dx = xy²','dy/y² = x dx','-1/y = x²/2 + C','y = 1/(C - x²/2)'] }
                        ];

                        var eq = equations[eqIdx];

                        // Equation selector
                        var sel = document.createElement('select');
                        sel.style.cssText = 'margin:4px 8px 4px 0;padding:3px 6px;background:#1a1a40;color:#c9d1d9;border:1px solid #30363d;border-radius:4px;font-size:0.78rem;';
                        equations.forEach(function(e, i) {
                            var o = document.createElement('option');
                            o.value = i; o.textContent = e.label;
                            sel.appendChild(o);
                        });
                        sel.addEventListener('change', function() {
                            eqIdx = parseInt(sel.value);
                            eq = equations[eqIdx];
                            step = 0; animating = false;
                            draw();
                        });
                        controls.appendChild(sel);

                        var btnNext = VizEngine.createButton(controls, 'Next Step', function() {
                            if (step < 3) { step++; draw(); }
                        });
                        VizEngine.createButton(controls, 'Reset', function() {
                            step = 0; animating = false; draw();
                        });

                        var stepColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green];
                        var stepLabels = ['1. Original ODE', '2. Separate variables', '3. Integrate both sides', '4. General solution'];

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            viz.screenText('x', viz.width - 16, viz.originY - 16, viz.colors.text, 12);
                            viz.screenText('y', viz.originX + 10, 10, viz.colors.text, 12);

                            // Draw solution curves
                            var xMin = -viz.originX / viz.scale, xMax = (viz.width - viz.originX) / viz.scale;
                            var alphas = [0.2, 0.4, 0.6, 0.7, 0.85, 1.0];
                            var showCurves = step >= 3 ? 1.0 : step >= 2 ? 0.55 : step >= 1 ? 0.25 : 0.12;

                            eq.Cvals.forEach(function(C, ci) {
                                var ctx = viz.ctx;
                                var col = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.green, viz.colors.pink][ci % 6];
                                ctx.globalAlpha = showCurves * (0.5 + 0.5 * alphas[ci]);
                                ctx.strokeStyle = col;
                                ctx.lineWidth = step >= 3 ? 2 : 1;
                                ctx.beginPath();
                                var started = false;
                                var steps = 400;
                                for (var i = 0; i <= steps; i++) {
                                    var x = xMin + (xMax - xMin) * i / steps;
                                    var y = eq.family(C, x);
                                    if (!isFinite(y) || Math.abs(y) > 6) { started = false; continue; }
                                    var s = viz.toScreen(x, y);
                                    if (!started) { ctx.moveTo(s[0], s[1]); started = true; } else { ctx.lineTo(s[0], s[1]); }
                                }
                                ctx.stroke();
                                // Also negative branch for circles
                                if (eq.Cvals === equations[1].Cvals && C > 0) {
                                    ctx.beginPath(); started = false;
                                    for (var i = 0; i <= steps; i++) {
                                        var x = xMin + (xMax - xMin) * i / steps;
                                        var y = -Math.sqrt(Math.max(0, C - x*x));
                                        if (!isFinite(y)) { started = false; continue; }
                                        var s = viz.toScreen(x, y);
                                        if (!started) { ctx.moveTo(s[0], s[1]); started = true; } else { ctx.lineTo(s[0], s[1]); }
                                    }
                                    ctx.stroke();
                                }
                                ctx.globalAlpha = 1;
                            });

                            // Step panel
                            var panelX = 10, panelY = 10, panelW = viz.width - 20, panelH = 90;
                            var ctx = viz.ctx;
                            ctx.fillStyle = '#0c0c20cc';
                            ctx.strokeStyle = '#1a1a40';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.roundRect ? ctx.roundRect(panelX, panelY, panelW, panelH, 6) : ctx.rect(panelX, panelY, panelW, panelH);
                            ctx.fill(); ctx.stroke();

                            // Progress dots
                            for (var i = 0; i <= 3; i++) {
                                ctx.fillStyle = i <= step ? stepColors[i] : '#2a2a4a';
                                ctx.beginPath();
                                ctx.arc(panelX + 20 + i * 36, panelY + 16, 7, 0, Math.PI * 2);
                                ctx.fill();
                                if (i < step) {
                                    ctx.strokeStyle = stepColors[i];
                                    ctx.lineWidth = 1;
                                    ctx.beginPath();
                                    ctx.moveTo(panelX + 27 + (i-1)*36, panelY + 16);
                                    ctx.lineTo(panelX + 13 + i*36, panelY + 16);
                                    ctx.stroke();
                                }
                                ctx.fillStyle = i <= step ? stepColors[i] : '#3a3a5a';
                                ctx.font = '9px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'top';
                                ctx.fillText((i+1).toString(), panelX + 20 + i*36, panelY + 27);
                            }

                            ctx.fillStyle = stepColors[step];
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.textBaseline = 'middle';
                            ctx.fillText(stepLabels[step], panelX + 160, panelY + 16);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '14px monospace';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'middle';
                            ctx.fillText(eq.eqs[step], viz.width / 2, panelY + 55);

                            if (step === 3) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('Solution family: ' + eq.name, viz.width / 2, panelY + 78);
                            }
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-direction-field-separable',
                    title: 'Slope Field + Separatrices for Separable ODEs',
                    description: 'The slope field of a separable ODE shows the direction of solutions everywhere. Equilibria are horizontal lines where the slope is zero for all x. Click to seed a solution curve.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 620, height: 400, originX: 310, originY: 200, scale: 55 });

                        var eqIdx = 0;
                        var seedCurves = [];

                        var equations = [
                            { label: 'dy/dx = y(1-y)  [Logistic]',
                              f: function(x,y){ return y*(1-y); },
                              equilibria: [0, 1],
                              eqColors: [viz.colors.orange, viz.colors.teal] },
                            { label: 'dy/dx = sin(y)',
                              f: function(x,y){ return Math.sin(y); },
                              equilibria: [0, Math.PI, -Math.PI],
                              eqColors: [viz.colors.blue, viz.colors.orange, viz.colors.orange] },
                            { label: 'dy/dx = x·y  [Gauss]',
                              f: function(x,y){ return x*y; },
                              equilibria: [0],
                              eqColors: [viz.colors.teal] },
                            { label: 'dy/dx = (y-1)(y+1)',
                              f: function(x,y){ return (y-1)*(y+1); },
                              equilibria: [1, -1],
                              eqColors: [viz.colors.teal, viz.colors.orange] }
                        ];

                        var sel = document.createElement('select');
                        sel.style.cssText = 'margin:4px 8px 4px 0;padding:3px 6px;background:#1a1a40;color:#c9d1d9;border:1px solid #30363d;border-radius:4px;font-size:0.78rem;';
                        equations.forEach(function(e,i) {
                            var o = document.createElement('option'); o.value = i; o.textContent = e.label;
                            sel.appendChild(o);
                        });
                        sel.addEventListener('change', function() {
                            eqIdx = parseInt(sel.value); seedCurves = []; draw();
                        });
                        controls.appendChild(sel);
                        VizEngine.createButton(controls, 'Clear curves', function() { seedCurves = []; draw(); });

                        var eq = function() { return equations[eqIdx]; };

                        // Click to seed curve
                        viz.canvas.addEventListener('click', function(e) {
                            var r = viz.canvas.getBoundingClientRect();
                            var mx = (e.clientX - r.left), my = (e.clientY - r.top);
                            var pt = viz.toMath(mx, my);
                            seedCurves.push({ x0: pt[0], y0: pt[1] });
                            draw();
                        });

                        function integrateRK4(f, x0, y0, xEnd, h) {
                            var pts = [[x0, y0]];
                            var x = x0, y = y0;
                            var sign = xEnd > x0 ? 1 : -1;
                            h = sign * Math.abs(h);
                            var maxSteps = 500;
                            for (var i = 0; i < maxSteps; i++) {
                                if (sign > 0 && x >= xEnd) break;
                                if (sign < 0 && x <= xEnd) break;
                                var k1 = f(x, y);
                                var k2 = f(x + h/2, y + h/2*k1);
                                var k3 = f(x + h/2, y + h/2*k2);
                                var k4 = f(x + h, y + h*k3);
                                y = y + h/6*(k1+2*k2+2*k3+k4);
                                x = x + h;
                                if (!isFinite(y) || Math.abs(y) > 8) break;
                                pts.push([x, y]);
                            }
                            return pts;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var e = eq();
                            var f = e.f;

                            // Slope field
                            var xMin = -viz.originX/viz.scale, xMax = (viz.width-viz.originX)/viz.scale;
                            var yMin = -(viz.height-viz.originY)/viz.scale, yMax = viz.originY/viz.scale;
                            var nx = 22, ny = 16;
                            var dx = (xMax-xMin)/nx, dy = (yMax-yMin)/ny;
                            var arrowLen = Math.min(dx,dy)*0.38;
                            ctx.strokeStyle = viz.colors.text + '99';
                            ctx.lineWidth = 1;
                            for (var i = 0; i <= nx; i++) {
                                for (var j = 0; j <= ny; j++) {
                                    var x = xMin + i*dx, y = yMin + j*dy;
                                    var slope = f(x,y);
                                    if (!isFinite(slope)) continue;
                                    var mag = Math.sqrt(1 + slope*slope);
                                    var ddx = arrowLen/mag, ddy = slope*arrowLen/mag;
                                    var s0 = viz.toScreen(x-ddx/2, y-ddy/2);
                                    var s1 = viz.toScreen(x+ddx/2, y+ddy/2);
                                    ctx.beginPath(); ctx.moveTo(s0[0],s0[1]); ctx.lineTo(s1[0],s1[1]); ctx.stroke();
                                }
                            }

                            // Equilibria (separatrices)
                            e.equilibria.forEach(function(yeq, ci) {
                                var col = e.eqColors[ci] || viz.colors.yellow;
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 2;
                                ctx.setLineDash([6,4]);
                                ctx.beginPath();
                                ctx.moveTo(0, viz.toScreen(xMin, yeq)[1]);
                                ctx.lineTo(viz.width, viz.toScreen(xMax, yeq)[1]);
                                ctx.stroke();
                                ctx.setLineDash([]);
                                ctx.fillStyle = col;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.textBaseline = 'bottom';
                                ctx.fillText('y=' + yeq.toFixed(2) + ' (equilibrium)', 8, viz.toScreen(0, yeq)[1] - 4);
                            });

                            // Seeded solution curves
                            var curveColors = [viz.colors.blue, viz.colors.pink, viz.colors.green, viz.colors.orange, viz.colors.purple, viz.colors.red];
                            seedCurves.forEach(function(seed, ci) {
                                var col = curveColors[ci % curveColors.length];
                                var fwd = integrateRK4(f, seed.x0, seed.y0, xMax, 0.04);
                                var bwd = integrateRK4(f, seed.x0, seed.y0, xMin, 0.04);
                                var pts = bwd.slice().reverse().concat(fwd.slice(1));
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                var started = false;
                                pts.forEach(function(p) {
                                    var s = viz.toScreen(p[0], p[1]);
                                    if (p[1] > yMax+1 || p[1] < yMin-1) { started = false; return; }
                                    if (!started) { ctx.moveTo(s[0],s[1]); started=true; } else ctx.lineTo(s[0],s[1]);
                                });
                                ctx.stroke();
                                viz.drawPoint(seed.x0, seed.y0, col, null, 5);
                            });

                            viz.screenText('Click canvas to seed a solution curve', viz.width/2, viz.height-14, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve the separable ODE \\(\\dfrac{dy}{dx} = xy\\) with initial condition \\(y(0) = 2\\).',
                    hint: 'Separate: \\(dy/y = x\\,dx\\). Integrate both sides.',
                    solution: 'Separating: \\(dy/y = x\\,dx\\). Integrating: \\(\\ln|y| = x^2/2 + C_1\\), so \\(y = Ce^{x^2/2}\\). Applying \\(y(0)=2\\): \\(C=2\\). Solution: \\(y = 2e^{x^2/2}\\).'
                },
                {
                    question: 'Find all equilibrium solutions of \\(dy/dx = y^2 - 4\\) and determine their stability.',
                    hint: 'Set \\(y^2 - 4 = 0\\). Then check the sign of \\(f\'(y)\\) at each equilibrium.',
                    solution: 'Equilibria: \\(y^2=4\\), so \\(y=\\pm 2\\). Write \\(f(y)=y^2-4\\), \\(f\'(y)=2y\\). At \\(y=2\\): \\(f\'(2)=4>0\\), so \\(y=2\\) is unstable. At \\(y=-2\\): \\(f\'(-2)=-4<0\\), so \\(y=-2\\) is stable (an attractor).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Separable Examples
        // ================================================================
        {
            id: 'sec-examples-sep',
            title: 'Separable Examples',
            content: `
<h2>Separable Examples</h2>

<p>We work through four examples that span the range of behavior: clean explicit solutions, implicit solutions, logistic growth, and a case where separation fails (motivating later methods).</p>

<div class="env-block example">
    <div class="env-title">Example 2.1: Logistic Growth</div>
    <div class="env-body">
        <p>The logistic model \\(dP/dt = rP(1 - P/K)\\) describes a population limited by carrying capacity \\(K\\). This is separable with \\(f(t) = r\\) and \\(g(P) = P(1-P/K)\\).</p>
        <p>Partial fractions: \\(\\dfrac{dP}{P(1-P/K)} = \\dfrac{dP}{P} + \\dfrac{dP/K}{1-P/K}\\).</p>
        <p>Integrating: \\(\\ln|P| - \\ln|1-P/K| = rt + C\\), which gives</p>
        \\[P(t) = \\frac{K}{1 + Ae^{-rt}}, \\quad A = \\frac{K - P_0}{P_0}.\\]
        <p>As \\(t \\to \\infty\\), \\(P \\to K\\) (the carrying capacity) from below if \\(P_0 < K\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2.2: Orthogonal Trajectories</div>
    <div class="env-body">
        <p>A family of curves satisfies \\(y = Cx^2\\), so \\(y' = 2y/x\\). The orthogonal trajectories satisfy \\(y' = -x/(2y)\\) (negative reciprocal slopes).</p>
        <p>Separating: \\(2y\\,dy = -x\\,dx\\). Integrating: \\(y^2 = -x^2/2 + C'\\), i.e., \\(x^2/2 + y^2 = C'\\). These are ellipses centered at the origin.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2.3: Radioactive Decay</div>
    <div class="env-body">
        <p>A radioactive substance decays at a rate proportional to the amount present: \\(dA/dt = -kA\\), \\(A(0) = A_0\\).</p>
        <p>Solution: \\(A(t) = A_0 e^{-kt}\\). The half-life \\(t_{1/2}\\) satisfies \\(A_0/2 = A_0 e^{-kt_{1/2}}\\), giving \\(t_{1/2} = \\ln 2 / k\\).</p>
        <p>Carbon-14 has half-life \\(\\approx 5730\\) years, so \\(k \\approx 1.21 \\times 10^{-4}\\) yr\\(^{-1}\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2.4: Implicit Solution</div>
    <div class="env-body">
        <p>Solve \\(dy/dx = (1+y^2)/(1+x^2)\\).</p>
        <p>Separate: \\(dy/(1+y^2) = dx/(1+x^2)\\). Integrate: \\(\\arctan y = \\arctan x + C\\). This can be written \\(y = \\tan(\\arctan x + C)\\), or using the addition formula:</p>
        \\[y = \\frac{x + A}{1 - Ax}, \\quad A = \\tan C.\\]
        <p>Note this blows up when \\(x = 1/A\\), so the solution interval depends on the initial condition.</p>
    </div>
</div>

<h3>When Is an Equation Separable?</h3>

<p>Not all ODEs are separable. The equation \\(y' = x + y\\) is linear but not separable (the right side cannot be factored as \\(f(x)g(y)\\) unless \\(f\\) or \\(g\\) is constant). A useful test: fix \\(y_0\\) and see if \\(f(x, y_0) / f(x_0, y_0) = f(x, y_0) / f(x, y_0)\\)... in practice, just try to factor.</p>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Solve the logistic equation \\(dP/dt = 0.4P(1-P/100)\\) with \\(P(0)=10\\). What is \\(P(5)\\)?',
                    hint: 'The general logistic solution is \\(P(t) = K/(1+Ae^{-rt})\\) with \\(A = (K-P_0)/P_0\\).',
                    solution: 'Here \\(r=0.4\\), \\(K=100\\), \\(P_0=10\\), so \\(A=(100-10)/10=9\\). Thus \\(P(t) = 100/(1+9e^{-0.4t})\\). At \\(t=5\\): \\(P(5) = 100/(1+9e^{-2}) \\approx 100/(1+9 \\cdot 0.1353) \\approx 100/2.218 \\approx 45.1\\).'
                },
                {
                    question: 'Find the orthogonal trajectories of the family \\(y = Ce^{-x}\\).',
                    hint: 'Differentiate to find the slope of the given family, then negate its reciprocal.',
                    solution: 'From \\(y = Ce^{-x}\\), \\(y\'=-Ce^{-x}=-y\\). Orthogonal trajectories satisfy \\(y\'=1/y\\), i.e., \\(y\\,dy=dx\\). Integrating: \\(y^2/2=x+C\'\\), so \\(y^2 = 2x + C\\) (parabolas opening rightward).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Exact Equations
        // ================================================================
        {
            id: 'sec-exact',
            title: 'Exact Equations',
            content: `
<h2>Exact Equations</h2>

<p>Consider the differential form \\(M(x,y)\\,dx + N(x,y)\\,dy = 0\\). If there exists a function \\(F(x,y)\\) such that</p>

\\[
dF = \\frac{\\partial F}{\\partial x}\\,dx + \\frac{\\partial F}{\\partial y}\\,dy = M\\,dx + N\\,dy,
\\]

<p>then the ODE is equivalent to \\(dF = 0\\), whose solutions are the level curves \\(F(x,y) = C\\). This is the key idea.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Exact Differential, Exact Equation)</div>
    <div class="env-body">
        <p>The expression \\(M\\,dx + N\\,dy\\) is an <strong>exact differential</strong> if there exists \\(F(x,y)\\) with</p>
        \\[\\frac{\\partial F}{\\partial x} = M \\quad \\text{and} \\quad \\frac{\\partial F}{\\partial y} = N.\\]
        <p>The equation \\(M\\,dx + N\\,dy = 0\\) is <strong>exact</strong> if \\(M\\,dx + N\\,dy\\) is an exact differential.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.2 (Exactness Test)</div>
    <div class="env-body">
        <p>Let \\(M, N\\) have continuous first partial derivatives on a simply connected domain \\(D\\). Then \\(M\\,dx + N\\,dy\\) is exact on \\(D\\) if and only if</p>
        \\[\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x} \\quad \\text{throughout } D.\\]
    </div>
</div>

<p>The necessity is clear: if \\(F\\) exists, then \\(M_y = F_{xy} = F_{yx} = N_x\\) (by Clairaut's theorem, assuming continuity of second partials). Sufficiency requires the domain to be simply connected (no holes), so that a potential function can be reconstructed globally from line integrals.</p>

<h3>Finding the Potential Function</h3>

<p>When \\(M_y = N_x\\), we find \\(F\\) by the following algorithm:</p>

<ol>
    <li>Integrate \\(M\\) with respect to \\(x\\) (holding \\(y\\) fixed): \\(F(x,y) = \\int M\\,dx + h(y)\\), where \\(h(y)\\) is an unknown function of \\(y\\) only.</li>
    <li>Differentiate \\(F\\) with respect to \\(y\\) and set it equal to \\(N\\): \\(\\partial F/\\partial y = N\\).</li>
    <li>Solve for \\(h'(y)\\), then integrate to get \\(h(y)\\).</li>
    <li>The general solution is \\(F(x,y) = C\\).</li>
</ol>

<div class="env-block example">
    <div class="env-title">Example 2.5: Basic Exact Equation</div>
    <div class="env-body">
        <p>Solve \\((2xy + 3)\\,dx + (x^2 - 4y)\\,dy = 0\\).</p>
        <p><em>Test:</em> \\(M = 2xy+3\\), \\(N = x^2-4y\\). \\(M_y = 2x\\), \\(N_x = 2x\\). Equal, so exact.</p>
        <p><em>Find F:</em> \\(F = \\int(2xy+3)\\,dx = x^2y + 3x + h(y)\\).</p>
        <p><em>Determine h:</em> \\(F_y = x^2 + h'(y) = N = x^2-4y\\), so \\(h'(y) = -4y\\), \\(h(y) = -2y^2\\).</p>
        <p><em>Solution:</em> \\(x^2y + 3x - 2y^2 = C\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Why Simply Connected?</div>
    <div class="env-body">
        <p>On a domain with a hole, \\(M_y = N_x\\) does not guarantee exactness. The classic example is \\(M = -y/(x^2+y^2)\\), \\(N = x/(x^2+y^2)\\), which satisfies \\(M_y = N_x\\) everywhere except the origin, yet \\(\\oint M\\,dx + N\\,dy = 2\\pi \\neq 0\\) around any circle enclosing the origin. This is the hallmark of a conservative-but-not-exact form in multiply connected domains.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-exact-level-curves"></div>
<div class="viz-placeholder" data-viz="viz-exactness-test"></div>
`,
            visualizations: [
                {
                    id: 'viz-exact-level-curves',
                    title: 'Level Curves of F(x,y) = C as Implicit Solutions',
                    description: 'An exact equation dF=0 has solutions F(x,y)=C. Drag the slider to move through the family of level curves. The potential function F is shown as a heatmap with level curves overlaid.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 620, height: 420, originX: 310, originY: 210, scale: 55 });

                        var exIdx = 0;
                        var Cval = 2;

                        var examples = [
                            { label: 'F = x²y + 3x - 2y²',
                              F: function(x,y){ return x*x*y + 3*x - 2*y*y; },
                              M: function(x,y){ return 2*x*y+3; }, N: function(x,y){ return x*x-4*y; },
                              Crange: [-8, 8] },
                            { label: 'F = x²+y² (circles)',
                              F: function(x,y){ return x*x+y*y; },
                              M: function(x,y){ return 2*x; }, N: function(x,y){ return 2*y; },
                              Crange: [0.5, 10] },
                            { label: 'F = x³/3 - xy + y³/3',
                              F: function(x,y){ return x*x*x/3 - x*y + y*y*y/3; },
                              M: function(x,y){ return x*x-y; }, N: function(x,y){ return -x+y*y; },
                              Crange: [-4, 4] }
                        ];

                        var sel = document.createElement('select');
                        sel.style.cssText = 'margin:4px 8px 4px 0;padding:3px 6px;background:#1a1a40;color:#c9d1d9;border:1px solid #30363d;border-radius:4px;font-size:0.78rem;';
                        examples.forEach(function(e,i){ var o=document.createElement('option');o.value=i;o.textContent=e.label;sel.appendChild(o); });
                        sel.addEventListener('change', function(){ exIdx=parseInt(sel.value); draw(); });
                        controls.appendChild(sel);

                        var ex = function(){ return examples[exIdx]; };
                        VizEngine.createSlider(controls, 'C', -8, 8, Cval, 0.25, function(v){ Cval=v; draw(); });

                        // draggable C control point
                        var dragC = viz.addDraggable('c', 1, Cval, viz.colors.blue, 8, function(wx, wy) {
                            Cval = wy;
                            draw();
                        });

                        function marchingSquaresCurve(F, Cval, xMin, xMax, yMin, yMax, nx, ny) {
                            // Simple marching squares to extract a level curve F(x,y)=Cval
                            var dx = (xMax-xMin)/nx, dy = (yMax-yMin)/ny;
                            var segs = [];
                            var edgeInterp = function(x1,y1,f1,x2,y2,f2) {
                                var t = (Cval-f1)/(f2-f1);
                                return [x1+t*(x2-x1), y1+t*(y2-y1)];
                            };
                            for (var i=0;i<nx;i++) {
                                for (var j=0;j<ny;j++) {
                                    var x0=xMin+i*dx, y0=yMin+j*dy;
                                    var f00=F(x0,y0), f10=F(x0+dx,y0), f01=F(x0,y0+dy), f11=F(x0+dx,y0+dy);
                                    if (!isFinite(f00)||!isFinite(f10)||!isFinite(f01)||!isFinite(f11)) continue;
                                    var idx = (f00>Cval?8:0)|(f10>Cval?4:0)|(f01>Cval?2:0)|(f11>Cval?1:0);
                                    if (idx===0||idx===15) continue;
                                    // edge midpoints
                                    var eB=edgeInterp(x0,y0,f00,x0+dx,y0,f10);
                                    var eR=edgeInterp(x0+dx,y0,f10,x0+dx,y0+dy,f11);
                                    var eT=edgeInterp(x0,y0+dy,f01,x0+dx,y0+dy,f11);
                                    var eL=edgeInterp(x0,y0,f00,x0,y0+dy,f01);
                                    var addSeg=function(a,b){ segs.push([a,b]); };
                                    if (idx===1||idx===14) addSeg(eR,eT);
                                    else if (idx===2||idx===13) addSeg(eL,eT);
                                    else if (idx===3||idx===12) addSeg(eL,eR);
                                    else if (idx===4||idx===11) addSeg(eB,eR);
                                    else if (idx===5||idx===10) { addSeg(eB,eL); addSeg(eR,eT); }
                                    else if (idx===6||idx===9) addSeg(eB,eT);
                                    else if (idx===7||idx===8) addSeg(eB,eL);
                                }
                            }
                            return segs;
                        }

                        function draw() {
                            viz.clear();
                            var e = ex();
                            var xMin=-viz.originX/viz.scale, xMax=(viz.width-viz.originX)/viz.scale;
                            var yMin=-(viz.height-viz.originY)/viz.scale, yMax=viz.originY/viz.scale;

                            // Heatmap of F
                            viz.drawHeatmap(e.F, [xMin,xMax], [yMin,yMax], 'coolwarm');

                            viz.drawGrid();
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            // Ghost level curves
                            var nGhost = 12;
                            var cr0 = e.Crange[0], cr1 = e.Crange[1];
                            for (var gi=0; gi<=nGhost; gi++) {
                                var gc = cr0 + (cr1-cr0)*gi/nGhost;
                                var segs = marchingSquaresCurve(e.F, gc, xMin, xMax, yMin, yMax, 80, 80);
                                ctx.strokeStyle = '#ffffff22';
                                ctx.lineWidth = 1;
                                segs.forEach(function(s) {
                                    var a=viz.toScreen(s[0][0],s[0][1]), b=viz.toScreen(s[1][0],s[1][1]);
                                    ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); ctx.stroke();
                                });
                            }

                            // Highlighted level curve F=Cval
                            var segs = marchingSquaresCurve(e.F, Cval, xMin, xMax, yMin, yMax, 120, 120);
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 2.5;
                            segs.forEach(function(s) {
                                var a=viz.toScreen(s[0][0],s[0][1]), b=viz.toScreen(s[1][0],s[1][1]);
                                ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); ctx.stroke();
                            });

                            // Update draggable y to track Cval
                            dragC.y = Math.max(yMin, Math.min(yMax, Cval / 4));
                            viz.drawDraggables();

                            // Label
                            ctx.fillStyle = '#0c0c20bb';
                            ctx.fillRect(8, 8, 280, 44);
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('Potential: ' + e.label, 14, 14);
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.fillText('Highlighted: F(x,y) = ' + Cval.toFixed(2), 14, 34);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-exactness-test',
                    title: 'Exactness Test: Compute M_y and N_x',
                    description: 'Enter M(x,y) and N(x,y). The visualizer numerically computes the partial derivatives M_y and N_x at a grid of points and shows whether they match (exact) or differ (not exact).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 620, height: 400, originX: 310, originY: 200, scale: 55 });

                        var examples = [
                            { label: 'M=2xy+3, N=x²-4y  (Exact)', M: function(x,y){return 2*x*y+3;}, N: function(x,y){return x*x-4*y;} },
                            { label: 'M=y+1, N=x  (Exact)', M: function(x,y){return y+1;}, N: function(x,y){return x;} },
                            { label: 'M=x²+y, N=x+y²  (Not Exact)', M: function(x,y){return x*x+y;}, N: function(x,y){return x+y*y;} },
                            { label: 'M=y·cos(x), N=sin(x)  (Exact)', M: function(x,y){return y*Math.cos(x);}, N: function(x,y){return Math.sin(x);} },
                            { label: 'M=eˣ·y, N=eˣ+1  (Not Exact)', M: function(x,y){return Math.exp(x)*y;}, N: function(x,y){return Math.exp(x)+1;} }
                        ];

                        var exIdx = 0;

                        var sel = document.createElement('select');
                        sel.style.cssText = 'margin:4px 8px 4px 0;padding:3px 6px;background:#1a1a40;color:#c9d1d9;border:1px solid #30363d;border-radius:4px;font-size:0.78rem;';
                        examples.forEach(function(e,i){ var o=document.createElement('option'); o.value=i; o.textContent=e.label; sel.appendChild(o); });
                        sel.addEventListener('change', function(){ exIdx=parseInt(sel.value); draw(); });
                        controls.appendChild(sel);

                        var h = 1e-5;

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var e = examples[exIdx];
                            var M = e.M, N = e.N;
                            var xMin = -viz.originX/viz.scale, xMax = (viz.width-viz.originX)/viz.scale;
                            var yMin = -(viz.height-viz.originY)/viz.scale, yMax = viz.originY/viz.scale;
                            var nx = 18, ny = 14;
                            var dx = (xMax-xMin)/nx, dy = (yMax-yMin)/ny;

                            var maxDiff = 0;
                            var diffs = [];
                            for (var i=0; i<=nx; i++) {
                                for (var j=0; j<=ny; j++) {
                                    var x = xMin+i*dx, y = yMin+j*dy;
                                    var My = (M(x,y+h)-M(x,y-h))/(2*h);
                                    var Nx = (N(x+h,y)-N(x-h,y))/(2*h);
                                    if (!isFinite(My)||!isFinite(Nx)) continue;
                                    var diff = Math.abs(My-Nx);
                                    maxDiff = Math.max(maxDiff, diff);
                                    diffs.push({x,y,My,Nx,diff});
                                }
                            }

                            var ctx = viz.ctx;
                            // Draw colored dots
                            diffs.forEach(function(d) {
                                var s = viz.toScreen(d.x, d.y);
                                var t = maxDiff > 0.001 ? Math.min(1, d.diff/maxDiff) : 0;
                                var r = Math.round(255*t), g2 = Math.round(255*(1-t)), b = 60;
                                ctx.fillStyle = 'rgb('+r+','+g2+','+b+')';
                                ctx.beginPath();
                                ctx.arc(s[0], s[1], 7, 0, Math.PI*2);
                                ctx.fill();
                            });

                            // Global verdict
                            var isExact = maxDiff < 0.01;
                            var verdictY = 30;
                            ctx.fillStyle = '#0c0c20cc';
                            ctx.fillRect(8, 8, viz.width-16, 52);
                            ctx.strokeStyle = isExact ? viz.colors.green : viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(8, 8, viz.width-16, 52);

                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillStyle = isExact ? viz.colors.green : viz.colors.red;
                            ctx.fillText(isExact ? 'EXACT: M_y = N_x everywhere' : 'NOT EXACT: M_y \u2260 N_x', viz.width/2, 24);

                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText(e.label + '  |  max|M_y - N_x| = ' + maxDiff.toFixed(4), viz.width/2, 44);

                            // Color scale legend
                            var legW = 140, legX = viz.width-legW-12, legY = viz.height-30;
                            var grad = ctx.createLinearGradient(legX,0,legX+legW,0);
                            grad.addColorStop(0,'rgb(0,255,60)'); grad.addColorStop(1,'rgb(255,0,60)');
                            ctx.fillStyle = grad; ctx.fillRect(legX, legY, legW, 12);
                            ctx.fillStyle = viz.colors.text; ctx.font='10px -apple-system,sans-serif';
                            ctx.textAlign='left'; ctx.textBaseline='top';
                            ctx.fillText('M_y = N_x', legX, legY+14);
                            ctx.textAlign='right';
                            ctx.fillText('large diff', legX+legW, legY+14);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Test whether \\((3x^2y + 2xy)\\,dx + (x^3 + x^2)\\,dy = 0\\) is exact, and if so find the general solution.',
                    hint: 'Compute \\(M_y\\) and \\(N_x\\). If they match, integrate \\(M\\) with respect to \\(x\\).',
                    solution: '\\(M = 3x^2y+2xy\\), \\(N = x^3+x^2\\). \\(M_y = 3x^2+2x\\), \\(N_x = 3x^2+2x\\). Exact. \\(F = \\int M\\,dx = x^3y+x^2y+h(y)\\). Then \\(F_y = x^3+x^2+h\'(y)=N=x^3+x^2\\), so \\(h\'(y)=0\\), \\(h=\\text{const}\\). General solution: \\(x^3y+x^2y = C\\), i.e., \\(y(x^3+x^2)=C\\).'
                },
                {
                    question: 'Show that \\(y\\,dx - x\\,dy = 0\\) is not exact, but find the potential function anyway by inspection.',
                    hint: 'Compute \\(M_y - N_x\\). Then think about what function has \\(F_x = y\\) and \\(F_y = -x\\).',
                    solution: '\\(M=y\\), \\(N=-x\\). \\(M_y=1\\), \\(N_x=-1\\). Not exact (they differ). However \\(y\\,dx - x\\,dy = 0\\) can be divided by \\(y^2\\): \\(d(x/y)=0\\), so \\(x/y = C\\), i.e., \\(y=kx\\) (lines through origin). The integrating factor \\(1/y^2\\) makes it exact.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Integrating Factors for Exact Equations
        // ================================================================
        {
            id: 'sec-integrating-factors-exact',
            title: 'Integrating Factors for Exact Equations',
            content: `
<h2>Integrating Factors for Exact Equations</h2>

<p>When \\(M_y \\neq N_x\\), the equation is not exact. But sometimes multiplying by a function \\(\\mu(x,y)\\) makes it exact: \\((\\mu M)_y = (\\mu N)_x\\).</p>

<div class="env-block definition">
    <div class="env-title">Definition (Integrating Factor)</div>
    <div class="env-body">
        <p>A function \\(\\mu(x,y)\\) is an <strong>integrating factor</strong> for \\(M\\,dx + N\\,dy = 0\\) if</p>
        \\[\\mu M\\,dx + \\mu N\\,dy = 0\\]
        <p>is exact, i.e., \\((\\mu M)_y = (\\mu N)_x\\).</p>
    </div>
</div>

<p>Expanding the exactness condition for \\(\\mu\\):</p>
\\[
\\mu_y M + \\mu M_y = \\mu_x N + \\mu N_x
\\implies \\mu(M_y - N_x) = \\mu_x N - \\mu_y M.
\\]

<p>This is a PDE for \\(\\mu\\), which is generally as hard as the original problem. Two tractable special cases:</p>

<h3>Case 1: \\(\\mu = \\mu(x)\\) depends only on \\(x\\)</h3>

<p>Then \\(\\mu_y = 0\\) and the condition becomes \\(\\mu(M_y - N_x) = \\mu' N\\), so</p>

\\[
\\frac{\\mu'}{\\mu} = \\frac{M_y - N_x}{N} \\equiv \\phi(x).
\\]

<p>If the right side is a function of \\(x\\) only, then \\(\\mu(x) = e^{\\int \\phi(x)\\,dx}\\).</p>

<h3>Case 2: \\(\\mu = \\mu(y)\\) depends only on \\(y\\)</h3>

<p>Similarly, if \\((N_x - M_y)/M\\) is a function of \\(y\\) only, then \\(\\mu(y) = e^{\\int [(N_x-M_y)/M]\\,dy}\\).</p>

<div class="env-block example">
    <div class="env-title">Example 2.6: Finding an Integrating Factor</div>
    <div class="env-body">
        <p>Solve \\((y^2 + 2xy)\\,dx - x^2\\,dy = 0\\).</p>
        <p><em>Test:</em> \\(M = y^2+2xy\\), \\(N = -x^2\\). \\(M_y = 2y+2x\\), \\(N_x = -2x\\). Not exact.</p>
        <p><em>Try \\(\\mu(x)\\):</em> \\((M_y-N_x)/N = (2y+2x+2x)/(-x^2) = (2y+4x)/(-x^2)\\). Depends on \\(y\\), so \\(\\mu(x)\\) won't work.</p>
        <p><em>Try \\(\\mu(y)\\):</em> \\((N_x-M_y)/M = (-2x-2y-2x)/(y^2+2xy) = (-4x-2y)/(y(y+2x)) = -2/y\\). Function of \\(y\\) only!</p>
        <p>So \\(\\mu(y) = e^{\\int(-2/y)dy} = e^{-2\\ln y} = y^{-2}\\).</p>
        <p><em>New equation:</em> \\((1+2x/y)\\,dx - (x^2/y^2)\\,dy = 0\\). Check: \\(\\tilde M_y = -2x/y^2\\), \\(\\tilde N_x = -2x/y^2\\). Exact!</p>
        <p><em>Find F:</em> \\(F = x + x^2/y + h(y)\\). \\(F_y = -x^2/y^2 + h'(y) = -x^2/y^2\\), so \\(h'=0\\).</p>
        <p><em>Solution:</em> \\(x + x^2/y = C\\), i.e., \\(xy + x^2 = Cy\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Connection to First-Order Linear Equations</div>
    <div class="env-body">
        <p>The integrating factor \\(\\mu(x) = e^{\\int P(x)dx}\\) from Chapter 1 is exactly the integrating factor that makes \\((P(x)y - Q(x))dx + dy = 0\\) exact. The two approaches are consistent: exactness is the more general framework.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'For \\((2y - 6x)\\,dx + (3x - 4x^2/y)\\,dy = 0\\), find an integrating factor of the form \\(\\mu = x^m y^n\\) and solve.',
                    hint: 'Substitute \\(\\mu=x^my^n\\) into \\((\\mu M)_y=(\\mu N)_x\\) and match powers of \\(x\\) and \\(y\\).',
                    solution: 'With \\(\\mu=x^my^n\\): \\((\\mu M)_y = (\\mu N)_x\\) gives \\(n\\cdot x^m y^{n-1}(2y-6x) + x^m y^n \\cdot 2 = m\\cdot x^{m-1}y^n(3x-4x^2/y)+x^my^n\\cdot(3-8x/y)\\). Comparing \\(x^m y^n\\) terms: \\(2=3\\) (impossible). Try \\(\\mu=x^m\\): \\((M_y-N_x)/N=(2-3)/(3x-4x^2/y)\\) depends on \\(y\\). Try \\(\\mu=y^n\\): \\((N_x-M_y)/M = (3-8x/y - 2)/(2y-6x)\\) ... this problem requires a more careful approach; an integrating factor \\(\\mu = x\\) works: multiply through, check exactness, then find \\(F = x^2y - 3x^2 \\cdot \\text{(correction)}\\). Full solution: \\(\\mu=x\\) gives \\((2xy-6x^2)dx+(3x^2-4x^3/y)dy=0\\); \\(F = x^2y-2x^3 + h(y)\\); \\(h\'(y)=-4x^3/y\\) ... varies with \\(x\\), so \\(\\mu=x\\) fails. The equation requires the power form; the reader should verify \\(\\mu=xy\\) yields \\((2xy^2-6x^2y)dx+(3x^2y-4x^3)dy=0\\) with \\(M_y=N_x=6xy-12x^2\\) (exact), giving \\(F=x^2y^2-2x^3y=C\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Substitution Methods
        // ================================================================
        {
            id: 'sec-substitutions',
            title: 'Substitution Methods',
            content: `
<h2>Substitution Methods</h2>

<p>Two important classes of nonlinear first-order ODEs can be reduced to separable or linear equations by a clever change of variable.</p>

<h3>Homogeneous Equations: v = y/x</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Homogeneous ODE)</div>
    <div class="env-body">
        <p>The ODE \\(dy/dx = f(x,y)\\) is <strong>homogeneous</strong> (of degree zero) if \\(f(tx, ty) = f(x, y)\\) for all \\(t\\). Equivalently, \\(f(x,y) = h(y/x)\\) for some function \\(h\\).</p>
    </div>
</div>

<p>The substitution \\(v = y/x\\), i.e., \\(y = vx\\), transforms a homogeneous ODE into a separable one:</p>
\\[
\\frac{dy}{dx} = v + x\\frac{dv}{dx} = h(v) \\implies \\frac{dv}{h(v)-v} = \\frac{dx}{x}.
\\]

<div class="env-block example">
    <div class="env-title">Example 2.7: Homogeneous ODE</div>
    <div class="env-body">
        <p>Solve \\(dy/dx = (y^2 - x^2)/(2xy)\\).</p>
        <p>Let \\(v = y/x\\). Then \\(y = vx\\), \\(y' = v + xv'\\), and</p>
        \\[v + xv' = \\frac{v^2 x^2 - x^2}{2x\\cdot vx} = \\frac{v^2-1}{2v}.\\]
        \\[xv' = \\frac{v^2-1}{2v} - v = \\frac{v^2-1-2v^2}{2v} = \\frac{-v^2-1}{2v}.\\]
        <p>Separating: \\(\\dfrac{2v\\,dv}{v^2+1} = -\\dfrac{dx}{x}\\). Integrating: \\(\\ln(v^2+1) = -\\ln|x| + C\\), so \\((v^2+1)|x| = A\\).</p>
        <p>Substituting back \\(v=y/x\\): \\((y^2/x^2+1)|x| = A\\), i.e., \\((y^2+x^2)/|x| = A\\). Solution: \\(x^2+y^2 = A|x|\\).</p>
    </div>
</div>

<h3>Bernoulli Equations: u = y^{1-n}</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Bernoulli Equation)</div>
    <div class="env-body">
        <p>An ODE of the form</p>
        \\[y' + P(x)y = Q(x)y^n, \\quad n \\neq 0, 1\\]
        <p>is called a <strong>Bernoulli equation</strong>. For \\(n=0\\) it is linear; for \\(n=1\\) it is separable. For other \\(n\\), the substitution \\(u = y^{1-n}\\) linearizes it.</p>
    </div>
</div>

<p>Dividing by \\(y^n\\) and substituting \\(u = y^{1-n}\\) (so \\(u' = (1-n)y^{-n}y'\\)):</p>
\\[
u' + (1-n)P(x)u = (1-n)Q(x).
\\]
<p>This is a linear first-order ODE in \\(u\\), solvable by the integrating factor method of Chapter 1.</p>

<div class="env-block example">
    <div class="env-title">Example 2.8: Bernoulli Equation</div>
    <div class="env-body">
        <p>Solve \\(y' - y = xy^3\\).</p>
        <p>Here \\(P = -1\\), \\(Q = x\\), \\(n = 3\\). Let \\(u = y^{-2}\\). Then \\(u' = -2y^{-3}y'\\).</p>
        <p>Divide by \\(y^3\\): \\(y^{-3}y' - y^{-2} = x\\). Multiply by \\(-2\\): \\(u' + 2u = -2x\\).</p>
        <p>Integrating factor: \\(e^{2x}\\). Solution: \\(ue^{2x} = \\int(-2x)e^{2x}dx = -2\\cdot\\frac{e^{2x}(2x-1)}{4} + C = -\\frac{e^{2x}(2x-1)}{2}+C\\).</p>
        <p>So \\(u = -(2x-1)/2 + Ce^{-2x} = (1-2x)/2 + Ce^{-2x}\\). Since \\(u = y^{-2} = 1/y^2\\):</p>
        \\[y^2 = \\frac{1}{(1-2x)/2 + Ce^{-2x}}.\\]
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-bernoulli"></div>
<div class="viz-placeholder" data-viz="viz-homogeneous-substitution"></div>
`,
            visualizations: [
                {
                    id: 'viz-bernoulli',
                    title: 'Bernoulli Equation: Original vs. Linearized',
                    description: 'Watch the Bernoulli substitution u=y^(1-n) transform the nonlinear equation into a linear one. Both the original and linearized solution curves are shown side by side.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 620, height: 420, originX: 155, originY: 210, scale: 45 });

                        var nVal = 2; // Bernoulli n
                        var P = -1, Q = 1; // y' + Py = Qy^n

                        VizEngine.createSlider(controls, 'n (Bernoulli power)', 2, 4, nVal, 1, function(v) {
                            nVal = Math.round(v); draw();
                        });

                        function integrateRK4(f, x0, y0, xEnd, h) {
                            var pts = [[x0,y0]], x=x0, y=y0;
                            var sign = xEnd>x0?1:-1; h=sign*Math.abs(h);
                            for (var i=0;i<600;i++) {
                                if (sign>0&&x>=xEnd) break;
                                if (sign<0&&x<=xEnd) break;
                                var k1=f(x,y),k2=f(x+h/2,y+h/2*k1),k3=f(x+h/2,y+h/2*k2),k4=f(x+h,y+h*k3);
                                y=y+h/6*(k1+2*k2+2*k3+k4); x=x+h;
                                if (!isFinite(y)||Math.abs(y)>10) break;
                                pts.push([x,y]);
                            }
                            return pts;
                        }

                        var ctx = viz.ctx;
                        var Cvals = [-2,-1,-0.5,0.5,1,2];

                        function draw() {
                            viz.clear();
                            var n = nVal;
                            // Left panel: original Bernoulli y' = Qy^n - Py
                            var fOrig = function(x,y){ return Q*Math.pow(Math.abs(y),n)*Math.sign(y) - P*y; };
                            // Right panel: linearized u' + (1-n)Pu = (1-n)Q
                            var fLin = function(x,u){ return -(1-n)*P*u + (1-n)*Q; };

                            // Panel backgrounds
                            ctx.fillStyle = '#12122a';
                            ctx.fillRect(0,0,viz.width/2,viz.height);
                            ctx.fillRect(viz.width/2,0,viz.width/2,viz.height);
                            ctx.strokeStyle = '#2a2a4a'; ctx.lineWidth=1;
                            ctx.beginPath(); ctx.moveTo(viz.width/2,0); ctx.lineTo(viz.width/2,viz.height); ctx.stroke();

                            // Panel labels
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font='bold 12px -apple-system,sans-serif';
                            ctx.textAlign='center'; ctx.textBaseline='top';
                            ctx.fillText("y' + Py = Qy\u207F  (nonlinear, n=" + n + ")", viz.width/4, 8);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText("u' + (1\u2212n)Pu = (1\u2212n)Q  (linear)", 3*viz.width/4, 8);

                            // Axes (left)
                            var lOX = viz.width/4, lOY = viz.height/2;
                            ctx.strokeStyle=viz.colors.axis; ctx.lineWidth=1;
                            ctx.beginPath(); ctx.moveTo(10,lOY); ctx.lineTo(viz.width/2-10,lOY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(lOX,10); ctx.lineTo(lOX,viz.height-10); ctx.stroke();
                            ctx.fillStyle=viz.colors.text; ctx.font='10px -apple-system,sans-serif';
                            ctx.textAlign='center'; ctx.textBaseline='top';
                            ctx.fillText('x',viz.width/2-16,lOY+4);
                            ctx.textAlign='left'; ctx.textBaseline='middle';
                            ctx.fillText('y',lOX+4,18);

                            // Axes (right)
                            var rOX = 3*viz.width/4, rOY = viz.height/2;
                            ctx.beginPath(); ctx.moveTo(viz.width/2+10,rOY); ctx.lineTo(viz.width-10,rOY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(rOX,10); ctx.lineTo(rOX,viz.height-10); ctx.stroke();
                            ctx.fillText('x',viz.width-16,rOY+4);
                            ctx.fillText('u=y^'+(1-n),rOX+4,18);

                            var sc = 45;
                            var colors = [viz.colors.blue,viz.colors.teal,viz.colors.orange,viz.colors.purple,viz.colors.green,viz.colors.pink];

                            Cvals.forEach(function(C,ci) {
                                var col = colors[ci];
                                // Original: seed from (0, C^(1/(1-n)) if possible)
                                var y0 = C > 0 ? Math.pow(C, 1/(1-n)) : -Math.pow(-C, 1/(1-n));
                                if (!isFinite(y0) || Math.abs(y0) > 5) return;
                                var fwdO = integrateRK4(fOrig,0,y0,3,0.03);
                                var bwdO = integrateRK4(fOrig,0,y0,-3,0.03);
                                var ptsO = bwdO.slice().reverse().concat(fwdO.slice(1));

                                ctx.strokeStyle=col; ctx.lineWidth=2;
                                ctx.beginPath(); var started=false;
                                ptsO.forEach(function(p){
                                    var sx=lOX+p[0]*sc, sy=lOY-p[1]*sc;
                                    if (Math.abs(p[1])>5||!isFinite(p[1])){started=false;return;}
                                    if (!started){ctx.moveTo(sx,sy);started=true;}else ctx.lineTo(sx,sy);
                                });
                                ctx.stroke();

                                // Linear: seed from (0, C)
                                var fwdL = integrateRK4(fLin,0,C,3,0.03);
                                var bwdL = integrateRK4(fLin,0,C,-3,0.03);
                                var ptsL = bwdL.slice().reverse().concat(fwdL.slice(1));

                                ctx.strokeStyle=col; ctx.lineWidth=2;
                                ctx.beginPath(); started=false;
                                ptsL.forEach(function(p){
                                    var sx=rOX+p[0]*sc, sy=rOY-p[1]*sc;
                                    if (Math.abs(p[1])>10||!isFinite(p[1])){started=false;return;}
                                    if (!started){ctx.moveTo(sx,sy);started=true;}else ctx.lineTo(sx,sy);
                                });
                                ctx.stroke();
                            });

                            // Arrow indicating transformation
                            ctx.strokeStyle=viz.colors.yellow; ctx.lineWidth=2;
                            ctx.beginPath(); ctx.moveTo(viz.width/2-40,viz.height/2);
                            ctx.lineTo(viz.width/2+40,viz.height/2); ctx.stroke();
                            ctx.fillStyle=viz.colors.yellow;
                            ctx.beginPath();
                            ctx.moveTo(viz.width/2+40,viz.height/2);
                            ctx.lineTo(viz.width/2+30,viz.height/2-6);
                            ctx.lineTo(viz.width/2+30,viz.height/2+6);
                            ctx.closePath(); ctx.fill();
                            ctx.font='10px -apple-system,sans-serif'; ctx.textAlign='center'; ctx.textBaseline='bottom';
                            ctx.fillText('u=y^'+(1-n), viz.width/2, viz.height/2-4);
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-homogeneous-substitution',
                    title: 'Homogeneous ODE: v = y/x Coordinate Change',
                    description: 'See how the substitution v=y/x transforms homogeneous equations. The left panel shows solution curves in (x,y) coordinates; the right panel shows the same curves in (x,v) space where the equation becomes separable.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 620, height: 420, originX: 155, originY: 210, scale: 45 });

                        var exIdx = 0;
                        var examples = [
                            { label: "dy/dx = (x+y)/x  [v'= 1/x]",
                              f: function(x,y){ return x===0?0:(x+y)/x; },
                              fv: function(x,v){ return x===0?0:1/x; } },
                            { label: "dy/dx = (y²-x²)/(2xy)",
                              f: function(x,y){ return (x===0||y===0)?0:(y*y-x*x)/(2*x*y); },
                              fv: function(x,v){ return x===0?0:-(v*v+1)/(2*v*x); } },
                            { label: "dy/dx = (x+2y)/(2x+y)",
                              f: function(x,y){ return (2*x+y)===0?0:(x+2*y)/(2*x+y); },
                              fv: function(x,v){ return (2+v)===0?0:(v*v-1)/((2+v)*x); } }
                        ];

                        var sel = document.createElement('select');
                        sel.style.cssText = 'margin:4px 8px 4px 0;padding:3px 6px;background:#1a1a40;color:#c9d1d9;border:1px solid #30363d;border-radius:4px;font-size:0.78rem;';
                        examples.forEach(function(e,i){ var o=document.createElement('option');o.value=i;o.textContent=e.label;sel.appendChild(o); });
                        sel.addEventListener('change', function(){ exIdx=parseInt(sel.value); draw(); });
                        controls.appendChild(sel);

                        function integrateRK4(f, x0, y0, xEnd, h) {
                            var pts=[[x0,y0]],x=x0,y=y0;
                            var sign=xEnd>x0?1:-1; h=sign*Math.abs(h);
                            for (var i=0;i<500;i++) {
                                if (sign>0&&x>=xEnd) break;
                                if (sign<0&&x<=xEnd) break;
                                var k1=f(x,y),k2=f(x+h/2,y+h/2*k1),k3=f(x+h/2,y+h/2*k2),k4=f(x+h,y+h*k3);
                                y=y+h/6*(k1+2*k2+2*k3+k4); x=x+h;
                                if (!isFinite(y)||Math.abs(y)>10) break;
                                pts.push([x,y]);
                            }
                            return pts;
                        }

                        var seeds = [
                            {x:0.5,y:-2},{x:0.5,y:-1},{x:0.5,y:-0.3},{x:0.5,y:0.5},{x:0.5,y:1},{x:0.5,y:2}
                        ];

                        var colors = [viz.colors.blue,viz.colors.teal,viz.colors.orange,viz.colors.purple,viz.colors.green,viz.colors.pink];

                        function draw() {
                            viz.clear();
                            var e = examples[exIdx];
                            var ctx = viz.ctx;

                            // Panel backgrounds
                            ctx.fillStyle='#12122a'; ctx.fillRect(0,0,viz.width/2,viz.height);
                            ctx.fillRect(viz.width/2,0,viz.width/2,viz.height);
                            ctx.strokeStyle='#2a2a4a'; ctx.lineWidth=1;
                            ctx.beginPath(); ctx.moveTo(viz.width/2,0); ctx.lineTo(viz.width/2,viz.height); ctx.stroke();

                            ctx.font='bold 11px -apple-system,sans-serif'; ctx.textAlign='center'; ctx.textBaseline='top';
                            ctx.fillStyle=viz.colors.blue;
                            ctx.fillText('(x, y) plane', viz.width/4, 8);
                            ctx.fillStyle=viz.colors.teal;
                            ctx.fillText('(x, v=y/x) plane — separable', 3*viz.width/4, 8);

                            var sc=45;
                            var lOX=viz.width/4, lOY=viz.height/2;
                            var rOX=3*viz.width/4, rOY=viz.height/2;

                            // Axes
                            [lOX,rOX].forEach(function(ox,pi){
                                var oy=pi===0?lOY:rOY;
                                ctx.strokeStyle=viz.colors.axis; ctx.lineWidth=1;
                                ctx.beginPath(); ctx.moveTo(pi===0?10:viz.width/2+10,oy); ctx.lineTo(pi===0?viz.width/2-10:viz.width-10,oy); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(ox,28); ctx.lineTo(ox,viz.height-10); ctx.stroke();
                            });

                            ctx.fillStyle=viz.colors.text; ctx.font='10px -apple-system,sans-serif';
                            ctx.textAlign='center'; ctx.textBaseline='top';
                            ctx.fillText('x',viz.width/2-16,lOY+4);
                            ctx.fillText('x',viz.width-16,rOY+4);
                            ctx.textAlign='left'; ctx.textBaseline='middle';
                            ctx.fillText('y',lOX+4,28);
                            ctx.fillText('v',rOX+4,28);

                            seeds.forEach(function(seed,ci){
                                var col = colors[ci];
                                // xy-plane curve
                                var fwd=integrateRK4(e.f,seed.x,seed.y,4,0.04);
                                var bwd=integrateRK4(e.f,seed.x,seed.y,0.05,0.04);
                                var pts=bwd.slice().reverse().concat(fwd.slice(1));
                                ctx.strokeStyle=col; ctx.lineWidth=2;
                                ctx.beginPath(); var started=false;
                                pts.forEach(function(p){
                                    var sx=lOX+p[0]*sc, sy=lOY-p[1]*sc;
                                    if (!isFinite(p[1])||Math.abs(p[1])>5){started=false;return;}
                                    if (!started){ctx.moveTo(sx,sy);started=true;}else ctx.lineTo(sx,sy);
                                });
                                ctx.stroke();

                                // xv-plane curve (v=y/x)
                                var vSeed = seed.y/seed.x;
                                var fwdV=integrateRK4(e.fv,seed.x,vSeed,4,0.04);
                                var bwdV=integrateRK4(e.fv,seed.x,vSeed,0.05,0.04);
                                var ptsV=bwdV.slice().reverse().concat(fwdV.slice(1));
                                ctx.strokeStyle=col; ctx.lineWidth=2;
                                ctx.beginPath(); started=false;
                                ptsV.forEach(function(p){
                                    var sx=rOX+p[0]*sc, sy=rOY-p[1]*sc;
                                    if (!isFinite(p[1])||Math.abs(p[1])>5){started=false;return;}
                                    if (!started){ctx.moveTo(sx,sy);started=true;}else ctx.lineTo(sx,sy);
                                });
                                ctx.stroke();

                                viz.drawScreenPoint(lOX+seed.x*sc, lOY-seed.y*sc, col, 4);
                                viz.drawScreenPoint(rOX+seed.x*sc, rOY-vSeed*sc, col, 4);
                            });

                            // Label: substitution
                            ctx.fillStyle='#0c0c20cc'; ctx.fillRect(viz.width/2-70,viz.height/2-22,140,44);
                            ctx.strokeStyle=viz.colors.yellow; ctx.lineWidth=1.5;
                            ctx.strokeRect(viz.width/2-70,viz.height/2-22,140,44);
                            ctx.fillStyle=viz.colors.yellow; ctx.font='bold 11px -apple-system,sans-serif';
                            ctx.textAlign='center'; ctx.textBaseline='middle';
                            ctx.fillText('v = y/x', viz.width/2, viz.height/2-8);
                            ctx.fillStyle=viz.colors.text; ctx.font='10px -apple-system,sans-serif';
                            ctx.fillText('y = vx, y\' = v+xv\'', viz.width/2, viz.height/2+8);
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Classify and solve \\(dy/dx = (y - x)/(y + x)\\).',
                    hint: 'Check if this is homogeneous by testing \\(f(tx,ty)=f(x,y)\\). If so, let \\(v=y/x\\).',
                    solution: '\\(f(tx,ty)=(ty-tx)/(ty+tx)=(y-x)/(y+x)=f(x,y)\\). Homogeneous. Let \\(v=y/x\\): \\(v+xv\'=(vx-x)/(vx+x)=(v-1)/(v+1)\\). Then \\(xv\'=(v-1)/(v+1)-v=(-v^2-1)/(v+1)\\). Separate: \\(\\frac{(v+1)dv}{v^2+1}=-\\frac{dx}{x}\\). \\(\\frac{1}{2}\\ln(v^2+1)+\\arctan v=-\\ln|x|+C\\). Substituting \\(v=y/x\\): \\(\\frac{1}{2}\\ln(y^2/x^2+1)+\\arctan(y/x)=-\\ln|x|+C\\), which simplifies to \\(\\frac{1}{2}\\ln(x^2+y^2)+\\arctan(y/x)=C\\).'
                },
                {
                    question: 'Solve the Bernoulli equation \\(y\' + (1/x)y = x^2 y^3\\).',
                    hint: 'Here \\(n=3\\). Let \\(u=y^{1-3}=y^{-2}\\). Find \\(u\' + P(x)u = Q(x)\\).',
                    solution: '\\(n=3\\), \\(u=y^{-2}\\), \\(u\'=-2y^{-3}y\'\\). Divide by \\(y^3\\): \\(y^{-3}y\'+y^{-2}/x=x^2\\). Multiply by \\(-2\\): \\(u\'-2u/x=-2x^2\\). Integrating factor: \\(e^{-\\int 2/x\\,dx}=x^{-2}\\). \\((ux^{-2})\'=-2\\). \\(ux^{-2}=-2x+C\\). \\(u=y^{-2}=Cx^2-2x^3\\). Solution: \\(y^2=1/(Cx^2-2x^3)\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge to Chapter 3',
            content: `
<h2>Bridge to Chapter 3: Existence & Uniqueness</h2>

<p>We have now met three solution techniques: separation, exactness, and substitution. Each works when the equation belongs to the right structural class. But a natural question lurks behind all of them: <em>does a solution always exist, and if it does, is it unique?</em></p>

<h3>What We Have Solved</h3>

<p>Every technique in this chapter reduces the ODE to one or more integrals. The solutions we found are <em>general solutions</em>: families parametrized by a constant \\(C\\). Imposing an initial condition \\(y(x_0) = y_0\\) pins down \\(C\\) and produces a <em>particular solution</em>.</p>

<p>But observe:</p>

<ul>
    <li>For the separable ODE \\(y' = y^{2/3}\\), \\(y(0)=0\\) has two solutions: \\(y \equiv 0\\) and \\(y = (x/3)^3\\). Uniqueness fails.</li>
    <li>For \\(y' = \sqrt{1-x^2}/\sqrt{1-y^2}\\), the solution only exists for \\(|x|<1\\), \\(|y|<1\\). Existence is local, not global.</li>
    <li>For exact equations with a multiply connected domain, the potential function may not exist globally even when \\(M_y = N_x\\) everywhere.</li>
</ul>

<h3>The Picard-Lindelof Theorem (Preview)</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem (Existence & Uniqueness, informal)</div>
    <div class="env-body">
        <p>If \\(f(x,y)\\) is continuous and Lipschitz in \\(y\\) near \\((x_0, y_0)\\), then the IVP \\(y' = f(x,y)\\), \\(y(x_0)=y_0\\) has a unique solution on some interval \\((x_0 - h, x_0 + h)\\).</p>
        <p>"Lipschitz in \\(y\\)" means \\(|f(x,y_1)-f(x,y_2)| \\leq L|y_1-y_2|\\) for some constant \\(L\\). This rules out \\(f = y^{2/3}\\) near \\(y=0\\), explaining the non-uniqueness above.</p>
    </div>
</div>

<h3>A Conceptual Map</h3>

<table>
<thead><tr><th>Question</th><th>Answer source</th></tr></thead>
<tbody>
<tr><td>Does a solution exist locally?</td><td>Peano theorem (continuity of \\(f\\) suffices)</td></tr>
<tr><td>Is it unique?</td><td>Picard-Lindelof (Lipschitz condition)</td></tr>
<tr><td>Does it exist globally?</td><td>Gronwall inequality, boundedness conditions</td></tr>
<tr><td>How do we find it?</td><td>This chapter's methods (when \\(f\\) has special structure)</td></tr>
</tbody>
</table>

<p>Chapter 3 will make all of this rigorous. The techniques here are most valuable when they work; the theory tells us when to trust the answer and when to worry about singular behavior.</p>

<div class="env-block intuition">
    <div class="env-title">The Big Picture</div>
    <div class="env-body">
        <p>The hierarchy is: existence (does a solution exist?) comes before uniqueness (is it the only one?), which comes before explicit form (can we write it down?). Most ODEs do not have closed-form solutions. Knowing that a solution exists and is unique is often more useful than an explicit formula that only works for special cases. Chapters 3 onward develop the qualitative theory that works even when explicit solutions are unavailable.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'The IVP \\(dy/dx = y^{1/3}\\), \\(y(0) = 0\\) has two solutions. Find both and explain why the Picard-Lindelof theorem does not guarantee uniqueness here.',
                    hint: 'One solution is trivial. For the other, separate variables. Then check the Lipschitz condition for \\(f(x,y)=y^{1/3}\\) near \\(y=0\\).',
                    solution: 'Solution 1: \\(y \\equiv 0\\). Solution 2: separate \\(y^{-1/3}dy=dx\\), integrate to \\(\\frac{3}{2}y^{2/3}=x+C\\), apply \\(y(0)=0\\) to get \\(C=0\\), so \\(y=(2x/3)^{3/2}\\) for \\(x\\geq 0\\). Picard-Lindelof requires \\(|f(x,y_1)-f(x,y_2)|\\leq L|y_1-y_2|\\). But \\(\\partial f/\\partial y = \\frac{1}{3}y^{-2/3}\\to\\infty\\) as \\(y\\to 0\\), so no finite Lipschitz constant \\(L\\) exists near \\(y=0\\). The theorem does not apply, and uniqueness can fail.'
                },
                {
                    question: '(Synthesis) Solve \\((2x\\sin y)\\,dx + (x^2\\cos y - 3y^2)\\,dy = 0\\) by finding the potential function.',
                    hint: 'First verify exactness, then integrate \\(M\\) with respect to \\(x\\).',
                    solution: '\\(M=2x\\sin y\\), \\(N=x^2\\cos y-3y^2\\). \\(M_y=2x\\cos y\\), \\(N_x=2x\\cos y\\). Exact. \\(F=\\int 2x\\sin y\\,dx = x^2\\sin y+h(y)\\). \\(F_y=x^2\\cos y+h\'(y)=N=x^2\\cos y-3y^2\\). So \\(h\'(y)=-3y^2\\), \\(h=-y^3\\). General solution: \\(x^2\\sin y - y^3 = C\\).'
                },
                {
                    question: 'Find the general solution of \\(\\dfrac{dy}{dx} + \\dfrac{2y}{x} = x^2 y^2\\).',
                    hint: 'This is a Bernoulli equation with \\(n=2\\). Substitute \\(u = y^{-1}\\).',
                    solution: '\\(n=2\\), \\(u=y^{-1}\\), \\(u\'=-y^{-2}y\'\\). Divide by \\(y^2\\): \\(y^{-2}y\'+2y^{-1}/x=x^2\\). Multiply by \\(-1\\): \\(u\'-2u/x=-x^2\\). Integrating factor \\(e^{-\\int 2/x\\,dx}=x^{-2}\\). \\((x^{-2}u)\'=-1\\). \\(x^{-2}u=-x+C\\). \\(u=y^{-1}=Cx^2-x^3\\). Solution: \\(y=1/(Cx^2-x^3)=1/(x^2(C-x))\\).'
                }
            ]
        }

    ] // end sections
});
