function calculate() {
            const radius = parseFloat(document.getElementById("radius").value);
            const angle = parseFloat(document.getElementById("angle").value);
            const piOption = document.getElementById("pi").value;
            const calcType = document.getElementById("calculation").value;
            const resultDiv = document.getElementById("result");
            const outputP = document.getElementById("output");
            const stepsDiv = document.getElementById("steps");
            const canvas = document.getElementById("diagramCanvas");
            const ctx = canvas.getContext("2d");

            resizeDiagramCanvas(canvas);

            if (!Number.isFinite(radius) || radius <= 0) {
                outputP.textContent = "Please enter a valid radius (> 0).";
                resultDiv.style.display = "block";
                stepsDiv.style.display = "none";
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                return;
            }

            if ((calcType === "arc" || calcType === "sector" || calcType === "segment" || calcType === "triangle") &&
                (!Number.isFinite(angle) || angle < 0 || angle > 360)) {
                outputP.textContent = "Please enter a valid angle (0-360°) for this calculation.";
                resultDiv.style.display = "block";
                stepsDiv.style.display = "none";
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                return;
            }

            const pi = piOption === "22/7" ? 22/7 : 3.14;
            const piDisplay = piOption === "22/7" ? "22/7" : "3.14";
            const thetaRad = angle * (Math.PI / 180);

            const circumference = 2 * pi * radius;
            const totalArea = pi * radius * radius;
            const arcLength = (angle / 360) * circumference;
            const sectorArea = (angle / 360) * totalArea;

            // Triangle calculations
            const signedTriangleArea = 0.5 * radius * radius * Math.sin(thetaRad);
            const triangleAreaMethod2 = Math.abs(signedTriangleArea);
            const chordAB = 2 * radius * Math.sin(thetaRad / 2);
            const heightOM = Math.abs(radius * Math.cos(thetaRad / 2));
            const triangleAreaMethod1 = 0.5 * chordAB * heightOM;
            let triangleAreaMethod3 = null;
            if (Math.abs(angle - 60) < 0.01) { // Check if equilateral (θ ≈ 60°)
                triangleAreaMethod3 = (Math.sqrt(3) / 4) * radius * radius; // √3/4 a² where a = r
            }

            const segmentArea = sectorArea - signedTriangleArea;

            let output, steps;
            drawDiagram(ctx, calcType, radius, angle, thetaRad, chordAB, heightOM);

            switch (calcType) {
                case "arc":
                    output = `Arc Length = ${arcLength.toFixed(2)} units`;
                    steps = `
                        <p><strong>Formula:</strong> (θ / 360) × 2πr</p>
                        <p><strong>Substitute:</strong> r = ${radius}, θ = ${angle}°, π = ${piDisplay}</p>
                        <p>= (${angle} / 360) × 2 × ${piDisplay} × ${radius}</p>
                        <p>= ${arcLength.toFixed(2)} units</p>
                    `;
                    break;
                case "sector":
                    output = `Sector Area = ${sectorArea.toFixed(2)} square units`;
                    steps = `
                        <p><strong>Formula:</strong> (θ / 360) × πr²</p>
                        <p><strong>Substitute:</strong> r = ${radius}, θ = ${angle}°, π = ${piDisplay}</p>
                        <p>= (${angle} / 360) × ${piDisplay} × ${radius} × ${radius}</p>
                        <p>= ${sectorArea.toFixed(2)} square units</p>
                    `;
                    break;
                case "segment":
                    output = `Segment Area = ${segmentArea.toFixed(2)} square units`;
                    steps = `
                        <p><strong>Formula:</strong> Segment Area = Sector Area - Triangle Area</p>
                        <p>Sector Area = (θ / 360) × πr² = ${sectorArea.toFixed(2)}</p>
                        <p>Signed triangle contribution = (1/2) × r² × sin(θ) = ${signedTriangleArea.toFixed(2)}</p>
                        <p>Segment Area = ${sectorArea.toFixed(2)} - (${signedTriangleArea.toFixed(2)})</p>
                        <p>= ${segmentArea.toFixed(2)} square units</p>
                    `;
                    break;
                case "triangle":
                    output = `Triangle Area = ${triangleAreaMethod2.toFixed(2)} square units`;
                    steps = `
                        <p><strong>Method 1: (1/2) × b × h</strong></p>
                        <p>Base b (Chord AB) = 2r × sin(θ/2) = 2 × ${radius} × sin(${angle}/2)</p>
                        <p>= ${chordAB.toFixed(2)}</p>
                        <p>Height h (OM) = r × cos(θ/2) = ${radius} × cos(${angle}/2)</p>
                        <p>= ${heightOM.toFixed(2)}</p>
                        <p>Area = (1/2) × ${chordAB.toFixed(2)} × ${heightOM.toFixed(2)}</p>
                        <p>= ${triangleAreaMethod1.toFixed(2)}</p>
                        <p><strong>Method 2: (1/2) × r² × sin(θ)</strong></p>
                        <p>Substitute r = ${radius}, θ = ${angle}°</p>
                        <p>= (1/2) × ${radius} × ${radius} × sin(${angle}°)</p>
                        <p>= ${triangleAreaMethod2.toFixed(2)}</p>
                    `;
                    if (triangleAreaMethod3 !== null) {
                        steps += `
                            <p><strong>Method 3: (√3/4) × a² (Equilateral, θ = 60°)</strong></p>
                            <p>Side a = r = ${radius}</p>
                            <p>= (√3/4) × ${radius} × ${radius}</p>
                            <p>= ${triangleAreaMethod3.toFixed(2)}</p>
                        `;
                    }
                    break;
                case "circumference":
                    output = `Total Circumference = ${circumference.toFixed(2)} units`;
                    steps = `
                        <p><strong>Formula:</strong> 2πr</p>
                        <p><strong>Substitute:</strong> r = ${radius}, π = ${piDisplay}</p>
                        <p>= 2 × ${piDisplay} × ${radius}</p>
                        <p>= ${circumference.toFixed(2)} units</p>
                    `;
                    break;
                case "area":
                    output = `Total Area = ${totalArea.toFixed(2)} square units`;
                    steps = `
                        <p><strong>Formula:</strong> πr²</p>
                        <p><strong>Substitute:</strong> r = ${radius}, π = ${piDisplay}</p>
                        <p>= ${piDisplay} × ${radius} × ${radius}</p>
                        <p>= ${totalArea.toFixed(2)} square units</p>
                    `;
                    break;
            }

            outputP.textContent = output;
            resultDiv.style.display = "block";
            stepsDiv.innerHTML = steps;
            stepsDiv.style.display = "none";
            document.getElementById("toggleSteps").textContent = "Show Steps";
        }

        document.getElementById("toggleSteps").addEventListener("click", function() {
            const steps = document.getElementById("steps");
            if (steps.style.display === "block") {
                steps.style.display = "none";
                this.textContent = "Show Steps";
            } else {
                steps.style.display = "block";
                this.textContent = "Hide Steps";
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

        function drawDiagram(ctx, calcType, radius, angle, thetaRad, chordAB, heightOM) {
            ctx.canvas.dataset.diagram = JSON.stringify([calcType, radius, angle, thetaRad, chordAB, heightOM]);
            const width = ctx.canvas.clientWidth;
            const height = ctx.canvas.clientHeight;
            ctx.clearRect(0, 0, width, height);
            const centerX = width / 2;
            const centerY = height / 2;
            const maxRadius = Math.max(0, Math.min(width, height) / 2 - 28);
            if (maxRadius === 0) return;
            const scale = maxRadius / radius;
            const scaledRadius = radius * scale;
            const diagramText = '#39291f';

            // Draw full circle outline
            ctx.beginPath();
            ctx.arc(centerX, centerY, scaledRadius, 0, 2 * Math.PI);
            ctx.lineWidth = 1;
            ctx.strokeStyle = "#e0e0e0"; /* Light gray border */
            ctx.stroke();

            ctx.lineWidth = 2;
            ctx.font = "14px 'Segoe UI'"; /* Consistent font */
            ctx.fillStyle = diagramText;

            // Draw radii OA and OB (if angle-dependent calculation)
            if (calcType !== "circumference" && calcType !== "area") {
                ctx.beginPath();
                ctx.moveTo(centerX, centerY);
                ctx.lineTo(centerX + scaledRadius, centerY); // OA
                ctx.strokeStyle = diagramText;
                ctx.stroke();
                ctx.fillText("O", centerX - 15, centerY - 5);
                ctx.fillText("A", centerX + scaledRadius + 5, centerY + 5);
                ctx.fillText("r", centerX + scaledRadius / 2, centerY + 20);

                const endX = centerX + scaledRadius * Math.cos(thetaRad);
                const endY = centerY - scaledRadius * Math.sin(thetaRad);
                ctx.beginPath();
                ctx.moveTo(centerX, centerY);
                ctx.lineTo(endX, endY); // OB
                ctx.stroke();
                ctx.fillText("B", endX + 5, endY - 5);

                // Draw angle label
                ctx.fillText(`θ = ${angle}°`, centerX + 30 * Math.cos(thetaRad / 2), centerY - 30 * Math.sin(thetaRad / 2));
            } else {
                ctx.fillText("O", centerX - 15, centerY - 5);
                ctx.beginPath();
                ctx.moveTo(centerX, centerY);
                ctx.lineTo(centerX + scaledRadius, centerY); // Radius for reference
                ctx.strokeStyle = diagramText;
                ctx.stroke();
                ctx.fillText("r", centerX + scaledRadius / 2, centerY + 20);
            }

            // Specific diagrams based on calculation type
            if (calcType === "arc") {
                ctx.beginPath();
                ctx.arc(centerX, centerY, scaledRadius, 0, -thetaRad, true);
                ctx.strokeStyle = "#1a73e8"; /* Blue accent */
                ctx.lineWidth = 3;
                ctx.stroke();
                ctx.fillStyle = "#1a73e8";
                ctx.fillText("Arc AB", centerX + scaledRadius / 1.5 * Math.cos(thetaRad / 2), centerY - scaledRadius / 1.5 * Math.sin(thetaRad / 2));
            }

            if (calcType === "sector") {
                ctx.beginPath();
                ctx.moveTo(centerX, centerY);
                ctx.arc(centerX, centerY, scaledRadius, 0, -thetaRad, true);
                ctx.closePath();
                ctx.fillStyle = "rgba(26, 115, 232, 0.3)"; /* Light blue fill */
                ctx.fill();
                ctx.strokeStyle = "#1a73e8";
                ctx.stroke();
                ctx.fillStyle = "#1a73e8";
                ctx.fillText("Sector OAB", centerX + scaledRadius / 2 * Math.cos(thetaRad / 2), centerY - scaledRadius / 2 * Math.sin(thetaRad / 2));
            }

            if (calcType === "segment" || calcType === "triangle") {
                const endX = centerX + scaledRadius * Math.cos(thetaRad);
                const endY = centerY - scaledRadius * Math.sin(thetaRad);
                ctx.beginPath();
                ctx.moveTo(centerX + scaledRadius, centerY);
                ctx.lineTo(endX, endY); // Chord AB
                ctx.strokeStyle = "#ff6b6b"; /* Red */
                ctx.stroke();
                ctx.fillStyle = "#ff6b6b";
                ctx.fillText("Chord AB", (centerX + scaledRadius + endX) / 2 + 10, (centerY + endY) / 2 + 10);

                if (calcType === "triangle") {
                    const midX = (centerX + scaledRadius + endX) / 2;
                    const midY = (centerY + endY) / 2;
                    ctx.beginPath();
                    ctx.moveTo(centerX, centerY);
                    ctx.lineTo(midX, midY); // Height OM
                    ctx.strokeStyle = "#ff9500"; /* Orange */
                    ctx.stroke();
                    ctx.fillStyle = "#ff9500";
                    ctx.fillText("M", midX + 5, midY + 5);
                    ctx.fillText("h", centerX + (midX - centerX) / 2, centerY + (midY - centerY) / 2 + 10);
                }
            }

            if (calcType === "segment") {
                const endX = centerX + scaledRadius * Math.cos(thetaRad);
                const endY = centerY - scaledRadius * Math.sin(thetaRad);
                ctx.beginPath();
                ctx.moveTo(centerX + scaledRadius, centerY);
                ctx.arc(centerX, centerY, scaledRadius, 0, -thetaRad, true);
                ctx.lineTo(centerX + scaledRadius, centerY);
                ctx.fillStyle = "rgba(255, 107, 107, 0.3)"; /* Light red fill */
                ctx.fill();
                ctx.strokeStyle = "#ff6b6b";
                ctx.stroke();
                ctx.fillStyle = "#ff6b6b";
                ctx.fillText("Segment", centerX + scaledRadius / 2 * Math.cos(thetaRad / 2), centerY - scaledRadius / 2 * Math.sin(thetaRad / 2));
            }

            if (calcType === "triangle") {
                const endX = centerX + scaledRadius * Math.cos(thetaRad);
                const endY = centerY - scaledRadius * Math.sin(thetaRad);
                ctx.beginPath();
                ctx.moveTo(centerX, centerY);
                ctx.lineTo(centerX + scaledRadius, centerY);
                ctx.lineTo(endX, endY);
                ctx.closePath();
                ctx.fillStyle = "rgba(255, 149, 0, 0.3)"; /* Light orange fill */
                ctx.fill();
                ctx.strokeStyle = "#ff9500";
                ctx.stroke();
                ctx.fillStyle = "#ff9500";
                ctx.fillText("Triangle OAB", centerX + scaledRadius / 3 * Math.cos(thetaRad / 2), centerY - scaledRadius / 3 * Math.sin(thetaRad / 2));
            }

            if (calcType === "circumference") {
                ctx.beginPath();
                ctx.arc(centerX, centerY, scaledRadius, 0, 2 * Math.PI);
                ctx.strokeStyle = "#1a73e8"; /* Blue circle */
                ctx.lineWidth = 3;
                ctx.stroke();
                ctx.fillStyle = "#1a73e8";
                ctx.fillText("Circumference", centerX + scaledRadius + 10, centerY);
            }

            if (calcType === "area") {
                ctx.beginPath();
                ctx.arc(centerX, centerY, scaledRadius, 0, 2 * Math.PI);
                ctx.fillStyle = "rgba(26, 115, 232, 0.3)"; /* Light blue fill */
                ctx.fill();
                ctx.strokeStyle = "#1a73e8"; /* Blue circle */
                ctx.stroke();
                ctx.fillStyle = "#1a73e8";
                ctx.fillText("Total Area", centerX - 40, centerY);
            }
        }

        function resizeDiagramCanvas(canvas) {
            const ratio = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(canvas.clientWidth * ratio);
            canvas.height = Math.round(canvas.clientHeight * ratio);
            canvas.getContext("2d").setTransform(ratio, 0, 0, ratio, 0, 0);
        }

        const diagramCanvas = document.getElementById("diagramCanvas");
        const redrawDiagram = () => {
            const params = diagramCanvas.dataset.diagram;
            if (!params) return;
            resizeDiagramCanvas(diagramCanvas);
            drawDiagram(diagramCanvas.getContext("2d"), ...JSON.parse(params));
        };
        if ('ResizeObserver' in window) {
            new ResizeObserver(redrawDiagram).observe(diagramCanvas);
        }
        window.addEventListener('emc-theme-change', redrawDiagram);
