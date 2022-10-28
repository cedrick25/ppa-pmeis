import axios from 'axios';
import { useState, useEffect } from 'react';
import { useMutation } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import Button from '../../components/partials/Button';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown'
import SupportTypeDropdown from '../../components/partials/dropdowns/SupportTypeDropdown';
// import SpecialAssignmentSubTypeDropdown from '../../components/partials/dropdowns/SpecialAssignmentSubTypeDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';

export default function SupportOfRegion({ id = null }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');

    const { value: category, setValue: setCategory } = useInput('');
    // const { value: subCategory, setValue: setSubCategory } = useInput('');
    // const { value: subCategory, setValue: setSubCategory } = useInput('');

    const { value: particulars, bind: bindParticulars, reset: resetParticulars } = useInput('');
    const { value: amount, setValue: setAmount, reset: resetAmount } = useInput('');

    const { value: attributableCost, setValue: setAttributableCost, reset: resetAttributableCost } = useInput('');
    const { value: totalAmount, setValue: setTotalAmount, reset: resetTotalAmount } = useInput('');

    const { value: date, bind: bindDate, reset: resetDate } = useInput('');
    const { value: remarks, bind: bindRemarks, reset: resetRemarks } = useInput('');

    useEffect(() => {
        if (session?.user?.roles) {
            if (!Object.values(session.user.roles).includes('NATIONAL_DIRECTOR')) {
                setRegion({ value: session?.user?.roles?.region_id, label: session?.user?.roles?.region_id });
            }

            if (!Object.values(session.user.roles).includes('REGIONAL_DIRECTOR')) {
                setFieldOffice({ value: session?.user?.roles?.field_office_id, label: session?.user?.roles?.field_office_id });
            }
        }
    }, [session]);

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/support-of-region/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Record has been Created.');

                setRegion(null);
                setFieldOffice(null);
                setCategory(null);
                // setSubCategory(null);
                resetDate();
                resetRemarks();
                resetParticulars();
                resetAmount();
                resetAttributableCost();
                resetTotalAmount();

            } else {
                setStatus('Error');

                if (res.data.errors.app) {
                    setMessage(res.data.errors.app);
                } else {
                    setErrors(res.data.errors);
                }
            }
        },
    });

    const onFormSubmit = e => {
        e.preventDefault();

        const fields = {
            fieldOfficeId: fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),

            category: category && (typeof category === 'object' ? category.value : category),
            // subCategory: subCategory && (typeof subCategory === 'object' ? subCategory.value : subCategory),
            subCategory: 'regional',

            particulars,
            amount,

            attributableCost,
            totalAmount,

            date,
            remarks,
        };

        const validationConfig = [
            ['region', region, 'required'],
            ['fieldOfficeId', fields.fieldOfficeId, 'required'],

            ['category', fields.category, 'required'],
            ['subCategory', fields.subCategory, 'required'],

            ['particulars', particulars, 'required'],
            ['amount', amount, 'required'],

            ['attributableCost', attributableCost, 'required'],
            ['totalAmount', totalAmount, 'required'],

            ['date', date, 'required'],
            ['remarks', remarks, 'required'],
        ];

        // Send request to API
        validateForm(
            validationConfig,
            () => createRow.mutate({ ...fields })
        );
    };

    return (
        <form action="" onSubmit={onFormSubmit}>
            <div className="w-full md:w-9/12 2xl:w-5/12 flex flex-col text-sm">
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
                    {
                        session?.user?.roles && Object.values(session.user.roles).includes('NATIONAL_DIRECTOR')
                        && <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label htmlFor="region" className="font-semibold text-gray-500">Region</label>
                            <RegionDropdown
                                id="region"
                                value={region}
                                onChange={e => {
                                    setRegion(e);
                                    setFieldOffice(null);
                                }}
                                hasError={errors.region}
                            />
                            <p className="form-error-message">{errors.region}</p>
                        </div>
                    }

                    {
                        session?.user?.roles && Object.values(session.user.roles).includes('REGIONAL_DIRECTOR')
                        && <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label htmlFor="field_office" className="font-semibold text-gray-500">Field Office</label>
                            <FieldOfficeDropdown
                                id="field_office"
                                region={region}
                                value={fieldOffice}
                                onChange={setFieldOffice}
                                hasError={errors.fieldOffice}
                                isDisabled={!region}
                            />
                            <p className="form-error-message">{errors.fieldOffice}</p>
                        </div>
                    }
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="category" className="font-semibold text-gray-500">Category Type</label>
                        <SupportTypeDropdown
                            id="category"
                            value={category}
                            onChange={e => {
                                setCategory(e);
                            }}
                            hasError={errors.category}
                        />
                        <p className="form-error-message">{errors.category}</p>
                    </div>
                    {/* <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="subCategory" className="font-semibold text-gray-500">Sub Type</label>
                        <SpecialAssignmentSubTypeDropdown
                            id="subCategory"
                            value={subCategory}
                            onChange={e => {
                                setSubCategory(e);
                            }}
                            hasError={errors.subCategory}
                        />
                        <p className="form-error-message">{errors.subCategory}</p>
                    </div> */}
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="particulars" className="font-semibold text-gray-500">Particulars</label>
                        <Input
                            type="text"
                            id="particulars"
                            {...bindParticulars}
                            hasError={errors.particulars}
                        />
                        <p className="form-error-message">{errors.particulars}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="amount" className="font-semibold text-gray-500">Amount</label>
                        <Input
                            type="number"
                            id="amount"
                            onChange={e => {
                                const { value } = e.target;

                                setAmount(value);
                                setTotalAmount(parseInt(value) + parseInt(attributableCost));
                            }}
                            value={amount}
                            hasError={errors.amount}
                        />
                        <p className="form-error-message">{errors.amount}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="attributableCost" className="font-semibold text-gray-500">Attributable Cost</label>
                        <Input
                            type="number"
                            id="attributableCost"
                            onChange={e => {
                                const { value } = e.target;

                                setAttributableCost(value);
                                setTotalAmount(parseInt(amount) + parseInt(value));
                            }}
                            value={attributableCost}
                            hasError={errors.attributableCost}
                        />
                        <p className="form-error-message">{errors.attributableCost}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="totalAmount" className="font-semibold text-gray-500">Total Amount</label>
                        <Input
                            type="number"
                            id="totalAmount"
                            value={totalAmount}
                            hasError={errors.totalAmount}
                            disabled
                        />
                        <p className="form-error-message">{errors.totalAmount}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="date" className="font-semibold text-gray-500">Date</label>
                        <Input
                            type="date"
                            id="date"
                            {...bindDate}
                            hasError={errors.date}
                        />
                        <p className="form-error-message">{errors.date}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="remarks" className="font-semibold text-gray-500">Remarks</label>
                        <Input
                            type="text"
                            id="remarks"
                            {...bindRemarks}
                            hasError={errors.remarks}
                        />
                        <p className="form-error-message">{errors.remarks}</p>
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
