console.log("Content script запущен на странице:", window.location.href);

// Функция проверки, что страница — Confluence и в режиме редактирования
// function checkConfluenceEditMode() {
//   // Проверка URL на Confluence
//   const isConfluence = window.location.href.match(/\/(confluence)\//i);
// //   const isConfluence = window.location.href.match('confluence');
  
//   // Проверка режима редактирования
//   const urlParams = new URLSearchParams(window.location.search);
//   const isEditMode = urlParams.has('mode') && urlParams.get('mode') === 'edit';
  
//   // Проверка DOM на элементы редактора
//   const editorElements = document.querySelectorAll('#content-editor, .wysiwyg, [data-testid="editor-content-area"]');
//   const isEditorPresent = editorElements.length > 0;

//   console.log("Проверка Confluence:", { isConfluence, isEditMode, isEditorPresent });
//   return {
//     isConfluence: !!isConfluence,
//     isEditMode: isEditMode || isEditorPresent
//   };
// }

function checkConfluenceEditMode() {
  const url = window.location.href;

  // 1️⃣ Проверяем, что это Confluence
  const isConfluence = /confluence\.mts\.ru/i.test(window.location.hostname);

  // 2️⃣ Проверяем режим редактирования по URL (черновик, редактирование)
  const isEditUrl =
    /editpage\.action/i.test(url) ||
    /resumedraft\.action/i.test(url) ||
    /addpage\.action/i.test(url);

  // 3️⃣ Проверяем наличие редактора в DOM
  const editorElements = document.querySelectorAll(
    '#content-editor, .wysiwyg, [data-testid="editor-content-area"], [contenteditable="true"], iframe.editor-iframe'
  );
  const isEditorPresent = editorElements.length > 0;

  const isEditMode = isEditUrl || isEditorPresent;

  console.log("Проверка Confluence:", { isConfluence, isEditUrl, isEditorPresent, isEditMode });
  return { isConfluence, isEditMode };
}

// Отправляем статус в background.js
const status = checkConfluenceEditMode();
console.log("Статус страницы:", status);
chrome.runtime.sendMessage({
  type: 'confluenceStatus',
  isConfluence: status.isConfluence,
  isEditMode: status.isEditMode
});

// Обработка запросов от background.js
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log("Получено сообщение в content.js:", message);
  if (message.type === 'checkConfluenceStatus') {
    sendResponse(checkConfluenceEditMode());
    return true; // Keep the message channel open for async response
  }
});

// Слушаем изменения DOM (на случай, если редактор загружается динамически)
const observer = new MutationObserver(() => {
  const newStatus = checkConfluenceEditMode();
  if (newStatus.isEditMode !== status.isEditMode || newStatus.isConfluence !== status.isConfluence) {
    console.log("Статус изменился:", newStatus);
    chrome.runtime.sendMessage({
      type: 'confluenceStatus',
      isConfluence: newStatus.isConfluence,
      isEditMode: newStatus.isEditMode
    });
  }
});

// Наблюдаем за изменениями в DOM
observer.observe(document.body, { childList: true, subtree: true });