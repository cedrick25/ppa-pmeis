import SelectBox from '../SelectBox';
import { useQuery } from 'react-query';
import axios from 'axios';

interface Props {
    phase?: number | null,
    isDisabled?: boolean,
    isLoading?: boolean,
    value?: number | object | null,
    rest?: any,
}

const SessionActivityDropdown = ({
    phase = null,
    isDisabled = false,
    isLoading = false,
    value = null,
    ...rest
}: Props) => {
    // Fetch data
    const getSessionActivities = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session-activity/list`);
    const {
        isLoading: isFetching,
        isError,
        data: response,
    } = useQuery(
        'sessionActivities',
        getSessionActivities,
        {
            // initialData: props.sessionActivities,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    // let sessionActivityTitles = [
    //     {
    //         name: 'Special Activity',
    //         sessionActivityId: 0
    //     },
    // ]

    // if (response?.data?.data) {
    //     sessionActivityTitles = [...sessionActivityTitles, ...response?.data?.data]
    // }

    return (
        <SelectBox
            options={
                response?.data?.data?.filter(x => {
                    const phaseId = typeof phase === 'object' ? phase?.value : phase

                    // if (!phaseId || x.phaseId === phaseId || x.phaseId === null || x.sessionActivityId === 0) {
                    if (!phaseId || x.phaseId === phaseId || x.phaseId === null || x.sessionActivityId === 16) {
                        return x
                    }
                }).map(data => ({
                    label: data.name,
                    value: data.sessionActivityId,
                    isTreePlanting: data.treePlanting,
                    treatmentCategoryId: data.treatmentCategoryId,
                }))
            }
            value={
                typeof value === 'object'
                    ? value
                    : response?.data?.data?.map(data => ({
                        label: data.name,
                        value: data.sessionActivityId,
                        isTreePlanting: data.treePlanting,
                        treatmentCategoryId: data.treatmentCategoryId,
                    }))?.find(obj => obj.value == value)
            }
            isDisabled={isDisabled || isError}
            isLoading={isLoading || isFetching}
            {...rest}
        />
    );
}

export default SessionActivityDropdown;
