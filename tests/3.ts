enum InboxTexts {
    ChangeWorkTime = 'Изменить рабочее время',
    ChangeWorkFormat = 'Изменить формат работы',
    ChangeToSurv = 'Изменить режим работы на СУРВ',
    ChangeToDaily = 'Изменить режим работы на Подённо',
}

export const INBOX_BY_NAME_MAP: Record<InboxTexts, INBOX_NEW_REQS[]> = {
    [InboxTexts.ChangeWorkTime]: [INBOX_NEW_REQS.ChangeGRV, INBOX_NEW_REQS.ChangeGRV41],
    [InboxTexts.ChangeWorkFormat]: [INBOX_NEW_REQS.ChangeOnMix, INBOX_NEW_REQS.ChangeOnRemote],
    [InboxTexts.ChangeToSurv]: [INBOX_NEW_REQS.ChangeOnSurv],
    [InboxTexts.ChangeToDaily]: [INBOX_NEW_REQS.ChangeOnPodenno],
};

export const INBOX_APPLICATION_TO_REQ: Record<INBOX_NEW_REQS, INBOX_ALL_REQS[]> = {
    [INBOX_NEW_REQS.ChangeGRV]: [INBOX_ALL_REQS.ChangeGRV],
    [INBOX_NEW_REQS.ChangeGRV41]: [INBOX_ALL_REQS.ChangeGRV41],
    [INBOX_NEW_REQS.ChangeOnRemote]: [INBOX_ALL_REQS.ChageOnRemote, INBOX_ALL_REQS.ChangeOnRemote],
    [INBOX_NEW_REQS.ChangeOnMix]: [INBOX_ALL_REQS.ChageOnMix, INBOX_ALL_REQS.ChangeOnMix],
    [INBOX_NEW_REQS.ChangeOnSurv]: [INBOX_ALL_REQS.ChageOnSurv, INBOX_ALL_REQS.ChangeOnSurv],
    [INBOX_NEW_REQS.ChangeOnPodenno]: [INBOX_ALL_REQS.ChageOnPodenno, INBOX_ALL_REQS.ChangeOnPodenno],
};
// Только заявки из списка обрабатываем
export const ALL_ALLOWED_TYPES = Object.values(INBOX_APPLICATION_TO_REQ).flat(1);

export const SHARED_DISABLE_TYPES = [INBOX_NEW_REQS.ChangeGRV, INBOX_NEW_REQS.ChangeGRV41, INBOX_NEW_REQS.ChangeOnPodenno, INBOX_NEW_REQS.ChangeOnSurv];

export const INBOX_ORDERS_MAP: Record<INBOX_NEW_REQS, { text: InboxTexts; modal?: MODALS }> = {
    [INBOX_NEW_REQS.ChangeGRV]: { text: InboxTexts.ChangeWorkTime, modal: MODALS.CHANGE_WORK_TIME_PODENNO },
    [INBOX_NEW_REQS.ChangeOnRemote]: { text: InboxTexts.ChangeWorkFormat, modal: MODALS.CHANGE_WORK_MODE },
    [INBOX_NEW_REQS.ChangeOnMix]: { text: InboxTexts.ChangeWorkFormat, modal: MODALS.CHANGE_WORK_MODE },
    [INBOX_NEW_REQS.ChangeOnSurv]: { text: InboxTexts.ChangeToSurv, modal: MODALS.CHANGE_ON_SURV },
    [INBOX_NEW_REQS.ChangeOnPodenno]: { text: InboxTexts.ChangeToDaily, modal: MODALS.CHANGE_ON_PODENNO },
    [INBOX_NEW_REQS.ChangeGRV41]: { text: InboxTexts.ChangeWorkTime, modal: MODALS.CHANGE_WORK_TIME_SURV },
} as const;
