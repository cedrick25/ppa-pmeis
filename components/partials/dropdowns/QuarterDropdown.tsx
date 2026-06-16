import SelectBox from '../SelectBox';
import { useQuery } from 'react-query';
import axios from 'axios';
import { quarterNames } from '../../../utils/date';

interface Props {
    isDisabled?: boolean,
    isLoading?: boolean,
    value?: number | object | null,
    year?: number | null,
    rest?: any,
}

const QuarterDropdown = ({
    isDisabled = false,
    isLoading = false,
    value = null,
    year = null,
    ...rest
}: Props) => {
    // Fetch data
    const getQuarters = (year: number | object) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/${(
        year
            ? `api/tc/quarter/by/year/${year}`
            : `api/tc/quarter/list`
    )}`);
    const {
        isLoading: isFetching,
        isError,
        data: response,
    } = useQuery(
        ['quarters', year],
        () => getQuarters(typeof year === 'object' ? year.value : year),
        {
            enabled: !!year,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    return (
        <SelectBox
            options={response?.data?.data?.map(data => {
                const quarter = quarterNames.find(q => q.value === data.name);

                return {
                    label: `${quarter.label}`,
                    value: data.quarterId,
                }
            })}
            value={
                typeof value === 'object'
                    ? value
                    : response?.data?.data?.map(data => {
                        const quarter = quarterNames.find(q => q.value === data.name);

                        return {
                            label: `${quarter.label}`,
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
