import SelectBox from '../../components/partials/SelectBox';
import { useQuery } from 'react-query';
import axios from 'axios';

interface Props {
    isDisabled?: boolean,
    isLoading?: boolean,
    value?: number | object | null,
    fieldOffice?: number,
    clientType?: number,
    exclude?: array,
    rest?: any,
}

const ClientDropdown = ({
    isMulti = true,
    isDisabled = false,
    isLoading = false,
    value = null,
    fieldOffice = null,
    clientType = null,
    exclude = [],
    ...rest
}: Props) => {
    const url = clientType
        ? `api/tc/client/list/${fieldOffice}/${clientType}`
        : 'api/tc/client/list';

    const properties =
    // clientType
    // ? {
    //     id: 'clientId',
    //     firstName: 'firstName',
    //     middleName: 'middleName',
    //     lastName: 'lastName',
    // }
    // : 
    {
        id: 'client_id',
        firstName: 'first_name',
        middleName: 'middle_name',
        lastName: 'last_name',
    };
    // Fetch data
    const getClients = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/${url}`);
    const {
        isLoading: isFetching,
        isError,
        data: response,
    } = useQuery(
        `clients${clientType}`,
        getClients,
        {
            // initialData: props.quarters,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    // console.log(typeof value === 'object'
    //     ? value
    //     : response?.data?.data?.map(data => ({
    //         label: `${data[properties.lastName]}, ${data[properties.firstName]} ${data[properties.middleName] || ''}`,
    //         value: data[properties.id],
    //     }))?.find(obj => obj.value == value))

    return (
        <SelectBox
            isMulti={isMulti}
            options={
                response?.data?.data
                    ?.map(data => ({
                        label: `${data[properties.lastName]}, ${data[properties.firstName]} ${data[properties.middleName] || ''}`,
                        value: data[properties.id],
                    }))
                    .filter(data => !exclude.map(x => x?.value).includes(data.value))
            }
            value={
                Array.isArray(value)
                    ? value.map(v =>
                        typeof v === 'object'
                            ? v
                            : response?.data?.data?.map(data => ({
                                label: `${data[properties.lastName]}, ${data[properties.firstName]} ${data[properties.middleName] || ''}`,
                                value: data[properties.id],
                            }))?.find(obj => obj.value == v)
                    )
                    : (
                        typeof value === 'object'
                            ? value
                            : response?.data?.data?.map(data => ({
                                label: `${data[properties.lastName]}, ${data[properties.firstName]} ${data[properties.middleName] || ''}`,
                                value: data[properties.id],
                            }))?.find(obj => obj.value == value)
                    )
            }
            isDisabled={isDisabled || isError}
            isLoading={isLoading || isFetching}
            {...rest}
        />
    );
}

export default ClientDropdown;
