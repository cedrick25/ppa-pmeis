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
    const getRegions = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/region/list`);
    const {
        isLoading,
        isError,
        data: response,
    } = useQuery(
        'regions',
        getRegions,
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
                value: data.regionId,
            }))}
            isDisabled={isDisabled || isLoading || isError}
            placeholder={isLoading ? 'Loading...' : 'Select...'}
            {...rest}
        />
    );
}
