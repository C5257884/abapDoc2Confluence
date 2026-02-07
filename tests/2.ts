const onOptionClick: SelectProps['onChange'] = async ({ selected }) => {
        if (!selected?.value) {
            const { url } = await getPTMV(employeeInfo.Pernr).unwrap();
            const { origin } = window.location;

            window.open(`${origin}${url}`, '_blank', 'noopener,noreferrer');

            return;
        }

        if (selected?.value && data)
            dispatch(
                openAppModal({
                    modalKey: selected?.value?.modal,
                    value: {
                        data,
                        employeeInfo,
                    },
                }),
            );
    };

    const handleOpen = (payload: { open?: boolean }) => {
        if (payload.open) LazyCombinedInboxRequests({ pernr: employeeInfo.Pernr });
    };

    const loadingProps = useSelectWithLoading({
        loading: isFetching,
        visibleOptions: 1,
        Option: LoadingOptions,
    });

    if (!employeeInfo.isReqAble) {
        return null;
    }

    return (
        <PickerButtonDesktop
            size='xs'
            view='transparent'
            variant='compact'
            popoverPosition='right-start'
            onChange={onOptionClick}
            options={options}
            Option={CustomInboxOption}
            onOpen={handleOpen}
            className={cn(styles.pickerButton, { [styles.indicated]: isIndicator })}
            optionsListClassName={styles.optionsList}
            {...loadingProps}
        />
    );
};
