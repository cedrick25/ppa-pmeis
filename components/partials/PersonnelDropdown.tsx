import SelectBox from '../../components/partials/SelectBox';
import { useQuery } from 'react-query';
import axios from 'axios';

interface Props {
    isDisabled?: boolean,
    isLoading?: boolean,
    value?: number | object | null,
    rest?: any,
}

const PersonnelDropdown = ({
    isDisabled = false, 
    isLoading = false, 
    value = null, 
    ...rest
}: Props) => {
    // Fetch data
    const getPersonnels = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/user/list`);
    const {
        isLoading: isFetching,
        isError,
        data: response,
    } = useQuery(
        'personnels',
        getPersonnels,
        {
            // initialData: props.quarters,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    return (
        <SelectBox
            isMulti
            options={response?.data?.data?.map(data => ({ 
                label: `${data.last_name}, ${data.first_name} ${data.middle_name || ''}`,
                value: data.user_account_id,
                // value: data.fieldOfficeId,
            }))}
            value={
                typeof value === 'object' 
                ? value
                : response?.data?.data?.map(data => ({ 
                    label: `${data.last_name}, ${data.first_name} ${data.middle_name || ''}`,
                    value: data.user_account_id,
                    // value: data.fieldOfficeId,
                }))?.find(obj => obj.value == value)
            }
            isDisabled={isDisabled || isError}
            isLoading={isLoading || isFetching}
            {...rest}
        />
    );
}

export default PersonnelDropdown;
