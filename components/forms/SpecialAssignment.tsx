import axios from 'axios';
import { useState, useEffect } from 'react';
import { useMutation } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import Button from '../../components/partials/Button';
import RegionDropdown from '../../components/partials/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/FieldOfficeDropdown'
import SpecialAssignmentTypeDropdown from '../../components/partials/SpecialAssignmentTypeDropdown';
import SpecialAssignmentSubTypeDropdown from '../../components/partials/SpecialAssignmentSubTypeDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';

export default function SpecialAssignment({ id = null }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');
    
    const { value: date, bind: bindDate, reset: resetDate } = useInput('');
    const { value: venue, bind: bindVenue, reset: resetVenue } = useInput('');

    const { value: categoryType, setValue: setCategoryType } = useInput('');
    const { value: subType, setValue: setSubType } = useInput('');

    const { value: decsription, bind: bindDecsription, reset: resetDecsription } = useInput('');
    const { value: activity, bind: bindActivity, reset: resetActivity } = useInput('');

    const { value: personInvolved, bind: bindPersonInvolved, reset: resetPersonInvolved } = useInput('');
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

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/special-assignment/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Activity has been Created.');

                setRegion(null);
                setFieldOffice(null);
                setCategoryType(null);
                setSubType(null);
                resetDate();
                resetVenue();
                resetDecsription();
                resetActivity();
                resetPersonInvolved();
                resetRemarks();
                resetPersonInvolved();
                resetRemarks();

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
            
            date, 
            venue,

            categoryType: categoryType && (typeof categoryType === 'object' ? categoryType.value : categoryType),
            subType: subType && (typeof subType === 'object' ? subType.value : subType),

            decsription,
            activity,

            personInvolved, 
            remarks, 
        };

        const validationConfig = [
            ['region', region, 'required'],
            ['fieldOfficeId', fields.fieldOfficeId, 'required'],
            
            ['date', date, 'required'],
            ['venue', venue, 'required'],
            
            ['categoryType', fields.categoryType, 'required'],
            ['subType', fields.subType, 'required'],

            ['decsription', decsription, 'required'],
            ['activity', activity, 'required'],

            ['personInvolved', personInvolved, 'required'], 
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
                        <label htmlFor="date" className="font-semibold text-gray-500">Date</label>
                        <Input
                            type="date"
                            id="date"
                            {...bindDate}
                            hasError={errors.date}
                        />
                        <p className="form-error-message">{errors.date}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="venue" className="font-semibold text-gray-500">Venue</label>
                        <Input
                            type="text"
                            id="venue"
                            {...bindVenue}
                            hasError={errors.venue}
                        />
                        <p className="form-error-message">{errors.venue}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="categoryType" className="font-semibold text-gray-500">Category Type</label>
                        <SpecialAssignmentTypeDropdown
                            id="categoryType"
                            value={categoryType}
                            onChange={e => {
                                setCategoryType(e);
                            }}
                            hasError={errors.categoryType}
                        />
                        <p className="form-error-message">{errors.categoryType}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="subType" className="font-semibold text-gray-500">Sub Type</label>
                        <SpecialAssignmentSubTypeDropdown
                            id="subType"
                            value={subType}
                            onChange={e => {
                                setSubType(e);
                            }}
                            hasError={errors.subType}
                        />
                        <p className="form-error-message">{errors.subType}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="decsription" className="font-semibold text-gray-500">Description</label>
                        <Input
                            type="text"
                            id="decsription"
                            {...bindDecsription}
                            hasError={errors.decsription}
                        />
                        <p className="form-error-message">{errors.decsription}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="activity" className="font-semibold text-gray-500">Activity</label>
                        <Input
                            type="text"
                            id="activity"
                            {...bindActivity}
                            hasError={errors.activity}
                        />
                        <p className="form-error-message">{errors.activity}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="personInvolved" className="font-semibold text-gray-500">Person Involved</label>
                        <Input
                            type="text"
                            id="personInvolved"
                            {...bindPersonInvolved}
                            hasError={errors.personInvolved}
                        />
                        <p className="form-error-message">{errors.personInvolved}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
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
