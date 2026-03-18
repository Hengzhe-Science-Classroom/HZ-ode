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
<h2>Why the Matrix Exponential?</h2>

<div class="env-block intuition">
    <div class="env-title">The Scalar Prototype</div>
    <div class="env-body">
        <p>The scalar IVP \\(x' = ax,\\ x(0) = x_0\\) has the unique solution \\(x(t) = e^{at} x_0\\). Every first-order linear ODE course establishes this. What happens when \\(a\\) is replaced by a matrix \\(A\\)?</p>
        <p>The answer, we will see, is that the solution is still \\(x(t) = e^{At} x_0\\) — provided we define \\(e^{At}\\) correctly.</p>
    </div>
</div>

<p>Consider the linear system \\(\\mathbf{x}' = A\\mathbf{x}\\), where \\(A\\) is an \\(n \\times n\\) constant matrix and \\(\\mathbf{x}(t) \\in \\mathbb{R}^n\\). In Chapter 12 we solved such systems by finding eigenvalues and eigenvectors, then assembling a fundamental matrix. That method works, but it requires the eigenvalues to be distinct (or careful handling of Jordan blocks). The matrix exponential unifies all cases into a single formula.</p>

<h3>Three Reasons to Care</h3>

<ol>
    <li><strong>Universality.</strong> The formula \\(\\mathbf{x}(t) = e^{At}\\mathbf{x}_0\\) holds for every constant-coefficient system, regardless of whether \\(A\\) is diagonalizable.</li>
    <li><strong>Nonhomogeneous systems.</strong> Variation of parameters takes the elegant form \\(\\mathbf{x}(t) = e^{At}\\mathbf{x}_0 + \\int_0^t e^{A(t-s)}\\mathbf{g}(s)\\,ds\\), which parallels the scalar formula exactly.</li>
    <li><strong>Theory.</strong> \\(e^{At}\\) is the flow map of the vector field \\(A\\mathbf{x}\\): it transports every initial condition simultaneously and preserves the group structure \\(e^{A(t+s)} = e^{At}e^{As}\\).</li>
</ol>

<h3>Recap: What the Eigenvector Method Does</h3>

<p>If \\(A\\) has eigenvalues \\(\\lambda_1, \\lambda_2\\) with eigenvectors \\(\\mathbf{v}_1, \\mathbf{v}_2\\), then the general solution is</p>

\\[
\\mathbf{x}(t) = c_1 e^{\\lambda_1 t}\\mathbf{v}_1 + c_2 e^{\\lambda_2 t}\\mathbf{v}_2.
\\]

<p>The matrix exponential compresses this into \\(\\mathbf{x}(t) = e^{At}\\mathbf{x}_0\\), where \\(e^{At}\\) is a single \\(2 \\times 2\\) matrix-valued function of \\(t\\). Computing \\(e^{At}\\) is the task of this chapter.</p>

<div class="env-block remark">
    <div class="env-title">Notation</div>
    <div class="env-body">
        <p>We write \\(e^{At}\\) or \\(\\exp(At)\\) interchangeably. The argument is the matrix \\(At\\) (scalar \\(t\\) times the matrix \\(A\\)), not \\(A\\) times \\(e^t\\). The output is an \\(n \\times n\\) matrix.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-matrix-exp-series"></div>
`,
            visualizations: [
                {
                    id: 'viz-matrix-exp-series',
                    title: 'Partial Sums of \\(e^{At} = I + At + \\frac{A^2t^2}{2!} + \\cdots\\)',
                    description: 'Watch the partial sums of the matrix exponential series converge to the true \\(e^{At}\\) for a 2×2 matrix. Drag the slider to add terms; the heatmap shows entry magnitudes.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 360, originX: 0, originY: 0, scale: 1 });

                        // A = [[0.5, 1], [-0.8, 0.3]]
                        var A = [[0.5, 1.0], [-0.8, 0.3]];
                        var nTerms = 1;
                        var tVal = 1.2;

                        VizEngine.createSlider(controls, 'Terms (N)', 1, 15, nTerms, 1, function(v) {
                            nTerms = Math.round(v); draw();
                        });
                        VizEngine.createSlider(controls, 't', 0.1, 3.0, tVal, 0.1, function(v) {
                            tVal = v; draw();
                        });

                        // Multiply two 2x2 matrices
                        function matMul(M1, M2) {
                            return [
                                [M1[0][0]*M2[0][0]+M1[0][1]*M2[1][0], M1[0][0]*M2[0][1]+M1[0][1]*M2[1][1]],
                                [M1[1][0]*M2[0][0]+M1[1][1]*M2[1][0], M1[1][0]*M2[0][1]+M1[1][1]*M2[1][1]]
                            ];
                        }
                        // Scale matrix by scalar
                        function matScale(M, s) {
                            return [[M[0][0]*s, M[0][1]*s], [M[1][0]*s, M[1][1]*s]];
                        }
                        // Add two matrices
                        function matAdd(M1, M2) {
                            return [
                                [M1[0][0]+M2[0][0], M1[0][1]+M2[0][1]],
                                [M1[1][0]+M2[1][0], M1[1][1]+M2[1][1]]
                            ];
                        }
                        // Identity
                        function eye() { return [[1,0],[0,1]]; }

                        // Partial sum: sum_{k=0}^{N} (At)^k / k!
                        function partialSum(N, t) {
                            var result = [[0,0],[0,0]];
                            var Apow = eye(); // (At)^0 = I
                            var fact = 1;
                            for (var k = 0; k <= N; k++) {
                                if (k > 0) {
                                    Apow = matMul(Apow, matScale(A, t));
                                    fact *= k;
                                }
                                result = matAdd(result, matScale(Apow, 1/fact));
                            }
                            return result;
                        }

                        // True e^{At} using Cayley-Hamilton for 2x2
                        // char poly: lambda^2 - tr*lambda + det = 0
                        // e^{At} = alpha(t)*I + beta(t)*A  where
                        // alpha = (lambda2*e^{l1*t} - lambda1*e^{l2*t})/(lambda2-lambda1)
                        // beta  = (e^{l1*t} - e^{l2*t})/(lambda1-lambda2)
                        function trueExpAt(t) {
                            var tr2 = A[0][0]+A[1][1];
                            var det2 = A[0][0]*A[1][1]-A[0][1]*A[1][0];
                            var disc = tr2*tr2 - 4*det2;
                            if (disc >= 0) {
                                var sq = Math.sqrt(disc);
                                var l1 = (tr2+sq)/2, l2 = (tr2-sq)/2;
                                var e1 = Math.exp(l1*t), e2 = Math.exp(l2*t);
                                if (Math.abs(l1-l2) < 1e-8) {
                                    // Repeated eigenvalue
                                    var a2 = (1 + l1*t*-1+1)*e1; // fallback to series
                                    return partialSum(20, t);
                                }
                                var alpha = (l2*e1 - l1*e2)/(l2-l1);
                                var beta  = (e1 - e2)/(l1-l2);
                                return matAdd(matScale(eye(), alpha), matScale(A, beta));
                            } else {
                                // Complex eigenvalues: use series
                                return partialSum(20, t);
                            }
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;

                            viz.screenText('Partial Sum S_N(t) vs. True e^{At}', W/2, 22, viz.colors.white, 15);

                            var partial = partialSum(nTerms - 1, tVal);
                            var truth   = trueExpAt(tVal);

                            // Draw two 2x2 matrices side by side as coloured cells
                            var cellW = 80, cellH = 60, gap = 80;
                            var startX = W/2 - cellW - gap/2;

                            function drawMatrix(M, label, cx, topY, color) {
                                // Border box
                                ctx.strokeStyle = color;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(cx, topY, 2*cellW, 2*cellH);

                                // Entries
                                for (var r = 0; r < 2; r++) {
                                    for (var c2 = 0; c2 < 2; c2++) {
                                        var val = M[r][c2];
                                        // Background shade by magnitude
                                        var intensity = Math.min(1, Math.abs(val)/3);
                                        ctx.fillStyle = 'rgba(88,166,255,' + (intensity*0.35) + ')';
                                        ctx.fillRect(cx + c2*cellW, topY + r*cellH, cellW, cellH);
                                        // Cell border
                                        ctx.strokeStyle = '#2a2a4a';
                                        ctx.lineWidth = 1;
                                        ctx.strokeRect(cx + c2*cellW, topY + r*cellH, cellW, cellH);
                                        // Value
                                        ctx.fillStyle = viz.colors.white;
                                        ctx.font = '14px -apple-system,monospace';
                                        ctx.textAlign = 'center';
                                        ctx.textBaseline = 'middle';
                                        ctx.fillText(val.toFixed(4), cx + c2*cellW + cellW/2, topY + r*cellH + cellH/2);
                                    }
                                }
                                // Label above
                                ctx.fillStyle = color;
                                ctx.font = 'bold 13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(label, cx + cellW, topY - 14);
                            }

                            var matTop = 80;
                            drawMatrix(partial, 'S_' + nTerms + '(t), t=' + tVal.toFixed(1), startX - cellW, matTop, viz.colors.blue);
                            drawMatrix(truth,   'True e^{At}', startX + gap + cellW, matTop, viz.colors.teal);

                            // Error display
                            var err = 0;
                            for (var r = 0; r < 2; r++) for (var c2 = 0; c2 < 2; c2++) err += Math.pow(partial[r][c2]-truth[r][c2],2);
                            err = Math.sqrt(err);

                            ctx.fillStyle = err < 0.001 ? viz.colors.green : viz.colors.orange;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Frobenius error: ' + err.toExponential(3), W/2, matTop + 2*cellH + 30);

                            // Series formula reminder
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('S_N = I + At + (At)^2/2! + ... + (At)^N/N!', W/2, H - 30);

                            // Convergence bar
                            var barY = matTop + 2*cellH + 55;
                            var barW = W - 120;
                            ctx.fillStyle = '#1a1a40';
                            ctx.fillRect(60, barY, barW, 14);
                            var frac = Math.max(0, Math.min(1, 1 - err / (err + 1)));
                            ctx.fillStyle = err < 0.01 ? viz.colors.green : viz.colors.blue;
                            ctx.fillRect(60, barY, barW * frac, 14);
                            ctx.strokeStyle = '#4a4a7a'; ctx.lineWidth = 1;
                            ctx.strokeRect(60, barY, barW, 14);
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px sans-serif'; ctx.textAlign = 'left';
                            ctx.fillText('Convergence', 60, barY - 4);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the scalar case \\(n=1\\), what does \\(e^{At}\\) reduce to? Verify it satisfies \\(\\frac{d}{dt}e^{At} = A e^{At}\\).',
                    hint: 'When \\(A = [a]\\) is a \\(1\\times 1\\) matrix, \\(e^{At} = [e^{at}]\\). Differentiate and compare.',
                    solution: '\\(e^{At} = e^{at}\\) in the scalar case. Differentiating: \\(\\frac{d}{dt}e^{at} = a e^{at} = A e^{At}\\). The matrix definition is a direct generalization.'
                },
                {
                    question: 'Write the first four terms of the power series for \\(e^{At}\\) explicitly, labeling each term as the \\(k=0,1,2,3\\) contribution.',
                    hint: 'The series is \\(\\sum_{k=0}^\\infty \\frac{(At)^k}{k!}\\). The \\(k=0\\) term is \\(I\\).',
                    solution: '\\(e^{At} = I + At + \\frac{A^2t^2}{2!} + \\frac{A^3t^3}{3!} + \\cdots\\). The \\(k=0\\) term is the identity \\(I\\); \\(k=1\\) gives \\(At\\); \\(k=2\\) gives \\(\\frac{1}{2}A^2t^2\\); \\(k=3\\) gives \\(\\frac{1}{6}A^3t^3\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Definition of e^{At}
        // ================================================================
        {
            id: 'sec-definition',
            title: 'Definition of e^{At}',
            content: `
<h2>Definition of \\(e^{At}\\)</h2>

<div class="env-block definition">
    <div class="env-title">Definition 14.1 (Matrix Exponential)</div>
    <div class="env-body">
        <p>For an \\(n \\times n\\) matrix \\(A\\) and scalar \\(t\\), define</p>
        \\[
        e^{At} = \\sum_{k=0}^{\\infty} \\frac{(At)^k}{k!} = I + At + \\frac{A^2 t^2}{2!} + \\frac{A^3 t^3}{3!} + \\cdots.
        \\]
        <p>This series converges absolutely for every \\(A\\) and every \\(t \\in \\mathbb{R}\\) (or \\(\\mathbb{C}\\)).</p>
    </div>
</div>

<p>The convergence follows because the matrix norm satisfies \\(\\|A^k\\| \\le \\|A\\|^k\\), so</p>
\\[
\\sum_{k=0}^\\infty \\frac{\\|A\\|^k |t|^k}{k!} = e^{\\|A\\||t|} < \\infty.
\\]

<h3>Key Algebraic Properties</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 14.1 (Properties of \\(e^{At}\\))</div>
    <div class="env-body">
        <ol>
            <li>\\(e^{A \\cdot 0} = I\\).</li>
            <li>\\(\\displaystyle\\frac{d}{dt} e^{At} = A e^{At} = e^{At} A\\).</li>
            <li>\\(e^{A(t+s)} = e^{At} e^{As}\\) for all \\(t, s\\).</li>
            <li>\\(\\left(e^{At}\\right)^{-1} = e^{-At}\\).</li>
            <li>If \\(AB = BA\\), then \\(e^{(A+B)t} = e^{At}e^{Bt}\\).</li>
        </ol>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        <p><strong>Property 2.</strong> Differentiate the series term-by-term (justified by uniform convergence):</p>
        \\[
        \\frac{d}{dt}\\sum_{k=0}^\\infty \\frac{A^k t^k}{k!} = \\sum_{k=1}^\\infty \\frac{A^k t^{k-1}}{(k-1)!} = A\\sum_{j=0}^\\infty \\frac{A^j t^j}{j!} = Ae^{At}.
        \\]
        <p>Since \\(A\\) commutes with \\(e^{At}\\) (both are power series in \\(A\\)), we also have \\(e^{At}A\\).</p>
        <p><strong>Property 3</strong> follows from the Cauchy product of absolutely convergent series combined with the binomial theorem (valid because \\(At\\) and \\(As\\) commute).</p>
        <p><strong>Property 5</strong> requires \\(AB=BA\\). The product rule \\(e^{(A+B)t}=e^{At}e^{Bt}\\) fails when \\(A\\) and \\(B\\) do not commute; the Baker-Campbell-Hausdorff formula handles the general case.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Diagonal Matrix</div>
    <div class="env-body">
        <p>If \\(D = \\operatorname{diag}(\\lambda_1, \\lambda_2)\\), then \\(D^k = \\operatorname{diag}(\\lambda_1^k, \\lambda_2^k)\\), so</p>
        \\[
        e^{Dt} = \\operatorname{diag}\\!\\left(e^{\\lambda_1 t},\\, e^{\\lambda_2 t}\\right).
        \\]
        <p>This is the core of the diagonalization method in Section 3.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Nilpotent Matrix</div>
    <div class="env-body">
        <p>A matrix \\(N\\) is <em>nilpotent</em> if \\(N^m = 0\\) for some \\(m\\). Then the series terminates:</p>
        \\[
        e^{Nt} = I + Nt + \\frac{N^2 t^2}{2!} + \\cdots + \\frac{N^{m-1}t^{m-1}}{(m-1)!}.
        \\]
        <p>For a \\(2\\times 2\\) strictly upper-triangular matrix \\(N = \\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\), we have \\(N^2=0\\), so \\(e^{Nt} = I + Nt = \\begin{pmatrix}1&t\\\\0&1\\end{pmatrix}\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Warning: Non-Commutativity</div>
    <div class="env-body">
        <p>In general, \\(e^{A+B} \\neq e^A e^B\\) when \\(AB \\neq BA\\). For example, take \\(A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\) and \\(B=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}\\). Then \\(e^{A+B} \\neq e^A e^B\\).</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Verify Property 1: show that \\(e^{A \\cdot 0} = I\\) directly from the power series.',
                    hint: 'Substitute \\(t=0\\): the \\(k=0\\) term is \\(I\\) and all \\(k\\ge1\\) terms contain \\(t^k=0\\).',
                    solution: '\\(e^{A \\cdot 0} = \\sum_{k=0}^\\infty \\frac{A^k \\cdot 0^k}{k!} = I + 0 + 0 + \\cdots = I\\). (Note: \\(0^0 = 1\\) by convention for the \\(k=0\\) term.)'
                },
                {
                    question: 'Let \\(N = \\begin{pmatrix}0&1&0\\\\0&0&1\\\\0&0&0\\end{pmatrix}\\). Compute \\(e^{Nt}\\) using the fact that \\(N^3 = 0\\).',
                    hint: 'Compute \\(N^2\\) explicitly, verify \\(N^3 = 0\\), then truncate the series at \\(k=2\\).',
                    solution: '\\(N^2 = \\begin{pmatrix}0&0&1\\\\0&0&0\\\\0&0&0\\end{pmatrix}\\), \\(N^3 = 0\\). So \\(e^{Nt} = I + Nt + \\frac{N^2 t^2}{2} = \\begin{pmatrix}1&t&t^2/2\\\\0&1&t\\\\0&0&1\\end{pmatrix}\\).'
                },
                {
                    question: 'Show that \\(\\left(e^{At}\\right)^{-1} = e^{-At}\\) using Property 3.',
                    hint: 'Use Property 3 with \\(s = -t\\).',
                    solution: 'Setting \\(s = -t\\) in Property 3: \\(e^{At}e^{-At} = e^{A(t + (-t))} = e^{A \\cdot 0} = I\\). So \\(e^{-At}\\) is the left inverse. By the same argument with \\(s = t\\), it is also the right inverse.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Computing e^{At}
        // ================================================================
        {
            id: 'sec-computation',
            title: 'Computing e^{At}',
            content: `
<h2>Computing \\(e^{At}\\)</h2>

<p>The power series definition is not a practical computational tool for anything beyond diagonal or nilpotent matrices. Three systematic methods cover all 2×2 and most higher-dimensional cases encountered in ODE courses.</p>

<h3>Method 1: Diagonalization</h3>

<p>Suppose \\(A = PDP^{-1}\\) where \\(D = \\operatorname{diag}(\\lambda_1, \\ldots, \\lambda_n)\\). Then \\(A^k = PD^kP^{-1}\\), so</p>
\\[
e^{At} = P e^{Dt} P^{-1} = P\\,\\operatorname{diag}\\!\\left(e^{\\lambda_1 t}, \\ldots, e^{\\lambda_n t}\\right)P^{-1}.
\\]

<div class="env-block example">
    <div class="env-title">Example</div>
    <div class="env-body">
        <p>\\(A = \\begin{pmatrix}1&2\\\\0&3\\end{pmatrix}\\). Eigenvalues: \\(\\lambda_1 = 1\\), \\(\\lambda_2 = 3\\). Eigenvectors: \\(\\mathbf{v}_1 = \\begin{pmatrix}1\\\\0\\end{pmatrix}\\), \\(\\mathbf{v}_2 = \\begin{pmatrix}1\\\\1\\end{pmatrix}\\).</p>
        <p>So \\(P = \\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}\\), \\(P^{-1} = \\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}\\), and</p>
        \\[
        e^{At} = \\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}\\begin{pmatrix}e^t&0\\\\0&e^{3t}\\end{pmatrix}\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix} = \\begin{pmatrix}e^t & e^{3t}-e^t\\\\0&e^{3t}\\end{pmatrix}.
        \\]
    </div>
</div>

<h3>Method 2: Cayley-Hamilton (2×2 Shortcut)</h3>

<p>For a \\(2 \\times 2\\) matrix with eigenvalues \\(\\lambda_1 \\neq \\lambda_2\\), the Cayley-Hamilton theorem implies that \\(e^{At}\\) is a linear combination of \\(I\\) and \\(A\\):</p>
\\[
e^{At} = \\alpha(t)\\, I + \\beta(t)\\, A,
\\]
where \\(\\alpha(t)\\) and \\(\\beta(t)\\) are determined by requiring the formula to hold on eigenvalues:
\\[
e^{\\lambda_1 t} = \\alpha + \\beta \\lambda_1, \\qquad e^{\\lambda_2 t} = \\alpha + \\beta \\lambda_2.
\\]
Solving: \\(\\beta = \\dfrac{e^{\\lambda_1 t} - e^{\\lambda_2 t}}{\\lambda_1 - \\lambda_2}\\), \\(\\alpha = e^{\\lambda_1 t} - \\beta \\lambda_1\\).

<div class="env-block example">
    <div class="env-title">Example: Cayley-Hamilton for 2×2</div>
    <div class="env-body">
        <p>\\(A = \\begin{pmatrix}0&1\\\\-2&-3\\end{pmatrix}\\). Characteristic polynomial: \\(\\lambda^2 + 3\\lambda + 2 = (\\lambda+1)(\\lambda+2)\\), so \\(\\lambda_1 = -1\\), \\(\\lambda_2 = -2\\).</p>
        <p>\\(\\beta = \\dfrac{e^{-t} - e^{-2t}}{-1 - (-2)} = e^{-t} - e^{-2t}\\).</p>
        <p>\\(\\alpha = e^{-t} - (-1)(e^{-t}-e^{-2t}) = 2e^{-t} - e^{-2t}\\cdot 0 \\) — wait, more carefully: \\(\\alpha = e^{-t} + (e^{-t}-e^{-2t}) = 2e^{-t} - e^{-2t}\\).</p>
        <p>Therefore \\(e^{At} = (2e^{-t}-e^{-2t})I + (e^{-t}-e^{-2t})A\\).</p>
    </div>
</div>

<h3>Method 3: Jordan Form</h3>

<p>For a repeated eigenvalue \\(\\lambda\\) with Jordan block \\(J = \\lambda I + N\\) (where \\(N\\) is nilpotent), we use \\(e^{Jt} = e^{\\lambda t} e^{Nt}\\):</p>
\\[
e^{Jt} = e^{\\lambda t}\\begin{pmatrix}1 & t \\\\ 0 & 1\\end{pmatrix} \\quad \\text{(2\\times2 case)}.
\\]
<p>Then \\(e^{At} = P e^{Jt} P^{-1}\\) where \\(J\\) is the Jordan normal form of \\(A\\).</p>

<div class="viz-placeholder" data-viz="viz-diagonalization"></div>
<div class="viz-placeholder" data-viz="viz-cayley-hamilton"></div>
`,
            visualizations: [
                {
                    id: 'viz-diagonalization',
                    title: 'Diagonalization: \\(e^{At} = P e^{Dt} P^{-1}\\)',
                    description: 'Visualize each step of the diagonalization computation. Adjust the matrix entries and see how eigenvalues, eigenvectors, and the final \\(e^{At}\\) change.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 400, originX: 0, originY: 0, scale: 1 });

                        // A = [[a,b],[c,d]]
                        var aVal=1, bVal=1, cVal=0, dVal=2;

                        VizEngine.createSlider(controls, 'a₁₁', -3, 3, aVal, 0.5, function(v){ aVal=v; draw(); });
                        VizEngine.createSlider(controls, 'a₁₂', -3, 3, bVal, 0.5, function(v){ bVal=v; draw(); });
                        VizEngine.createSlider(controls, 'a₂₂', -3, 3, dVal, 0.5, function(v){ dVal=v; draw(); });
                        var tSlider = VizEngine.createSlider(controls, 't', 0, 2, 0.8, 0.05, function(v){ draw(); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;
                            var t = parseFloat(tSlider.value);
                            var A = [[aVal, bVal],[cVal, dVal]];

                            var tr2 = A[0][0]+A[1][1];
                            var det2 = A[0][0]*A[1][1]-A[0][1]*A[1][0];
                            var disc = tr2*tr2 - 4*det2;

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';

                            if (disc < 0) {
                                viz.screenText('Complex eigenvalues — use Jordan/Schur form', W/2, H/2, viz.colors.orange, 14);
                                viz.screenText('tr = ' + tr2.toFixed(2) + ', det = ' + det2.toFixed(2) + ', disc = ' + disc.toFixed(2), W/2, H/2+30, viz.colors.text, 12);
                                return;
                            }

                            var sq = Math.sqrt(Math.max(0, disc));
                            var l1 = (tr2+sq)/2, l2 = (tr2-sq)/2;

                            // Eigenvectors
                            function eigvec(lam) {
                                var a2 = A[0][0]-lam, b2 = A[0][1];
                                if (Math.abs(b2) > 1e-8) return VizEngine.normalize([1, -a2/b2]);
                                if (Math.abs(a2) > 1e-8) return VizEngine.normalize([-b2/a2, 1]);
                                return [1, 0];
                            }
                            var v1 = eigvec(l1), v2 = eigvec(l2);
                            var detP = v1[0]*v2[1] - v1[1]*v2[0];

                            // e^{At} via diagonalization
                            var e1 = Math.exp(l1*t), e2 = Math.exp(l2*t);

                            // Steps diagram
                            var stepY = [50, 140, 230, 320];
                            var labels = [
                                'A = [[' + A[0][0].toFixed(1) + ', ' + A[0][1].toFixed(1) + '],[' + A[1][0].toFixed(1) + ', ' + A[1][1].toFixed(1) + ']]',
                                '\u03bb\u2081 = ' + l1.toFixed(3) + ',  \u03bb\u2082 = ' + l2.toFixed(3),
                                'e^{Dt} = diag(e^{\u03bb\u2081t}, e^{\u03bb\u2082t}) = diag(' + e1.toFixed(3) + ', ' + e2.toFixed(3) + ')',
                                'e^{At} = P e^{Dt} P\u207B\u00B9'
                            ];
                            var stepColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green];

                            for (var s = 0; s < 4; s++) {
                                ctx.fillStyle = stepColors[s];
                                ctx.font = (s===3?'bold ':'') + '13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(labels[s], W/2, stepY[s]);
                                if (s < 3) {
                                    ctx.fillStyle = '#3a3a6a';
                                    ctx.fillText('\u25bc', W/2, stepY[s]+18);
                                }
                            }

                            // Final matrix entries
                            if (Math.abs(detP) > 1e-6) {
                                // P = [[v1[0], v2[0]],[v1[1], v2[1]]]
                                // P^{-1} = 1/detP * [[v2[1], -v2[0]],[-v1[1], v1[0]]]
                                var invP = [[v2[1]/detP, -v2[0]/detP],[-v1[1]/detP, v1[0]/detP]];
                                // e^{Dt}
                                var eDt = [[e1,0],[0,e2]];
                                // P * e^{Dt}
                                function mm(M1,M2){
                                    return [[M1[0][0]*M2[0][0]+M1[0][1]*M2[1][0], M1[0][0]*M2[0][1]+M1[0][1]*M2[1][1]],
                                            [M1[1][0]*M2[0][0]+M1[1][1]*M2[1][0], M1[1][0]*M2[0][1]+M1[1][1]*M2[1][1]]];
                                }
                                var P = [[v1[0],v2[0]],[v1[1],v2[1]]];
                                var result = mm(mm(P, eDt), invP);

                                ctx.fillStyle = viz.colors.green;
                                ctx.font = '12px -apple-system,monospace';
                                ctx.textAlign = 'center';
                                var ry = stepY[3] + 22;
                                ctx.fillText(
                                    '[[' + result[0][0].toFixed(4) + ', ' + result[0][1].toFixed(4) + '], [' + result[1][0].toFixed(4) + ', ' + result[1][1].toFixed(4) + ']]',
                                    W/2, ry
                                );
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.fillText('v\u2081 = (' + v1[0].toFixed(3) + ', ' + v1[1].toFixed(3) + '),  v\u2082 = (' + v2[0].toFixed(3) + ', ' + v2[1].toFixed(3) + ')', W/2, ry + 20);
                            } else {
                                ctx.fillStyle = viz.colors.orange;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('Degenerate: eigenvectors parallel — need Jordan form', W/2, stepY[3]+22);
                            }
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-cayley-hamilton',
                    title: 'Cayley-Hamilton: \\(e^{At} = \\alpha(t)I + \\beta(t)A\\)',
                    description: 'For a 2×2 matrix with real distinct eigenvalues, e^{At} lies in the span of I and A. Watch \\(\\alpha(t)\\) and \\(\\beta(t)\\) evolve as t increases.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 340, originX: 60, originY: 170, scale: 55 });

                        var l1 = -0.3, l2 = -1.2;
                        VizEngine.createSlider(controls, '\u03bb\u2081', -2.5, -0.1, l1, 0.1, function(v){ l1=v; draw(); });
                        VizEngine.createSlider(controls, '\u03bb\u2082', -2.5, -0.1, l2, 0.1, function(v){ l2=v; draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            var tMax = 4;
                            // alpha(t) = (l2*e^{l1*t} - l1*e^{l2*t}) / (l2 - l1)
                            // beta(t)  = (e^{l1*t} - e^{l2*t}) / (l1 - l2)
                            if (Math.abs(l1-l2) < 0.05) {
                                viz.screenText('Eigenvalues too close — use repeated-root formulas', viz.width/2, 20, viz.colors.orange, 12);
                                return;
                            }

                            viz.drawFunction(function(t){
                                return (l2*Math.exp(l1*t) - l1*Math.exp(l2*t))/(l2-l1);
                            }, 0, tMax, viz.colors.blue, 2.5);

                            viz.drawFunction(function(t){
                                return (Math.exp(l1*t) - Math.exp(l2*t))/(l1-l2);
                            }, 0, tMax, viz.colors.orange, 2.5);

                            // Also draw e^{l1*t} and e^{l2*t} for reference
                            viz.drawFunction(function(t){ return Math.exp(l1*t); }, 0, tMax, viz.colors.teal, 1.5, 200);
                            viz.drawFunction(function(t){ return Math.exp(l2*t); }, 0, tMax, viz.colors.purple, 1.5, 200);

                            // Labels
                            var ctx = viz.ctx;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            var lx = viz.width - 150;
                            ctx.fillStyle = viz.colors.blue;  ctx.fillText('\u03b1(t)', lx, 40);
                            ctx.fillStyle = viz.colors.orange; ctx.fillText('\u03b2(t)', lx, 56);
                            ctx.fillStyle = viz.colors.teal;   ctx.fillText('e^{\u03bb\u2081t}', lx, 72);
                            ctx.fillStyle = viz.colors.purple; ctx.fillText('e^{\u03bb\u2082t}', lx, 88);

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('e^{At} = \u03b1(t)I + \u03b2(t)A,  \u03bb\u2081=' + l1.toFixed(1) + ', \u03bb\u2082=' + l2.toFixed(1), viz.width/2, viz.height - 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute \\(e^{At}\\) for \\(A = \\begin{pmatrix}2&0\\\\0&-1\\end{pmatrix}\\) using the diagonal formula.',
                    hint: 'Diagonal matrices exponentiate entry-by-entry.',
                    solution: '\\(e^{At} = \\begin{pmatrix}e^{2t}&0\\\\0&e^{-t}\\end{pmatrix}\\). For diagonal \\(D\\), \\(e^{Dt} = \\operatorname{diag}(e^{d_{11}t}, e^{d_{22}t})\\) because all off-diagonal powers vanish.'
                },
                {
                    question: 'Use the Cayley-Hamilton formula to compute \\(e^{At}\\) for \\(A = \\begin{pmatrix}0&1\\\\-6&-5\\end{pmatrix}\\). Eigenvalues are \\(-2\\) and \\(-3\\).',
                    hint: 'Find \\(\\beta = (e^{\\lambda_1 t}-e^{\\lambda_2 t})/(\\lambda_1-\\lambda_2)\\) and \\(\\alpha = e^{\\lambda_1 t} - \\beta\\lambda_1\\).',
                    solution: '\\(\\lambda_1=-2,\\lambda_2=-3\\). \\(\\beta = (e^{-2t}-e^{-3t})/((-2)-(-3)) = e^{-2t}-e^{-3t}\\). \\(\\alpha = e^{-2t} - (-2)(e^{-2t}-e^{-3t}) = 3e^{-2t}-2e^{-3t}\\). So \\(e^{At} = (3e^{-2t}-2e^{-3t})I + (e^{-2t}-e^{-3t})A\\).'
                },
                {
                    question: 'Compute \\(e^{At}\\) for the Jordan block \\(A = \\begin{pmatrix}\\lambda & 1\\\\0&\\lambda\\end{pmatrix}\\).',
                    hint: 'Write \\(A = \\lambda I + N\\) where \\(N\\) is nilpotent. Use \\(e^{At} = e^{\\lambda t}e^{Nt}\\) since \\(\\lambda I\\) and \\(N\\) commute.',
                    solution: '\\(N = \\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\), \\(N^2=0\\), \\(e^{Nt}=I+Nt\\). Since \\(\\lambda I\\) commutes with everything: \\(e^{At} = e^{\\lambda t}(I+Nt) = e^{\\lambda t}\\begin{pmatrix}1&t\\\\0&1\\end{pmatrix}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Fundamental Matrix
        // ================================================================
        {
            id: 'sec-fundamental',
            title: 'Fundamental Matrix',
            content: `
<h2>The Fundamental Matrix \\(\\Phi(t) = e^{At}\\)</h2>

<p>Recall from Chapter 12: a <em>fundamental matrix</em> \\(\\Phi(t)\\) for \\(\\mathbf{x}' = A\\mathbf{x}\\) is any \\(n\\times n\\) matrix-valued function whose columns are \\(n\\) linearly independent solutions and which satisfies \\(\\Phi' = A\\Phi\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 14.2 (\\(e^{At}\\) is the Principal Fundamental Matrix)</div>
    <div class="env-body">
        <p>The matrix exponential \\(e^{At}\\) is a fundamental matrix for \\(\\mathbf{x}' = A\\mathbf{x}\\) satisfying the initial condition \\(\\Phi(0) = I\\). The unique solution to the IVP</p>
        \\[
        \\mathbf{x}' = A\\mathbf{x}, \\quad \\mathbf{x}(0) = \\mathbf{x}_0,
        \\]
        <p>is</p>
        \\[
        \\mathbf{x}(t) = e^{At}\\mathbf{x}_0.
        \\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(\\Phi(t) = e^{At}\\). By Property 2 of Theorem 14.1, \\(\\Phi'(t) = Ae^{At} = A\\Phi(t)\\), so each column of \\(\\Phi\\) satisfies \\(\\mathbf{x}' = A\\mathbf{x}\\). At \\(t=0\\), \\(\\Phi(0) = I\\), so the columns are the standard basis vectors. Since \\(\\det(I) = 1 \\neq 0\\), they are linearly independent — hence \\(\\Phi\\) is a fundamental matrix. The function \\(\\mathbf{x}(t) = e^{At}\\mathbf{x}_0 = \\Phi(t)\\mathbf{x}_0\\) satisfies the ODE and \\(\\mathbf{x}(0) = \\mathbf{x}_0\\). Uniqueness follows from Theorem 3.1 (Picard-Lindelof).</p>
    </div>
</div>

<h3>Geometric Interpretation: Columns as Solution Curves</h3>

<p>The \\(j\\)-th column of \\(e^{At}\\) is the solution starting at the \\(j\\)-th standard basis vector \\(\\mathbf{e}_j\\). So \\(e^{At}\\) packages \\(n\\) independent solution curves into one matrix. Any solution is a linear combination of these columns, weighted by the initial condition.</p>

<p>Equivalently: \\(e^{At}\\mathbf{x}_0 = x_{0,1}\\cdot\\text{col}_1(e^{At}) + x_{0,2}\\cdot\\text{col}_2(e^{At}) + \\cdots\\)</p>

<div class="env-block remark">
    <div class="env-title">Relation to Other Fundamental Matrices</div>
    <div class="env-body">
        <p>If \\(\\Psi(t)\\) is any fundamental matrix, then \\(\\Psi(t) = e^{At}\\Psi(0)\\). The principal fundamental matrix \\(e^{At}\\) is the unique one with \\(\\Psi(0) = I\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-fundamental-matrix"></div>
`,
            visualizations: [
                {
                    id: 'viz-fundamental-matrix',
                    title: 'Columns of \\(e^{At}\\) as Independent Solution Curves',
                    description: 'The two columns of e^{At} are the solution curves starting at e₁=(1,0) and e₂=(0,1). Together they span all solutions. Animate t to watch them evolve.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 420, originX: 280, originY: 210, scale: 55 });

                        var A = [[-0.2, -1.0],[1.0, -0.2]];
                        var animating = false;
                        var tCur = 0;
                        var animId = null;

                        var tSlider = VizEngine.createSlider(controls, 't', 0, 6, 0, 0.05, function(v){
                            tCur = v; draw();
                        });
                        var btnPlay = VizEngine.createButton(controls, 'Play', function(){
                            if (animating) { animating=false; btnPlay.textContent='Play'; if(animId) cancelAnimationFrame(animId); }
                            else { animating=true; btnPlay.textContent='Pause'; animate(); }
                        });

                        function matExpAt(t) {
                            // e^{At} for A with complex eigenvalues: use series (20 terms)
                            var eye = [[1,0],[0,1]];
                            var result = [[0,0],[0,0]];
                            var Apow = [[1,0],[0,1]]; // A^0
                            var fact = 1;
                            function mm2(M1,M2){
                                return [[M1[0][0]*M2[0][0]+M1[0][1]*M2[1][0], M1[0][0]*M2[0][1]+M1[0][1]*M2[1][1]],
                                        [M1[1][0]*M2[0][0]+M1[1][1]*M2[1][0], M1[1][0]*M2[0][1]+M1[1][1]*M2[1][1]]];
                            }
                            for (var k = 0; k <= 20; k++) {
                                if (k > 0) { Apow = mm2(Apow, [[A[0][0]*t, A[0][1]*t],[A[1][0]*t, A[1][1]*t]]); fact *= k; }
                                result[0][0] += Apow[0][0]/fact;
                                result[0][1] += Apow[0][1]/fact;
                                result[1][0] += Apow[1][0]/fact;
                                result[1][1] += Apow[1][1]/fact;
                            }
                            return result;
                        }

                        // Trail for col1 and col2
                        function draw() {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            // Draw trails
                            var steps = 200;
                            var tEnd = tCur;
                            var ctx = viz.ctx;

                            // Col1 trail
                            ctx.beginPath();
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            for (var i = 0; i <= steps; i++) {
                                var ti = tEnd * i / steps;
                                var M = matExpAt(ti);
                                var x = M[0][0], y = M[1][0]; // first col
                                var sc = viz.toScreen(x, y);
                                i === 0 ? ctx.moveTo(sc[0],sc[1]) : ctx.lineTo(sc[0],sc[1]);
                            }
                            ctx.stroke();

                            // Col2 trail
                            ctx.beginPath();
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            for (var j = 0; j <= steps; j++) {
                                var tj = tEnd * j / steps;
                                var M2 = matExpAt(tj);
                                var x2 = M2[0][1], y2 = M2[1][1];
                                var sc2 = viz.toScreen(x2, y2);
                                j === 0 ? ctx.moveTo(sc2[0],sc2[1]) : ctx.lineTo(sc2[0],sc2[1]);
                            }
                            ctx.stroke();

                            // Current positions
                            var Mt = matExpAt(tCur);
                            viz.drawPoint(Mt[0][0], Mt[1][0], viz.colors.blue, 'col\u2081', 7);
                            viz.drawPoint(Mt[0][1], Mt[1][1], viz.colors.orange, 'col\u2082', 7);

                            // Origin mark
                            viz.drawPoint(1, 0, viz.colors.blue+'80', 'e\u2081', 4);
                            viz.drawPoint(0, 1, viz.colors.orange+'80', 'e\u2082', 4);

                            // Info
                            var ry = viz.height - 30;
                            ctx.fillStyle = viz.colors.text; ctx.font = '12px sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('col\u2081(t) = e^{At}e\u2081,  col\u2082(t) = e^{At}e\u2082,   t = ' + tCur.toFixed(2), viz.width/2, ry);
                        }

                        function animate() {
                            if (!animating) return;
                            tCur += 0.02;
                            if (tCur > 6) tCur = 0;
                            tSlider.value = tCur;
                            draw();
                            animId = requestAnimationFrame(animate);
                        }

                        draw();
                        // Return object with stopAnimation
                        return {
                            stopAnimation: function(){ animating=false; if(animId) cancelAnimationFrame(animId); }
                        };
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(A = \\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}\\), compute \\(e^{At}\\) and verify that its columns satisfy \\(\\mathbf{x}' = A\\mathbf{x}\\).',
                    hint: 'The eigenvalues of \\(A\\) are \\(\\pm i\\). The Cayley-Hamilton formula with complex eigenvalues gives \\(e^{At} = \\cos(t)I + \\sin(t)A\\).',
                    solution: '\\(e^{At} = \\begin{pmatrix}\\cos t & \\sin t \\\\ -\\sin t & \\cos t\\end{pmatrix}\\). Column 1: \\((\\cos t, -\\sin t)^T\\); differentiating gives \\((-\\sin t, -\\cos t)^T = A(\\cos t, -\\sin t)^T\\). Column 2 similarly. Both satisfy the system.'
                },
                {
                    question: 'Explain why \\(\\det(e^{At}) = e^{(\\operatorname{tr} A)t}\\). What does this imply about whether \\(e^{At}\\) is ever singular?',
                    hint: 'Use the identity \\(\\det(e^M) = e^{\\operatorname{tr} M}\\), which follows from the Jordan form.',
                    solution: 'Since \\(\\operatorname{tr}(At) = t\\cdot\\operatorname{tr}(A)\\), the Jacobi formula gives \\(\\det(e^{At}) = e^{\\operatorname{tr}(At)} = e^{(\\operatorname{tr} A)t}\\). Because the real exponential is never zero, \\(\\det(e^{At}) \\neq 0\\) for all \\(t\\). So \\(e^{At}\\) is invertible for all \\(t\\) — confirming that \\(e^{-At}\\) is the inverse.'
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
<h2>Nonhomogeneous Systems: Variation of Parameters</h2>

<p>Consider the nonhomogeneous system</p>
\\[
\\mathbf{x}' = A\\mathbf{x} + \\mathbf{g}(t), \\quad \\mathbf{x}(0) = \\mathbf{x}_0.
\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 14.3 (Variation of Parameters Formula)</div>
    <div class="env-body">
        <p>The unique solution is</p>
        \\[
        \\mathbf{x}(t) = e^{At}\\mathbf{x}_0 + \\int_0^t e^{A(t-s)}\\mathbf{g}(s)\\,ds.
        \\]
        <p>This is the direct matrix generalization of the scalar formula \\(x(t) = e^{at}x_0 + \\int_0^t e^{a(t-s)}g(s)\\,ds\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof by Variation of Parameters</div>
    <div class="env-body">
        <p>Seek a solution of the form \\(\\mathbf{x}(t) = e^{At}\\mathbf{u}(t)\\) for an unknown \\(\\mathbf{u}(t)\\). Substituting:</p>
        \\[
        \\mathbf{x}' = Ae^{At}\\mathbf{u} + e^{At}\\mathbf{u}' = A\\mathbf{x} + \\mathbf{g},
        \\]
        so \\(e^{At}\\mathbf{u}' = \\mathbf{g}(t)\\), hence \\(\\mathbf{u}' = e^{-At}\\mathbf{g}(t)\\). Integrating:
        \\[
        \\mathbf{u}(t) = \\mathbf{x}_0 + \\int_0^t e^{-As}\\mathbf{g}(s)\\,ds.
        \\]
        Therefore \\(\\mathbf{x}(t) = e^{At}\\mathbf{x}_0 + \\int_0^t e^{At}e^{-As}\\mathbf{g}(s)\\,ds = e^{At}\\mathbf{x}_0 + \\int_0^t e^{A(t-s)}\\mathbf{g}(s)\\,ds\\).
    </div>
</div>

<h3>Interpretation: Convolution with the Impulse Response</h3>

<p>The kernel \\(e^{A(t-s)}\\) is the <em>impulse response matrix</em>: it propagates the forcing \\(\\mathbf{g}(s)\\) applied at time \\(s\\) forward to time \\(t\\). The integral sums all these contributions.</p>

<div class="env-block example">
    <div class="env-title">Example</div>
    <div class="env-body">
        <p>Solve \\(\\mathbf{x}' = \\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}\\mathbf{x} + \\begin{pmatrix}0\\\\1\\end{pmatrix}\\), \\(\\mathbf{x}(0) = \\mathbf{0}\\).</p>
        <p>Here \\(e^{At} = \\begin{pmatrix}\\cos t&\\sin t\\\\-\\sin t&\\cos t\\end{pmatrix}\\) and \\(\\mathbf{g}(s) = (0, 1)^T\\). The convolution integral gives</p>
        \\[
        \\mathbf{x}(t) = \\int_0^t \\begin{pmatrix}\\cos(t-s)&\\sin(t-s)\\\\-\\sin(t-s)&\\cos(t-s)\\end{pmatrix}\\begin{pmatrix}0\\\\1\\end{pmatrix}ds = \\int_0^t \\begin{pmatrix}\\sin(t-s)\\\\\\cos(t-s)\\end{pmatrix}ds = \\begin{pmatrix}1-\\cos t\\\\ \\sin t\\end{pmatrix}.
        \\]
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-nonhomogeneous-construction"></div>
`,
            visualizations: [
                {
                    id: 'viz-nonhomogeneous-construction',
                    title: 'Convolution \\(\\int_0^t e^{A(t-s)}\\mathbf{g}(s)\\,ds\\): Building the Particular Solution',
                    description: 'At each time s, the forcing g(s) is propagated forward by e^{A(t-s)} to contribute to x(t). The slider shows how the integral accumulates from s=0 to s=t.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 380, originX: 280, originY: 190, scale: 50 });

                        // A = [[0,1],[-1,0]], g = [0,1]^T
                        var tFinal = 2.0;
                        var tSlider = VizEngine.createSlider(controls, 't', 0.1, 5.0, tFinal, 0.1, function(v){
                            tFinal = v; draw();
                        });

                        function eAt_rotation(t) {
                            return [[Math.cos(t), Math.sin(t)],[-Math.sin(t), Math.cos(t)]];
                        }

                        function matVec2(M, v) {
                            return [M[0][0]*v[0]+M[0][1]*v[1], M[1][0]*v[0]+M[1][1]*v[1]];
                        }

                        // Numerical integral: sum of e^{A(t-s)} g(s) ds
                        function particularSolution(t) {
                            var g = [0, 1];
                            var N = 200;
                            var sum = [0, 0];
                            for (var k = 0; k < N; k++) {
                                var s = t * k / N;
                                var ds = t / N;
                                var M = eAt_rotation(t - s);
                                var contrib = matVec2(M, g);
                                sum[0] += contrib[0] * ds;
                                sum[1] += contrib[1] * ds;
                            }
                            return sum;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            // Draw the accumulating particular solution curve from 0 to tFinal
                            var ctx = viz.ctx;
                            var steps = 150;
                            ctx.beginPath();
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2.5;
                            for (var i = 0; i <= steps; i++) {
                                var ti = tFinal * i / steps;
                                var xp = particularSolution(ti);
                                var sc = viz.toScreen(xp[0], xp[1]);
                                i === 0 ? ctx.moveTo(sc[0], sc[1]) : ctx.lineTo(sc[0], sc[1]);
                            }
                            ctx.stroke();

                            // Mark current x_p(t)
                            var xpT = particularSolution(tFinal);
                            viz.drawPoint(xpT[0], xpT[1], viz.colors.teal, 'x_p(t)', 7);

                            // Show a few individual contributions at sample s values
                            var nArrows = 5;
                            for (var j = 1; j <= nArrows; j++) {
                                var sj = tFinal * j / (nArrows+1);
                                var M = eAt_rotation(tFinal - sj);
                                var g = [0, 1];
                                var delta = matVec2(M, [g[0]*0.15, g[1]*0.15]); // scaled arrow
                                var base = particularSolution(sj);
                                ctx.globalAlpha = 0.5;
                                viz.drawVector(base[0], base[1], base[0]+delta[0], base[1]+delta[1], viz.colors.orange, null, 1.5);
                                ctx.globalAlpha = 1.0;
                            }

                            // Info text
                            ctx.fillStyle = viz.colors.text; ctx.font = '12px sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('x_p(t) = \u222b\u2080\u1d57 e^{A(t-s)} g(s) ds,   t=' + tFinal.toFixed(2), viz.width/2, viz.height - 16);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('Arrows: scaled contributions e^{A(t-s)}g(s)\u0394s', viz.width/2, viz.height - 2);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use the variation of parameters formula to solve \\(\\mathbf{x}' = \\begin{pmatrix}1&0\\\\0&2\\end{pmatrix}\\mathbf{x} + \\begin{pmatrix}e^t\\\\0\\end{pmatrix}\\), \\(\\mathbf{x}(0) = \\begin{pmatrix}0\\\\1\\end{pmatrix}\\).',
                    hint: 'The matrix is diagonal: \\(e^{At} = \\operatorname{diag}(e^t, e^{2t})\\). Compute \\(e^{A(t-s)}\\mathbf{g}(s)\\) and integrate.',
                    solution: '\\(e^{At} = \\operatorname{diag}(e^t, e^{2t})\\). Homogeneous part: \\(e^{At}\\mathbf{x}_0 = (0, e^{2t})^T\\). Particular: \\(\\int_0^t e^{A(t-s)}(e^s, 0)^T ds = \\int_0^t (e^{t-s}e^s, 0)^T ds = (te^t, 0)^T\\). Total: \\(\\mathbf{x}(t) = (te^t, e^{2t})^T\\).'
                },
                {
                    question: 'Show directly that \\(\\mathbf{x}(t) = e^{At}\\mathbf{x}_0 + \\int_0^t e^{A(t-s)}\\mathbf{g}(s)\\,ds\\) satisfies the initial condition \\(\\mathbf{x}(0) = \\mathbf{x}_0\\).',
                    hint: 'Evaluate at \\(t=0\\): the first term gives \\(e^{A\\cdot 0}\\mathbf{x}_0 = I\\mathbf{x}_0\\); the integral from 0 to 0 is 0.',
                    solution: 'At \\(t=0\\): \\(\\mathbf{x}(0) = e^{A\\cdot 0}\\mathbf{x}_0 + \\int_0^0 e^{A(0-s)}\\mathbf{g}(s)\\,ds = I\\mathbf{x}_0 + \\mathbf{0} = \\mathbf{x}_0\\). \\(\\checkmark\\)'
                },
                {
                    question: 'Give a physical interpretation of the kernel \\(e^{A(t-s)}\\mathbf{g}(s)\\) in the variation of parameters formula. Why does it depend on \\(t - s\\) rather than \\(t\\) and \\(s\\) separately?',
                    hint: 'Think of \\(\\mathbf{g}(s)\\,ds\\) as an impulse applied at time \\(s\\). How does the system respond to that impulse at a later time \\(t\\)?',
                    solution: '\\(\\mathbf{g}(s)\\,ds\\) is an instantaneous kick applied at time \\(s\\). The system then evolves freely under \\(A\\) for duration \\(t - s\\), contributing \\(e^{A(t-s)}\\mathbf{g}(s)\\,ds\\) at time \\(t\\). Dependence on \\(t-s\\) reflects time-translation invariance: a constant-coefficient system behaves the same regardless of when the impulse is applied; only the elapsed time since the impulse matters.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge',
            content: `
<h2>Bridge: From Matrix Exponentials to Nonlinear Dynamics</h2>

<p>The matrix exponential closes the loop on linear systems. Let us consolidate what \\(e^{At}\\) accomplishes and preview what lies ahead.</p>

<h3>What e^{At} Achieves</h3>

<table style="width:100%;border-collapse:collapse;margin:1em 0;">
<thead>
<tr style="border-bottom:1px solid #30363d;">
<th style="text-align:left;padding:8px;color:#8b949e;">Problem</th>
<th style="text-align:left;padding:8px;color:#8b949e;">Solution</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #1a1a40;">
<td style="padding:8px;">\\(\\mathbf{x}' = A\\mathbf{x},\\ \\mathbf{x}(0)=\\mathbf{x}_0\\)</td>
<td style="padding:8px;">\\(\\mathbf{x}(t) = e^{At}\\mathbf{x}_0\\)</td>
</tr>
<tr style="border-bottom:1px solid #1a1a40;">
<td style="padding:8px;">\\(\\mathbf{x}' = A\\mathbf{x}+\\mathbf{g}(t),\\ \\mathbf{x}(0)=\\mathbf{x}_0\\)</td>
<td style="padding:8px;">\\(\\mathbf{x}(t) = e^{At}\\mathbf{x}_0 + \\int_0^t e^{A(t-s)}\\mathbf{g}(s)\\,ds\\)</td>
</tr>
<tr style="border-bottom:1px solid #1a1a40;">
<td style="padding:8px;">Fundamental matrix with \\(\\Phi(0) = I\\)</td>
<td style="padding:8px;">\\(\\Phi(t) = e^{At}\\)</td>
</tr>
<tr>
<td style="padding:8px;">Flow map of \\(\\mathbf{x}' = A\\mathbf{x}\\)</td>
<td style="padding:8px;">\\(\\varphi_t(\\mathbf{x}_0) = e^{At}\\mathbf{x}_0\\)</td>
</tr>
</tbody>
</table>

<h3>The Flow Perspective</h3>

<p>We can think of \\(e^{At}\\) as a <em>flow</em>: it simultaneously moves every point of \\(\\mathbb{R}^n\\) along the vector field \\(A\\mathbf{x}\\). For linear systems this flow is particularly clean: it is a one-parameter group of linear maps satisfying \\(\\varphi_0 = \\text{id}\\) and \\(\\varphi_{t+s} = \\varphi_t \\circ \\varphi_s\\).</p>

<div class="viz-placeholder" data-viz="viz-flow-map"></div>

<h3>Stability via Eigenvalues</h3>

<p>The long-time behavior of \\(e^{At}\\mathbf{x}_0\\) depends on the eigenvalues of \\(A\\):</p>

<ul>
    <li><strong>All \\(\\operatorname{Re}(\\lambda_j) < 0\\):</strong> \\(e^{At} \\to 0\\) as \\(t \\to \\infty\\) — asymptotically stable.</li>
    <li><strong>Some \\(\\operatorname{Re}(\\lambda_j) > 0\\):</strong> \\(\\|e^{At}\\| \\to \\infty\\) — unstable.</li>
    <li><strong>All \\(\\operatorname{Re}(\\lambda_j) \\le 0\\) with purely imaginary eigenvalues simple:</strong> bounded — stable but not asymptotically stable.</li>
</ul>

<h3>Preview: Nonlinear Systems (Chapter 15)</h3>

<p>For a nonlinear system \\(\\mathbf{x}' = \\mathbf{f}(\\mathbf{x})\\), the <em>linearization</em> at an equilibrium \\(\\mathbf{x}^*\\) is \\(\\mathbf{y}' = D\\mathbf{f}(\\mathbf{x}^*)\\mathbf{y}\\). The Jacobian \\(D\\mathbf{f}(\\mathbf{x}^*)\\) plays the role of \\(A\\), and \\(e^{D\\mathbf{f}(\\mathbf{x}^*)t}\\) governs the local behavior near \\(\\mathbf{x}^*\\). The matrix exponential is thus the bridge between linear theory and the analysis of nonlinear flows.</p>

<div class="env-block remark">
    <div class="env-title">Exponential Map in Lie Theory</div>
    <div class="env-body">
        <p>In differential geometry and Lie group theory, the matrix exponential \\(\\exp: \\mathfrak{g} \\to G\\) maps a Lie algebra (the tangent space at the identity) to the Lie group itself. For \\(G = GL_n(\\mathbb{R})\\), this is exactly \\(A \\mapsto e^A\\). Linear ODE theory is therefore a first encounter with ideas that generalize far beyond calculus.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-flow-map',
                    title: '\\(e^{At}\\) as a Flow: Every Initial Point Moves Simultaneously',
                    description: 'A grid of initial conditions all flow simultaneously under x\'=Ax. Each point traces the curve e^{At}x₀. Toggle Play to animate.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 420, originX: 280, originY: 210, scale: 60 });

                        // Choose A with spiral sink: eigenvalues -0.15 ± 0.9i
                        var a11 = -0.15, a12 = -0.9, a21 = 0.9, a22 = -0.15;

                        var tCur = 0;
                        var animating = false;
                        var animId = null;

                        var tSlider = VizEngine.createSlider(controls, 't', 0, 8, 0, 0.05, function(v){
                            tCur = v; draw();
                        });
                        var btnPlay = VizEngine.createButton(controls, 'Play', function(){
                            if (animating){ animating=false; btnPlay.textContent='Play'; if(animId) cancelAnimationFrame(animId); }
                            else { animating=true; btnPlay.textContent='Pause'; animate(); }
                        });

                        // Closed form for e^{At} with complex eigenvalues λ = μ ± iω
                        // μ = (a11+a22)/2, ω² = -(λ1-λ2)²/4 = -((a11-a22)²/4 + a12*a21)
                        function eAt(t) {
                            var tr2 = a11+a22;
                            var det2 = a11*a22-a12*a21;
                            var mu = tr2/2;
                            var disc = tr2*tr2-4*det2;
                            if (disc < 0) {
                                var omega = Math.sqrt(-disc)/2;
                                var emu = Math.exp(mu*t);
                                var ct = Math.cos(omega*t), st = Math.sin(omega*t);
                                // e^{At} = e^{mu*t}[(cos(wt)I + sin(wt)/w * (A - mu*I)]
                                var B11 = a11-mu, B12 = a12, B21 = a21, B22 = a22-mu;
                                return [
                                    [emu*(ct + B11*st/omega), emu*(B12*st/omega)],
                                    [emu*(B21*st/omega), emu*(ct + B22*st/omega)]
                                ];
                            } else {
                                // Real eigenvalues - use series fallback
                                var result = [[0,0],[0,0]];
                                var Apow = [[1,0],[0,1]];
                                var fact = 1;
                                for (var k2 = 0; k2 <= 20; k2++) {
                                    if (k2 > 0) {
                                        var prev = [[Apow[0][0],Apow[0][1]],[Apow[1][0],Apow[1][1]]];
                                        Apow = [[prev[0][0]*(a11*t)+prev[0][1]*(a21*t), prev[0][0]*(a12*t)+prev[0][1]*(a22*t)],
                                                [prev[1][0]*(a11*t)+prev[1][1]*(a21*t), prev[1][0]*(a12*t)+prev[1][1]*(a22*t)]];
                                        fact *= k2;
                                    }
                                    result[0][0]+=Apow[0][0]/fact; result[0][1]+=Apow[0][1]/fact;
                                    result[1][0]+=Apow[1][0]/fact; result[1][1]+=Apow[1][1]/fact;
                                }
                                return result;
                            }
                        }

                        function applyEAt(t, x0, y0) {
                            var M = eAt(t);
                            return [M[0][0]*x0+M[0][1]*y0, M[1][0]*x0+M[1][1]*y0];
                        }

                        // Grid of initial conditions
                        var grid = [];
                        for (var gi = -2; gi <= 2; gi++) {
                            for (var gj = -2; gj <= 2; gj++) {
                                grid.push([gi*0.9, gj*0.9]);
                            }
                        }
                        var gridColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.green];

                        function draw() {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            var ctx = viz.ctx;

                            // Draw trails
                            for (var p = 0; p < grid.length; p++) {
                                var x0 = grid[p][0], y0 = grid[p][1];
                                var col = gridColors[p % gridColors.length];
                                ctx.beginPath();
                                ctx.strokeStyle = col + '55'; ctx.lineWidth = 1;
                                var steps = 80;
                                for (var si = 0; si <= steps; si++) {
                                    var ti = tCur * si / steps;
                                    var pos = applyEAt(ti, x0, y0);
                                    var sc = viz.toScreen(pos[0], pos[1]);
                                    si===0 ? ctx.moveTo(sc[0],sc[1]) : ctx.lineTo(sc[0],sc[1]);
                                }
                                ctx.stroke();
                                // Current position dot
                                var posT = applyEAt(tCur, x0, y0);
                                viz.drawPoint(posT[0], posT[1], col, null, 4);
                            }

                            ctx.fillStyle = viz.colors.text; ctx.font = '12px sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('Flow \u03c6_t(x\u2080) = e^{At}x\u2080,   t = ' + tCur.toFixed(2), viz.width/2, viz.height - 14);
                        }

                        function animate() {
                            if (!animating) return;
                            tCur += 0.025;
                            if (tCur > 8) tCur = 0;
                            tSlider.value = tCur;
                            draw();
                            animId = requestAnimationFrame(animate);
                        }

                        draw();
                        return {
                            stopAnimation: function(){ animating=false; if(animId) cancelAnimationFrame(animId); }
                        };
                    }
                }
            ],
            exercises: [
                {
                    question: 'The one-parameter group property says \\(e^{A(t+s)} = e^{At}e^{As}\\). Verify this for \\(A = \\begin{pmatrix}1&0\\\\0&2\\end{pmatrix}\\) by computing both sides explicitly.',
                    hint: 'Compute \\(e^{A(t+s)}\\) as a diagonal matrix; compute \\(e^{At}e^{As}\\) by multiplying two diagonal matrices.',
                    solution: '\\(e^{A(t+s)} = \\operatorname{diag}(e^{t+s}, e^{2(t+s)})\\). On the other side: \\(e^{At}e^{As} = \\operatorname{diag}(e^t, e^{2t})\\cdot\\operatorname{diag}(e^s, e^{2s}) = \\operatorname{diag}(e^{t+s}, e^{2(t+s)})\\). Both sides agree. \\(\\checkmark\\)'
                },
                {
                    question: 'If all eigenvalues of \\(A\\) have negative real parts, show that \\(\\|e^{At}\\mathbf{x}_0\\| \\to 0\\) as \\(t \\to \\infty\\) for any \\(\\mathbf{x}_0\\).',
                    hint: 'Each component of \\(e^{At}\\mathbf{x}_0\\) is a linear combination of terms of the form \\(t^k e^{\\lambda_j t}\\). If \\(\\operatorname{Re}(\\lambda_j) < 0\\), these all decay.',
                    solution: 'In the Jordan form, each entry of \\(e^{Jt}\\) is a polynomial in \\(t\\) times \\(e^{\\lambda_j t}\\). Since polynomial growth is dominated by the exponential: \\(t^k e^{\\lambda_j t} \\to 0\\) when \\(\\operatorname{Re}(\\lambda_j) < 0\\). So every entry of \\(e^{At}\\) decays to zero, and \\(\\|e^{At}\\mathbf{x}_0\\| \\le \\|e^{At}\\|\\|\\mathbf{x}_0\\| \\to 0\\).'
                },
                {
                    question: '(Connecting chapters) Suppose \\(A\\) has purely imaginary eigenvalues \\(\\pm i\\omega\\). Describe the shape of the trajectories of \\(\\mathbf{x}(t) = e^{At}\\mathbf{x}_0\\) in the phase plane, and relate this to what you learned about centers in Chapter 13.',
                    hint: '\\(e^{At}\\) involves \\(\\cos(\\omega t)\\) and \\(\\sin(\\omega t)\\): the solution oscillates. What geometric shape do oscillating solutions trace?',
                    solution: 'Purely imaginary eigenvalues give \\(e^{At}\\) with entries involving \\(\\cos(\\omega t)\\) and \\(\\sin(\\omega t)\\). The solutions are periodic with period \\(2\\pi/\\omega\\) and trace closed ellipses (or circles if \\(A\\) is a pure rotation). This is the center equilibrium of Chapter 13: orbits neither spiral in nor out, and the origin is stable but not asymptotically stable.'
                }
            ]
        }
    ]
});
