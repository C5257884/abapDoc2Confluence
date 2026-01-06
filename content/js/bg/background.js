console.log("Фоновый скрипт запущен");

let isConfluenceEditMode = false;

// Очищаем все меню при установке или обновлении расширения
chrome.runtime.onInstalled.addListener(() => {
  console.log("Очистка всех контекстных меню при установке/обновлении");
  chrome.contextMenus.removeAll(() => {
    if (chrome.runtime.lastError) {
      console.error("Ошибка при очистке меню:", chrome.runtime.lastError.message);
    } else {
      console.log("Все контекстные меню удалены");
    }
    // Попытка удалить старый пункт меню с предполагаемым ID
    chrome.contextMenus.remove("getSapDocumentation", () => {
      if (chrome.runtime.lastError) {
        console.log("Пункт 'getSapDocumentation' не найден или не удален:", chrome.runtime.lastError.message);
      } else {
        console.log("Пункт 'getSapDocumentation' удален");
      }
    });
  });
});

// Функция для обновления контекстного меню
function updateContextMenu() {
  chrome.contextMenus.removeAll(() => {
    if (chrome.runtime.lastError) {
      console.error("Ошибка при очистке меню:", chrome.runtime.lastError.message);
    } else {
      console.log("Контекстные меню очищены перед обновлением");
      if (isConfluenceEditMode) {
        console.log("Создание контекстного меню для Confluence в режиме редактирования");
        chrome.contextMenus.create({
          id: "sapOdataContextMenu",
          title: "Отправить '%s' в SAP OData",
          contexts: ["selection"]
        }, () => {
          if (chrome.runtime.lastError) {
            console.error("Ошибка создания контекстного меню:", chrome.runtime.lastError.message);
          } else {
            console.log("Контекстное меню создано: Отправить '%s' в SAP OData");
          }
        });
      } else {
        console.log("Контекстное меню не создано: не Confluence или не режим редактирования");
      }
    }
  });
}

// Слушаем сообщения от content.js
chrome.runtime.onMessage.addListener((message, sender, sendResponse)=>{
  if (message.type === 'confluenceStatus') {
    isConfluenceEditMode = message.isConfluence && message.isEditMode;
    updateContextMenu();
  }
});

// Обработка клика по контекстному меню
chrome.contextMenus.onClicked.addListener((info, tab) => {
  console.log("Клик по меню:", info);
  if (info.menuItemId === "sapOdataContextMenu" && info.selectionText) {
    chrome.storage.local.set({ selectedText: info.selectionText }, () => {
      if (chrome.runtime.lastError) {
        console.error("Ошибка при сохранении selectedText:", chrome.runtime.lastError.message);
      } else {
        console.log("Текст сохранен:", info.selectionText);
        chrome.action.openPopup();
      }
    });
  }
});

// Проверяем статус при активации вкладки
chrome.tabs.onActivated.addListener((activeInfo) => {
  chrome.tabs.get(activeInfo.tabId, (tab) => {
    if (tab.url && (tab.url.includes('confluence'))) {
      // chrome.tabs.sendMessage(tab.id, { type: 'checkConfluenceStatus' }, (response) => {
        safeSendMessage(tab.id, { type: 'checkConfluenceStatus' }, (response) => {
        if (chrome.runtime.lastError) {
          console.error("Ошибка отправки сообщения:", chrome.runtime.lastError.message);
        } else if (response) {
          isConfluenceEditMode = response.isConfluence && response.isEditMode;
          updateContextMenu();
        }
      });
    } else {
      isConfluenceEditMode = false;
      updateContextMenu();
    }
  });
});

// Проверяем статус при загрузке страницы
chrome.webNavigation.onCompleted.addListener((details) => {
  if (details.frameId === 0) {
    // chrome.tabs.sendMessage(details.tabId, { type: 'checkConfluenceStatus' }, (response) => {
    safeSendMessage(details.tabId, { type: 'checkConfluenceStatus' }, (response) => {
      if (chrome.runtime.lastError) {
        console.error("Ошибка отправки сообщения:", chrome.runtime.lastError.message);
      } else if (response) {
        isConfluenceEditMode = response.isConfluence && response.isEditMode;
        updateContextMenu();
      }
    });
  }
}, { url: [{ pathContains: '/confluence/' }] });

function safeSendMessage(tabId, message, callback) {
  chrome.tabs.sendMessage(tabId, message, (response) => {
    if (chrome.runtime.lastError) {
      console.warn("sendMessage не удалось:", chrome.runtime.lastError.message);
      chrome.scripting.executeScript(
        { target: { tabId, allFrames: true }, files: ["content/js/common/content.js"] },
        () => {
          if (chrome.runtime.lastError) {
            console.error("executeScript ошибка:", chrome.runtime.lastError.message);
            callback?.(null);
            return;
          }
          // после инъекции повторная попытка
          chrome.tabs.sendMessage(tabId, message, (resp2) => {
            if (chrome.runtime.lastError) {
              console.error("Повторная отправка провалилась:", chrome.runtime.lastError.message);
              callback?.(null);
            } else {
              callback?.(resp2);
            }
          });
        }
      );
    } else {
      callback?.(response);
    }
  });
}