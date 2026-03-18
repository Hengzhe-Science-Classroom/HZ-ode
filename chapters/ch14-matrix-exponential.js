window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch14',
    number: 14,
    title: 'Matrix Exponentials',
    subtitle: 'e^{At}: the universal solution to x\' = Ax',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why Matrix Exponentials?</h2>

<div class="env-block intuition">
    <div class="env-title">From Scalar to Matrix</div>
    <div class="env-body">
        <p>The scalar ODE \\(x' = ax\\) has the solution \\(x(t) = e^{at} x(0)\\). This is one of the first things you learn in differential equations, and it is perfect: a single formula that captures initial conditions, growth/decay rates, and the entire future trajectory. Can we do the same for <em>systems</em>?</p>
    </div>
</div>

<p>Consider the linear system</p>
\\[
\\mathbf{x}' = A\\mathbf{x}, \\qquad \\mathbf{x}(0) = \\mathbf{x}_0,
\\]
<p>where \\(A\\) is an \\(n \\times n\\) constant matrix and \\(\\mathbf{x}(t) \\in \\mathbb{R}^n\\). In Chapters 12 and 13, we solved such systems by finding eigenvalues and eigenvectors, then assembling a fundamental matrix column by column. That approach works, but it splinters into cases: real distinct eigenvalues, complex conjugate pairs, repeated eigenvalues with or without full eigenvector sets.</p>

<p>The matrix exponential \\(e^{At}\\) unifies all of these cases into a single object. The solution is simply</p>
\\[
\\mathbf{x}(t) = e^{At}\\,\\mathbf{x}_0.
\\]

<p>This is not a metaphor or an analogy. It is literally the same formula as the scalar case, with \\(a\\) replaced by \\(A\\) and the exponential suitably generalized. Every case we struggled with before (nodes, spirals, defective nodes) is automatically handled.</p>

<h3>What Does "\\(e^{\\text{matrix}}\\)" Even Mean?</h3>

<p>For a real number \\(a\\), the exponential is defined by the power series</p>
\\[
e^a = \\sum_{k=0}^{\\infty} \\frac{a^k}{k!} = 1 + a + \\frac{a^2}{2!} + \\frac{a^3}{3!} + \\cdots
\\]
<p>We know how to raise matrices to integer powers (just multiply \\(A\\) by itself), and we know how to add matrices and multiply them by scalars. So the series</p>
\\[
e^{A} = \\sum_{k=0}^{\\infty} \\frac{A^k}{k!} = I + A + \\frac{A^2}{2!} + \\frac{A^3}{3!} + \\cdots
\\]
<p>makes perfect sense, provided it converges. And it does, always, for every square matrix \\(A\\). The factorial denominators tame even the largest matrix entries.</p>

<div class="env-block remark">
    <div class="env-title">A Preview</div>
    <div class="env-body">
        <p>The rest of this chapter builds this idea from the ground up. We define \\(e^{At}\\) rigorously, show how to compute it (via diagonalization, Jordan form, or Cayley-Hamilton), prove it gives the fundamental matrix, and use it to solve nonhomogeneous systems too. By the end, you will have one formula that does the work of an entire chapter's worth of case analysis.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-matrix-exp-series"></div>
`,
            visualizations: [
                {
                    id: 'viz-matrix-exp-series',
                    title: 'Partial Sums of the Matrix Exponential Series',
                    description: 'Watch the partial sums \\(S_N = \\sum_{k=0}^{N} \\frac{(At)^k}{k!}\\) converge to \\(e^{At}\\) as \\(N\\) increases. Adjust \\(t\\) and the matrix entries to see how quickly or slowly the series settles.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var t = 1.0;
                        var a11 = 0, a12 = -1, a21 = 1, a22 = 0;
                        var maxN = 20;

                        VizEngine.createSlider(controls, 't', 0, 3, t, 0.1, function(v) { t = v; draw(); });
                        VizEngine.createSlider(controls, 'N max', 1, 30, maxN, 1, function(v) { maxN = Math.round(v); draw(); });

                        function matScale(M, s) { return [[M[0][0]*s, M[0][1]*s],[M[1][0]*s, M[1][1]*s]]; }
                        function matAdd(A, B) { return [[A[0][0]+B[0][0], A[0][1]+B[0][1]], [A[1][0]+B[1][0], A[1][1]+B[1][1]]]; }
                        function matMul(A, B) {
                            return [
                                [A[0][0]*B[0][0]+A[0][1]*B[1][0], A[0][0]*B[0][1]+A[0][1]*B[1][1]],
                                [A[1][0]*B[0][0]+A[1][1]*B[1][0], A[1][0]*B[0][1]+A[1][1]*B[1][1]]
                            ];
                        }

                        function computePartialSums(A, tVal, Nmax) {
                            var I = [[1,0],[0,1]];
                            var sums = [I];
                            var Ak = I;
                            var S = [[1,0],[0,1]];
                            var fact = 1;
                            for (var k = 1; k <= Nmax; k++) {
                                Ak = matMul(Ak, A);
                                fact *= k;
                                var term = matScale(Ak, Math.pow(tVal, k) / fact);
                                S = matAdd(S, term);
                                sums.push([[S[0][0], S[0][1]], [S[1][0], S[1][1]]]);
                            }
                            return sums;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var A = [[a11, a12], [a21, a22]];
                            var sums = computePartialSums(A, t, maxN);

                            viz.screenText('Partial sums of exp(At), A = [[' + a11 + ',' + a12 + '],[' + a21 + ',' + a22 + ']], t=' + t.toFixed(1), viz.width / 2, 18, viz.colors.white, 13);

                            var labels = ['(1,1)', '(1,2)', '(2,1)', '(2,2)'];
                            var entryColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple];
                            var chartH = 110, chartW = 460;
                            var rows = 2, cols = 2;

                            for (var ei = 0; ei < 4; ei++) {
                                var r = Math.floor(ei / 2), c = ei % 2;
                                var ox = 50 + c * (chartW / 2 + 30);
                                var oy = 50 + r * (chartH + 50);

                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'bottom';
                                ctx.fillText('Entry ' + labels[ei], ox + chartW / 4, oy - 2);

                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.strokeRect(ox, oy, chartW / 2, chartH);

                                var vals = [];
                                for (var k = 0; k < sums.length; k++) {
                                    vals.push(sums[k][r][c]);
                                }

                                var vMin = vals[0], vMax = vals[0];
                                for (var k = 0; k < vals.length; k++) {
                                    if (vals[k] < vMin) vMin = vals[k];
                                    if (vals[k] > vMax) vMax = vals[k];
                                }
                                var pad = Math.max(0.1, (vMax - vMin) * 0.15);
                                vMin -= pad; vMax += pad;
                                if (Math.abs(vMax - vMin) < 0.01) { vMin -= 0.5; vMax += 0.5; }

                                var final = vals[vals.length - 1];
                                ctx.setLineDash([4, 3]);
                                ctx.strokeStyle = entryColors[ei] + '55';
                                ctx.lineWidth = 1;
                                var fy = oy + chartH - (final - vMin) / (vMax - vMin) * chartH;
                                ctx.beginPath(); ctx.moveTo(ox, fy); ctx.lineTo(ox + chartW / 2, fy); ctx.stroke();
                                ctx.setLineDash([]);

                                ctx.strokeStyle = entryColors[ei];
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var k = 0; k < vals.length; k++) {
                                    var px = ox + (k / Math.max(1, vals.length - 1)) * (chartW / 2);
                                    var py = oy + chartH - (vals[k] - vMin) / (vMax - vMin) * chartH;
                                    if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                                }
                                ctx.stroke();

                                for (var k = 0; k < vals.length; k++) {
                                    var px = ox + (k / Math.max(1, vals.length - 1)) * (chartW / 2);
                                    var py = oy + chartH - (vals[k] - vMin) / (vMax - vMin) * chartH;
                                    ctx.fillStyle = entryColors[ei];
                                    ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI * 2); ctx.fill();
                                }

                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '9px -apple-system,sans-serif';
                                ctx.textAlign = 'right';
                                ctx.textBaseline = 'top';
                                ctx.fillText(vMax.toFixed(2), ox - 3, oy);
                                ctx.textBaseline = 'bottom';
                                ctx.fillText(vMin.toFixed(2), ox - 3, oy + chartH);
                                ctx.textBaseline = 'top';
                                ctx.textAlign = 'right';
                                ctx.fillText(final.toFixed(4), ox + chartW / 2, fy + 2);
                            }

                            viz.screenText('N (number of terms)', viz.width / 2, viz.height - 10, viz.colors.text, 10);
                        }

                        var presets = [
                            {label:'Rotation', a:[[0,-1],[1,0]]},
                            {label:'Saddle', a:[[1,0],[0,-1]]},
                            {label:'Spiral', a:[[-0.5,-1],[1,-0.5]]},
                            {label:'Defective', a:[[1,1],[0,1]]}
                        ];
                        presets.forEach(function(p) {
                            VizEngine.createButton(controls, p.label, function() {
                                a11 = p.a[0][0]; a12 = p.a[0][1]; a21 = p.a[1][0]; a22 = p.a[1][1];
                                draw();
                            });
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Definition (Power Series)
        // ================================================================
        {
            id: 'sec-definition',
            title: 'Definition via Power Series',
            content: `
<h2>The Matrix Exponential: Definition</h2>

<div class="env-block definition">
    <div class="env-title">Definition 14.1 (Matrix Exponential)</div>
    <div class="env-body">
        <p>For any \\(n \\times n\\) matrix \\(A\\), the <strong>matrix exponential</strong> is defined by the power series</p>
        \\[
        e^{A} = \\sum_{k=0}^{\\infty} \\frac{A^k}{k!} = I + A + \\frac{A^2}{2!} + \\frac{A^3}{3!} + \\cdots
        \\]
        <p>where \\(A^0 = I\\) (the identity matrix). For the time-dependent version, we write</p>
        \\[
        e^{At} = \\sum_{k=0}^{\\infty} \\frac{(At)^k}{k!} = \\sum_{k=0}^{\\infty} \\frac{t^k}{k!} A^k.
        \\]
    </div>
</div>

<h3>Convergence</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 14.1 (Absolute Convergence)</div>
    <div class="env-body">
        <p>The series \\(\\sum_{k=0}^{\\infty} \\frac{A^k}{k!}\\) converges absolutely for every square matrix \\(A\\). Specifically, for any submultiplicative matrix norm \\(\\|\\cdot\\|\\),</p>
        \\[
        \\left\\| e^A \\right\\| \\leq e^{\\|A\\|}.
        \\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        <p>By submultiplicativity, \\(\\|A^k\\| \\leq \\|A\\|^k\\). Therefore</p>
        \\[
        \\sum_{k=0}^{\\infty} \\frac{\\|A^k\\|}{k!} \\leq \\sum_{k=0}^{\\infty} \\frac{\\|A\\|^k}{k!} = e^{\\|A\\|} < \\infty.
        \\]
        <p>Since the scalar exponential series converges for all real numbers, the matrix series converges absolutely.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>Essential Properties</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 14.2 (Properties of the Matrix Exponential)</div>
    <div class="env-body">
        <p>Let \\(A\\) and \\(B\\) be \\(n \\times n\\) matrices. Then:</p>
        <ol>
            <li>\\(e^{0} = I\\), i.e., \\(e^{At}\\big|_{t=0} = I\\).</li>
            <li>\\(\\dfrac{d}{dt} e^{At} = A\\,e^{At} = e^{At}\\,A\\).</li>
            <li>\\(e^{A(t+s)} = e^{At}\\,e^{As}\\) for all \\(t, s \\in \\mathbb{R}\\).</li>
            <li>\\(\\left(e^{A}\\right)^{-1} = e^{-A}\\), so \\(e^{A}\\) is always invertible.</li>
            <li>If \\(AB = BA\\), then \\(e^{A+B} = e^{A}\\,e^{B}\\).</li>
            <li>If \\(P\\) is invertible, then \\(e^{PAP^{-1}} = P\\,e^{A}\\,P^{-1}\\).</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof of Property 2</div>
    <div class="env-body">
        <p>Differentiate term by term:</p>
        \\[
        \\frac{d}{dt} e^{At} = \\frac{d}{dt} \\sum_{k=0}^{\\infty} \\frac{t^k A^k}{k!} = \\sum_{k=1}^{\\infty} \\frac{k t^{k-1} A^k}{k!} = \\sum_{k=1}^{\\infty} \\frac{t^{k-1} A^k}{(k-1)!} = A \\sum_{j=0}^{\\infty} \\frac{t^j A^j}{j!} = A\\,e^{At}.
        \\]
        <p>The last step uses the reindex \\(j = k-1\\). Since \\(A\\) commutes with \\(A^j\\), we also have \\(e^{At}\\,A\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block remark">
    <div class="env-title">Warning: Commutativity Matters</div>
    <div class="env-body">
        <p>Property 5 requires \\(AB = BA\\). In general, \\(e^{A+B} \\neq e^A e^B\\). The correction is the Baker-Campbell-Hausdorff formula, which involves commutators \\([A,B] = AB - BA\\). This subtlety has no scalar analogue, since all scalars commute.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Diagonal Matrix</div>
    <div class="env-body">
        <p>If \\(D = \\operatorname{diag}(\\lambda_1, \\ldots, \\lambda_n)\\), then \\(D^k = \\operatorname{diag}(\\lambda_1^k, \\ldots, \\lambda_n^k)\\), so</p>
        \\[
        e^{Dt} = \\operatorname{diag}(e^{\\lambda_1 t}, \\ldots, e^{\\lambda_n t}).
        \\]
        <p>Each entry in the exponential is just the scalar exponential of the corresponding eigenvalue times \\(t\\). This is the simplest possible case, and it is the key to computing \\(e^{At}\\) for diagonalizable matrices.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Compute \\(e^{At}\\) where \\(A = \\begin{pmatrix} 2 & 0 \\\\ 0 & -3 \\end{pmatrix}\\).',
                    hint: 'A diagonal matrix exponential is obtained by exponentiating each diagonal entry.',
                    solution: 'Since \\(A\\) is diagonal, \\(e^{At} = \\begin{pmatrix} e^{2t} & 0 \\\\ 0 & e^{-3t} \\end{pmatrix}\\).'
                },
                {
                    question: 'Verify that \\(e^{At} e^{-At} = I\\) directly from the series definition when \\(A = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}\\).',
                    hint: 'First compute \\(A^2\\), then write out \\(e^{At}\\) and \\(e^{-At}\\) as finite sums (since \\(A^2 = 0\\)).',
                    solution: '\\(A^2 = 0\\), so \\(e^{At} = I + At = \\begin{pmatrix} 1 & t \\\\ 0 & 1 \\end{pmatrix}\\) and \\(e^{-At} = I - At = \\begin{pmatrix} 1 & -t \\\\ 0 & 1 \\end{pmatrix}\\). Multiplying: \\(\\begin{pmatrix} 1 & t \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & -t \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = I\\). \\(\\checkmark\\)'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Computation Methods
        // ================================================================
        {
            id: 'sec-computation',
            title: 'Computing e^{At}',
            content: `
<h2>How to Compute \\(e^{At}\\)</h2>

<p>The power series definition is theoretically clean, but summing infinitely many matrix powers by hand is impractical. Three methods cover virtually every case you will encounter.</p>

<h3>Method 1: Diagonalization</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 14.3 (Diagonalizable Case)</div>
    <div class="env-body">
        <p>If \\(A = PDP^{-1}\\) where \\(D = \\operatorname{diag}(\\lambda_1, \\ldots, \\lambda_n)\\), then</p>
        \\[
        e^{At} = P\\,e^{Dt}\\,P^{-1} = P\\,\\operatorname{diag}(e^{\\lambda_1 t}, \\ldots, e^{\\lambda_n t})\\,P^{-1}.
        \\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>By Property 6 of Theorem 14.2, \\(e^{At} = e^{P D t P^{-1}} = P\\,e^{Dt}\\,P^{-1}\\). Then \\(e^{Dt}\\) is just the diagonal matrix of scalar exponentials.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block example">
    <div class="env-title">Example: 2x2 Diagonalizable</div>
    <div class="env-body">
        <p>Let \\(A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 3 \\end{pmatrix}\\). The eigenvalues are \\(\\lambda_1 = 1\\), \\(\\lambda_2 = 3\\). Eigenvectors: \\(\\mathbf{v}_1 = \\begin{pmatrix}1\\\\0\\end{pmatrix}\\), \\(\\mathbf{v}_2 = \\begin{pmatrix}1\\\\1\\end{pmatrix}\\). So</p>
        \\[
        P = \\begin{pmatrix}1 & 1\\\\0 & 1\\end{pmatrix}, \\quad P^{-1} = \\begin{pmatrix}1 & -1\\\\0 & 1\\end{pmatrix}.
        \\]
        \\[
        e^{At} = \\begin{pmatrix}1 & 1\\\\0 & 1\\end{pmatrix} \\begin{pmatrix}e^t & 0\\\\0 & e^{3t}\\end{pmatrix} \\begin{pmatrix}1 & -1\\\\0 & 1\\end{pmatrix} = \\begin{pmatrix}e^t & e^{3t}-e^t\\\\0 & e^{3t}\\end{pmatrix}.
        \\]
    </div>
</div>

<h3>Method 2: Jordan Normal Form</h3>

<p>When \\(A\\) is not diagonalizable, it has a <em>Jordan normal form</em> \\(A = PJP^{-1}\\), where \\(J\\) consists of Jordan blocks. The key observation: a Jordan block \\(J_m(\\lambda) = \\lambda I + N\\), where \\(N\\) is nilpotent (\\(N^m = 0\\)), and \\(\\lambda I\\) commutes with \\(N\\). Therefore</p>
\\[
e^{J_m(\\lambda)t} = e^{\\lambda t}\\,e^{Nt} = e^{\\lambda t} \\left(I + Nt + \\frac{N^2 t^2}{2!} + \\cdots + \\frac{N^{m-1}t^{m-1}}{(m-1)!}\\right).
\\]

<div class="env-block example">
    <div class="env-title">Example: 2x2 Jordan Block</div>
    <div class="env-body">
        <p>For \\(J = \\begin{pmatrix} \\lambda & 1 \\\\ 0 & \\lambda \\end{pmatrix}\\), we have \\(N = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}\\) with \\(N^2 = 0\\), so</p>
        \\[
        e^{Jt} = e^{\\lambda t}\\begin{pmatrix} 1 & t \\\\ 0 & 1 \\end{pmatrix}.
        \\]
        <p>The \\(t\\) in the off-diagonal entry is the signature of a defective eigenvalue: secular growth that eventually dominates the exponential envelope.</p>
    </div>
</div>

<h3>Method 3: Cayley-Hamilton</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 14.4 (Cayley-Hamilton Approach)</div>
    <div class="env-body">
        <p>By the Cayley-Hamilton theorem, every \\(n \\times n\\) matrix satisfies its own characteristic polynomial. Therefore \\(e^{At}\\) can be written as a polynomial of degree at most \\(n-1\\) in \\(A\\):</p>
        \\[
        e^{At} = \\alpha_0(t)\\,I + \\alpha_1(t)\\,A + \\cdots + \\alpha_{n-1}(t)\\,A^{n-1}.
        \\]
        <p>The coefficients \\(\\alpha_j(t)\\) are determined by requiring that the same formula holds when \\(A\\) is replaced by each eigenvalue \\(\\lambda_i\\):</p>
        \\[
        e^{\\lambda_i t} = \\alpha_0(t) + \\alpha_1(t)\\lambda_i + \\cdots + \\alpha_{n-1}(t)\\lambda_i^{n-1}.
        \\]
        <p>For repeated eigenvalues, take derivatives with respect to \\(\\lambda\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Cayley-Hamilton for a 2x2</div>
    <div class="env-body">
        <p>Let \\(A = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\) (rotation). Eigenvalues: \\(\\pm i\\). We need</p>
        \\[
        e^{it} = \\alpha_0(t) + \\alpha_1(t)(i), \\quad e^{-it} = \\alpha_0(t) + \\alpha_1(t)(-i).
        \\]
        <p>Adding: \\(2\\alpha_0 = e^{it} + e^{-it} = 2\\cos t\\), so \\(\\alpha_0 = \\cos t\\). Subtracting: \\(2i\\alpha_1 = e^{it} - e^{-it} = 2i\\sin t\\), so \\(\\alpha_1 = \\sin t\\).</p>
        \\[
        e^{At} = (\\cos t)\\,I + (\\sin t)\\,A = \\begin{pmatrix}\\cos t & -\\sin t\\\\\\sin t & \\cos t\\end{pmatrix}.
        \\]
        <p>This is the rotation matrix, exactly as we would expect for a matrix whose eigenvalues are \\(\\pm i\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-diagonalization"></div>
<div class="viz-placeholder" data-viz="viz-cayley-hamilton"></div>
`,
            visualizations: [
                {
                    id: 'viz-diagonalization',
                    title: 'Diagonalization: Step by Step',
                    description: 'See how \\(e^{At} = P e^{Dt} P^{-1}\\) is computed. The matrix \\(P\\) transforms from the eigenbasis to the standard basis, the diagonal exponential acts independently on each coordinate, and \\(P^{-1}\\) converts back.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 200, scale: 50
                        });

                        var t = 1.0;
                        VizEngine.createSlider(controls, 't', 0, 3, t, 0.1, function(v) { t = v; draw(); });

                        // A = [[1,2],[0,3]], eigenvalues 1,3, eigenvectors [1,0],[1,1]
                        var P = [[1, 1], [0, 1]];
                        var Pinv = [[1, -1], [0, 1]];

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var eD = [[Math.exp(t), 0], [0, Math.exp(3*t)]];
                            var eAt = VizEngine.matMul(P, VizEngine.matMul(eD, Pinv));

                            // Draw eigenvectors
                            viz.drawVector(0, 0, P[0][0], P[1][0], viz.colors.blue, 'v1', 2);
                            viz.drawVector(0, 0, P[0][1], P[1][1], viz.colors.teal, 'v2', 2);

                            // Draw transformed eigenvectors
                            var ev1 = [P[0][0] * Math.exp(t), P[1][0] * Math.exp(t)];
                            var ev2 = [P[0][1] * Math.exp(3*t), P[1][1] * Math.exp(3*t)];

                            // Clamp for display
                            var maxLen = 4;
                            var l1 = Math.sqrt(ev1[0]*ev1[0]+ev1[1]*ev1[1]);
                            var l2 = Math.sqrt(ev2[0]*ev2[0]+ev2[1]*ev2[1]);
                            if (l1 > maxLen) { ev1[0] *= maxLen/l1; ev1[1] *= maxLen/l1; }
                            if (l2 > maxLen) { ev2[0] *= maxLen/l2; ev2[1] *= maxLen/l2; }

                            viz.drawVector(0, 0, ev1[0], ev1[1], viz.colors.blue + 'aa', 'e^t v1', 2.5);
                            viz.drawVector(0, 0, ev2[0], ev2[1], viz.colors.teal + 'aa', 'e^3t v2', 2.5);

                            // Draw unit square and its image
                            ctx.globalAlpha = 0.15;
                            viz.drawTransformedUnitSquare([[1,0],[0,1]], viz.colors.white + '22', viz.colors.white, 1);
                            ctx.globalAlpha = 0.3;
                            var eAt_draw = [[eAt[0][0], eAt[0][1]], [eAt[1][0], eAt[1][1]]];
                            // Clamp entries for display
                            for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) {
                                eAt_draw[i][j] = Math.max(-maxLen, Math.min(maxLen, eAt_draw[i][j]));
                            }
                            viz.drawTransformedUnitSquare(eAt_draw, viz.colors.orange + '33', viz.colors.orange, 2);
                            ctx.globalAlpha = 1.0;

                            // Info text
                            viz.screenText('A = [[1,2],[0,3]]', 100, 20, viz.colors.white, 12);
                            viz.screenText('eigenvalues: 1, 3', 100, 36, viz.colors.text, 11);
                            viz.screenText('t = ' + t.toFixed(1), 100, 52, viz.colors.teal, 12);

                            viz.screenText('e^{At}(1,1)=' + eAt[0][0].toFixed(2), 420, 20, viz.colors.text, 10);
                            viz.screenText('e^{At}(1,2)=' + eAt[0][1].toFixed(2), 420, 34, viz.colors.text, 10);
                            viz.screenText('e^{At}(2,1)=' + eAt[1][0].toFixed(2), 420, 48, viz.colors.text, 10);
                            viz.screenText('e^{At}(2,2)=' + eAt[1][1].toFixed(2), 420, 62, viz.colors.text, 10);
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-cayley-hamilton',
                    title: 'Cayley-Hamilton: Polynomial Representation',
                    description: 'For a 2x2 matrix, \\(e^{At} = \\alpha_0(t)I + \\alpha_1(t)A\\). See how the scalar coefficients \\(\\alpha_0(t)\\) and \\(\\alpha_1(t)\\) evolve with time for different matrices.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 70, originY: 250, scale: 40
                        });

                        var matType = 0; // 0=rotation, 1=real distinct, 2=repeated
                        VizEngine.createButton(controls, 'Rotation', function() { matType = 0; draw(); });
                        VizEngine.createButton(controls, 'Real Distinct', function() { matType = 1; draw(); });
                        VizEngine.createButton(controls, 'Repeated', function() { matType = 2; draw(); });

                        function getCoeffs(type, t) {
                            if (type === 0) { // eigenvalues +/-i
                                return [Math.cos(t), Math.sin(t)];
                            } else if (type === 1) { // eigenvalues 1, -1
                                return [Math.cosh(t), Math.sinh(t)];
                            } else { // eigenvalue 2 (repeated)
                                return [Math.exp(2*t)*(1 - 2*t), Math.exp(2*t)*t];
                            }
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var labels = ['Rotation (eigenvalues +/- i)', 'Real Distinct (eigenvalues 1, -1)', 'Repeated (eigenvalue 2, defective)'];
                            viz.screenText(labels[matType], viz.width / 2, 18, viz.colors.white, 13);

                            viz.drawGrid();
                            viz.drawAxes();

                            // t-axis labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('t', viz.width - 15, viz.originY + 4);

                            // Draw alpha_0(t)
                            var tMin = -1, tMax = (viz.width - viz.originX - 20) / viz.scale;
                            viz.drawFunction(function(t) { return getCoeffs(matType, t)[0]; }, tMin, tMax, viz.colors.blue, 2.5);
                            viz.drawFunction(function(t) { return getCoeffs(matType, t)[1]; }, tMin, tMax, viz.colors.orange, 2.5);

                            // Legend
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(viz.width - 150, 40, 12, 12);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('alpha_0(t)', viz.width - 134, 51);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(viz.width - 150, 58, 12, 12);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('alpha_1(t)', viz.width - 134, 69);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute \\(e^{At}\\) for \\(A = \\begin{pmatrix} 3 & 0 \\\\ 0 & -2 \\end{pmatrix}\\) using the diagonalization method.',
                    hint: 'A diagonal matrix is already diagonalized: \\(P = I\\).',
                    solution: '\\(A\\) is already diagonal, so \\(e^{At} = \\begin{pmatrix} e^{3t} & 0 \\\\ 0 & e^{-2t} \\end{pmatrix}\\).'
                },
                {
                    question: 'Compute \\(e^{At}\\) for the Jordan block \\(A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}\\).',
                    hint: 'Write \\(A = 2I + N\\) where \\(N = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}\\). Since \\(2I\\) and \\(N\\) commute and \\(N^2 = 0\\), use \\(e^{At} = e^{2t} e^{Nt}\\).',
                    solution: '\\(N^2 = 0\\), so \\(e^{Nt} = I + Nt = \\begin{pmatrix} 1 & t \\\\ 0 & 1 \\end{pmatrix}\\). Therefore \\(e^{At} = e^{2t}\\begin{pmatrix} 1 & t \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} e^{2t} & te^{2t} \\\\ 0 & e^{2t} \\end{pmatrix}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Fundamental Matrix
        // ================================================================
        {
            id: 'sec-fundamental',
            title: 'The Fundamental Matrix',
            content: `
<h2>\\(\\Phi(t) = e^{At}\\): The Fundamental Matrix</h2>

<div class="env-block theorem">
    <div class="env-title">Theorem 14.5 (Matrix Exponential Solves the IVP)</div>
    <div class="env-body">
        <p>The unique solution of the initial value problem</p>
        \\[
        \\mathbf{x}' = A\\mathbf{x}, \\qquad \\mathbf{x}(0) = \\mathbf{x}_0
        \\]
        <p>is \\(\\mathbf{x}(t) = e^{At}\\,\\mathbf{x}_0\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(\\mathbf{x}(t) = e^{At}\\,\\mathbf{x}_0\\). Then:</p>
        <ol>
            <li><strong>Initial condition:</strong> \\(\\mathbf{x}(0) = e^{A \\cdot 0}\\,\\mathbf{x}_0 = I\\,\\mathbf{x}_0 = \\mathbf{x}_0\\). \\(\\checkmark\\)</li>
            <li><strong>ODE:</strong> \\(\\mathbf{x}'(t) = \\frac{d}{dt}e^{At}\\,\\mathbf{x}_0 = A\\,e^{At}\\,\\mathbf{x}_0 = A\\,\\mathbf{x}(t)\\). \\(\\checkmark\\)</li>
        </ol>
        <p>By the existence-uniqueness theorem for linear systems, this is the unique solution.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>Columns as Solution Curves</h3>

<p>The \\(j\\)-th column of \\(e^{At}\\) is the solution with initial condition \\(\\mathbf{e}_j\\) (the \\(j\\)-th standard basis vector). So the matrix \\(\\Phi(t) = e^{At}\\) is a <em>fundamental matrix</em>: its columns form a complete set of linearly independent solutions.</p>

<div class="env-block definition">
    <div class="env-title">Definition 14.2 (Fundamental Matrix, State Transition Matrix)</div>
    <div class="env-body">
        <p>The matrix \\(\\Phi(t) = e^{At}\\) is called the <strong>fundamental matrix</strong> (or <strong>state transition matrix</strong>) of \\(\\mathbf{x}' = A\\mathbf{x}\\). It satisfies:</p>
        <ol>
            <li>\\(\\Phi'(t) = A\\,\\Phi(t)\\) (the matrix ODE).</li>
            <li>\\(\\Phi(0) = I\\) (normalized at \\(t=0\\)).</li>
            <li>\\(\\Phi(t+s) = \\Phi(t)\\,\\Phi(s)\\) (the semigroup property).</li>
            <li>\\(\\det \\Phi(t) = e^{\\operatorname{tr}(A)\\,t} \\neq 0\\) for all \\(t\\) (Liouville's formula).</li>
        </ol>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Connection to Phase Portraits</div>
    <div class="env-body">
        <p>The fundamental matrix \\(e^{At}\\) is the <em>flow map</em> of the linear system. Given any initial condition \\(\\mathbf{x}_0\\), the trajectory \\(\\mathbf{x}(t) = e^{At}\\mathbf{x}_0\\) traces out a curve in the phase plane. All the phase portraits from Chapter 13 (nodes, saddles, spirals, centers) are generated by this single formula applied to different matrices \\(A\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Harmonic Oscillator as a System</div>
    <div class="env-body">
        <p>The equation \\(x'' + x = 0\\) (simple harmonic oscillator) becomes the system \\(\\mathbf{x}' = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}\\mathbf{x}\\). The matrix exponential is</p>
        \\[
        e^{At} = \\begin{pmatrix} \\cos t & \\sin t \\\\ -\\sin t & \\cos t \\end{pmatrix}.
        \\]
        <p>Column 1 gives the solution with \\(x(0)=1, x'(0)=0\\) (starts at displacement, no velocity). Column 2 gives \\(x(0)=0, x'(0)=1\\) (starts at rest, unit velocity). Together they span all solutions.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-fundamental-matrix"></div>
<div class="viz-placeholder" data-viz="viz-flow-map"></div>
`,
            visualizations: [
                {
                    id: 'viz-fundamental-matrix',
                    title: 'Fundamental Matrix: Columns as Solution Curves',
                    description: 'Each column of \\(e^{At}\\) is a solution starting from a standard basis vector. Watch how the two columns trace out trajectories in the phase plane as \\(t\\) evolves.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 190, scale: 55
                        });

                        var matType = 0;
                        var matrices = [
                            {label:'Center', A:[[0,1],[-1,0]]},
                            {label:'Stable Node', A:[[-1,0],[0,-2]]},
                            {label:'Saddle', A:[[1,0],[0,-1]]},
                            {label:'Spiral', A:[[-0.2,1],[-1,-0.2]]}
                        ];
                        matrices.forEach(function(m, i) {
                            VizEngine.createButton(controls, m.label, function() { matType = i; });
                        });

                        function matExp2x2(A, t) {
                            // Compute via series (20 terms, sufficient for |t|<5)
                            var S = [[1,0],[0,1]];
                            var Ak = [[1,0],[0,1]];
                            var fact = 1;
                            for (var k = 1; k <= 25; k++) {
                                Ak = [[Ak[0][0]*A[0][0]+Ak[0][1]*A[1][0], Ak[0][0]*A[0][1]+Ak[0][1]*A[1][1]],
                                       [Ak[1][0]*A[0][0]+Ak[1][1]*A[1][0], Ak[1][0]*A[0][1]+Ak[1][1]*A[1][1]]];
                                fact *= k;
                                var c = Math.pow(t, k) / fact;
                                S = [[S[0][0]+Ak[0][0]*c, S[0][1]+Ak[0][1]*c],
                                     [S[1][0]+Ak[1][0]*c, S[1][1]+Ak[1][1]*c]];
                            }
                            return S;
                        }

                        viz.animate(function(time) {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var A = matrices[matType].A;
                            var ctx = viz.ctx;
                            var tNow = (time / 1000) % 8;
                            var tMax = Math.min(tNow, 6);

                            // Draw trajectories for column 1 (e1) and column 2 (e2)
                            var cols = [viz.colors.blue, viz.colors.orange];
                            var ics = [[1,0],[0,1]];

                            for (var c = 0; c < 2; c++) {
                                ctx.strokeStyle = cols[c];
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                var started = false;
                                for (var s = 0; s <= 200; s++) {
                                    var tt = -2 + (tMax + 2) * s / 200;
                                    var eAt = matExp2x2(A, tt);
                                    var x = eAt[0][c];
                                    var y = eAt[1][c];
                                    if (Math.abs(x) > 10 || Math.abs(y) > 10) { started = false; continue; }
                                    var sp = viz.toScreen(x, y);
                                    if (!started) { ctx.moveTo(sp[0], sp[1]); started = true; }
                                    else ctx.lineTo(sp[0], sp[1]);
                                }
                                ctx.stroke();

                                // Current point
                                var eNow = matExp2x2(A, tMax - 2);
                                var px = eNow[0][c], py = eNow[1][c];
                                if (Math.abs(px) < 10 && Math.abs(py) < 10) {
                                    viz.drawPoint(px, py, cols[c], 'col ' + (c+1), 5);
                                }

                                // Initial point
                                viz.drawPoint(ics[c][0], ics[c][1], cols[c], null, 4);
                            }

                            viz.screenText(matrices[matType].label + ': A = [[' + A[0][0] + ',' + A[0][1] + '],[' + A[1][0] + ',' + A[1][1] + ']]', viz.width / 2, 15, viz.colors.white, 12);
                            viz.screenText('Blue = column 1 (IC: e1)    Orange = column 2 (IC: e2)', viz.width / 2, viz.height - 12, viz.colors.text, 10);
                        });
                        return viz;
                    }
                },
                {
                    id: 'viz-flow-map',
                    title: 'Flow Map: All Initial Conditions Simultaneously',
                    description: 'The matrix exponential \\(e^{At}\\) maps every initial condition to its position at time \\(t\\). Watch a grid of points flow under the linear system, revealing the geometry of the phase portrait.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 190, scale: 50
                        });

                        var matType = 0;
                        var matrices = [
                            {label:'Center', A:[[0,1],[-1,0]]},
                            {label:'Stable Node', A:[[-1,0.5],[0,-0.5]]},
                            {label:'Saddle', A:[[0.5,0],[0,-0.8]]},
                            {label:'Stable Spiral', A:[[-0.15,1],[-1,-0.15]]},
                            {label:'Unstable Node', A:[[0.5,0],[0,1]]}
                        ];
                        matrices.forEach(function(m, i) {
                            VizEngine.createButton(controls, m.label, function() { matType = i; });
                        });

                        function matExp2x2(A, t) {
                            var S = [[1,0],[0,1]];
                            var Ak = [[1,0],[0,1]];
                            var fact = 1;
                            for (var k = 1; k <= 25; k++) {
                                Ak = [[Ak[0][0]*A[0][0]+Ak[0][1]*A[1][0], Ak[0][0]*A[0][1]+Ak[0][1]*A[1][1]],
                                       [Ak[1][0]*A[0][0]+Ak[1][1]*A[1][0], Ak[1][0]*A[0][1]+Ak[1][1]*A[1][1]]];
                                fact *= k;
                                var c = Math.pow(t, k) / fact;
                                S = [[S[0][0]+Ak[0][0]*c, S[0][1]+Ak[0][1]*c],
                                     [S[1][0]+Ak[1][0]*c, S[1][1]+Ak[1][1]*c]];
                            }
                            return S;
                        }

                        // Create grid of initial conditions
                        var gridPts = [];
                        for (var gx = -3; gx <= 3; gx += 0.7) {
                            for (var gy = -3; gy <= 3; gy += 0.7) {
                                if (Math.abs(gx) < 0.2 && Math.abs(gy) < 0.2) continue;
                                gridPts.push([gx, gy]);
                            }
                        }

                        viz.animate(function(time) {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            var A = matrices[matType].A;
                            var tVal = ((time / 1000) % 10) * 0.7;
                            var eAt = matExp2x2(A, tVal);
                            var ctx = viz.ctx;

                            // Draw all flowed points
                            for (var i = 0; i < gridPts.length; i++) {
                                var x0 = gridPts[i][0], y0 = gridPts[i][1];
                                var xt = eAt[0][0]*x0 + eAt[0][1]*y0;
                                var yt = eAt[1][0]*x0 + eAt[1][1]*y0;

                                if (Math.abs(xt) > 8 || Math.abs(yt) > 8) continue;

                                // Faded initial position
                                var sp0 = viz.toScreen(x0, y0);
                                ctx.fillStyle = viz.colors.white + '22';
                                ctx.beginPath(); ctx.arc(sp0[0], sp0[1], 2, 0, Math.PI * 2); ctx.fill();

                                // Current position
                                var sp = viz.toScreen(xt, yt);
                                var dist = Math.sqrt(xt*xt + yt*yt);
                                var alpha = Math.max(0.3, 1 - dist / 8);
                                ctx.fillStyle = viz.colors.teal;
                                ctx.globalAlpha = alpha;
                                ctx.beginPath(); ctx.arc(sp[0], sp[1], 3.5, 0, Math.PI * 2); ctx.fill();
                                ctx.globalAlpha = 1;
                            }

                            viz.screenText(matrices[matType].label, viz.width / 2, 15, viz.colors.white, 13);
                            viz.screenText('t = ' + tVal.toFixed(2), viz.width / 2, 33, viz.colors.teal, 12);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(\\mathbf{x}\' = \\begin{pmatrix} -1 & 0 \\\\ 0 & -3 \\end{pmatrix}\\mathbf{x}\\), \\(\\mathbf{x}(0) = \\begin{pmatrix} 2 \\\\ 5 \\end{pmatrix}\\).',
                    hint: 'The matrix is diagonal, so apply the matrix exponential directly.',
                    solution: '\\(e^{At} = \\begin{pmatrix} e^{-t} & 0 \\\\ 0 & e^{-3t} \\end{pmatrix}\\), so \\(\\mathbf{x}(t) = \\begin{pmatrix} 2e^{-t} \\\\ 5e^{-3t} \\end{pmatrix}\\). Both components decay to zero (stable node).'
                },
                {
                    question: 'Show that \\(\\det(e^{At}) = e^{\\operatorname{tr}(A)t}\\) for a 2x2 matrix by direct computation in the diagonalizable case.',
                    hint: 'If \\(A\\) has eigenvalues \\(\\lambda_1, \\lambda_2\\), then \\(e^{At}\\) has eigenvalues \\(e^{\\lambda_1 t}, e^{\\lambda_2 t}\\). The determinant is the product of eigenvalues.',
                    solution: '\\(\\det(e^{At}) = \\det(P e^{Dt} P^{-1}) = \\det(e^{Dt}) = e^{\\lambda_1 t} \\cdot e^{\\lambda_2 t} = e^{(\\lambda_1+\\lambda_2)t} = e^{\\operatorname{tr}(A)t}\\), since the trace equals the sum of eigenvalues.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Nonhomogeneous Systems
        // ================================================================
        {
            id: 'sec-nonhomogeneous',
            title: 'Nonhomogeneous Systems',
            content: `
<h2>Variation of Parameters for Systems</h2>

<p>Now consider the nonhomogeneous system</p>
\\[
\\mathbf{x}' = A\\mathbf{x} + \\mathbf{f}(t), \\qquad \\mathbf{x}(0) = \\mathbf{x}_0.
\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 14.6 (Variation of Parameters / Duhamel's Formula)</div>
    <div class="env-body">
        <p>The unique solution is</p>
        \\[
        \\mathbf{x}(t) = e^{At}\\,\\mathbf{x}_0 + \\int_0^t e^{A(t-s)}\\,\\mathbf{f}(s)\\,ds.
        \\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Try the ansatz \\(\\mathbf{x}(t) = e^{At}\\mathbf{c}(t)\\) (variation of parameters). Then</p>
        \\[
        \\mathbf{x}' = A\\,e^{At}\\mathbf{c}(t) + e^{At}\\mathbf{c}'(t).
        \\]
        <p>Substituting into \\(\\mathbf{x}' = A\\mathbf{x} + \\mathbf{f}\\):</p>
        \\[
        A\\,e^{At}\\mathbf{c} + e^{At}\\mathbf{c}' = A\\,e^{At}\\mathbf{c} + \\mathbf{f}.
        \\]
        <p>Cancel the first terms: \\(e^{At}\\mathbf{c}'(t) = \\mathbf{f}(t)\\), so \\(\\mathbf{c}'(t) = e^{-At}\\mathbf{f}(t)\\). Integrating from 0 to \\(t\\):</p>
        \\[
        \\mathbf{c}(t) = \\mathbf{x}_0 + \\int_0^t e^{-As}\\,\\mathbf{f}(s)\\,ds.
        \\]
        <p>Therefore \\(\\mathbf{x}(t) = e^{At}\\mathbf{x}_0 + \\int_0^t e^{A(t-s)}\\mathbf{f}(s)\\,ds\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>Structure of the Solution</h3>

<p>The formula has two parts:</p>
<ul>
    <li><strong>Homogeneous part:</strong> \\(e^{At}\\mathbf{x}_0\\) accounts for the initial condition propagated by the natural dynamics.</li>
    <li><strong>Particular part:</strong> \\(\\int_0^t e^{A(t-s)}\\mathbf{f}(s)\\,ds\\) is a <em>convolution</em> integral. The forcing \\(\\mathbf{f}(s)\\) at time \\(s\\) is propagated forward by the matrix exponential \\(e^{A(t-s)}\\) for the remaining time \\(t-s\\). Then we sum (integrate) over all past times.</li>
</ul>

<div class="env-block remark">
    <div class="env-title">Physical Interpretation</div>
    <div class="env-body">
        <p>Think of the system as receiving a continuous stream of "impulses" \\(\\mathbf{f}(s)\\,ds\\). Each impulse at time \\(s\\) propagates through the system for duration \\(t-s\\), governed by the matrix exponential. The total response is the superposition (integral) of all these impulse responses. This is the principle of superposition for linear systems, formalized.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Forced Harmonic Oscillator</div>
    <div class="env-body">
        <p>Consider \\(x'' + x = \\cos(2t)\\), equivalently \\(\\mathbf{x}' = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}\\mathbf{x} + \\begin{pmatrix} 0 \\\\ \\cos(2t) \\end{pmatrix}\\) with \\(\\mathbf{x}(0) = \\mathbf{0}\\).</p>
        <p>Using the formula with \\(e^{At} = \\begin{pmatrix} \\cos t & \\sin t \\\\ -\\sin t & \\cos t \\end{pmatrix}\\):</p>
        \\[
        \\mathbf{x}(t) = \\int_0^t \\begin{pmatrix} \\cos(t-s) & \\sin(t-s) \\\\ -\\sin(t-s) & \\cos(t-s) \\end{pmatrix} \\begin{pmatrix} 0 \\\\ \\cos(2s) \\end{pmatrix} ds.
        \\]
        <p>The first component gives \\(x(t) = \\int_0^t \\sin(t-s)\\cos(2s)\\,ds\\). After using product-to-sum identities, one obtains \\(x(t) = \\frac{1}{3}(\\cos t - \\cos 2t)\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-nonhomogeneous-construction"></div>
`,
            visualizations: [
                {
                    id: 'viz-nonhomogeneous-construction',
                    title: 'Nonhomogeneous Solution: Convolution in Action',
                    description: 'The solution to \\(\\mathbf{x}\' = A\\mathbf{x} + \\mathbf{f}(t)\\) is built by propagating each "impulse" \\(\\mathbf{f}(s)ds\\) forward through \\(e^{A(t-s)}\\) and integrating. Watch how the homogeneous and particular parts combine.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 290, scale: 45
                        });

                        var tMax = 1.0;
                        VizEngine.createSlider(controls, 't', 0.1, 8, tMax, 0.1, function(v) { tMax = v; draw(); });

                        // System: x' = -0.5 x + cos(2t), scalar for clarity
                        var a = -0.5;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw axes manually
                            var ox = viz.originX, oy = viz.originY;
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(ox, 20); ctx.lineTo(ox, oy + 10); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(ox - 10, oy); ctx.lineTo(viz.width - 10, oy); ctx.stroke();
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('t', viz.width - 15, oy + 2);
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            ctx.fillText('x', ox - 8, 25);

                            var tScale = (viz.width - 80) / 8;
                            var yScale = 80;

                            function toP(t, y) { return [ox + t * tScale, oy - y * yScale]; }

                            // Forcing function
                            function f(t) { return Math.cos(2*t); }

                            // Exact solution via Duhamel (x0=1): x(t) = e^{at} + integral
                            function exact(t) {
                                var x0Part = Math.exp(a * t);
                                // Numerical integration
                                var N = 200;
                                var dt = t / N;
                                var integral = 0;
                                for (var i = 0; i < N; i++) {
                                    var s = (i + 0.5) * dt;
                                    integral += Math.exp(a * (t - s)) * f(s) * dt;
                                }
                                return x0Part + integral;
                            }

                            function homogeneous(t) { return Math.exp(a * t); }

                            function particular(t) {
                                var N = 200;
                                var dt = t / N;
                                var integral = 0;
                                for (var i = 0; i < N; i++) {
                                    var s = (i + 0.5) * dt;
                                    integral += Math.exp(a * (t - s)) * f(s) * dt;
                                }
                                return integral;
                            }

                            // Draw forcing
                            ctx.strokeStyle = viz.colors.purple; ctx.lineWidth = 1.5;
                            ctx.setLineDash([4,3]);
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var tt = i * 8 / 300;
                                var p = toP(tt, f(tt) * 0.5);
                                if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw homogeneous solution
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var tt = i * 8 / 300;
                                var p = toP(tt, homogeneous(tt));
                                if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
                            }
                            ctx.stroke();

                            // Draw particular solution
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var tt = i * 8 / 300;
                                var p = toP(tt, particular(tt));
                                if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
                            }
                            ctx.stroke();

                            // Draw total solution
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 3;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var tt = i * 8 / 300;
                                var p = toP(tt, exact(tt));
                                if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
                            }
                            ctx.stroke();

                            // Mark current t
                            var pNow = toP(tMax, exact(tMax));
                            ctx.fillStyle = viz.colors.green;
                            ctx.beginPath(); ctx.arc(pNow[0], pNow[1], 5, 0, Math.PI * 2); ctx.fill();

                            // Vertical line at t
                            ctx.strokeStyle = viz.colors.white + '33'; ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(ox + tMax * tScale, 20);
                            ctx.lineTo(ox + tMax * tScale, oy);
                            ctx.stroke();

                            // Legend
                            var lx = 140, ly = 18;
                            ctx.font = '10px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.blue; ctx.fillRect(lx, ly, 10, 10);
                            ctx.fillText('e^{at} x0 (homogeneous)', lx + 14, ly + 9);
                            ctx.fillStyle = viz.colors.orange; ctx.fillRect(lx, ly + 15, 10, 10);
                            ctx.fillText('convolution integral (particular)', lx + 14, ly + 24);
                            ctx.fillStyle = viz.colors.green; ctx.fillRect(lx, ly + 30, 10, 10);
                            ctx.fillText('total solution', lx + 14, ly + 39);
                            ctx.fillStyle = viz.colors.purple; ctx.fillRect(lx, ly + 45, 10, 10);
                            ctx.fillText('f(t) = cos(2t) (scaled)', lx + 14, ly + 54);

                            viz.screenText("x' = -0.5x + cos(2t),  x(0) = 1", viz.width / 2, viz.height - 15, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(\\mathbf{x}\' = \\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}\\mathbf{x} + \\begin{pmatrix} 1 \\\\ t \\end{pmatrix}\\), \\(\\mathbf{x}(0) = \\mathbf{0}\\).',
                    hint: 'Since \\(A = -I\\), we have \\(e^{At} = e^{-t}I\\). Use the Duhamel formula component by component.',
                    solution: '\\(e^{A(t-s)} = e^{-(t-s)}I\\). Component 1: \\(x_1(t) = \\int_0^t e^{-(t-s)} \\cdot 1\\,ds = 1 - e^{-t}\\). Component 2: \\(x_2(t) = \\int_0^t e^{-(t-s)} s\\,ds = t - 1 + e^{-t}\\) (integrate by parts). So \\(\\mathbf{x}(t) = \\begin{pmatrix} 1 - e^{-t} \\\\ t - 1 + e^{-t} \\end{pmatrix}\\).'
                },
                {
                    question: 'Why does the convolution integral \\(\\int_0^t e^{A(t-s)}\\mathbf{f}(s)\\,ds\\) vanish at \\(t = 0\\)?',
                    hint: 'Consider what happens to the limits of integration when \\(t = 0\\).',
                    solution: 'At \\(t = 0\\), the integral becomes \\(\\int_0^0 (\\cdots)\\,ds = 0\\). This is correct: at time zero, no forcing has yet been applied, so the particular part contributes nothing. The entire initial condition is carried by the homogeneous part \\(e^{A \\cdot 0}\\mathbf{x}_0 = \\mathbf{x}_0\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge to Nonlinear Systems
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge: Linearization & Beyond',
            content: `
<h2>From Linear to Nonlinear: The Matrix Exponential as a Bridge</h2>

<p>The matrix exponential is not just a tool for solving linear systems; it is the foundation for understanding nonlinear ones. Here is why.</p>

<h3>Linearization and the Local Flow</h3>

<p>Consider a nonlinear system \\(\\mathbf{x}' = \\mathbf{F}(\\mathbf{x})\\) with an equilibrium at \\(\\mathbf{x}^*\\) (so \\(\\mathbf{F}(\\mathbf{x}^*) = \\mathbf{0}\\)). Near \\(\\mathbf{x}^*\\), the system is well approximated by its linearization:</p>
\\[
\\mathbf{y}' = A\\mathbf{y}, \\qquad A = D\\mathbf{F}(\\mathbf{x}^*) \\quad \\text{(the Jacobian matrix at }\\mathbf{x}^*\\text{)}.
\\]

<p>The matrix exponential \\(e^{At}\\) gives the <em>local flow</em> near the equilibrium. The Hartman-Grobman theorem (Chapter 15) makes this precise: if \\(A\\) has no eigenvalues on the imaginary axis, then the nonlinear flow is <em>topologically conjugate</em> to the linear flow \\(e^{At}\\) near \\(\\mathbf{x}^*\\). In other words, the phase portrait of the nonlinear system near \\(\\mathbf{x}^*\\) looks qualitatively like the phase portrait generated by \\(e^{At}\\).</p>

<h3>The Spectrum Determines Stability</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 14.7 (Spectral Stability Criterion)</div>
    <div class="env-body">
        <p>Let \\(\\sigma(A) = \\{\\lambda_1, \\ldots, \\lambda_n\\}\\) be the eigenvalues of \\(A\\). Then:</p>
        <ol>
            <li>\\(\\|e^{At}\\| \\to 0\\) as \\(t \\to \\infty\\) if and only if \\(\\operatorname{Re}(\\lambda_i) < 0\\) for all \\(i\\) (asymptotic stability).</li>
            <li>\\(\\|e^{At}\\|\\) remains bounded for all \\(t \\geq 0\\) if and only if \\(\\operatorname{Re}(\\lambda_i) \\leq 0\\) for all \\(i\\), and any eigenvalue with \\(\\operatorname{Re}(\\lambda_i) = 0\\) has equal algebraic and geometric multiplicity.</li>
            <li>If any \\(\\operatorname{Re}(\\lambda_i) > 0\\), then \\(\\|e^{At}\\| \\to \\infty\\) (unstable).</li>
        </ol>
    </div>
</div>

<p>This theorem connects the algebraic data (eigenvalues) to the dynamical behavior (growth/decay). It is the workhorse behind stability analysis in every branch of applied mathematics and engineering.</p>

<h3>Looking Ahead</h3>

<div class="env-block remark">
    <div class="env-title">What Comes Next</div>
    <div class="env-body">
        <ul>
            <li><strong>Chapter 15 (Nonlinear Systems):</strong> The Hartman-Grobman theorem uses \\(e^{At}\\) to classify equilibria of nonlinear systems.</li>
            <li><strong>Chapter 16 (Lyapunov Stability):</strong> Lyapunov functions give stability conditions that do not require computing eigenvalues, but the matrix exponential provides the benchmark case.</li>
            <li><strong>Chapter 17 (Limit Cycles):</strong> Floquet theory generalizes the matrix exponential to systems with periodic coefficients, \\(\\mathbf{x}' = A(t)\\mathbf{x}\\).</li>
            <li><strong>Control Theory:</strong> The formula \\(\\mathbf{x}(t) = e^{At}\\mathbf{x}_0 + \\int_0^t e^{A(t-s)} B\\mathbf{u}(s)\\,ds\\) is the foundation of linear control theory (controllability, observability, state feedback).</li>
        </ul>
    </div>
</div>

<h3>Summary of the Chapter</h3>

<p>We have built one of the most powerful tools in the theory of linear ODEs:</p>
<ol>
    <li>The matrix exponential \\(e^{At}\\) is defined by the power series \\(\\sum_{k=0}^\\infty \\frac{(At)^k}{k!}\\), which converges for every matrix.</li>
    <li>It can be computed via diagonalization (\\(P e^{Dt} P^{-1}\\)), Jordan form (for defective matrices), or the Cayley-Hamilton theorem (polynomial representation).</li>
    <li>It is the fundamental matrix: \\(\\mathbf{x}(t) = e^{At}\\mathbf{x}_0\\) solves \\(\\mathbf{x}' = A\\mathbf{x}\\).</li>
    <li>For nonhomogeneous systems, the variation of parameters formula (Duhamel's principle) gives \\(\\mathbf{x}(t) = e^{At}\\mathbf{x}_0 + \\int_0^t e^{A(t-s)}\\mathbf{f}(s)\\,ds\\).</li>
    <li>The eigenvalues of \\(A\\) determine the long-time behavior of \\(e^{At}\\), connecting algebra to dynamics.</li>
</ol>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Consider the matrix \\(A = \\begin{pmatrix} -1 & 2 \\\\ -2 & -1 \\end{pmatrix}\\). (a) Find the eigenvalues. (b) Without computing \\(e^{At}\\), determine whether \\(\\|e^{At}\\| \\to 0\\) as \\(t \\to \\infty\\). (c) What type of phase portrait does this produce?',
                    hint: 'The characteristic polynomial is \\(\\lambda^2 + 2\\lambda + 5 = 0\\). The eigenvalues are complex.',
                    solution: '(a) \\(\\lambda = -1 \\pm 2i\\). (b) Since \\(\\operatorname{Re}(\\lambda) = -1 < 0\\) for both eigenvalues, \\(\\|e^{At}\\| \\to 0\\) (asymptotically stable). (c) Complex eigenvalues with negative real part give a <strong>stable spiral</strong> (all trajectories spiral inward to the origin).'
                },
                {
                    question: 'Show that if \\(A\\) is skew-symmetric (\\(A^\\top = -A\\)), then \\(e^{At}\\) is orthogonal for all \\(t\\). What does this mean for the phase portrait?',
                    hint: 'Consider \\(\\frac{d}{dt}(e^{At})^\\top e^{At}\\) and use the fact that \\((e^{At})^\\top = e^{A^\\top t}\\).',
                    solution: '\\(\\frac{d}{dt}[(e^{At})^\\top e^{At}] = (A^\\top e^{A^\\top t}) e^{At} + e^{A^\\top t}(Ae^{At}) = e^{A^\\top t}(A^\\top + A)e^{At} = 0\\) since \\(A^\\top = -A\\). At \\(t=0\\), \\((e^{A\\cdot 0})^\\top e^{A\\cdot 0} = I\\), so \\((e^{At})^\\top e^{At} = I\\) for all \\(t\\). This means \\(e^{At}\\) preserves lengths and angles: the phase portrait consists of concentric circles (a center). All eigenvalues are purely imaginary.'
                }
            ]
        }
    ]
});
