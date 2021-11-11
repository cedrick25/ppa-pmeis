import SelectBox from '../../components/partials/SelectBox';
import { useQuery } from 'react-query';
import axios from 'axios';

interface Props {
    isDisabled?: boolean, 
    rest?: any,
}

export default ({
    isDisabled = false, 
    ...rest
}: Props) => {
    // Fetch data
    const getPositions = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/user/position/list`);
    const {
        isLoading,
        isError,
        data: response,
    } = useQuery(
        'positions',
        getPositions,
        {
            // initialData: props.quarters,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    return (
        <SelectBox
            options={response?.data?.data?.map(data => ({ 
                label: data.name,
                value: data.positionId,
            }))}
            isDisabled={isDisabled || isLoading || isError}
            placeholder={isLoading ? 'Loading...' : 'Select...'}
            {...rest}
        />
    );
}
