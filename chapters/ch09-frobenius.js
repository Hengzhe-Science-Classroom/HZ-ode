window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch09',
    number: 9,
    title: 'Singular Points & Frobenius Method',
    subtitle: 'Solving at singular points: Bessel, Legendre, and beyond',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why Singular Points Matter</h2>

<div class="env-block intuition">
    <div class="env-title">A Puzzle to Start</div>
    <div class="env-body">
        <p>Consider the simple ODE \\(x y'' + y' = 0\\). At \\(x = 1\\) everything is smooth; power series \\(y = \\sum a_n (x-1)^n\\) converges readily. But try expanding around \\(x = 0\\): the coefficient of \\(y''\\) <em>vanishes</em> there. The standard power-series algorithm collapses, and yet solutions do exist. One turns out to be \\(y_1 = 1\\) and \\(y_2 = \\ln x\\) — a logarithm that no ordinary power series can capture.</p>
        <p>Singular points are precisely where the most interesting behavior lives: wave diffraction, heat conduction in spheres, vibrations of circular membranes. This chapter develops the systematic tool — the <strong>Frobenius method</strong> — that handles them.</p>
    </div>
</div>

<p>Recall the standard form of a second-order linear ODE:</p>
\\[y'' + P(x)\\,y' + Q(x)\\,y = 0.\\]
<p>If \\(P\\) and \\(Q\\) are analytic (have convergent power series) at \\(x_0\\), then \\(x_0\\) is an <strong>ordinary point</strong>, and the power-series method of Chapter 8 delivers two linearly independent analytic solutions. The interesting complications arise when \\(P\\) or \\(Q\\) fails to be analytic at \\(x_0\\).</p>

<h3>Physical Motivation: Boundary Value Problems on Discs and Spheres</h3>

<p>Separating variables in Laplace's equation in polar coordinates produces the ODE</p>
\\[r^2 R'' + r R' - n^2 R = 0\\]
<p>near \\(r = 0\\). The coefficient of \\(R''\\) vanishes at \\(r = 0\\), yet we need a solution valid all the way to the origin. Frobenius's method resolves this. The solutions — powers of \\(r\\) — are regular at the origin when \\(n\\) is an integer.</p>

<p>Separating Laplace's equation in spherical coordinates gives <strong>Legendre's equation</strong>, and the wave equation in cylindrical coordinates gives <strong>Bessel's equation</strong>. Both have singular points, both are solved by the Frobenius method, and their solutions form the backbone of mathematical physics.</p>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>Georg Frobenius (1849–1917) published his extension of the power-series method in 1873, building on earlier work of Euler and Fuchs. Friedrich Bessel (1784–1846) introduced his functions while studying planetary perturbations. Adrien-Marie Legendre (1752–1833) encountered his polynomials in gravitational potential theory. These three strands — Frobenius's general machinery, Bessel's cylindrical functions, and Legendre's spherical polynomials — together constitute the classical special-function theory taught in every physics and engineering curriculum.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-singular-classification"></div>
`,
            visualizations: [
                {
                    id: 'viz-singular-classification',
                    title: 'Classify the Singular Points of an ODE',
                    description: 'Choose an ODE from the list, then click on a candidate singular point to see whether it is ordinary, regular singular, or irregular singular. The classification depends on the limits of (x - x\u2080)P(x) and (x - x\u2080)\u00b2Q(x).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 360, originX: 0, originY: 0, scale: 1 });
                        var ctx = viz.ctx;

                        var odes = [
                            {
                                label: "Bessel: x\u00b2y'' + xy' + (x\u00b2-n\u00b2)y = 0",
                                P: function(x) { return 1/x; },
                                Q: function(x) { return 1 - 0.25/(x*x); },
                                candidates: [{ x: 0, label: 'x = 0' }],
                                classify: function(c) {
                                    if (c.x === 0) return { type: 'Regular Singular', reason: '(x-0)P(x)=1 \u2192 finite; (x-0)\u00b2Q(x)=x\u00b2-n\u00b2 \u2192 0. Both limits finite.' };
                                }
                            },
                            {
                                label: "Legendre: (1-x\u00b2)y'' - 2xy' + n(n+1)y = 0",
                                P: function(x) { return -2*x/(1-x*x); },
                                Q: function(x) { return 2/(1-x*x); },
                                candidates: [{ x: 1, label: 'x = 1' }, { x: -1, label: 'x = -1' }],
                                classify: function(c) {
                                    return { type: 'Regular Singular', reason: '(x-x\u2080)P(x) \u2192 finite; (x-x\u2080)\u00b2Q(x) \u2192 0. Both limits finite.' };
                                }
                            },
                            {
                                label: "Euler: x\u00b2y'' + \u03b1xy' + \u03b2y = 0",
                                P: function(x) { return 0.5/x; },
                                Q: function(x) { return 1/(x*x); },
                                candidates: [{ x: 0, label: 'x = 0' }],
                                classify: function(c) {
                                    if (c.x === 0) return { type: 'Regular Singular', reason: '(x-0)P(x)=\u03b1 \u2192 finite; (x-0)\u00b2Q(x)=\u03b2 \u2192 finite.' };
                                }
                            },
                            {
                                label: "Irregular: y'' + y'/x\u00b2 + y/x\u00b3 = 0",
                                P: function(x) { return 1/(x*x); },
                                Q: function(x) { return 1/(x*x*x); },
                                candidates: [{ x: 0, label: 'x = 0' }],
                                classify: function(c) {
                                    if (c.x === 0) return { type: 'Irregular Singular', reason: '(x-0)P(x)=1/x \u2192 \u221e; limit is NOT finite. Frobenius method does not apply directly.' };
                                }
                            }
                        ];

                        var selectedOde = 0;
                        var selectedCandidate = null;
                        var result = null;

                        // Controls: ODE selector
                        var sel = document.createElement('select');
                        sel.style.cssText = 'background:#1a1a40;color:#c9d1d9;border:1px solid #30363d;border-radius:4px;padding:4px 8px;font-size:0.78rem;margin-bottom:4px;width:100%;';
                        odes.forEach(function(o, i) {
                            var opt = document.createElement('option');
                            opt.value = i; opt.textContent = o.label;
                            sel.appendChild(opt);
                        });
                        sel.addEventListener('change', function() {
                            selectedOde = parseInt(sel.value);
                            selectedCandidate = null; result = null;
                            draw();
                        });
                        controls.appendChild(sel);

                        function draw() {
                            viz.clear();
                            var ode = odes[selectedOde];

                            // Title
                            viz.screenText('Standard form: y\'\' + P(x)y\' + Q(x)y = 0', viz.width/2, 24, viz.colors.white, 13);

                            // Classification flowchart
                            var flowY = 70;
                            var boxW = 160, boxH = 40, rx = viz.width/2 - boxW/2;

                            function box(label, bx, by, color) {
                                ctx.fillStyle = color + '33';
                                ctx.strokeStyle = color;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.roundRect(bx, by, boxW, boxH, 6);
                                ctx.fill(); ctx.stroke();
                                ctx.fillStyle = color;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'middle';
                                ctx.fillText(label, bx + boxW/2, by + boxH/2);
                            }

                            function arrow(x1, y1, x2, y2) {
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
                                // arrowhead
                                var ang = Math.atan2(y2-y1, x2-x1);
                                ctx.fillStyle = viz.colors.grid;
                                ctx.beginPath();
                                ctx.moveTo(x2, y2);
                                ctx.lineTo(x2 - 8*Math.cos(ang-0.4), y2 - 8*Math.sin(ang-0.4));
                                ctx.lineTo(x2 - 8*Math.cos(ang+0.4), y2 - 8*Math.sin(ang+0.4));
                                ctx.closePath(); ctx.fill();
                            }

                            box('Candidate point x\u2080', rx, flowY, viz.colors.white);
                            arrow(viz.width/2, flowY+boxH, viz.width/2 - 100, flowY + boxH + 30);
                            arrow(viz.width/2, flowY+boxH, viz.width/2 + 100, flowY + boxH + 30);

                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('P,Q analytic at x\u2080', viz.width/2 - 80, flowY + boxH + 20);
                            ctx.fillText('P or Q not analytic', viz.width/2 + 80, flowY + boxH + 20);

                            box('Ordinary Point', rx - 90, flowY + boxH + 40, viz.colors.green);
                            box('Singular Point', rx + 90, flowY + boxH + 40, viz.colors.orange);

                            // Regular vs irregular
                            arrow(rx + 90 + boxW/2, flowY + 2*boxH + 40, rx + 90 + boxW/2, flowY + 2*boxH + 70);
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('(x-x\u2080)P(x) \u2192 p\u2080, (x-x\u2080)\u00b2Q(x) \u2192 q\u2080 ?', rx + 90 + boxW/2, flowY + 2*boxH + 60);

                            var regX = rx - 20, irrX = rx + 200;
                            box('Regular Singular', regX, flowY + 2*boxH + 80, viz.colors.blue);
                            box('Irregular Singular', irrX, flowY + 2*boxH + 80, viz.colors.red);

                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('Yes', regX + boxW/2, flowY + 2*boxH + 76);
                            ctx.fillText('No', irrX + boxW/2, flowY + 2*boxH + 76);

                            // Candidate points
                            var ptY = flowY + 2*boxH + 160;
                            viz.screenText('Singular candidates for this ODE:', viz.width/2, ptY - 16, viz.colors.text, 11);

                            ode.candidates.forEach(function(c, i) {
                                var btX = viz.width/2 - (ode.candidates.length - 1)*70 + i*140 - 50;
                                var isActive = (selectedCandidate && selectedCandidate.x === c.x);
                                ctx.fillStyle = isActive ? viz.colors.blue + '44' : viz.colors.grid;
                                ctx.strokeStyle = isActive ? viz.colors.blue : viz.colors.axis;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath(); ctx.roundRect(btX, ptY, 100, 30, 5); ctx.fill(); ctx.stroke();
                                ctx.fillStyle = isActive ? viz.colors.blue : viz.colors.white;
                                ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                ctx.fillText(c.label, btX + 50, ptY + 15);
                            });

                            // Result
                            if (result) {
                                var resColor = result.type === 'Regular Singular' ? viz.colors.blue : (result.type === 'Ordinary' ? viz.colors.green : viz.colors.red);
                                viz.screenText('Classification: ' + result.type, viz.width/2, ptY + 52, resColor, 14);
                                ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                // Word-wrap rough
                                var words = result.reason.split(' ');
                                var line = ''; var lineY = ptY + 74;
                                words.forEach(function(w) {
                                    var test = line + (line ? ' ' : '') + w;
                                    if (ctx.measureText(test).width > viz.width - 40) {
                                        ctx.fillText(line, viz.width/2, lineY); lineY += 16; line = w;
                                    } else { line = test; }
                                });
                                if (line) ctx.fillText(line, viz.width/2, lineY);
                            }
                        }

                        // Click detection
                        viz.canvas.addEventListener('click', function(e) {
                            var r = viz.canvas.getBoundingClientRect();
                            var mx = e.clientX - r.left, my = e.clientY - r.top;
                            var ode = odes[selectedOde];
                            var ptY = 70 + 2*40 + 160; // approximate ptY
                            ode.candidates.forEach(function(c, i) {
                                var btX = viz.width/2 - (ode.candidates.length - 1)*70 + i*140 - 50;
                                if (mx >= btX && mx <= btX+100 && my >= ptY && my <= ptY+30) {
                                    selectedCandidate = c;
                                    result = ode.classify(c);
                                    draw();
                                }
                            });
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Classify every finite singular point of \\(x^2(x-1)y\'\' + 3x\\,y\' + y = 0\\).',
                    hint: 'Divide through by \\(x^2(x-1)\\) to get standard form, then examine \\((x-x_0)P\\) and \\((x-x_0)^2 Q\\) at each candidate.',
                    solution: '\\(P(x) = 3/[x(x-1)]\\) and \\(Q(x) = 1/[x^2(x-1)]\\). Candidates: \\(x=0\\) and \\(x=1\\). At \\(x=0\\): \\(xP = 3/(x-1) \\to -3\\) and \\(x^2 Q = 1/(x-1) \\to -1\\), both finite: <strong>regular singular</strong>. At \\(x=1\\): \\((x-1)P = 3/x \\to 3\\) and \\((x-1)^2 Q = (x-1)/x^2 \\to 0\\), both finite: <strong>regular singular</strong>.'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Regular vs Irregular Singular Points
        // ================================================================
        {
            id: 'sec-singular-points',
            title: 'Regular vs Irregular Singular Points',
            content: `
<h2>Regular vs Irregular Singular Points</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Ordinary Point)</div>
    <div class="env-body">
        <p>The point \\(x_0\\) is an <strong>ordinary point</strong> of \\(y'' + P(x)y' + Q(x)y = 0\\) if \\(P\\) and \\(Q\\) are both analytic at \\(x_0\\).</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Singular Point)</div>
    <div class="env-body">
        <p>If \\(P\\) or \\(Q\\) is not analytic at \\(x_0\\), then \\(x_0\\) is a <strong>singular point</strong>. A singular point is called <strong>regular</strong> if both limits</p>
        \\[p_0 = \\lim_{x \\to x_0}(x-x_0)P(x) \\quad\\text{and}\\quad q_0 = \\lim_{x \\to x_0}(x-x_0)^2 Q(x)\\]
        <p>exist and are finite. Otherwise the singular point is <strong>irregular</strong>.</p>
    </div>
</div>

<p>The distinction is not merely taxonomic. At a <em>regular</em> singular point the singularity is "mild enough" that power-like solutions \\(x^r \\sum a_n x^n\\) still exist. At an <em>irregular</em> singular point the behavior is more exotic (exponential or essential singularities), and the Frobenius method does not directly apply.</p>

<h3>The Euler Equation as the Prototype</h3>

<p>The simplest ODE with a regular singular point at \\(x=0\\) is the <strong>Euler (Cauchy-Euler) equation</strong>:</p>
\\[x^2 y'' + \\alpha x\\, y' + \\beta\\, y = 0.\\]
<p>Here \\(P(x) = \\alpha/x\\) and \\(Q(x) = \\beta/x^2\\), so \\(x=0\\) is regular singular with \\(p_0 = \\alpha\\) and \\(q_0 = \\beta\\). The substitution \\(y = x^r\\) yields the indicial equation</p>
\\[r(r-1) + \\alpha r + \\beta = 0,\\]
<p>whose roots \\(r_1, r_2\\) determine the solution forms (see Section 9.3). The Euler equation is the "toy model" that motivates everything that follows.</p>

<div class="env-block example">
    <div class="env-title">Example: Classifying Singular Points</div>
    <div class="env-body">
        <p>For Bessel's equation \\(x^2 y'' + x y' + (x^2 - n^2)y = 0\\), the standard form is</p>
        \\[y'' + \\frac{1}{x}y' + \\frac{x^2 - n^2}{x^2}y = 0.\\]
        <p>At \\(x = 0\\): \\(\\lim_{x\\to 0} x \\cdot \\frac{1}{x} = 1\\) and \\(\\lim_{x\\to 0} x^2 \\cdot \\frac{x^2-n^2}{x^2} = -n^2\\). Both finite, so \\(x=0\\) is a <strong>regular singular point</strong>.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.1 (Fuchs — Existence at Regular Singular Points)</div>
    <div class="env-body">
        <p>If \\(x_0\\) is a regular singular point and \\(p(x) = (x-x_0)P(x)\\), \\(q(x) = (x-x_0)^2 Q(x)\\) are analytic in \\(|x-x_0| < R\\), then there exists at least one solution of the form</p>
        \\[y = (x-x_0)^r \\sum_{n=0}^{\\infty} a_n (x-x_0)^n, \\quad a_0 \\ne 0,\\]
        <p>valid for \\(0 < |x-x_0| < R\\), where \\(r\\) is a root of the indicial equation.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-indicial-roots"></div>
`,
            visualizations: [
                {
                    id: 'viz-indicial-roots',
                    title: 'Indicial Equation: Three Cases',
                    description: 'The roots r\u2081, r\u2082 of the indicial equation r(r-1) + p\u2080r + q\u2080 = 0 determine the solution structure. Drag p\u2080 and q\u2080 to explore the three cases: distinct roots not differing by an integer, repeated root, and roots differing by a positive integer.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 360, originX: 280, originY: 200, scale: 50 });

                        var p0 = 1.0, q0 = -0.75;

                        VizEngine.createSlider(controls, 'p\u2080', -3, 4, p0, 0.1, function(v) { p0 = v; draw(); });
                        VizEngine.createSlider(controls, 'q\u2080', -4, 4, q0, 0.1, function(v) { q0 = v; draw(); });

                        function indicialRoots(p, q) {
                            // r(r-1) + p*r + q = 0 => r^2 + (p-1)*r + q = 0
                            var a = 1, b = p - 1, c = q;
                            var disc = b*b - 4*a*c;
                            return disc;
                        }

                        function getCase(p, q) {
                            var b = p - 1, c = q;
                            var disc = b*b - 4*c;
                            if (disc < 0) return { type: 'complex', disc: disc };
                            var r1 = (-b + Math.sqrt(disc))/2, r2 = (-b - Math.sqrt(disc))/2;
                            var diff = Math.abs(r1 - r2);
                            var isInt = Math.abs(diff - Math.round(diff)) < 1e-6;
                            if (diff < 1e-6) return { type: 'repeated', r1: r1, r2: r2, disc: disc };
                            if (isInt && diff > 0.5) return { type: 'integer-diff', r1: r1, r2: r2, diff: Math.round(diff), disc: disc };
                            return { type: 'distinct', r1: r1, r2: r2, disc: disc };
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var info = getCase(p0, q0);
                            var ctx = viz.ctx;

                            // Draw number line of roots
                            if (info.disc >= 0) {
                                var r1 = info.r1, r2 = info.r2;

                                // Roots on number line (y=0)
                                viz.drawPoint(r1, 0, viz.colors.blue, null, 7);
                                viz.drawPoint(r2, 0, viz.colors.orange, null, 7);

                                var [sx1] = viz.toScreen(r1, 0), [sx2] = viz.toScreen(r2, 0);
                                ctx.fillStyle = viz.colors.blue;
                                ctx.font = 'bold 13px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                                ctx.fillText('r\u2081 = ' + r1.toFixed(2), sx1, viz.toScreen(r1, 0)[1] - 10);
                                ctx.fillStyle = viz.colors.orange;
                                ctx.fillText('r\u2082 = ' + r2.toFixed(2), sx2, viz.toScreen(r2, 0)[1] - 28);

                                if (info.type === 'distinct') {
                                    // draw interval bracket
                                    ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2; ctx.setLineDash([4,3]);
                                    ctx.beginPath();
                                    ctx.moveTo(Math.min(sx1, sx2), viz.toScreen(0,0)[1] + 20);
                                    ctx.lineTo(Math.max(sx1, sx2), viz.toScreen(0,0)[1] + 20);
                                    ctx.stroke(); ctx.setLineDash([]);
                                    ctx.fillStyle = viz.colors.teal; ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'center';
                                    ctx.textBaseline = 'top';
                                    ctx.fillText('\u0394r = ' + Math.abs(r1-r2).toFixed(2), (sx1+sx2)/2, viz.toScreen(0,0)[1] + 24);
                                }
                            }

                            // Info panel
                            var panelY = 20;
                            var caseColor, caseName, caseDesc, soln;
                            if (info.type === 'distinct') {
                                caseColor = viz.colors.green;
                                caseName = 'Case 1: Distinct roots, r\u2081 - r\u2082 \u2209 \u2124';
                                caseDesc = 'Two independent Frobenius series';
                                soln = 'y\u2081 = x^r\u2081\u03a3a\u2099x\u207f,   y\u2082 = x^r\u2082\u03a3b\u2099x\u207f';
                            } else if (info.type === 'integer-diff') {
                                caseColor = viz.colors.orange;
                                caseName = 'Case 3: r\u2081 - r\u2082 = N \u2208 \u2124\u208a';
                                caseDesc = 'Second solution may contain logarithm';
                                soln = 'y\u2082 = cy\u2081 ln x + x^r\u2082\u03a3b\u2099x\u207f   (c may be 0)';
                            } else if (info.type === 'repeated') {
                                caseColor = viz.colors.yellow;
                                caseName = 'Case 2: Repeated root r\u2081 = r\u2082';
                                caseDesc = 'Second solution always contains logarithm';
                                soln = 'y\u2082 = y\u2081 ln x + x^r\u2081\u03a3b\u2099x\u207f';
                            } else {
                                caseColor = viz.colors.red;
                                caseName = 'Complex roots (unusual in practice)';
                                caseDesc = 'Real/imaginary parts give two solutions';
                                soln = '';
                            }

                            ctx.fillStyle = caseColor + '22'; ctx.strokeStyle = caseColor; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.roundRect(10, panelY, viz.width - 20, 60, 6); ctx.fill(); ctx.stroke();
                            ctx.fillStyle = caseColor; ctx.font = 'bold 12px -apple-system,sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText(caseName, 18, panelY + 8);
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText(caseDesc, 18, panelY + 26);
                            ctx.fillStyle = viz.colors.white; ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText(soln, 18, panelY + 42);

                            // Indicial equation displayed
                            viz.screenText(
                                'Indicial: r\u00b2 + (' + (p0-1).toFixed(1) + ')r + ' + q0.toFixed(1) + ' = 0   [from r(r-1) + p\u2080r + q\u2080 = 0, p\u2080=' + p0.toFixed(1) + ', q\u2080=' + q0.toFixed(1) + ']',
                                viz.width/2, viz.height - 18, viz.colors.text, 10
                            );
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that \\(x = 0\\) is a regular singular point of the Legendre equation \\((1-x^2)y\'\'-2xy\'+n(n+1)y=0\\) is NOT correct: the point \\(x = 0\\) is actually ordinary. Prove this, then identify the true singular points and classify them.',
                    hint: 'Rewrite in standard form. At \\(x=0\\), \\(P(0)=-0\\) and \\(Q(0)=n(n+1)\\) are both finite. The singular points are where \\(1-x^2=0\\).',
                    solution: 'Standard form: \\(P=-2x/(1-x^2)\\), \\(Q=n(n+1)/(1-x^2)\\). Both are analytic at \\(x=0\\) (no zero in denominator), so \\(x=0\\) is <strong>ordinary</strong>. Singular points: \\(x=\\pm 1\\). At \\(x=1\\): \\((x-1)P = 2x/(1+x) \\to 1\\) and \\((x-1)^2 Q = n(n+1)(x-1)/(1+x) \\to 0\\). Finite, so <strong>regular singular</strong>. Same at \\(x=-1\\) by symmetry.'
                },
                {
                    question: 'Determine whether \\(x=0\\) is a regular or irregular singular point of \\(x^3 y\'\' + y = 0\\).',
                    hint: 'Standard form has \\(P=0\\) and \\(Q=1/x^3\\). Check \\(\\lim_{x\\to 0} x^2 Q\\).',
                    solution: '\\(P = 0\\), \\(Q = 1/x^3\\). Then \\(x^2 Q = 1/x \\to \\infty\\) as \\(x \\to 0\\). The limit is not finite, so \\(x = 0\\) is an <strong>irregular singular point</strong>. The Frobenius method does not apply, and solutions behave like \\(e^{\\pm 2/(\\sqrt{x})}\\) (essential singularity).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: The Indicial Equation
        // ================================================================
        {
            id: 'sec-indicial',
            title: 'The Indicial Equation',
            content: `
<h2>The Indicial Equation</h2>

<p>The cornerstone of the Frobenius method is the <strong>indicial equation</strong>, which determines the leading-power exponent \\(r\\) of the series solution.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.2 (Indicial Equation at a Regular Singular Point)</div>
    <div class="env-body">
        <p>Assume \\(x_0 = 0\\) is a regular singular point, and write</p>
        \\[x P(x) = p_0 + p_1 x + p_2 x^2 + \\cdots, \\qquad x^2 Q(x) = q_0 + q_1 x + q_2 x^2 + \\cdots.\\]
        <p>Substituting the Frobenius ansatz \\(y = x^r \\sum_{n=0}^\\infty a_n x^n\\) and collecting the coefficient of \\(x^r\\) gives the <strong>indicial equation</strong>:</p>
        \\[I(r) \\equiv r(r-1) + p_0 r + q_0 = 0.\\]
        <p>Its roots \\(r_1 \\geq r_2\\) are called the <strong>exponents of singularity</strong> (or Frobenius exponents).</p>
    </div>
</div>

<h3>Three Cases</h3>

<p>Let \\(r_1, r_2\\) be the indicial roots with \\(\\operatorname{Re}(r_1) \\geq \\operatorname{Re}(r_2)\\). The structure of the general solution depends on the difference \\(r_1 - r_2\\):</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.3 (Frobenius Solution Forms)</div>
    <div class="env-body">
        <p><strong>Case 1: \\(r_1 - r_2 \\notin \\mathbb{Z}\\).</strong> Two independent Frobenius series exist:</p>
        \\[y_1 = x^{r_1}\\sum_{n=0}^\\infty a_n x^n, \\quad y_2 = x^{r_2}\\sum_{n=0}^\\infty b_n x^n, \\quad a_0 = b_0 = 1.\\]
        <p><strong>Case 2: \\(r_1 = r_2\\) (repeated root).</strong> The second solution always contains a logarithm:</p>
        \\[y_2 = y_1 \\ln x + x^{r_1}\\sum_{n=1}^\\infty b_n x^n.\\]
        <p><strong>Case 3: \\(r_1 - r_2 = N \\in \\mathbb{Z}^+\\).</strong> \\(y_1 = x^{r_1}\\sum a_n x^n\\) always works. For \\(y_2\\):</p>
        \\[y_2 = c\\, y_1 \\ln x + x^{r_2}\\sum_{n=0}^\\infty b_n x^n,\\]
        <p>where \\(c\\) may or may not be zero (it is zero for Bessel functions of integer order but non-zero for logarithmic cases like \\(xy\\'\\'+y=0\\)).</p>
    </div>
</div>

<h3>Deriving the Recurrence Relation</h3>

<p>Insert \\(y = x^r \\sum_{n=0}^\\infty a_n x^n\\) into the ODE. The coefficient of \\(x^{r+n}\\) gives the recurrence relation that determines \\(a_n\\) in terms of \\(a_0, \\ldots, a_{n-1}\\). The key step is recognizing that the recurrence always involves the indicial polynomial \\(I(r+n)\\):</p>
\\[I(r+n)\\, a_n = -\\sum_{k=0}^{n-1} a_k \\bigl[(r+k)p_{n-k} + q_{n-k}\\bigr].\\]
<p>For Case 3, when \\(n = N = r_1 - r_2\\) and we use root \\(r_2\\), we get \\(I(r_2 + N) = I(r_1) = 0\\): the coefficient of \\(a_N\\) vanishes and the recurrence may be inconsistent, forcing the logarithmic term.</p>

<div class="env-block example">
    <div class="env-title">Example: \\(2xy'' + y' + y = 0\\)</div>
    <div class="env-body">
        <p>Standard form: \\(P = 1/(2x)\\), \\(Q = 1/(2x)\\). So \\(p_0 = 1/2\\), \\(q_0 = 0\\). Indicial equation: \\(r(r-1) + \\frac{1}{2}r = 0 \\Rightarrow r(r - \\frac{1}{2}) = 0\\). Roots \\(r_1 = 1/2\\), \\(r_2 = 0\\), difference \\(1/2 \\notin \\mathbb{Z}\\): Case 1. Both Frobenius series converge and are independent.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-frobenius-construction"></div>
`,
            visualizations: [
                {
                    id: 'viz-frobenius-construction',
                    title: 'Step-by-Step Frobenius Series Construction',
                    description: 'Watch the Frobenius series y = x^r (a\u2080 + a\u2081x + a\u2082x\u00b2 + ...) being built term-by-term for 2xy\'\' + y\' + y = 0. The partial sums converge to the exact solution. Use the slider to add more terms.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 380, originX: 80, originY: 200, scale: 80 });

                        var nTerms = 4;
                        VizEngine.createSlider(controls, 'Terms', 1, 10, nTerms, 1, function(v) {
                            nTerms = Math.round(v);
                            draw();
                        });

                        // 2xy'' + y' + y = 0, root r=1/2
                        // y = x^{1/2} sum_{n} a_n x^n
                        // Recurrence: a_n = -a_{n-1} / [n(2n+1)]
                        function frobCoeffs(N, r) {
                            var a = [1];
                            for (var n = 1; n <= N; n++) {
                                // For r=1/2: I(1/2+n) = (1/2+n)(1/2+n-1) + 1/2*(1/2+n) = (1/2+n)(1/2+n-1+1/2) = (n+1/2)*n
                                var denom = n * (2*n + 1); // simplified for this ODE
                                a.push(-a[n-1] / denom);
                            }
                            return a;
                        }

                        function evalPartialSum(x, N, r) {
                            if (x <= 0) return 0;
                            var coeffs = frobCoeffs(N, r);
                            var s = 0;
                            for (var n = 0; n <= N; n++) s += coeffs[n] * Math.pow(x, n);
                            return Math.pow(x, r) * s;
                        }

                        // Reference: cos(2*sqrt(x)) / sqrt(x)^{-1/2} ... actually exact sol is C*cos(2sqrt(x)) + D*sin(2sqrt(x)) for r=0 and r=1/2 combined
                        // True sol for r=1/2 branch: x^{1/2} * cos-like from Bessel J_{1/2}
                        function exactSol(x) {
                            if (x <= 0) return 0;
                            return Math.sin(2*Math.sqrt(x)) / Math.sqrt(x) * 0.8411; // normalised J_{1/2} ~ sin(2sqrt(x))/sqrt(x)
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var coeffs = frobCoeffs(nTerms, 0.5);

                            // Draw exact solution
                            viz.drawFunction(exactSol, 0.01, 5, viz.colors.white + '66', 1.5, 300);

                            // Draw Frobenius partial sums progressively
                            var colors = [viz.colors.red, viz.colors.orange, viz.colors.yellow, viz.colors.green, viz.colors.teal, viz.colors.blue, viz.colors.purple, viz.colors.pink];
                            for (var k = 1; k <= nTerms; k++) {
                                (function(kk) {
                                    viz.drawFunction(function(x) {
                                        return evalPartialSum(x, kk-1, 0.5);
                                    }, 0.01, 5, colors[(kk-1) % colors.length], (kk === nTerms ? 2.5 : 1), 300);
                                })(k);
                            }

                            // Term labels on the side
                            var ctx = viz.ctx;
                            var legX = viz.width - 180, legY = 20;
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('y = x^{1/2}(a\u2080 + a\u2081x + ... + a\u2099x\u207f)', legX - 20, legY);
                            for (var n = 0; n < Math.min(nTerms, 6); n++) {
                                ctx.fillStyle = colors[n % colors.length];
                                ctx.fillText('n=' + n + ': a\u2099 = ' + coeffs[n].toFixed(4), legX, legY + 18 + n*16);
                            }
                            if (nTerms > 6) {
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText('... (' + nTerms + ' terms)', legX, legY + 18 + 6*16);
                            }

                            ctx.fillStyle = viz.colors.white + '66';
                            ctx.fillRect(10, 14, 12, 6);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('exact solution', 26, 14);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the indicial equation for \\(x(x-1)y\'\' + (3x-1)y\' + y = 0\\) at \\(x=0\\). What are the exponents of singularity?',
                    hint: 'Write in standard form \\(y\'\'+ P y\'+ Q y =0\\), then compute \\(p_0 = \\lim_{x\\to 0}xP(x)\\) and \\(q_0 = \\lim_{x\\to 0}x^2 Q(x)\\). Then form \\(r(r-1)+p_0 r + q_0=0\\).',
                    solution: 'Standard form: \\(P=(3x-1)/[x(x-1)]\\) and \\(Q=1/[x(x-1)]\\). At \\(x=0\\): \\(p_0 = \\lim x\\cdot(3x-1)/[x(x-1)] = (-1)/(-1) = 1\\) and \\(q_0 = \\lim x^2/[x(x-1)] = 0\\). Indicial equation: \\(r(r-1)+r = r^2 = 0\\). Repeated root \\(r_{1,2}=0\\): Case 2 applies and the second solution will contain \\(\\ln x\\).'
                },
                {
                    question: 'For the ODE \\(x^2 y\'\' + x y\' + (x^2 - 1/4)y = 0\\), find the indicial equation and determine which case (1, 2, or 3) applies.',
                    hint: 'This is Bessel\'s equation with \\(n=1/2\\). Compute \\(p_0, q_0\\) and solve \\(r(r-1)+p_0 r + q_0=0\\).',
                    solution: '\\(P=1/x\\), \\(Q=(x^2-1/4)/x^2\\). So \\(p_0=1\\), \\(q_0=-1/4\\). Indicial: \\(r^2 - 1/4 = 0\\), roots \\(r = \\pm 1/2\\). Difference \\(r_1 - r_2 = 1 \\in \\mathbb{Z}^+\\): Case 3. The larger root \\(r_1=1/2\\) always gives a Frobenius series; the smaller root \\(r_2 = -1/2\\) also gives one (check: \\(c = 0\\) for half-integer Bessel), so two independent series solutions exist without logarithm.'
                },
                {
                    question: 'Compute the first four nonzero terms of the Frobenius series for \\(y_1\\) corresponding to \\(r_1 = 1/2\\) for \\(2xy\'\'+y\'+y=0\\).',
                    hint: 'Substitute \\(y = x^{1/2}\\sum a_n x^n\\), collect terms. For each \\(n\\), the recurrence is \\(a_n = -a_{n-1}/[n(2n+1)]\\) with \\(a_0=1\\).',
                    solution: '\\(a_0=1\\), \\(a_1 = -1/(1\\cdot 3) = -1/3\\), \\(a_2 = -a_1/(2\\cdot 5) = 1/30\\), \\(a_3 = -a_2/(3\\cdot 7) = -1/630\\). So \\(y_1 = x^{1/2}\\left(1 - \\frac{x}{3} + \\frac{x^2}{30} - \\frac{x^3}{630} + \\cdots\\right)\\). This equals \\(\\sqrt{\\pi/2}\\, J_{1/2}(\\sqrt{x}) = \\sin(\\sqrt{x})/\\sqrt[4]{x}\\) (up to normalization).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Frobenius Series
        // ================================================================
        {
            id: 'sec-frobenius',
            title: 'Frobenius Series',
            content: `
<h2>Frobenius Series: The Full Algorithm</h2>

<p>We now assemble the complete method. Without loss of generality take \\(x_0 = 0\\); shift otherwise.</p>

<div class="env-block theorem">
    <div class="env-title">Algorithm 9.1 (Frobenius Method)</div>
    <div class="env-body">
        <ol>
            <li><strong>Standard form.</strong> Write \\(y'' + P(x)y' + Q(x)y = 0\\) and check \\(x=0\\) is regular singular.</li>
            <li><strong>Compute \\(p_0, q_0\\).</strong> Expand \\(xP(x) = p_0 + p_1 x + \\cdots\\) and \\(x^2 Q(x) = q_0 + q_1 x + \\cdots\\).</li>
            <li><strong>Indicial equation.</strong> Solve \\(r^2 + (p_0-1)r + q_0 = 0\\) for roots \\(r_1 \\geq r_2\\).</li>
            <li><strong>First solution.</strong> For \\(r = r_1\\) substitute \\(y = x^{r_1}\\sum_{n=0}^\\infty a_n x^n\\) and derive the recurrence. Always valid.</li>
            <li><strong>Second solution.</strong> Depends on the case (see Theorem 9.3). If \\(r_1 - r_2 \\notin \\mathbb{Z}\\), use \\(r = r_2\\) directly. If Case 2 or 3, use reduction of order or the method of coefficients with logarithmic ansatz.</li>
        </ol>
    </div>
</div>

<h3>Worked Example: Bessel's Equation of Order Zero</h3>

<p>Consider \\(x y'' + y' + x y = 0\\), i.e., Bessel's equation with \\(n=0\\). Standard form: \\(P = 1/x\\), \\(Q = 1\\). So \\(p_0 = 1\\), \\(q_0 = 0\\). Indicial equation: \\(r^2 = 0\\), repeated root \\(r = 0\\). Case 2.</p>

<p><strong>First solution.</strong> Put \\(y = \\sum_{n=0}^\\infty a_n x^n\\). Substituting:</p>
\\[\\sum_{n=1}^\\infty n^2 a_n x^{n-1} + \\sum_{n=0}^\\infty a_n x^{n+1} = 0.\\]
<p>Shifting: \\((n+2)^2 a_{n+2} + a_n = 0\\), so \\(a_{n+2} = -a_n / (n+2)^2\\). With \\(a_0 = 1\\), \\(a_{2m} = \\frac{(-1)^m}{(m!)^2\\, 4^m}\\). This is \\(J_0(x)\\):</p>
\\[J_0(x) = \\sum_{m=0}^\\infty \\frac{(-1)^m}{(m!)^2} \\left(\\frac{x}{2}\\right)^{2m}.\\]

<p><strong>Second solution.</strong> Since the root is repeated, \\(Y_0(x) = J_0(x) \\ln x + \\sum_{n=1}^\\infty b_n x^n\\). Substituting and equating coefficients yields the logarithmic Bessel function \\(Y_0(x)\\) (Neumann function).</p>

<div class="env-block remark">
    <div class="env-title">Convergence</div>
    <div class="env-body">
        <p>For a regular singular point at \\(x_0\\), the Frobenius series converges in \\(0 < |x-x_0| < R\\) where \\(R\\) is the distance from \\(x_0\\) to the nearest other singularity (finite or infinite) of \\(P\\) or \\(Q\\) in the complex plane. For Bessel's and Legendre's equations (singularities at 0 and \\(\\infty\\), or \\(\\pm 1\\) and \\(\\infty\\)), the series converges on the entire relevant domain.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-bessel-functions"></div>
`,
            visualizations: [
                {
                    id: 'viz-bessel-functions',
                    title: 'Bessel Functions J\u2099(x) and Y\u2099(x)',
                    description: 'Bessel functions of the first kind J\u2099(x) (non-singular at x=0) and second kind Y\u2099(x) (singular at x=0). Slide to change the order n. Notice the oscillatory behavior, the zero-crossings, and how Y\u2099(x) \u2192 -\u221e as x \u2192 0.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 360, originX: 40, originY: 200, scale: 32 });

                        var nOrder = 0;
                        var showY = false;

                        VizEngine.createSlider(controls, 'order n', 0, 5, 0, 1, function(v) {
                            nOrder = Math.round(v);
                            draw();
                        });

                        var btn = VizEngine.createButton(controls, 'Toggle Y\u2099(x)', function() {
                            showY = !showY;
                            btn.style.background = showY ? '#3fb9a044' : '#1a1a40';
                            draw();
                        });

                        // Bessel J_n via partial sum of series (good for small x)
                        // J_n(x) = sum_{m=0}^{M} (-1)^m / (m! * Gamma(m+n+1)) * (x/2)^{2m+n}
                        function gamma_int(n) { // for integer n>=0
                            var r = 1; for (var i = 2; i <= n; i++) r *= i; return r;
                        }

                        function besselJ(n, x) {
                            if (x < 0) return (n % 2 === 0) ? besselJ(n, -x) : -besselJ(n, -x);
                            var sum = 0;
                            for (var m = 0; m <= 30; m++) {
                                var term = Math.pow(-1, m) / (gamma_int(m) * gamma_int(m + n)) * Math.pow(x/2, 2*m + n);
                                sum += term;
                                if (Math.abs(term) < 1e-15 * Math.abs(sum)) break;
                            }
                            return sum;
                        }

                        // Y_0 via series and Y_n via recurrence
                        function besselY0(x) {
                            if (x <= 0) return -1e9;
                            var euler_gamma = 0.5772156649;
                            // Y_0 = (2/pi)*[J_0(x)*(ln(x/2) + euler_gamma) + sum_{m=1}^{inf} (-1)^{m+1} H_m / (m!)^2 * (x/2)^{2m}]
                            var harmonic = 0, sum = 0;
                            for (var m = 1; m <= 20; m++) {
                                harmonic += 1/m;
                                sum += Math.pow(-1, m+1) * harmonic / (gamma_int(m)*gamma_int(m)) * Math.pow(x/2, 2*m);
                            }
                            return (2/Math.PI) * (besselJ(0, x) * (Math.log(x/2) + euler_gamma) + sum);
                        }

                        function besselY1(x) {
                            if (x <= 0) return -1e9;
                            return (2/Math.PI)*(besselJ(1,x)*(Math.log(x/2)+0.5772156649) - 1/x - besselJ_deriv_series_Y1(x));
                        }

                        function besselJ_deriv_series_Y1(x) {
                            // Use recurrence Y_{n+1} = (2n/x)*Y_n - Y_{n-1}
                            return 0; // handled by recurrence below
                        }

                        function besselYn(n, x) {
                            if (x <= 0.001) return -1e6;
                            if (n === 0) return besselY0(x);
                            if (n === 1) {
                                // Y_1 standard series
                                var euler_gamma = 0.5772156649;
                                var s = 0;
                                // Y_1 = (2/pi)[J_1*(log(x/2)+gamma) - 1/x - sum...]
                                // Use upward recurrence instead
                                var y0 = besselY0(x);
                                var y1_approx = (2/Math.PI)*(besselJ(1,x)*(Math.log(x/2)+euler_gamma) - 1/x);
                                // add series correction
                                for (var m = 1; m <= 15; m++) {
                                    var hm = 0; for (var k=1; k<=m; k++) hm += 1/k;
                                    var hmm1 = hm - 1/m;
                                    s += Math.pow(-1,m) * (hm + hmm1) / (gamma_int(m)*gamma_int(m+1)) * Math.pow(x/2, 2*m+1);
                                }
                                return y1_approx - (2/Math.PI)*s;
                            }
                            // Upward recurrence: Y_{n+1} = (2n/x)*Y_n - Y_{n-1}
                            var yPrev = besselY0(x), yCurr = besselYn(1, x);
                            for (var k = 1; k < n; k++) {
                                var yNext = (2*k/x)*yCurr - yPrev;
                                yPrev = yCurr; yCurr = yNext;
                            }
                            return yCurr;
                        }

                        var jColors = [viz.colors.blue, viz.colors.teal, viz.colors.green, viz.colors.yellow, viz.colors.orange, viz.colors.purple];

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var n = nOrder;
                            var col = jColors[n % jColors.length];

                            viz.drawFunction(function(x) { return besselJ(n, x); }, 0.01, 16, col, 2.5, 500);

                            if (showY) {
                                viz.drawFunction(function(x) { return besselYn(n, x); }, 0.1, 16, viz.colors.red, 2, 500);
                            }

                            var ctx = viz.ctx;
                            // Legend
                            ctx.fillStyle = col; ctx.font = 'bold 13px -apple-system,sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('J\u2099(x), n = ' + n, 50, 12);
                            if (showY) {
                                ctx.fillStyle = viz.colors.red;
                                ctx.fillText('Y\u2099(x), n = ' + n, 50, 30);
                            }

                            // Key values at origin
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            if (n === 0) ctx.fillText('J\u2080(0) = 1', viz.width - 120, 14);
                            else ctx.fillText('J\u2099(0) = 0  (n > 0)', viz.width - 160, 14);

                            // Axis label
                            viz.drawText('x', 7, 0, viz.colors.axis, 13);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify that \\(J_0(x) = \\sum_{m=0}^\\infty \\frac{(-1)^m}{(m!)^2 4^m} x^{2m}\\) satisfies \\(x y\'\' + y\' + x y = 0\\) by direct substitution.',
                    hint: 'Compute \\(J_0\'\\) and \\(J_0\'\'\\) term by term, substitute, and show that all coefficients cancel.',
                    solution: 'Let \\(J_0 = \\sum a_{2m} x^{2m}\\) with \\(a_{2m} = (-1)^m / [(m!)^2 4^m]\\). Then \\(xJ_0\'\' + J_0\' = \\sum_{m=1}^\\infty (2m)^2 a_{2m} x^{2m-1} - \\sum_{m=0}^\\infty \\frac{(2m)^2 - 2m}{1} \\cdots\\). After shift \\(m\\to m-1\\) in the last term, the coefficient of \\(x^{2m-1}\\) is \\((2m)^2 a_{2m} + a_{2(m-1)} = 4m^2 \\cdot \\frac{(-1)^m}{(m!)^2 4^m} + \\frac{(-1)^{m-1}}{((m-1)!)^2 4^{m-1}} = \\frac{(-1)^m}{((m-1)!)^2 4^{m-1}}\\left(\\frac{1}{m^2} - 1\\right) \\cdot m^2 = 0\\). Cancellation confirms \\(J_0\\) satisfies the ODE.'
                },
                {
                    question: 'Find the first three nonzero terms of the Frobenius solution with \\(r = 1\\) for \\(x y\'\' + (1-x)y\' - y = 0\\).',
                    hint: 'Compute \\(p_0 = \\lim_{x\\to 0} xP(x)\\) and form the recurrence from \\(y = x\\sum a_n x^n\\).',
                    solution: '\\(P = (1-x)/x\\), so \\(p_0 = 1\\), \\(q_0 = -1\\). Indicial: \\(r^2 = 0\\)? No: \\(r(r-1)+r-0 = r^2\\) - wait. Actually \\(Q = -1/x\\) so \\(q_0 = -1\\). Indicial: \\(r(r-1)+r-1 = r^2-1=0\\), roots \\(r=\\pm 1\\). For \\(r=1\\): \\(y = x\\sum a_n x^n\\). Substitution gives recurrence \\(a_n = a_{n-1}/(n(n+2))\\). With \\(a_0=1\\): \\(a_1 = 1/3\\), \\(a_2 = 1/24\\). So \\(y_1 = x + x^2/3 + x^3/24 + \\cdots = x e^x / (\\text{normalization})\\). In fact \\(y_1 = x e^x\\) solves this ODE exactly.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Bessel's Equation
        // ================================================================
        {
            id: 'sec-bessel',
            title: "Bessel's Equation",
            content: `
<h2>Bessel's Equation</h2>

<p>Bessel's equation of order \\(\\nu \\geq 0\\) is</p>
\\[x^2 y'' + x y' + (x^2 - \\nu^2) y = 0.\\]
<p>It arises whenever Laplace's or Helmholtz's equation is solved in cylindrical coordinates, i.e., in any problem with circular cross-section: vibrating drum heads, heat flow in cylinders, wave propagation in waveguides.</p>

<h3>Bessel Functions of the First Kind</h3>

<p>The indicial equation gives roots \\(r = \\pm\\nu\\). For \\(r = \\nu\\) the Frobenius method yields</p>

<div class="env-block definition">
    <div class="env-title">Definition (Bessel Function of the First Kind)</div>
    <div class="env-body">
        \\[J_\\nu(x) = \\sum_{m=0}^\\infty \\frac{(-1)^m}{m!\\,\\Gamma(m+\\nu+1)} \\left(\\frac{x}{2}\\right)^{2m+\\nu}.\\]
        <p>For integer \\(n\\), \\(\\Gamma(m+n+1) = (m+n)!\\). The series converges for all \\(x\\).</p>
    </div>
</div>

<p>For non-integer \\(\\nu\\), the second solution \\(J_{-\\nu}(x) = \\sum_{m=0}^\\infty \\frac{(-1)^m}{m!\\,\\Gamma(m-\\nu+1)}(x/2)^{2m-\\nu}\\) is independent of \\(J_\\nu\\). For integer \\(n\\), \\(J_{-n} = (-1)^n J_n\\) (linearly dependent), requiring the Neumann function.</p>

<h3>Bessel Functions of the Second Kind (Neumann Functions)</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Neumann / Weber Function)</div>
    <div class="env-body">
        \\[Y_\\nu(x) = \\frac{J_\\nu(x)\\cos(\\nu\\pi) - J_{-\\nu}(x)}{\\sin(\\nu\\pi)}, \\qquad \\nu \\notin \\mathbb{Z},\\]
        <p>and by L'Hôpital's rule in the limit \\(\\nu \\to n \\in \\mathbb{Z}\\):</p>
        \\[Y_n(x) = \\frac{2}{\\pi}\\left[J_n(x)\\ln\\frac{x}{2} - \\frac{1}{2}\\sum_{k=0}^{n-1}\\frac{(n-k-1)!}{k!}\\left(\\frac{x}{2}\\right)^{2k-n} - \\frac{1}{2}\\sum_{k=0}^\\infty \\frac{(-1)^k(\\psi(k+1)+\\psi(k+n+1))}{k!(k+n)!}\\left(\\frac{x}{2}\\right)^{2k+n}\\right]\\]
        <p>where \\(\\psi\\) is the digamma function. As \\(x \\to 0^+\\), \\(Y_n(x) \\to -\\infty\\).</p>
    </div>
</div>

<h3>Key Properties</h3>

<ul>
    <li><strong>Oscillatory behavior:</strong> \\(J_\\nu(x) \\sim \\sqrt{2/(\\pi x)}\\cos(x - \\nu\\pi/2 - \\pi/4)\\) as \\(x \\to \\infty\\). Infinitely many zeros.</li>
    <li><strong>Recurrence:</strong> \\(J_{\\nu-1}(x) + J_{\\nu+1}(x) = \\frac{2\\nu}{x} J_\\nu(x)\\) and \\(J_{\\nu-1}(x) - J_{\\nu+1}(x) = 2J_\\nu'(x)\\).</li>
    <li><strong>Orthogonality:</strong> On \\([0,1]\\), \\(\\int_0^1 x J_\\nu(\\lambda_{\\nu m} x) J_\\nu(\\lambda_{\\nu k} x)\\,dx = \\frac{1}{2}[J_{\\nu+1}(\\lambda_{\\nu m})]^2 \\delta_{mk}\\), where \\(\\lambda_{\\nu m}\\) is the \\(m\\)-th positive zero of \\(J_\\nu\\).</li>
    <li><strong>Generating function:</strong> \\(e^{(x/2)(t - 1/t)} = \\sum_{n=-\\infty}^\\infty J_n(x) t^n\\) for \\(t \\ne 0\\), integer \\(n\\).</li>
</ul>

<div class="viz-placeholder" data-viz="viz-bessel-zeros"></div>
`,
            visualizations: [
                {
                    id: 'viz-bessel-zeros',
                    title: 'Zeros of Bessel Functions J\u2099(x)',
                    description: 'The zeros \u03bb_{\u03bdn} of J\u2099(x) are crucial for eigenvalue problems on discs. Each zero corresponds to a normal mode of a vibrating drum. Hover over a zero to see its value.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 380, originX: 60, originY: 280, scale: 26 });

                        // Precomputed zeros of J_0,...,J_4 (first 8 each)
                        var zerosData = [
                            // J_0
                            [2.4048, 5.5201, 8.6537, 11.7915, 14.9309, 18.0711, 21.2116, 24.3525],
                            // J_1
                            [3.8317, 7.0156, 10.1735, 13.3237, 16.4706, 19.6160, 22.7601, 25.9037],
                            // J_2
                            [5.1356, 8.4172, 11.6198, 14.7960, 17.9598, 21.1170, 24.2701, 27.4206],
                            // J_3
                            [6.3802, 9.7610, 13.0152, 16.2235, 19.4094, 22.5827, 25.7482, 28.9083],
                            // J_4
                            [7.5883, 11.0647, 14.3725, 17.6160, 20.8269, 24.0190, 27.1991, 30.3710]
                        ];

                        var nOrder = 0;
                        VizEngine.createSlider(controls, 'order n', 0, 4, 0, 1, function(v) {
                            nOrder = Math.round(v); draw();
                        });

                        var jColors = [viz.colors.blue, viz.colors.teal, viz.colors.green, viz.colors.yellow, viz.colors.orange];

                        function gamma_int(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
                        function besselJ(n, x) {
                            if (x < 0) return (n % 2 === 0) ? besselJ(n, -x) : -besselJ(n, -x);
                            var sum = 0;
                            for (var m = 0; m <= 25; m++) {
                                var term = Math.pow(-1, m) / (gamma_int(m) * gamma_int(m + n)) * Math.pow(x/2, 2*m + n);
                                sum += term;
                            }
                            return sum;
                        }

                        var hoveredZero = null;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var col = jColors[nOrder];
                            viz.drawFunction(function(x) { return besselJ(nOrder, x); }, 0.1, 17, col, 2.5, 600);

                            var zeros = zerosData[nOrder];
                            var ctx = viz.ctx;

                            zeros.forEach(function(z, i) {
                                var isHovered = hoveredZero === i;
                                viz.drawPoint(z, 0, isHovered ? viz.colors.white : viz.colors.red, null, isHovered ? 8 : 5);
                                if (isHovered) {
                                    // Tooltip
                                    var [sx, sy] = viz.toScreen(z, 0);
                                    ctx.fillStyle = '#1a1a40ee'; ctx.strokeStyle = viz.colors.white; ctx.lineWidth = 1;
                                    ctx.beginPath(); ctx.roundRect(sx - 55, sy - 48, 110, 36, 4); ctx.fill(); ctx.stroke();
                                    ctx.fillStyle = viz.colors.white; ctx.font = 'bold 12px -apple-system,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                    ctx.fillText('\u03bb_{' + nOrder + ',' + (i+1) + '} = ' + z.toFixed(4), sx, sy - 37);
                                    ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                                    ctx.fillText('zero ' + (i+1) + ' of J\u2099(x)', sx, sy - 22);
                                } else {
                                    ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                    ctx.fillText((i+1), viz.toScreen(z,0)[0], viz.toScreen(z,0)[1] + 8);
                                }
                            });

                            // Table header
                            var tX = viz.width - 210, tY = 14;
                            ctx.fillStyle = viz.colors.grid; ctx.fillRect(tX - 4, tY - 4, 205, zeros.length * 18 + 28);
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 0.5;
                            ctx.strokeRect(tX - 4, tY - 4, 205, zeros.length * 18 + 28);
                            ctx.fillStyle = col; ctx.font = 'bold 11px -apple-system,sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('m    \u03bb_{' + nOrder + ',m}    asymptotic', tX, tY);
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            zeros.forEach(function(z, i) {
                                var asym = (nOrder/2 + 2*i + 3/4) * Math.PI;
                                ctx.fillText((i+1) + '    ' + z.toFixed(4) + '     ~' + asym.toFixed(4), tX, tY + 18 + i*18);
                            });

                            viz.screenText('J\u2099(x), n = ' + nOrder, 120, 14, col, 13);
                        }

                        viz.canvas.addEventListener('mousemove', function(e) {
                            var r = viz.canvas.getBoundingClientRect();
                            var mx = e.clientX - r.left, my = e.clientY - r.top;
                            var zeros = zerosData[nOrder];
                            var found = null;
                            zeros.forEach(function(z, i) {
                                var [sx] = viz.toScreen(z, 0), [, sy] = viz.toScreen(0, 0);
                                if (Math.abs(mx - sx) < 10 && Math.abs(my - sy) < 10) found = i;
                            });
                            if (found !== hoveredZero) { hoveredZero = found; draw(); }
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that \\(J_{1/2}(x) = \\sqrt{2/(\\pi x)}\\sin x\\) by substituting \\(\\nu = 1/2\\) into the Bessel series \\(J_\\nu(x) = \\sum_{m=0}^\\infty \\frac{(-1)^m}{m!\\,\\Gamma(m+\\nu+1)}(x/2)^{2m+\\nu}\\) and using \\(\\Gamma(m + 3/2) = \\frac{(2m+1)!}{4^m m!}\\sqrt{\\pi}\\).',
                    hint: 'Write out the first few terms and recognize the Taylor series of \\(\\sin x\\).',
                    solution: '\\(J_{1/2}(x) = \\sum_{m=0}^\\infty \\frac{(-1)^m}{m!\\,\\Gamma(m+3/2)}(x/2)^{2m+1/2}\\). Using \\(\\Gamma(m+3/2) = \\frac{(2m+1)!\\sqrt{\\pi}}{4^m m!}\\): \\(J_{1/2} = \\sqrt{x/2}\\sum_{m=0}^\\infty \\frac{(-1)^m}{(2m+1)!}x^{2m} \\cdot \\frac{1}{\\sqrt{\\pi/2}} = \\sqrt{\\frac{2}{\\pi x}} \\sum_{m=0}^\\infty \\frac{(-1)^m x^{2m+1}}{(2m+1)!} = \\sqrt{\\frac{2}{\\pi x}}\\sin x\\). QED.'
                },
                {
                    question: 'A circular drumhead of radius \\(a\\) is clamped at the rim (\\(u(a,t)=0\\)). After separation of variables, the radial modes satisfy \\(R\'\'+ R\'/r + \\lambda^2 R = 0\\). What are the eigenvalues \\(\\lambda_{0m}\\)?',
                    hint: 'Substitute \\(s = \\lambda r\\) to get Bessel\'s equation of order 0. The boundary condition \\(R(a)=0\\) requires \\(J_0(\\lambda a)=0\\).',
                    solution: 'After substitution \\(s = \\lambda r\\), the equation becomes \\(s R\'\' + R\' + sR = 0\\) (Bessel order 0). The solution regular at \\(r=0\\) is \\(R = J_0(\\lambda r)\\). The condition \\(J_0(\\lambda a) = 0\\) gives \\(\\lambda_{0m} = \\alpha_{0m}/a\\), where \\(\\alpha_{0m}\\) is the \\(m\\)-th positive zero of \\(J_0\\): \\(\\alpha_{01} \\approx 2.4048\\), \\(\\alpha_{02} \\approx 5.5201\\), etc. The fundamental frequency of the drum is proportional to \\(\\alpha_{01}/a\\).'
                },
                {
                    question: 'Prove the recurrence \\(J_{n-1}(x) + J_{n+1}(x) = \\frac{2n}{x} J_n(x)\\) by differentiating the generating function \\(e^{(x/2)(t-1/t)} = \\sum_{n=-\\infty}^\\infty J_n(x)t^n\\) with respect to \\(t\\).',
                    hint: 'Differentiate both sides with respect to \\(t\\), multiply through by \\(t\\), equate coefficients of \\(t^n\\).',
                    solution: 'Differentiating \\(\\sum J_n t^n\\) w.r.t. \\(t\\) gives \\(\\sum n J_n t^{n-1}\\). Differentiating the left side: \\(\\frac{x}{2}(1+t^{-2})e^{(x/2)(t-1/t)} = \\frac{x}{2}(1+t^{-2})\\sum J_n t^n\\). Multiplying the right side by \\(t\\): \\(\\sum n J_n t^n = \\frac{x}{2}\\sum J_n (t^{n+1} + t^{n-1})\\). Equating coefficients of \\(t^n\\): \\(n J_n = \\frac{x}{2}(J_{n-1} + J_{n+1})\\), giving \\(J_{n-1} + J_{n+1} = (2n/x)J_n\\). QED.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Legendre's Equation
        // ================================================================
        {
            id: 'sec-legendre',
            title: "Legendre's Equation",
            content: `
<h2>Legendre's Equation and Polynomials</h2>

<p>Legendre's equation of order \\(n\\) is</p>
\\[(1-x^2)y'' - 2x y' + n(n+1) y = 0, \\qquad -1 < x < 1.\\]
<p>It arises when solving Laplace's or Schrödinger's equation in spherical coordinates with azimuthal symmetry. The point \\(x=0\\) is ordinary; the singular points \\(x=\\pm 1\\) are regular singular.</p>

<h3>Legendre Polynomials</h3>

<p>For non-negative integer \\(n\\), the power-series solution at \\(x=0\\) truncates to a polynomial. By convention we normalize so that \\(P_n(1) = 1\\):</p>

<div class="env-block definition">
    <div class="env-title">Definition (Legendre Polynomials)</div>
    <div class="env-body">
        \\[P_n(x) = \\frac{1}{2^n n!} \\frac{d^n}{dx^n}(x^2-1)^n \\qquad (\\text{Rodrigues' formula}).\\]
        <p>The first few: \\(P_0 = 1\\), \\(P_1 = x\\), \\(P_2 = \\frac{1}{2}(3x^2-1)\\), \\(P_3 = \\frac{1}{2}(5x^3-3x)\\), \\(P_4 = \\frac{1}{8}(35x^4-30x^2+3)\\).</p>
    </div>
</div>

<h3>Orthogonality</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.4 (Orthogonality of Legendre Polynomials)</div>
    <div class="env-body">
        \\[\\int_{-1}^{1} P_m(x)\\,P_n(x)\\,dx = \\frac{2}{2n+1}\\,\\delta_{mn}.\\]
        <p>Any function \\(f \\in L^2[-1,1]\\) can be expanded:</p>
        \\[f(x) = \\sum_{n=0}^\\infty c_n P_n(x), \\qquad c_n = \\frac{2n+1}{2}\\int_{-1}^1 f(x)P_n(x)\\,dx.\\]
    </div>
</div>

<p>Proof sketch: \\(P_m\\) and \\(P_n\\) are eigenfunctions of the self-adjoint Sturm-Liouville operator \\(L = -\\frac{d}{dx}[(1-x^2)\\frac{d}{dx}]\\) with distinct eigenvalues \\(n(n+1)\\), so they are orthogonal by the general Sturm-Liouville theorem (Chapter 10).</p>

<h3>Recurrence and Key Properties</h3>

<ul>
    <li><strong>Three-term recurrence:</strong> \\((n+1)P_{n+1} = (2n+1)x P_n - n P_{n-1}\\).</li>
    <li><strong>Differentiation:</strong> \\(P_n\'(x) = \\frac{n(n+1)}{2n+1}[\\frac{P_{n+1}-P_{n-1}}{x}\\cdot\\frac{1}{\\ldots}]\\) — more usefully, \\((1-x^2)P_n\' = n(P_{n-1} - xP_n)\\).</li>
    <li><strong>Generating function:</strong> \\(\\frac{1}{\\sqrt{1 - 2xt + t^2}} = \\sum_{n=0}^\\infty P_n(x) t^n\\), \\(|t| < 1\\).</li>
    <li><strong>Parity:</strong> \\(P_n(-x) = (-1)^n P_n(x)\\). Even \\(n\\) gives an even polynomial, odd \\(n\\) gives an odd polynomial.</li>
    <li><strong>Bounds:</strong> \\(|P_n(x)| \\leq 1\\) for \\(x \\in [-1,1]\\).</li>
</ul>

<div class="viz-placeholder" data-viz="viz-legendre-polynomials"></div>
`,
            visualizations: [
                {
                    id: 'viz-legendre-polynomials',
                    title: 'Legendre Polynomials P\u2080 through P\u2086 with Orthogonality',
                    description: 'Left panel: P\u2099(x) for n = 0,...,6. Right panel: orthogonality visualization — the integral of P_m * P_n over [-1,1] is zero for m \u2260 n. Select two polynomials to see the product and its integral.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 360, originX: 140, originY: 180, scale: 100 });

                        var selectedM = 2, selectedN = 3;
                        var showOrthog = false;

                        VizEngine.createSlider(controls, 'm', 0, 6, selectedM, 1, function(v) { selectedM = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'n', 0, 6, selectedN, 1, function(v) { selectedN = Math.round(v); draw(); });
                        var btnOrthog = VizEngine.createButton(controls, 'Show P_m \u00b7 P_n', function() {
                            showOrthog = !showOrthog;
                            btnOrthog.style.background = showOrthog ? '#3fb9a044' : '#1a1a40';
                            draw();
                        });

                        function legendreP(n, x) {
                            if (n === 0) return 1;
                            if (n === 1) return x;
                            var p0 = 1, p1 = x, pk;
                            for (var k = 1; k < n; k++) {
                                pk = ((2*k+1)*x*p1 - k*p0) / (k+1);
                                p0 = p1; p1 = pk;
                            }
                            return p1;
                        }

                        var pColors = [viz.colors.blue, viz.colors.teal, viz.colors.green, viz.colors.yellow, viz.colors.orange, viz.colors.purple, viz.colors.pink];

                        function numericalIntegral(f, a, b, n) {
                            var h = (b-a)/n, s = 0;
                            for (var i = 0; i < n; i++) {
                                var x0 = a + i*h, x1 = a + (i+1)*h, xm = (x0+x1)/2;
                                s += (f(x0) + 4*f(xm) + f(x1)) * h/6;
                            }
                            return s;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            if (!showOrthog) {
                                // Draw all P_0..P_6
                                for (var k = 0; k <= 6; k++) {
                                    (function(kk) {
                                        viz.drawFunction(function(x) { return legendreP(kk, x); }, -1, 1, pColors[kk], kk === selectedM || kk === selectedN ? 2.5 : 1.2, 400);
                                    })(k);
                                }

                                // Legend
                                var ctx = viz.ctx;
                                var lx = viz.width - 95, ly = 12;
                                for (var k = 0; k <= 6; k++) {
                                    ctx.fillStyle = pColors[k]; ctx.font = (k === selectedM || k === selectedN ? 'bold' : '') + ' 11px -apple-system,sans-serif';
                                    ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                                    ctx.fillText('P\u2099(x), n=' + k, lx, ly + k*18);
                                }
                            } else {
                                // Show P_m * P_n and integral
                                var m = selectedM, n = selectedN;
                                viz.drawFunction(function(x) { return legendreP(m, x); }, -1, 1, pColors[m], 1.5, 400);
                                viz.drawFunction(function(x) { return legendreP(n, x); }, -1, 1, pColors[n], 1.5, 400);

                                var prodColor = viz.colors.white;
                                viz.drawFunction(function(x) { return legendreP(m, x) * legendreP(n, x); }, -1, 1, prodColor, 2.5, 400);

                                // Shade product curve
                                viz.shadeBetween(
                                    function(x) { return Math.min(0, legendreP(m,x)*legendreP(n,x)); },
                                    function(x) { return Math.max(0, legendreP(m,x)*legendreP(n,x)); },
                                    -1, 1, prodColor + '22', 400
                                );

                                var integral = numericalIntegral(function(x) { return legendreP(m,x)*legendreP(n,x); }, -1, 1, 200);
                                var expected = (m === n) ? 2/(2*n+1) : 0;

                                var ctx = viz.ctx;
                                ctx.fillStyle = '#1a1a40ee'; ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.roundRect(10, 14, 260, 60, 4); ctx.fill(); ctx.stroke();

                                ctx.fillStyle = pColors[m]; ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                                ctx.fillText('P_' + m + '(x)', 18, 20);
                                ctx.fillStyle = viz.colors.text; ctx.fillText(' and ', 18 + ctx.measureText('P_' + m + '(x)').width, 20);
                                ctx.fillStyle = pColors[n]; ctx.fillText('P_' + n + '(x)', 18 + ctx.measureText('P_' + m + '(x) and ').width, 20);
                                ctx.fillStyle = prodColor; ctx.fillText('Product P_' + m + '\u00b7P_' + n, 18, 36);
                                ctx.fillStyle = Math.abs(integral) < 0.01 ? viz.colors.green : viz.colors.orange;
                                ctx.fillText('\u222b P_' + m + '\u00b7P_' + n + ' dx = ' + integral.toFixed(6) +
                                    (m === n ? '  (= 2/' + (2*n+1) + ' = ' + expected.toFixed(4) + ')' : '  \u2248 0 \u2713'), 18, 52);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify Rodrigues\' formula for \\(P_3(x)\\): compute \\(\\frac{1}{2^3 \\cdot 3!}\\frac{d^3}{dx^3}(x^2-1)^3\\) and confirm it equals \\(\\frac{1}{2}(5x^3-3x)\\).',
                    hint: '\\((x^2-1)^3 = x^6 - 3x^4 + 3x^2 - 1\\). Differentiate three times.',
                    solution: '\\((x^2-1)^3 = x^6-3x^4+3x^2-1\\). First derivative: \\(6x^5-12x^3+6x\\). Second: \\(30x^4-36x^2+6\\). Third: \\(120x^3-72x\\). Divide by \\(2^3 \\cdot 6 = 48\\): \\((120x^3-72x)/48 = (5x^3 - 3x)/2 = P_3(x)\\). Confirmed.'
                },
                {
                    question: 'Use orthogonality to find the Legendre expansion \\(f(x) = \\sum c_n P_n(x)\\) of \\(f(x) = x^2\\) on \\([-1,1]\\).',
                    hint: 'Note \\(x^2 = \\frac{1}{3}[2P_2(x) + P_0(x)]\\) — verify by expanding \\(P_2\\). Alternatively compute \\(c_n = \\frac{2n+1}{2}\\int_{-1}^1 x^2 P_n(x)\\,dx\\) by parity (only even \\(n\\) survive).',
                    solution: 'By parity, only \\(c_0\\) and \\(c_2\\) are nonzero. \\(c_0 = \\frac{1}{2}\\int_{-1}^1 x^2\\,dx = \\frac{1}{2}\\cdot\\frac{2}{3} = \\frac{1}{3}\\). \\(c_2 = \\frac{5}{2}\\int_{-1}^1 x^2 \\cdot\\frac{1}{2}(3x^2-1)\\,dx = \\frac{5}{4}\\int_{-1}^1(3x^4-x^2)dx = \\frac{5}{4}\\cdot\\frac{4}{15} = \\frac{2}{3}\\). So \\(x^2 = \\frac{1}{3}P_0 + \\frac{2}{3}P_2\\).'
                },
                {
                    question: 'Show that \\(P_n(1) = 1\\) for all \\(n\\) using the generating function \\(\\frac{1}{\\sqrt{1-2xt+t^2}}\\big|_{x=1}\\).',
                    hint: 'At \\(x=1\\), the generating function simplifies dramatically.',
                    solution: 'At \\(x=1\\): \\(\\frac{1}{\\sqrt{1-2t+t^2}} = \\frac{1}{\\sqrt{(1-t)^2}} = \\frac{1}{1-t} = \\sum_{n=0}^\\infty t^n\\). Comparing with \\(\\sum P_n(1)t^n\\) gives \\(P_n(1) = 1\\) for all \\(n\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge / Sturm-Liouville Preview
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge: Sturm-Liouville Theory',
            content: `
<h2>Bridge: Toward Sturm-Liouville Theory</h2>

<p>Bessel's and Legendre's equations are not isolated curiosities. They are both instances of a vast, unified framework: <strong>Sturm-Liouville theory</strong>, which is the subject of Chapter 10.</p>

<h3>The Sturm-Liouville Form</h3>

<p>Any second-order linear ODE can be written in <strong>self-adjoint (Sturm-Liouville) form</strong>:</p>
\\[\\frac{d}{dx}\\left[p(x)\\,y'\\right] - q(x)\\,y + \\lambda\\,w(x)\\,y = 0,\\]
<p>where \\(p, q, w > 0\\) on the interval and \\(\\lambda\\) is an eigenvalue parameter. The function \\(w(x)\\) is called the <strong>weight function</strong>.</p>

<div class="env-block example">
    <div class="env-title">Bessel as Sturm-Liouville</div>
    <div class="env-body">
        <p>Bessel's equation \\(x^2 y'' + x y' + (\\lambda x^2 - n^2) y = 0\\) can be written as</p>
        \\[\\frac{d}{dx}[x y'] - \\frac{n^2}{x} y + \\lambda x\\, y = 0.\\]
        <p>So \\(p = x\\), \\(q = n^2/x\\), \\(w = x\\). The eigenfunctions \\(J_n(\\sqrt{\\lambda} x)\\) are orthogonal with weight \\(w(x) = x\\) on \\([0,1]\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Legendre as Sturm-Liouville</div>
    <div class="env-body">
        <p>Legendre's equation \\((1-x^2)y'' - 2xy' + \\lambda y = 0\\) becomes</p>
        \\[\\frac{d}{dx}[(1-x^2)y'] + \\lambda y = 0.\\]
        <p>So \\(p = 1-x^2\\), \\(q = 0\\), \\(w = 1\\). Eigenfunctions \\(P_n(x)\\) are orthogonal with unit weight on \\([-1,1]\\), with eigenvalue \\(\\lambda_n = n(n+1)\\).</p>
    </div>
</div>

<h3>The Fundamental Theorem</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.5 (Sturm-Liouville Eigenvalue Problem — Preview)</div>
    <div class="env-body">
        <p>Under suitable boundary conditions, the Sturm-Liouville problem</p>
        \\[\\frac{d}{dx}[p(x)y'] - q(x)y + \\lambda w(x)y = 0\\]
        <p>has:</p>
        <ol>
            <li>A countably infinite sequence of real eigenvalues \\(\\lambda_1 < \\lambda_2 < \\cdots \\to +\\infty\\).</li>
            <li>Corresponding eigenfunctions \\(y_1, y_2, \\ldots\\) that form a complete orthogonal set in \\(L^2_w[a,b]\\).</li>
            <li>The \\(n\\)-th eigenfunction \\(y_n\\) has exactly \\(n-1\\) zeros in \\((a,b)\\) (oscillation theorem).</li>
        </ol>
        <p>Generalized Fourier expansions in these eigenfunctions converge in the \\(L^2_w\\) sense.</p>
    </div>
</div>

<p>This theorem is what gives Fourier series, Bessel series, and Legendre series their analytic power: they are all instances of expanding in a complete orthogonal eigenbasis. Chapter 10 proves this theorem and develops the apparatus for applying it to boundary value problems on finite intervals.</p>

<h3>What We Have Accomplished</h3>

<p>The Frobenius method, developed in this chapter, is the engine that produces the eigenfunctions in the first place. Without it we cannot compute \\(J_n\\) or \\(P_n\\); without \\(J_n\\) and \\(P_n\\) we cannot solve PDEs in cylindrical or spherical geometry. The chain is:</p>
<ol>
    <li><strong>Frobenius method</strong> (this chapter) \\(\\to\\) series solutions at singular points.</li>
    <li><strong>Special functions</strong> (this chapter) \\(\\to\\) Bessel, Legendre, Hermite, Laguerre, etc.</li>
    <li><strong>Sturm-Liouville theory</strong> (Chapter 10) \\(\\to\\) completeness, orthogonality, eigenvalue asymptotics.</li>
    <li><strong>PDE separation of variables</strong> (Chapters 11-12) \\(\\to\\) the Bessel and Legendre series emerge as natural generalized Fourier series.</li>
</ol>

<div class="viz-placeholder" data-viz="viz-sturm-liouville-preview"></div>
`,
            visualizations: [
                {
                    id: 'viz-sturm-liouville-preview',
                    title: 'Sturm-Liouville Eigenfunctions Preview',
                    description: 'Eigenfunctions y\u2099 of the Sturm-Liouville problem [p(x)y\']\'+ \u03bb w(x) y = 0 with p=1, w=1 (Fourier), p=1-x\u00b2, w=1 (Legendre), or p=x, w=x (Bessel). Each y_n has exactly n-1 zeros. Toggle between problems and observe the oscillation theorem.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 360, originX: 80, originY: 180, scale: 100 });

                        var problem = 0;
                        var nEigen = 5;

                        var sel = document.createElement('select');
                        sel.style.cssText = 'background:#1a1a40;color:#c9d1d9;border:1px solid #30363d;border-radius:4px;padding:4px 8px;font-size:0.78rem;margin-right:8px;';
                        [
                            'Fourier: p=1, w=1, [-1,1]',
                            'Legendre: p=1-x\u00b2, w=1, [-1,1]',
                            'Bessel J\u2080: p=x, w=x, [0,1]'
                        ].forEach(function(label, i) {
                            var opt = document.createElement('option'); opt.value = i; opt.textContent = label; sel.appendChild(opt);
                        });
                        sel.addEventListener('change', function() { problem = parseInt(sel.value); draw(); });
                        controls.appendChild(sel);
                        VizEngine.createSlider(controls, 'n\u2099 shown', 1, 7, nEigen, 1, function(v) { nEigen = Math.round(v); draw(); });

                        function legendreP(n, x) {
                            if (n === 0) return 1; if (n === 1) return x;
                            var p0 = 1, p1 = x, pk;
                            for (var k = 1; k < n; k++) { pk = ((2*k+1)*x*p1 - k*p0)/(k+1); p0=p1; p1=pk; }
                            return p1;
                        }

                        function gamma_int(n) { var r=1; for(var i=2;i<=n;i++)r*=i; return r; }
                        function besselJ(n, x) {
                            var sum = 0;
                            for (var m = 0; m <= 20; m++) {
                                var t = Math.pow(-1,m)/(gamma_int(m)*gamma_int(m+n))*Math.pow(x/2,2*m+n);
                                sum += t;
                            }
                            return sum;
                        }

                        // Bessel zeros
                        var besselZeros = [2.4048, 5.5201, 8.6537, 11.7915, 14.9309, 18.0711, 21.2116];

                        var colors = [viz.colors.blue, viz.colors.teal, viz.colors.green, viz.colors.yellow, viz.colors.orange, viz.colors.purple, viz.colors.pink];

                        function draw() {
                            viz.clear();
                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var [xMin, xMax] = problem === 2 ? [0, 1] : [-1, 1];

                            for (var k = 1; k <= nEigen; k++) {
                                (function(kk) {
                                    var f;
                                    if (problem === 0) {
                                        // Fourier eigenfunctions sin(k*pi*x) / cos(...)
                                        f = function(x) { return kk % 2 === 1 ? Math.cos(kk*Math.PI/2*x) : Math.sin(kk*Math.PI/2*x); };
                                    } else if (problem === 1) {
                                        f = function(x) { return legendreP(kk-1, x); };
                                    } else {
                                        // Bessel J_0 with eigenvalue = bessel zero
                                        var lam = besselZeros[kk-1];
                                        f = function(x) { return besselJ(0, lam * x); };
                                    }
                                    var active = (kk === nEigen);
                                    viz.drawFunction(f, xMin + 0.001, xMax, colors[(kk-1) % colors.length], active ? 2.5 : 1.2, 400);

                                    // Count and mark zeros
                                    if (active) {
                                        var zeros = [];
                                        var steps = 500;
                                        var prev = f(xMin + 0.001), prevX = xMin;
                                        for (var s = 1; s <= steps; s++) {
                                            var x = xMin + (xMax - xMin) * s / steps;
                                            var y = f(x);
                                            if (prev * y < 0) {
                                                // bisect
                                                var lo = prevX, hi = x;
                                                for (var iter = 0; iter < 20; iter++) {
                                                    var mid = (lo+hi)/2;
                                                    if (f(lo)*f(mid) < 0) hi = mid; else lo = mid;
                                                }
                                                zeros.push((lo+hi)/2);
                                            }
                                            prev = y; prevX = x;
                                        }
                                        zeros.forEach(function(z) { viz.drawPoint(z, 0, viz.colors.red, null, 5); });
                                        ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                        ctx.fillText('n=' + kk + ', zeros: ' + zeros.length + '  (' + (kk-1) + ' expected)', viz.width/2, viz.height - 36);
                                    }
                                })(k);
                            }

                            // Labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('Oscillation theorem: y\u2099 has exactly n-1 zeros in interior', 10, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Write Hermite\'s equation \\(y\'\'-2xy\'+2ny=0\\) in Sturm-Liouville form by multiplying through by the integrating factor \\(e^{-x^2}\\). Identify \\(p(x)\\), \\(q(x)\\), \\(w(x)\\), and the eigenvalue.',
                    hint: 'Multiply \\(y\'\' - 2xy\' + 2n y = 0\\) by \\(e^{-x^2}\\) and recognize the left side as \\((e^{-x^2} y\')\'\\).',
                    solution: 'Multiply through by \\(e^{-x^2}\\): \\(e^{-x^2}y\'\' - 2xe^{-x^2}y\' + 2ne^{-x^2}y = 0\\). The first two terms form \\((e^{-x^2} y\')\'\\), so: \\(\\frac{d}{dx}[e^{-x^2}y\'] + 2n e^{-x^2} y = 0\\). In Sturm-Liouville form: \\(p = e^{-x^2}\\), \\(q = 0\\), \\(w = e^{-x^2}\\), \\(\\lambda = 2n\\). The Hermite polynomials \\(H_n(x)\\) are the polynomial eigenfunctions, orthogonal on \\((-\\infty,\\infty)\\) with weight \\(e^{-x^2}\\).'
                },
                {
                    question: 'The oscillation theorem states that the \\(n\\)-th eigenfunction of a regular Sturm-Liouville problem has exactly \\(n-1\\) zeros in the open interval \\((a,b)\\). Verify this for the first four Legendre polynomials \\(P_0, P_1, P_2, P_3\\) on \\((-1,1)\\).',
                    hint: 'Count the real zeros in \\((-1,1)\\). \\(P_0=1\\), \\(P_1=x\\), \\(P_2 = \\frac{1}{2}(3x^2-1)\\), \\(P_3 = \\frac{1}{2}(5x^3-3x)\\).',
                    solution: '\\(P_0 = 1\\): no zeros (\\(0\\) zeros = \\(n-1=0\\)). \\(P_1 = x\\): zero at \\(x=0\\) (\\(1\\) zero = \\(n-1=1\\)). \\(P_2 = \\frac{1}{2}(3x^2-1)\\): zeros at \\(x=\\pm 1/\\sqrt{3} \\approx \\pm 0.577\\) (\\(2\\) zeros = \\(n-1=2\\)). \\(P_3 = \\frac{1}{2}(5x^3-3x) = \\frac{x}{2}(5x^2-3)\\): zeros at \\(x=0, \\pm\\sqrt{3/5}\\) (\\(3\\) zeros = \\(n-1=3\\)). All consistent with the oscillation theorem.'
                },
                {
                    question: 'Explain why the Sturm-Liouville completeness theorem guarantees that any piecewise smooth function \\(f\\) on \\([-1,1]\\) can be expanded in Legendre polynomials, while the set \\(\\{1, x^3, x^6, x^9, \\ldots\\}\\) cannot serve as a basis.',
                    hint: 'Completeness requires the eigenfunctions to span the whole space. Think about which functions \\(\\{x^{3k}\\}\\) cannot approximate.',
                    solution: 'The Sturm-Liouville theorem guarantees that \\(\\{P_n\\}\\) forms a complete orthogonal set in \\(L^2[-1,1]\\) — every \\(f\\) can be approximated arbitrarily well in the \\(L^2\\) sense. In contrast, \\(\\{1, x^3, x^6, \\ldots\\}\\) spans only functions whose odd-degree terms have exponents divisible by 3; the function \\(f(x) = x\\) cannot be well-approximated since the \\(L^2\\) distance from \\(x\\) to the span of \\(\\{x^{3k}\\}\\) is bounded away from zero (\\(x\\) is orthogonal to all \\(x^{3k}\\) with \\(k > 0\\) and \\(\\int_{-1}^1 x \\cdot 1\\,dx = 0\\), \\(\\int x^2 dx = 2/3 \\ne 0\\) for "distance" term). More fundamentally, \\(\\{x^{3k}\\}\\) fails the Müntz theorem criterion for density in \\(C[-1,1]\\).'
                }
            ]
        }
    ]
});
