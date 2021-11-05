import SelectBox from '../../components/partials/SelectBox';
import { useQuery } from 'react-query';
import axios from 'axios';

interface Props {
    className?: string,
    onChange?: Function,
    options?: object,
    value?: object,
    hasError?: boolean,
    isRequired?: boolean,
    isDisabled?: boolean,
}

export default ({
    className = '',
    onChange = () => void 0,
    value,
    hasError,
    isRequired = true,
    isDisabled = false,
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
            className={className}
            options={response?.data?.data?.map(data => ({ 
                label: data.name,
                value: data.regionId,
            }))}
            value={value}
            onChange={onChange}
            hasError={hasError}
            isRequired={isRequired}
            isDisabled={isDisabled || isLoading || isError}
        />
    );
}

