// Task 1: Variables, conditions, loops and functions

function summarizeNumbers(numbers) {
    const result = {
        count: numbers.length,
        sum: 0,
        evenCount: 0,
        max: undefined,
        category: "empty"
    };

    if (numbers.length === 0) {
        return result;
    }

    // The task requires using a loop without higher-order methods
    for (const number of numbers) {
        result.sum += number;

        if (number % 2 === 0) {
            result.evenCount++;
        }

        if (result.max === undefined || number > result.max) {
            result.max = number;
        }
    }

    if (result.sum > 0) {
        result.category = "positive";
    } else {
        result.category = "non-positive";
    }

    return result;
}

const numbersInput = document.querySelector("#numbersInput");
const calculateBtn = document.querySelector("#calculateBtn");
const output = document.querySelector("#output");
const exampleButtons = document.querySelectorAll("[data-example]");

function parseNumbers(inputValue) {
    const trimmedValue = inputValue.trim();

    if (trimmedValue === "") {
        return [];
    }

    const parts = trimmedValue.split(/[,\s]+/);
    const numbers = [];

    for (const part of parts) {
        const number = Number(part);

        if (Number.isNaN(number)) {
            return null;
        }

        numbers.push(number);
    }

    return numbers;
}

function renderResult(result) {
    output.innerHTML = `
        <div class="result-grid">
            <div class="card">
                <span>Кількість</span>
                <strong>${result.count}</strong>
            </div>

            <div class="card">
                <span>Сума</span>
                <strong>${result.sum}</strong>
            </div>

            <div class="card">
                <span>Парні числа</span>
                <strong>${result.evenCount}</strong>
            </div>

            <div class="card">
                <span>Максимум</span>
                <strong>${result.max === undefined ? "undefined" : result.max}</strong>
            </div>

            <div class="card">
                <span>Категорія</span>
                <strong>${result.category}</strong>
            </div>
        </div>

        <div class="category">
            Результат: category = "${result.category}"
        </div>
    `;
}

function renderError() {
    output.innerHTML = `
        <div class="error">
            Помилка: введіть тільки числа, розділені комами або пробілами.
        </div>
    `;
}

function calculateSummary() {
    const numbers = parseNumbers(numbersInput.value);

    if (numbers === null) {
        renderError();
        return;
    }

    const result = summarizeNumbers(numbers);
    renderResult(result);
}

calculateBtn.addEventListener("click", calculateSummary);

numbersInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        calculateSummary();
    }
});

exampleButtons.forEach(button => {
    button.addEventListener("click", () => {
        numbersInput.value = button.dataset.example;
        calculateSummary();
    });
});

// Initial example for demonstration
numbersInput.value = "4, 7, 2, 9";
calculateSummary();