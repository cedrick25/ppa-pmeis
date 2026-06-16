import axios from 'axios';
import { useState, useEffect } from 'react';
import { useMutation, useQuery } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import Button from '../../components/partials/Button';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown'
import SpecialAssignmentTypeDropdown from '../../components/partials/dropdowns/SpecialAssignmentTypeDropdown';
import SpecialAssignmentSubTypeDropdown from '../../components/partials/dropdowns/SpecialAssignmentSubTypeDropdown';
import PersonnelDropdown from '../../components/partials/dropdowns/PersonnelDropdown';
import PersonsInvolvedTypeDropdown from '../../components/partials/dropdowns/PersonsInvolvedTypeDropdown';
import RemoveIcon from '../../components/partials/icons/X';
import VolunteerDropdown from '../partials/dropdowns/VolunteerDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';
import DatePicker from 'react-datepicker';
import cn from 'classnames'
import dayjs from 'dayjs'

import "react-datepicker/dist/react-datepicker.css";

export default function SpecialAssignment({ id = null, viewOnly = false }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');

    const [dateRange, setDateRange] = useState([null, null]);
    const [startDate, endDate] = dateRange;
    const { value: venue, bind: bindVenue, setValue: setVenue, reset: resetVenue } = useInput('');

    const { value: categoryType, setValue: setCategoryType } = useInput('');
    const { value: subType, setValue: setSubType } = useInput('');

    const { value: decsription, bind: bindDecsription, setValue: setDecsription, reset: resetDecsription } = useInput('');
    const { value: activity, bind: bindActivity, setValue: setActivity, reset: resetActivity } = useInput('');

    const { value: remarks, bind: bindRemarks, setValue: setRemarks, reset: resetRemarks } = useInput('');

    // const MAX_PERSONS = 50;
    const personInvolved = {
        type: {
            label: 'PPO (Parole Probation Officer)',
            value: 'PPO'
        },
        id: null,
        role: null,
    };
    const [personsInvolved, setPersonsInvolved] = useState([personInvolved]);

    const updatePersonInvolvedField = (index, fieldName = null) => e => {
        const updatedPersonsInvolved = [...personsInvolved];
        const field = e?.target?.name || fieldName;

        if (field) {
            updatedPersonsInvolved[index][field] = e?.target?.name ? e?.target.value : e;

            setPersonsInvolved(updatedPersonsInvolved);
        }
    }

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
    } = useQuery(`special-assignment`, () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/special-assignment/by/id/${id}`), {
        enabled: !!id,
        // retry: false,
        onSuccess: response => {
            const {
                start_date,
                end_date,
                category_type,
                sub_type,
                decsription,
                activity,
                venue,
                remarks,
                field_office_id,
                region_id,
                personnelInvolved,
            } = response.data.data;

            setRegion(region_id);
            setFieldOffice(field_office_id);
            setCategoryType(category_type);
            setSubType(sub_type);
            setDateRange([new Date(start_date), new Date(end_date)]);
            setVenue(venue);
            setDecsription(decsription);
            setActivity(activity);
            setRemarks(remarks);
            setPersonsInvolved(personnelInvolved)
        },
        onError: () => router.push('special-assignment'),
    });

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const updateRow = useMutation(({ id, ...payload } = data) => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/special-assignment/update/${id}`, payload), {
        onSuccess: res => {
            document?.getElementById('mainContainer')?.scrollTo(0, 0);

            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Activity has been updated.');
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

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/special-assignment/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Activity has been Created.');

                setRegion(null);
                setFieldOffice(null);
                setCategoryType(null);
                setSubType(null);
                setDateRange([null, null]);
                resetVenue();
                resetDecsription();
                resetActivity();
                resetRemarks();
                setPersonsInvolved([personInvolved])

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

            startDate: dayjs(startDate).format('YYYY-MM-DD'),
            endDate: dayjs(endDate).format('YYYY-MM-DD'),
            venue,

            categoryType: categoryType && (typeof categoryType === 'object' ? categoryType.value : categoryType),
            subType: subType && (typeof subType === 'object' ? subType.value : subType),

            decsription,
            activity,

            remarks,
            personnelInvolved: personsInvolved,
        };

        const validationConfig = [
            ['region', region, 'required'],
            ['fieldOfficeId', fields.fieldOfficeId, 'required'],

            ['startDate', startDate, 'required'],
            ['endDate', endDate, 'required'],
            ['venue', venue, 'required'],


            ['categoryType', fields.categoryType, 'required'],

            ['decsription', decsription, 'required'],
            ['activity', activity, 'required'],

            ['remarks', remarks, 'required'],
        ];

        if (fields.categoryType === 'SPECIAL_ASSIGNMENT') {
            validationConfig.push(['subType', fields.subType, 'required']);
        }

        if (personsInvolved) {
            personsInvolved.forEach((x, i) => {
                validationConfig.push([`personType${i}`, x.type && (typeof x.type === 'object' ? x.type.value : x.type), 'required']);

                // Manual input for External Resource Person
                const type = x.type && (typeof x.type === 'object' ? x.type.value : x.type)
                const personId = (type && type !== 'others')
                    ? (x.id && (typeof x.id === 'object' ? x.id.value : x.id))
                    : x.othersName;

                validationConfig.push([`personId${i}`, personId, 'required']);
            });
        }

        // Send request to API
        validateForm(
            validationConfig,
            // () => console.log(fields)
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
                            />
                            <p className="form-error-message">{errors.fieldOffice}</p>
                        </div>
                    }
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="date" className="font-semibold text-gray-500">Date</label>
                        <DatePicker
                            selectsRange={true}
                            startDate={startDate}
                            className={cn('form-input', {
                                'border-red-400 outline-none shadow-none': errors.startDate || errors.endDate,
                                'border-gray-50 bg-gray-50 cursor-not-allowed text-stone-400': isLoading || viewOnly,
                            })}
                            endDate={endDate}
                            onChange={(update) => {
                                setDateRange(update);
                            }}
                            withPortal
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.startDate}</p>
                        <p className="form-error-message">{errors.endDate}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="venue" className="font-semibold text-gray-500">Venue</label>
                        <Input
                            type="text"
                            id="venue"
                            {...bindVenue}
                            hasError={errors.venue}
                            isLoading={isLoading}
                            disabled={viewOnly}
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
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.categoryType}</p>
                    </div>
                    {
                        (categoryType && (typeof categoryType === 'object' ? categoryType.value === 'SPECIAL_ASSIGNMENT' : categoryType === 'SPECIAL_ASSIGNMENT'))
                        && <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label htmlFor="subType" className="font-semibold text-gray-500">Sub Type</label>
                            <SpecialAssignmentSubTypeDropdown
                                id="subType"
                                value={subType}
                                onChange={e => {
                                    setSubType(e);
                                }}
                                hasError={errors.subType}
                                isLoading={isLoading}
                                isDisabled={viewOnly}
                            />
                            <p className="form-error-message">{errors.subType}</p>
                        </div>
                    }

                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="decsription" className="font-semibold text-gray-500">Description</label>
                        <Input
                            type="text"
                            id="decsription"
                            {...bindDecsription}
                            hasError={errors.decsription}
                            isLoading={isLoading}
                            disabled={viewOnly}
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
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.activity}</p>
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

                <div className="md:flex md:space-x-5 mt-8">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <div className="flex justify-between items-center pb-3">
                            <div className="font-semibold text-gray-700 uppercase">Person/s Involved ({personsInvolved.length})</div>
                            {
                                // (personsInvolved.length < MAX_PERSONS && !viewOnly) &&
                                !viewOnly &&
                                <Button
                                    className="text-xs text-white bg-gray-500 hover:bg-gray-600 justify-center uppercase"
                                    onClick={() => setPersonsInvolved([...personsInvolved, personInvolved])}
                                >
                                    Add More
                                </Button>
                            }

                        </div>
                        <div className="border-t border-gray-300">
                            {
                                personsInvolved
                                && personsInvolved.map((personInvolved, i) => {
                                    const type = personInvolved.type && (typeof personInvolved.type === 'object' ? personInvolved.type.value : personInvolved.type)

                                    return (
                                        <div key={i}>
                                            <div className="md:flex md:space-x-5 items-center">
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`personType${i}`} className="font-semibold text-gray-500">Type</label>
                                                    <PersonsInvolvedTypeDropdown
                                                        isMulti={false}
                                                        id={`personType${i}`}
                                                        name="type"
                                                        value={personInvolved.type}
                                                        onChange={updatePersonInvolvedField(i, 'type')}
                                                        hasError={errors[`personType${i}`]}
                                                        isClearable={false}
                                                        withOthers={false}
                                                        isLoading={isLoading}
                                                        isDisabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`personType${i}`]}</p>
                                                </div>
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`personId${i}`} className="font-semibold text-gray-500">Name</label>
                                                    {
                                                        type === 'PPO'
                                                        && <PersonnelDropdown
                                                            isMulti={false}
                                                            id={`personId${i}`}
                                                            name="id"
                                                            value={personInvolved.id}
                                                            onChange={updatePersonInvolvedField(i, 'id')}
                                                            hasError={errors[`personId${i}`]}
                                                            isLoading={isLoading}
                                                            isDisabled={viewOnly}
                                                        />
                                                    }
                                                    {
                                                        type === 'VPA'
                                                        && <VolunteerDropdown
                                                            isMulti={false}
                                                            id={`personId${i}`}
                                                            name="id"
                                                            value={personInvolved.id}
                                                            onChange={updatePersonInvolvedField(i, 'id')}
                                                            hasError={errors[`personId${i}`]}
                                                            isLoading={isLoading}
                                                            isDisabled={viewOnly}
                                                        />
                                                    }
                                                    <p className="form-error-message">{errors[`personId${i}`]}</p>
                                                </div>

                                                {
                                                    (personsInvolved.length > 1 && !viewOnly)
                                                    && <div className="flex justify-end">
                                                        <Button
                                                            className="text-xs text-red-700 hover:text-red-500 bg-transparent shadow-none justify-center mb-2 h-10 uppercase pt-10 px-0"
                                                            onClick={() => {
                                                                setPersonsInvolved(personsInvolved.filter((x, index) => index !== i && x))
                                                            }}
                                                            title="Remove Facilitator"
                                                        >
                                                            <RemoveIcon />
                                                        </Button>
                                                    </div>
                                                }
                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>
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
