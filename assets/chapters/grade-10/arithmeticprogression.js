document.addEventListener('DOMContentLoaded', function() {
            toggleNthTermFields();
            toggleSumFields();
            toggleDiffFields();
            calculateNthTerm();
            document.getElementById('ap-example')?.addEventListener('click', function() {
                document.getElementById('nth-unknown').value = 'an';
                document.getElementById('nth-a').value = '2';
                document.getElementById('nth-d').value = '3';
                document.getElementById('nth-n').value = '10';
                toggleNthTermFields();
                calculateNthTerm();
            });
        });

        function openTab(evt, tabName) {
            let tabcontent = document.getElementsByClassName("tab-content");
            for (let i = 0; i < tabcontent.length; i++) {
                tabcontent[i].classList.remove("active");
            }

            let tablinks = document.getElementsByClassName("tab-button");
            for (let i = 0; i < tablinks.length; i++) {
                tablinks[i].classList.remove("active");
            }

            document.getElementById(tabName).classList.add("active");
            evt.currentTarget.classList.add("active");

            if (tabName === "nthTerm") {
                toggleNthTermFields();
            } else if (tabName === "sumOfTerms") {
                toggleSumFields();
            } else if (tabName === "commonDiff") {
                toggleDiffFields();
            }
        }

        function toggleNthTermFields() {
            const unknown = document.getElementById('nth-unknown').value;
            document.getElementById('nth-a').disabled = false;
            document.getElementById('nth-d').disabled = false;
            document.getElementById('nth-n').disabled = false;
            document.getElementById('nth-an').disabled = false;
            document.getElementById('nth-' + unknown).disabled = true;
        }

        function toggleSumFields() {
            const unknown = document.getElementById('sum-unknown').value;
            document.getElementById('sum-a').disabled = false;
            document.getElementById('sum-d').disabled = false;
            document.getElementById('sum-n').disabled = false;
            document.getElementById('sum-sn').disabled = false;
            document.getElementById('sum-' + unknown).disabled = true;
        }

        function toggleDiffFields() {
            const method = document.getElementById('diff-method').value;
            document.getElementById('consecutive-method').style.display = method === 'consecutive' ? 'block' : 'none';
            document.getElementById('firstNth-method').style.display = method === 'firstNth' ? 'block' : 'none';
        }

        function calculateNthTerm() {
            const unknown = document.getElementById('nth-unknown').value;
            let a, d, n, an;

            if (unknown !== 'a') a = parseFloat(document.getElementById('nth-a').value);
            if (unknown !== 'd') d = parseFloat(document.getElementById('nth-d').value);
            if (unknown !== 'n') n = Number(document.getElementById('nth-n').value);
            if (unknown !== 'an') an = parseFloat(document.getElementById('nth-an').value);

            if (unknown !== 'n' && n < 1) {
                alert("Position (n) must be at least 1.");
                return;
            }

            const requiredInputs = ['a', 'd', 'n', 'an'].filter(input => input !== unknown);
            for (const input of requiredInputs) {
                const value = input === 'a' ? a : input === 'd' ? d : input === 'n' ? n : an;
                if (!Number.isFinite(value)) {
                    alert(`Please enter a valid value for ${input === 'a' ? 'First Term (a)' : input === 'd' ? 'Common Difference (d)' : input === 'n' ? 'Position (n)' : 'nth Term (aₙ)'}`);
                    return;
                }
            }
            if (unknown !== 'n' && (!Number.isInteger(n) || n < 1)) {
                alert("Position (n) must be a positive integer.");
                return;
            }

            let result, steps;
            if (unknown === 'an') {
                result = a + (n - 1) * d;
                steps = `
                    <p>aₙ = a + (n-1)d</p>
                    <p>aₙ = ${a} + (${n}-1) × ${d}</p>
                    <p>aₙ = ${a} + ${n-1} × ${d}</p>
                    <p>aₙ = ${a} + ${(n-1)*d}</p>
                    <p>aₙ = ${result}</p>
                `;
                document.getElementById('nth-value').textContent = `nth Term (a${n}) = ${result}`;
            } else if (unknown === 'a') {
                result = an - (n - 1) * d;
                steps = `
                    <p>a = aₙ - (n-1)d</p>
                    <p>a = ${an} - (${n}-1) × ${d}</p>
                    <p>a = ${an} - ${n-1} × ${d}</p>
                    <p>a = ${an} - ${(n-1)*d}</p>
                    <p>a = ${result}</p>
                `;
                document.getElementById('nth-value').textContent = `First Term (a) = ${result}`;
            } else if (unknown === 'd') {
                result = (an - a) / (n - 1);
                steps = `
                    <p>d = (aₙ - a) / (n-1)</p>
                    <p>d = (${an} - ${a}) / (${n}-1)</p>
                    <p>d = ${an-a} / ${n-1}</p>
                    <p>d = ${result}</p>
                `;
                document.getElementById('nth-value').textContent = `Common Difference (d) = ${result}`;
            } else if (unknown === 'n') {
                if (d === 0) {
                    alert(an === a
                        ? "Every position has the same term, so the position cannot be determined."
                        : "The requested term is not in this constant sequence.");
                    return;
                }
                result = (an - a) / d + 1;
                const position = Math.round(result);
                if (!Number.isFinite(result) || position < 1 || Math.abs(result - position) > 0.0000001) {
                    alert("The requested value is not a term at a positive integer position.");
                    return;
                }
                result = position;
                steps = `
                    <p>n = (aₙ - a) / d + 1</p>
                    <p>n = (${an} - ${a}) / ${d} + 1</p>
                    <p>n = ${an-a} / ${d} + 1</p>
                    <p>n = ${(an-a)/d} + 1</p>
                    <p>n = ${result}</p>
                `;
                document.getElementById('nth-value').textContent = `Position (n) = ${result}`;
            }

            document.getElementById('nth-' + unknown).value = result;
            document.getElementById('nth-result').style.display = 'block';
            document.getElementById('nth-steps').innerHTML = steps;

            if (unknown === 'a') a = result;
            if (unknown === 'd') d = result;
            if (unknown === 'n') n = Math.round(result);
            if (unknown === 'an') an = result;

            drawAPGraph(a, d, n);
        }

        function calculateSum() {
            const unknown = document.getElementById('sum-unknown').value;
            let a, d, n, sn;

            if (unknown !== 'a') a = parseFloat(document.getElementById('sum-a').value);
            if (unknown !== 'd') d = parseFloat(document.getElementById('sum-d').value);
            if (unknown !== 'n') n = Number(document.getElementById('sum-n').value);
            if (unknown !== 'sn') sn = parseFloat(document.getElementById('sum-sn').value);

            if (unknown !== 'n' && n < 1) {
                alert("Number of terms (n) must be at least 1.");
                return;
            }

            const requiredInputs = ['a', 'd', 'n', 'sn'].filter(input => input !== unknown);
            for (const input of requiredInputs) {
                const value = input === 'a' ? a : input === 'd' ? d : input === 'n' ? n : sn;
                if (!Number.isFinite(value)) {
                    alert(`Please enter a valid value for ${input === 'a' ? 'First Term (a)' : input === 'd' ? 'Common Difference (d)' : input === 'n' ? 'Number of Terms (n)' : 'Sum (Sₙ)'}`);
                    return;
                }
            }
            if (unknown !== 'n' && (!Number.isInteger(n) || n < 1)) {
                alert("Number of terms (n) must be a positive integer.");
                return;
            }

            let result, steps, lastTerm, possiblePositions;
            if (unknown === 'sn') {
                lastTerm = a + (n - 1) * d;
                result = (n / 2) * (2 * a + (n - 1) * d);
                steps = `
                    <p>Formula: Sₙ = n/2[2a + (n-1)d]</p>
                    <p>S${n} = ${n}/2[2×${a} + (${n}-1)×${d}]</p>
                    <p>S${n} = ${n}/2[${2*a} + ${n-1}×${d}]</p>
                    <p>S${n} = ${n}/2[${2*a} + ${(n-1)*d}]</p>
                    <p>S${n} = ${n}/2[${2*a + (n-1)*d}]</p>
                    <p>S${n} = ${n/2} × ${2*a + (n-1)*d}</p>
                    <p>S${n} = ${result}</p>
                    <br>
                    <p>Alternative Formula: Sₙ = n/2(a + aₙ)</p>
                    <p>Last term (a${n}) = ${lastTerm}</p>
                    <p>S${n} = ${n}/2(${a} + ${lastTerm})</p>
                    <p>S${n} = ${n}/2(${a + lastTerm})</p>
                    <p>S${n} = ${n/2} × ${a + lastTerm}</p>
                    <p>S${n} = ${(n/2) * (a + lastTerm)}</p>
                `;
                document.getElementById('sum-value').textContent = `Sum (S${n}) = ${result}`;
            } else if (unknown === 'a') {
                result = (2 * sn / n - (n - 1) * d) / 2;
                lastTerm = result + (n - 1) * d;
                steps = `
                    <p>From: Sₙ = n/2[2a + (n-1)d]</p>
                    <p>Rearranging to solve for a:</p>
                    <p>2a + (n-1)d = 2Sₙ/n</p>
                    <p>2a = 2Sₙ/n - (n-1)d</p>
                    <p>a = (2Sₙ/n - (n-1)d) / 2</p>
                    <p>a = (2×${sn}/${n} - (${n}-1)×${d}) / 2</p>
                    <p>a = (${2*sn/n} - ${(n-1)*d}) / 2</p>
                    <p>a = ${(2*sn/n - (n-1)*d) / 2}</p>
                    <p>a = ${result}</p>
                `;
                document.getElementById('sum-value').textContent = `First Term (a) = ${result}`;
            } else if (unknown === 'd') {
                result = (2 * sn / n - 2 * a) / (n - 1);
                lastTerm = a + (n - 1) * result;
                steps = `
                    <p>From: Sₙ = n/2[2a + (n-1)d]</p>
                    <p>Rearranging to solve for d:</p>
                    <p>2a + (n-1)d = 2Sₙ/n</p>
                    <p>(n-1)d = 2Sₙ/n - 2a</p>
                    <p>d = (2Sₙ/n - 2a) / (n-1)</p>
                    <p>d = (2×${sn}/${n} - 2×${a}) / (${n}-1)</p>
                    <p>d = (${2*sn/n} - ${2*a}) / ${n-1}</p>
                    <p>d = ${2*sn/n - 2*a} / ${n-1}</p>
                    <p>d = ${(2*sn/n - 2*a) / (n-1)}</p>
                `;
                document.getElementById('sum-value').textContent = `Common Difference (d) = ${result}`;
            } else if (unknown === 'n') {
                if (d === 0) {
                    if (a === 0) {
                        alert(sn === 0
                            ? "Every positive number of terms has a sum of zero, so n cannot be determined."
                            : "No number of terms gives this sum for a zero sequence.");
                        return;
                    }
                    result = sn / a;
                    if (!Number.isInteger(result) || result < 1) {
                        alert("The sum does not correspond to a positive integer number of terms.");
                        return;
                    }
                    possiblePositions = [result];
                    steps = `
                        <p>Since d = 0, every term equals a and Sₙ = n × a.</p>
                        <p>n = Sₙ / a = ${sn} / ${a} = ${result}</p>
                    `;
                } else {
                    const A = d / 2;
                    const B = a - d / 2;
                    const C = -sn;
                    const discriminant = B * B - 4 * A * C;
                    if (discriminant < 0) {
                        alert("No real solution exists with these values.");
                        return;
                    }

                    const n1 = (-B + Math.sqrt(discriminant)) / (2 * A);
                    const n2 = (-B - Math.sqrt(discriminant)) / (2 * A);
                    possiblePositions = [...new Set([n1, n2]
                        .filter(value => Number.isFinite(value) && value >= 1 && Math.abs(value - Math.round(value)) < 0.0001)
                        .map(Math.round))].sort((first, second) => first - second);
                    if (possiblePositions.length === 0) {
                        alert("The sum does not correspond to a positive integer number of terms.");
                        return;
                    }
                    result = possiblePositions[0];
                    steps = `
                        <p>From: Sₙ = n/2[2a + (n-1)d]</p>
                        <p>Rearranging: (d/2)n² + (a-d/2)n - Sₙ = 0</p>
                        <p>Using the quadratic formula gives n₁ = ${n1} and n₂ = ${n2}.</p>
                        <p>Possible positive integer value(s) for n: ${possiblePositions.join(' or ')}.</p>
                    `;
                }
                lastTerm = a + (result - 1) * d;
                steps += `<p>Last term (a${result}) = ${lastTerm}</p>`;
                document.getElementById('sum-value').textContent = `Number of Terms (n) = ${possiblePositions.join(' or ')}`;
            }

            document.getElementById('sum-' + unknown).value = result;
            document.getElementById('sum-result').style.display = 'block';
            document.getElementById('sum-steps').innerHTML = steps;

            if (unknown === 'a') a = result;
            if (unknown === 'd') d = result;
            if (unknown === 'n') n = Math.round(result);
            if (unknown === 'sn') sn = result;

            drawAPGraph(a, d, n);
        }

        function calculateCommonDiff() {
            const method = document.getElementById('diff-method').value;
            let result, steps;

            if (method === 'consecutive') {
                const an = parseFloat(document.getElementById('diff-an').value);
                const an1 = parseFloat(document.getElementById('diff-an1').value);

                if (isNaN(an) || isNaN(an1)) {
                    alert("Please enter valid values for both terms.");
                    return;
                }

                result = an - an1;
                steps = `
                    <p>d = aₙ - aₙ₋₁</p>
                    <p>d = ${an} - ${an1}</p>
                    <p>d = ${result}</p>
                `;
            } else {
                const a = parseFloat(document.getElementById('diff-first').value);
                const an = parseFloat(document.getElementById('diff-nth').value);
                const n = Number(document.getElementById('diff-pos').value);

                if (![a, an, n].every(Number.isFinite) || !Number.isInteger(n) || n < 2) {
                    alert("Please enter valid values for first term, nth term, and position (n ≥ 2).");
                    return;
                }

                result = (an - a) / (n - 1);
                steps = `
                    <p>d = (aₙ - a) / (n - 1)</p>
                    <p>d = (${an} - ${a}) / (${n} - 1)</p>
                    <p>d = ${an - a} / ${n - 1}</p>
                    <p>d = ${result}</p>
                `;
            }

            document.getElementById('diff-value').textContent = `Common Difference (d) = ${result}`;
            document.getElementById('diff-result').style.display = 'block';
            document.getElementById('diff-steps').innerHTML = steps;

            if (method === 'consecutive') {
                const a = parseFloat(document.getElementById('diff-an1').value);
                const n = 5;
                drawAPGraph(a, result, n);
            } else {
                const a = parseFloat(document.getElementById('diff-first').value);
                const n = parseInt(document.getElementById('diff-pos').value);
                drawAPGraph(a, result, n);
            }
        }

        function toggleSteps(id) {
            const stepsDiv = document.getElementById(id);
            stepsDiv.style.display = (stepsDiv.style.display === 'none' || stepsDiv.style.display === '') ? 'block' : 'none';
        }

        function drawAPGraph(a, d, n) {
            const svg = document.getElementById('graph');
            const termCount = Math.floor(n);
            if (!Number.isFinite(a) || !Number.isFinite(d) || !Number.isSafeInteger(termCount) || termCount < 1) {
                svg.replaceChildren();
                return;
            }

            svg.dataset.graphA = a;
            svg.dataset.graphD = d;
            svg.dataset.graphN = termCount;
            const width = svg.clientWidth || 600;
            const height = svg.clientHeight || 300;
            const padding = 40;
            const pointCount = Math.min(termCount, 60);
            const terms = Array.from({ length: pointCount }, (_, i) => {
                const index = pointCount === 1 ? 0 : Math.round(i * (termCount - 1) / (pointCount - 1));
                return { index, value: a + index * d };
            });
            if (terms.some(point => !Number.isFinite(point.value))) {
                svg.replaceChildren();
                return;
            }
            const minTerm = Math.min(...terms.map(point => point.value), 0);
            const maxTerm = Math.max(...terms.map(point => point.value), 0);
            const yRange = Math.max(Math.abs(minTerm), Math.abs(maxTerm)) || 1;
            const xScale = (width - 2 * padding) / Math.max(1, termCount - 1);
            const yScale = (height - 2 * padding) / (2 * yRange);
            const yZero = height / 2;
            const fragment = document.createDocumentFragment();
            const makeLine = (x1, y1, x2, y2, className) => {
                const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line.setAttribute('x1', x1);
                line.setAttribute('y1', y1);
                line.setAttribute('x2', x2);
                line.setAttribute('y2', y2);
                line.setAttribute('class', className);
                fragment.appendChild(line);
            };
            const makeText = (x, y, text, className, anchor = 'middle') => {
                const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
                label.setAttribute('x', x);
                label.setAttribute('y', y);
                label.setAttribute('text-anchor', anchor);
                label.setAttribute('class', className);
                label.textContent = text;
                fragment.appendChild(label);
            };

            for (const point of terms) {
                const x = padding + point.index * xScale;
                makeLine(x, padding, x, height - padding, 'grid-line');
                makeText(x, height - 8, String(point.index + 1), 'term-label');
            }
            const yStep = yRange / 5;
            for (let value = -yRange; value <= yRange + yStep / 2; value += yStep) {
                const y = yZero - value * yScale;
                makeLine(padding, y, width - padding, y, value === 0 ? 'axis-line' : 'grid-line');
                if (value !== 0) makeText(padding - 6, y + 4, Number(value.toPrecision(3)).toString(), 'term-label', 'end');
            }
            makeLine(padding, padding, padding, height - padding, 'axis-line');

            let previous = null;
            for (const point of terms) {
                const x = termCount === 1 ? width / 2 : padding + point.index * xScale;
                const y = yZero - point.value * yScale;
                if (previous) makeLine(previous.x, previous.y, x, y, 'ap-line');
                const marker = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                marker.setAttribute('cx', x);
                marker.setAttribute('cy', y);
                marker.setAttribute('r', '4');
                marker.setAttribute('class', 'point');
                fragment.appendChild(marker);
                makeText(x, y - 8, String(Number(point.value.toPrecision(4))), 'term-label');
                previous = { x, y };
            }
            if (termCount > pointCount) {
                makeText(width / 2, 16, `Showing ${pointCount} representative terms`, 'term-label');
            }

            svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
            svg.replaceChildren(fragment);
        }

        if ('ResizeObserver' in window) {
            const graph = document.getElementById('graph');
            new ResizeObserver(() => {
                if (graph.dataset.graphN) {
                    drawAPGraph(Number(graph.dataset.graphA), Number(graph.dataset.graphD), Number(graph.dataset.graphN));
                }
            }).observe(graph);
        }
