import axios from 'axios';
import { useState } from 'react';
import { useMutation } from 'react-query';
import { useInput } from '../../hooks/input-hook';
import Button from '../partials/Button';
import Alert from '../partials/Alert';
import QuarterDropdown from '../partials/dropdowns/QuarterNameDropdown';
import YearDropdown from '../partials/dropdowns/YearDropdown';
import { validate } from '../../utils/validation';

export default function Quarter() {
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: name, setValue: setQuarter, reset: resetQuarter } = useInput('');
    const { value: year, setValue: setYear, reset: resetYear } = useInput('');

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/quarter/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Quarter has been Created.');
                resetQuarter();
                resetYear();
            } else {
                setStatus('Error');

                if (res.data.errors.app) {
                    setMessage(res.data.errors.app)
                } else {
                    setErrors(res.data.errors)
                }
            }
        },
        onError: error => {
            const { errors, message } = error.response.data;

            setStatus('Error');
            setMessage(errors
                ? Object.values(errors)
                : [message]
            );
        },
    });

    const onFormSubmit = e => {
        e.preventDefault();

        const fields = {
            name: name.value,
            year: year.value,
        };

        const validationConfig = [
            ['name', fields.name, 'required', 'Quarter'],
            ['year', fields.year, 'required', 'Year'],
        ];

        // Send request to API
        validateForm(
            validationConfig,
            () => createRow.mutate({ ...fields })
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
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="quarter" className="font-semibold text-gray-500">Quarter</label>
                        <QuarterDropdown
                            id="quarter"
                            value={name}
                            onChange={setQuarter}
                            hasError={errors.name}
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.name}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="year" className="font-semibold text-gray-500">Year</label>
                        <YearDropdown
                            id="year"
                            value={year}
                            onChange={setYear}
                            hasError={errors.year}
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.year}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5 justify-end">
                    <div className="w-full md:w-4/12 lg:w-3/12">
                        <Button
                            type="submit"
                            className="w-full py-2 mt-6 text-white bg-emerald-500 hover:bg-emerald-600 justify-center uppercase"
                            onClick={() => setMessage('')}
                        >
                            Create
                        </Button>
                    </div>
                </div>
            </div>
        </form>
    );
}
