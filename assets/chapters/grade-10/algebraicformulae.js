function updateInputs() {
            const formula = document.getElementById('formulaSelect').value;
            const xInput = document.getElementById('xInput');
            const formulaDisplay = document.getElementById('formulaDisplay');
            formulaDisplay.style.display = 'block';

            xInput.style.display = formula === 'xab' ? 'block' : 'none';

            const formulas = {
                'ab2': '(a + b)² = a² + 2ab + b²',
                'a_b2': '(a - b)² = a² - 2ab + b²',
                'a2_b2': 'a² - b² = (a - b)(a + b)',
                'ab3': '(a + b)³ = a³ + 3a²b + 3ab² + b³',
                'a_b3': '(a - b)³ = a³ - 3a²b + 3ab² - b³',
                'a3_b3': 'a³ - b³ = (a - b)(a² + ab + b²)',
                'a3b3': 'a³ + b³ = (a + b)(a² - ab + b²)',
                'a2b2': 'a² + b² = (a + b)² - 2ab  or  (a - b)² + 2ab',
                'xab': '(x + a)(x + b) = x² + (a + b)x + ab'
            };
            formulaDisplay.innerHTML = formula ? `<p><strong>Formula:</strong></p><p>${formulas[formula]}</p>` : '';
        }

        function calculate() {
            const formula = document.getElementById('formulaSelect').value;
            const aInput = document.getElementById('aValue');
            const bInput = document.getElementById('bValue');
            const xInput = document.getElementById('xValue');
            const a = parseFloat(aInput.value);
            const b = parseFloat(bInput.value);
            const x = parseFloat(xInput.value);
            const output = document.getElementById('output');
            const steps = document.getElementById('steps');
            const resultDiv = document.getElementById('result');

            if (!formula) {
                output.textContent = "Please select a formula.";
                resultDiv.style.display = 'block';
                steps.style.display = 'none';
                document.getElementById('toggleSteps').textContent = 'Show Steps';
                return;
            }

            const filledCount = [
                aInput.value.trim() !== '',
                bInput.value.trim() !== '',
                formula === 'xab' ? xInput.value.trim() !== '' : true
            ].filter(Boolean).length;

            if (filledCount !== (formula === 'xab' ? 3 : 2) || isNaN(a) || isNaN(b) || (formula === 'xab' && isNaN(x))) {
                output.textContent = "Please enter valid numbers for all required fields.";
                resultDiv.style.display = 'block';
                steps.style.display = 'none';
                document.getElementById('toggleSteps').textContent = 'Show Steps';
                return;
            }

            let result, stepsHTML;
            switch (formula) {
                case 'ab2':
                    result = a * a + 2 * a * b + b * b;
                    stepsHTML = `
                        <p>(a + b)² = ${a}² + 2*${a}*${b} + ${b}²</p>
                        <p>= ${a * a} + ${2 * a * b} + ${b * b} = ${result.toFixed(2)}</p>
                    `;
                    output.innerHTML = `(a + b)² = ${result.toFixed(2)}`;
                    break;
                case 'a_b2':
                    result = a * a - 2 * a * b + b * b;
                    stepsHTML = `
                        <p>(a - b)² = ${a}² - 2*${a}*${b} + ${b}²</p>
                        <p>= ${a * a} - ${2 * a * b} + ${b * b} = ${result.toFixed(2)}</p>
                    `;
                    output.innerHTML = `(a - b)² = ${result.toFixed(2)}`;
                    break;
                case 'a2_b2':
                    result = (a - b) * (a + b);
                    stepsHTML = `
                        <p>a² - b² = (${a} - ${b}) * (${a} + ${b})</p>
                        <p>= ${a - b} * ${a + b} = ${result.toFixed(2)}</p>
                    `;
                    output.innerHTML = `a² - b² = ${result.toFixed(2)}`;
                    break;
                case 'ab3':
                    result = a * a * a + 3 * a * a * b + 3 * a * b * b + b * b * b;
                    stepsHTML = `
                        <p>(a + b)³ = ${a}³ + 3*${a}²*${b} + 3*${a}*${b}² + ${b}³</p>
                        <p>= ${a * a * a} + ${3 * a * a * b} + ${3 * a * b * b} + ${b * b * b} = ${result.toFixed(2)}</p>
                    `;
                    output.innerHTML = `(a + b)³ = ${result.toFixed(2)}`;
                    break;
                case 'a_b3':
                    result = a * a * a - 3 * a * a * b + 3 * a * b * b - b * b * b;
                    stepsHTML = `
                        <p>(a - b)³ = ${a}³ - 3*${a}²*${b} + 3*${a}*${b}² - ${b}³</p>
                        <p>= ${a * a * a} - ${3 * a * a * b} + ${3 * a * b * b} - ${b * b * b} = ${result.toFixed(2)}</p>
                    `;
                    output.innerHTML = `(a - b)³ = ${result.toFixed(2)}`;
                    break;
                case 'a3_b3':
                    result = (a - b) * (a * a + a * b + b * b);
                    stepsHTML = `
                        <p>a³ - b³ = (${a} - ${b}) * (${a}² + ${a}*${b} + ${b}²)</p>
                        <p>= ${a - b} * ${a * a + a * b + b * b} = ${result.toFixed(2)}</p>
                    `;
                    output.innerHTML = `a³ - b³ = ${result.toFixed(2)}`;
                    break;
                case 'a3b3':
                    result = (a + b) * (a * a - a * b + b * b);
                    stepsHTML = `
                        <p>a³ + b³ = (${a} + ${b}) * (${a}² - ${a}*${b} + ${b}²)</p>
                        <p>= ${a + b} * ${a * a - a * b + b * b} = ${result.toFixed(2)}</p>
                    `;
                    output.innerHTML = `a³ + b³ = ${result.toFixed(2)}`;
                    break;
                case 'a2b2':
                    result = a * a + b * b;
                    const method1 = (a + b) * (a + b) - 2 * a * b;
                    const method2 = (a - b) * (a - b) + 2 * a * b;
                    stepsHTML = `
                        <p>Method 1: a² + b² = (a + b)² - 2ab</p>
                        <p>= (${a} + ${b})² - 2*${a}*${b}</p>
                        <p>= ${a + b}² - ${2 * a * b}</p>
                        <p>= ${(a + b) * (a + b)} - ${2 * a * b} = ${method1.toFixed(2)}</p>
                        <p>Method 2: a² + b² = (a - b)² + 2ab</p>
                        <p>= (${a} - ${b})² + 2*${a}*${b}</p>
                        <p>= ${a - b}² + ${2 * a * b}</p>
                        <p>= ${(a - b) * (a - b)} + ${2 * a * b} = ${method2.toFixed(2)}</p>
                    `;
                    output.innerHTML = `a² + b² = ${result.toFixed(2)}`;
                    break;
                case 'xab':
                    result = x * lambdalambdax + (a + b) * x + a * b;
                    stepsHTML = `
                        <p>(x + a)(x + b) = ${x}² + (${a} + ${b})*${x} + ${a}*${b}</p>
                        <p>= ${x * x} + ${(a + b) * x} + ${a * b} = ${result.toFixed(2)}</p>
                    `;
                    output.innerHTML = `(x + a)(x + b) = ${result.toFixed(2)}`;
                    break;
            }

            steps.innerHTML = stepsHTML;
            resultDiv.style.display = 'block';
            steps.style.display = 'none';
            document.getElementById('toggleSteps').textContent = 'Show Steps';
        }

        document.getElementById('toggleSteps').addEventListener('click', function() {
            const steps = document.getElementById('steps');
            if (steps.style.display === 'block') {
                steps.style.display = 'none';
                this.textContent = 'Show Steps';
            } else {
                steps.style.display = 'block';
                this.textContent = 'Hide Steps';
            }
        });
