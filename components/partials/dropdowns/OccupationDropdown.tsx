import SelectBox from '../SelectBox';
import { useQuery } from 'react-query';
import axios from 'axios';

interface Props {
    isDisabled?: boolean,
    isLoading?: boolean,
    value?: number | object | null,
    rest?: any,
}

const OccupationDropdown = ({
    isDisabled = false,
    isLoading = false,
    value = null,
    ...rest
}: Props) => {
    // Fetch data
    const getOccupation = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/occupation/list`);
    const {
        isLoading: isFetching,
        isError,
        data: response,
    } = useQuery(
        'occupation',
        getOccupation,
        {
            // initialData: props.venues,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    return (
        <SelectBox
            options={response?.data?.data?.map(data => ({
                label: data.name,
                value: data.occupationIdId,
            }))}
            value={
                typeof value === 'object'
                    ? value
                    : response?.data?.data?.map(data => ({
                        label: data.name,
                        value: data.occupationIdId,
                    }))?.find(obj => obj.value == value)
            }
            isDisabled={isDisabled || isError}
            isLoading={isLoading || isFetching}
            {...rest}
        />
    );
}

export default OccupationDropdown;
