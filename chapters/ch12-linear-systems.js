window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch12',
    number: 12,
    title: 'Systems of Linear ODEs',
    subtitle: 'From scalar to vector: eigenvalues meet differential equations',
    sections: [
        // ================================================================
        // SECTION 1: Motivation — Why Systems?
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Why Systems?',
            content: `
<h2>Why Systems?</h2>

<div class="env-block intuition">
    <div class="env-title">From One Equation to Many</div>
    <div class="env-body">
        <p>Until now, every ODE we have studied involved a single unknown function. But most real phenomena involve multiple interacting quantities: predator and prey populations, currents in an electrical network, concentrations in a chemical reaction. Each quantity satisfies its own differential equation, and the equations are <em>coupled</em>: the rate of change of one quantity depends on the others.</p>
    </div>
</div>

<p>Consider two tanks of brine connected by pipes. The salt concentration in tank 1 changes at a rate that depends on the concentration in both tanks. We get a pair of coupled first-order ODEs:</p>

\\[
\\begin{cases}
x_1' = a_{11}x_1 + a_{12}x_2 \\\\
x_2' = a_{21}x_1 + a_{22}x_2
\\end{cases}
\\]

<p>This is a <strong>system</strong> of linear ODEs. Written in matrix form:</p>

\\[
\\mathbf{x}' = A\\mathbf{x}, \\qquad \\text{where } \\mathbf{x} = \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix}, \\quad A = \\begin{pmatrix} a_{11} & a_{12} \\\\ a_{21} & a_{22} \\end{pmatrix}.
\\]

<p>This compact notation is not just cosmetic. It reveals that the entire theory of linear systems is built on linear algebra: eigenvalues, eigenvectors, and matrix decompositions determine the qualitative and quantitative behavior of solutions.</p>

<h3>Higher-Order Equations as Systems</h3>

<p>There is a second reason systems matter: every higher-order ODE can be converted into a first-order system. A single second-order equation \\(y'' + py' + qy = 0\\) becomes:</p>

\\[
\\text{Let } x_1 = y, \\; x_2 = y'. \\quad \\Rightarrow \\quad
\\begin{cases}
x_1' = x_2 \\\\
x_2' = -qx_1 - px_2
\\end{cases}
\\]

<p>So systems are not a generalization for its own sake; they are the natural language for all linear ODEs.</p>

<div class="env-block remark">
    <div class="env-title">What This Chapter Covers</div>
    <div class="env-body">
        <p>We focus on the 2D case \\(\\mathbf{x}' = A\\mathbf{x}\\) with \\(A\\) a constant \\(2 \\times 2\\) matrix. The ideas extend to \\(n \\times n\\) systems, but the 2D case gives complete geometric insight via phase portraits. We classify solutions by the eigenvalues of \\(A\\): real and distinct, complex, or repeated.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-convert-to-system"></div>
`,
            visualizations: [
                {
                    id: 'viz-convert-to-system',
                    title: 'Converting a 2nd-Order ODE to a System',
                    description: 'See how y\'\' + py\' + qy = 0 becomes a 2D system. Adjust p and q to see the companion matrix change, and watch both the scalar solution y(t) and the phase portrait (x1, x2) = (y, y\') simultaneously.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 0, originY: 0, scale: 1
                        });

                        var p = 1, q = 2;
                        VizEngine.createSlider(controls, 'p', -3, 3, p, 0.1, function(v) { p = v; draw(); });
                        VizEngine.createSlider(controls, 'q', -3, 3, q, 0.1, function(v) { q = v; draw(); });

                        function solveRK4(A, x0, dt, steps) {
                            var traj = [{ t: 0, x: x0.slice() }];
                            var x = x0.slice();
                            for (var i = 0; i < steps; i++) {
                                var k1 = [A[0][0]*x[0]+A[0][1]*x[1], A[1][0]*x[0]+A[1][1]*x[1]];
                                var xm1 = [x[0]+0.5*dt*k1[0], x[1]+0.5*dt*k1[1]];
                                var k2 = [A[0][0]*xm1[0]+A[0][1]*xm1[1], A[1][0]*xm1[0]+A[1][1]*xm1[1]];
                                var xm2 = [x[0]+0.5*dt*k2[0], x[1]+0.5*dt*k2[1]];
                                var k3 = [A[0][0]*xm2[0]+A[0][1]*xm2[1], A[1][0]*xm2[0]+A[1][1]*xm2[1]];
                                var xe = [x[0]+dt*k3[0], x[1]+dt*k3[1]];
                                var k4 = [A[0][0]*xe[0]+A[0][1]*xe[1], A[1][0]*xe[0]+A[1][1]*xe[1]];
                                x = [x[0]+dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]),
                                     x[1]+dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1])];
                                traj.push({ t: (i+1)*dt, x: x.slice() });
                            }
                            return traj;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var A = [[0, 1], [-q, -p]];

                            // Title and matrix display
                            viz.screenText("y'' + " + p.toFixed(1) + "y' + " + q.toFixed(1) + "y = 0", viz.width/2, 20, viz.colors.white, 14);
                            viz.screenText("A = [[0, 1], [" + (-q).toFixed(1) + ", " + (-p).toFixed(1) + "]]", viz.width/2, 40, viz.colors.teal, 12);

                            // Eigenvalue info
                            var tr = -p, det = q;
                            var disc = tr*tr - 4*det;
                            var eigStr;
                            if (disc >= 0) {
                                var l1 = (tr + Math.sqrt(disc))/2;
                                var l2 = (tr - Math.sqrt(disc))/2;
                                eigStr = "λ = " + l1.toFixed(2) + ", " + l2.toFixed(2) + " (real)";
                            } else {
                                var re = tr/2, im = Math.sqrt(-disc)/2;
                                eigStr = "λ = " + re.toFixed(2) + " ± " + im.toFixed(2) + "i (complex)";
                            }
                            viz.screenText(eigStr, viz.width/2, 58, viz.colors.orange, 11);

                            // Left panel: y(t) plot
                            var panelW = 250, panelH = 200;
                            var lx = 30, ly = 80;
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            ctx.strokeRect(lx, ly, panelW, panelH);
                            // axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(lx, ly + panelH/2); ctx.lineTo(lx + panelW, ly + panelH/2); ctx.stroke();
                            viz.screenText("y(t)", lx + panelW/2, ly - 8, viz.colors.blue, 11);
                            viz.screenText("t", lx + panelW + 8, ly + panelH/2, viz.colors.text, 10);

                            var traj = solveRK4(A, [1, 0], 0.02, 400);
                            var tMax = 8;
                            var yMax = 0;
                            for (var i = 0; i < traj.length; i++) {
                                if (Math.abs(traj[i].x[0]) > yMax && Math.abs(traj[i].x[0]) < 100) yMax = Math.abs(traj[i].x[0]);
                            }
                            if (yMax < 0.1) yMax = 1;
                            yMax *= 1.2;

                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i < traj.length; i++) {
                                var tx = lx + (traj[i].t / tMax) * panelW;
                                var ty = ly + panelH/2 - (traj[i].x[0] / yMax) * (panelH/2);
                                if (ty < ly - 10 || ty > ly + panelH + 10) { started = false; continue; }
                                if (!started) { ctx.moveTo(tx, ty); started = true; } else ctx.lineTo(tx, ty);
                            }
                            ctx.stroke();

                            // Right panel: phase portrait (x1, x2)
                            var rx = 300, ry = 80;
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            ctx.strokeRect(rx, ry, panelW, panelH);
                            // axes through center
                            var cx = rx + panelW/2, cy = ry + panelH/2;
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(rx, cy); ctx.lineTo(rx + panelW, cy); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(cx, ry); ctx.lineTo(cx, ry + panelH); ctx.stroke();
                            viz.screenText("Phase (y, y')", rx + panelW/2, ry - 8, viz.colors.teal, 11);
                            viz.screenText("y", rx + panelW + 8, cy, viz.colors.text, 10);
                            viz.screenText("y'", cx, ry - 2, viz.colors.text, 10, 'center', 'bottom');

                            // multiple trajectories
                            var ics = [[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,-1]];
                            var colors = [viz.colors.teal, viz.colors.blue, viz.colors.orange, viz.colors.green, viz.colors.purple, viz.colors.pink];
                            for (var ic = 0; ic < ics.length; ic++) {
                                var tr2 = solveRK4(A, ics[ic], 0.02, 500);
                                var pMax = 0;
                                for (var i = 0; i < tr2.length; i++) {
                                    pMax = Math.max(pMax, Math.abs(tr2[i].x[0]), Math.abs(tr2[i].x[1]));
                                }
                                if (pMax < 0.1) pMax = 1;
                                pMax *= 1.3;

                                ctx.strokeStyle = colors[ic]; ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                var s2 = false;
                                for (var i = 0; i < tr2.length; i++) {
                                    var sx = cx + (tr2[i].x[0] / pMax) * (panelW/2 * 0.9);
                                    var sy = cy - (tr2[i].x[1] / pMax) * (panelH/2 * 0.9);
                                    if (sx < rx || sx > rx+panelW || sy < ry || sy > ry+panelH) { s2 = false; continue; }
                                    if (!s2) { ctx.moveTo(sx, sy); s2 = true; } else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                            }

                            // Legend at bottom
                            viz.screenText("x₁ = y,  x₂ = y'  ⟹  x₁' = x₂,  x₂' = -qx₁ - px₂", viz.width/2, ly + panelH + 40, viz.colors.white, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Systems x' = Ax
        // ================================================================
        {
            id: 'sec-systems',
            title: "The System x' = Ax",
            content: `
<h2>The System \\(\\mathbf{x}' = A\\mathbf{x}\\)</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Linear System)</div>
    <div class="env-body">
        <p>A <strong>first-order linear system with constant coefficients</strong> is</p>
        \\[
        \\mathbf{x}'(t) = A\\mathbf{x}(t), \\qquad \\mathbf{x}(0) = \\mathbf{x}_0,
        \\]
        <p>where \\(A\\) is a constant \\(n \\times n\\) matrix and \\(\\mathbf{x}(t) \\in \\mathbb{R}^n\\).</p>
    </div>
</div>

<p>For a scalar equation \\(x' = ax\\), the solution is \\(x(t) = e^{at}x_0\\). The matrix analogue is \\(\\mathbf{x}(t) = e^{At}\\mathbf{x}_0\\), but computing the matrix exponential \\(e^{At}\\) requires knowing the eigenstructure of \\(A\\). That is the subject of this chapter.</p>

<h3>Converting Higher-Order to First-Order Systems</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.1 (Reduction of Order)</div>
    <div class="env-body">
        <p>The \\(n\\)th-order equation</p>
        \\[
        y^{(n)} + a_{n-1}y^{(n-1)} + \\cdots + a_1 y' + a_0 y = 0
        \\]
        <p>is equivalent to the first-order system \\(\\mathbf{x}' = A\\mathbf{x}\\) with</p>
        \\[
        \\mathbf{x} = \\begin{pmatrix} y \\\\ y' \\\\ \\vdots \\\\ y^{(n-1)} \\end{pmatrix}, \\qquad
        A = \\begin{pmatrix}
        0 & 1 & 0 & \\cdots & 0 \\\\
        0 & 0 & 1 & \\cdots & 0 \\\\
        \\vdots & & & \\ddots & \\vdots \\\\
        0 & 0 & 0 & \\cdots & 1 \\\\
        -a_0 & -a_1 & -a_2 & \\cdots & -a_{n-1}
        \\end{pmatrix}.
        \\]
        <p>This is the <strong>companion matrix</strong> of the characteristic polynomial.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Spring-Mass System</div>
    <div class="env-body">
        <p>The damped harmonic oscillator \\(my'' + cy' + ky = 0\\) becomes</p>
        \\[
        \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix}' = \\begin{pmatrix} 0 & 1 \\\\ -k/m & -c/m \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix},
        \\]
        <p>where \\(x_1 = y\\) (position) and \\(x_2 = y'\\) (velocity). The phase portrait lives in position-velocity space.</p>
    </div>
</div>

<h3>Structure of Solutions</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.2 (Superposition)</div>
    <div class="env-body">
        <p>If \\(\\mathbf{x}_1(t)\\) and \\(\\mathbf{x}_2(t)\\) are solutions of \\(\\mathbf{x}' = A\\mathbf{x}\\), then for any constants \\(c_1, c_2\\),</p>
        \\[
        \\mathbf{x}(t) = c_1 \\mathbf{x}_1(t) + c_2 \\mathbf{x}_2(t)
        \\]
        <p>is also a solution. If \\(\\mathbf{x}_1\\) and \\(\\mathbf{x}_2\\) are linearly independent, every solution has this form. The matrix \\(\\Phi(t) = [\\mathbf{x}_1(t) \\mid \\mathbf{x}_2(t)]\\) is called the <strong>fundamental matrix</strong>.</p>
    </div>
</div>

<p>Our task reduces to finding two linearly independent solutions. The eigenvalue method provides a systematic way to do this.</p>

<div class="viz-placeholder" data-viz="viz-2d-system"></div>
`,
            visualizations: [
                {
                    id: 'viz-2d-system',
                    title: 'Animated Phase Portrait of x\' = Ax',
                    description: 'Drag the initial condition (yellow dot) to see the trajectory evolve in real time. Adjust the four entries of A using the sliders to change the system completely.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            scale: 50
                        });

                        var a11 = -0.5, a12 = 1, a21 = -1, a22 = -0.5;
                        VizEngine.createSlider(controls, 'a₁₁', -3, 3, a11, 0.1, function(v) { a11 = v; });
                        VizEngine.createSlider(controls, 'a₁₂', -3, 3, a12, 0.1, function(v) { a12 = v; });
                        VizEngine.createSlider(controls, 'a₂₁', -3, 3, a21, 0.1, function(v) { a21 = v; });
                        VizEngine.createSlider(controls, 'a₂₂', -3, 3, a22, 0.1, function(v) { a22 = v; });

                        var ic = viz.addDraggable('ic', 2, 1, viz.colors.yellow, 8);

                        function rk4Step(A, x, dt) {
                            var k1 = [A[0][0]*x[0]+A[0][1]*x[1], A[1][0]*x[0]+A[1][1]*x[1]];
                            var xm = [x[0]+0.5*dt*k1[0], x[1]+0.5*dt*k1[1]];
                            var k2 = [A[0][0]*xm[0]+A[0][1]*xm[1], A[1][0]*xm[0]+A[1][1]*xm[1]];
                            xm = [x[0]+0.5*dt*k2[0], x[1]+0.5*dt*k2[1]];
                            var k3 = [A[0][0]*xm[0]+A[0][1]*xm[1], A[1][0]*xm[0]+A[1][1]*xm[1]];
                            var xe = [x[0]+dt*k3[0], x[1]+dt*k3[1]];
                            var k4 = [A[0][0]*xe[0]+A[0][1]*xe[1], A[1][0]*xe[0]+A[1][1]*xe[1]];
                            return [x[0]+dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]),
                                    x[1]+dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1])];
                        }

                        viz.animate(function(t) {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var A = [[a11, a12], [a21, a22]];

                            // Direction field
                            for (var gx = -5; gx <= 5; gx += 0.8) {
                                for (var gy = -4; gy <= 4; gy += 0.8) {
                                    var dx = A[0][0]*gx + A[0][1]*gy;
                                    var dy = A[1][0]*gx + A[1][1]*gy;
                                    var len = Math.sqrt(dx*dx + dy*dy);
                                    if (len < 0.01) continue;
                                    var sc = 0.3 / Math.max(1, len * 0.5);
                                    var nx = dx * sc, ny = dy * sc;
                                    var s1 = viz.toScreen(gx - nx/2, gy - ny/2);
                                    var s2 = viz.toScreen(gx + nx/2, gy + ny/2);
                                    ctx.strokeStyle = viz.colors.grid + 'aa';
                                    ctx.lineWidth = 0.8;
                                    ctx.beginPath(); ctx.moveTo(s1[0], s1[1]); ctx.lineTo(s2[0], s2[1]); ctx.stroke();
                                }
                            }

                            // Compute trajectory from IC
                            var traj = [[ic.x, ic.y]];
                            var x = [ic.x, ic.y];
                            var dt = 0.01;
                            for (var i = 0; i < 1500; i++) {
                                x = rk4Step(A, x, dt);
                                if (Math.abs(x[0]) > 20 || Math.abs(x[1]) > 20) break;
                                traj.push(x.slice());
                            }

                            // Draw trajectory
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i < traj.length; i++) {
                                var s = viz.toScreen(traj[i][0], traj[i][1]);
                                if (i === 0) ctx.moveTo(s[0], s[1]); else ctx.lineTo(s[0], s[1]);
                            }
                            ctx.stroke();

                            // Animated point along trajectory
                            var idx = Math.floor((t / 20) % traj.length);
                            if (idx < traj.length) {
                                var pt = traj[idx];
                                var sp = viz.toScreen(pt[0], pt[1]);
                                ctx.fillStyle = viz.colors.blue;
                                ctx.beginPath(); ctx.arc(sp[0], sp[1], 5, 0, Math.PI * 2); ctx.fill();
                            }

                            // Draw a few more trajectories for the field
                            var extras = [[2,2],[-2,2],[-2,-2],[2,-2],[3,0],[0,3],[-3,0],[0,-3]];
                            for (var e = 0; e < extras.length; e++) {
                                var ex = extras[e].slice();
                                ctx.strokeStyle = viz.colors.teal + '44'; ctx.lineWidth = 1;
                                ctx.beginPath();
                                var sp0 = viz.toScreen(ex[0], ex[1]);
                                ctx.moveTo(sp0[0], sp0[1]);
                                for (var i = 0; i < 800; i++) {
                                    ex = rk4Step(A, ex, dt);
                                    if (Math.abs(ex[0]) > 20 || Math.abs(ex[1]) > 20) break;
                                    var sp2 = viz.toScreen(ex[0], ex[1]);
                                    ctx.lineTo(sp2[0], sp2[1]);
                                }
                                ctx.stroke();
                            }

                            viz.drawDraggables();

                            // Matrix label
                            viz.screenText("A = [" + a11.toFixed(1) + " " + a12.toFixed(1) + " ; " + a21.toFixed(1) + " " + a22.toFixed(1) + "]", viz.width/2, viz.height - 12, viz.colors.white, 12);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Convert the third-order ODE \\(y\'\'\' + 2y\'\' + 3y\' + 4y = 0\\) into a first-order system \\(\\mathbf{x}\' = A\\mathbf{x}\\). Write out the companion matrix \\(A\\).',
                    hint: 'Let \\(x_1 = y, x_2 = y\', x_3 = y\'\'\\). Then \\(x_1\' = x_2, x_2\' = x_3\\), and express \\(x_3\'\\) from the original equation.',
                    solution: 'With \\(x_1 = y, x_2 = y\', x_3 = y\'\'\\):\\[A = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 1 \\\\ -4 & -3 & -2 \\end{pmatrix}.\\]'
                },
                {
                    question: 'Verify directly that if \\(\\mathbf{x}_1(t)\\) and \\(\\mathbf{x}_2(t)\\) both satisfy \\(\\mathbf{x}\' = A\\mathbf{x}\\), then \\(c_1\\mathbf{x}_1 + c_2\\mathbf{x}_2\\) also satisfies it.',
                    hint: 'Differentiate the linear combination and use linearity of the derivative and of matrix multiplication.',
                    solution: '\\((c_1\\mathbf{x}_1 + c_2\\mathbf{x}_2)\' = c_1\\mathbf{x}_1\' + c_2\\mathbf{x}_2\' = c_1 A\\mathbf{x}_1 + c_2 A\\mathbf{x}_2 = A(c_1\\mathbf{x}_1 + c_2\\mathbf{x}_2)\\). This uses linearity of differentiation and of \\(A\\cdot\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: The Eigenvalue Method
        // ================================================================
        {
            id: 'sec-eigenvalue-method',
            title: 'The Eigenvalue Method',
            content: `
<h2>The Eigenvalue Method</h2>

<div class="env-block intuition">
    <div class="env-title">The Ansatz</div>
    <div class="env-body">
        <p>For the scalar equation \\(x' = ax\\), we guess \\(x(t) = Ce^{\\lambda t}\\) and find \\(\\lambda = a\\). For the system \\(\\mathbf{x}' = A\\mathbf{x}\\), we guess \\(\\mathbf{x}(t) = \\mathbf{v}e^{\\lambda t}\\) where \\(\\mathbf{v}\\) is a constant vector. Substituting:</p>
        \\[
        \\lambda \\mathbf{v} e^{\\lambda t} = A\\mathbf{v} e^{\\lambda t} \\quad \\Rightarrow \\quad A\\mathbf{v} = \\lambda \\mathbf{v}.
        \\]
        <p>So \\(\\lambda\\) must be an eigenvalue and \\(\\mathbf{v}\\) the corresponding eigenvector.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.3 (Eigenvalue Method)</div>
    <div class="env-body">
        <p>If \\(\\lambda\\) is an eigenvalue of \\(A\\) with eigenvector \\(\\mathbf{v}\\), then</p>
        \\[
        \\mathbf{x}(t) = \\mathbf{v}e^{\\lambda t}
        \\]
        <p>is a solution of \\(\\mathbf{x}' = A\\mathbf{x}\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Direct verification: \\(\\mathbf{x}'(t) = \\lambda \\mathbf{v}e^{\\lambda t}\\) and \\(A\\mathbf{x}(t) = A\\mathbf{v}e^{\\lambda t} = \\lambda \\mathbf{v}e^{\\lambda t}\\) since \\(A\\mathbf{v} = \\lambda\\mathbf{v}\\). These are equal.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>The Three Cases for 2x2 Systems</h3>

<p>For a \\(2 \\times 2\\) matrix \\(A\\), the characteristic polynomial is</p>
\\[
\\det(A - \\lambda I) = \\lambda^2 - (\\operatorname{tr} A)\\lambda + \\det A = 0.
\\]
<p>The discriminant \\(\\Delta = (\\operatorname{tr} A)^2 - 4\\det A\\) determines the nature of eigenvalues:</p>

<table style="margin:1em auto;border-collapse:collapse;font-size:0.95em;">
<tr style="border-bottom:2px solid #30363d;"><th style="padding:4px 16px;">Discriminant</th><th style="padding:4px 16px;">Eigenvalues</th><th style="padding:4px 16px;">Phase Portrait</th></tr>
<tr><td style="padding:4px 16px;">\\(\\Delta > 0\\)</td><td style="padding:4px 16px;">Two real, distinct</td><td style="padding:4px 16px;">Node (stable or unstable)</td></tr>
<tr><td style="padding:4px 16px;">\\(\\Delta < 0\\)</td><td style="padding:4px 16px;">Complex conjugate pair</td><td style="padding:4px 16px;">Spiral or center</td></tr>
<tr><td style="padding:4px 16px;">\\(\\Delta = 0\\)</td><td style="padding:4px 16px;">Repeated real</td><td style="padding:4px 16px;">Star node or degenerate node</td></tr>
</table>

<p>We will study each case in the next three sections.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Characteristic Polynomial)</div>
    <div class="env-body">
        <p>For \\(A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}\\), the <strong>characteristic polynomial</strong> is</p>
        \\[
        p(\\lambda) = \\lambda^2 - (a+d)\\lambda + (ad-bc) = \\lambda^2 - \\tau\\lambda + \\delta,
        \\]
        <p>where \\(\\tau = \\operatorname{tr} A = a+d\\) and \\(\\delta = \\det A = ad - bc\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example</div>
    <div class="env-body">
        <p>For \\(A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 0 \\end{pmatrix}\\), we have \\(\\tau = 1\\), \\(\\delta = -6\\), so \\(p(\\lambda) = \\lambda^2 - \\lambda - 6 = (\\lambda - 3)(\\lambda + 2)\\). Eigenvalues: \\(\\lambda_1 = 3, \\lambda_2 = -2\\).</p>
        <p>Eigenvector for \\(\\lambda_1 = 3\\): \\((A - 3I)\\mathbf{v} = 0 \\Rightarrow \\begin{pmatrix} -2 & 2 \\\\ 3 & -3 \\end{pmatrix}\\mathbf{v} = 0 \\Rightarrow \\mathbf{v}_1 = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}\\).</p>
        <p>Eigenvector for \\(\\lambda_2 = -2\\): \\(\\mathbf{v}_2 = \\begin{pmatrix} 2 \\\\ -3 \\end{pmatrix}\\).</p>
        <p>General solution: \\(\\mathbf{x}(t) = c_1 \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix} e^{3t} + c_2 \\begin{pmatrix} 2 \\\\ -3 \\end{pmatrix} e^{-2t}\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-eigenvalue-plane"></div>
`,
            visualizations: [
                {
                    id: 'viz-eigenvalue-plane',
                    title: 'Eigenvalue Classification Plane',
                    description: 'The trace-determinant plane classifies all 2x2 linear systems. The parabola tr²=4det separates real from complex eigenvalues. Drag the point to explore different system types.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            originX: 280, originY: 280, scale: 30
                        });

                        var ptDrag = viz.addDraggable('pt', 1, 2, viz.colors.yellow, 8);

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Labels
                            viz.screenText("tr(A)", viz.width - 20, viz.originY - 10, viz.colors.text, 11);
                            viz.screenText("det(A)", viz.originX + 10, 12, viz.colors.text, 11);

                            // Draw parabola: det = tr^2 / 4
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var tr = -8; tr <= 8; tr += 0.05) {
                                var det = tr * tr / 4;
                                var s = viz.toScreen(tr, det);
                                if (tr === -8) ctx.moveTo(s[0], s[1]); else ctx.lineTo(s[0], s[1]);
                            }
                            ctx.stroke();

                            // Shade regions
                            // Complex (above parabola, det > 0): spirals/centers
                            ctx.fillStyle = viz.colors.purple + '15';
                            ctx.beginPath();
                            var s0 = viz.toScreen(-8, 8*8/4);
                            ctx.moveTo(s0[0], s0[1]);
                            for (var tr = -8; tr <= 8; tr += 0.1) {
                                var s = viz.toScreen(tr, tr*tr/4);
                                ctx.lineTo(s[0], s[1]);
                            }
                            var sTop = viz.toScreen(8, 10);
                            ctx.lineTo(sTop[0], sTop[1]);
                            var sTopL = viz.toScreen(-8, 10);
                            ctx.lineTo(sTopL[0], sTopL[1]);
                            ctx.closePath(); ctx.fill();

                            // Region labels
                            viz.screenText("spirals/centers", viz.originX, viz.originY - 130, viz.colors.purple, 11);
                            viz.screenText("Δ < 0", viz.originX, viz.originY - 115, viz.colors.purple, 10);

                            viz.screenText("stable nodes", viz.originX - 90, viz.originY - 50, viz.colors.green, 10);
                            viz.screenText("unstable nodes", viz.originX + 70, viz.originY - 50, viz.colors.red, 10);

                            viz.screenText("saddle points", viz.originX, viz.originY + 30, viz.colors.orange, 10);
                            viz.screenText("det < 0", viz.originX, viz.originY + 45, viz.colors.orange, 10);

                            // det = 0 line
                            ctx.strokeStyle = viz.colors.red + '44'; ctx.lineWidth = 1;
                            ctx.setLineDash([4,4]);
                            var sL = viz.toScreen(-8, 0), sR = viz.toScreen(8, 0);
                            ctx.beginPath(); ctx.moveTo(sL[0], sL[1]); ctx.lineTo(sR[0], sR[1]); ctx.stroke();
                            ctx.setLineDash([]);

                            // Current point classification
                            var tau = ptDrag.x, delta = ptDrag.y;
                            var disc = tau * tau - 4 * delta;
                            var classification;
                            if (delta < 0) {
                                classification = "Saddle point";
                            } else if (disc < -0.01) {
                                if (Math.abs(tau) < 0.05) classification = "Center (neutrally stable)";
                                else if (tau < 0) classification = "Stable spiral";
                                else classification = "Unstable spiral";
                            } else if (disc > 0.01) {
                                if (tau < 0) classification = "Stable node";
                                else if (tau > 0) classification = "Unstable node";
                                else classification = "Degenerate";
                            } else {
                                if (tau < 0) classification = "Stable star/degenerate node";
                                else if (tau > 0) classification = "Unstable star/degenerate node";
                                else classification = "Zero eigenvalue";
                            }

                            var eigStr;
                            if (disc >= 0) {
                                var l1 = (tau + Math.sqrt(disc))/2, l2 = (tau - Math.sqrt(disc))/2;
                                eigStr = "λ₁ = " + l1.toFixed(2) + ", λ₂ = " + l2.toFixed(2);
                            } else {
                                var re = tau/2, im = Math.sqrt(-disc)/2;
                                eigStr = "λ = " + re.toFixed(2) + " ± " + im.toFixed(2) + "i";
                            }

                            viz.drawDraggables();
                            viz.screenText("tr = " + tau.toFixed(2) + ", det = " + delta.toFixed(2), viz.width/2, viz.height - 45, viz.colors.white, 12);
                            viz.screenText(eigStr, viz.width/2, viz.height - 28, viz.colors.teal, 11);
                            viz.screenText(classification, viz.width/2, viz.height - 10, viz.colors.yellow, 13);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the eigenvalues and eigenvectors of \\(A = \\begin{pmatrix} 4 & -2 \\\\ 1 & 1 \\end{pmatrix}\\) and write the general solution of \\(\\mathbf{x}\' = A\\mathbf{x}\\).',
                    hint: 'Compute \\(\\det(A - \\lambda I) = 0\\). The characteristic polynomial is \\(\\lambda^2 - 5\\lambda + 6 = 0\\).',
                    solution: '\\(\\lambda^2 - 5\\lambda + 6 = (\\lambda-2)(\\lambda-3) = 0\\), so \\(\\lambda_1=2, \\lambda_2=3\\). For \\(\\lambda_1=2\\): \\((A-2I)\\mathbf{v}=0\\) gives \\(\\mathbf{v}_1 = (1,1)^T\\). For \\(\\lambda_2=3\\): \\(\\mathbf{v}_2 = (2,1)^T\\). General solution: \\(\\mathbf{x}(t) = c_1(1,1)^T e^{2t} + c_2(2,1)^T e^{3t}\\).'
                },
                {
                    question: 'Show that the eigenvalues of \\(A\\) satisfy \\(\\lambda_1 + \\lambda_2 = \\operatorname{tr}A\\) and \\(\\lambda_1 \\lambda_2 = \\det A\\).',
                    hint: 'Use Vieta\'s formulas applied to the characteristic polynomial \\(\\lambda^2 - \\tau\\lambda + \\delta = 0\\).',
                    solution: 'The roots of \\(\\lambda^2 - \\tau\\lambda + \\delta = 0\\) satisfy \\(\\lambda_1 + \\lambda_2 = \\tau = \\operatorname{tr}A\\) and \\(\\lambda_1\\lambda_2 = \\delta = \\det A\\) by Vieta\'s formulas.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Real Distinct Eigenvalues — Nodes
        // ================================================================
        {
            id: 'sec-real-distinct',
            title: 'Real Distinct Eigenvalues',
            content: `
<h2>Real Distinct Eigenvalues: Nodes and Saddles</h2>

<p>When \\(\\Delta = \\tau^2 - 4\\delta > 0\\), the matrix \\(A\\) has two real, distinct eigenvalues \\(\\lambda_1 \\neq \\lambda_2\\) with linearly independent eigenvectors \\(\\mathbf{v}_1, \\mathbf{v}_2\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.4 (General Solution, Real Distinct Case)</div>
    <div class="env-body">
        <p>If \\(A\\) has real eigenvalues \\(\\lambda_1 \\neq \\lambda_2\\) with eigenvectors \\(\\mathbf{v}_1, \\mathbf{v}_2\\), the general solution is</p>
        \\[
        \\mathbf{x}(t) = c_1 \\mathbf{v}_1 e^{\\lambda_1 t} + c_2 \\mathbf{v}_2 e^{\\lambda_2 t}.
        \\]
    </div>
</div>

<h3>Phase Portrait Classification</h3>

<p>The qualitative behavior depends on the signs of \\(\\lambda_1\\) and \\(\\lambda_2\\):</p>

<div class="env-block definition">
    <div class="env-title">Case Analysis</div>
    <div class="env-body">
        <ul>
            <li><strong>Both negative</strong> (\\(\\lambda_1 < \\lambda_2 < 0\\)): <strong>Stable node</strong>. All trajectories approach the origin as \\(t \\to \\infty\\). The "slow" eigendirection \\(\\mathbf{v}_2\\) (less negative \\(\\lambda_2\\)) dominates asymptotically.</li>
            <li><strong>Both positive</strong> (\\(0 < \\lambda_1 < \\lambda_2\\)): <strong>Unstable node</strong>. All trajectories escape to infinity. The "fast" eigendirection \\(\\mathbf{v}_2\\) dominates.</li>
            <li><strong>Opposite signs</strong> (\\(\\lambda_1 < 0 < \\lambda_2\\)): <strong>Saddle point</strong>. Trajectories approach along the stable eigendirection \\(\\mathbf{v}_1\\) and escape along the unstable direction \\(\\mathbf{v}_2\\). Saddle points are always unstable.</li>
        </ul>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Stable Node</div>
    <div class="env-body">
        <p>\\(A = \\begin{pmatrix} -3 & 1 \\\\ 0 & -1 \\end{pmatrix}\\). Eigenvalues: \\(\\lambda_1 = -3, \\lambda_2 = -1\\). Eigenvectors: \\(\\mathbf{v}_1 = (1,0)^T, \\mathbf{v}_2 = (1,2)^T\\).</p>
        <p>Both eigenvalues are negative, so the origin is a stable node. As \\(t \\to \\infty\\), the \\(e^{-3t}\\) term dies faster, so trajectories eventually become tangent to the slow eigendirection \\(\\mathbf{v}_2\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Eigenvectors as Invariant Lines</div>
    <div class="env-body">
        <p>A trajectory starting on an eigenvector line stays on that line forever (moving toward or away from the origin). These are the only straight-line trajectories. All other trajectories curve between the eigenvector directions.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-real-node"></div>
`,
            visualizations: [
                {
                    id: 'viz-real-node',
                    title: 'Real Distinct Eigenvalues: Node & Saddle',
                    description: 'See stable nodes, unstable nodes, and saddle points. The eigenvector directions are shown as colored lines. Toggle between cases to see how the sign of eigenvalues determines stability.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            scale: 50
                        });

                        var mode = 0; // 0: stable node, 1: unstable node, 2: saddle
                        var matrices = [
                            { A: [[-3, 1],[0, -1]], label: "Stable node: λ=-3, -1" },
                            { A: [[3, -1],[0, 1]], label: "Unstable node: λ=3, 1" },
                            { A: [[-1, 0],[0, 2]], label: "Saddle: λ=-1, 2" }
                        ];

                        VizEngine.createButton(controls, 'Stable Node', function() { mode = 0; });
                        VizEngine.createButton(controls, 'Unstable Node', function() { mode = 1; });
                        VizEngine.createButton(controls, 'Saddle', function() { mode = 2; });

                        function rk4Step(A, x, dt) {
                            var k1 = [A[0][0]*x[0]+A[0][1]*x[1], A[1][0]*x[0]+A[1][1]*x[1]];
                            var xm = [x[0]+0.5*dt*k1[0], x[1]+0.5*dt*k1[1]];
                            var k2 = [A[0][0]*xm[0]+A[0][1]*xm[1], A[1][0]*xm[0]+A[1][1]*xm[1]];
                            xm = [x[0]+0.5*dt*k2[0], x[1]+0.5*dt*k2[1]];
                            var k3 = [A[0][0]*xm[0]+A[0][1]*xm[1], A[1][0]*xm[0]+A[1][1]*xm[1]];
                            var xe = [x[0]+dt*k3[0], x[1]+dt*k3[1]];
                            var k4 = [A[0][0]*xe[0]+A[0][1]*xe[1], A[1][0]*xe[0]+A[1][1]*xe[1]];
                            return [x[0]+dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]),
                                    x[1]+dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1])];
                        }

                        viz.animate(function(t) {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var m = matrices[mode];
                            var A = m.A;

                            // Compute eigenvalues/vectors
                            var tr = A[0][0]+A[1][1], det = A[0][0]*A[1][1]-A[0][1]*A[1][0];
                            var disc = tr*tr - 4*det;
                            if (disc < 0) return;
                            var l1 = (tr + Math.sqrt(disc))/2, l2 = (tr - Math.sqrt(disc))/2;
                            var v1 = VizEngine.eigenvector2(A, l1);
                            var v2 = VizEngine.eigenvector2(A, l2);

                            // Draw eigenvector lines
                            viz.drawLine(0, 0, v1[0]*5, v1[1]*5, viz.colors.orange, 1.5, true);
                            viz.drawLine(0, 0, v2[0]*5, v2[1]*5, viz.colors.purple, 1.5, true);

                            // Draw eigenvectors with labels
                            viz.drawVector(0, 0, v1[0]*2, v1[1]*2, viz.colors.orange, "v₁ (λ=" + l1.toFixed(1) + ")");
                            viz.drawVector(0, 0, v2[0]*2, v2[1]*2, viz.colors.purple, "v₂ (λ=" + l2.toFixed(1) + ")");

                            // Trajectories
                            var ics = [];
                            for (var angle = 0; angle < Math.PI * 2; angle += Math.PI / 6) {
                                ics.push([2 * Math.cos(angle), 2 * Math.sin(angle)]);
                            }

                            var dt = 0.005;
                            for (var i = 0; i < ics.length; i++) {
                                var x = ics[i].slice();
                                ctx.strokeStyle = viz.colors.blue + '88'; ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                var sp = viz.toScreen(x[0], x[1]);
                                ctx.moveTo(sp[0], sp[1]);
                                for (var step = 0; step < 2000; step++) {
                                    x = rk4Step(A, x, dt);
                                    if (Math.abs(x[0]) > 15 || Math.abs(x[1]) > 15) break;
                                    sp = viz.toScreen(x[0], x[1]);
                                    ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();

                                // Arrowhead (animated point)
                                var xa = ics[i].slice();
                                var idx2 = Math.floor((t/10) % 500);
                                for (var s2 = 0; s2 < idx2; s2++) {
                                    xa = rk4Step(A, xa, dt);
                                    if (Math.abs(xa[0]) > 15 || Math.abs(xa[1]) > 15) break;
                                }
                                var sAnim = viz.toScreen(xa[0], xa[1]);
                                ctx.fillStyle = viz.colors.blue;
                                ctx.beginPath(); ctx.arc(sAnim[0], sAnim[1], 3, 0, Math.PI*2); ctx.fill();
                            }

                            viz.drawPoint(0, 0, viz.colors.white, null, 4);
                            viz.screenText(m.label, viz.width/2, viz.height - 12, viz.colors.yellow, 13);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve the system \\(\\mathbf{x}\' = \\begin{pmatrix} 1 & -2 \\\\ 0 & -1 \\end{pmatrix}\\mathbf{x}\\) with \\(\\mathbf{x}(0) = (4, 1)^T\\). Classify the origin.',
                    hint: 'The matrix is upper triangular, so eigenvalues are on the diagonal: \\(\\lambda_1 = 1, \\lambda_2 = -1\\).',
                    solution: 'Eigenvalues: \\(\\lambda_1 = 1, \\lambda_2 = -1\\). Eigenvectors: \\(\\mathbf{v}_1 = (1,0)^T, \\mathbf{v}_2 = (1,1)^T\\). General solution: \\(\\mathbf{x} = c_1(1,0)^T e^t + c_2(1,1)^T e^{-t}\\). IC gives \\(c_1 = 3, c_2 = 1\\). The origin is a <strong>saddle point</strong> (eigenvalues of opposite sign).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Complex Eigenvalues — Spirals and Centers
        // ================================================================
        {
            id: 'sec-complex',
            title: 'Complex Eigenvalues',
            content: `
<h2>Complex Eigenvalues: Spirals and Centers</h2>

<p>When \\(\\Delta = \\tau^2 - 4\\delta < 0\\), the eigenvalues are a complex conjugate pair: \\(\\lambda = \\alpha \\pm i\\beta\\) with \\(\\beta \\neq 0\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.5 (Complex Eigenvalue Solution)</div>
    <div class="env-body">
        <p>If \\(A\\) has eigenvalues \\(\\lambda = \\alpha \\pm i\\beta\\) (\\(\\beta > 0\\)) with complex eigenvector \\(\\mathbf{v} = \\mathbf{a} + i\\mathbf{b}\\), then two real, linearly independent solutions are</p>
        \\[
        \\mathbf{x}_1(t) = e^{\\alpha t}(\\mathbf{a}\\cos\\beta t - \\mathbf{b}\\sin\\beta t), \\qquad
        \\mathbf{x}_2(t) = e^{\\alpha t}(\\mathbf{a}\\sin\\beta t + \\mathbf{b}\\cos\\beta t).
        \\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Derivation</div>
    <div class="env-body">
        <p>From \\(\\mathbf{x}(t) = \\mathbf{v}e^{(\\alpha+i\\beta)t} = e^{\\alpha t}(\\mathbf{a}+i\\mathbf{b})(\\cos\\beta t + i\\sin\\beta t)\\), expanding and taking real and imaginary parts gives the two real solutions above.</p>
    </div>
</div>

<h3>Phase Portrait Classification</h3>

<div class="env-block definition">
    <div class="env-title">Three sub-cases</div>
    <div class="env-body">
        <ul>
            <li><strong>\\(\\alpha < 0\\)</strong> (Re \\(\\lambda < 0\\), i.e., \\(\\tau < 0\\)): <strong>Stable spiral</strong>. Trajectories spiral inward toward the origin.</li>
            <li><strong>\\(\\alpha > 0\\)</strong> (Re \\(\\lambda > 0\\), i.e., \\(\\tau > 0\\)): <strong>Unstable spiral</strong>. Trajectories spiral outward.</li>
            <li><strong>\\(\\alpha = 0\\)</strong> (purely imaginary, \\(\\tau = 0\\)): <strong>Center</strong>. Trajectories are closed elliptical orbits. The origin is neutrally stable (Lyapunov stable but not asymptotically stable).</li>
        </ul>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Stable Spiral</div>
    <div class="env-body">
        <p>\\(A = \\begin{pmatrix} -1 & -2 \\\\ 2 & -1 \\end{pmatrix}\\). Here \\(\\tau = -2, \\delta = 5\\), so \\(\\lambda = -1 \\pm 2i\\). The origin is a stable spiral with decay rate \\(\\alpha = -1\\) and angular frequency \\(\\beta = 2\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Direction of Rotation</div>
    <div class="env-body">
        <p>The rotation direction (clockwise vs. counterclockwise) is not determined by the eigenvalues alone; it depends on the off-diagonal entries of \\(A\\). A quick way to check: evaluate the vector field at a point on an axis, say \\((1,0)\\). If \\(A(1,0)^T\\) points "upward" (positive \\(x_2\\)-component), the rotation is counterclockwise.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-spiral"></div>
<div class="viz-placeholder" data-viz="viz-center"></div>
`,
            visualizations: [
                {
                    id: 'viz-spiral',
                    title: 'Spiral Phase Portrait',
                    description: 'Watch trajectories spiral in or out depending on the real part of the eigenvalues. Adjust the decay rate alpha and angular frequency beta.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            scale: 50
                        });

                        var alpha = -0.3, beta = 2;
                        VizEngine.createSlider(controls, 'alpha (decay)', -2, 2, alpha, 0.1, function(v) { alpha = v; });
                        VizEngine.createSlider(controls, 'beta (freq)', 0.5, 5, beta, 0.1, function(v) { beta = v; });

                        function rk4Step(A, x, dt) {
                            var k1 = [A[0][0]*x[0]+A[0][1]*x[1], A[1][0]*x[0]+A[1][1]*x[1]];
                            var xm = [x[0]+0.5*dt*k1[0], x[1]+0.5*dt*k1[1]];
                            var k2 = [A[0][0]*xm[0]+A[0][1]*xm[1], A[1][0]*xm[0]+A[1][1]*xm[1]];
                            xm = [x[0]+0.5*dt*k2[0], x[1]+0.5*dt*k2[1]];
                            var k3 = [A[0][0]*xm[0]+A[0][1]*xm[1], A[1][0]*xm[0]+A[1][1]*xm[1]];
                            var xe = [x[0]+dt*k3[0], x[1]+dt*k3[1]];
                            var k4 = [A[0][0]*xe[0]+A[0][1]*xe[1], A[1][0]*xe[0]+A[1][1]*xe[1]];
                            return [x[0]+dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]),
                                    x[1]+dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1])];
                        }

                        viz.animate(function(t) {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // A = [[alpha, -beta],[beta, alpha]]
                            var A = [[alpha, -beta], [beta, alpha]];

                            var label;
                            if (Math.abs(alpha) < 0.05) label = "Center (alpha ≈ 0)";
                            else if (alpha < 0) label = "Stable spiral";
                            else label = "Unstable spiral";

                            // Multiple trajectories
                            var ics = [];
                            for (var ang = 0; ang < Math.PI*2; ang += Math.PI/3) {
                                ics.push([2*Math.cos(ang), 2*Math.sin(ang)]);
                            }
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green, viz.colors.purple, viz.colors.pink];

                            var dt2 = 0.005;
                            for (var i = 0; i < ics.length; i++) {
                                var x = ics[i].slice();
                                ctx.strokeStyle = colors[i % colors.length]; ctx.lineWidth = 1.8;
                                ctx.beginPath();
                                var sp = viz.toScreen(x[0], x[1]);
                                ctx.moveTo(sp[0], sp[1]);
                                for (var s = 0; s < 3000; s++) {
                                    x = rk4Step(A, x, dt2);
                                    if (Math.abs(x[0]) > 15 || Math.abs(x[1]) > 15) break;
                                    sp = viz.toScreen(x[0], x[1]);
                                    ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();
                            }

                            // Animated point on first trajectory
                            var xa = ics[0].slice();
                            var nAnim = Math.floor((t/8) % 2000);
                            for (var s = 0; s < nAnim; s++) {
                                xa = rk4Step(A, xa, dt2);
                                if (Math.abs(xa[0]) > 15 || Math.abs(xa[1]) > 15) break;
                            }
                            var sAnim = viz.toScreen(xa[0], xa[1]);
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.beginPath(); ctx.arc(sAnim[0], sAnim[1], 5, 0, Math.PI*2); ctx.fill();

                            viz.drawPoint(0, 0, viz.colors.white, null, 4);
                            viz.screenText("λ = " + alpha.toFixed(1) + " ± " + beta.toFixed(1) + "i   " + label, viz.width/2, viz.height - 12, viz.colors.yellow, 12);
                        });
                        return viz;
                    }
                },
                {
                    id: 'viz-center',
                    title: 'Center: Closed Orbits',
                    description: 'When the real part is exactly zero, trajectories form closed elliptical orbits around the origin. This is the boundary between stable and unstable spirals.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            scale: 50
                        });

                        var omega = 2;
                        VizEngine.createSlider(controls, 'omega', 0.5, 5, omega, 0.1, function(v) { omega = v; });

                        viz.animate(function(t) {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // A = [[0, -omega],[omega, 0]]
                            // Solution: x(t) = R*cos(omega*t + phi), y(t) = R*sin(omega*t + phi)
                            // Draw concentric orbits
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green, viz.colors.purple];
                            for (var r = 0.5; r <= 3.5; r += 0.6) {
                                ctx.strokeStyle = colors[Math.floor(r/0.6) % colors.length]; ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (var th = 0; th <= Math.PI*2 + 0.1; th += 0.03) {
                                    var x = r * Math.cos(th);
                                    var y = r * Math.sin(th);
                                    var sp = viz.toScreen(x, y);
                                    if (th === 0) ctx.moveTo(sp[0], sp[1]); else ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();

                                // Arrow to show direction
                                var arrowAngle = (t * omega * 0.001 + r) % (Math.PI * 2);
                                var ax = r * Math.cos(arrowAngle);
                                var ay = r * Math.sin(arrowAngle);
                                var sp2 = viz.toScreen(ax, ay);
                                ctx.fillStyle = colors[Math.floor(r/0.6) % colors.length];
                                ctx.beginPath(); ctx.arc(sp2[0], sp2[1], 4, 0, Math.PI*2); ctx.fill();
                            }

                            viz.drawPoint(0, 0, viz.colors.white, "center", 4);
                            viz.screenText("λ = ±" + omega.toFixed(1) + "i   (pure imaginary = center)", viz.width/2, viz.height - 12, viz.colors.yellow, 12);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the general (real) solution of \\(\\mathbf{x}\' = \\begin{pmatrix} 0 & -3 \\\\ 3 & 0 \\end{pmatrix}\\mathbf{x}\\). What type of phase portrait does this produce?',
                    hint: 'The eigenvalues are purely imaginary: \\(\\lambda = \\pm 3i\\). Write the complex eigenvector and extract real and imaginary parts.',
                    solution: 'Eigenvalues: \\(\\lambda = \\pm 3i\\). For \\(\\lambda = 3i\\): \\((A-3iI)\\mathbf{v}=0\\) gives \\(\\mathbf{v} = (1, -i)^T = (1,0)^T + i(0,-1)^T\\). Real solutions: \\(\\mathbf{x}_1 = (\\cos 3t, \\sin 3t)^T, \\mathbf{x}_2 = (-\\sin 3t, \\cos 3t)^T\\). This is a <strong>center</strong>: closed circular orbits.'
                },
                {
                    question: 'For \\(A = \\begin{pmatrix} -1 & -4 \\\\ 1 & -1 \\end{pmatrix}\\), determine the type of equilibrium and describe the long-term behavior.',
                    hint: 'Compute \\(\\tau = -2, \\delta = 5\\). Is the discriminant positive, negative, or zero?',
                    solution: '\\(\\tau = -2, \\delta = 1+4 = 5, \\Delta = 4 - 20 = -16 < 0\\). So \\(\\lambda = -1 \\pm 2i\\). Since \\(\\alpha = -1 < 0\\), the origin is a <strong>stable spiral</strong>. All trajectories spiral inward, approaching the origin as \\(t \\to \\infty\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Repeated Eigenvalues
        // ================================================================
        {
            id: 'sec-repeated',
            title: 'Repeated Eigenvalues',
            content: `
<h2>Repeated Eigenvalues: Stars and Degenerate Nodes</h2>

<p>When \\(\\Delta = 0\\), the characteristic polynomial has a repeated root \\(\\lambda = \\tau/2\\). Two sub-cases arise depending on the geometric multiplicity (number of independent eigenvectors).</p>

<h3>Case 1: Complete Eigenspace (Star Node)</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.6 (Star Node)</div>
    <div class="env-body">
        <p>If \\(A = \\lambda I\\) (i.e., \\(A\\) is a scalar multiple of the identity), then <em>every</em> nonzero vector is an eigenvector. The general solution is</p>
        \\[
        \\mathbf{x}(t) = e^{\\lambda t} \\mathbf{x}_0.
        \\]
        <p>Trajectories are straight rays through the origin: a <strong>star node</strong> (also called a <strong>proper node</strong>).</p>
    </div>
</div>

<h3>Case 2: Deficient Eigenspace (Degenerate Node)</h3>

<p>If \\(A \\neq \\lambda I\\) but \\(\\lambda\\) is the only eigenvalue, then \\(A\\) has only one independent eigenvector \\(\\mathbf{v}_1\\). We need a <strong>generalized eigenvector</strong>.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Generalized Eigenvector)</div>
    <div class="env-body">
        <p>A <strong>generalized eigenvector</strong> \\(\\mathbf{v}_2\\) satisfies</p>
        \\[
        (A - \\lambda I)\\mathbf{v}_2 = \\mathbf{v}_1.
        \\]
        <p>This equation is solvable precisely when the eigenspace is one-dimensional (geometric multiplicity 1 but algebraic multiplicity 2).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.7 (Degenerate Node Solution)</div>
    <div class="env-body">
        <p>With eigenvector \\(\\mathbf{v}_1\\) and generalized eigenvector \\(\\mathbf{v}_2\\), the general solution is</p>
        \\[
        \\mathbf{x}(t) = c_1 \\mathbf{v}_1 e^{\\lambda t} + c_2 (\\mathbf{v}_1 t + \\mathbf{v}_2) e^{\\lambda t}.
        \\]
        <p>The \\(t e^{\\lambda t}\\) term causes trajectories to approach the origin tangent to \\(\\mathbf{v}_1\\) from both sides: a <strong>degenerate node</strong> (or <strong>improper node</strong>).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Degenerate Node</div>
    <div class="env-body">
        <p>\\(A = \\begin{pmatrix} -1 & 1 \\\\ 0 & -1 \\end{pmatrix}\\). The only eigenvalue is \\(\\lambda = -1\\) with eigenvector \\(\\mathbf{v}_1 = (1,0)^T\\).</p>
        <p>Generalized eigenvector: \\((A + I)\\mathbf{v}_2 = \\mathbf{v}_1 \\Rightarrow \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}\\mathbf{v}_2 = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}\\), giving \\(\\mathbf{v}_2 = (0,1)^T\\).</p>
        <p>General solution: \\(\\mathbf{x}(t) = c_1 \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}e^{-t} + c_2 \\left[\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}t + \\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}\\right]e^{-t}\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-repeated-eigenvalue"></div>
`,
            visualizations: [
                {
                    id: 'viz-repeated-eigenvalue',
                    title: 'Repeated Eigenvalue: Star vs. Degenerate Node',
                    description: 'Compare the star node (A = lambda*I, every direction is an eigendirection) with the degenerate node (only one eigendirection, trajectories bend toward it).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            scale: 50
                        });

                        var isStar = true;
                        var lam = -1;
                        VizEngine.createButton(controls, 'Star Node (A=λI)', function() { isStar = true; });
                        VizEngine.createButton(controls, 'Degenerate Node', function() { isStar = false; });
                        VizEngine.createSlider(controls, 'lambda', -3, 3, lam, 0.1, function(v) { lam = v; });

                        function rk4Step(A, x, dt) {
                            var k1 = [A[0][0]*x[0]+A[0][1]*x[1], A[1][0]*x[0]+A[1][1]*x[1]];
                            var xm = [x[0]+0.5*dt*k1[0], x[1]+0.5*dt*k1[1]];
                            var k2 = [A[0][0]*xm[0]+A[0][1]*xm[1], A[1][0]*xm[0]+A[1][1]*xm[1]];
                            xm = [x[0]+0.5*dt*k2[0], x[1]+0.5*dt*k2[1]];
                            var k3 = [A[0][0]*xm[0]+A[0][1]*xm[1], A[1][0]*xm[0]+A[1][1]*xm[1]];
                            var xe = [x[0]+dt*k3[0], x[1]+dt*k3[1]];
                            var k4 = [A[0][0]*xe[0]+A[0][1]*xe[1], A[1][0]*xe[0]+A[1][1]*xe[1]];
                            return [x[0]+dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]),
                                    x[1]+dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1])];
                        }

                        viz.animate(function(t) {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var A;
                            if (isStar) {
                                A = [[lam, 0], [0, lam]];
                            } else {
                                A = [[lam, 1], [0, lam]];
                            }

                            // Draw eigenvector direction
                            if (!isStar) {
                                viz.drawLine(0, 0, 5, 0, viz.colors.orange, 1.5, true);
                                viz.screenText("eigenvector direction", viz.width/2 + 80, viz.originY - 15, viz.colors.orange, 10);
                            }

                            // Trajectories from various ICs
                            var ics = [];
                            for (var ang = 0; ang < Math.PI * 2; ang += Math.PI / 8) {
                                ics.push([2.5 * Math.cos(ang), 2.5 * Math.sin(ang)]);
                            }

                            var dt2 = 0.005;
                            var colors2 = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green, viz.colors.purple, viz.colors.pink, viz.colors.yellow, viz.colors.red];
                            for (var i = 0; i < ics.length; i++) {
                                var x = ics[i].slice();
                                ctx.strokeStyle = colors2[i % colors2.length] + '88'; ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                var sp = viz.toScreen(x[0], x[1]);
                                ctx.moveTo(sp[0], sp[1]);
                                for (var s = 0; s < 2000; s++) {
                                    x = rk4Step(A, x, dt2);
                                    if (Math.abs(x[0]) > 15 || Math.abs(x[1]) > 15) break;
                                    sp = viz.toScreen(x[0], x[1]);
                                    ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();
                            }

                            viz.drawPoint(0, 0, viz.colors.white, null, 4);
                            var label = isStar ?
                                "Star node: A = " + lam.toFixed(1) + "I, λ = " + lam.toFixed(1) :
                                "Degenerate node: A = [[" + lam.toFixed(1) + ",1],[0," + lam.toFixed(1) + "]], λ = " + lam.toFixed(1);
                            viz.screenText(label, viz.width/2, viz.height - 12, viz.colors.yellow, 11);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the general solution of \\(\\mathbf{x}\' = \\begin{pmatrix} 3 & 0 \\\\ 0 & 3 \\end{pmatrix}\\mathbf{x}\\). Sketch the phase portrait.',
                    hint: 'This is \\(A = 3I\\). Every vector is an eigenvector.',
                    solution: '\\(\\mathbf{x}(t) = e^{3t}\\mathbf{x}_0 = e^{3t}(c_1, c_2)^T\\). Every trajectory is a straight ray outward from the origin (unstable star node), since \\(\\lambda = 3 > 0\\).'
                },
                {
                    question: 'Solve \\(\\mathbf{x}\' = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}\\mathbf{x}\\). Find the generalized eigenvector and write the general solution.',
                    hint: 'The only eigenvalue is \\(\\lambda = 2\\), with eigenvector \\(\\mathbf{v}_1 = (1,0)^T\\). Solve \\((A-2I)\\mathbf{v}_2 = \\mathbf{v}_1\\).',
                    solution: '\\((A-2I) = \\begin{pmatrix} 0&1\\\\0&0\\end{pmatrix}\\), eigenvector \\(\\mathbf{v}_1 = (1,0)^T\\). For generalized: \\(\\begin{pmatrix} 0&1\\\\0&0\\end{pmatrix}\\mathbf{v}_2 = (1,0)^T\\) gives \\(\\mathbf{v}_2 = (0,1)^T\\). General solution: \\(\\mathbf{x}(t) = c_1(1,0)^T e^{2t} + c_2[(1,0)^T t + (0,1)^T]e^{2t}\\). Unstable degenerate node.'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge to Phase Portraits and Matrix Exponentials
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Looking Ahead',
            content: `
<h2>Looking Ahead: Phase Portraits and Matrix Exponentials</h2>

<div class="env-block intuition">
    <div class="env-title">What We Have Accomplished</div>
    <div class="env-body">
        <p>We can now solve any homogeneous 2D linear system \\(\\mathbf{x}' = A\\mathbf{x}\\) by finding the eigenvalues and eigenvectors of \\(A\\). The three eigenvalue cases (real distinct, complex, repeated) account for all possible behaviors of constant-coefficient linear systems. The table below collects everything:</p>
    </div>
</div>

<table style="margin:1em auto;border-collapse:collapse;font-size:0.9em;">
<tr style="border-bottom:2px solid #30363d;">
    <th style="padding:4px 12px;">Eigenvalues</th>
    <th style="padding:4px 12px;">Phase portrait</th>
    <th style="padding:4px 12px;">Stability</th>
    <th style="padding:4px 12px;">General solution form</th>
</tr>
<tr><td style="padding:4px 12px;">\\(\\lambda_1 < \\lambda_2 < 0\\)</td><td>Stable node</td><td>Asymp. stable</td><td>\\(c_1\\mathbf{v}_1 e^{\\lambda_1 t} + c_2\\mathbf{v}_2 e^{\\lambda_2 t}\\)</td></tr>
<tr><td style="padding:4px 12px;">\\(0 < \\lambda_1 < \\lambda_2\\)</td><td>Unstable node</td><td>Unstable</td><td>same form</td></tr>
<tr><td style="padding:4px 12px;">\\(\\lambda_1 < 0 < \\lambda_2\\)</td><td>Saddle</td><td>Unstable</td><td>same form</td></tr>
<tr><td style="padding:4px 12px;">\\(\\alpha \\pm i\\beta, \\alpha < 0\\)</td><td>Stable spiral</td><td>Asymp. stable</td><td>\\(e^{\\alpha t}(\\mathbf{a}\\cos\\beta t \\mp \\mathbf{b}\\sin\\beta t)\\)</td></tr>
<tr><td style="padding:4px 12px;">\\(\\alpha \\pm i\\beta, \\alpha > 0\\)</td><td>Unstable spiral</td><td>Unstable</td><td>same form</td></tr>
<tr><td style="padding:4px 12px;">\\(\\pm i\\beta\\)</td><td>Center</td><td>Stable (not asymp.)</td><td>\\(\\mathbf{a}\\cos\\beta t \\mp \\mathbf{b}\\sin\\beta t\\)</td></tr>
<tr><td style="padding:4px 12px;">\\(\\lambda = \\lambda_0\\), complete</td><td>Star node</td><td>depends on sign</td><td>\\(e^{\\lambda_0 t}\\mathbf{x}_0\\)</td></tr>
<tr><td style="padding:4px 12px;">\\(\\lambda = \\lambda_0\\), deficient</td><td>Degenerate node</td><td>depends on sign</td><td>\\(c_1\\mathbf{v}_1 e^{\\lambda t} + c_2(\\mathbf{v}_1 t + \\mathbf{v}_2)e^{\\lambda t}\\)</td></tr>
</table>

<h3>What Comes Next</h3>

<p>This classification via eigenvalues is the foundation for three subsequent developments:</p>

<div class="env-block remark">
    <div class="env-title">Preview of Coming Chapters</div>
    <div class="env-body">
        <ol>
            <li><strong>Chapter 13 (Phase Portraits & Classification):</strong> A systematic topological classification of all equilibria, including the trace-determinant diagram as a complete guide.</li>
            <li><strong>Chapter 14 (Matrix Exponentials):</strong> The formula \\(\\mathbf{x}(t) = e^{At}\\mathbf{x}_0\\) unifies all cases. We will learn to compute \\(e^{At}\\) directly using the Cayley-Hamilton theorem and diagonalization.</li>
            <li><strong>Chapter 15 (Nonlinear Systems):</strong> Near an equilibrium, a nonlinear system \\(\\mathbf{x}' = \\mathbf{f}(\\mathbf{x})\\) behaves like the linear system \\(\\mathbf{x}' = Df(\\mathbf{x}_0)\\mathbf{x}\\). The Hartman-Grobman theorem makes this precise for hyperbolic equilibria (all eigenvalues with nonzero real part).</li>
        </ol>
    </div>
</div>

<h3>The Key Insight</h3>

<p>The deepest insight of this chapter is that <strong>eigenvalues encode dynamics</strong>:</p>
<ul>
    <li>The <em>real part</em> of an eigenvalue determines growth/decay (stability).</li>
    <li>The <em>imaginary part</em> determines oscillation frequency.</li>
    <li>The <em>eigenvectors</em> determine the principal directions of the flow.</li>
</ul>

<p>This connection between spectral theory (eigenvalues) and dynamical behavior runs through all of modern dynamical systems theory, from finite-dimensional ODE systems to infinite-dimensional PDE problems.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Hyperbolic Equilibrium)</div>
    <div class="env-body">
        <p>An equilibrium \\(\\mathbf{x}_0\\) of \\(\\mathbf{x}' = A\\mathbf{x}\\) is <strong>hyperbolic</strong> if no eigenvalue of \\(A\\) has zero real part (i.e., no eigenvalue on the imaginary axis). Hyperbolic equilibria are structurally stable: small perturbations of \\(A\\) do not change the qualitative phase portrait.</p>
        <p>Centers (\\(\\lambda = \\pm i\\beta\\)) are the <em>only</em> non-hyperbolic case for 2D systems with \\(\\det A \\neq 0\\). They are structurally fragile: an arbitrarily small perturbation can turn a center into a spiral.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Classify the equilibrium at the origin for each matrix without computing eigenvectors: (a) \\(A = \\begin{pmatrix} -2 & 1 \\\\ 1 & -2 \\end{pmatrix}\\), (b) \\(A = \\begin{pmatrix} 0 & 1 \\\\ -4 & 0 \\end{pmatrix}\\), (c) \\(A = \\begin{pmatrix} 1 & -1 \\\\ 1 & 3 \\end{pmatrix}\\).',
                    hint: 'Compute \\(\\tau = \\operatorname{tr}A\\), \\(\\delta = \\det A\\), and \\(\\Delta = \\tau^2 - 4\\delta\\) for each. The signs tell you the type.',
                    solution: '(a) \\(\\tau=-4, \\delta=3, \\Delta=4>0\\). Real eigenvalues \\(\\lambda=-1,-3\\), both negative: <strong>stable node</strong>. (b) \\(\\tau=0, \\delta=4, \\Delta=-16<0\\). Purely imaginary \\(\\lambda=\\pm 2i\\): <strong>center</strong>. (c) \\(\\tau=4, \\delta=4, \\Delta=0\\). Repeated \\(\\lambda=2\\). Check: \\(A-2I = \\begin{pmatrix}-1&-1\\\\1&1\\end{pmatrix} \\neq 0\\), so deficient: <strong>unstable degenerate node</strong>.'
                },
                {
                    question: 'Explain why a center is not structurally stable but a spiral is. Give a concrete example: start with \\(A = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\) (a center) and add \\(\\epsilon I\\). What happens?',
                    hint: 'Adding \\(\\epsilon I\\) shifts both eigenvalues by \\(\\epsilon\\), moving them off the imaginary axis.',
                    solution: 'Original: \\(\\lambda = \\pm i\\) (center). After perturbation: \\(A + \\epsilon I\\) has eigenvalues \\(\\epsilon \\pm i\\). For any \\(\\epsilon > 0\\), this is an unstable spiral; for \\(\\epsilon < 0\\), a stable spiral. The center only exists at \\(\\epsilon = 0\\) exactly. Spirals and nodes are hyperbolic, so small perturbations preserve their type (by the implicit function theorem applied to the characteristic polynomial).'
                },
                {
                    question: 'A 2x2 system has \\(\\operatorname{tr}A = -6\\) and \\(\\det A = 10\\). Without finding \\(A\\), determine: (i) the eigenvalues, (ii) the type of equilibrium, (iii) whether it is stable.',
                    hint: 'Use \\(\\lambda = (\\tau \\pm \\sqrt{\\tau^2 - 4\\delta})/2\\).',
                    solution: '\\(\\Delta = 36 - 40 = -4 < 0\\), so eigenvalues are complex: \\(\\lambda = (-6 \\pm \\sqrt{-4})/2 = -3 \\pm i\\). (i) \\(\\lambda = -3 \\pm i\\). (ii) Stable spiral (\\(\\alpha = -3 < 0\\), \\(\\beta = 1 \\neq 0\\)). (iii) Asymptotically stable since Re(\\(\\lambda\\)) \\(< 0\\).'
                }
            ]
        }
    ]
});
