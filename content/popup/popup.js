document.addEventListener('DOMContentLoaded', function () {
    const connectBtn = document.getElementById('connectBtn');
    const resultDiv = document.getElementById('result');
    const urlInput = document.getElementById('url');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const selectedTextDiv = document.getElementById('selectedText');

    // Значения по умолчанию (можно заменить на реальные)
    // url: 'http://11.226.0.194:8000/sap/opu/odata/sap/ZRPJ01_TEST01_SRV/',
    const defaultValues = {
        url: 'http://rtc-ewm-app01.tsretail.ru:8000/sap/opu/odata/sap/ZRPJ01_TEST01_SRV/',
        username: 'ASALEK57',
        password: ''
    };

    // Загружаем сохраненные значения или используем значения по умолчанию
    chrome.storage.local.get(['odataUrl', 'odataUsername', 'odataPassword', 'selectedText'], (result) => {
        urlInput.value = result.odataUrl || defaultValues.url;
        usernameInput.value = result.odataUsername || defaultValues.username;
        passwordInput.value = result.odataPassword || defaultValues.password;

        if (result.selectedText) {
            selectedTextDiv.textContent = result.selectedText;
        } else {
            selectedTextDiv.textContent = 'Выделите текст на странице и выберите "О_тправить в SAP OData".';
        }
    });

    connectBtn.addEventListener('click', async function () {
        const baseUrl = urlInput.value.trim();
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        if (!baseUrl || !username || !password) {
            resultDiv.textContent = 'Заполните все поля!';
            return;
        }

        // Сохраняем введенные значения
        chrome.storage.local.set({
            odataUrl: baseUrl,
            odataUsername: username,
            odataPassword: password
        });

        // Получаем выделенный текст
        chrome.storage.local.get(['selectedText'], async (result) => {
            const selectedText = result.selectedText || '';

            // Формируем Basic Auth
            const auth = btoa(`${username}:${password}`);
            const headers = {
                'Authorization': `Basic ${auth}`,
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            };

            const queryUrl = `${baseUrl}abapDocSet('${encodeURIComponent(selectedText)}')`;
            try {
                console.log("Отправка запроса к:", queryUrl);
                console.log("Заголовки:", headers);
                const response = await fetch(queryUrl, {
                    method: 'GET',
                    headers: headers
                });

                if (response.ok) {
                    const data = await response.json();
                    resultDiv.textContent = JSON.stringify(data, null, 2);
                } else {
                    resultDiv.textContent = `Ошибка: ${response.status} - ${response.statusText}`;
                }
            } catch (error) {
                resultDiv.textContent = `Ошибка подключения: ${error.message}`;
            }

            // Очищаем выделенный текст после запроса
            chrome.storage.local.remove('selectedText');
        });
    });
});