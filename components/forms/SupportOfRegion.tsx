import axios from 'axios';
import { useState, useEffect } from 'react';
import { useQuery, useMutation } from 'react-query';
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
import dayjs from 'dayjs'

export default function SupportOfRegion({ id = null, viewOnly = false }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');

    const [defaultRegion, setDefaultRegion] = useState(null)
    const [defaultFieldOffice, setDefaultFieldOffice] = useState(null)

    const { value: category, setValue: setCategory } = useInput('');

    const { value: particulars, bind: bindParticulars, setValue: setParticulars, reset: resetParticulars } = useInput('');
    const { value: amount, setValue: setAmount, reset: resetAmount } = useInput('');

    const { value: attributableCost, setValue: setAttributableCost, reset: resetAttributableCost } = useInput('');
    const { value: totalAmount, setValue: setTotalAmount, reset: resetTotalAmount } = useInput('');

    const { value: date, bind: bindDate, setValue: setDate, reset: resetDate } = useInput('');
    const { value: remarks, bind: bindRemarks, setValue: setRemarks, reset: resetRemarks } = useInput('');

    useEffect(() => {
        if (session?.userRole) {
            if (!session?.hasRegionDropdown) {
                setRegion({ value: session?.regionId, label: session?.regionId });

                if (!session?.hasFieldOfficeDropdown) {
                    setFieldOffice({ value: session?.fieldOfficeId, label: session?.fieldOfficeId });
                }
            }
        }
    }, [session]);

    const {
        isLoading,
    } = useQuery('support-of-region', () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/support-of-region/by/id/${id}`), {
        enabled: !!id,
        // retry: false,
        onSuccess: response => {
            const {
                region_id,
                field_office_id,
                category,
                date,
                particulars,
                amount,
                attributable_cost,
                total_amount,
                remarks,
            } = response.data.data;

            setRegion(region_id);
            setFieldOffice(field_office_id);
            setCategory(category);
            setDate(dayjs(date).format('YYYY-MM-DD'));
            setRemarks(remarks);
            setParticulars(particulars);
            setAmount(amount);
            setAttributableCost(attributable_cost);
            setTotalAmount(total_amount);
        },
        onError: () => router.push('/support-of-ro-to-fo'),
    });

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const updateRow = useMutation(({ id, ...payload } = data) => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/support-of-region/update/${id}`, payload), {
        onSuccess: res => {
            document?.getElementById('mainContainer')?.scrollTo(0, 0);

            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Record has been Updated.');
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

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/support-of-region/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Record has been Created.');

                setRegion(defaultRegion);
                setFieldOffice(defaultFieldOffice);
                setCategory(null);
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

            attributableCost: attributableCost || 0,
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

            ['attributableCost', attributableCost, (fields.category === 'GAD' || fields.category === 'PWDSC' ? '' : 'required')],
            ['totalAmount', totalAmount, 'required'],

            ['date', date, 'required'],
            ['remarks', remarks, 'required'],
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
                    {
                        session?.hasRegionDropdown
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
                                isDisabled={viewOnly}
                            />
                            <p className="form-error-message">{errors.region}</p>
                        </div>
                    }

                    {
                        session?.hasFieldOfficeDropdown
                        && <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label htmlFor="field_office" className="font-semibold text-gray-500">Field Office</label>
                            <FieldOfficeDropdown
                                id="field_office"
                                region={region}
                                value={fieldOffice}
                                onChange={setFieldOffice}
                                hasError={errors.fieldOffice}
                                isDisabled={!region || viewOnly}
                                isLoading={isLoading}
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
                            isLoading={isLoading}
                            isDisabled={viewOnly}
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
                            isLoading={isLoading}
                            disabled={viewOnly}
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
                                setTotalAmount(parseInt(value || 0) + parseInt(attributableCost || 0));
                            }}
                            value={amount}
                            hasError={errors.amount}
                            isLoading={isLoading}
                            disabled={viewOnly}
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
                                setTotalAmount(parseInt(amount || 0) + parseInt(value || 0));
                            }}
                            value={attributableCost}
                            hasError={errors.attributableCost}
                            isLoading={isLoading}
                            disabled={viewOnly}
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
                            isLoading={isLoading}
                            disabled={viewOnly}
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
                            isLoading={isLoading}
                            disabled={viewOnly}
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
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.remarks}</p>
                    </div>
                </div>
                {!viewOnly &&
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
                }
            </div>
        </form>
    );
}
