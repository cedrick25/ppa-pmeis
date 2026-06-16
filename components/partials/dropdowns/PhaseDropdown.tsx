import SelectBox from '../SelectBox';
import { useQuery } from 'react-query';
import axios from 'axios';

interface Props {
    isDisabled?: boolean,
    isLoading?: boolean,
    value?: number | object | null,
    rest?: any,
}

const PhaseDropdown = ({
    isDisabled = false,
    isLoading = false,
    value = null,
    ...rest
}: Props) => {
    // Fetch data
    const getPhases = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/phases/list`);
    const {
        isLoading: isFetching,
        isError,
        data: response,
    } = useQuery(
        'phases',
        getPhases,
        {
            // initialData: props.phases,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    return (
        <SelectBox
            options={response?.data?.data?.sort((a, b) => (a.sortOrder > b.sortOrder) ? 1 : -1).map(data => ({
                label: data.name,
                value: data.phaseId,
                // value: data.fieldOfficeId,
            }))}
            value={
                typeof value === 'object'
                    ? value
                    : response?.data?.data?.map(data => ({
                        label: data.name,
                        value: data.phaseId,
                        // value: data.fieldOfficeId,
                    }))?.find(obj => obj.value == value)
            }
            isDisabled={isDisabled || isError}
            isLoading={isLoading || isFetching}
            {...rest}
        />
    );
}

export default PhaseDropdown;
