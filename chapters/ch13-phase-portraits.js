window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch13',
    number: 13,
    title: 'Phase Portraits & Classification',
    subtitle: 'The complete classification of 2D linear systems',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Why Phase Portraits?',
            content: `
<h2>Why Phase Portraits?</h2>

<div class="env-block intuition">
    <div class="env-title">From Solutions to Pictures</div>
    <div class="env-body">
        <p>So far we have solved systems \\(\\mathbf{x}' = A\\mathbf{x}\\) by finding eigenvalues and eigenvectors. The solution formulas are useful, but they bury the qualitative behavior under exponentials and matrix algebra. A <strong>phase portrait</strong> shows the geometry: every initial condition \\(\\mathbf{x}(0)\\) launches a trajectory in the \\((x_1, x_2)\\)-plane, and the pattern of all trajectories reveals, at a glance, whether solutions converge, diverge, rotate, or oscillate.</p>
    </div>
</div>

<p>Consider the general 2D linear system</p>

\\[
\\begin{pmatrix} x_1' \\\\ x_2' \\end{pmatrix}
= \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}
\\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix},
\\quad \\text{i.e., } \\mathbf{x}' = A\\mathbf{x}.
\\]

<p>The eigenvalues \\(\\lambda_1, \\lambda_2\\) of \\(A\\) are the roots of</p>

\\[
\\lambda^2 - \\tau\\lambda + \\delta = 0, \\quad \\text{where } \\tau = \\operatorname{tr}(A) = a + d,\\quad \\delta = \\det(A) = ad - bc.
\\]

<p>The discriminant is \\(\\Delta = \\tau^2 - 4\\delta\\). The signs and magnitudes of \\(\\tau\\), \\(\\delta\\), and \\(\\Delta\\) determine the type of phase portrait completely. This is the classification problem we solve in this chapter.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Phase Portrait)</div>
    <div class="env-body">
        <p>The <strong>phase portrait</strong> of \\(\\mathbf{x}' = A\\mathbf{x}\\) is the collection of all trajectories \\(\\{\\mathbf{x}(t) : t \\in \\mathbb{R}\\}\\) in the \\((x_1, x_2)\\)-plane, drawn for a representative set of initial conditions.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">The Central Insight</div>
    <div class="env-body">
        <p>Two matrices with the same eigenvalue configuration produce topologically equivalent phase portraits, even if the matrices look completely different. The eigenvalues tell the whole story for linear systems. This is why the trace-determinant classification is so powerful: it reduces the infinite variety of \\(2 \\times 2\\) matrices to a handful of qualitative types.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: []
        },

        // ================================================================
        // SECTION 2: The Trace-Determinant Plane
        // ================================================================
        {
            id: 'sec-trace-det',
            title: 'The Trace-Determinant Plane',
            content: `
<h2>The Trace-Determinant Classification</h2>

<div class="env-block intuition">
    <div class="env-title">One Diagram to Rule Them All</div>
    <div class="env-body">
        <p>Instead of memorizing separate cases, we plot every \\(2 \\times 2\\) matrix as a single point \\((\\tau, \\delta)\\) in the trace-determinant plane. The parabola \\(\\delta = \\tau^2/4\\) (the zero-discriminant curve) divides this plane into regions, and each region corresponds to a distinct phase portrait type.</p>
    </div>
</div>

<p>Recall: the eigenvalues satisfy \\(\\lambda^2 - \\tau\\lambda + \\delta = 0\\), so</p>

\\[
\\lambda_{1,2} = \\frac{\\tau \\pm \\sqrt{\\tau^2 - 4\\delta}}{2}.
\\]

<p>The sign of the discriminant \\(\\Delta = \\tau^2 - 4\\delta\\) determines the nature of the eigenvalues:</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 13.1 (Classification of 2D Linear Systems)</div>
    <div class="env-body">
        <p>Let \\(\\tau = \\operatorname{tr}(A)\\) and \\(\\delta = \\det(A)\\). The phase portrait of \\(\\mathbf{x}' = A\\mathbf{x}\\) is determined as follows:</p>
        <table style="width:100%; border-collapse:collapse; margin:12px 0; font-size:0.9em;">
            <tr style="border-bottom:2px solid var(--border-default);">
                <th style="padding:8px; text-align:left;">Region</th>
                <th style="padding:8px; text-align:left;">Eigenvalue Type</th>
                <th style="padding:8px; text-align:left;">Phase Portrait</th>
            </tr>
            <tr style="border-bottom:1px solid var(--border-subtle);">
                <td style="padding:8px;">\\(\\delta < 0\\)</td>
                <td style="padding:8px;">Real, opposite sign</td>
                <td style="padding:8px;"><strong>Saddle point</strong></td>
            </tr>
            <tr style="border-bottom:1px solid var(--border-subtle);">
                <td style="padding:8px;">\\(\\delta > 0,\\; \\Delta > 0,\\; \\tau < 0\\)</td>
                <td style="padding:8px;">Real, both negative</td>
                <td style="padding:8px;"><strong>Stable node</strong></td>
            </tr>
            <tr style="border-bottom:1px solid var(--border-subtle);">
                <td style="padding:8px;">\\(\\delta > 0,\\; \\Delta > 0,\\; \\tau > 0\\)</td>
                <td style="padding:8px;">Real, both positive</td>
                <td style="padding:8px;"><strong>Unstable node</strong></td>
            </tr>
            <tr style="border-bottom:1px solid var(--border-subtle);">
                <td style="padding:8px;">\\(\\Delta < 0,\\; \\tau < 0\\)</td>
                <td style="padding:8px;">Complex, negative real part</td>
                <td style="padding:8px;"><strong>Stable spiral</strong></td>
            </tr>
            <tr style="border-bottom:1px solid var(--border-subtle);">
                <td style="padding:8px;">\\(\\Delta < 0,\\; \\tau > 0\\)</td>
                <td style="padding:8px;">Complex, positive real part</td>
                <td style="padding:8px;"><strong>Unstable spiral</strong></td>
            </tr>
            <tr style="border-bottom:1px solid var(--border-subtle);">
                <td style="padding:8px;">\\(\\Delta < 0,\\; \\tau = 0\\)</td>
                <td style="padding:8px;">Purely imaginary</td>
                <td style="padding:8px;"><strong>Center</strong></td>
            </tr>
            <tr>
                <td style="padding:8px;">\\(\\delta = 0\\)</td>
                <td style="padding:8px;">At least one zero eigenvalue</td>
                <td style="padding:8px;"><strong>Degenerate</strong> (line of equilibria)</td>
            </tr>
        </table>
    </div>
</div>

<p>The parabola \\(\\delta = \\tau^2/4\\) is the boundary between nodes and spirals. On the parabola itself (\\(\\Delta = 0\\)), we get <strong>repeated eigenvalues</strong>, yielding either a <strong>star node</strong> (if \\(A\\) is a scalar multiple of the identity) or a <strong>degenerate node</strong> (one eigenvector direction, with algebraic multiplicity 2 but geometric multiplicity 1).</p>

<div class="env-block remark">
    <div class="env-title">Stability at a Glance</div>
    <div class="env-body">
        <p>The origin is <strong>asymptotically stable</strong> if and only if \\(\\tau < 0\\) and \\(\\delta > 0\\). This is the upper-left quadrant of the \\((\\tau, \\delta)\\) plane (below the parabola for nodes, above for spirals). Everything to the right of the \\(\\delta\\)-axis (\\(\\tau > 0\\)) is unstable.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-trace-det-diagram"></div>
`,
            visualizations: [
                {
                    id: 'viz-trace-det-diagram',
                    title: 'The Trace-Determinant Diagram',
                    description: 'Click anywhere in the (trace, det) plane to see the corresponding phase portrait. The parabola separates nodes from spirals. Regions are color-coded by type.',
                    setup: function(body, controls) {
                        // Create two-panel layout
                        var wrapper = document.createElement('div');
                        wrapper.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;justify-content:center;';
                        body.appendChild(wrapper);

                        var leftDiv = document.createElement('div');
                        var rightDiv = document.createElement('div');
                        wrapper.appendChild(leftDiv);
                        wrapper.appendChild(rightDiv);

                        var vizL = new VizEngine(leftDiv, {
                            width: 280, height: 320,
                            originX: 140, originY: 200, scale: 28
                        });
                        var vizR = new VizEngine(rightDiv, {
                            width: 280, height: 320,
                            originX: 140, originY: 160, scale: 40
                        });

                        var curTau = -1.5;
                        var curDet = 1.0;
                        var infoDiv = document.createElement('div');
                        infoDiv.style.cssText = 'text-align:center;font-size:0.82rem;color:#c9d1d9;padding:4px 0;min-height:40px;';
                        body.appendChild(infoDiv);

                        function classify(tau, det) {
                            var disc = tau * tau - 4 * det;
                            if (det < -0.01) return { type: 'Saddle', color: vizL.colors.red, stable: false };
                            if (Math.abs(det) < 0.01) return { type: 'Degenerate', color: vizL.colors.yellow, stable: false };
                            if (disc > 0.01) {
                                if (tau < -0.01) return { type: 'Stable Node', color: vizL.colors.blue, stable: true };
                                if (tau > 0.01) return { type: 'Unstable Node', color: vizL.colors.orange, stable: false };
                                return { type: 'Star Node', color: vizL.colors.purple, stable: false };
                            }
                            if (disc < -0.01) {
                                if (Math.abs(tau) < 0.01) return { type: 'Center', color: vizL.colors.green, stable: false };
                                if (tau < 0) return { type: 'Stable Spiral', color: vizL.colors.teal, stable: true };
                                return { type: 'Unstable Spiral', color: vizL.colors.pink, stable: false };
                            }
                            // On parabola
                            if (tau < -0.01) return { type: 'Degenerate Node (stable)', color: vizL.colors.purple, stable: true };
                            if (tau > 0.01) return { type: 'Degenerate Node (unstable)', color: vizL.colors.purple, stable: false };
                            return { type: 'Zero', color: vizL.colors.yellow, stable: false };
                        }

                        function buildMatrix(tau, det) {
                            // Construct a matrix with given trace and determinant
                            // A = [[tau/2 + s, 1], [det - (tau/2+s)(tau/2-s), tau/2 - s]]
                            // Simple: A = [[0, -det], [1, tau]] has tr=tau, det=det
                            return [[0, -det], [1, tau]];
                        }

                        function solveTrajectory(A, x0, y0, dt, steps) {
                            var pts = [];
                            var x = x0, y = y0;
                            for (var i = 0; i < steps; i++) {
                                pts.push([x, y]);
                                var dx = A[0][0] * x + A[0][1] * y;
                                var dy = A[1][0] * x + A[1][1] * y;
                                x += dx * dt;
                                y += dy * dt;
                                if (x * x + y * y > 400) break;
                            }
                            return pts;
                        }

                        function drawPhasePortrait() {
                            var A = buildMatrix(curTau, curDet);
                            var cls = classify(curTau, curDet);

                            vizR.clear();
                            vizR.drawGrid(1);
                            vizR.drawAxes();
                            var ctx = vizR.ctx;

                            // Draw trajectories from various initial conditions
                            var ics = [];
                            var nIc = 12;
                            for (var i = 0; i < nIc; i++) {
                                var ang = 2 * Math.PI * i / nIc;
                                ics.push([2.5 * Math.cos(ang), 2.5 * Math.sin(ang)]);
                                ics.push([1.2 * Math.cos(ang), 1.2 * Math.sin(ang)]);
                            }

                            var dt = cls.stable ? 0.01 : -0.01;
                            var steps = 800;

                            // Also draw forward trajectories for the non-stable case
                            var dtFwd = 0.01;

                            for (var j = 0; j < ics.length; j++) {
                                // Forward trajectory
                                var ptsFwd = solveTrajectory(A, ics[j][0], ics[j][1], dtFwd, steps);
                                ctx.strokeStyle = cls.color + '66';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                for (var k = 0; k < ptsFwd.length; k++) {
                                    var sp = vizR.toScreen(ptsFwd[k][0], ptsFwd[k][1]);
                                    k === 0 ? ctx.moveTo(sp[0], sp[1]) : ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();

                                // Draw arrowhead at midpoint of forward trajectory
                                if (ptsFwd.length > 20) {
                                    var mi = Math.min(15, ptsFwd.length - 2);
                                    var p1 = vizR.toScreen(ptsFwd[mi][0], ptsFwd[mi][1]);
                                    var p2 = vizR.toScreen(ptsFwd[mi + 1][0], ptsFwd[mi + 1][1]);
                                    var adx = p2[0] - p1[0], ady = p2[1] - p1[1];
                                    var al = Math.sqrt(adx * adx + ady * ady);
                                    if (al > 1) {
                                        var aAngle = Math.atan2(ady, adx);
                                        ctx.fillStyle = cls.color + 'aa';
                                        ctx.beginPath();
                                        ctx.moveTo(p2[0], p2[1]);
                                        ctx.lineTo(p2[0] - 8 * Math.cos(aAngle - 0.4), p2[1] - 8 * Math.sin(aAngle - 0.4));
                                        ctx.lineTo(p2[0] - 8 * Math.cos(aAngle + 0.4), p2[1] - 8 * Math.sin(aAngle + 0.4));
                                        ctx.closePath();
                                        ctx.fill();
                                    }
                                }

                                // Backward trajectory (for more complete portrait)
                                var ptsBwd = solveTrajectory(A, ics[j][0], ics[j][1], -dtFwd, steps);
                                ctx.strokeStyle = cls.color + '33';
                                ctx.lineWidth = 0.8;
                                ctx.beginPath();
                                for (var k2 = 0; k2 < ptsBwd.length; k2++) {
                                    var sp2 = vizR.toScreen(ptsBwd[k2][0], ptsBwd[k2][1]);
                                    k2 === 0 ? ctx.moveTo(sp2[0], sp2[1]) : ctx.lineTo(sp2[0], sp2[1]);
                                }
                                ctx.stroke();
                            }

                            // Origin
                            vizR.drawPoint(0, 0, vizL.colors.white, null, 4);

                            // Title
                            vizR.screenText(cls.type, vizR.width / 2, 16, cls.color, 13);
                        }

                        function drawTrDetPlane() {
                            vizL.clear();
                            var ctx = vizL.ctx;

                            // Draw colored regions
                            var pw = vizL.width, ph = vizL.height;
                            for (var py = 0; py < ph; py += 3) {
                                for (var px = 0; px < pw; px += 3) {
                                    var coords = vizL.toMath(px, py);
                                    var t = coords[0], d = coords[1];
                                    var c = classify(t, d);
                                    ctx.fillStyle = c.color + '18';
                                    ctx.fillRect(px, py, 3, 3);
                                }
                            }

                            vizL.drawGrid(1);
                            vizL.drawAxes();

                            // Draw parabola delta = tau^2 / 4
                            ctx.strokeStyle = vizL.colors.purple;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var started = false;
                            for (var t2 = -6; t2 <= 6; t2 += 0.05) {
                                var d2 = t2 * t2 / 4;
                                var sp = vizL.toScreen(t2, d2);
                                if (sp[1] < 0 || sp[1] > ph) { started = false; continue; }
                                if (!started) { ctx.moveTo(sp[0], sp[1]); started = true; }
                                else ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.stroke();

                            // Label axes
                            vizL.screenText('\u03C4 (trace)', vizL.width - 10, vizL.originY - 10, vizL.colors.text, 10, 'right');
                            vizL.screenText('\u03B4 (det)', vizL.originX + 6, 10, vizL.colors.text, 10, 'left');

                            // Label parabola
                            var pLbl = vizL.toScreen(3.2, 3.2 * 3.2 / 4);
                            ctx.fillStyle = vizL.colors.purple;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('\u03B4=\u03C4\u00B2/4', pLbl[0] + 4, pLbl[1] - 4);

                            // Draw current point
                            var cls = classify(curTau, curDet);
                            vizL.drawPoint(curTau, curDet, vizL.colors.white, null, 6);
                            vizL.drawPoint(curTau, curDet, cls.color, null, 4);

                            // Labels in regions
                            vizL.drawText('Saddle', 0, -2.5, vizL.colors.red + 'aa', 9);
                            vizL.drawText('Stable', -2.5, 2, vizL.colors.blue + 'aa', 8);
                            vizL.drawText('Node', -2.5, 1.4, vizL.colors.blue + 'aa', 8);
                            vizL.drawText('Unstable', 2.5, 2, vizL.colors.orange + 'aa', 8);
                            vizL.drawText('Node', 2.5, 1.4, vizL.colors.orange + 'aa', 8);
                            vizL.drawText('Spiral', -1.2, 4.5, vizL.colors.teal + 'aa', 8);
                            vizL.drawText('Spiral', 1.2, 4.5, vizL.colors.pink + 'aa', 8);

                            // Info
                            var disc = curTau * curTau - 4 * curDet;
                            infoDiv.innerHTML = '<b style="color:' + cls.color + '">' + cls.type + '</b> &mdash; ' +
                                '\u03C4=' + curTau.toFixed(2) + ', \u03B4=' + curDet.toFixed(2) +
                                ', \u0394=' + disc.toFixed(2);
                        }

                        // Click handler for left panel
                        vizL.canvas.addEventListener('click', function(e) {
                            var rect = vizL.canvas.getBoundingClientRect();
                            var mx = e.clientX - rect.left;
                            var my = e.clientY - rect.top;
                            var coords = vizL.toMath(mx, my);
                            curTau = Math.round(coords[0] * 20) / 20;
                            curDet = Math.round(coords[1] * 20) / 20;
                            draw();
                        });

                        function draw() {
                            drawTrDetPlane();
                            drawPhasePortrait();
                        }
                        draw();
                        return vizL;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the matrix \\(A = \\begin{pmatrix} -3 & 1 \\\\ 0 & -2 \\end{pmatrix}\\), compute \\(\\tau\\), \\(\\delta\\), and \\(\\Delta\\). Identify the phase portrait type.',
                    hint: 'The trace is the sum of diagonal entries. The determinant is \\(ad - bc\\). Then check which region of the trace-determinant plane the point falls in.',
                    solution: '\\(\\tau = -3 + (-2) = -5\\), \\(\\delta = (-3)(-2) - (1)(0) = 6\\), \\(\\Delta = 25 - 24 = 1 > 0\\). Since \\(\\delta > 0\\), \\(\\Delta > 0\\), and \\(\\tau < 0\\), both eigenvalues are real and negative: \\(\\lambda = (-5 \\pm 1)/2 = -2, -3\\). This is a <strong>stable node</strong>.'
                },
                {
                    question: 'Show that if \\(\\det(A) < 0\\), the origin must be a saddle point, regardless of the trace.',
                    hint: 'If \\(\\delta < 0\\), what can you say about the sign of the discriminant? And about the two eigenvalues?',
                    solution: 'If \\(\\delta < 0\\), then \\(\\Delta = \\tau^2 - 4\\delta > \\tau^2 \\geq 0\\), so \\(\\Delta > 0\\) and the eigenvalues are real. Also, \\(\\lambda_1 \\lambda_2 = \\delta < 0\\), so the eigenvalues have opposite signs. Opposite-sign real eigenvalues always produce a saddle.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Stable and Unstable Nodes
        // ================================================================
        {
            id: 'sec-stable-node',
            title: 'Nodes',
            content: `
<h2>Stable and Unstable Nodes</h2>

<div class="env-block intuition">
    <div class="env-title">Two Distinct Real Eigenvalues, Same Sign</div>
    <div class="env-body">
        <p>When both eigenvalues are real, negative, and distinct (say \\(\\lambda_1 < \\lambda_2 < 0\\)), every trajectory approaches the origin as \\(t \\to \\infty\\). The general solution is \\(\\mathbf{x}(t) = c_1 e^{\\lambda_1 t}\\mathbf{v}_1 + c_2 e^{\\lambda_2 t}\\mathbf{v}_2\\). Since \\(|\\lambda_1| > |\\lambda_2|\\), the \\(e^{\\lambda_1 t}\\) term decays faster, so for large \\(t\\) the trajectory aligns with \\(\\mathbf{v}_2\\) (the "slow" eigenvector). This creates the characteristic pattern: trajectories are tangent to the slow eigenvector near the origin.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 13.2 (Node Behavior)</div>
    <div class="env-body">
        <p>Suppose \\(A\\) has real eigenvalues \\(\\lambda_1 < \\lambda_2 < 0\\) with eigenvectors \\(\\mathbf{v}_1, \\mathbf{v}_2\\).</p>
        <ol>
            <li>All trajectories approach the origin as \\(t \\to \\infty\\).</li>
            <li>Trajectories starting on the eigenvector lines approach along straight lines.</li>
            <li>All other trajectories are tangent to \\(\\mathbf{v}_2\\) (the slow eigenvector) as \\(t \\to \\infty\\).</li>
            <li>As \\(t \\to -\\infty\\), non-eigenvector trajectories are tangent to \\(\\mathbf{v}_1\\) (the fast eigenvector).</li>
        </ol>
        <p>For \\(0 < \\lambda_2 < \\lambda_1\\), reverse time: trajectories move away from the origin, producing an <strong>unstable node</strong>.</p>
    </div>
</div>

<p>The <strong>star node</strong> (or proper node) arises when \\(\\lambda_1 = \\lambda_2\\) and \\(A = \\lambda I\\). Every direction is an eigenvector, so all trajectories are straight lines through the origin. The <strong>degenerate node</strong> (or improper node) occurs when \\(\\lambda_1 = \\lambda_2\\) but there is only one independent eigenvector. Trajectories still approach along the single eigenvector direction, but with a characteristic "bending" caused by the generalized eigenvector.</p>

<div class="env-block example">
    <div class="env-title">Example: Stable Node</div>
    <div class="env-body">
        <p>\\(A = \\begin{pmatrix} -3 & 0 \\\\ 0 & -1 \\end{pmatrix}\\). Eigenvalues: \\(\\lambda_1 = -3\\) (fast), \\(\\lambda_2 = -1\\) (slow). Eigenvectors: \\(\\mathbf{v}_1 = (1,0)^T\\), \\(\\mathbf{v}_2 = (0,1)^T\\).</p>
        <p>Solution: \\(x_1(t) = c_1 e^{-3t}\\), \\(x_2(t) = c_2 e^{-t}\\). Eliminating \\(t\\): \\(x_1 = (c_1/c_2^3) x_2^3\\). Near the origin, trajectories approach tangent to the \\(x_2\\)-axis (the slow eigenvector direction).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-stable-node"></div>
`,
            visualizations: [
                {
                    id: 'viz-stable-node',
                    title: 'Stable Node: Drag the Initial Condition',
                    description: 'Drag the initial condition to see how the trajectory approaches the origin. The slow eigenvector (blue dashed) attracts all nearby trajectories; the fast eigenvector (orange dashed) is approached only in backward time.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 280, originY: 200, scale: 50
                        });

                        var lam1 = -3;
                        var lam2 = -1;

                        VizEngine.createSlider(controls, '\u03BB\u2081 (fast)', -5, -0.2, lam1, 0.1, function(v) {
                            lam1 = v; draw();
                        });
                        VizEngine.createSlider(controls, '\u03BB\u2082 (slow)', -5, -0.2, lam2, 0.1, function(v) {
                            lam2 = v; draw();
                        });

                        var ic = viz.addDraggable('ic', 2, 1.5, viz.colors.green, 8, function() { draw(); });

                        function solveNode(x0, y0, dt, steps) {
                            var pts = [];
                            var x = x0, y = y0;
                            for (var i = 0; i < steps; i++) {
                                pts.push([x, y]);
                                var dx = lam1 * x;
                                var dy = lam2 * y;
                                x += dx * dt;
                                y += dy * dt;
                                if (x * x + y * y > 100) break;
                                if (x * x + y * y < 1e-8) break;
                            }
                            return pts;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Ensure lam1 is the more negative (faster decay)
                            var fast = Math.min(lam1, lam2);
                            var slow = Math.max(lam1, lam2);

                            // Draw eigenvector lines (for diagonal system, they are axes)
                            viz.drawLine(-5, 0, 5, 0, viz.colors.orange + '66', 1.5, true);
                            viz.drawLine(0, -5, 0, 5, viz.colors.blue + '66', 1.5, true);

                            // Labels
                            viz.drawText('fast (\u03BB\u2081=' + fast.toFixed(1) + ')', 3.5, 0.2, viz.colors.orange, 10, 'center', 'bottom');
                            viz.drawText('slow (\u03BB\u2082=' + slow.toFixed(1) + ')', 0.2, 3.5, viz.colors.blue, 10, 'left', 'middle');

                            // Background trajectories
                            var nIc = 16;
                            for (var i = 0; i < nIc; i++) {
                                var ang = 2 * Math.PI * i / nIc;
                                var r0 = 3.5;
                                var pts = solveNode(r0 * Math.cos(ang), r0 * Math.sin(ang), 0.005, 1500);
                                ctx.strokeStyle = viz.colors.purple + '44';
                                ctx.lineWidth = 0.8;
                                ctx.beginPath();
                                for (var k = 0; k < pts.length; k++) {
                                    var sp = viz.toScreen(pts[k][0], pts[k][1]);
                                    k === 0 ? ctx.moveTo(sp[0], sp[1]) : ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();
                            }

                            // Highlighted trajectory from IC
                            var ptsFwd = solveNode(ic.x, ic.y, 0.005, 2000);
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var k2 = 0; k2 < ptsFwd.length; k2++) {
                                var sp2 = viz.toScreen(ptsFwd[k2][0], ptsFwd[k2][1]);
                                k2 === 0 ? ctx.moveTo(sp2[0], sp2[1]) : ctx.lineTo(sp2[0], sp2[1]);
                            }
                            ctx.stroke();

                            // Backward from IC
                            var ptsBwd = solveNode(ic.x, ic.y, -0.005, 1000);
                            ctx.strokeStyle = viz.colors.green + '55';
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var k3 = 0; k3 < ptsBwd.length; k3++) {
                                var sp3 = viz.toScreen(ptsBwd[k3][0], ptsBwd[k3][1]);
                                k3 === 0 ? ctx.moveTo(sp3[0], sp3[1]) : ctx.lineTo(sp3[0], sp3[1]);
                            }
                            ctx.stroke();

                            // Arrowhead on forward trajectory
                            if (ptsFwd.length > 20) {
                                var mi = 18;
                                var p1 = viz.toScreen(ptsFwd[mi][0], ptsFwd[mi][1]);
                                var p2 = viz.toScreen(ptsFwd[mi + 1][0], ptsFwd[mi + 1][1]);
                                var adx = p2[0] - p1[0], ady = p2[1] - p1[1];
                                var al = Math.sqrt(adx * adx + ady * ady);
                                if (al > 0.5) {
                                    var aAng = Math.atan2(ady, adx);
                                    ctx.fillStyle = viz.colors.green;
                                    ctx.beginPath();
                                    ctx.moveTo(p2[0], p2[1]);
                                    ctx.lineTo(p2[0] - 10 * Math.cos(aAng - 0.4), p2[1] - 10 * Math.sin(aAng - 0.4));
                                    ctx.lineTo(p2[0] - 10 * Math.cos(aAng + 0.4), p2[1] - 10 * Math.sin(aAng + 0.4));
                                    ctx.closePath();
                                    ctx.fill();
                                }
                            }

                            // Origin
                            viz.drawPoint(0, 0, viz.colors.white, null, 4);
                            viz.drawDraggables();
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Consider \\(A = \\begin{pmatrix} -1 & 4 \\\\ 0 & -3 \\end{pmatrix}\\). Find the eigenvalues and eigenvectors, then sketch the phase portrait. Which eigenvector is "fast" and which is "slow"?',
                    hint: 'The matrix is upper triangular, so eigenvalues are on the diagonal. Find the eigenvectors by solving \\((A - \\lambda I)\\mathbf{v} = 0\\) for each eigenvalue.',
                    solution: 'Eigenvalues: \\(\\lambda_1 = -1\\) (slow), \\(\\lambda_2 = -3\\) (fast). For \\(\\lambda_1 = -1\\): \\(\\mathbf{v}_1 = (1, 0)^T\\). For \\(\\lambda_2 = -3\\): solving gives \\(\\mathbf{v}_2 = (2, 1)^T\\). The fast eigenvector \\(\\mathbf{v}_2\\) (along \\(\\lambda_2 = -3\\)) decays quickly; trajectories approach tangent to \\(\\mathbf{v}_1\\) (the slow eigenvector) as \\(t \\to \\infty\\). This is a stable node.'
                },
                {
                    question: 'If \\(\\lambda_1 = \\lambda_2 = \\lambda < 0\\) and \\(A \\neq \\lambda I\\), explain why there is only one eigenvector direction and describe the resulting phase portrait.',
                    hint: 'If \\(A - \\lambda I \\neq 0\\) but \\((A - \\lambda I)^2 = 0\\), there is a generalized eigenvector. The solution involves a \\(te^{\\lambda t}\\) term.',
                    solution: 'When \\(A - \\lambda I \\neq 0\\) but \\((A - \\lambda I)^2 = 0\\), the Jordan form is \\(\\begin{pmatrix} \\lambda & 1 \\\\ 0 & \\lambda \\end{pmatrix}\\). The solution is \\(\\mathbf{x}(t) = e^{\\lambda t}(c_1 \\mathbf{v} + c_2(t\\mathbf{v} + \\mathbf{w}))\\) where \\(\\mathbf{w}\\) is the generalized eigenvector. As \\(t \\to \\infty\\), the \\(te^{\\lambda t}\\) term dominates briefly before the exponential decay wins. Trajectories approach tangent to the single eigenvector \\(\\mathbf{v}\\), but curve around it, creating the "degenerate node" pattern.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Saddle Points
        // ================================================================
        {
            id: 'sec-saddle',
            title: 'Saddle Points',
            content: `
<h2>Saddle Points</h2>

<div class="env-block intuition">
    <div class="env-title">Unstable in Every Direction Except Two</div>
    <div class="env-body">
        <p>A saddle arises when the eigenvalues are real with opposite signs, say \\(\\lambda_1 > 0 > \\lambda_2\\). Solutions along the eigenvector \\(\\mathbf{v}_2\\) (negative eigenvalue) converge to the origin; solutions along \\(\\mathbf{v}_1\\) (positive eigenvalue) diverge. For any other initial condition, the trajectory is initially attracted toward the origin along the stable manifold, then repelled along the unstable manifold. The result is a hyperbolic pattern.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Stable and Unstable Manifolds)</div>
    <div class="env-body">
        <p>For a saddle point at the origin:</p>
        <ul>
            <li>The <strong>stable manifold</strong> \\(W^s\\) is the set of initial conditions whose trajectories approach the origin as \\(t \\to +\\infty\\). For a linear saddle, \\(W^s\\) is the eigenspace of the negative eigenvalue.</li>
            <li>The <strong>unstable manifold</strong> \\(W^u\\) is the set of initial conditions whose trajectories approach the origin as \\(t \\to -\\infty\\). For a linear saddle, \\(W^u\\) is the eigenspace of the positive eigenvalue.</li>
        </ul>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 13.3 (Saddle Point Behavior)</div>
    <div class="env-body">
        <p>If \\(A\\) has eigenvalues \\(\\lambda_1 > 0 > \\lambda_2\\) with eigenvectors \\(\\mathbf{v}_1, \\mathbf{v}_2\\), then:</p>
        <ol>
            <li>The origin is an <strong>unstable</strong> equilibrium.</li>
            <li>Only trajectories starting exactly on the stable manifold \\(W^s = \\operatorname{span}(\\mathbf{v}_2)\\) converge to the origin.</li>
            <li>All other trajectories eventually diverge along the direction of \\(\\mathbf{v}_1\\).</li>
            <li>Trajectories are confined between the asymptotes formed by the eigenvector lines, creating four hyperbolic sectors.</li>
        </ol>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Canonical Saddle</div>
    <div class="env-body">
        <p>\\(A = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}\\). Solution: \\(x_1(t) = c_1 e^t\\), \\(x_2(t) = c_2 e^{-t}\\). Eliminating \\(t\\): \\(x_1 x_2 = c_1 c_2 = \\text{const}\\). These are hyperbolas with the coordinate axes as asymptotes.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-saddle"></div>
`,
            visualizations: [
                {
                    id: 'viz-saddle',
                    title: 'Saddle Point: Stable and Unstable Manifolds',
                    description: 'The blue line is the stable manifold (trajectories approach along it). The red line is the unstable manifold (trajectories depart along it). Drag the initial condition to see the hyperbolic trajectory pattern.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 280, originY: 200, scale: 50
                        });

                        var lamPos = 1.0;
                        var lamNeg = -2.0;
                        // Eigenvectors: rotate by angle theta
                        var theta = 0.3;

                        VizEngine.createSlider(controls, '\u03BB\u208A', 0.2, 4, lamPos, 0.1, function(v) {
                            lamPos = v; draw();
                        });
                        VizEngine.createSlider(controls, '\u03BB\u208B', -4, -0.2, lamNeg, 0.1, function(v) {
                            lamNeg = v; draw();
                        });
                        VizEngine.createSlider(controls, 'Rotation \u03B8', -1.5, 1.5, theta, 0.05, function(v) {
                            theta = v; draw();
                        });

                        var ic = viz.addDraggable('ic', 1.5, 2.0, viz.colors.green, 8, function() { draw(); });

                        function getMatrix() {
                            // A = R * diag(lamPos, lamNeg) * R^-1
                            var c = Math.cos(theta), s = Math.sin(theta);
                            var a11 = c * c * lamPos + s * s * lamNeg;
                            var a12 = c * s * (lamPos - lamNeg);
                            var a21 = c * s * (lamPos - lamNeg);
                            var a22 = s * s * lamPos + c * c * lamNeg;
                            return [[a11, a12], [a21, a22]];
                        }

                        function solve(A, x0, y0, dt, steps) {
                            var pts = [];
                            var x = x0, y = y0;
                            for (var i = 0; i < steps; i++) {
                                pts.push([x, y]);
                                var dx = A[0][0] * x + A[0][1] * y;
                                var dy = A[1][0] * x + A[1][1] * y;
                                x += dx * dt;
                                y += dy * dt;
                                if (x * x + y * y > 400) break;
                            }
                            return pts;
                        }

                        function drawCurve(ctx, pts, color, lw) {
                            ctx.strokeStyle = color;
                            ctx.lineWidth = lw;
                            ctx.beginPath();
                            for (var k = 0; k < pts.length; k++) {
                                var sp = viz.toScreen(pts[k][0], pts[k][1]);
                                k === 0 ? ctx.moveTo(sp[0], sp[1]) : ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.stroke();
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var A = getMatrix();

                            // Eigenvector directions
                            var c = Math.cos(theta), s = Math.sin(theta);
                            // Unstable manifold (positive eigenvalue direction)
                            viz.drawLine(-5 * c, -5 * s, 5 * c, 5 * s, viz.colors.red + '88', 2, true);
                            // Stable manifold (negative eigenvalue direction)
                            viz.drawLine(5 * s, -5 * c, -5 * s, 5 * c, viz.colors.blue + '88', 2, true);

                            // Labels
                            viz.drawText('W\u1D58 (unstable)', 3 * c + 0.3, 3 * s + 0.3, viz.colors.red, 10);
                            viz.drawText('W\u02E2 (stable)', -3 * s + 0.3, 3 * c + 0.3, viz.colors.blue, 10);

                            // Background trajectories
                            var nIc = 16;
                            for (var i = 0; i < nIc; i++) {
                                var ang = 2 * Math.PI * i / nIc;
                                var r0 = 3;
                                var ptsFwd = solve(A, r0 * Math.cos(ang), r0 * Math.sin(ang), 0.004, 800);
                                var ptsBwd = solve(A, r0 * Math.cos(ang), r0 * Math.sin(ang), -0.004, 800);
                                drawCurve(ctx, ptsFwd, viz.colors.purple + '33', 0.8);
                                drawCurve(ctx, ptsBwd, viz.colors.purple + '22', 0.6);
                            }

                            // Highlighted trajectory
                            var ptsFwd2 = solve(A, ic.x, ic.y, 0.003, 1200);
                            var ptsBwd2 = solve(A, ic.x, ic.y, -0.003, 1200);
                            drawCurve(ctx, ptsFwd2, viz.colors.green, 2.5);
                            drawCurve(ctx, ptsBwd2, viz.colors.green + '55', 1.5);

                            // Arrow on forward
                            if (ptsFwd2.length > 15) {
                                var mi = 12;
                                var p1 = viz.toScreen(ptsFwd2[mi][0], ptsFwd2[mi][1]);
                                var p2 = viz.toScreen(ptsFwd2[mi + 1][0], ptsFwd2[mi + 1][1]);
                                var adx = p2[0] - p1[0], ady = p2[1] - p1[1];
                                var al = Math.sqrt(adx * adx + ady * ady);
                                if (al > 0.5) {
                                    var aAng = Math.atan2(ady, adx);
                                    ctx.fillStyle = viz.colors.green;
                                    ctx.beginPath();
                                    ctx.moveTo(p2[0], p2[1]);
                                    ctx.lineTo(p2[0] - 10 * Math.cos(aAng - 0.4), p2[1] - 10 * Math.sin(aAng - 0.4));
                                    ctx.lineTo(p2[0] - 10 * Math.cos(aAng + 0.4), p2[1] - 10 * Math.sin(aAng + 0.4));
                                    ctx.closePath();
                                    ctx.fill();
                                }
                            }

                            viz.drawPoint(0, 0, viz.colors.white, null, 4);
                            viz.drawDraggables();
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the stable and unstable manifolds for \\(A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}\\) and sketch the phase portrait.',
                    hint: 'Find the eigenvalues and eigenvectors. The eigenvalues of this symmetric matrix are \\(\\lambda = 2 \\pm 1\\).',
                    solution: 'Eigenvalues: \\(\\lambda_1 = 3\\), \\(\\lambda_2 = 1\\). Both positive, so this is actually an unstable node, not a saddle. For a saddle, we need \\(\\det(A) < 0\\). Here \\(\\det = 4 - 1 = 3 > 0\\). Corrected example: \\(A = \\begin{pmatrix} 2 & 1 \\\\ 1 & -2 \\end{pmatrix}\\) gives \\(\\det = -5 < 0\\), eigenvalues \\(\\lambda = \\pm\\sqrt{5}\\). Eigenvectors: \\(\\mathbf{v}_+ = (1, \\sqrt{5}-2)^T\\), \\(\\mathbf{v}_- = (1, -\\sqrt{5}-2)^T\\). The stable manifold is \\(\\operatorname{span}(\\mathbf{v}_-)\\), unstable is \\(\\operatorname{span}(\\mathbf{v}_+)\\).'
                },
                {
                    question: 'Prove that for a saddle point, almost every trajectory eventually moves away from the origin. More precisely, show that the set of initial conditions leading to convergence has measure zero in \\(\\mathbb{R}^2\\).',
                    hint: 'The stable manifold is a one-dimensional subspace (a line through the origin). What is the Lebesgue measure of a line in \\(\\mathbb{R}^2\\)?',
                    solution: 'The stable manifold \\(W^s = \\operatorname{span}(\\mathbf{v}_2)\\) is a one-dimensional subspace of \\(\\mathbb{R}^2\\). A line in \\(\\mathbb{R}^2\\) has Lebesgue measure zero. Therefore, with probability 1 (under any absolutely continuous distribution on initial conditions), a randomly chosen initial condition does not lie on \\(W^s\\). For any such initial condition, the component along \\(\\mathbf{v}_1\\) is nonzero, and \\(c_1 e^{\\lambda_1 t} \\to \\infty\\) as \\(t \\to \\infty\\). So almost every trajectory diverges.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Spirals and Centers
        // ================================================================
        {
            id: 'sec-spirals',
            title: 'Spirals & Centers',
            content: `
<h2>Spirals and Centers</h2>

<div class="env-block intuition">
    <div class="env-title">Complex Eigenvalues: Rotation Meets Growth or Decay</div>
    <div class="env-body">
        <p>When \\(\\Delta = \\tau^2 - 4\\delta < 0\\), the eigenvalues are complex conjugates: \\(\\lambda = \\alpha \\pm i\\beta\\) where \\(\\alpha = \\tau/2\\) and \\(\\beta = \\sqrt{4\\delta - \\tau^2}/2\\). The imaginary part \\(\\beta\\) produces rotation (oscillation), while the real part \\(\\alpha\\) produces growth (\\(\\alpha > 0\\)) or decay (\\(\\alpha < 0\\)). If \\(\\alpha = 0\\), the trajectories neither grow nor shrink: they form closed ellipses, and we have a <strong>center</strong>.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 13.4 (Spiral and Center Behavior)</div>
    <div class="env-body">
        <p>Let \\(A\\) have eigenvalues \\(\\lambda = \\alpha \\pm i\\beta\\) with \\(\\beta \\neq 0\\).</p>
        <ol>
            <li>If \\(\\alpha < 0\\): <strong>stable spiral</strong>. Trajectories spiral inward toward the origin.</li>
            <li>If \\(\\alpha > 0\\): <strong>unstable spiral</strong>. Trajectories spiral outward.</li>
            <li>If \\(\\alpha = 0\\): <strong>center</strong>. Trajectories are closed curves (ellipses) encircling the origin. The origin is stable but not asymptotically stable.</li>
        </ol>
        <p>The angular frequency of rotation is \\(\\beta\\), and the direction of rotation (clockwise vs. counterclockwise) depends on the matrix entries.</p>
    </div>
</div>

<p>The solution can be written in real form as</p>

\\[
\\mathbf{x}(t) = e^{\\alpha t} \\left[ c_1 \\begin{pmatrix} \\cos\\beta t \\\\ \\text{...} \\end{pmatrix} + c_2 \\begin{pmatrix} \\sin\\beta t \\\\ \\text{...} \\end{pmatrix} \\right],
\\]

<p>where the exact vectors depend on the eigenvectors of \\(A\\). The factor \\(e^{\\alpha t}\\) controls the radial behavior (spiraling in or out), while \\(\\cos\\beta t\\) and \\(\\sin\\beta t\\) produce the rotation.</p>

<div class="env-block example">
    <div class="env-title">Example: Damped Oscillator as a Spiral</div>
    <div class="env-body">
        <p>The damped harmonic oscillator \\(x'' + 2\\gamma x' + \\omega_0^2 x = 0\\) (with \\(0 < \\gamma < \\omega_0\\)) is equivalent to the system</p>
        \\[A = \\begin{pmatrix} 0 & 1 \\\\ -\\omega_0^2 & -2\\gamma \\end{pmatrix}.\\]
        <p>Eigenvalues: \\(\\lambda = -\\gamma \\pm i\\sqrt{\\omega_0^2 - \\gamma^2}\\). Since \\(\\gamma > 0\\), this is a stable spiral. The oscillator's position \\(x(t)\\) oscillates with decaying amplitude, and in the \\((x, x')\\)-plane the trajectory spirals toward the origin.</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Centers Are Fragile</div>
    <div class="env-body">
        <p>A center (\\(\\alpha = 0\\)) is structurally unstable: any arbitrarily small perturbation of the matrix \\(A\\) that makes \\(\\tau \\neq 0\\) will turn the center into a spiral. This is why centers are important in theory (conservation of energy, Hamiltonian systems) but rare in applications where parameters have uncertainty.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-spiral-gallery"></div>
`,
            visualizations: [
                {
                    id: 'viz-spiral-gallery',
                    title: 'Spiral Gallery: From Stable Spiral to Center to Unstable Spiral',
                    description: 'Adjust the real part (damping) and imaginary part (frequency) of the eigenvalues to morph between stable spirals, centers, and unstable spirals. Watch how the trajectory pattern changes continuously.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 280, originY: 200, scale: 50
                        });

                        var alpha = -0.3;
                        var beta = 2.0;

                        VizEngine.createSlider(controls, '\u03B1 (real part)', -2, 2, alpha, 0.05, function(v) {
                            alpha = v; draw();
                        });
                        VizEngine.createSlider(controls, '\u03B2 (frequency)', 0.5, 5, beta, 0.1, function(v) {
                            beta = v; draw();
                        });

                        function solve(A, x0, y0, dt, steps) {
                            var pts = [];
                            var x = x0, y = y0;
                            for (var i = 0; i < steps; i++) {
                                pts.push([x, y]);
                                var dx = A[0][0] * x + A[0][1] * y;
                                var dy = A[1][0] * x + A[1][1] * y;
                                x += dx * dt;
                                y += dy * dt;
                                if (x * x + y * y > 400) break;
                                if (x * x + y * y < 1e-10 && alpha < 0) break;
                            }
                            return pts;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Matrix with eigenvalues alpha +/- i*beta:
                            // A = [[alpha, -beta], [beta, alpha]]
                            var A = [[alpha, -beta], [beta, alpha]];

                            var typeLabel = 'Center';
                            var typeColor = viz.colors.green;
                            if (alpha < -0.01) { typeLabel = 'Stable Spiral'; typeColor = viz.colors.teal; }
                            if (alpha > 0.01) { typeLabel = 'Unstable Spiral'; typeColor = viz.colors.pink; }

                            // Draw trajectories
                            var nIc = 6;
                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.green, viz.colors.pink];
                            for (var i = 0; i < nIc; i++) {
                                var ang = 2 * Math.PI * i / nIc;
                                var r0 = 2.5;
                                var ptsFwd = solve(A, r0 * Math.cos(ang), r0 * Math.sin(ang), 0.003, 3000);
                                var ptsBwd = solve(A, r0 * Math.cos(ang), r0 * Math.sin(ang), -0.003, 3000);

                                ctx.strokeStyle = colors[i] + '88';
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (var k = 0; k < ptsFwd.length; k++) {
                                    var sp = viz.toScreen(ptsFwd[k][0], ptsFwd[k][1]);
                                    k === 0 ? ctx.moveTo(sp[0], sp[1]) : ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();

                                ctx.strokeStyle = colors[i] + '33';
                                ctx.lineWidth = 0.8;
                                ctx.beginPath();
                                for (var k2 = 0; k2 < ptsBwd.length; k2++) {
                                    var sp2 = viz.toScreen(ptsBwd[k2][0], ptsBwd[k2][1]);
                                    k2 === 0 ? ctx.moveTo(sp2[0], sp2[1]) : ctx.lineTo(sp2[0], sp2[1]);
                                }
                                ctx.stroke();

                                // Arrowhead
                                if (ptsFwd.length > 30) {
                                    var mi = 25;
                                    var p1 = viz.toScreen(ptsFwd[mi][0], ptsFwd[mi][1]);
                                    var p2 = viz.toScreen(ptsFwd[mi + 1][0], ptsFwd[mi + 1][1]);
                                    var adx = p2[0] - p1[0], ady = p2[1] - p1[1];
                                    var al = Math.sqrt(adx * adx + ady * ady);
                                    if (al > 0.5) {
                                        var aAng = Math.atan2(ady, adx);
                                        ctx.fillStyle = colors[i] + 'aa';
                                        ctx.beginPath();
                                        ctx.moveTo(p2[0], p2[1]);
                                        ctx.lineTo(p2[0] - 7 * Math.cos(aAng - 0.4), p2[1] - 7 * Math.sin(aAng - 0.4));
                                        ctx.lineTo(p2[0] - 7 * Math.cos(aAng + 0.4), p2[1] - 7 * Math.sin(aAng + 0.4));
                                        ctx.closePath();
                                        ctx.fill();
                                    }
                                }
                            }

                            viz.drawPoint(0, 0, viz.colors.white, null, 4);

                            // Info
                            viz.screenText(typeLabel, viz.width / 2, 16, typeColor, 14);
                            viz.screenText('\u03BB = ' + alpha.toFixed(2) + ' \u00B1 ' + beta.toFixed(2) + 'i', viz.width / 2, 34, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(A = \\begin{pmatrix} 0 & -4 \\\\ 1 & 0 \\end{pmatrix}\\), find the eigenvalues and classify the phase portrait. Is it a spiral or a center?',
                    hint: 'Compute \\(\\tau\\) and \\(\\delta\\), then the discriminant.',
                    solution: '\\(\\tau = 0\\), \\(\\delta = 0 \\cdot 0 - (-4)(1) = 4\\), \\(\\Delta = 0 - 16 = -16 < 0\\). Eigenvalues: \\(\\lambda = \\pm 2i\\). Since \\(\\tau = 0\\) (real part is zero), this is a <strong>center</strong>. Trajectories are closed ellipses around the origin.'
                },
                {
                    question: 'A spiral has eigenvalues \\(\\lambda = -1 \\pm 3i\\). How long (in time) does it take for the trajectory to complete one full revolution? After one revolution, by what factor has the distance from the origin decreased?',
                    hint: 'The period of rotation is \\(T = 2\\pi/\\beta\\). The radial decay factor over time \\(T\\) is \\(e^{\\alpha T}\\).',
                    solution: 'Period: \\(T = 2\\pi/\\beta = 2\\pi/3 \\approx 2.09\\). After one revolution, the distance is multiplied by \\(e^{\\alpha T} = e^{-1 \\cdot 2\\pi/3} = e^{-2\\pi/3} \\approx 0.124\\). So each revolution reduces the distance by about 87.6%. This is a strongly damped spiral.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Degenerate Cases
        // ================================================================
        {
            id: 'sec-degenerate',
            title: 'Degenerate Cases',
            content: `
<h2>Degenerate Cases: Zero Eigenvalues and Lines of Equilibria</h2>

<div class="env-block intuition">
    <div class="env-title">When the Determinant Vanishes</div>
    <div class="env-body">
        <p>If \\(\\det(A) = 0\\), at least one eigenvalue is zero. This means \\(A\\) is singular: the system \\(A\\mathbf{x} = 0\\) has nontrivial solutions, giving an entire <strong>line of equilibria</strong> (not just the origin). The phase portrait looks fundamentally different from all the cases above.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 13.5 (Degenerate Classification)</div>
    <div class="env-body">
        <p>Suppose \\(\\det(A) = 0\\) with \\(A \\neq 0\\).</p>
        <ol>
            <li>\\(A\\) has eigenvalues \\(\\lambda_1 = \\tau\\) and \\(\\lambda_2 = 0\\).</li>
            <li>The null space of \\(A\\) is a line \\(L\\) of equilibria (every point on \\(L\\) is a fixed point).</li>
            <li>If \\(\\tau < 0\\): trajectories approach \\(L\\) (all solutions converge to some point on \\(L\\)).</li>
            <li>If \\(\\tau > 0\\): trajectories move away from \\(L\\) (parallel to the non-null eigenvector).</li>
            <li>If \\(\\tau = 0\\) (i.e., \\(A\\) is nilpotent or zero): all eigenvalues are zero. If \\(A \\neq 0\\), this gives a "shear" flow along one direction.</li>
        </ol>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Line of Equilibria</div>
    <div class="env-body">
        <p>\\(A = \\begin{pmatrix} -2 & 1 \\\\ -4 & 2 \\end{pmatrix}\\). We compute \\(\\det(A) = -4 + 4 = 0\\) and \\(\\tau = 0\\). Wait: \\(\\tau = -2 + 2 = 0\\), so both eigenvalues are zero. But \\(A \\neq 0\\), so \\(A\\) is nilpotent (\\(A^2 = 0\\)).</p>
        <p>Actually let us take \\(A = \\begin{pmatrix} -1 & 1 \\\\ -1 & 1 \\end{pmatrix}\\). Then \\(\\det = -1+1=0\\), \\(\\tau = 0\\). Eigenvalues: 0, 0 again. \\(A^2 = \\begin{pmatrix}0&0\\\\0&0\\end{pmatrix}\\), so \\(A\\) is nilpotent. Solution: \\(\\mathbf{x}(t) = (I + tA)\\mathbf{x}(0)\\). Trajectories are straight lines in the direction \\(A\\mathbf{x}(0)\\).</p>
        <p>For a non-nilpotent case: \\(A = \\begin{pmatrix} -2 & 1 \\\\ -2 & 1 \\end{pmatrix}\\). Then \\(\\tau = -1\\), \\(\\delta = -2+2 = 0\\). Eigenvalues: \\(-1, 0\\). The null space is \\(\\operatorname{span}(1, 2)^T\\), a line of equilibria. The eigenvector for \\(\\lambda = -1\\) is \\((1, 0)^T\\). Trajectories approach the line of equilibria as \\(t \\to \\infty\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-degenerate-gallery"></div>
`,
            visualizations: [
                {
                    id: 'viz-degenerate-gallery',
                    title: 'Degenerate Cases Gallery',
                    description: 'Explore phase portraits with zero eigenvalues. Adjust the nonzero eigenvalue to see how trajectories converge to (or diverge from) the line of equilibria.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 280, originY: 200, scale: 50
                        });

                        var lamNZ = -1.0; // nonzero eigenvalue
                        var angle = 0.5;  // angle of null eigenvector

                        VizEngine.createSlider(controls, '\u03BB (nonzero)', -3, 3, lamNZ, 0.1, function(v) {
                            lamNZ = v; draw();
                        });
                        VizEngine.createSlider(controls, 'Null direction \u03B8', 0, 3.14, angle, 0.05, function(v) {
                            angle = v; draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Construct A with eigenvalues lamNZ and 0
                            // null eigenvector: v0 = (cos(angle), sin(angle))
                            // other eigenvector: v1 = (-sin(angle), cos(angle))
                            // A = [v0 | v1] * diag(0, lamNZ) * [v0 | v1]^-1
                            var c = Math.cos(angle), s = Math.sin(angle);
                            // A * v0 = 0, A * v1 = lamNZ * v1
                            // A = lamNZ * v1 * v1^T (outer product, since orthonormal)
                            var a11 = lamNZ * s * s;
                            var a12 = -lamNZ * s * c;
                            var a21 = -lamNZ * s * c;
                            var a22 = lamNZ * c * c;
                            // Wait, let me redo: if v0 = (c,s), v1 = (-s,c)
                            // A v0 = 0, A v1 = lamNZ v1
                            // P = [v0 v1] = [[c,-s],[s,c]], D = diag(0,lamNZ), A = P D P^T
                            a11 = lamNZ * s * s;
                            a12 = -lamNZ * c * s;
                            a21 = -lamNZ * c * s;
                            a22 = lamNZ * c * c;
                            var A = [[a11, a12], [a21, a22]];

                            // Draw line of equilibria (null space direction)
                            viz.drawLine(-5 * c, -5 * s, 5 * c, 5 * s, viz.colors.yellow, 2, false);
                            viz.drawText('Equilibria', 3 * c + 0.2, 3 * s + 0.3, viz.colors.yellow, 10);

                            // Draw other eigenvector direction
                            viz.drawLine(5 * s, -5 * c, -5 * s, 5 * c, viz.colors.purple + '66', 1.5, true);

                            // Trajectories
                            var nIc = 20;
                            for (var i = 0; i < nIc; i++) {
                                var ang = 2 * Math.PI * i / nIc;
                                for (var rr = 0; rr < 2; rr++) {
                                    var r0 = 1.5 + rr * 1.5;
                                    var x0 = r0 * Math.cos(ang);
                                    var y0 = r0 * Math.sin(ang);
                                    var pts = [];
                                    var x = x0, y = y0;
                                    var dt = 0.005;
                                    for (var step = 0; step < 1500; step++) {
                                        pts.push([x, y]);
                                        var dx = A[0][0] * x + A[0][1] * y;
                                        var dy = A[1][0] * x + A[1][1] * y;
                                        x += dx * dt;
                                        y += dy * dt;
                                        if (x * x + y * y > 400) break;
                                    }
                                    ctx.strokeStyle = (lamNZ < 0 ? viz.colors.teal : viz.colors.orange) + '55';
                                    ctx.lineWidth = 1;
                                    ctx.beginPath();
                                    for (var k = 0; k < pts.length; k++) {
                                        var sp = viz.toScreen(pts[k][0], pts[k][1]);
                                        k === 0 ? ctx.moveTo(sp[0], sp[1]) : ctx.lineTo(sp[0], sp[1]);
                                    }
                                    ctx.stroke();

                                    // Arrowhead
                                    if (pts.length > 20) {
                                        var mi = 15;
                                        var p1 = viz.toScreen(pts[mi][0], pts[mi][1]);
                                        var p2 = viz.toScreen(pts[mi + 1][0], pts[mi + 1][1]);
                                        var adx2 = p2[0] - p1[0], ady2 = p2[1] - p1[1];
                                        var al2 = Math.sqrt(adx2 * adx2 + ady2 * ady2);
                                        if (al2 > 0.5) {
                                            var aAng = Math.atan2(ady2, adx2);
                                            ctx.fillStyle = (lamNZ < 0 ? viz.colors.teal : viz.colors.orange) + '77';
                                            ctx.beginPath();
                                            ctx.moveTo(p2[0], p2[1]);
                                            ctx.lineTo(p2[0] - 6 * Math.cos(aAng - 0.4), p2[1] - 6 * Math.sin(aAng - 0.4));
                                            ctx.lineTo(p2[0] - 6 * Math.cos(aAng + 0.4), p2[1] - 6 * Math.sin(aAng + 0.4));
                                            ctx.closePath();
                                            ctx.fill();
                                        }
                                    }
                                }
                            }

                            // Type label
                            var label = '\u03BB = ' + lamNZ.toFixed(1) + ', 0';
                            var typeStr = lamNZ < -0.05 ? '(attracting line)' : (lamNZ > 0.05 ? '(repelling line)' : '(nilpotent / all equilibria)');
                            viz.screenText(label + '  ' + typeStr, viz.width / 2, 16, viz.colors.white, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that if \\(A\\) is a \\(2 \\times 2\\) matrix with \\(\\det(A) = 0\\) and \\(A \\neq 0\\), then \\(\\ker(A)\\) is one-dimensional.',
                    hint: 'By the rank-nullity theorem, \\(\\dim(\\ker A) + \\operatorname{rank}(A) = 2\\). If \\(A \\neq 0\\), what is the rank?',
                    solution: 'Since \\(A \\neq 0\\), \\(\\operatorname{rank}(A) \\geq 1\\). Since \\(\\det(A) = 0\\), \\(A\\) is singular, so \\(\\operatorname{rank}(A) < 2\\). Therefore \\(\\operatorname{rank}(A) = 1\\). By rank-nullity: \\(\\dim(\\ker A) = 2 - 1 = 1\\). So \\(\\ker(A)\\) is a line through the origin, which is the line of equilibria.'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge to Nonlinear Systems
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge: Linearization',
            content: `
<h2>Bridge: From Linear to Nonlinear</h2>

<div class="env-block intuition">
    <div class="env-title">The Hartman-Grobman Promise</div>
    <div class="env-body">
        <p>This chapter classified linear systems \\(\\mathbf{x}' = A\\mathbf{x}\\). But real-world systems are almost never linear. The payoff of this classification is that, near equilibria, nonlinear systems <em>behave like their linearizations</em>. If a nonlinear system \\(\\mathbf{x}' = \\mathbf{f}(\\mathbf{x})\\) has an equilibrium at \\(\\mathbf{x}^*\\), then the Jacobian \\(A = D\\mathbf{f}(\\mathbf{x}^*)\\) determines the local phase portrait, provided the eigenvalues have nonzero real parts.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 13.6 (Hartman-Grobman, Informal)</div>
    <div class="env-body">
        <p>If \\(\\mathbf{x}^*\\) is an equilibrium of \\(\\mathbf{x}' = \\mathbf{f}(\\mathbf{x})\\) and the Jacobian \\(A = D\\mathbf{f}(\\mathbf{x}^*)\\) has no eigenvalue with zero real part (i.e., \\(\\mathbf{x}^*\\) is a <strong>hyperbolic</strong> equilibrium), then near \\(\\mathbf{x}^*\\) the nonlinear flow is topologically equivalent to the linear flow \\(\\mathbf{y}' = A\\mathbf{y}\\).</p>
    </div>
</div>

<p>This means our classification table from Section 2 applies to nonlinear systems near hyperbolic equilibria. Nodes remain nodes, saddles remain saddles, and spirals remain spirals. The only cases where linearization fails are centers (purely imaginary eigenvalues) and degenerate cases (zero eigenvalues), where higher-order terms determine the true behavior.</p>

<div class="env-block warning">
    <div class="env-title">When Linearization Fails</div>
    <div class="env-body">
        <p>For a nonlinear center (eigenvalues \\(\\pm i\\beta\\)), the linearization predicts closed orbits, but the true behavior could be a stable spiral, an unstable spiral, or an actual center, depending on nonlinear terms. Determining which requires techniques beyond linearization (Lyapunov functions, center manifold theory, normal forms).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Linearizing a Predator-Prey System</div>
    <div class="env-body">
        <p>The Lotka-Volterra system \\(x' = x(3 - y)\\), \\(y' = y(x - 2)\\) has an equilibrium at \\((2, 3)\\). The Jacobian there is</p>
        \\[D\\mathbf{f}(2,3) = \\begin{pmatrix} 0 & -2 \\\\ 3 & 0 \\end{pmatrix}.\\]
        <p>Eigenvalues: \\(\\lambda = \\pm i\\sqrt{6}\\). This is a center for the linearization, but since the eigenvalues are purely imaginary, Hartman-Grobman does not apply. In fact, the Lotka-Volterra system has a conserved quantity, so the true nonlinear portrait is also a center, but this requires separate proof.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-interactive-2x2"></div>
<div class="viz-placeholder" data-viz="viz-classification-quiz"></div>
`,
            visualizations: [
                {
                    id: 'viz-interactive-2x2',
                    title: 'Interactive 2x2 System Explorer',
                    description: 'Adjust all four entries of the matrix A using sliders. The phase portrait, eigenvalues, trace, determinant, and classification update in real time. This is your sandbox for building intuition.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            originX: 310, originY: 210, scale: 45
                        });

                        var a = -1, b = 2, c = -1, d = -1;

                        VizEngine.createSlider(controls, 'a\u2081\u2081', -4, 4, a, 0.1, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'a\u2081\u2082', -4, 4, b, 0.1, function(v) { b = v; draw(); });
                        VizEngine.createSlider(controls, 'a\u2082\u2081', -4, 4, c, 0.1, function(v) { c = v; draw(); });
                        VizEngine.createSlider(controls, 'a\u2082\u2082', -4, 4, d, 0.1, function(v) { d = v; draw(); });

                        var infoDiv = document.createElement('div');
                        infoDiv.style.cssText = 'text-align:center;font-size:0.8rem;color:#c9d1d9;padding:4px 0;min-height:50px;line-height:1.5;';
                        body.appendChild(infoDiv);

                        function classify(tau, det) {
                            var disc = tau * tau - 4 * det;
                            if (det < -0.01) return { type: 'Saddle', color: viz.colors.red };
                            if (Math.abs(det) < 0.01) return { type: 'Degenerate', color: viz.colors.yellow };
                            if (disc > 0.01) {
                                if (tau < -0.01) return { type: 'Stable Node', color: viz.colors.blue };
                                if (tau > 0.01) return { type: 'Unstable Node', color: viz.colors.orange };
                                return { type: 'Star Node', color: viz.colors.purple };
                            }
                            if (disc < -0.01) {
                                if (Math.abs(tau) < 0.01) return { type: 'Center', color: viz.colors.green };
                                if (tau < 0) return { type: 'Stable Spiral', color: viz.colors.teal };
                                return { type: 'Unstable Spiral', color: viz.colors.pink };
                            }
                            if (tau < -0.01) return { type: 'Degenerate Node (stable)', color: viz.colors.purple };
                            if (tau > 0.01) return { type: 'Degenerate Node (unstable)', color: viz.colors.purple };
                            return { type: 'Zero Matrix', color: viz.colors.yellow };
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;
                            var A = [[a, b], [c, d]];

                            var tau = a + d;
                            var det = a * d - b * c;
                            var disc = tau * tau - 4 * det;
                            var cls = classify(tau, det);

                            // Eigenvalues
                            var eigStr = '';
                            if (disc >= 0) {
                                var sq = Math.sqrt(disc);
                                var l1 = (tau + sq) / 2;
                                var l2 = (tau - sq) / 2;
                                eigStr = '\u03BB = ' + l1.toFixed(2) + ', ' + l2.toFixed(2);
                            } else {
                                var re = tau / 2;
                                var im = Math.sqrt(-disc) / 2;
                                eigStr = '\u03BB = ' + re.toFixed(2) + ' \u00B1 ' + im.toFixed(2) + 'i';
                            }

                            // Draw trajectories
                            var nIc = 14;
                            for (var i = 0; i < nIc; i++) {
                                var ang = 2 * Math.PI * i / nIc;
                                for (var rr = 0; rr < 2; rr++) {
                                    var r0 = 1.5 + rr * 1.5;
                                    var x = r0 * Math.cos(ang), y = r0 * Math.sin(ang);
                                    var pts = [];
                                    for (var step = 0; step < 1500; step++) {
                                        pts.push([x, y]);
                                        var dx = A[0][0] * x + A[0][1] * y;
                                        var dy = A[1][0] * x + A[1][1] * y;
                                        x += dx * 0.004;
                                        y += dy * 0.004;
                                        if (x * x + y * y > 400) break;
                                        if (x * x + y * y < 1e-8 && tau < 0) break;
                                    }
                                    ctx.strokeStyle = cls.color + '55';
                                    ctx.lineWidth = 1;
                                    ctx.beginPath();
                                    for (var k = 0; k < pts.length; k++) {
                                        var sp = viz.toScreen(pts[k][0], pts[k][1]);
                                        k === 0 ? ctx.moveTo(sp[0], sp[1]) : ctx.lineTo(sp[0], sp[1]);
                                    }
                                    ctx.stroke();

                                    // Backward
                                    x = r0 * Math.cos(ang); y = r0 * Math.sin(ang);
                                    var ptsB = [];
                                    for (var step2 = 0; step2 < 1000; step2++) {
                                        ptsB.push([x, y]);
                                        var dx2 = A[0][0] * x + A[0][1] * y;
                                        var dy2 = A[1][0] * x + A[1][1] * y;
                                        x -= dx2 * 0.004;
                                        y -= dy2 * 0.004;
                                        if (x * x + y * y > 400) break;
                                    }
                                    ctx.strokeStyle = cls.color + '22';
                                    ctx.lineWidth = 0.6;
                                    ctx.beginPath();
                                    for (var k2 = 0; k2 < ptsB.length; k2++) {
                                        var sp2 = viz.toScreen(ptsB[k2][0], ptsB[k2][1]);
                                        k2 === 0 ? ctx.moveTo(sp2[0], sp2[1]) : ctx.lineTo(sp2[0], sp2[1]);
                                    }
                                    ctx.stroke();

                                    // Arrow
                                    if (pts.length > 15) {
                                        var mi = 12;
                                        var p1 = viz.toScreen(pts[mi][0], pts[mi][1]);
                                        var p2 = viz.toScreen(pts[mi + 1][0], pts[mi + 1][1]);
                                        var adx = p2[0] - p1[0], ady = p2[1] - p1[1];
                                        var al = Math.sqrt(adx * adx + ady * ady);
                                        if (al > 0.5) {
                                            var aAng = Math.atan2(ady, adx);
                                            ctx.fillStyle = cls.color + '88';
                                            ctx.beginPath();
                                            ctx.moveTo(p2[0], p2[1]);
                                            ctx.lineTo(p2[0] - 6 * Math.cos(aAng - 0.4), p2[1] - 6 * Math.sin(aAng - 0.4));
                                            ctx.lineTo(p2[0] - 6 * Math.cos(aAng + 0.4), p2[1] - 6 * Math.sin(aAng + 0.4));
                                            ctx.closePath();
                                            ctx.fill();
                                        }
                                    }
                                }
                            }

                            // Draw eigenvectors for real eigenvalue cases
                            if (disc >= 0.01) {
                                var sq2 = Math.sqrt(disc);
                                var l1v = (tau + sq2) / 2;
                                var l2v = (tau - sq2) / 2;
                                var ev1 = VizEngine.eigenvector2(A, l1v);
                                var ev2 = VizEngine.eigenvector2(A, l2v);
                                viz.drawLine(-5 * ev1[0], -5 * ev1[1], 5 * ev1[0], 5 * ev1[1], viz.colors.orange + '77', 1.5, true);
                                viz.drawLine(-5 * ev2[0], -5 * ev2[1], 5 * ev2[0], 5 * ev2[1], viz.colors.blue + '77', 1.5, true);
                            }

                            viz.drawPoint(0, 0, viz.colors.white, null, 4);

                            // Matrix display in top-left
                            ctx.fillStyle = '#0c0c20cc';
                            ctx.fillRect(4, 4, 120, 50);
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.white;
                            ctx.textAlign = 'left';
                            ctx.fillText('A = [' + a.toFixed(1) + '  ' + b.toFixed(1) + ']', 10, 22);
                            ctx.fillText('    [' + c.toFixed(1) + '  ' + d.toFixed(1) + ']', 10, 42);

                            // Info
                            infoDiv.innerHTML = '<b style="color:' + cls.color + '">' + cls.type + '</b><br>' +
                                eigStr + ' &nbsp;|&nbsp; \u03C4=' + tau.toFixed(2) + ', \u03B4=' + det.toFixed(2) + ', \u0394=' + disc.toFixed(2);
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-classification-quiz',
                    title: 'Classification Quiz',
                    description: 'A random 2x2 matrix is shown. Guess the phase portrait type, then click "Reveal" to see the answer and the portrait. Track your score!',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 380, originY: 180, scale: 40
                        });

                        var score = 0;
                        var total = 0;
                        var revealed = false;
                        var curA = [[0,0],[0,0]];
                        var curAnswer = '';
                        var curColor = '';

                        var infoDiv = document.createElement('div');
                        infoDiv.style.cssText = 'text-align:center;font-size:0.85rem;color:#c9d1d9;padding:6px 0;min-height:60px;line-height:1.6;';
                        body.appendChild(infoDiv);

                        var types = ['Stable Node', 'Unstable Node', 'Saddle', 'Stable Spiral', 'Unstable Spiral', 'Center'];
                        var btnDiv = document.createElement('div');
                        btnDiv.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;justify-content:center;padding:4px 0;';
                        body.appendChild(btnDiv);

                        types.forEach(function(t) {
                            VizEngine.createButton(btnDiv, t, function() {
                                if (revealed) return;
                                total++;
                                if (t === curAnswer) {
                                    score++;
                                    infoDiv.innerHTML = '<span style="color:#3fb950">Correct!</span> It is a <b>' + curAnswer + '</b>. Score: ' + score + '/' + total;
                                } else {
                                    infoDiv.innerHTML = '<span style="color:#f85149">Wrong.</span> You said ' + t + ', but it is a <b>' + curAnswer + '</b>. Score: ' + score + '/' + total;
                                }
                                revealed = true;
                                drawPortrait();
                            });
                        });

                        var actionDiv = document.createElement('div');
                        actionDiv.style.cssText = 'display:flex;gap:8px;justify-content:center;padding:4px 0;';
                        body.appendChild(actionDiv);

                        VizEngine.createButton(actionDiv, 'New Matrix', function() {
                            generateMatrix();
                            revealed = false;
                            draw();
                        });
                        VizEngine.createButton(actionDiv, 'Reveal', function() {
                            if (revealed) return;
                            revealed = true;
                            infoDiv.innerHTML = 'It is a <b style="color:' + curColor + '">' + curAnswer + '</b>. (Not scored)';
                            drawPortrait();
                        });

                        function classify(tau, det) {
                            var disc = tau * tau - 4 * det;
                            if (det < -0.05) return { type: 'Saddle', color: viz.colors.red };
                            if (disc > 0.05) {
                                if (tau < -0.05) return { type: 'Stable Node', color: viz.colors.blue };
                                if (tau > 0.05) return { type: 'Unstable Node', color: viz.colors.orange };
                                return { type: 'Star Node', color: viz.colors.purple };
                            }
                            if (disc < -0.05) {
                                if (Math.abs(tau) < 0.05) return { type: 'Center', color: viz.colors.green };
                                if (tau < 0) return { type: 'Stable Spiral', color: viz.colors.teal };
                                return { type: 'Unstable Spiral', color: viz.colors.pink };
                            }
                            return { type: 'Degenerate', color: viz.colors.yellow };
                        }

                        function generateMatrix() {
                            // Generate matrix with clear-cut classification (avoid boundaries)
                            var attempts = 0;
                            while (attempts < 100) {
                                attempts++;
                                var aa = Math.round((Math.random() * 6 - 3) * 2) / 2;
                                var bb = Math.round((Math.random() * 6 - 3) * 2) / 2;
                                var cc = Math.round((Math.random() * 6 - 3) * 2) / 2;
                                var dd = Math.round((Math.random() * 6 - 3) * 2) / 2;
                                var tau = aa + dd;
                                var det = aa * dd - bb * cc;
                                var disc = tau * tau - 4 * det;
                                var cls = classify(tau, det);
                                if (types.indexOf(cls.type) >= 0 && Math.abs(det) > 0.3 && Math.abs(disc) > 0.3) {
                                    curA = [[aa, bb], [cc, dd]];
                                    curAnswer = cls.type;
                                    curColor = cls.color;
                                    return;
                                }
                            }
                            // Fallback
                            curA = [[-1, 0], [0, -2]];
                            curAnswer = 'Stable Node';
                            curColor = viz.colors.blue;
                        }

                        function drawPortrait() {
                            var ctx = viz.ctx;
                            var A = curA;
                            var cls = classify(A[0][0] + A[1][1], A[0][0] * A[1][1] - A[0][1] * A[1][0]);

                            // Draw trajectories on right side
                            var nIc = 12;
                            for (var i = 0; i < nIc; i++) {
                                var ang = 2 * Math.PI * i / nIc;
                                var r0 = 2.5;
                                var x = r0 * Math.cos(ang), y = r0 * Math.sin(ang);
                                var pts = [];
                                for (var step = 0; step < 1200; step++) {
                                    pts.push([x, y]);
                                    var dx = A[0][0] * x + A[0][1] * y;
                                    var dy = A[1][0] * x + A[1][1] * y;
                                    x += dx * 0.004;
                                    y += dy * 0.004;
                                    if (x * x + y * y > 400) break;
                                    if (x * x + y * y < 1e-8) break;
                                }
                                ctx.strokeStyle = cls.color + '66';
                                ctx.lineWidth = 1.2;
                                ctx.beginPath();
                                for (var k = 0; k < pts.length; k++) {
                                    var sp = viz.toScreen(pts[k][0], pts[k][1]);
                                    k === 0 ? ctx.moveTo(sp[0], sp[1]) : ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();

                                // Backward
                                x = r0 * Math.cos(ang); y = r0 * Math.sin(ang);
                                pts = [];
                                for (var step2 = 0; step2 < 800; step2++) {
                                    pts.push([x, y]);
                                    var dx2 = A[0][0] * x + A[0][1] * y;
                                    var dy2 = A[1][0] * x + A[1][1] * y;
                                    x -= dx2 * 0.004;
                                    y -= dy2 * 0.004;
                                    if (x * x + y * y > 400) break;
                                }
                                ctx.strokeStyle = cls.color + '22';
                                ctx.lineWidth = 0.6;
                                ctx.beginPath();
                                for (var k2 = 0; k2 < pts.length; k2++) {
                                    var sp2 = viz.toScreen(pts[k2][0], pts[k2][1]);
                                    k2 === 0 ? ctx.moveTo(sp2[0], sp2[1]) : ctx.lineTo(sp2[0], sp2[1]);
                                }
                                ctx.stroke();
                            }
                            viz.drawPoint(0, 0, viz.colors.white, null, 4);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw grid and axes on right panel
                            viz.drawGrid(1);
                            viz.drawAxes();

                            // Matrix display on left side
                            ctx.fillStyle = '#0c0c20';
                            ctx.fillRect(0, 0, 180, viz.height);
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(180, 0);
                            ctx.lineTo(180, viz.height);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Classify this matrix:', 90, 30);

                            ctx.font = '20px -apple-system,sans-serif';
                            ctx.fillText('A =', 35, 90);

                            // Bracket
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(58, 60); ctx.lineTo(53, 60); ctx.lineTo(53, 120); ctx.lineTo(58, 120);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(152, 60); ctx.lineTo(157, 60); ctx.lineTo(157, 120); ctx.lineTo(152, 120);
                            ctx.stroke();

                            ctx.font = '18px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(curA[0][0].toFixed(1), 85, 85);
                            ctx.fillText(curA[0][1].toFixed(1), 130, 85);
                            ctx.fillText(curA[1][0].toFixed(1), 85, 110);
                            ctx.fillText(curA[1][1].toFixed(1), 130, 110);

                            // Computed values
                            var tau = curA[0][0] + curA[1][1];
                            var det = curA[0][0] * curA[1][1] - curA[0][1] * curA[1][0];
                            var disc = tau * tau - 4 * det;

                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            ctx.textAlign = 'left';
                            ctx.fillText('\u03C4 = ' + tau.toFixed(1), 20, 160);
                            ctx.fillText('\u03B4 = ' + det.toFixed(1), 20, 180);
                            ctx.fillText('\u0394 = ' + disc.toFixed(1), 20, 200);

                            // Eigenvalues
                            if (disc >= 0) {
                                var sq = Math.sqrt(disc);
                                ctx.fillText('\u03BB\u2081 = ' + ((tau + sq) / 2).toFixed(2), 20, 230);
                                ctx.fillText('\u03BB\u2082 = ' + ((tau - sq) / 2).toFixed(2), 20, 250);
                            } else {
                                var re = tau / 2;
                                var im = Math.sqrt(-disc) / 2;
                                ctx.fillText('\u03BB = ' + re.toFixed(2) + '\u00B1' + im.toFixed(2) + 'i', 20, 240);
                            }

                            // Score
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Score: ' + score + '/' + total, 90, viz.height - 20);

                            if (!revealed) {
                                viz.screenText('?', viz.originX, viz.originY, viz.colors.text + '44', 40);
                                infoDiv.innerHTML = 'Look at \u03C4, \u03B4, \u0394, then click the correct type below.';
                            }
                        }

                        generateMatrix();
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'The nonlinear system \\(x\' = y + x(1-x^2-y^2)\\), \\(y\' = -x + y(1-x^2-y^2)\\) has an equilibrium at the origin. Find the Jacobian at the origin and classify the linearized phase portrait.',
                    hint: 'Compute the partial derivatives of each component with respect to \\(x\\) and \\(y\\), then evaluate at \\((0,0)\\).',
                    solution: 'At the origin, the Jacobian is \\(J = \\begin{pmatrix} 1 & 1 \\\\ -1 & 1 \\end{pmatrix}\\). Trace \\(\\tau = 2\\), determinant \\(\\delta = 1+1 = 2\\), discriminant \\(\\Delta = 4-8 = -4 < 0\\). Since \\(\\tau > 0\\) and \\(\\Delta < 0\\), the linearization gives an <strong>unstable spiral</strong>. The eigenvalues are \\(1 \\pm i\\). By Hartman-Grobman, the nonlinear system also has an unstable spiral near the origin.'
                },
                {
                    question: 'For the system \\(x\' = -y\\), \\(y\' = x\\), show that the origin is a center. Then show that the perturbed system \\(x\' = -y + \\epsilon x\\), \\(y\' = x + \\epsilon y\\) is a spiral for any \\(\\epsilon \\neq 0\\).',
                    hint: 'For the first part, find the eigenvalues. For the second, compute how \\(\\tau\\) changes with \\(\\epsilon\\).',
                    solution: 'Original: \\(A = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\), \\(\\tau = 0\\), \\(\\delta = 1\\). Eigenvalues \\(\\pm i\\): center. Perturbed: \\(A_\\epsilon = \\begin{pmatrix} \\epsilon & -1 \\\\ 1 & \\epsilon \\end{pmatrix}\\), \\(\\tau = 2\\epsilon\\), \\(\\delta = \\epsilon^2 + 1\\), \\(\\Delta = 4\\epsilon^2 - 4(\\epsilon^2+1) = -4 < 0\\). So eigenvalues are complex with real part \\(\\epsilon\\). For \\(\\epsilon > 0\\): unstable spiral. For \\(\\epsilon < 0\\): stable spiral. The center is destroyed by any nonzero perturbation to \\(\\tau\\).'
                },
                {
                    question: 'Classify the following matrices without computing eigenvalues explicitly, using only \\(\\tau\\), \\(\\delta\\), and \\(\\Delta\\): (a) \\(\\begin{pmatrix} 1 & -5 \\\\ 1 & -1 \\end{pmatrix}\\), (b) \\(\\begin{pmatrix} 3 & -1 \\\\ 4 & -2 \\end{pmatrix}\\), (c) \\(\\begin{pmatrix} -2 & 0 \\\\ 0 & -2 \\end{pmatrix}\\).',
                    hint: 'Compute \\(\\tau = a + d\\), \\(\\delta = ad - bc\\), \\(\\Delta = \\tau^2 - 4\\delta\\) for each.',
                    solution: '(a) \\(\\tau = 0\\), \\(\\delta = -1+5 = 4\\), \\(\\Delta = -16 < 0\\). Since \\(\\tau = 0\\) and \\(\\Delta < 0\\): <strong>center</strong>. (b) \\(\\tau = 1\\), \\(\\delta = -6+4 = -2\\), so \\(\\delta < 0\\): <strong>saddle</strong>. (c) \\(\\tau = -4\\), \\(\\delta = 4\\), \\(\\Delta = 16-16 = 0\\). On the parabola with \\(\\tau < 0\\). Since \\(A = -2I\\), every direction is an eigenvector: <strong>stable star node</strong>.'
                },
                {
                    question: 'Show that the trace-determinant classification depends only on \\(\\tau\\) and \\(\\delta\\), and not on the individual entries of \\(A\\). That is, two matrices with the same trace and determinant have the same classification.',
                    hint: 'The eigenvalues are roots of \\(\\lambda^2 - \\tau\\lambda + \\delta = 0\\). What determines the roots of a quadratic?',
                    solution: 'The eigenvalues are the roots of the characteristic polynomial \\(p(\\lambda) = \\lambda^2 - \\tau\\lambda + \\delta\\). By Vieta\'s formulas, \\(\\lambda_1 + \\lambda_2 = \\tau\\) and \\(\\lambda_1\\lambda_2 = \\delta\\). The nature of the roots (real vs. complex, signs, magnitudes) is fully determined by the coefficients \\(\\tau\\) and \\(\\delta\\): the discriminant is \\(\\tau^2 - 4\\delta\\), the signs of eigenvalues come from \\(\\delta\\) (product) and \\(\\tau\\) (sum), and complex parts from the discriminant sign. Since the classification depends only on eigenvalue type, it depends only on \\((\\tau, \\delta)\\).'
                },
                {
                    question: 'A 2D linear system has \\(\\tau = -2\\) and \\(\\delta = 5\\). Without finding the matrix, determine: (a) the type of equilibrium, (b) whether it is stable, (c) the eigenvalues, (d) the approximate shape of trajectories.',
                    hint: 'Compute \\(\\Delta = \\tau^2 - 4\\delta\\) and check which region of the trace-determinant plane this falls in.',
                    solution: '\\(\\Delta = 4 - 20 = -16 < 0\\), so eigenvalues are complex. \\(\\tau = -2 < 0\\), so the real part is negative. (a) Stable spiral. (b) Asymptotically stable (\\(\\tau < 0\\) and \\(\\delta > 0\\)). (c) \\(\\lambda = -1 \\pm 2i\\). (d) Trajectories spiral inward toward the origin, with angular frequency \\(\\beta = 2\\). One full revolution takes \\(T = \\pi\\) time units. The distance shrinks by factor \\(e^{-\\pi} \\approx 0.043\\) per revolution.'
                }
            ]
        }
    ]
});
