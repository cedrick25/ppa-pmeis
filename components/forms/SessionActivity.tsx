import axios from 'axios';
import { useState } from 'react';
import { useMutation } from 'react-query';
import { useInput } from '../../hooks/input-hook';
import Button from '../../components/partials/Button';
import Alert from '../../components/partials/Alert';

export default function SessionActivity({ id = null }) {
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: name, bind: bindName, reset: resetName } = useInput('');

    const validateForm = callback => {
        const validationErrors = {};

        if (!name) validationErrors.name = 'Name is required.';

        setErrors(validationErrors);

        console.log(validationErrors)

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const createRow = useMutation(data => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session-activity/create/${data.name}`), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Session Activity has been Created.');
                resetName();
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

    const updateRow = useMutation(data => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session-activity/update/${data.id}/${data.name}`), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Session Activity has been Updated.');
                resetName();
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
        };

        // Send request to API
        validateForm(() => id
            ? updateRow.mutate({ id, ...fields })
            : createRow.mutate({ ...fields })
        );
    };

    const placeholders = [
        'Individual Counseling',
        'PD968 Implementation',
        'Job Functions',
        'Morning Meeting',
        'Pre-Morning Meeting',
    ];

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
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="activity_name" className="font-semibold text-gray-500">Session / Activity Name</label>
                        <input
                            type="text"
                            placeholder={placeholders[Math.floor(Math.random() * placeholders.length)]}
                            name="activity_name"
                            id="activity_name"
                            className="form-input"
                            {...bindName}
                            required
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.name}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5 justify-end">
                    <div className="w-full md:w-4/12 lg:w-3/12">
                        <Button
                            type="submit"
                            className="w-full py-2 mt-6 text-white bg-emerald-500 hover:bg-emerald-600 justify-center"
                            // onClick={() => setMessage('')}
                        >
                            {id ? 'Update' : 'Create'}
                        </Button>
                    </div>
                </div>
            </div>
        </form>
    );
}
