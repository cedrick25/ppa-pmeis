import SelectBox from '../SelectBox';
import { useQuery } from 'react-query';
import axios from 'axios';

interface Props {
    isDisabled?: boolean,
    isLoading?: boolean,
    type?: string | null,
    value?: number | object | null,
    rest?: any,
}

const SocialMarketingDropdown = ({
    isDisabled = false,
    isLoading = false,
    type = 'INFORMATION_DISSEMINATION',
    value = null,
    ...rest
}: Props) => {
    // Fetch data
    const getSocialMarketing = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/social-marketing-activities/list`);
    const {
        isLoading: isFetching,
        isError,
        data: response,
    } = useQuery(
        'socialMarketingActivities',
        getSocialMarketing,
        {
            // initialData: props.venues,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    return (
        <SelectBox
            options={response?.data?.data?.filter(data => data.type === type).map(data => ({
                label: data.name,
                value: data.id,
            }))}
            value={
                typeof value === 'object'
                    ? value
                    : response?.data?.data?.map(data => ({
                        label: data.name,
                        value: data.id,
                    }))?.find(obj => obj.value == value)
            }
            isDisabled={isDisabled || isError}
            isLoading={isLoading || isFetching}
            {...rest}
        />
    );
}

export default SocialMarketingDropdown;
