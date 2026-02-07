import React, { type FC } from 'react';
import { useDispatch } from 'react-redux';
import cn from 'classnames';
import { getOptionTextWithIndicator, INBOX_DISABLED_TEXT_MAP, INBOX_ORDERS_MAP } from 'src/shared/constants';
import { useLazyCombinedInboxRequestsQuery } from 'src/shared/slices/api-custom-slice';
import { useLazyGetPTMVQuery } from 'src/shared/slices/api-slice';
import { openAppModal } from 'src/shared/slices/app-slice';
import { type GetPeopleMssSetItem } from 'src/shared/types/api/get-people-mss-set';
import { getAllowedRequests } from 'src/shared/utils/get-allowed-requests';

import { PickerButtonDesktop } from '@alfalab/core-components/picker-button/desktop';
import { Typography } from '@alfalab/core-components/typography';
import { type OptionShape, type SelectProps, useSelectWithLoading } from '@alfalab/core-components-select/shared';

import { CustomInboxOption } from './components/custom-imbox-option';
import { LoadingOptions } from './components/loading-options';

import styles from './inbox-option-list.module.css';

type InboxOptionListProps = {
    employeeInfo: GetPeopleMssSetItem;
    isIndicator: boolean;
};

export const InboxOptionList: FC<InboxOptionListProps> = ({ employeeInfo, isIndicator }) => {
    const dispatch = useDispatch();
    const [LazyCombinedInboxRequests, { data, isFetching }] = useLazyCombinedInboxRequestsQuery();
    const [getPTMV] = useLazyGetPTMVQuery();

    const inboxRequests = data?.getApplicableTypesSet || [];

    const options: OptionShape[] = (() => {
        if (!inboxRequests) return [];
        const getReqSetAll = data?.getReqSetAll || [];

        const requests = getAllowedRequests(
            inboxRequests.map((v) => v.type),
            getReqSetAll,
        );

        const textedRequests = requests.map(({ type, disabledType, disabledData }) => {
            const { text } = INBOX_ORDERS_MAP[type];
            const disabledText = (() => {
                const disabledString = disabledData
                    ? INBOX_DISABLED_TEXT_MAP(!!disabledData.getReqSetItem?.isrework, INBOX_ORDERS_MAP[disabledData.type].text)
                    : null;

                return text && <Typography.Text view='primary-small'>{disabledString}</Typography.Text>;
            })();

            return {
                text,
                isDisabled: !!disabledType,
                disabledText,
                data: inboxRequests.find((allData) => allData.type === type)!,
            };
        });

        // Убираем дубли заявок, с приоритетом для disabled
        const noDoubleNameRequests = Object.values(
            textedRequests.reduce(
                (acc, cur) => {
                    if (acc[cur.text] && acc[cur.text]?.isDisabled) {
                        return acc;
                    }
                    acc[cur.text] = cur;

                    return acc;
                },
                {} as Record<string, (typeof textedRequests)[number]>,
            ),
        );

        const rawOptions = noDoubleNameRequests.map(({ data: reqData, isDisabled, disabledText }) => {
            const { type } = reqData;

            return {
                key: type,
                value: { modal: INBOX_ORDERS_MAP[type].modal, isDisabled, disabledText },
                content: INBOX_ORDERS_MAP[type].text,
                showCheckMark: false,
            };
        });

        return [
            ...rawOptions,
            {
                key: 'Скорректировать недоработку и переработку',
                value: undefined,
                content: getOptionTextWithIndicator(
                    <div>
                        Скорректировать
                        <br />
                        недоработку и переработку
                    </div>,
                    isIndicator,
                ),
                showCheckMark: false,
            },
        ];
    })();
import React, { type FC } from 'react';
import { useDispatch } from 'react-redux';
import cn from 'classnames';
import { getOptionTextWithIndicator, INBOX_DISABLED_TEXT_MAP, INBOX_ORDERS_MAP } from 'src/shared/constants';
import { useLazyCombinedInboxRequestsQuery } from 'src/shared/slices/api-custom-slice';
import { useLazyGetPTMVQuery } from 'src/shared/slices/api-slice';
import { openAppModal } from 'src/shared/slices/app-slice';
import { type GetPeopleMssSetItem } from 'src/shared/types/api/get-people-mss-set';
import { getAllowedRequests } from 'src/shared/utils/get-allowed-requests';

import { PickerButtonDesktop } from '@alfalab/core-components/picker-button/desktop';
import { Typography } from '@alfalab/core-components/typography';
import { type OptionShape, type SelectProps, useSelectWithLoading } from '@alfalab/core-components-select/shared';

import { CustomInboxOption } from './components/custom-imbox-option';
import { LoadingOptions } from './components/loading-options';

import styles from './inbox-option-list.module.css';

type InboxOptionListProps = {
    employeeInfo: GetPeopleMssSetItem;
    isIndicator: boolean;
};

export const InboxOptionList: FC<InboxOptionListProps> = ({ employeeInfo, isIndicator }) => {
    const dispatch = useDispatch();
    const [LazyCombinedInboxRequests, { data, isFetching }] = useLazyCombinedInboxRequestsQuery();
    const [getPTMV] = useLazyGetPTMVQuery();

    const inboxRequests = data?.getApplicableTypesSet || [];

    const options: OptionShape[] = (() => {
        if (!inboxRequests) return [];
        const getReqSetAll = data?.getReqSetAll || [];

        const requests = getAllowedRequests(
            inboxRequests.map((v) => v.type),
            getReqSetAll,
        );

        const textedRequests = requests.map(({ type, disabledType, disabledData }) => {
            const { text } = INBOX_ORDERS_MAP[type];
            const disabledText = (() => {
                const disabledString = disabledData
                    ? INBOX_DISABLED_TEXT_MAP(!!disabledData.getReqSetItem?.isrework, INBOX_ORDERS_MAP[disabledData.type].text)
                    : null;

                return text && <Typography.Text view='primary-small'>{disabledString}</Typography.Text>;
            })();

            return {
                text,
                isDisabled: !!disabledType,
                disabledText,
                data: inboxRequests.find((allData) => allData.type === type)!,
            };
        });

        // Убираем дубли заявок, с приоритетом для disabled
        const noDoubleNameRequests = Object.values(
            textedRequests.reduce(
                (acc, cur) => {
                    if (acc[cur.text] && acc[cur.text]?.isDisabled) {
                        return acc;
                    }
                    acc[cur.text] = cur;

                    return acc;
                },
                {} as Record<string, (typeof textedRequests)[number]>,
            ),
        );

        const rawOptions = noDoubleNameRequests.map(({ data: reqData, isDisabled, disabledText }) => {
            const { type } = reqData;

            return {
                key: type,
                value: { modal: INBOX_ORDERS_MAP[type].modal, isDisabled, disabledText },
                content: INBOX_ORDERS_MAP[type].text,
                showCheckMark: false,
            };
        });

        return [
            ...rawOptions,
            {
                key: 'Скорректировать недоработку и переработку',
                value: undefined,
                content: getOptionTextWithIndicator(
                    <div>
                        Скорректировать
                        <br />
                        недоработку и переработку
                    </div>,
                    isIndicator,
                ),
                showCheckMark: false,
            },
        ];
    })();
