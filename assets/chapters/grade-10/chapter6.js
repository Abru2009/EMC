const form = document.getElementById('triangleForm');
        const output = document.getElementById('triangleOutput');
        class InputError extends Error {}
        const format = value => {
            if (!Number.isFinite(value)) throw new InputError('The result is too large to calculate safely.');
            return Number(value.toPrecision(8)).toString();
        };
        form.addEventListener('submit', event => {
            event.preventDefault();
            const read = name => {
                const raw = form.elements.namedItem(name).value.trim();
                const value = Number(raw);
                if (!raw || !Number.isFinite(value)) throw new InputError(`${name} must be a finite number.`);
                if (value <= 0) throw new InputError(`${name} must be greater than zero.`);
                return value;
            };
            try {
                const a = read('sideA'), b = read('sideB'), c = read('sideC'), scale = read('scale');
                if (a + b <= c || a + c <= b || b + c <= a) throw new InputError('The side lengths must satisfy the triangle inequality.');
                const semi = (a + b + c) / 2;
                const area = Math.sqrt(semi * (semi - a) * (semi - b) * (semi - c));
                const answer = document.createElement('strong');
                answer.textContent = `Scaled sides: ${format(a * scale)}, ${format(b * scale)}, ${format(c * scale)}. Perimeter: ${format((a + b + c) * scale)}. Area: ${format(area * scale * scale)} square units.`;
                const steps = document.createElement('p');
                steps.textContent = `Original perimeter = ${format(a + b + c)}; original area ≈ ${format(area)}. Side ratio = ${format(scale)} and area ratio = ${format(scale * scale)}.`;
                output.dataset.state = 'success';
                output.replaceChildren(answer, steps);
            } catch (error) {
                if (!(error instanceof InputError)) throw error;
                output.dataset.state = 'error';
                const message = document.createElement('strong');
                message.textContent = error.message;
                output.replaceChildren(message);
            }
        });
