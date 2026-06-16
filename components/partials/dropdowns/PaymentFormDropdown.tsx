import SelectBox from '../SelectBox';
import { useQuery } from 'react-query';
import axios from 'axios';

interface Props {
    isDisabled?: boolean,
    isLoading?: boolean,
    value?: number | object | null,
    rest?: any,
}

const PaymentFormDropdown = ({
    isDisabled = false,
    isLoading = false,
    value = null,
    ...rest
}: Props) => {
    // Fetch data
    const getPaymentForms = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/rj/payment-forms/list`);
    const {
        isLoading: isFetching,
        isError,
        data: response,
    } = useQuery(
        'paymentForms',
        getPaymentForms,
        {
            // initialData: props.paymentForms,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    return (
        <SelectBox
            options={response?.data?.data?.map(data => ({
                label: data.name,
                value: data.paymentFormId,
                // value: data.fieldOfficeId,
            }))}
            value={
                typeof value === 'object'
                    ? value
                    : response?.data?.data?.map(data => ({
                        label: data.name,
                        value: data.paymentFormId,
                        // value: data.fieldOfficeId,
                    }))?.find(obj => obj.value == value)
            }
            isDisabled={isDisabled || isError}
            isLoading={isLoading || isFetching}
            {...rest}
        />
    );
}

export default PaymentFormDropdown;
