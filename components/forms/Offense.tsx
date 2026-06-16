import axios from 'axios';
import { useState } from 'react';
import { useQuery, useMutation } from 'react-query';
import { useInput } from '../../hooks/input-hook';
import Button from '../partials/Button';
import Alert from '../partials/Alert';
import Input from '../partials/Input';
import OffenseCategoryDropdown from '../partials/dropdowns/OffenseCategoryDropdown';
import { validate } from '../../utils/validation';
import { useRouter } from 'next/router';

export default function Offense({ id = null }) {
    const router = useRouter();
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: name, bind: bindName, setValue: setName, reset: resetName } = useInput('');
    const { value: category, setValue: setCategory } = useInput('');

    const {
        isLoading,
    } = useQuery('offense', () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/rj/offense/by/id/${id}`), {
        enabled: !!id,
        // retry: false,
        onSuccess: response => {
            const {
                name,
                type,
            } = response.data.data;

            setName(name);
            setCategory(type);
        },
        onError: () => router.push('/offenses'),
    });

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const createRow = useMutation(data => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/rj/offense/create/${data.name}/${data.category}`), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Offense has been Created.');
                resetName();
                setCategory(null);
            } else {
                setStatus('Error');

                if (res.data.errors.app) {
                    setMessage(res.data.errors.app)
                } else {
                    setErrors(res.data.errors)
                }
            }
        },
        // onError: error => {
        //     const { errors, message } = error.response.data;

        //     setStatus('Error');
        //     setMessage(errors
        //         ? Object.values(errors)
        //         : [message]
        //     );
        // },
    });

    const updateRow = useMutation(data => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/rj/offense/update/${data.id}/${data.name}/${data.category}`), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Offense has been Updated.');
            } else {
                setStatus('Error');

                if (res.data.errors.app) {
                    setMessage(res.data.errors.app)
                } else {
                    setErrors(res.data.errors)
                }
            }
        },
        // onError: error => {
        //     const { errors, message } = error.response.data;

        //     setStatus('Error');
        //     setMessage(errors
        //         ? Object.values(errors)
        //         : [message]
        //     );
        // },
    });

    const onFormSubmit = e => {
        e.preventDefault();

        const fields = {
            name: name,
            category: category && (typeof category === 'object' ? category.value : category),
        };

        const validationConfig = [
            ['name', fields.name, 'required', 'Offense Name'],
            ['category', fields.category, 'required', 'Category'],
        ];

        // Send request to API
        validateForm(
            validationConfig,
            () => id
                ? updateRow.mutate({ id, ...fields })
                : createRow.mutate({ ...fields })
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
                        <label htmlFor="offense" className="font-semibold text-gray-500">Offense</label>
                        <Input
                            type="text"
                            id="offense"
                            {...bindName}
                            hasError={errors.name}
                            placeholder="Attempted Homicide"
                            isLoading={isLoading}
                            required
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.name}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="category" className="font-semibold text-gray-500">Category</label>
                        <OffenseCategoryDropdown
                            id="category"
                            value={category}
                            onChange={setCategory}
                            hasError={errors.category}
                            isLoading={isLoading}
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.category}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5 justify-end">
                    <div className="w-full md:w-4/12 lg:w-3/12">
                        <Button
                            type="submit"
                            className="w-full py-2 mt-6 text-white bg-emerald-500 hover:bg-emerald-600 justify-center uppercase"
                            onClick={() => setMessage('')}
                        >
                            {id ? 'Update' : 'Create'}
                        </Button>
                    </div>
                </div>
            </div>
        </form>
    );
}
