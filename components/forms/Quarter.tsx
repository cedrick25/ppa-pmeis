import axios from 'axios';
import { useState } from 'react';
import { useMutation } from 'react-query';
import { useInput } from '../../hooks/input-hook';
import { generateYears } from '../../utils/date';
import Button from '../../components/partials/Button';
import Alert from '../../components/partials/Alert';

export default function Quarter() {
    const years = generateYears();
    const quarters = [
        {
            'label': '1st Quarter',
            'value': 'FIRST',
        },
        {
            'label': '2nd Quarter',
            'value': 'SECOND',
        },
        {
            'label': '3rd Quarter',
            'value': 'THIRD',
        },
        {
            'label': '4th Quarter',
            'value': 'FOURTH',
        },
    ];

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: name, bind: bindQuarter, reset: resetQuarter } = useInput('');
    const { value: year, bind: bindYear, reset: resetYear } = useInput('');

    const validateForm = callback => {
        const validationErrors = {};

        if (!name) validationErrors.name = 'Quarter is required.';
        if (!year && !year) validationErrors.year = 'Year is required.';

        setErrors(validationErrors);

        console.log(validationErrors)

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
            name,
            year,
        };

        // Send request to API
        validateForm(() => createRow.mutate({ ...fields }));
    };

    return (
        <form action="" onSubmit={onFormSubmit}>
            <div className="w-full md:w-9/12 lg:w-7/12 flex flex-col text-sm">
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
                        <select
                            name="quarter"
                            id="quarter"
                            className="form-input"
                            {...bindQuarter}
                            required
                        >
                            <option value="" disabled selected>Select Quarter</option>
                            {
                                quarters?.map(q => <option key={q.value} value={q.value}>{q.label}</option>)
                            }
                        </select>
                        <p className="text-red-500 text-xs font-semibold">{errors.name}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="year" className="font-semibold text-gray-500">Year</label>
                        <select
                            name="year"
                            id="year"
                            className="form-input"
                            {...bindYear}
                            required
                        >
                            <option value="" disabled selected>Select Year</option>
                            {
                                years?.map(y => <option key={y} value={y}>{y}</option>)
                            }
                        </select>
                        <p className="text-red-500 text-xs font-semibold">{errors.year}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5 justify-end">
                    <div className="w-full md:w-4/12 lg:w-3/12">
                        <Button
                            type="submit"
                            className="w-full py-2 mt-6 text-white bg-emerald-500 hover:bg-emerald-600 justify-center"
                        // onClick={() => setMessage('')}
                        >
                            Create
                        </Button>
                    </div>
                </div>
            </div>
        </form>
    );
}
