(function () {
    const display = document.getElementById('display');
    const keys = document.querySelector('.keys');

    function updateDisplay(value) { display.value = value; }

    function append(char) {
        if (display.value === '0') display.value = char;
        else display.value += char;
    }

    function clearAll() { updateDisplay('0'); }
    function deleteLast() {
        if (display.value.length <= 1) updateDisplay('0');
        else updateDisplay(display.value.slice(0, -1));
    }

    function calculate() {
        try {
            // Evaluate safely by restricting characters
            const expr = display.value;
            if (!/^[0-9+\-*/. ()]+$/.test(expr)) return;
            const result = Function('return ' + expr)();
            updateDisplay(String(result));
        } catch (e) { updateDisplay('Error'); }
    }

    keys.addEventListener('click', e => {
        const el = e.target;
        if (!el.classList.contains('btn')) return;
        if (el.classList.contains('num')) {
            append(el.textContent.trim());
            return;
        }
        const action = el.dataset.action;
        if (action === 'clear') clearAll();
        else if (action === 'delete') deleteLast();
        else if (action === 'equals') calculate();
        else if (el.classList.contains('op')) append(' ' + el.textContent.trim() + ' ');
    });

    // keyboard support
    window.addEventListener('keydown', e => {
        if ((e.key >= '0' && e.key <= '9') || e.key === '.') append(e.key);
        else if (e.key === 'Enter') calculate();
        else if (e.key === 'Backspace') deleteLast();
        else if (['+', '-', '*', '/', '(', ')'].includes(e.key)) append(' ' + e.key + ' ');
    });
})();
