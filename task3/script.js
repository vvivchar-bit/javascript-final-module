// Task 3: Closures and async/await

function createApiClient(baseUrl) {
    // Private counter stored inside closure
    let requestCount = 0;

    return {
        async get(path) {
            requestCount++;

            try {
                const response = await fetch(baseUrl + path);

                if (!response.ok) {
                    throw new Error("Request failed");
                }

                return await response.json();
            } catch (error) {
                return {
                    error: "Запит не вдався"
                };
            }
        },

        getRequestCount() {
            return requestCount;
        }
    };
}

const api = createApiClient("https://jsonplaceholder.typicode.com");

const getUserBtn = document.querySelector("#getUserBtn");
const getPostsBtn = document.querySelector("#getPostsBtn");
const wrongRequestBtn = document.querySelector("#wrongRequestBtn");
const clearBtn = document.querySelector("#clearBtn");

const requestCount = document.querySelector("#requestCount");
const lastPath = document.querySelector("#lastPath");
const statusText = document.querySelector("#statusText");
const resultContainer = document.querySelector("#resultContainer");

function updateStats(path, status) {
    requestCount.textContent = api.getRequestCount();
    lastPath.textContent = path;
    statusText.textContent = status;
}

function showLoading(path) {
    lastPath.textContent = path;
    statusText.textContent = "Завантаження...";

    resultContainer.innerHTML = `
        <div class="card">
            Виконується запит до API...
        </div>
    `;
}

function renderUser(user) {
    if (user.error) {
        renderError(user.error);
        return;
    }

    resultContainer.innerHTML = `
        <div class="card success">
            <strong>Користувач отриманий</strong><br>
            ID: ${user.id}<br>
            Ім'я: ${user.name}<br>
            Email: ${user.email}<br>
            Місто: ${user.address.city}
        </div>
    `;
}

function renderPosts(posts) {
    if (posts.error) {
        renderError(posts.error);
        return;
    }

    resultContainer.innerHTML = `
        <div class="card success">
            <strong>Пости отримані</strong><br>
            Усього постів: ${posts.length}<br>
            Нижче показано перші 5 постів.
        </div>
    `;

    posts.slice(0, 5).forEach(post => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <strong>${post.title}</strong><br>
            ${post.body}
        `;

        resultContainer.appendChild(card);
    });
}

function renderError(message) {
    resultContainer.innerHTML = `
        <div class="card error">
            <strong>Помилка</strong><br>
            ${message}
        </div>
    `;
}

getUserBtn.addEventListener("click", async () => {
    const path = "/users/1";

    showLoading(path);

    const user = await api.get(path);

    renderUser(user);
    updateStats(path, user.error ? "Помилка" : "Успішно");
});

getPostsBtn.addEventListener("click", async () => {
    const path = "/posts";

    showLoading(path);

    const posts = await api.get(path);

    renderPosts(posts);
    updateStats(path, posts.error ? "Помилка" : "Успішно");
});

wrongRequestBtn.addEventListener("click", async () => {
    const path = "/wrong-url";

    showLoading(path);

    const result = await api.get(path);

    renderError(result.error);
    updateStats(path, "Помилка");
});

clearBtn.addEventListener("click", () => {
    lastPath.textContent = "—";
    statusText.textContent = "Очікування";

    resultContainer.innerHTML = `
        <div class="card">
            Результат очищено. Лічильник запитів не скидається,
            бо він зберігається у замиканні.
        </div>
    `;
});