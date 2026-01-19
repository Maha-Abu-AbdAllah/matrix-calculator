const translations = {
    "en": {
        "main_title": "Matrix Solver",
        "matrix_addition": "Matrix Addition",
        "matrix_addition_desc": "Add two matrices of the same dimensions",
        "matrix_subtraction": "Matrix Subtraction",
        "matrix_subtraction_desc": "Subtract two matrices of the same dimensions",
        "scalar_multiplication": "Scalar Multiplication",
        "scalar_multiplication_desc": "Multiply a matrix by a scalar value",
        "matrix_multiplication": "Matrix Multiplication",
        "matrix_multiplication_desc": "Multiply two matrices (A × B)",
        "matrix_determinant": "Matrix Determinant",
        "matrix_determinant_desc": "Calculate the determinant of a square matrix",
        "matrix_inverse": "Matrix Inverse",
        "matrix_inverse_desc": "Find the inverse of a square matrix",
        "linear_system": "Linear System Solver",
        "linear_system_desc": "Solve a system of linear equations",
        "first_matrix": "First Matrix",
        "second_matrix": "Second Matrix",
        "scalar_value": "Scalar Value",
        "system_equations": "System of Equations",
        "rows": "Rows:",
        "cols": "Columns:",
        "equations": "Equations:",
        "variables": "Variables:",
        "calculate": "Calculate",
        "reset": "Reset",
        "result": "Result",
        "select_operation": "Select an Operation"
    },
    "ar": {
        "main_title": "حل المصفوفات",
        "matrix_addition": "جمع المصفوفات",
        "matrix_addition_desc": "جمع مصفوفتين لهما نفس الأبعاد",
        "matrix_subtraction": "طرح المصفوفات",
        "matrix_subtraction_desc": "طرح مصفوفتين لهما نفس الأبعاد",
        "scalar_multiplication": "ضرب بعدد",
        "scalar_multiplication_desc": "ضرب مصفوفة بعدد ثابت",
        "matrix_multiplication": "ضرب المصفوفات",
        "matrix_multiplication_desc": "ضرب مصفوفتين (A × B)",
        "matrix_determinant": "محدد المصفوفة",
        "matrix_determinant_desc": "حساب محدد مصفوفة مربعة",
        "matrix_inverse": "معكوس المصفوفة",
        "matrix_inverse_desc": "إيجاد معكوس مصفوفة مربعة",
        "linear_system": "حل نظام معادلات خطية",
        "linear_system_desc": "حل نظام معادلات خطية",
        "first_matrix": "المصفوفة الأولى",
        "second_matrix": "المصفوفة الثانية",
        "scalar_value": "القيمة العددية",
        "system_equations": "نظام المعادلات",
        "rows": "صفوف:",
        "cols": "أعمدة:",
        "equations": "معادلات:",
        "variables": "متغيرات:",
        "calculate": "احسب",
        "reset": "إعادة ضبط",
        "result": "النتيجة",
        "select_operation": "اختر عملية"
    }
};

let currentLang = "en";
let currentOperation = '';
function roundToPrecision(num, precision = 8) {
    if (typeof num !== 'number' || isNaN(num)) return num;
    const factor = Math.pow(10, precision);
    return Math.round(num * factor) / factor;
}

function formatNumber(num) {
    const rounded = roundToPrecision(num, 8);
    if (Math.abs(rounded) < 1e-8) return "0";
    const str = rounded.toString();
    const decimalIndex = str.indexOf('.');
    if (decimalIndex === -1) return str;
    let trimmed = str;
    if (decimalIndex !== -1) {
        trimmed = str.replace(/(\.\d*?)0+$/, '$1');
        if (trimmed.endsWith('.')) trimmed = trimmed.slice(0, -1);
    }
    
    if (trimmed.includes('.')) {
        const parts = trimmed.split('.');
        if (parts[1].length > 8) {
            trimmed = parts[0] + '.' + parts[1].substring(0, 8);
        }
    }
    
    return trimmed;
}

function setLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
}

function setupLanguageDropdown() {
    const langBtn = document.querySelector('.lang-btn');
    const langMenu = document.querySelector('.lang-menu');

    if (langBtn && langMenu) {
        langBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            langMenu.classList.toggle('show');
        });

        document.querySelectorAll('.lang-menu a').forEach(link => {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                const lang = this.getAttribute('data-lang');
                setLanguage(lang);
                langMenu.classList.remove('show');
            });
        });

        document.addEventListener('click', function (e) {
            if (!e.target.closest('.lang-dropdown')) {
                langMenu.classList.remove('show');
            }
        });
    }
}

function selectOperation(operation) {
    currentOperation = operation;
    resetInputs();

    document.getElementById('operation-title').textContent = getOperationTitle(operation);
    document.getElementById('calculate-btn').classList.remove('hidden');

    if (operation === 'determinant' || operation === 'inverse') {
        document.getElementById('matrix1-input').classList.remove('hidden');
        createMatrixInput('matrix1', 2, 2, true); 
    } else {
        createMatrixInput('matrix1', 2, 2, false); 
        createMatrixInput('matrix2', 2, 2, false);

        switch (operation) {
            case 'addition':
            case 'subtraction':
                document.getElementById('matrix1-input').classList.remove('hidden');
                document.getElementById('matrix2-input').classList.remove('hidden');
                break;
            case 'scalar':
                document.getElementById('matrix1-input').classList.remove('hidden');
                document.getElementById('scalar-input').classList.remove('hidden');
                break;
            case 'multiplication':
                document.getElementById('matrix1-input').classList.remove('hidden');
                document.getElementById('matrix2-input').classList.remove('hidden');
                break;
            case 'system':
                document.getElementById('system-input').classList.remove('hidden');
                createSystemInput(2, 2);
                break;
        }
    }
}

function getOperationTitle(operation) {
    const titles = {
        'addition': translations[currentLang]['matrix_addition'],
        'subtraction': translations[currentLang]['matrix_subtraction'],
        'scalar': translations[currentLang]['scalar_multiplication'],
        'multiplication': translations[currentLang]['matrix_multiplication'],
        'determinant': translations[currentLang]['matrix_determinant'],
        'inverse': translations[currentLang]['matrix_inverse'],
        'system': translations[currentLang]['linear_system']
    };
    return titles[operation] || translations[currentLang]['select_operation'];
}

function createMatrixInput(matrixId, rows, cols, isSquare = false) {
    const matrixDiv = document.getElementById(matrixId);
    matrixDiv.innerHTML = '';
    matrixDiv.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            const input = document.createElement('input');
            input.type = 'number';
            input.value = i === j ? '1' : '0';
            input.step = 'any'; 
            input.dataset.row = i;
            input.dataset.col = j;
            matrixDiv.appendChild(input);
        }
    }

    const rowsInput = document.getElementById(matrixId === 'matrix1' ? 'rows1' : 'rows2');
    const colsInput = document.getElementById(matrixId === 'matrix1' ? 'cols1' : 'cols2');

    rowsInput.onchange = () => {
        let newRows = parseInt(rowsInput.value);
        let newCols = isSquare ? newRows : parseInt(colsInput.value);
        if (isSquare) colsInput.value = newRows;
        createMatrixInput(matrixId, newRows, newCols, isSquare);
    };

    colsInput.onchange = () => {
        let newCols = parseInt(colsInput.value);
        let newRows = isSquare ? newCols : parseInt(rowsInput.value);
        if (isSquare) rowsInput.value = newCols;
        createMatrixInput(matrixId, newRows, newCols, isSquare);
    };
}

function createSystemInput(equations, variables) {
    const systemDiv = document.getElementById('system-matrix');
    systemDiv.innerHTML = '';

    systemDiv.style.gridTemplateColumns = `repeat(${parseInt(variables) + 2}, auto)`;
    systemDiv.style.gap = '15px';
    systemDiv.style.alignItems = 'center';
    systemDiv.style.justifyContent = 'center';

    for (let j = 0; j < variables; j++) {
        const header = document.createElement('div');
        header.className = 'coefficient';
        header.textContent = `x${j + 1}`;
        header.style.textAlign = 'center';
        header.style.fontWeight = 'bold';
        systemDiv.appendChild(header);
    }

    const constantHeader = document.createElement('div');
    constantHeader.className = 'constant-value';
    constantHeader.textContent = 'Constant';
    constantHeader.style.textAlign = 'center';
    constantHeader.style.fontWeight = 'bold';
    systemDiv.appendChild(constantHeader);
    systemDiv.appendChild(document.createElement('div'));

    for (let i = 0; i < equations; i++) {
        for (let j = 0; j < variables; j++) {
            const input = document.createElement('input');
            input.type = 'number';
            input.value = i === j ? '1' : '0';
            input.step = 'any';
            input.dataset.row = i;
            input.dataset.col = j;
            input.placeholder = '0';
            systemDiv.appendChild(input);
        }
        
        const equalsSign = document.createElement('span');
        equalsSign.textContent = '=';
        equalsSign.style.textAlign = 'center';
        systemDiv.appendChild(equalsSign);

        const constantInput = document.createElement('input');
        constantInput.type = 'number';
        constantInput.value = '0';
        constantInput.step = 'any'; 
        constantInput.dataset.row = i;
        constantInput.dataset.col = variables; 
        constantInput.placeholder = '0';
        constantInput.className = 'constant-value';
        constantInput.style.background = 'rgba(255, 175, 204, 0.1)';
        constantInput.style.border = '2px solid rgba(255, 175, 204, 0.3)';
        systemDiv.appendChild(constantInput);
    }

    const equationsInput = document.getElementById('equations');
    const variablesInput = document.getElementById('variables');

    equationsInput.onchange = () => {
        createSystemInput(parseInt(equationsInput.value), parseInt(variablesInput.value));
    };

    variablesInput.onchange = () => {
        createSystemInput(parseInt(equationsInput.value), parseInt(variablesInput.value));
    };
}

function calculate() {
    let resultHTML = '';

    try {
        switch (currentOperation) {
            case 'addition':
                {
                    const matrixA = getMatrixValues('matrix1');
                    const matrixB = getMatrixValues('matrix2');
                    if (matrixA.length !== matrixB.length || matrixA[0].length !== matrixB[0].length) {
                        throw new Error('Matrices must have the same dimensions for addition');
                    }
                    const sum = addMatrices(matrixA, matrixB);
                    resultHTML = displayMatrix(sum, 'Matrix Sum:');
                    break;
                }

            case 'subtraction':
                {
                    const matrixC = getMatrixValues('matrix1');
                    const matrixD = getMatrixValues('matrix2');
                    if (matrixC.length !== matrixD.length || matrixC[0].length !== matrixD[0].length) {
                        throw new Error('Matrices must have the same dimensions for subtraction');
                    }
                    const difference = subtractMatrices(matrixC, matrixD);
                    resultHTML = displayMatrix(difference, 'Matrix Difference:');
                    break;
                }

            case 'scalar':
                {
                    const matrixE = getMatrixValues('matrix1');
                    const scalar = parseFloat(document.getElementById('scalar-value').value);
                    if (isNaN(scalar)) throw new Error('Invalid scalar value');
                    const product = multiplyMatrixByScalar(matrixE, scalar);
                    resultHTML = displayMatrix(product, `Matrix multiplied by ${scalar}:`);
                    break;
                }

            case 'multiplication':
                {
                    const matrixF = getMatrixValues('matrix1');
                    const matrixG = getMatrixValues('matrix2');
                    if (matrixF[0].length !== matrixG.length) {
                        throw new Error('Number of columns in the first matrix must equal the number of rows in the second matrix');
                    }
                    const multiplication = multiplyMatrices(matrixF, matrixG);
                    resultHTML = displayMatrix(multiplication, 'Matrix Product:');
                    break;
                }

            case 'determinant':
                {
                    const matrixH = getMatrixValues('matrix1');
                    if (matrixH.length !== matrixH[0].length) {
                        throw new Error('Matrix must be square to calculate its determinant');
                    }
                    const determinant = calculateDeterminant(matrixH);
                    resultHTML = `
                        <div class="result-success">
                            <div class="result-title">Determinant</div>
                            <div class="result-value">${formatNumber(determinant)}</div>
                        </div>
                        ${displayMatrix(matrixH, 'Input Matrix:')}
                    `;
                    break;
                }

            case 'inverse':
                {
                    const matrixI = getMatrixValues('matrix1');
                    if (matrixI.length !== matrixI[0].length) {
                        throw new Error('Matrix must be square to calculate its inverse');
                    }
                    const inverse = calculateInverse(matrixI);
                    if (inverse) {
                        resultHTML = `
                            ${displayMatrix(matrixI, 'Original Matrix:')}
                            ${displayMatrix(inverse, 'Inverse Matrix:')}
                        `;
                    } else {
                         resultHTML = `
                            ${displayMatrix(matrixI, 'Original Matrix:')}
                            <div class="result-error">Matrix is not invertible (determinant is zero)</div>
                         `;
                    }
                    break;
                }

            case 'system':
                {
                    const { coefficients, constants } = getSystemValues();
                    if (coefficients.length !== coefficients[0].length) {
                        throw new Error('For a unique solution, the number of equations must equal the number of variables (square matrix).');
                    }
                    
                    resultHTML += '<div class="solution-title">System of Equations:</div>';
                    for (let i = 0; i < coefficients.length; i++) {
                        let equationHTML = '<div class="system-equation">';
                        let isFirstTerm = true;
                        for (let j = 0; j < coefficients[i].length; j++) {
                            const coeff = coefficients[i][j];
                            if (coeff !== 0) {
                                const sign = !isFirstTerm && coeff > 0 ? '+ ' : (coeff < 0 ? '- ' : '');
                                const absCoeff = Math.abs(coeff);
                                const coeffDisplay = absCoeff === 1 ? '' : formatNumber(absCoeff);
                                
                                equationHTML += ` ${sign} ${coeffDisplay}x<sub>${j+1}</sub>`;
                                isFirstTerm = false;
                            }
                        }
                        equationHTML += ` = ${formatNumber(constants[i])}</div>`;
                        resultHTML += equationHTML;
                    }

                    const solution = solveLinearSystem(coefficients, constants);
                    if (solution) {
                        resultHTML += '<div class="solution-title" style="margin-top: 30px;">Solution:</div>';
                        resultHTML += '<div class="solution-grid">';
                        solution.forEach((value, index) => {
                            const formattedValue = formatNumber(value);
                            resultHTML += `
                                <div class="solution-item-improved">
                                    <div class="solution-variable-improved">x<sub>${index + 1}</sub></div>
                                    <div class="solution-value-improved">${formattedValue}</div>
                                </div>
                            `;
                        });
                        resultHTML += '</div>';
                        
                        resultHTML += '<div class="solution-title" style="margin-top: 20px; font-size: 14px; color: #666;">Precise Values (8 decimal places):</div>';
                        resultHTML += '<div class="solution-grid" style="font-size: 14px;">';
                        solution.forEach((value, index) => {
                            resultHTML += `
                                <div class="solution-item-improved">
                                    <div class="solution-variable-improved">x<sub>${index + 1}</sub></div>
                                    <div class="solution-value-improved">${value.toFixed(8)}</div>
                                </div>
                            `;
                        });
                        resultHTML += '</div>';
                    } else {
                        resultHTML += '<div class="result-error" style="margin-top: 20px;">The system does not have a unique solution (determinant is zero).</div>';
                    }
                    break;
                }
        }

        document.getElementById('result-content').innerHTML = resultHTML;
        document.getElementById('result').classList.remove('hidden');
    } catch (error) {
        document.getElementById('result-content').innerHTML = `<div class="result-error">Error: ${error.message}</div>`;
        document.getElementById('result').classList.remove('hidden');
    }
}

function displayMatrix(matrix, title) {
    let html = `
        <div class="matrix-center">
            <div class="matrix-display">
                <div class="matrix-label">${title}</div>
                <div class="matrix-brackets">
                    <div class="bracket">[</div>
                    <div class="result-matrix-centered" style="grid-template-columns: repeat(${matrix[0].length}, 1fr);">
    `;

    for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix[i].length; j++) {
            html += `<div class="result-cell">${formatNumber(matrix[i][j])}</div>`;
        }
    }

    html += `
                    </div>
                    <div class="bracket">]</div>
                </div>
            </div>
        </div>
    `;
    return html;
}

function getMatrixValues(matrixId) {
    const matrixDiv = document.getElementById(matrixId);
    const inputs = matrixDiv.querySelectorAll('input');
    const rows = parseInt(document.getElementById(matrixId === 'matrix1' ? 'rows1' : 'rows2').value);
    const cols = parseInt(document.getElementById(matrixId === 'matrix1' ? 'cols1' : 'cols2').value);

    const matrix = [];
    for (let i = 0; i < rows; i++) {
        matrix[i] = [];
        for (let j = 0; j < cols; j++) {
            const input = Array.from(inputs).find(input =>
                parseInt(input.dataset.row) === i && parseInt(input.dataset.col) === j);
            matrix[i][j] = parseFloat(input.value) || 0;
        }
    }
    return matrix;
}

function getSystemValues() {
    const systemDiv = document.getElementById('system-matrix');
    const inputs = systemDiv.querySelectorAll('input');
    const equations = parseInt(document.getElementById('equations').value);
    const variables = parseInt(document.getElementById('variables').value);

    const coefficients = [];
    const constants = [];

    for (let i = 0; i < equations; i++) {
        coefficients[i] = [];
        for (let j = 0; j < variables; j++) {
            const input = Array.from(inputs).find(input =>
                parseInt(input.dataset.row) === i && parseInt(input.dataset.col) === j);
            coefficients[i][j] = parseFloat(input.value) || 0;
        }

        const constantInput = Array.from(inputs).find(input =>
            parseInt(input.dataset.row) === i && parseInt(input.dataset.col) === variables);
        constants[i] = parseFloat(constantInput.value) || 0;
    }

    return { coefficients, constants };
}

function resetAll() {
    currentOperation = '';
    document.getElementById('operation-title').textContent = translations[currentLang]['select_operation'];
    document.getElementById('calculate-btn').classList.add('hidden');
    resetInputs();
    document.getElementById('result').classList.add('hidden');
}

function resetInputs() {
    document.getElementById('matrix1-input').classList.add('hidden');
    document.getElementById('matrix2-input').classList.add('hidden');
    document.getElementById('scalar-input').classList.add('hidden');
    document.getElementById('system-input').classList.add('hidden');
    document.getElementById('result').classList.add('hidden');
}

function addMatrices(a, b) {
    return a.map((row, i) => row.map((val, j) => roundToPrecision(val + b[i][j])));
}

function subtractMatrices(a, b) {
    return a.map((row, i) => row.map((val, j) => roundToPrecision(val - b[i][j])));
}

function multiplyMatrixByScalar(matrix, scalar) {
    return matrix.map(row => row.map(val => roundToPrecision(val * scalar)));
}

function multiplyMatrices(a, b) {
    const result = new Array(a.length).fill(0).map(() => new Array(b[0].length).fill(0));

    for (let i = 0; i < a.length; i++) {
        for (let j = 0; j < b[0].length; j++) {
            let sum = 0;
            for (let k = 0; k < a[0].length; k++) {
                sum += a[i][k] * b[k][j];
            }
            result[i][j] = roundToPrecision(sum);
        }
    }
    return result;
}

function calculateDeterminant(matrix) {
    const n = matrix.length;
    if (n === 1) {
        return matrix[0][0];
    }
    if (n === 2) {
        return roundToPrecision(matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0]);
    }

    let det = 0;
    for (let j = 0; j < n; j++) {
        const subMatrix = matrix.slice(1).map(row => row.filter((_, colIndex) => colIndex !== j));
        const sign = (j % 2 === 0) ? 1 : -1;
        det += sign * matrix[0][j] * calculateDeterminant(subMatrix);
    }
    return roundToPrecision(det);
}

function calculateInverse(matrix) {
    const n = matrix.length;
    const det = calculateDeterminant(matrix);
    if (Math.abs(det) < 1e-8) {
        return null; 
    }

    const identity = new Array(n).fill(0).map((_, i) =>
        new Array(n).fill(0).map((__, j) => (i === j ? 1 : 0))
    );

    const augmented = matrix.map((row, i) => [...row, ...identity[i]]);

    for (let i = 0; i < n; i++) {
        let pivotRow = i;
        for (let j = i + 1; j < n; j++) {
            if (Math.abs(augmented[j][i]) > Math.abs(augmented[pivotRow][i])) {
                pivotRow = j;
            }
        }
        [augmented[i], augmented[pivotRow]] = [augmented[pivotRow], augmented[i]];

        const pivot = augmented[i][i];
        for (let j = i; j < 2 * n; j++) {
            augmented[i][j] = roundToPrecision(augmented[i][j] / pivot);
        }

        for (let j = 0; j < n; j++) {
            if (i !== j) {
                const factor = augmented[j][i];
                for (let k = i; k < 2 * n; k++) {
                    augmented[j][k] = roundToPrecision(augmented[j][k] - factor * augmented[i][k]);
                }
            }
        }
    }

    const inverse = augmented.map(row => row.slice(n).map(val => roundToPrecision(val)));
    return inverse;
}

function solveLinearSystem(coefficients, constants) {
    const n = coefficients.length;
    
    const det = calculateDeterminant(coefficients);
    if (Math.abs(det) < 1e-8) {
        return null;
    }
    
    const solution = [];
    
    for (let k = 0; k < n; k++) {
        const modifiedMatrix = coefficients.map(row => [...row]);
        
        for (let i = 0; i < n; i++) {
            modifiedMatrix[i][k] = constants[i];
        }
        const detModified = calculateDeterminant(modifiedMatrix);
        const xk = detModified / det;
        solution.push(roundToPrecision(xk, 8));
    }
    
    return solution;
}

document.addEventListener('DOMContentLoaded', function() {
    setupLanguageDropdown();
    setLanguage("en");
});