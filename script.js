// Switch between methods
function showMethod(method) {
    document.querySelectorAll('.method-section').forEach(sec => sec.style.display = 'none');
    document.getElementById(method).style.display = 'block';
}

// ========== GAUSS ELIMINATION ==========
let gaussMatrix = [];
function generateGaussMatrix() {
    const n = parseInt(document.getElementById('gauss-vars').value);
    const container = document.getElementById('gauss-matrix');
    container.innerHTML = '';
    gaussMatrix = [];
    for (let i = 0; i < n; i++) {
        const row = [];
        const rowDiv = document.createElement('div');
        for (let j = 0; j < n; j++) {
            const inp = document.createElement('input');
            inp.type = 'number';
            inp.id = `a-${i}-${j}`;
            rowDiv.appendChild(inp);
            row.push(0);
        }
        const inpB = document.createElement('input');
        inpB.type = 'number';
        inpB.id = `b-${i}`;
        rowDiv.appendChild(inpB);
        container.appendChild(rowDiv);
        gaussMatrix.push(row);
    }
}

function solveGauss() {
    const n = gaussMatrix.length;
    let A = [];
    let B = [];
    for (let i = 0; i < n; i++) {
        A[i] = [];
        for (let j = 0; j < n; j++) {
            A[i][j] = parseFloat(document.getElementById(`a-${i}-${j}`).value);
        }
        B[i] = parseFloat(document.getElementById(`b-${i}`).value);
    }

    // Gauss elimination
    for (let i = 0; i < n; i++) {
        for (let k = i+1; k < n; k++) {
            const factor = A[k][i] / A[i][i];
            for (let j = i; j < n; j++) {
                A[k][j] -= factor * A[i][j];
            }
            B[k] -= factor * B[i];
        }
    }

    // Back-substitution
    let X = Array(n).fill(0);
    for (let i = n-1; i >= 0; i--) {
        let sum = B[i];
        for (let j = i+1; j < n; j++) {
            sum -= A[i][j]*X[j];
        }
        X[i] = sum / A[i][i];
    }

    document.getElementById('gauss-result').innerText = 'Solution: ' + X.map(x => x.toFixed(4)).join(', ');
}

// ========== TRAPEZOIDAL RULE ==========
function solveTrapezoidal() {
    const fText = document.getElementById('trap-func').value;
    const a = parseFloat(document.getElementById('trap-a').value);
    const b = parseFloat(document.getElementById('trap-b').value);
    const n = parseInt(document.getElementById('trap-n').value);

    const f = new Function('x', 'return ' + fText);

    const h = (b-a)/n;
    let sum = 0.5*(f(a)+f(b));
    for (let i=1; i<n; i++){
        sum += f(a + i*h);
    }
    const result = sum*h;
    document.getElementById('trap-result').innerText = 'Approximate Integral: ' + result.toFixed(6);
}

// ========== RUNGE-KUTTA 4 ==========
function solveRungeKutta() {
    const fText = document.getElementById('rk-func').value;
    const x0 = parseFloat(document.getElementById('rk-x0').value);
    const y0 = parseFloat(document.getElementById('rk-y0').value);
    const h = parseFloat(document.getElementById('rk-h').value);
    const xf = parseFloat(document.getElementById('rk-xf').value);

    const f = new Function('x','y','return ' + fText);

    let x = x0;
    let y = y0;
    let resultText = `x: ${x.toFixed(4)}, y: ${y.toFixed(4)}\n`;

    while (x < xf) {
        const k1 = h*f(x,y);
        const k2 = h*f(x + h/2, y + k1/2);
        const k3 = h*f(x + h/2, y + k2/2);
        const k4 = h*f(x + h, y + k3);
        y += (k1 + 2*k2 + 2*k3 + k4)/6;
        x += h;
        resultText += `x: ${x.toFixed(4)}, y: ${y.toFixed(4)}\n`;
    }

    document.getElementById('rk-result').innerText = resultText;
}