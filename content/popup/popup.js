document.addEventListener('DOMContentLoaded', () => {
    const urlInput = document.getElementById('url');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');

    const connectBtn = document.getElementById('connectBtn');
    const disconnectBtn = document.getElementById('disconnectBtn');

    const selectedTextDiv = document.getElementById('selectedText');
    const resultDiv = document.getElementById('result');
    const statusDiv = document.getElementById('status');

    const DEFAULTS = {
        url: 'http://rtc-ewm-app01.tsretail.ru:8000',
        username: 'ASALEK57',
        password: ''
    };

    function setState(state) {
        document.body.dataset.state = state;

        const isConnected = state === 'connected';

        urlInput.disabled = isConnected;
        usernameInput.disabled = isConnected;
        passwordInput.disabled = isConnected;

        statusDiv.textContent = isConnected
            ? 'Соединение установлено'
            : 'Соединение не установлено';
    }

    function loadState() {
        chrome.storage.local.get(
            ['odataUrl', 'odataUsername', 'odataPassword', 'isConnected', 'selectedText'],
            (data) => {
                urlInput.value = data.odataUrl || DEFAULTS.url;
                usernameInput.value = data.odataUsername || DEFAULTS.username;
                passwordInput.value = data.odataPassword || DEFAULTS.password;

                selectedTextDiv.textContent = data.selectedText
                    ? data.selectedText
                    : 'Выделите текст на странице и выберите "Отправить в SAP OData".';

                setState(data.isConnected ? 'connected' : 'disconnected');
            }
        );
    }

    connectBtn.addEventListener('click', () => {
        const url = urlInput.value.trim();
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        if (!url || !username || !password) {
            statusDiv.textContent = 'Заполните все поля';
            return;
        }

        chrome.storage.local.set({
            odataUrl: url,
            odataUsername: username,
            odataPassword: password,
            isConnected: true
        });

        setState('connected');
    });

    disconnectBtn.addEventListener('click', () => {
        chrome.storage.local.set({ isConnected: false });
        setState('disconnected');
        resultDiv.textContent = '';
    });

    async function sendRequest() {
        chrome.storage.local.get(
            ['odataUrl', 'odataUsername', 'odataPassword', 'selectedText', 'isConnected'],
            async (data) => {
                if (!data.isConnected) {
                    statusDiv.textContent = 'Нет активного соединения';
                    return;
                }

                const auth = btoa(`${data.odataUsername}:${data.odataPassword}`);
                const headers = {
                    Authorization: `Basic ${auth}`,
                    Accept: 'application/json'
                };

                const queryUrl =
                    //`${data.odataUrl}/sap/opu/odata/sap/ZRPJ01_TEST01_SRV/abapDocSet('${encodeURIComponent(data.selectedText || '')}')`;
                    `${data.odataUrl}/sap/opu/odata4/sap/zzabap_doc/default/sap/zzsrv_abap_doc/0001/abapObjectDocSet(objectID='${encodeURIComponent(data.selectedText || '')}')`;

                    try {
                    const response = await fetch(queryUrl, { headers });

                    if (!response.ok) {
                        throw new Error(`${response.status} ${response.statusText}`);
                    }

                    const json = await response.json();
                    resultDiv.textContent = JSON.stringify(json, null, 2);
                } catch (e) {
                    resultDiv.textContent = `Ошибка: ${e.message}`;
                }

                chrome.storage.local.remove('selectedText');
            }
        );
    }

    loadState();

    // sendRequest() вызывай там, где это логически нужно
});
