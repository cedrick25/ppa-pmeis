import SelectBox from '../../components/partials/SelectBox';
import { useQuery } from 'react-query';
import axios from 'axios';

interface Props {
    region: number,
    className?: string,
    onChange?: Function,
    options?: object,
    value?: object,
    hasError?: boolean,
    isRequired?: boolean,
    isDisabled?: boolean,
}

export default ({
    region,
    className = '',
    onChange = () => void 0,
    value,
    hasError,
    isRequired = true,
    isDisabled = false,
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
            className={className}
            options={response?.data?.data?.map(data => ({ 
                label: data.name,
                value: data.fieldOfficeId,
            }))}
            value={value}
            onChange={onChange}
            hasError={hasError}
            isRequired={isRequired}
            isDisabled={isDisabled || isLoading || isError}
        />
    );
}

