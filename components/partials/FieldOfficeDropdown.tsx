import SelectBox from '../../components/partials/SelectBox';
import { useQuery } from 'react-query';
import axios from 'axios';

interface Props {
    region: number,
    isDisabled?: boolean, 
    rest?: any,
}

export default ({
    region,
    isDisabled = false, 
    ...rest
}: Props) => {
    // Fetch data
    const getFieldOffices = (region: number) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/field-office/by/region/${region}`);
    const {
        isLoading,
        isError,
        data: response,
    } = useQuery(
        ['fieldOffices', region],
        () => getFieldOffices(region),
        {
            // initialData: props.quarters,
            // retry: false,
            enabled: !!region,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    return (
        <SelectBox
            options={response?.data?.data?.map(data => ({ 
                label: data.name,
                value: data.fieldOfficeId,
            }))}
            isDisabled={isDisabled || isLoading || isError}
            placeholder={isLoading ? 'Loading...' : 'Select...'}
            {...rest}
        />
    );
}
