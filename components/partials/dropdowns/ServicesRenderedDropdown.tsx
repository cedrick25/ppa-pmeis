import SelectBox from '../SelectBox';
import { useQuery } from 'react-query';
import axios from 'axios';

interface Props {
    isDisabled?: boolean,
    isLoading?: boolean,
    isMulti?: boolean,
    value?: number | object | null,
    rest?: any,
}

const ServicesRenderedDropdown = ({
    isDisabled = false,
    isLoading = false,
    isMulti = false,
    value = null,
    ...rest
}: Props) => {
    // Fetch data
    const getServicesRendered = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/services-rendered/list`);
    const {
        isLoading: isFetching,
        isError,
        data: response,
    } = useQuery(
        'services-rendered',
        getServicesRendered,
        {
            // initialData: props.venues,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    return (
        <SelectBox
            options={response?.data?.data?.map(data => ({
                label: data.name,
                value: data.servicesRenderedId,
                // value: data.fieldOfficeId,
            }))}
            value={
                typeof value === 'object'
                    ? value
                    : response?.data?.data?.map(data => ({
                        label: data.name,
                        value: data.servicesRenderedId,
                        // value: data.fieldOfficeId,
                    }))?.find(obj => obj.value == value)
            }
            isMulti={isMulti}
            isDisabled={isDisabled || isError}
            isLoading={isLoading || isFetching}
            {...rest}
        />
    );
}

export default ServicesRenderedDropdown;
