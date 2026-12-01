(() => {
    const form = document.getElementById('heightForm');
    const output = document.getElementById('heightOutput');
    const distance = document.getElementById('distance');
    const angle = document.getElementById('angle');
    const example = document.getElementById('heightExample');
    const desc = document.getElementById('heightSvgDesc');
    const svg = document.getElementById('heightVisual');
    if (!form || !output || !distance || !angle || !example || !desc || !svg) return;

    function calculate() {
        const d = Number(distance.value);
        const degrees = Number(angle.value);
        if (!distance.value.trim() || !Number.isFinite(d) || d <= 0) {
            output.textContent = 'Enter a positive, finite horizontal distance.';
            distance.focus();
            return;
        }
        if (!angle.value.trim() || !Number.isFinite(degrees) || degrees <= 0 || degrees >= 90) {
            output.textContent = 'Enter an angle greater than 0° and less than 90°.';
            angle.focus();
            return;
        }
        const height = d * Math.tan(degrees * Math.PI / 180);
        if (!Number.isFinite(height)) {
            output.textContent = 'These values are too large to calculate safely.';
            return;
        }
        const rounded = Number(height.toFixed(2));
        output.replaceChildren();
        const answer = document.createElement('strong');
        answer.textContent = `Estimated height: ${rounded} m`;
        const steps = document.createElement('p');
        steps.className = 'steps';
        steps.textContent = `tan(${degrees}°) = height ÷ ${d} m; height = ${d} × tan(${degrees}°) = ${rounded} m.`;
        output.append(answer, steps);
        desc.textContent = `A right triangle shows horizontal distance ${d} metres, vertical height ${rounded} metres, and angle of elevation ${degrees} degrees.`;
        svg.querySelector('#distanceLabel').textContent = `${d} m`;
        svg.querySelector('#heightLabel').textContent = `${rounded} m`;
        svg.querySelector('#angleLabel').textContent = `${degrees}°`;
    }

    form.addEventListener('submit', event => {
        event.preventDefault();
        calculate();
    });
    example.addEventListener('click', () => {
        distance.value = '20';
        angle.value = '30';
        calculate();
    });
})();
