// Statistics Calculator Functions
        function drawHistogram(markerValue, markerLabel) {
            const svg = document.getElementById('statistics-histogram');
            const caption = document.getElementById('statistics-caption');
            const rows = [...document.querySelectorAll('#tableBody tr')].map(row => ({
                lower: Number(row.querySelector('.class-lower').value),
                upper: Number(row.querySelector('.class-upper').value),
                frequency: Number(row.querySelector('.frequency').value)
            }));
            if (!svg || !rows.length || rows.some(row => !Number.isFinite(row.lower) || !Number.isFinite(row.upper) || !Number.isFinite(row.frequency) || row.upper <= row.lower || row.frequency < 0)) return;
            const low = Math.min(...rows.map(row => row.lower));
            const high = Math.max(...rows.map(row => row.upper));
            const maxFrequency = Math.max(1, ...rows.map(row => row.frequency));
            const left = 44, right = 18, top = 20, bottom = 54, width = 600, height = 280;
            const x = value => left + (value - low) / (high - low) * (width - left - right);
            const y = value => height - bottom - value / maxFrequency * (height - top - bottom);
            const ns = 'http://www.w3.org/2000/svg';
            const make = (name, attrs, text) => {
                const node = document.createElementNS(ns, name);
                Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, String(value)));
                if (text) node.textContent = text;
                return node;
            };
            svg.replaceChildren();
            const descriptionNode = make('desc', { id: 'statistics-description' }, '');
            svg.append(
                make('title', { id: 'statistics-title' }, 'Grouped frequency histogram'),
                descriptionNode
            );
            rows.forEach(row => {
                svg.appendChild(make('rect', {
                    x: x(row.lower) + 1,
                    y: y(row.frequency),
                    width: Math.max(1, x(row.upper) - x(row.lower) - 2),
                    height: Math.max(0, height - bottom - y(row.frequency)),
                    fill: '#bd6540',
                    stroke: '#963c29',
                    'stroke-width': 1
                }));
                svg.appendChild(make('text', { x: (x(row.lower) + x(row.upper)) / 2, y: height - 30, 'text-anchor': 'middle' }, `${row.lower}–${row.upper}`));
            });
            svg.appendChild(make('line', { x1: left, y1: height - bottom, x2: width - right, y2: height - bottom, stroke: '#7890a5', 'stroke-width': 2 }));
            if (Number.isFinite(markerValue) && markerValue >= low && markerValue <= high) {
                const markerX = x(markerValue);
                svg.appendChild(make('line', { x1: markerX, y1: top, x2: markerX, y2: height - bottom, stroke: '#315c7d', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
                svg.appendChild(make('text', { x: markerX, y: top + 14, 'text-anchor': 'middle' }, `${markerLabel} ${markerValue.toFixed(2)}`));
            }
            const summary = `Histogram for ${rows.length} grouped intervals; frequencies range from zero to ${maxFrequency}.`;
            descriptionNode.textContent = summary;
            caption.textContent = Number.isFinite(markerValue) && markerValue >= low && markerValue <= high
                ? `${summary} Dashed line: ${markerLabel.toLowerCase()} ${markerValue.toFixed(2)}.`
                : summary;
        }

        function hasValidGroupedData(rows) {
            let totalFrequency = 0;
            return [...rows].every(row => {
                const lower = Number(row.querySelector('.class-lower').value);
                const upper = Number(row.querySelector('.class-upper').value);
                const frequency = Number(row.querySelector('.frequency').value);
                totalFrequency += frequency;
                return Number.isFinite(lower) && Number.isFinite(upper)
                    && Math.abs(lower) <= 1e100 && Math.abs(upper) <= 1e100
                    && upper > lower && Number.isSafeInteger(frequency) && frequency >= 0
                    && Number.isSafeInteger(totalFrequency);
            }) && totalFrequency > 0;
        }

        function addRow() {
            const tableBody = document.getElementById('tableBody');
            const newRow = document.createElement('tr');
            newRow.innerHTML = `
                <td>
                    <input type="number" inputmode="decimal" class="class-lower" placeholder="Lower bound" required step="any">
                    <input type="number" inputmode="decimal" class="class-upper" placeholder="Upper bound" required step="any">
                </td>
                <td><input type="number" inputmode="numeric" class="frequency" placeholder="Frequency" required step="1"></td>
                <td><span class="midpoint">-</span></td>
                <td><span class="di">-</span></td>
                <td><span class="ui">-</span></td>
                <td><span class="cf">-</span></td>
                <td class="row-actions">
                    <button class="delete-btn" onclick="deleteRow(this)">×</button>
                </td>
            `;
            tableBody.appendChild(newRow);

            const inputs = newRow.querySelectorAll('input');
            inputs.forEach(input => {
                input.addEventListener('input', function() { validateInput(this); });
                input.addEventListener('blur', function() {
                    if (!this.value) this.classList.add('required-field');
                    else this.classList.remove('required-field');
                });
            });
        }

        function validateInput(input) {
            if (input.value) input.classList.remove('required-field');

            if (input.classList.contains('class-upper')) {
                const row = input.closest('tr');
                const lowerInput = row.querySelector('.class-lower');
                const upperValue = parseFloat(input.value);
                const lowerValue = parseFloat(lowerInput.value);
                if (!isNaN(lowerValue) && !isNaN(upperValue) && lowerValue >= upperValue) {
                    input.classList.add('required-field');
                } else {
                    input.classList.remove('required-field');
                }
            }
        }

        function deleteRow(button) {
            const row = button.closest('tr');
            row.remove();
        }

        function clearTable() {
            const tableBody = document.getElementById('tableBody');
            tableBody.innerHTML = '';
            document.getElementById('meanResult').style.display = 'none';
            document.getElementById('medianResult').style.display = 'none';
            document.getElementById('modeResult').style.display = 'none';
            document.getElementById('errorMessage').style.display = 'none';
            addRow();
        }

        function calculateCumulativeFrequencies(rows) {
            let cumulativeSum = 0;
            rows.forEach((row) => {
                const frequency = parseFloat(row.querySelector('.frequency').value);
                if (!isNaN(frequency)) {
                    cumulativeSum += frequency;
                    row.querySelector('.cf').textContent = cumulativeSum.toFixed(2);
                }
            });
        }

        function calculateMean() {
            document.getElementById('errorMessage').innerHTML = 'Calculating... <span class="loading"></span>';
            document.getElementById('errorMessage').style.display = 'block';
            document.getElementById('meanResult').style.display = 'none';

            setTimeout(() => {
                try {
                    const rows = document.querySelectorAll('#tableBody tr');
                    if (rows.length === 0) {
                        document.getElementById('errorMessage').textContent = "Please add at least one class interval.";
                        return;
                    }

                    let allValid = true;
                    rows.forEach(row => {
                        const inputs = row.querySelectorAll('input');
                        inputs.forEach(input => {
                            if (!input.value.trim()) {
                                input.classList.add('required-field');
                                allValid = false;
                            }
                        });
                        const lowerInput = row.querySelector('.class-lower');
                        const upperInput = row.querySelector('.class-upper');
                        if (lowerInput.value && upperInput.value && parseFloat(lowerInput.value) >= parseFloat(upperInput.value)) {
                            upperInput.classList.add('required-field');
                            allValid = false;
                        }
                    });

                    if (!allValid) {
                        document.getElementById('errorMessage').textContent = "Please fill in all fields correctly and ensure upper limits exceed lower limits.";
                        return;
                    }

                    if (!hasValidGroupedData(rows)) {
                        document.getElementById('errorMessage').textContent = 'Use finite class limits within ±1e100, with upper limits greater than lower limits, and non-negative whole-number frequencies with a positive total.';
                        return;
                    }

                    const midpoints = [];
                    let sum_fi = 0, sum_fi_xi = 0, sum_fi_di = 0, sum_fi_ui = 0;
                    const classWidths = [];

                    calculateCumulativeFrequencies(rows);

                    rows.forEach((row) => {
                        row.classList.remove('highlight-row');
                        const lowerLimit = parseFloat(row.querySelector('.class-lower').value);
                        const upperLimit = parseFloat(row.querySelector('.class-upper').value);
                        const frequency = parseFloat(row.querySelector('.frequency').value);
                        const mid = (lowerLimit + upperLimit) / 2;
                        midpoints.push(mid);
                        row.querySelector('.midpoint').textContent = mid.toFixed(2);
                        const classWidth = upperLimit - lowerLimit;
                        classWidths.push(classWidth);
                        sum_fi += frequency;
                        sum_fi_xi += frequency * mid;
                    });

                    if (!Number.isFinite(sum_fi) || sum_fi <= 0 || [...rows].some(row => !Number.isSafeInteger(Number(row.querySelector('.frequency').value)) || Number(row.querySelector('.frequency').value) < 0)) {
                        document.getElementById('errorMessage').textContent = 'Frequencies must be non-negative whole numbers with a total greater than zero.';
                        return;
                    }
                    const firstWidth = classWidths[0];
                    const allWidthsEqual = classWidths.every(width => Math.abs(width - firstWidth) < 0.001);
                    if (!allWidthsEqual) {
                        document.getElementById('errorMessage').textContent = "Warning: Class intervals have different widths. Results may not be accurate.";
                    }

                    const averageClassWidth = classWidths.reduce((a, b) => a + b, 0) / classWidths.length;
                    let A = midpoints[midpoints.length % 2 === 1 ? Math.floor(midpoints.length / 2) : midpoints.length / 2 - 1];
                    const assumedMeanIndex = midpoints.indexOf(A);
                    rows[assumedMeanIndex].classList.add('highlight-row');

                    let meanClassInterval = "Not found";
                    rows.forEach((row) => {
                        const lowerLimit = parseFloat(row.querySelector('.class-lower').value);
                        const upperLimit = parseFloat(row.querySelector('.class-upper').value);
                        if (A >= lowerLimit && A <= upperLimit) {
                            meanClassInterval = `${lowerLimit} - ${upperLimit}`;
                        }
                    });

                    rows.forEach((row, index) => {
                        const frequency = parseFloat(row.querySelector('.frequency').value);
                        const mid = midpoints[index];
                        const di = mid - A;
                        const ui = di / averageClassWidth;
                        row.querySelector('.di').textContent = di.toFixed(2);
                        row.querySelector('.ui').textContent = ui.toFixed(2);
                        sum_fi_di += frequency * di;
                        sum_fi_ui += frequency * ui;
                    });

                    const mean = A + (sum_fi_ui * averageClassWidth) / sum_fi;
                    const resultHTML = `
                        <h2>Mean Results</h2>
                        <table style="width: 100%; margin-bottom: 15px;">
                            <tr><td><strong>Assumed Mean (A):</strong></td><td>${A.toFixed(2)}</td><td><strong>Class Width (h):</strong></td><td>${averageClassWidth.toFixed(2)}</td></tr>
                            <tr><td><strong>Mean Class Interval:</strong></td><td>${meanClassInterval}</td><td><strong>Mean:</strong></td><td><strong>${mean.toFixed(2)}</strong></td></tr>
                        </table>
                        <h3>Summary Statistics:</h3>
                        <table style="width: 100%;">
                            <tr><td><strong>Sum of Frequencies (Σf<sub>i</sub>):</strong></td><td>${sum_fi.toFixed(2)}</td></tr>
                            <tr><td><strong>Sum of f<sub>i</sub>x<sub>i</sub>:</strong></td><td>${sum_fi_xi.toFixed(2)}</td></tr>
                            <tr><td><strong>Sum of f<sub>i</sub>d<sub>i</sub>:</strong></td><td>${sum_fi_di.toFixed(2)}</td></tr>
                            <tr><td><strong>Sum of f<sub>i</sub>u<sub>i</sub>:</strong></td><td>${sum_fi_ui.toFixed(2)}</td></tr>
                        </table>
                        <p class="success-msg">✓ Calculation successful! The row highlighted in blue contains the assumed mean.</p>
                    `;
                    document.getElementById('meanResult').innerHTML = resultHTML;
                    document.getElementById('meanResult').style.display = 'block';
                    document.getElementById('errorMessage').style.display = allWidthsEqual ? 'none' : 'block';
                    drawHistogram(mean, 'Mean');
                } catch (error) {
                    document.getElementById('errorMessage').textContent = "An error occurred during calculation. Please check your inputs.";
                    console.error("Calculation error:", error);
                }
            }, 100);
        }

        function calculateMedian() {
            document.getElementById('errorMessage').innerHTML = 'Calculating... <span class="loading"></span>';
            document.getElementById('errorMessage').style.display = 'block';
            document.getElementById('medianResult').style.display = 'none';

            setTimeout(() => {
                try {
                    const rows = document.querySelectorAll('#tableBody tr');
                    if (rows.length === 0) {
                        document.getElementById('errorMessage').textContent = "Please add at least one class interval.";
                        return;
                    }

                    let allValid = true;
                    rows.forEach(row => {
                        const inputs = row.querySelectorAll('input');
                        inputs.forEach(input => {
                            if (!input.value.trim()) {
                                input.classList.add('required-field');
                                allValid = false;
                            }
                        });
                        const lowerInput = row.querySelector('.class-lower');
                        const upperInput = row.querySelector('.class-upper');
                        if (lowerInput.value && upperInput.value && parseFloat(lowerInput.value) >= parseFloat(upperInput.value)) {
                            upperInput.classList.add('required-field');
                            allValid = false;
                        }
                    });

                    if (!allValid) {
                        document.getElementById('errorMessage').textContent = "Please fill in all fields correctly and ensure upper limits exceed lower limits.";
                        return;
                    }

                    if (!hasValidGroupedData(rows)) {
                        document.getElementById('errorMessage').textContent = 'Use finite class limits within ±1e100, with upper limits greater than lower limits, and non-negative whole-number frequencies with a positive total.';
                        return;
                    }

                    const frequencies = [], midpoints = [], classWidths = [];
                    let sum_fi = 0;

                    calculateCumulativeFrequencies(rows);

                    rows.forEach((row) => {
                        row.classList.remove('highlight-row');
                        const lowerLimit = parseFloat(row.querySelector('.class-lower').value);
                        const upperLimit = parseFloat(row.querySelector('.class-upper').value);
                        const frequency = parseFloat(row.querySelector('.frequency').value);
                        const mid = (lowerLimit + upperLimit) / 2;
                        midpoints.push(mid);
                        row.querySelector('.midpoint').textContent = mid.toFixed(2);
                        const classWidth = upperLimit - lowerLimit;
                        classWidths.push(classWidth);
                        sum_fi += frequency;
                        frequencies.push(frequency);
                    });

                    if (!Number.isFinite(sum_fi) || sum_fi <= 0 || frequencies.some(frequency => !Number.isSafeInteger(frequency) || frequency < 0)) {
                        document.getElementById('errorMessage').textContent = 'Frequencies must be non-negative whole numbers with a total greater than zero.';
                        return;
                    }
                    const firstWidth = classWidths[0];
                    const allWidthsEqual = classWidths.every(width => Math.abs(width - firstWidth) < 0.001);
                    if (!allWidthsEqual) {
                        document.getElementById('errorMessage').textContent = "Warning: Class intervals have different widths. Results may not be accurate.";
                    }

                    const averageClassWidth = classWidths.reduce((a, b) => a + b, 0) / classWidths.length;
                    const cumulativeFrequencies = [];
                    let cumulativeSum = 0;
                    frequencies.forEach(frequency => {
                        cumulativeSum += frequency;
                        cumulativeFrequencies.push(cumulativeSum);
                    });

                    const medianPosition = sum_fi / 2;
                    let medianClassIndex = 0;
                    for (let i = 0; i < cumulativeFrequencies.length; i++) {
                        if (cumulativeFrequencies[i] >= medianPosition) {
                            medianClassIndex = i;
                            break;
                        }
                    }

                    const medianClassLower = parseFloat(rows[medianClassIndex].querySelector('.class-lower').value);
                    const medianClassUpper = parseFloat(rows[medianClassIndex].querySelector('.class-upper').value);
                    const medianClassFrequency = frequencies[medianClassIndex];
                    const cumulativeFrequencyBeforeMedian = medianClassIndex === 0 ? 0 : cumulativeFrequencies[medianClassIndex - 1];
                    const median = medianClassLower + ((medianPosition - cumulativeFrequencyBeforeMedian) / medianClassFrequency) * averageClassWidth;
                    rows[medianClassIndex].classList.add('highlight-row');

                    const resultHTML = `
                        <h2>Median Results</h2>
                        <table style="width: 100%; margin-bottom: 15px;">
                            <tr><td><strong>Median Class:</strong></td><td>${medianClassLower} - ${medianClassUpper}</td><td><strong>Median:</strong></td><td><strong>${median.toFixed(2)}</strong></td></tr>
                        </table>
                        <h3>Summary Statistics:</h3>
                        <table style="width: 100%;">
                            <tr><td><strong>Sum of Frequencies (Σf<sub>i</sub>):</strong></td><td>${sum_fi.toFixed(2)}</td></tr>
                            <tr><td><strong>Cumulative Frequency Before Median Class:</strong></td><td>${cumulativeFrequencyBeforeMedian.toFixed(2)}</td></tr>
                            <tr><td><strong>Median Class Frequency:</strong></td><td>${medianClassFrequency.toFixed(2)}</td></tr>
                        </table>
                        <p class="success-msg">✓ Calculation successful! The row highlighted in blue contains the median class.</p>
                    `;
                    document.getElementById('medianResult').innerHTML = resultHTML;
                    document.getElementById('medianResult').style.display = 'block';
                    document.getElementById('errorMessage').style.display = allWidthsEqual ? 'none' : 'block';
                    drawHistogram(median, 'Median');
                } catch (error) {
                    document.getElementById('errorMessage').textContent = "An error occurred during calculation. Please check your inputs.";
                    console.error("Calculation error:", error);
                }
            }, 100);
        }

        function calculateMode() {
            document.getElementById('errorMessage').innerHTML = 'Calculating... <span class="loading"></span>';
            document.getElementById('errorMessage').style.display = 'block';
            document.getElementById('modeResult').style.display = 'none';

            setTimeout(() => {
                try {
                    const rows = document.querySelectorAll('#tableBody tr');
                    if (rows.length === 0) {
                        document.getElementById('errorMessage').textContent = "Please add at least one class interval.";
                        return;
                    }

                    let allValid = true;
                    rows.forEach(row => {
                        const inputs = row.querySelectorAll('input');
                        inputs.forEach(input => {
                            if (!input.value.trim()) {
                                input.classList.add('required-field');
                                allValid = false;
                            }
                        });
                        const lowerInput = row.querySelector('.class-lower');
                        const upperInput = row.querySelector('.class-upper');
                        if (lowerInput.value && upperInput.value && parseFloat(lowerInput.value) >= parseFloat(upperInput.value)) {
                            upperInput.classList.add('required-field');
                            allValid = false;
                        }
                    });

                    if (!allValid) {
                        document.getElementById('errorMessage').textContent = "Please fill in all fields correctly and ensure upper limits exceed lower limits.";
                        return;
                    }

                    if (!hasValidGroupedData(rows)) {
                        document.getElementById('errorMessage').textContent = 'Use finite class limits within ±1e100, with upper limits greater than lower limits, and non-negative whole-number frequencies with a positive total.';
                        return;
                    }

                    const frequencies = [], midpoints = [], classWidths = [];
                    let sum_fi = 0;

                    calculateCumulativeFrequencies(rows);

                    rows.forEach((row) => {
                        row.classList.remove('highlight-row');
                        const lowerLimit = parseFloat(row.querySelector('.class-lower').value);
                        const upperLimit = parseFloat(row.querySelector('.class-upper').value);
                        const frequency = parseFloat(row.querySelector('.frequency').value);
                        const mid = (lowerLimit + upperLimit) / 2;
                        midpoints.push(mid);
                        row.querySelector('.midpoint').textContent = mid.toFixed(2);
                        const classWidth = upperLimit - lowerLimit;
                        classWidths.push(classWidth);
                        sum_fi += frequency;
                        frequencies.push(frequency);
                    });

                    if (!Number.isFinite(sum_fi) || sum_fi <= 0 || frequencies.some(frequency => !Number.isSafeInteger(frequency) || frequency < 0)) {
                        document.getElementById('errorMessage').textContent = 'Frequencies must be non-negative whole numbers with a total greater than zero.';
                        return;
                    }
                    const firstWidth = classWidths[0];
                    const allWidthsEqual = classWidths.every(width => Math.abs(width - firstWidth) < 0.001);
                    if (!allWidthsEqual) {
                        document.getElementById('errorMessage').textContent = "Warning: Class intervals have different widths. Results may not be accurate.";
                    }

                    const averageClassWidth = classWidths.reduce((a, b) => a + b, 0) / classWidths.length;
                    let modalClassIndex = 0, maxFrequency = frequencies[0];
                    for (let i = 1; i < frequencies.length; i++) {
                        if (frequencies[i] > maxFrequency) {
                            maxFrequency = frequencies[i];
                            modalClassIndex = i;
                        }
                    }

                    const modalClassLower = parseFloat(rows[modalClassIndex].querySelector('.class-lower').value);
                    const modalClassUpper = parseFloat(rows[modalClassIndex].querySelector('.class-upper').value);
                    const modalClassFrequency = frequencies[modalClassIndex];
                    const frequencyBeforeModal = modalClassIndex === 0 ? 0 : frequencies[modalClassIndex - 1];
                    const frequencyAfterModal = modalClassIndex === frequencies.length - 1 ? 0 : frequencies[modalClassIndex + 1];
                    
                    const denominator = (2 * modalClassFrequency - frequencyBeforeModal - frequencyAfterModal);
                    let mode;
                    if (denominator === 0) {
                        document.getElementById('errorMessage').textContent = 'The grouped-data mode formula has a zero denominator for these frequencies.';
                        return;
                    }
                    mode = modalClassLower + ((modalClassFrequency - frequencyBeforeModal) / denominator) * averageClassWidth;
                    rows[modalClassIndex].classList.add('highlight-row');

                    const resultHTML = `
                        <h2>Mode Results</h2>
                        <table style="width: 100%; margin-bottom: 15px;">
                            <tr><td><strong>Modal Class:</strong></td><td>${modalClassLower} - ${modalClassUpper}</td><td><strong>Mode:</strong></td><td><strong>${mode.toFixed(2)}</strong></td></tr>
                        </table>
                        <h3>Summary Statistics:</h3>
                        <table style="width: 100%;">
                            <tr><td><strong>Sum of Frequencies (Σf<sub>i</sub>):</strong></td><td>${sum_fi.toFixed(2)}</td></tr>
                            <tr><td><strong>Modal Class Frequency:</strong></td><td>${modalClassFrequency.toFixed(2)}</td></tr>
                            <tr><td><strong>Frequency Before Modal Class:</strong></td><td>${frequencyBeforeModal.toFixed(2)}</td></tr>
                            <tr><td><strong>Frequency After Modal Class:</strong></td><td>${frequencyAfterModal.toFixed(2)}</td></tr>
                        </table>
                        <p class="success-msg">✓ Calculation successful! The row highlighted in blue contains the modal class.</p>
                    `;
                    document.getElementById('modeResult').innerHTML = resultHTML;
                    document.getElementById('modeResult').style.display = 'block';
                    document.getElementById('errorMessage').style.display = (allWidthsEqual && denominator !== 0) ? 'none' : 'block';
                    drawHistogram(mode, 'Mode');
                } catch (error) {
                    document.getElementById('errorMessage').textContent = "An error occurred during calculation. Please check your inputs.";
                    console.error("Calculation error:", error);
                }
            }, 100);
        }

        // MMM Calculator Function
        function calculateMissing() {
            const medianInput = document.getElementById("median");
            const meanInput = document.getElementById("mean");
            const modeInput = document.getElementById("mode");
            let median = parseFloat(medianInput.value);
            let mean = parseFloat(meanInput.value);
            let mode = parseFloat(modeInput.value);
            const stepsDiv = document.getElementById("mmm-steps");
            const resultDiv = document.getElementById("mmm-result");
            stepsDiv.innerHTML = "";
            resultDiv.innerHTML = "";

            const inputsFilled = [!medianInput.value.trim(), !meanInput.value.trim(), !modeInput.value.trim()];
            const emptyCount = inputsFilled.filter(Boolean).length;

            if (emptyCount !== 1) {
                resultDiv.innerHTML = `<span style="color:red;">Please enter exactly two values and leave one blank to calculate it.</span>`;
                stepsDiv.style.display = "none";
                return;
            }

            if (isNaN(median)) {
                if (isNaN(mean) || isNaN(mode)) {
                    resultDiv.innerHTML = `<span style="color:red;">Please enter valid numbers for Mean and Mode.</span>`;
                    stepsDiv.style.display = "none";
                    return;
                }
                median = (2 * mean + mode) / 3;
                stepsDiv.innerHTML = `
                    <h3>Step-by-Step Calculation:</h3>
                    <p>Using: 3 × Median = 2 × Mean + Mode</p>
                    <p>3 × Median = 2 × (${mean}) + ${mode}</p>
                    <p>3 × Median = ${2 * mean + mode}</p>
                    <p>Median = ${2 * mean + mode} ÷ 3</p>
                    <p><b>Median = ${median.toFixed(2)}</b></p>
                `;
                resultDiv.innerHTML = `Calculated Median: ${median.toFixed(2)}`;
            } else if (isNaN(mean)) {
                if (isNaN(median) || isNaN(mode)) {
                    resultDiv.innerHTML = `<span style="color:red;">Please enter valid numbers for Median and Mode.</span>`;
                    stepsDiv.style.display = "none";
                    return;
                }
                mean = (3 * median - mode) / 2;
                stepsDiv.innerHTML = `
                    <h3>Step-by-Step Calculation:</h3>
                    <p>Using: 3 × Median = 2 × Mean + Mode</p>
                    <p>3 × ${median} = 2 × Mean + ${mode}</p>
                    <p>${3 * median} = 2 × Mean + ${mode}</p>
                    <p>${3 * median} - ${mode} = 2 × Mean</p>
                    <p>Mean = (${3 * median} - ${mode}) ÷ 2</p>
                    <p><b>Mean = ${mean.toFixed(2)}</b></p>
                `;
                resultDiv.innerHTML = `Calculated Mean: ${mean.toFixed(2)}`;
            } else if (isNaN(mode)) {
                if (isNaN(median) || isNaN(mean)) {
                    resultDiv.innerHTML = `<span style="color:red;">Please enter valid numbers for Median and Mean.</span>`;
                    stepsDiv.style.display = "none";
                    return;
                }
                mode = 3 * median - 2 * mean;
                stepsDiv.innerHTML = `
                    <h3>Step-by-Step Calculation:</h3>
                    <p>Using: 3 × Median = 2 × Mean + Mode</p>
                    <p>3 × ${median} = 2 × ${mean} + Mode</p>
                    <p>${3 * median} = ${2 * mean} + Mode</p>
                    <p>${3 * median} - ${2 * mean} = Mode</p>
                    <p><b>Mode = ${mode.toFixed(2)}</b></p>
                `;
                resultDiv.innerHTML = `Calculated Mode: ${mode.toFixed(2)}`;
            }

            stepsDiv.style.display = "block";
        }

        // Initial row for Statistics Calculator
        document.addEventListener('DOMContentLoaded', function() {
            addRow();
            document.getElementById('statistics-example')?.addEventListener('click', function() {
                const tableBody = document.getElementById('tableBody');
                tableBody.replaceChildren();
                [[0, 10, 2], [10, 20, 5], [20, 30, 3]].forEach(([lower, upper, frequency]) => {
                    addRow();
                    const row = tableBody.lastElementChild;
                    row.querySelector('.class-lower').value = String(lower);
                    row.querySelector('.class-upper').value = String(upper);
                    row.querySelector('.frequency').value = String(frequency);
                });
                calculateMean();
            });
        });
