import SelectBox from './SelectBox';
import { useQuery } from 'react-query';
import axios from 'axios';
import { quarterNames } from '../../utils/date';

interface Props {
    isDisabled?: boolean,
    isLoading?: boolean,
    value?: number | object | null,
    rest?: any,
}

const QuarterDropdown = ({
    isDisabled = false,
    isLoading = false,
    value = null,
    ...rest
}: Props) => {
    // Fetch data
    const getQuarters = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/quarter/list`);
    const {
        isLoading: isFetching,
        isError,
        data: response,
    } = useQuery(
        'quarters',
        getQuarters,
        {
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    return (
        <SelectBox
            options={response?.data?.data?.map(data => {
                const quarter = quarterNames.find(q => q.value === data.name);

                return {
                    label: `${quarter.label} of ${data.year}`,
                    value: data.quarterId,
                }
            })}
            value={
                typeof value === 'object'
                    ? value
                    : response?.data?.data?.map(data => {
                        const quarter = quarterNames.find(q => q.value === data.name);
        
                        return {
                            label: `${quarter.label} of ${data.year}`,
                            value: data.quarterId,
                        }
                    })?.find(obj => obj.value == value)
            }
            isDisabled={isDisabled || isError}
            isLoading={isLoading || isFetching}
            {...rest}
        />
    );
}

export default QuarterDropdown;
