import SelectBox from '../SelectBox';
import { useQuery } from 'react-query';
import axios from 'axios';

interface Props {
    isDisabled?: boolean,
    isLoading?: boolean,
    value?: number | object | null,
    rest?: any,
    type?: string,
}

const SocialMarketingActivityDropdown = ({
    isDisabled = false,
    isLoading = false,
    value = null,
    type = 'INFORMATION_DISSEMINATION',
    ...rest
}: Props) => {
    // Fetch data
    const getSocialMarketingActivitiess = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/social-marketing-activities/list`);
    const {
        isLoading: isFetching,
        isError,
        data: response,
    } = useQuery(
        'offenses',
        getSocialMarketingActivitiess,
        {
            // initialData: props.venues,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    return (
        <SelectBox
            options={
                response?.data?.data?.map(data =>
                    data.type === type
                    && ({
                        label: data.name,
                        value: data.id,
                    })
                )
            }
            value={
                typeof value === 'object'
                    ? value
                    : response?.data?.data?.map(data =>
                        data.type === type
                        && ({
                            label: data.name,
                            value: data.id,
                        })
                    )?.find(obj => obj.value == value)
            }
            isDisabled={isDisabled || isError}
            isLoading={isLoading || isFetching}
            {...rest}
        />
    );
}

export default SocialMarketingActivityDropdown;
