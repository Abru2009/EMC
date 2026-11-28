document.addEventListener('DOMContentLoaded', () => {
            document.querySelectorAll('input[type="number"]').forEach(input => {
                input.addEventListener('input', updatePolynomialDisplays);
            });
            document.getElementById('input-zeroes').addEventListener('input', updateCreatePolynomialDisplay);
            updatePolynomialDisplays();
            updateCreatePolynomialDisplay();
        });
        
        function updatePolynomialDisplays() {
            updateDisplay('zero', 'zero-polynomial');
            updateDisplay('coef', 'coef-polynomial');
            updateDisplay('factor', 'factor-polynomial');
        }
        
        function updateDisplay(prefix, displayId) {
            const a = parseFloat(document.getElementById(`${prefix}-a`)?.value) || 0;
            const b = parseFloat(document.getElementById(`${prefix}-b`)?.value) || 0;
            const c = parseFloat(document.getElementById(`${prefix}-c`)?.value) || 0;
            let polynomialStr = "p(x) = ";
            
            if (a === 0 && b === 0 && c === 0) {
                polynomialStr += "0";
            } else {
                if (a !== 0) {
                    polynomialStr += a === 1 ? "x²" : a === -1 ? "-x²" : `${a}x²`;
                }
                if (b !== 0) {
                    if (a !== 0) polynomialStr += b > 0 ? " + " : " - ";
                    else if (b < 0) polynomialStr += "-";
                    polynomialStr += Math.abs(b) === 1 ? "x" : `${Math.abs(b)}x`;
                }
                if (c !== 0) {
                    if (a !== 0 || b !== 0) polynomialStr += c > 0 ? " + " : " - ";
                    else if (c < 0) polynomialStr += "-";
                    polynomialStr += Math.abs(c);
                }
                if (polynomialStr === "p(x) = ") polynomialStr += "0";
            }
            
            const displayElement = document.getElementById(displayId);
            if (displayElement) displayElement.textContent = polynomialStr;
        }
        
        function updateCreatePolynomialDisplay() {
            const input = document.getElementById("input-zeroes").value;
            const displayElement = document.getElementById("create-polynomial");
            let polynomialStr = "p(x) = ";
            
            const zeroes = input.split(",").map(z => parseFloat(z.trim())).filter(z => !isNaN(z));
            if (zeroes.length === 0) {
                polynomialStr += "Enter valid zeroes";
            } else if (zeroes.length > 2) {
                polynomialStr += "Only up to 2 zeroes supported";
            } else {
                if (zeroes.length === 1) {
                    polynomialStr += `(x - ${zeroes[0]})²`;
                } else {
                    polynomialStr += `(x - ${zeroes[0]})(x - ${zeroes[1]})`;
                }
            }
            
            if (displayElement) displayElement.textContent = polynomialStr;
        }
        
        function openTab(evt, tabName) {
            const tabcontent = document.getElementsByClassName("tabcontent");
            for (let i = 0; i < tabcontent.length; i++) tabcontent[i].style.display = "none";
            const tablinks = document.getElementsByClassName("tablinks");
            for (let i = 0; i < tablinks.length; i++) tablinks[i].className = tablinks[i].className.replace(" active", "");
            document.getElementById(tabName).style.display = "block";
            evt.currentTarget.className += " active";
            updatePolynomialDisplays();
            if (tabName === 'from-zeroes') updateCreatePolynomialDisplay();
        }
        
        function showMethod(evt, methodId) {
            const methodContents = document.getElementsByClassName("method-content");
            for (let i = 0; i < methodContents.length; i++) methodContents[i].className = methodContents[i].className.replace(" active", "");
            const methodTabs = document.getElementsByClassName("method-tab");
            for (let i = 0; i < methodTabs.length; i++) methodTabs[i].className = methodTabs[i].className.replace(" active", "");
            document.getElementById(methodId).className += " active";
            evt.currentTarget.className += " active";
        }
        
        function findZeroes() {
            const a = parseFloat(document.getElementById("zero-a").value) || 0;
            const b = parseFloat(document.getElementById("zero-b").value) || 0;
            const c = parseFloat(document.getElementById("zero-c").value) || 0;
            const resultDiv = document.getElementById("zeroes-result");
            
            resultDiv.innerHTML = "";
            clearZeroesGraph();
            
            if (a === 0) {
                if (b === 0) {
                    resultDiv.innerHTML = c === 0 ? "All real numbers are zeroes (polynomial = 0)" : "No zeroes exist (constant polynomial)";
                } else {
                    const zero = -c / b;
                    resultDiv.innerHTML = `The polynomial is linear.<br>The zero is: ${zero.toFixed(3)}`;
                    plotGraph(a, b, c, [zero]);
                }
                return;
            }
            
            const discriminant = b * b - 4 * a * c;
            let zeroes = [];
            
            if (discriminant > 0) {
                const zero1 = (-b + Math.sqrt(discriminant)) / (2 * a);
                const zero2 = (-b - Math.sqrt(discriminant)) / (2 * a);
                zeroes = [zero1, zero2];
                resultDiv.innerHTML = `
                    <strong>Two real zeroes:</strong><br>
                    α = ${zero1.toFixed(3)}<br>
                    β = ${zero2.toFixed(3)}<br><br>
                    <strong>Verification:</strong><br>
                    Sum of zeroes (α + β) = ${(zero1 + zero2).toFixed(3)} = ${(-b/a).toFixed(3)} = -b/a<br>
                    Product of zeroes (α × β) = ${(zero1 * zero2).toFixed(3)} = ${(c/a).toFixed(3)} = c/a
                `;
            } else if (discriminant === 0) {
                const zero = -b / (2 * a);
                zeroes = [zero];
                resultDiv.innerHTML = `
                    <strong>One real zero (repeated):</strong><br>
                    α = β = ${zero.toFixed(3)}<br><br>
                    <strong>Verification:</strong><br>
                    Sum of zeroes (α + β) = ${(zero + zero).toFixed(3)} = ${(-b/a).toFixed(3)} = -b/a<br>
                    Product of zeroes (α × β) = ${(zero * zero).toFixed(3)} = ${(c/a).toFixed(3)} = c/a
                `;
            } else {
                const realPart = -b / (2 * a);
                const imagPart = Math.sqrt(Math.abs(discriminant)) / (2 * a);
                resultDiv.innerHTML = `
                    <strong>No real zeroes, two complex zeroes:</strong><br>
                    α = ${realPart.toFixed(3)} + ${imagPart.toFixed(3)}i<br>
                    β = ${realPart.toFixed(3)} - ${imagPart.toFixed(3)}i<br><br>
                    <strong>Verification:</strong><br>
                    Sum of zeroes (α + β) = ${(2 * realPart).toFixed(3)} = ${(-b/a).toFixed(3)} = -b/a<br>
                    Product of zeroes (α × β) = ${(realPart * realPart + imagPart * imagPart).toFixed(3)} = ${(c/a).toFixed(3)} = c/a
                `;
            }
            plotGraph(a, b, c, zeroes);
        }
        
        function clearZeroesGraph() {
            const graph = document.getElementById("zeroes-graph");
            graph.querySelectorAll(".grid-line, .label, .point, .point-label").forEach(el => el.remove());
            const canvas = document.getElementById("quadratic-curve");
            const ctx = canvas.getContext("2d");
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            delete graph.dataset.a;
            delete graph.dataset.b;
            delete graph.dataset.c;
            delete graph.dataset.zeroes;
        }
        
        function plotGraph(a, b, c, zeroes) {
            const graph = document.getElementById("zeroes-graph");
            const canvas = document.getElementById("quadratic-curve");
            const ctx = canvas.getContext("2d");
            graph.querySelectorAll(".grid-line, .label, .point, .point-label").forEach(el => el.remove());
            const width = graph.clientWidth;
            const height = graph.clientHeight;
            const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(width * pixelRatio);
            canvas.height = Math.round(height * pixelRatio);
            ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
            graph.dataset.a = a;
            graph.dataset.b = b;
            graph.dataset.c = c;
            graph.dataset.zeroes = JSON.stringify(zeroes);
            const centerX = width / 2;
            const centerY = height / 2;
            
            const vertexX = a !== 0 ? -b / (2 * a) : 0;
            const vertexY = a * vertexX * vertexX + b * vertexX + c;
            const maxX = Math.max(Math.abs(vertexX) + 2, ...zeroes.map(Math.abs)) + 1;
            const maxY = Math.max(Math.abs(vertexY), Math.abs(a * maxX * maxX + b * maxX + c)) + 1;
            if (![width, height, maxX, maxY].every(Number.isFinite) || width <= 0 || height <= 0) return;
            const scaleX = width / (2 * maxX);
            const scaleY = height / (2 * maxY);
            const gridStepX = Math.max(1, Math.ceil(2 * maxX / 30));
            const gridStepY = Math.max(1, Math.ceil(2 * maxY / 20));
            
            for (let i = -Math.ceil(maxX / gridStepX) * gridStepX; i <= maxX; i += gridStepX) {
                const xPos = centerX + i * scaleX;
                const grid = document.createElement("div");
                grid.className = "grid-line vertical";
                grid.style.left = `${xPos}px`;
                graph.appendChild(grid);
                if (i !== 0) {
                    const label = document.createElement("div");
                    label.className = "label";
                    label.textContent = i;
                    label.style.left = `${xPos}px`;
                    label.style.top = `${centerY + 5}px`;
                    graph.appendChild(label);
                }
            }
            for (let i = -Math.ceil(maxY / gridStepY) * gridStepY; i <= maxY; i += gridStepY) {
                const yPos = centerY - i * scaleY;
                const grid = document.createElement("div");
                grid.className = "grid-line horizontal";
                grid.style.top = `${yPos}px`;
                graph.appendChild(grid);
                if (i !== 0) {
                    const label = document.createElement("div");
                    label.className = "label";
                    label.textContent = i;
                    label.style.left = `${centerX + 5}px`;
                    label.style.top = `${yPos}px`;
                    graph.appendChild(label);
                }
            }

            const zeroesGraph = document.getElementById("zeroes-graph");
            if ('ResizeObserver' in window) {
                new ResizeObserver(() => {
                    if (zeroesGraph.dataset.zeroes) {
                        plotGraph(
                            Number(zeroesGraph.dataset.a),
                            Number(zeroesGraph.dataset.b),
                            Number(zeroesGraph.dataset.c),
                            JSON.parse(zeroesGraph.dataset.zeroes)
                        );
                    }
                }).observe(zeroesGraph);
            }
            
            ctx.beginPath();
            ctx.strokeStyle = "#1a73e8";
            ctx.lineWidth = 2;
            for (let xPixel = 0; xPixel <= width; xPixel++) {
                const x = (xPixel - centerX) / scaleX;
                const y = a * x * x + b * x + c;
                const yPixel = centerY - y * scaleY;
                if (xPixel === 0) ctx.moveTo(xPixel, yPixel);
                else ctx.lineTo(xPixel, yPixel);
            }
            ctx.stroke();
            
            zeroes.forEach(zero => {
                const xPos = centerX + zero * scaleX;
                const yPos = centerY;
                if (xPos >= 0 && xPos <= width && yPos >= 0 && yPos <= height) {
                    const point = document.createElement("div");
                    point.className = "point";
                    point.style.left = `${xPos}px`;
                    point.style.top = `${yPos}px`;
                    graph.appendChild(point);
                    const label = document.createElement("div");
                    label.className = "point-label";
                    label.textContent = zero.toFixed(2);
                    label.style.left = `${xPos}px`;
                    label.style.top = `${yPos}px`;
                    graph.appendChild(label);
                }
            });
        }
        
        function checkRelationship() {
            const a = parseFloat(document.getElementById("coef-a").value) || 0;
            const b = parseFloat(document.getElementById("coef-b").value) || 0;
            const c = parseFloat(document.getElementById("coef-c").value) || 0;
            const resultDiv = document.getElementById("coefficient-result");
            
            resultDiv.innerHTML = "";
            
            if (a === 0) {
                if (b === 0) {
                    resultDiv.innerHTML = "Not a polynomial with degree > 0.";
                } else {
                    const zero = -c / b;
                    resultDiv.innerHTML = `Linear polynomial: Zero = ${zero.toFixed(3)}<br>No quadratic relationship to verify.`;
                }
                return;
            }
            
            const discriminant = b * b - 4 * a * c;
            let sumZeroes, productZeroes;
            
            if (discriminant >= 0) {
                const zero1 = (-b + Math.sqrt(discriminant)) / (2 * a);
                const zero2 = (-b - Math.sqrt(discriminant)) / (2 * a);
                sumZeroes = zero1 + zero2;
                productZeroes = zero1 * zero2;
            } else {
                const realPart = -b / (2 * a);
                const imagPart = Math.sqrt(Math.abs(discriminant)) / (2 * a);
                sumZeroes = 2 * realPart;
                productZeroes = realPart * realPart + imagPart * imagPart;
            }
            
            resultDiv.innerHTML = `
                <strong>Relationship Verification:</strong><br>
                Sum of zeroes (α + β) = ${sumZeroes.toFixed(3)} = ${(-b/a).toFixed(3)} = -b/a<br>
                Product of zeroes (α × β) = ${productZeroes.toFixed(3)} = ${(c/a).toFixed(3)} = c/a
            `;
        }
        
        function factorizePolynomial() {
            const a = parseFloat(document.getElementById("factor-a").value) || 0;
            const b = parseFloat(document.getElementById("factor-b").value) || 0;
            const c = parseFloat(document.getElementById("factor-c").value) || 0;
            const resultDiv = document.getElementById("factorization-result");
            
            resultDiv.innerHTML = "";
            
            if (a === 0) {
                if (b === 0) {
                    resultDiv.innerHTML = c === 0 ? "p(x) = 0" : `p(x) = ${c}`;
                } else {
                    resultDiv.innerHTML = `Linear polynomial: p(x) = ${b}x + ${c} = ${b}(x + ${c/b})`;
                }
                return;
            }
            
            const discriminant = b * b - 4 * a * c;
            
            if (discriminant > 0) {
                const zero1 = (-b + Math.sqrt(discriminant)) / (2 * a);
                const zero2 = (-b - Math.sqrt(discriminant)) / (2 * a);
                resultDiv.innerHTML = `<strong>Factorized Form:</strong><br>p(x) = ${a}(x - ${zero1.toFixed(3)})(x - ${zero2.toFixed(3)})`;
            } else if (discriminant === 0) {
                const zero = -b / (2 * a);
                resultDiv.innerHTML = `<strong>Factorized Form:</strong><br>p(x) = ${a}(x - ${zero.toFixed(3)})²`;
            } else {
                resultDiv.innerHTML = "Cannot be factorized into real linear factors (complex roots).";
            }
            
            const ac = a * c;
            if (Number.isInteger(b) && Number.isInteger(ac) && discriminant >= 0) {
                const rootDifference = Math.sqrt(discriminant);
                const p = (b + rootDifference) / 2;
                const q = (b - rootDifference) / 2;
                if (Number.isInteger(p) && Number.isInteger(q) && p * q === ac) {
                    resultDiv.innerHTML += `<br><strong>Splitting Middle Term:</strong><br>p(x) = ${a}x² + ${p}x + ${q}x + ${c}<br>= (${a}x + ${p})(x + ${q / a})`;
                }
            }
        }
        
        function createFromZeroes() {
            const input = document.getElementById("input-zeroes").value;
            const resultDiv = document.getElementById("create-result");
            resultDiv.innerHTML = "";
            
            const zeroes = input.split(",").map(z => parseFloat(z.trim())).filter(z => !isNaN(z));
            
            if (zeroes.length === 0) {
                resultDiv.innerHTML = "Please enter valid zeroes.";
                return;
            }
            
            if (zeroes.length > 2) {
                resultDiv.innerHTML = "Only quadratic polynomials (up to 2 zeroes) are supported.";
                return;
            }
            
            let polynomial = "p(x) = ";
            let a = 1;
            
            if (zeroes.length === 1) {
                polynomial += `(x - ${zeroes[0]})²`;
                resultDiv.innerHTML = `
                    <strong>Polynomial:</strong><br>
                    ${polynomial}<br>
                    Expanded: p(x) = x² - ${(2 * zeroes[0]).toFixed(3)}x + ${(zeroes[0] * zeroes[0]).toFixed(3)}
                `;
            } else {
                polynomial += `(x - ${zeroes[0]})(x - ${zeroes[1]})`;
                const sum = zeroes[0] + zeroes[1];
                const product = zeroes[0] * zeroes[1];
                resultDiv.innerHTML = `
                    <strong>Polynomial:</strong><br>
                    ${polynomial}<br>
                    Expanded: p(x) = x² - ${sum.toFixed(3)}x + ${product.toFixed(3)}
                `;
            }
            updateCreatePolynomialDisplay();
        }
