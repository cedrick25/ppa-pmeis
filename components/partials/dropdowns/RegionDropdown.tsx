import SelectBox from '../../../components/partials/SelectBox';
import { useQuery } from 'react-query';
import axios from 'axios';

interface Props {
    id?: string,
    isDisabled?: boolean,
    isLoading?: boolean,
    onChange?: any,
    value?: number | object | null,
    rest?: any,
}

const RegionDropdown = ({
    isDisabled = false,
    isLoading = false,
    value = null,
    ...rest
}: Props) => {
    // Fetch data
    const getRegions = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/region/list`);
    const {
        isLoading: isFetching,
        isError,
        data: response,
    } = useQuery(
        'regions',
        getRegions,
        {
            // initialData: props.quarters,
            retry: false,
            keepPreviousData: true,
            staleTime: Infinity,
        },
    );

    return (
        <SelectBox
            options={response?.data?.data?.map(data => ({
                label: data.name,
                value: data.regionId,
                // value: data.fieldOfficeId,
            }))}
            value={
                typeof value === 'object'
                    ? value
                    : response?.data?.data?.map(data => ({
                        label: data.name,
                        value: data.regionId,
                        // value: data.fieldOfficeId,
                    }))?.find(obj => obj.value == value)
            }
            isDisabled={isDisabled || isError}
            isLoading={isLoading || isFetching}
            {...rest}
        />
    );
}

export default RegionDropdown;
