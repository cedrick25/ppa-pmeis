import SelectBox from '../../../components/partials/SelectBox';
import { useQuery } from 'react-query';
import axios from 'axios';

interface Props {
    id?: string,
    region: number,
    isDisabled?: boolean,
    isLoading?: boolean,
    onChange?: any,
    value?: number | object | null,
    rest?: any,
}

const FieldOfficeDropdown = ({
    region,
    isDisabled = false,
    isLoading = false,
    value = null,
    ...rest
}: Props) => {
    // Fetch data
    const getFieldOffices = (region: number | object) =>
        typeof region === 'number'
            ? axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/field-office/by/region/${region}`)
            : axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/field-office/list`)

    const {
        isLoading: isFetching,
        isError,
        data: response,
    } = useQuery(
        [`fieldOffices${region}`, region],
        () => getFieldOffices(typeof region !== 'number' ? region?.value : region),
        {
            // initialData: props.quarters,
            retry: false,
            enabled: !!region,
            keepPreviousData: true,
            staleTime: Infinity,
        },
    );

    return (
        <SelectBox
            options={response?.data?.data?.map(data => ({
                label: data.name,
                value: data.field_office_id,
                // value: data.fieldOfficeId,
            }))}
            value={
                typeof value === 'object'
                    ? value
                    : response?.data?.data?.map(data => ({
                        label: data.name,
                        value: data.field_office_id,
                        // value: data.fieldOfficeId,
                    }))?.find(obj => obj.value == value)
            }
            isDisabled={isDisabled || isError}
            isLoading={isLoading || isFetching}
            {...rest}
        />
    );
}

export default FieldOfficeDropdown;
