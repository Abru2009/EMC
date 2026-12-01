document.addEventListener('DOMContentLoaded', function() {
            const aInput = document.getElementById('a-input');
            const bInput = document.getElementById('b-input');
            const cInput = document.getElementById('c-input');
            const solveButton = document.getElementById('solve-button');
            const errorMessage = document.getElementById('error-message');
            const solutionContainer = document.getElementById('solution-container');
            const solutionSummary = document.getElementById('solution-summary');
            const quickContent = document.getElementById('quick-content');
            const quadraticSteps = document.getElementById('quadratic-steps');
            const factorizationSteps = document.getElementById('factorization-steps');
            const analyzeContent = document.getElementById('analyze-content');
            const graph = document.getElementById('quadratic-graph');
            let graphDescription = document.getElementById('quadraticGraphDescription');
            const graphCaption = document.getElementById('quadratic-graph-caption');

            const quickTab = document.getElementById('quick-tab');
            const quadraticTab = document.getElementById('quadratic-tab');
            const factorizationTab = document.getElementById('factorization-tab');
            const analyzeTab = document.getElementById('analyze-tab');
            const quickSolution = document.getElementById('quick-solution');
            const quadraticSolution = document.getElementById('quadratic-solution');
            const factorizationSolution = document.getElementById('factorization-solution');
            const analyzeSolution = document.getElementById('analyze-solution');

            quickTab.addEventListener('click', function() {
                activateTab('quick');
            });
            quadraticTab.addEventListener('click', function() {
                activateTab('quadratic');
            });
            factorizationTab.addEventListener('click', function() {
                activateTab('factorization');
            });
            analyzeTab.addEventListener('click', function() {
                activateTab('analyze');
            });

            function activateTab(tabName) {
                [quickTab, quadraticTab, factorizationTab, analyzeTab].forEach(tab => {
                    tab.classList.remove('active');
                });
                [quickSolution, quadraticSolution, factorizationSolution, analyzeSolution].forEach(panel => {
                    panel.classList.remove('active');
                });

                if (tabName === 'quick') {
                    quickTab.classList.add('active');
                    quickSolution.classList.add('active');
                } else if (tabName === 'quadratic') {
                    quadraticTab.classList.add('active');
                    quadraticSolution.classList.add('active');
                } else if (tabName === 'factorization') {
                    factorizationTab.classList.add('active');
                    factorizationSolution.classList.add('active');
                } else if (tabName === 'analyze') {
                    analyzeTab.classList.add('active');
                    analyzeSolution.classList.add('active');
                }
            }

            solveButton.addEventListener('click', function() {
                solveQuadratic();
            });
            document.getElementById('quadratic-example').addEventListener('click', function() {
                aInput.value = '1';
                bInput.value = '-5';
                cInput.value = '6';
                solveQuadratic();
            });
            let graphTimer;
            [aInput, bInput, cInput].forEach(input => input.addEventListener('input', () => {
                clearTimeout(graphTimer);
                graphTimer = setTimeout(solveQuadratic, 140);
            }));

            function solveQuadratic() {
                errorMessage.style.display = 'none';
                solutionContainer.style.display = 'none';

                const rawValues = [aInput.value, bInput.value, cInput.value];
                const values = rawValues.map(Number);
                if (rawValues.some(value => value.trim() === '') || values.some(value => !Number.isFinite(value))) {
                    errorMessage.textContent = 'Enter a finite number for each coefficient.';
                    errorMessage.style.display = 'block';
                    return;
                }
                const [a, b, c] = values;

                if (a === 0) {
                    errorMessage.textContent = 'Coefficient a cannot be zero (would not be a quadratic equation)';
                    errorMessage.style.display = 'block';
                    return;
                }

                const discriminant = b * b - 4 * a * c;
                if (!Number.isFinite(discriminant)) {
                    errorMessage.textContent = 'These coefficients are too large to calculate safely.';
                    errorMessage.style.display = 'block';
                    return;
                }
                const solution = {
                    a: a,
                    b: b,
                    c: c,
                    discriminant: discriminant
                };

                if (discriminant > 0) {
                    solution.nature = 'Two distinct real roots';
                    solution.x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
                    solution.x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
                    solution.factorizable = isFactorizableQuadratic(a, b, c, solution.x1, solution.x2);
                } else if (discriminant === 0) {
                    solution.nature = 'One real root (repeated)';
                    solution.x1 = solution.x2 = -b / (2 * a);
                    solution.factorizable = true;
                } else {
                    solution.nature = 'Two complex roots';
                    solution.realPart = -b / (2 * a);
                    solution.imaginaryPart = Math.sqrt(Math.abs(discriminant)) / (2 * a);
                    solution.factorizable = false;
                }

                if ([solution.x1, solution.x2, solution.realPart, solution.imaginaryPart].some(value => value !== undefined && !Number.isFinite(value))) {
                    errorMessage.textContent = 'These coefficients are too large to calculate safely.';
                    errorMessage.style.display = 'block';
                    return;
                }
                displaySolution(solution);
                drawParabola(solution);
            }

            function drawParabola(solution) {
                const width = 560, height = 300, left = 44, right = 18, top = 18, bottom = 38;
                const { a, b, c, discriminant } = solution;
                const vertexX = -b / (2 * a);
                const roots = discriminant >= 0
                    ? discriminant === 0 ? [vertexX] : [solution.x1, solution.x2]
                    : [];
                const points = [vertexX, ...roots];
                let minX = Math.min(...points) - 4;
                let maxX = Math.max(...points) + 4;
                if (!Number.isFinite(minX) || !Number.isFinite(maxX) || maxX - minX > 1e9) {
                    minX = -10;
                    maxX = 10;
                }
                const samples = Array.from({ length: 81 }, (_, index) => {
                    const x = minX + (maxX - minX) * index / 80;
                    return { x, y: a * x * x + b * x + c };
                }).filter(point => Number.isFinite(point.y));
                const extent = Math.max(1, ...samples.map(point => Math.abs(point.y)));
                const minY = -extent * 1.1, maxY = extent * 1.1;
                const xPos = x => left + (x - minX) / (maxX - minX) * (width - left - right);
                const yPos = y => top + (maxY - y) / (maxY - minY) * (height - top - bottom);
                const ns = 'http://www.w3.org/2000/svg';
                const element = (name, attributes, text) => {
                    const node = document.createElementNS(ns, name);
                    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, String(value)));
                    if (text) node.textContent = text;
                    return node;
                };
                graph.replaceChildren();
                graph.append(
                    element('title', { id: 'quadraticGraphTitle' }, 'Graph of the entered quadratic'),
                    element('desc', { id: 'quadraticGraphDescription' }, '')
                );
                graphDescription = graph.querySelector('#quadraticGraphDescription');
                graph.appendChild(element('line', { x1: left, y1: yPos(0), x2: width - right, y2: yPos(0), stroke: '#7890a5', 'stroke-width': 1.5 }));
                graph.appendChild(element('line', { x1: xPos(0), y1: top, x2: xPos(0), y2: height - bottom, stroke: '#7890a5', 'stroke-width': 1.5 }));
                const path = samples.map((point, index) => `${index ? 'L' : 'M'}${xPos(point.x).toFixed(2)},${yPos(point.y).toFixed(2)}`).join(' ');
                graph.appendChild(element('path', { d: path, fill: 'none', stroke: '#bd6540', 'stroke-width': 3 }));
                roots.forEach(root => graph.appendChild(element('circle', { cx: xPos(root), cy: yPos(0), r: 5, fill: '#315c7d' })));
                graph.appendChild(element('circle', { cx: xPos(vertexX), cy: yPos(-discriminant / (4 * a)), r: 5, fill: '#963c29' }));
                const description = roots.length
                    ? `Parabola with vertex (${vertexX.toFixed(2)}, ${(-discriminant / (4 * a)).toFixed(2)}) and real roots ${roots.map(root => root.toFixed(2)).join(' and ')}.`
                    : `Parabola with vertex (${vertexX.toFixed(2)}, ${(-discriminant / (4 * a)).toFixed(2)}); it has no real roots.`;
                graphDescription.textContent = description;
                graphCaption.textContent = description;
                graph.setAttribute('aria-label', description);
            }

            function displaySolution(solution) {
                let summaryHTML = `
                    <p><strong>Equation:</strong> ${solution.a}x² + ${solution.b}x + ${solution.c} = 0</p>
                    <p><strong>Discriminant:</strong> ${solution.discriminant.toFixed(2)}</p>
                    <p><strong>Nature of Roots:</strong> ${solution.nature}</p>
                `;
                if (solution.nature === 'Two distinct real roots') {
                    summaryHTML += `
                        <p><strong>x₁:</strong> ${solution.x1.toFixed(4)}</p>
                        <p><strong>x₂:</strong> ${solution.x2.toFixed(4)}</p>
                    `;
                } else if (solution.nature === 'One real root (repeated)') {
                    summaryHTML += `
                        <p><strong>x:</strong> ${solution.x1.toFixed(4)}</p>
                    `;
                } else {
                    summaryHTML += `
                        <p><strong>x₁:</strong> ${solution.realPart.toFixed(4)} + ${solution.imaginaryPart.toFixed(4)}i</p>
                        <p><strong>x₂:</strong> ${solution.realPart.toFixed(4)} - ${solution.imaginaryPart.toFixed(4)}i</p>
                    `;
                }
                solutionSummary.innerHTML = summaryHTML;

                let quickHTML = '';
                if (solution.nature === 'Two distinct real roots') {
                    quickHTML = `
                        <p>The quadratic equation ${solution.a}x² + ${solution.b}x + ${solution.c} = 0 has been solved.</p>
                        <p>The roots are x₁ = ${solution.x1.toFixed(4)} and x₂ = ${solution.x2.toFixed(4)}.</p>
                    `;
                } else if (solution.nature === 'One real root (repeated)') {
                    quickHTML = `
                        <p>The quadratic equation ${solution.a}x² + ${solution.b}x + ${solution.c} = 0 has been solved.</p>
                        <p>The equation has one repeated root: x = ${solution.x1.toFixed(4)}.</p>
                    `;
                } else {
                    quickHTML = `
                        <p>The quadratic equation ${solution.a}x² + ${solution.b}x + ${solution.c} = 0 has been solved.</p>
                        <p>The equation has complex roots: x₁ = ${solution.realPart.toFixed(4)} + ${solution.imaginaryPart.toFixed(4)}i and x₂ = ${solution.realPart.toFixed(4)} - ${solution.imaginaryPart.toFixed(4)}i.</p>
                    `;
                }
                quickContent.innerHTML = quickHTML;

                const quadraticFormulaSteps = getQuadraticFormulaSteps(solution);
                let quadraticHTML = '';
                quadraticFormulaSteps.forEach(step => {
                    quadraticHTML += `<div class="solution-step">${step}</div>`;
                });
                quadraticSteps.innerHTML = quadraticHTML;

                const factorizationMethodSteps = getFactorizationSteps(solution);
                let factorizationHTML = '';
                factorizationMethodSteps.forEach(step => {
                    factorizationHTML += `<div class="solution-step">${step}</div>`;
                });
                factorizationSteps.innerHTML = factorizationHTML;

                let analyzeHTML = `
                    <p><strong>Nature of Roots:</strong> ${solution.nature}</p>
                `;
                if (solution.nature === 'Two distinct real roots') {
                    analyzeHTML += `
                        <p>The discriminant is positive (Δ > 0), so the equation has two distinct real roots.</p>
                        <p><strong>Root 1:</strong> x₁ = ${solution.x1.toFixed(4)}</p>
                        <p><strong>Root 2:</strong> x₂ = ${solution.x2.toFixed(4)}</p>
                    `;
                } else if (solution.nature === 'One real root (repeated)') {
                    analyzeHTML += `
                        <p>The discriminant is zero (Δ = 0), so the equation has one repeated real root.</p>
                        <p><strong>Root:</strong> x = ${solution.x1.toFixed(4)}</p>
                    `;
                } else {
                    analyzeHTML += `
                        <p>The discriminant is negative (Δ < 0), so the equation has two complex conjugate roots.</p>
                        <p><strong>Root 1:</strong> x₁ = ${solution.realPart.toFixed(4)} + ${solution.imaginaryPart.toFixed(4)}i</p>
                        <p><strong>Root 2:</strong> x₂ = ${solution.realPart.toFixed(4)} - ${solution.imaginaryPart.toFixed(4)}i</p>
                    `;
                }
                analyzeContent.innerHTML = analyzeHTML;

                solutionContainer.style.display = 'block';
                activateTab('quick');
            }

            function getQuadraticFormulaSteps(solution) {
                const { a, b, c, discriminant, realPart, imaginaryPart, x1, x2 } = solution;
                const steps = [];
                steps.push(`For the equation: ${a}x² + ${b}x + ${c} = 0`);
                steps.push(`Using the quadratic formula: x = (-b ± √(b² - 4ac))/2a`);
                steps.push(`Substituting the values: a = ${a}, b = ${b}, c = ${c}`);
                steps.push(`Calculate b²: ${b} × ${b} = ${b*b}`);
                steps.push(`Calculate 4ac: 4 × ${a} × ${c} = ${4*a*c}`);
                steps.push(`Calculate the discriminant (b² - 4ac): ${b*b} - ${4*a*c} = ${discriminant}`);
                if (discriminant >= 0) {
                    steps.push(`Calculate √(discriminant): √(${discriminant}) = ${Math.sqrt(discriminant)}`);
                    steps.push(`Calculate -b: -(${b}) = ${-b}`);
                    steps.push(`Calculate 2a: 2 × ${a} = ${2*a}`);
                    if (discriminant > 0) {
                        steps.push(`x₁ = (${-b} + ${Math.sqrt(discriminant)})/${2*a} = ${x1.toFixed(4)}`);
                        steps.push(`x₂ = (${-b} - ${Math.sqrt(discriminant)})/${2*a} = ${x2.toFixed(4)}`);
                    } else {
                        steps.push(`x = ${-b}/${2*a} = ${x1.toFixed(4)}`);
                    }
                } else {
                    steps.push(`Since the discriminant is negative, the roots are complex.`);
                    steps.push(`Calculate √|discriminant|: √|${discriminant}| = ${Math.sqrt(Math.abs(discriminant))}`);
                    steps.push(`Real part = ${-b}/${2*a} = ${realPart.toFixed(4)}`);
                    steps.push(`Imaginary part = ${Math.sqrt(Math.abs(discriminant))}/${2*a} = ${imaginaryPart.toFixed(4)}`);
                    steps.push(`x₁ = ${realPart.toFixed(4)} + ${imaginaryPart.toFixed(4)}i`);
                    steps.push(`x₂ = ${realPart.toFixed(4)} - ${imaginaryPart.toFixed(4)}i`);
                }
                return steps;
            }

            function getFactorizationSteps(solution) {
                const { a, b, c, factorizable, x1, x2 } = solution;
                if (!factorizable) {
                    return ["This quadratic equation is difficult to factorize directly.", "Use the quadratic formula instead."];
                }
                const steps = [];
                steps.push(`Start with the equation: ${a}x² + ${b}x + ${c} = 0`);
                if (a !== 1) {
                    steps.push(`First, divide all terms by ${a} to make the coefficient of x² equal to 1:`);
                    steps.push(`x² + ${b/a}x + ${c/a} = 0`);
                }
                const p = x1 * x2;
                const s = -x1 - x2;
                steps.push(`We need to find two numbers that multiply to give ${p.toFixed(2)} and add to give ${s.toFixed(2)}`);
                const formatRoot = (root) => {
                    if (Math.abs(root) < 1e-10) return 0;
                    if (isNearInteger(root)) return Math.round(root);
                    return root.toFixed(2);
                };
                const r1 = formatRoot(x1);
                const r2 = formatRoot(x2);
                steps.push(`The two numbers are ${-r1} and ${-r2}`);
                steps.push(`Rewriting the middle term: ${a}x² + ${a}x(${-r1}) + ${a}x(${-r2}) + ${c} = 0`);
                if (a === 1) {
                    steps.push(`Factorized form: (x - (${r1}))(x - (${r2})) = 0`);
                    steps.push(`Simplified: (x - ${r1})(x - ${r2}) = 0`);
                } else {
                    steps.push(`Factorized form: ${a}(x - (${r1}))(x - (${r2})) = 0`);
                    steps.push(`Simplified: ${a}(x - ${r1})(x - ${r2}) = 0`);
                }
                steps.push(`Therefore, x = ${r1} or x = ${r2}`);
                return steps;
            }

            function isFactorizableQuadratic(a, b, c, x1, x2) {
                const tolerance = 1e-10;
                const isAlmostInteger = (num) => Math.abs(Math.round(num) - num) < tolerance;
                if (Number.isInteger(a) && Number.isInteger(b) && Number.isInteger(c)) {
                    if (isAlmostInteger(x1) && isAlmostInteger(x2)) {
                        return true;
                    }
                    for (let denom = 2; denom <= 10; denom++) {
                        if (isAlmostInteger(x1 * denom) && isAlmostInteger(x2 * denom)) {
                            return true;
                        }
                    }
                }
                return false;
            }

            function isNearInteger(num) {
                return Math.abs(Math.round(num) - num) < 1e-10;
            }
        });
