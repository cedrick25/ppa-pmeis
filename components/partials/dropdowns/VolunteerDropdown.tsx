import SelectBox from '../../../components/partials/SelectBox';
import { useQuery } from 'react-query';
import axios from 'axios';

interface Props {
    isMulti?: boolean,
    isDisabled?: boolean,
    isLoading?: boolean,
    value?: number | object | null,
    fieldOffice?: number | null,
    rest?: any,
}

const VolunteerDropdown = ({
    isMulti = true,
    isDisabled = false,
    isLoading = false,
    value = null,
    fieldOffice = null,
    ...rest
}: Props) => {
    const endpoint = typeof fieldOffice === 'object' && fieldOffice !== null
        ? `api/tc/volunteer/list/by/field-office`
        : 'api/tc/volunteer/list';
    console.log('fieldOffice', typeof fieldOffice === 'object' && fieldOffice !== null)
    const url = `${process.env.NEXT_PUBLIC_SERVICE_URL}/${endpoint}`
    const getVolunteers = (fieldOffice) => typeof fieldOffice === 'object' && fieldOffice !== null
        ? axios.post(url, {
            fieldOfficeId: fieldOffice.value
        })
        : axios.get(url);
    const {
        isLoading: isFetching,
        isError,
        data: response,
    } = useQuery(
        ['volunteers', fieldOffice],
        () => getVolunteers(fieldOffice),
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
                value: data.volunteer_id,
            }))}
            value={
                Array.isArray(value)
                    ? value.map(v =>
                        typeof v === 'object'
                            ? v
                            : response?.data?.data?.map(data => ({
                                label: `${data.last_name}, ${data.first_name} ${data.middle_name || ''}`,
                                value: data.volunteer_id,
                            }))?.find(obj => obj.value == v)
                    )
                    : (
                        typeof value === 'object'
                            ? value
                            : response?.data?.data?.map(data => ({
                                label: `${data.last_name}, ${data.first_name} ${data.middle_name || ''}`,
                                value: data.volunteer_id,
                            }))?.find(obj => obj.value == value)
                    )
            }
            isDisabled={isDisabled || isError}
            isLoading={isLoading || isFetching}
            {...rest}
        />
    );
}

export default VolunteerDropdown;
