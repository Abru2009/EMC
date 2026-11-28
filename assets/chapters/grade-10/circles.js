// Perpendicular Tangent Demonstration
        const perpendicularCanvas = document.getElementById('perpendicularCanvas');
        const perpendicularCtx = perpendicularCanvas.getContext('2d');
        const centerX1 = 250;
        const centerY1 = 250;
        const radius1 = 100;

        let pointT = { x: 350, y: 250 };
        let isDraggingT = false;

        function calculateTangentAngle() {
            const dx = pointT.x - centerX1;
            const dy = pointT.y - centerY1;
            const radiusAngle = Math.atan2(dy, dx);
            return radiusAngle + Math.PI / 2;
        }

        function snapToCircle(x, y) {
            const dx = x - centerX1;
            const dy = y - centerY1;
            const angle = Math.atan2(dy, dx);
            return {
                x: centerX1 + radius1 * Math.cos(angle),
                y: centerY1 + radius1 * Math.sin(angle)
            };
        }

        function drawPerpendicular() {
            perpendicularCtx.clearRect(0, 0, perpendicularCanvas.width, perpendicularCanvas.height);

            // Draw circle
            perpendicularCtx.beginPath();
            perpendicularCtx.arc(centerX1, centerY1, radius1, 0, Math.PI * 2);
            perpendicularCtx.fillStyle = "#1a73e8"; /* Blue circle */
            perpendicularCtx.fill();
            perpendicularCtx.strokeStyle = "#1a73e8";
            perpendicularCtx.stroke();

            // Draw tangent line
            const tangentLength = 100;
            const tangentAngle = calculateTangentAngle();
            perpendicularCtx.beginPath();
            perpendicularCtx.moveTo(
                pointT.x - Math.cos(tangentAngle) * tangentLength,
                pointT.y - Math.sin(tangentAngle) * tangentLength
            );
            perpendicularCtx.lineTo(
                pointT.x + Math.cos(tangentAngle) * tangentLength,
                pointT.y + Math.sin(tangentAngle) * tangentLength
            );
            perpendicularCtx.strokeStyle = "#1a73e8"; /* Blue tangent */
            perpendicularCtx.stroke();

            // Draw radius
            perpendicularCtx.beginPath();
            perpendicularCtx.moveTo(centerX1, centerY1);
            perpendicularCtx.lineTo(pointT.x, pointT.y);
            perpendicularCtx.strokeStyle = "black";
            perpendicularCtx.stroke();

            // Draw square angle indicator
            const squareSize = 15;
            const radiusAngle = Math.atan2(pointT.y - centerY1, pointT.x - centerX1);
            const squareDistance = radius1 * 0.2;
            const squareCenter = {
                x: centerX1 + Math.cos(radiusAngle) * squareDistance,
                y: centerY1 + Math.sin(radiusAngle) * squareDistance
            };

            perpendicularCtx.beginPath();
            perpendicularCtx.moveTo(squareCenter.x, squareCenter.y);
            perpendicularCtx.lineTo(
                squareCenter.x + squareSize * Math.cos(radiusAngle),
                squareCenter.y + squareSize * Math.sin(radiusAngle)
            );
            perpendicularCtx.lineTo(
                squareCenter.x + squareSize * (Math.cos(radiusAngle) + Math.cos(tangentAngle)),
                squareCenter.y + squareSize * (Math.sin(radiusAngle) + Math.sin(tangentAngle))
            );
            perpendicularCtx.strokeStyle = "#ff9500"; /* Orange indicator */
            perpendicularCtx.stroke();

            // Draw point T
            perpendicularCtx.beginPath();
            perpendicularCtx.arc(pointT.x, pointT.y, 6, 0, Math.PI * 2);
            perpendicularCtx.fillStyle = "#ff6b6b"; /* Red point */
            perpendicularCtx.fill();
            perpendicularCtx.fillStyle = canvasTextColor();
            perpendicularCtx.font = "14px 'Segoe UI'"; /* Consistent font size */
            perpendicularCtx.fillText("T", pointT.x + 8, pointT.y + 8);
            perpendicularCtx.fillText("90°", squareCenter.x + 15, squareCenter.y + 15);
        }

        function canvasPoint(canvas, event) {
            const rect = canvas.getBoundingClientRect();
            return {
                x: (event.clientX - rect.left) * canvas.width / rect.width,
                y: (event.clientY - rect.top) * canvas.height / rect.height
            };
        }

        function canvasTextColor() {
            return '#39291f';
        }

        perpendicularCanvas.addEventListener('pointerdown', (e) => {
            const { x, y } = canvasPoint(perpendicularCanvas, e);
            const dx = x - pointT.x;
            const dy = y - pointT.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 20) {
                isDraggingT = true;
                perpendicularCanvas.setPointerCapture(e.pointerId);
            }
        });

        perpendicularCanvas.addEventListener('pointermove', (e) => {
            if (!isDraggingT) return;
            const { x, y } = canvasPoint(perpendicularCanvas, e);
            pointT = snapToCircle(x, y);
            drawPerpendicular();
        });

        perpendicularCanvas.addEventListener('pointerup', () => {
            isDraggingT = false;
        });

        perpendicularCanvas.addEventListener('pointercancel', () => {
            isDraggingT = false;
        });

        // External Point Tangent Demonstration
        const externalCanvas = document.getElementById('externalCanvas');
        const externalCtx = externalCanvas.getContext('2d');
        const pt1Input = document.getElementById('pt1Distance');
        const pt2Input = document.getElementById('pt2Distance');
        const coordinatesText = document.getElementById('coordinates');
        const PIXELS_PER_CM = 37.8;
        const centerX2 = 250;
        const centerY2 = 250;
        const radius2 = 100;

        let pointP = { x: 300, y: 100 };
        let isDraggingP = false;

        function calculateTangentPoints() {
            const dx = pointP.x - centerX2;
            const dy = pointP.y - centerY2;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist <= radius2) return { t1: null, t2: null };

            const angle = Math.atan2(dy, dx);
            const theta = Math.acos(radius2 / dist);
            
            const t1 = {
                x: centerX2 + radius2 * Math.cos(angle + theta),
                y: centerY2 + radius2 * Math.sin(angle + theta)
            };
            const t2 = {
                x: centerX2 + radius2 * Math.cos(angle - theta),
                y: centerY2 + radius2 * Math.sin(angle - theta)
            };
            return { t1, t2 };
        }

        function calculateDistance(p1, p2) {
            const dx = p2.x - p1.x;
            const dy = p2.y - p1.y;
            return Math.sqrt(dx * dx + dy * dy);
        }

        function drawExternal() {
            externalCtx.clearRect(0, 0, externalCanvas.width, externalCanvas.height);
            const { t1, t2 } = calculateTangentPoints();

            // Draw tangent lines
            if (t1 && t2) {
                const extensionLength = 100;
                [t1, t2].forEach(t => {
                    const dx = t.x - pointP.x;
                    const dy = t.y - pointP.y;
                    const length = Math.sqrt(dx * dx + dy * dy);
                    const unitX = dx / length;
                    const unitY = dy / length;
                    const extendedX = t.x + extensionLength * unitX;
                    const extendedY = t.y + extensionLength * unitY;

                    externalCtx.beginPath();
                    externalCtx.moveTo(pointP.x - extensionLength * unitX, pointP.y - extensionLength * unitY);
                    externalCtx.lineTo(extendedX, extendedY);
                    externalCtx.strokeStyle = "#1a73e8"; /* Blue tangent */
                    externalCtx.stroke();
                });
            }

            // Draw circle
            externalCtx.beginPath();
            externalCtx.arc(centerX2, centerY2, radius2, 0, Math.PI * 2);
            externalCtx.fillStyle = "#1a73e8"; /* Blue circle */
            externalCtx.fill();
            externalCtx.strokeStyle = "#1a73e8";
            externalCtx.stroke();

            // Draw tangent points and labels
            if (t1 && t2) {
                externalCtx.beginPath();
                externalCtx.arc(t1.x, t1.y, 5, 0, Math.PI * 2);
                externalCtx.arc(t2.x, t2.y, 5, 0, Math.PI * 2);
                externalCtx.fillStyle = "#ff6b6b"; /* Red points */
                externalCtx.fill();

                const distT1 = (calculateDistance(pointP, t1) / PIXELS_PER_CM).toFixed(2);
                const distT2 = (calculateDistance(pointP, t2) / PIXELS_PER_CM).toFixed(2);
                
                externalCtx.font = "14px 'Segoe UI'"; /* Consistent font size */
                externalCtx.fillStyle = canvasTextColor();
                externalCtx.fillText("T1", t1.x + 8, t1.y + 8);
                externalCtx.fillText("T2", t2.x + 8, t2.y + 8);

                const labelOffset = 20;
                externalCtx.fillText(`${distT1} cm`, (pointP.x + t1.x) / 2 + labelOffset, (pointP.y + t1.y) / 2 + labelOffset);
                externalCtx.fillText(`${distT2} cm`, (pointP.x + t2.x) / 2 + labelOffset, (pointP.y + t2.y) / 2 + labelOffset);

                // Update coordinates text
                coordinatesText.innerHTML = `Drag point P to see how tangent lines change. Current coordinates: (${Math.round(pointP.x)}, ${Math.round(pointP.y)})
                    <br>PT1: ${distT1} cm
                    <br>PT2: ${distT2} cm`;
                
                // Only update inputs when dragging
                if (isDraggingP) {
                    pt1Input.value = distT1;
                    pt2Input.value = distT2;
                }
            }

            // Draw point P
            externalCtx.beginPath();
            externalCtx.arc(pointP.x, pointP.y, 8, 0, Math.PI * 2);
            externalCtx.fillStyle = "#0f5ab5"; /* Blue point */
            externalCtx.fill();
            externalCtx.fillStyle = canvasTextColor();
            externalCtx.font = "14px 'Segoe UI'"; /* Consistent font size */
            externalCtx.fillText("P", pointP.x + 8, pointP.y + 8);
        }

        externalCanvas.addEventListener('pointerdown', (e) => {
            const { x, y } = canvasPoint(externalCanvas, e);
            const dx = x - pointP.x;
            const dy = y - pointP.y;
            if (Math.sqrt(dx * dx + dy * dy) < 20) {
                isDraggingP = true;
                externalCanvas.setPointerCapture(e.pointerId);
            }
        });

        externalCanvas.addEventListener('pointermove', (e) => {
            if (!isDraggingP) return;
            const { x, y } = canvasPoint(externalCanvas, e);
            pointP = {
                x: Math.max(0, Math.min(externalCanvas.width, x)),
                y: Math.max(0, Math.min(externalCanvas.height, y))
            };
            drawExternal();
        });

        externalCanvas.addEventListener('pointerup', () => {
            isDraggingP = false;
        });

        externalCanvas.addEventListener('pointercancel', () => {
            isDraggingP = false;
        });

        // Input event listeners
        pt1Input.addEventListener('input', (e) => {
            const dist = parseFloat(e.target.value);
            if (!isNaN(dist)) {
                const pixels = dist * PIXELS_PER_CM;
                const t1 = calculateTangentPoints().t1;
                if (t1) {
                    const angle = Math.atan2(t1.y - pointP.y, t1.x - pointP.x);
                    pointP = {
                        x: t1.x - pixels * Math.cos(angle),
                        y: t1.y - pixels * Math.sin(angle)
                    };
                    drawExternal();
                }
            }
        });

        pt2Input.addEventListener('input', (e) => {
            const dist = parseFloat(e.target.value);
            if (!isNaN(dist)) {
                const pixels = dist * PIXELS_PER_CM;
                const t2 = calculateTangentPoints().t2;
                if (t2) {
                    const angle = Math.atan2(t2.y - pointP.y, t2.x - pointP.x);
                    pointP = {
                        x: t2.x - pixels * Math.cos(angle),
                        y: t2.y - pixels * Math.sin(angle)
                    };
                    drawExternal();
                }
            }
        });

        // Initial draws
        drawPerpendicular();
        drawExternal();
        window.addEventListener('emc-theme-change', () => {
            drawPerpendicular();
            drawExternal();
        });
