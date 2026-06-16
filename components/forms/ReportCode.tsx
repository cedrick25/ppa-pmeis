import axios from 'axios';
import { useState } from 'react';
import { useQuery, useMutation } from 'react-query';
import { useInput } from '../../hooks/input-hook';
import Button from '../../components/partials/Button';
import Alert from '../../components/partials/Alert';
import Input from '../../components/partials/Input';
import { validate } from '../../utils/validation';
import { useRouter } from 'next/router';

export default function ReportCode({ id = null }) {
    const router = useRouter();
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const [name, setName] = useState('')
    const { value, bind, setValue } = useInput('');

    const {
        isLoading,
    } = useQuery('reportCodes', () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/system-code-settings/by/id/${id}`), {
        enabled: !!id,
        // retry: false,
        onSuccess: response => {
            const {
                name,
                value,
            } = response.data.message;

            setName(name);
            setValue(value);
        },
        onError: () => router.push('/report-codes'),
    });

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const updateRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/system-code-settings/update`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Report Code has been Updated.');
            } else {
                setStatus('Error');

                if (res.data.errors.app) {
                    setMessage(res.data.errors.app)
                } else {
                    setErrors(res.data.errors)
                }
            }
        },
    });

    const onFormSubmit = e => {
        e.preventDefault();

        const fields = {
            id,
            name,
            value,
        };

        const validationConfig = [
            ['reportCodeValue', fields.value, 'required', 'Value'],
        ];

        // Send request to API
        validateForm(
            validationConfig,
            () => updateRow.mutate({ id, ...fields })
        );
    };

    return (
        <form action="" onSubmit={onFormSubmit}>
            <div className="w-full md:w-10/12 2xl:w-6/12 flex flex-col text-sm">
                {
                    message && <Alert type={status.toLocaleLowerCase()} title={`${status}!`} showIcon={false}>
                        {
                            message instanceof Array
                                ? message.map(m => <p>{m}</p>)
                                : message
                        }
                    </Alert>
                }

                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="reportCodeValue" className="font-semibold text-gray-500">Value</label>
                        <Input
                            type="text"
                            id="reportCodeValue"
                            {...bind}
                            hasError={errors.value}
                            placeholder="Attempted Homicide"
                            isLoading={isLoading}
                            required
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.value}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5 justify-end">
                    <div className="w-full md:w-4/12 lg:w-3/12">
                        <Button
                            type="submit"
                            className="w-full py-2 mt-6 text-white bg-emerald-500 hover:bg-emerald-600 justify-center uppercase disabled:bg-emerald-400 disabled:cursor-not-allowed"
                            onClick={() => setMessage('')}
                            disabled={isLoading}
                        >
                            Update
                        </Button>
                    </div>
                </div>
            </div>
        </form>
    );
}
