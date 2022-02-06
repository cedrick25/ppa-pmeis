import SelectBox from '../../components/partials/SelectBox';
import { useQuery } from 'react-query';
import axios from 'axios';

interface Props {
    isDisabled?: boolean,
    isLoading?: boolean,
    value?: number | object | null,
    rest?: any,
}

const ClientDropdown = ({
    isMulti = true,
    isDisabled = false, 
    isLoading = false, 
    value = null, 
    ...rest
}: Props) => {
    // Fetch data
    const getClients = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/client/list`);
    const {
        isLoading: isFetching,
        isError,
        data: response,
    } = useQuery(
        'clients',
        getClients,
        {
            // initialData: props.quarters,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    return (
        <SelectBox
            isMulti={isMulti}
            options={response?.data?.data?.map(data => ({ 
                label: `${data.last_name}, ${data.first_name} ${data.middle_name || ''}`,
                value: data.client_id,
            }))}
            value={
                Array.isArray(value)
                ? value.map(v =>
                    typeof v === 'object' 
                    ? v
                    : response?.data?.data?.map(data => ({ 
                        label: `${data.last_name}, ${data.first_name} ${data.middle_name || ''}`,
                        value: data.client_id,
                    }))?.find(obj => obj.value == v)
                )
                : value
            }
            isDisabled={isDisabled || isError}
            isLoading={isLoading || isFetching}
            {...rest}
        />
    );
}

export default ClientDropdown;
