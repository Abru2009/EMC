// Tab switching function
        function openTab(tabName) {
            const tabContents = document.getElementsByClassName('tab-content');
            for (let i = 0; i < tabContents.length; i++) {
                tabContents[i].classList.remove('active');
            }
            const tabs = document.getElementsByClassName('tab');
            for (let i = 0; i < tabs.length; i++) {
                tabs[i].classList.remove('active');
            }
            document.getElementById(tabName).classList.add('active');
            document.querySelector(`.tab[onclick="openTab('${tabName}')"]`).classList.add('active');
            updateVisualization(tabName);
            if (tabName === '3d-calculator') update3DInputs();
        }

        // Visualization Updates
        function updateVisualization(tabName) {
            switch (tabName) {
                case 'square':
                    updateSquareVisualization();
                    break;
                case 'circle':
                    updateCircleVisualization();
                    break;
                case 'trapezium':
                    updateTrapeziumVisualization();
                    break;
                case 'rhombus':
                    updateRhombusVisualization();
                    break;
                case 'triangle':
                    updateTriangleVisualization();
                    break;
                case 'parallelogram':
                    updateParallelogramVisualization();
                    break;
            }
        }

        function updateSquareVisualization() {
            const sideInput = document.getElementById('squareSide');
            if (!sideInput) return;
            const side = parseFloat(sideInput.value) || 0;
            const shape = document.getElementById('squareShape');
            const label = document.getElementById('squareSideLabel');
            if (shape && label) {
                label.textContent = side;
                const maxSize = 150;
                const displaySize = Math.min(side * 20, maxSize);
                shape.style.width = displaySize + 'px';
                shape.style.height = displaySize + 'px';
                shape.textContent = (side * side).toFixed(2);
            }
        }

        function updateCircleVisualization() {
            const radiusInput = document.getElementById('circleRadius');
            if (!radiusInput) return;
            const radius = parseFloat(radiusInput.value) || 0;
            const shape = document.getElementById('circleShape');
            const label = document.getElementById('circleRadiusLabel');
            if (shape && label) {
                label.textContent = radius;
                const maxSize = 150;
                const displaySize = Math.min(radius * 20, maxSize);
                shape.style.width = displaySize + 'px';
                shape.style.height = displaySize + 'px';
                shape.textContent = (Math.PI * radius * radius).toFixed(2);
            }
        }

        function updateTrapeziumVisualization() {
            const topBaseInput = document.getElementById('trapeziumTopBase');
            const bottomBaseInput = document.getElementById('trapeziumBottomBase');
            const heightInput = document.getElementById('trapeziumHeight');
            if (!topBaseInput || !bottomBaseInput || !heightInput) return;
            const a = parseFloat(topBaseInput.value) || 0;
            const b = parseFloat(bottomBaseInput.value) || 0;
            const h = parseFloat(heightInput.value) || 0;
            const shape = document.getElementById('trapeziumShape');
            const topLabel = document.getElementById('trapeziumTopBaseLabel');
            const bottomLabel = document.getElementById('trapeziumBottomBaseLabel');
            const heightLabel = document.getElementById('trapeziumHeightLabel');
            if (shape && topLabel && bottomLabel && heightLabel) {
                topLabel.textContent = a;
                bottomLabel.textContent = b;
                heightLabel.textContent = h;
                if (a > 0 && b > 0) {
                    const ratio = a / b;
                    shape.style.clipPath = `polygon(${Math.max(0, 50 - 30 * ratio)}% 0%, ${Math.min(100, 50 + 30 * ratio)}% 0%, 100% 100%, 0% 100%)`;
                }
            }
        }

        function updateRhombusVisualization() {
            const d1Input = document.getElementById('rhombusDiagonal1');
            const d2Input = document.getElementById('rhombusDiagonal2');
            if (!d1Input || !d2Input) return;
            const d1 = parseFloat(d1Input.value) || 0;
            const d2 = parseFloat(d2Input.value) || 0;
            const shape = document.getElementById('rhombusShape');
            const d1Label = document.getElementById('rhombusDiagonal1Label');
            const d2Label = document.getElementById('rhombusDiagonal2Label');
            if (shape && d1Label && d2Label) {
                d1Label.textContent = d1;
                d2Label.textContent = d2;
                const maxSize = 150;
                const displayWidth = Math.min(d1 * 5, maxSize);
                const displayHeight = Math.min(d2 * 5, maxSize);
                shape.style.width = displayWidth + 'px';
                shape.style.height = displayHeight + 'px';
            }
        }

        function updateTriangleVisualization() {
            const baseInput = document.getElementById('triangleBase');
            const heightInput = document.getElementById('triangleHeight');
            if (!baseInput || !heightInput) return;
            const base = parseFloat(baseInput.value) || 0;
            const height = parseFloat(heightInput.value) || 0;
            const shape = document.getElementById('triangleShape');
            const baseLabel = document.getElementById('triangleBaseLabel');
            const heightLabel = document.getElementById('triangleHeightLabel');
            const text = document.querySelector('.triangle-text');
            if (shape && baseLabel && heightLabel && text) {
                baseLabel.textContent = base;
                heightLabel.textContent = height;
                const maxSize = 150;
                const displayBase = Math.min(base * 10, maxSize);
                const displayHeight = Math.min(height * 10, maxSize);
                shape.style.borderLeft = (displayBase / 2) + 'px solid transparent';
                shape.style.borderRight = (displayBase / 2) + 'px solid transparent';
                shape.style.borderBottom = displayHeight + 'px solid #1a73e8';
                text.textContent = (0.5 * base * height).toFixed(2);
            }
        }

        function updateParallelogramVisualization() {
            const baseInput = document.getElementById('parallelogramBase');
            const heightInput = document.getElementById('parallelogramHeight');
            if (!baseInput || !heightInput) return;
            const base = parseFloat(baseInput.value) || 0;
            const height = parseFloat(heightInput.value) || 0;
            const shape = document.getElementById('parallelogramShape');
            const baseLabel = document.getElementById('parallelogramBaseLabel');
            const heightLabel = document.getElementById('parallelogramHeightLabel');
            if (shape && baseLabel && heightLabel) {
                baseLabel.textContent = base;
                heightLabel.textContent = height;
                const maxSize = 150;
                const displayWidth = Math.min(base * 10, maxSize);
                const displayHeight = Math.min(height * 10, maxSize);
                shape.style.width = displayWidth + 'px';
                shape.style.height = displayHeight + 'px';
                shape.textContent = (base * height).toFixed(2);
            }
        }

        // Calculate All for 2D Shapes
        function calculateAll2D(shape) {
            let result, steps;
            const propertySelect = document.getElementById(`${shape}Property`);
            if (!propertySelect) return;
            const property = propertySelect.value;

            switch (shape) {
                case 'square':
                    const side = parseFloat(document.getElementById('squareSide')?.value) || 0;
                    if (property === 'area') {
                        result = side * side;
                        steps = `Area = side² = ${side}² = ${result.toFixed(2)} square units`;
                    } else if (property === 'perimeter') {
                        result = 4 * side;
                        steps = `Perimeter = 4 × side = 4 × ${side} = ${result.toFixed(2)} units`;
                    }
                    break;

                case 'circle':
                    const radius = parseFloat(document.getElementById('circleRadius')?.value) || 0;
                    if (property === 'area') {
                        result = Math.PI * radius * radius;
                        steps = `Area = π × r² = π × ${radius}² = ${result.toFixed(2)} square units`;
                    } else if (property === 'circumference') {
                        result = 2 * Math.PI * radius;
                        steps = `Circumference = 2 × π × r = 2 × π × ${radius} = ${result.toFixed(2)} units`;
                    }
                    break;

                case 'trapezium':
                    const a = parseFloat(document.getElementById('trapeziumTopBase')?.value) || 0;
                    const b = parseFloat(document.getElementById('trapeziumBottomBase')?.value) || 0;
                    const h = parseFloat(document.getElementById('trapeziumHeight')?.value) || 0;
                    if (property === 'area') {
                        result = 0.5 * (a + b) * h;
                        steps = `Area = ½ × (a + b) × h = ½ × (${a} + ${b}) × ${h} = ${result.toFixed(2)} square units`;
                    } else if (property === 'perimeter') {
                        const side = h > 0 && Math.abs(b - a) >= 0 ? Math.sqrt(h * h + ((b - a) / 2) * ((b - a) / 2)) : 0;
                        result = a + b + 2 * side;
                        steps = `Approximate side length = √(h² + ((b - a) / 2)²) = √(${h}² + (${b - a} / 2)²) = ${side.toFixed(2)}<br>`;
                        steps += `Perimeter = a + b + 2 × side = ${a} + ${b} + 2 × ${side.toFixed(2)} = ${result.toFixed(2)} units`;
                    }
                    break;

                case 'rhombus':
                    const d1 = parseFloat(document.getElementById('rhombusDiagonal1')?.value) || 0;
                    const d2 = parseFloat(document.getElementById('rhombusDiagonal2')?.value) || 0;
                    if (property === 'area') {
                        result = 0.5 * d1 * d2;
                        steps = `Area = ½ × d₁ × d₂ = ½ × ${d1} × ${d2} = ${result.toFixed(2)} square units`;
                    } else if (property === 'perimeter') {
                        const side = Math.sqrt((d1 / 2) * (d1 / 2) + (d2 / 2) * (d2 / 2));
                        result = 4 * side;
                        steps = `Side length = √((d₁/2)² + (d₂/2)²) = √((${d1}/2)² + (${d2}/2)²) = ${side.toFixed(2)}<br>`;
                        steps += `Perimeter = 4 × side = 4 × ${side.toFixed(2)} = ${result.toFixed(2)} units`;
                    }
                    break;

                case 'triangle':
                    const base = parseFloat(document.getElementById('triangleBase')?.value) || 0;
                    const height = parseFloat(document.getElementById('triangleHeight')?.value) || 0;
                    if (property === 'area') {
                        result = 0.5 * base * height;
                        steps = `Area = ½ × base × height = ½ × ${base} × ${height} = ${result.toFixed(2)} square units`;
                    } else if (property === 'perimeter') {
                        const side = height > 0 ? Math.sqrt((base / 2) * (base / 2) + height * height) : 0;
                        result = base + 2 * side;
                        steps = `Approximate side length = √((base/2)² + height²) = √((${base}/2)² + ${height}²) = ${side.toFixed(2)}<br>`;
                        steps += `Perimeter = base + 2 × side = ${base} + 2 × ${side.toFixed(2)} = ${result.toFixed(2)} units`;
                    }
                    break;

                case 'parallelogram':
                    const pBase = parseFloat(document.getElementById('parallelogramBase')?.value) || 0;
                    const pHeight = parseFloat(document.getElementById('parallelogramHeight')?.value) || 0;
                    if (property === 'area') {
                        result = pBase * pHeight;
                        steps = `Area = base × height = ${pBase} × ${pHeight} = ${result.toFixed(2)} square units`;
                    } else if (property === 'perimeter') {
                        const side = pHeight > 0 ? pHeight / Math.sin(20 * Math.PI / 180) : 0;
                        result = 2 * (pBase + side);
                        steps = `Approximate side length = height / sin(20°) = ${pHeight} / ${Math.sin(20 * Math.PI / 180).toFixed(2)} = ${side.toFixed(2)}<br>`;
                        steps += `Perimeter = 2 × (base + side) = 2 × (${pBase} + ${side.toFixed(2)}) = ${result.toFixed(2)} units`;
                    }
                    break;
            }

            const resultDiv = document.getElementById(`${shape}Result`);
            const resultValue = document.getElementById(`${shape}ResultValue`);
            const stepsDiv = document.getElementById(`${shape}Steps`);
            if (resultDiv && resultValue && stepsDiv) {
                resultValue.textContent = `Result: ${isNaN(result) ? 'Invalid input' : result.toFixed(2)}`;
                resultDiv.style.display = 'block';
                stepsDiv.innerHTML = steps || 'No steps available';
                stepsDiv.style.display = 'none';
            }
        }

        // 3D Shape Calculator Logic
        const inputs3d = {
            cube: `
                <div class="input-group">
                    <label for="side3d">Side Length (a):</label>
                    <input type="number" id="side3d" placeholder="Enter side length" min="0" step="any">
                </div>
                <div class="input-group">
                    <label for="lsa3d">LSA:</label>
                    <input type="number" id="lsa3d" placeholder="Enter LSA" min="0" step="any">
                </div>
                <div class="input-group">
                    <label for="tsa3d">TSA:</label>
                    <input type="number" id="tsa3d" placeholder="Enter TSA" min="0" step="any">
                </div>
                <div class="input-group">
                    <label for="volume3d">Volume:</label>
                    <input type="number" id="volume3d" placeholder="Enter Volume" min="0" step="any">
                </div>
            `,
            cuboid: `
                <div class="input-group">
                    <label for="length3d">Length (l):</label>
                    <input type="number" id="length3d" placeholder="Enter length" min="0" step="any">
                </div>
                <div class="input-group">
                    <label for="width3d">Width (w):</label>
                    <input type="number" id="width3d" placeholder="Enter width" min="0" step="any">
                </div>
                <div class="input-group">
                    <label for="height3d">Height (h):</label>
                    <input type="number" id="height3d" placeholder="Enter height" min="0" step="any">
                </div>
                <div class="input-group">
                    <label for="lsa3d">LSA:</label>
                    <input type="number" id="lsa3d" placeholder="Enter LSA" min="0" step="any">
                </div>
                <div class="input-group">
                    <label for="tsa3d">TSA:</label>
                    <input type="number" id="tsa3d" placeholder="Enter TSA" min="0" step="any">
                </div>
                <div class="input-group">
                    <label for="volume3d">Volume:</label>
                    <input type="number" id="volume3d" placeholder="Enter Volume" min="0" step="any">
                </div>
            `,
            cone: `
                <div class="input-group">
                    <label for="radius3d">Radius (r):</label>
                    <input type="number" id="radius3d" placeholder="Enter radius" min="0" step="any">
                </div>
                <div class="input-group">
                    <label for="height3d">Height (h):</label>
                    <input type="number" id="height3d" placeholder="Enter height" min="0" step="any">
                </div>
                <div class="input-group">
                    <label for="slantHeight3d">Slant Height (l):</label>
                    <input type="number" id="slantHeight3d" placeholder="Enter slant height" min="0" step="any">
                </div>
                <div class="input-group">
                    <label for="lsa3d">LSA:</label>
                    <input type="number" id="lsa3d" placeholder="Enter LSA" min="0" step="any">
                </div>
                <div class="input-group">
                    <label for="tsa3d">TSA:</label>
                    <input type="number" id="tsa3d" placeholder="Enter TSA" min="0" step="any">
                </div>
                <div class="input-group">
                    <label for="volume3d">Volume:</label>
                    <input type="number" id="volume3d" placeholder="Enter Volume" min="0" step="any">
                </div>
            `,
            sphere: `
                <div class="input-group">
                    <label for="radius3d">Radius (r):</label>
                    <input type="number" id="radius3d" placeholder="Enter radius" min="0" step="any">
                </div>
                <div class="input-group">
                    <label for="tsa3d">TSA:</label>
                    <input type="number" id="tsa3d" placeholder="Enter TSA" min="0" step="any">
                </div>
                <div class="input-group">
                    <label for="volume3d">Volume:</label>
                    <input type="number" id="volume3d" placeholder="Enter Volume" min="0" step="any">
                </div>
            `,
            hemisphere: `
                <div class="input-group">
                    <label for="radius3d">Radius (r):</label>
                    <input type="number" id="radius3d" placeholder="Enter radius" min="0" step="any">
                </div>
                <div class="input-group">
                    <label for="lsa3d">LSA:</label>
                    <input type="number" id="lsa3d" placeholder="Enter LSA" min="0" step="any">
                </div>
                <div class="input-group">
                    <label for="tsa3d">TSA:</label>
                    <input type="number" id="tsa3d" placeholder="Enter TSA" min="0" step="any">
                </div>
                <div class="input-group">
                    <label for="volume3d">Volume:</label>
                    <input type="number" id="volume3d" placeholder="Enter Volume" min="0" step="any">
                </div>
            `
        };

        function update3DInputs() {
            const shape = document.getElementById('shape3d')?.value;
            const inputsDiv = document.getElementById('inputs3d');
            if (shape && inputsDiv) {
                inputsDiv.innerHTML = inputs3d[shape];
                toggle3DUnknownFields();
                draw3DShape(shape);
                document.getElementById('cone-diagram').style.display = shape === 'cone' ? 'block' : 'none';
            }
        }

        function toggle3DUnknownFields() {
            const unknown = document.getElementById('unknown3d')?.value;
            const shape = document.getElementById('shape3d')?.value;
            if (!unknown || !shape) return;
            const fields = ['side3d', 'radius3d', 'height3d', 'slantHeight3d', 'lsa3d', 'tsa3d', 'volume3d', 'length3d', 'width3d'];
            fields.forEach(field => {
                const input = document.getElementById(field);
                if (input) input.disabled = false;
            });
            if (unknown === 'side' && shape === 'cube') document.getElementById('side3d').disabled = true;
            else if (unknown === 'radius' && (shape === 'cone' || shape === 'sphere' || shape === 'hemisphere')) document.getElementById('radius3d').disabled = true;
            else if (unknown === 'height' && (shape === 'cuboid' || shape === 'cone')) document.getElementById('height3d').disabled = true;
            else if (unknown === 'slant-height' && shape === 'cone') document.getElementById('slantHeight3d').disabled = true;
            else if (unknown === 'lsa') document.getElementById('lsa3d').disabled = true;
            else if (unknown === 'tsa') document.getElementById('tsa3d').disabled = true;
            else if (unknown === 'volume') document.getElementById('volume3d').disabled = true;
        }

        function calculate3D() {
            const shape = document.getElementById('shape3d')?.value;
            const unknown = document.getElementById('unknown3d')?.value;
            if (!shape || !unknown) return;
            let result, steps;

            switch (shape) {
                case 'cube':
                    const side = parseFloat(document.getElementById('side3d')?.value) || 0;
                    const cubeLSA = parseFloat(document.getElementById('lsa3d')?.value) || 0;
                    const cubeTSA = parseFloat(document.getElementById('tsa3d')?.value) || 0;
                    const cubeVolume = parseFloat(document.getElementById('volume3d')?.value) || 0;
                    if (unknown === 'side') {
                        if (cubeLSA > 0) {
                            result = Math.sqrt(cubeLSA / 4);
                            steps = `LSA = 4 × a² ⇒ a = √(LSA / 4) = √(${cubeLSA} / 4) = ${result.toFixed(2)}`;
                        } else if (cubeTSA > 0) {
                            result = Math.sqrt(cubeTSA / 6);
                            steps = `TSA = 6 × a² ⇒ a = √(TSA / 6) = √(${cubeTSA} / 6) = ${result.toFixed(2)}`;
                        } else if (cubeVolume > 0) {
                            result = Math.cbrt(cubeVolume);
                            steps = `Volume = a³ ⇒ a = ³√(Volume) = ³√(${cubeVolume}) = ${result.toFixed(2)}`;
                        }
                    } else if (unknown === 'lsa') {
                        result = 4 * side * side;
                        steps = `LSA = 4 × a² = 4 × ${side}² = ${result.toFixed(2)}`;
                    } else if (unknown === 'tsa') {
                        result = 6 * side * side;
                        steps = `TSA = 6 × a² = 6 × ${side}² = ${result.toFixed(2)}`;
                    } else if (unknown === 'volume') {
                        result = side * side * side;
                        steps = `Volume = a³ = ${side}³ = ${result.toFixed(2)}`;
                    }
                    break;

                case 'cuboid':
                    const length = parseFloat(document.getElementById('length3d')?.value) || 0;
                    const width = parseFloat(document.getElementById('width3d')?.value) || 0;
                    const height = parseFloat(document.getElementById('height3d')?.value) || 0;
                    const cuboidLSA = parseFloat(document.getElementById('lsa3d')?.value) || 0;
                    const cuboidTSA = parseFloat(document.getElementById('tsa3d')?.value) || 0;
                    const cuboidVolume = parseFloat(document.getElementById('volume3d')?.value) || 0;
                    if (unknown === 'height') {
                        if (cuboidLSA > 0 && length > 0 && width > 0) {
                            result = cuboidLSA / (2 * (length + width));
                            steps = `LSA = 2(l + w)h ⇒ h = LSA / (2(l + w)) = ${cuboidLSA} / (2(${length} + ${width})) = ${result.toFixed(2)}`;
                        } else if (cuboidVolume > 0 && length > 0 && width > 0) {
                            result = cuboidVolume / (length * width);
                            steps = `Volume = l × w × h ⇒ h = Volume / (l × w) = ${cuboidVolume} / (${length} × ${width}) = ${result.toFixed(2)}`;
                        }
                    } else if (unknown === 'lsa') {
                        result = 2 * (length + width) * height;
                        steps = `LSA = 2(l + w)h = 2(${length} + ${width}) × ${height} = ${result.toFixed(2)}`;
                    } else if (unknown === 'tsa') {
                        result = 2 * (length * width + width * height + height * length);
                        steps = `TSA = 2(lw + wh + hl) = 2(${length * width} + ${width * height} + ${height * length}) = ${result.toFixed(2)}`;
                    } else if (unknown === 'volume') {
                        result = length * width * height;
                        steps = `Volume = l × w × h = ${length} × ${width} × ${height} = ${result.toFixed(2)}`;
                    }
                    break;

                case 'cone':
                    const radius = parseFloat(document.getElementById('radius3d')?.value) || 0;
                    const coneHeight = parseFloat(document.getElementById('height3d')?.value) || 0;
                    const coneSlantHeight = parseFloat(document.getElementById('slantHeight3d')?.value) || 0;
                    const coneLSA = parseFloat(document.getElementById('lsa3d')?.value) || 0;
                    const coneTSA = parseFloat(document.getElementById('tsa3d')?.value) || 0;
                    const coneVolume = parseFloat(document.getElementById('volume3d')?.value) || 0;
                    if (unknown === 'radius') {
                        if (coneLSA > 0 && coneSlantHeight > 0) {
                            result = coneLSA / (Math.PI * coneSlantHeight);
                            steps = `LSA = πrl ⇒ r = LSA / (πl) = ${coneLSA} / (π × ${coneSlantHeight}) = ${result.toFixed(2)}`;
                        } else if (coneTSA > 0 && coneSlantHeight > 0) {
                            const a = Math.PI;
                            const b = Math.PI * coneSlantHeight;
                            const c = -coneTSA;
                            result = (-b + Math.sqrt(b*b - 4*a*c)) / (2*a);
                            steps = `TSA = πr(r + l) ⇒ πr² + πrl - TSA = 0<br>`;
                            steps += `r = [ -πl + √((πl)² + 4π × TSA) ] / (2π)<br>`;
                            steps += `r = [ -${(Math.PI * coneSlantHeight).toFixed(2)} + √(${(Math.PI * coneSlantHeight).toFixed(2)}² + 4 × ${Math.PI.toFixed(2)} × ${coneTSA}) ] / (2 × ${Math.PI.toFixed(2)})<br>`;
                            steps += `r = ${result.toFixed(2)}`;
                        } else if (coneVolume > 0 && coneHeight > 0) {
                            result = Math.sqrt((3 * coneVolume) / (Math.PI * coneHeight));
                            steps = `Volume = (1/3)πr²h ⇒ r = √((3 × Volume) / (πh)) = √((3 × ${coneVolume}) / (π × ${coneHeight})) = ${result.toFixed(2)}`;
                        }
                    } else if (unknown === 'height') {
                        if (coneVolume > 0 && radius > 0) {
                            result = (3 * coneVolume) / (Math.PI * radius * radius);
                            steps = `Volume = (1/3)πr²h ⇒ h = (3 × Volume) / (πr²) = (3 × ${coneVolume}) / (π × ${radius}²) = ${result.toFixed(2)}`;
                        } else if (coneSlantHeight > 0 && radius > 0) {
                            result = Math.sqrt(coneSlantHeight * coneSlantHeight - radius * radius);
                            steps = `l² = r² + h² ⇒ h = √(l² - r²) = √(${coneSlantHeight}² - ${radius}²) = ${result.toFixed(2)}`;
                        }
                    } else if (unknown === 'slant-height') {
                        result = Math.sqrt(radius * radius + coneHeight * coneHeight);
                        steps = `Slant Height (l) = √(r² + h²) = √(${radius}² + ${coneHeight}²) = ${result.toFixed(2)}`;
                    } else if (unknown === 'lsa') {
                        result = Math.PI * radius * coneSlantHeight;
                        steps = `LSA = πrl = π × ${radius} × ${coneSlantHeight} = ${result.toFixed(2)}`;
                    } else if (unknown === 'tsa') {
                        result = Math.PI * radius * (radius + coneSlantHeight);
                        steps = `TSA = πr(r + l) = π × ${radius} × (${radius} + ${coneSlantHeight}) = ${result.toFixed(2)}`;
                    } else if (unknown === 'volume') {
                        result = (1 / 3) * Math.PI * radius * radius * coneHeight;
                        steps = `Volume = (1/3)πr²h = (1/3) × π × ${radius}² × ${coneHeight} = ${result.toFixed(2)}`;
                    }
                    break;

                case 'sphere':
                    const sphereRadius = parseFloat(document.getElementById('radius3d')?.value) || 0;
                    const sphereTSA = parseFloat(document.getElementById('tsa3d')?.value) || 0;
                    const sphereVolume = parseFloat(document.getElementById('volume3d')?.value) || 0;
                    if (unknown === 'radius') {
                        if (sphereTSA > 0) {
                            result = Math.sqrt(sphereTSA / (4 * Math.PI));
                            steps = `TSA = 4πr² ⇒ r = √(TSA / (4π)) = √(${sphereTSA} / (4π)) = ${result.toFixed(2)}`;
                        } else if (sphereVolume > 0) {
                            result = Math.cbrt((3 * sphereVolume) / (4 * Math.PI));
                            steps = `Volume = (4/3)πr³ ⇒ r = ³√((3 × Volume) / (4π)) = ³√((3 × ${sphereVolume}) / (4π)) = ${result.toFixed(2)}`;
                        }
                    } else if (unknown === 'tsa') {
                        result = 4 * Math.PI * sphereRadius * sphereRadius;
                        steps = `TSA = 4πr² = 4 × π × ${sphereRadius}² = ${result.toFixed(2)}`;
                    } else if (unknown === 'volume') {
                        result = (4 / 3) * Math.PI * sphereRadius * sphereRadius * sphereRadius;
                        steps = `Volume = (4/3)πr³ = (4/3) × π × ${sphereRadius}³ = ${result.toFixed(2)}`;
                    }
                    break;

                case 'hemisphere':
                    const hemisphereRadius = parseFloat(document.getElementById('radius3d')?.value) || 0;
                    const hemisphereLSA = parseFloat(document.getElementById('lsa3d')?.value) || 0;
                    const hemisphereTSA = parseFloat(document.getElementById('tsa3d')?.value) || 0;
                    const hemisphereVolume = parseFloat(document.getElementById('volume3d')?.value) || 0;
                    if (unknown === 'radius') {
                        if (hemisphereLSA > 0) {
                            result = Math.sqrt(hemisphereLSA / (2 * Math.PI));
                            steps = `LSA = 2πr² ⇒ r = √(LSA / (2π)) = √(${hemisphereLSA} / (2π)) = ${result.toFixed(2)}`;
                        } else if (hemisphereTSA > 0) {
                            result = Math.sqrt(hemisphereTSA / (3 * Math.PI));
                            steps = `TSA = 3πr² ⇒ r = √(TSA / (3π)) = √(${hemisphereTSA} / (3π)) = ${result.toFixed(2)}`;
                        } else if (hemisphereVolume > 0) {
                            result = Math.cbrt((3 * hemisphereVolume) / (2 * Math.PI));
                            steps = `Volume = (2/3)πr³ ⇒ r = ³√((3 × Volume) / (2π)) = ³√((3 × ${hemisphereVolume}) / (2π)) = ${result.toFixed(2)}`;
                        }
                    } else if (unknown === 'lsa') {
                        result = 2 * Math.PI * hemisphereRadius * hemisphereRadius;
                        steps = `LSA = 2πr² = 2 × π × ${hemisphereRadius}² = ${result.toFixed(2)}`;
                    } else if (unknown === 'tsa') {
                        result = 3 * Math.PI * hemisphereRadius * hemisphereRadius;
                        steps = `TSA = 3πr² = 3 × π × ${hemisphereRadius}² = ${result.toFixed(2)}`;
                    } else if (unknown === 'volume') {
                        result = (2 / 3) * Math.PI * hemisphereRadius * hemisphereRadius * hemisphereRadius;
                        steps = `Volume = (2/3)πr³ = (2/3) × π × ${hemisphereRadius}³ = ${result.toFixed(2)}`;
                    }
                    break;
            }

            const resultDiv = document.getElementById('result3d');
            const resultValue = document.getElementById('result-value3d');
            const stepsDiv = document.getElementById('steps3d');
            if (resultDiv && resultValue && stepsDiv) {
                resultValue.textContent = `Result: ${isNaN(result) || result === 0 ? 'Invalid input' : result.toFixed(2)}`;
                resultDiv.style.display = 'block';
                stepsDiv.innerHTML = steps || 'No steps available';
                stepsDiv.style.display = 'none';
            }
            draw3DShape(shape);
        }

        function draw3DShape(shape) {
            const shape3d = document.getElementById('shape-3d');
            if (!shape3d) return;
            shape3d.innerHTML = '';
            switch (shape) {
                case 'cube':
                    shape3d.innerHTML = `
                        <div class="shape-3d cube">
                            <div class="face front"></div>
                            <div class="face back"></div>
                            <div class="face left"></div>
                            <div class="face right"></div>
                            <div class="face top"></div>
                            <div class="face bottom"></div>
                        </div>
                    `;
                    break;
                case 'cuboid':
                    shape3d.innerHTML = `
                        <div class="shape-3d cuboid">
                            <div class="face front"></div>
                            <div class="face back"></div>
                            <div class="face left"></div>
                            <div class="face right"></div>
                            <div class="face top"></div>
                            <div class="face bottom"></div>
                        </div>
                    `;
                    break;
                case 'cone':
                    shape3d.innerHTML = `
                        <div class="cone">
                            <div class="base"></div>
                            <div class="side"></div>
                        </div>
                    `;
                    break;
                case 'sphere':
                    shape3d.innerHTML = `
                        <div class="sphere"></div>
                    `;
                    break;
                case 'hemisphere':
                    shape3d.innerHTML = `
                        <div class="hemisphere"></div>
                    `;
                    break;
            }
        }

        function toggleSteps(id) {
            const stepsDiv = document.getElementById(id);
            if (stepsDiv) {
                stepsDiv.style.display = stepsDiv.style.display === 'block' ? 'none' : 'block';
            }
        }

        // Initialize
        document.addEventListener('DOMContentLoaded', () => {
            // Add input event listeners
            ['squareSide', 'circleRadius', 'trapeziumTopBase', 'trapeziumBottomBase', 'trapeziumHeight', 
             'rhombusDiagonal1', 'rhombusDiagonal2', 'triangleBase', 'triangleHeight', 
             'parallelogramBase', 'parallelogramHeight'].forEach(id => {
                const input = document.getElementById(id);
                if (input) {
                    input.addEventListener('input', () => updateVisualization(document.querySelector('.tab-content.active')?.id));
                }
            });

            // Button ripple effect
            document.querySelectorAll('button:not(.steps-btn)').forEach(btn => {
                btn.addEventListener('mousemove', (e) => {
                    const rect = btn.getBoundingClientRect();
                    btn.style.setProperty('--x', `${e.clientX - rect.left}px`);
                    btn.style.setProperty('--y', `${e.clientY - rect.top}px`);
                });
            });

            // Initial visualization for active tab
            updateVisualization('square');
            update3DInputs();
        });
