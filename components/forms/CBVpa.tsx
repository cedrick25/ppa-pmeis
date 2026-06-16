import axios from 'axios';
import { useState, useEffect } from 'react';
import { useQuery, useMutation } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import RemoveIcon from '../../components/partials/icons/X';
import Button from '../../components/partials/Button';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown'
import TrainingDropdown from '../../components/partials/dropdowns/TrainingDropdown';
import LocationOfTrainingDropdown from '../../components/partials/dropdowns/LocationOfTrainingDropdown';
import VolunteerDropdown from '../../components/partials/dropdowns/VolunteerDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';
import InHouseTypeDropdown from '../partials/dropdowns/InHouseTypeDropdown';

export default function CBVpa({ id = null, viewOnly = false }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');

    // const MAX_PARTICIPANTS = 50;
    const participant = {
        id: null,
        remarks: '',
    };
    const [participants, setParticipants] = useState([participant]);

    const updateParticipantField = (index, fieldName = null) => e => {
        const updatedParticipants = [...participants];
        const field = e?.target?.name || fieldName;

        if (field) {
            updatedParticipants[index][field] = e.target?.name ? e.target.value : e;

            setParticipants(updatedParticipants);
        }
    }

    const [status, setStatus] = useState('Error');
    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');
    const { value: subtype, setValue: setSubtype } = useInput('');
    const { value: title, bind: bindTitle, setValue: setTitle, reset: resetTitle } = useInput('');
    const { value: locationOfTraining, setValue: setLocationOfTraining } = useInput('');
    const { value: startDate, bind: bindStartDate, setValue: setStartDate, reset: resetStartDate } = useInput('');
    const { value: endDate, bind: bindEndDate, setValue: setEndDate, reset: resetEndDate } = useInput('');
    const { value: noOfTrainingHours, setValue: setNoOfTrainingHours, reset: resetNoOfTrainingHours } = useInput('');
    const { value: inHouse, setValue: setInHouse } = useInput('');
    const { value: outHouse, bind: bindOutHouse, setValue: setOutHouse, reset: resetOutHouse } = useInput('');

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
    } = useQuery('cb-vpa', () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/capability-building/by/id/${id}/VPA`), {
        enabled: !!id,
        // retry: false,
        onSuccess: response => {
            const {
                subtype,
                title,
                start_date,
                end_date,
                // not_managerial_supervisory,
                // not_technical,
                // not_foundation,
                no_of_training_hours,
                tc_in_house,
                tc_out_house,
                field_office_id,
                region_id,
                participants,
            } = response.data.data;

            setRegion(region_id);
            setFieldOffice(field_office_id);
            setSubtype(subtype);
            setLocationOfTraining(tc_in_house ? 'In-House' : 'Out-House');
            setTitle(title);
            setStartDate(start_date);
            setEndDate(end_date);
            setNoOfTrainingHours(no_of_training_hours);
            setParticipants([participant])
            setInHouse(tc_in_house)
            setOutHouse(tc_out_house)
            setParticipants(participants)
        },
        onError: () => router.push('/cb-vpa'),
    });

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/capability-building/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Training has been Created.');
                setRegion(null);
                setFieldOffice(null);
                setSubtype(null);
                setLocationOfTraining(null);
                resetTitle();
                resetStartDate();
                resetEndDate();
                resetNoOfTrainingHours();
                setParticipants([participant])
                setInHouse(null)
                resetOutHouse()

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

    const updateRow = useMutation(({ id, ...payload } = data) => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/capability-building/update/${id}`, payload), {
        onSuccess: res => {
            document?.getElementById('mainContainer')?.scrollTo(0, 0);

            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Training has been updated.');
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
            fieldOfficeId: fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
            type: 'VPA',
            subtype: subtype && (typeof subtype === 'object' ? subtype.value : subtype),
            title,
            noOfTrainingHours,
            tcInHouse: (locationOfTraining && (typeof locationOfTraining === 'object' ? locationOfTraining.value === 'In-House' : locationOfTraining === 'In-House')) && (inHouse && (typeof inHouse === 'object' ? inHouse.value : inHouse)),
            tcOutHouse: (locationOfTraining && (typeof locationOfTraining === 'object' ? locationOfTraining.value === 'Out-House' : locationOfTraining === 'Out-House')) && outHouse,
            startDate,
            endDate,
            participants,
        }

        const validationConfig = [
            ['region', region, 'required'],
            ['fieldOffice', fields.fieldOfficeId, 'required'],
            ['title', title, 'required'],
            ['subtype', subtype, 'required'],
            ['locationOfTraining', locationOfTraining, 'required'],

            ['startDate', startDate, 'required'],
            ['endDate', endDate, 'required'],
            ['noOfTrainingHours', noOfTrainingHours, 'required'],
            ['inHouse', inHouse, (locationOfTraining && (typeof locationOfTraining === 'object' ? locationOfTraining.value === 'In-House' : locationOfTraining === 'In-House')) ? 'required' : null],
            ['outHouse', outHouse, (locationOfTraining && (typeof locationOfTraining === 'object' ? locationOfTraining.value === 'Out-House' : locationOfTraining === 'Out-House')) ? 'required' : null],
        ];

        if (participants) {
            participants.forEach((p, i) => {
                validationConfig.push([`participantId${i}`, p.id && (typeof p.id === 'object' ? p.id.value : p.id), 'required']);
                validationConfig.push([`remarks${i}`, p.remarks, 'required']);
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
                                isLoading={isLoading}
                            />
                            <p className="form-error-message">{errors.fieldOffice}</p>
                        </div>
                    }
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="subtype" className="font-semibold text-gray-500">Category</label>
                        <TrainingDropdown
                            type="VPA"
                            id="subtype"
                            value={subtype}
                            onChange={e => {
                                setSubtype(e);
                            }}
                            hasError={errors.subtype}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.subtype}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="title" className="font-semibold text-gray-500">Training Title</label>
                        <Input
                            type="text"
                            id="title"
                            {...bindTitle}
                            hasError={errors.title}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.title}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="locationOfTraining" className="font-semibold text-gray-500">Location of Training</label>
                        <LocationOfTrainingDropdown
                            id="locationOfTraining"
                            value={locationOfTraining}
                            onChange={e => {
                                setLocationOfTraining(e);
                            }}
                            hasError={errors.locationOfTraining}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.locationOfTraining}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="noOfTrainingHours" className="font-semibold text-gray-500">No. of Training Hours</label>
                        <Input
                            type="number"
                            min="1"
                            max="50"
                            id="noOfTrainingHours"
                            value={noOfTrainingHours}
                            onChange={e => setNoOfTrainingHours(e.target.value.replace(/[^\d]+/g, ''))}
                            hasError={errors.noOfTrainingHours}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.noOfTrainingHours}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    {
                        (locationOfTraining && (locationOfTraining === 'In-House' || locationOfTraining.value === 'In-House')
                            &&
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="inHouse" className="font-semibold text-gray-500">Indicate if RO / CO / FO</label>
                                <InHouseTypeDropdown
                                    id="inHouse"
                                    value={inHouse}
                                    onChange={e => {
                                        setInHouse(e);
                                    }}
                                    hasError={errors.inHouse}
                                    isLoading={isLoading}
                                    isDisabled={viewOnly}
                                />
                                <p className="form-error-message">{errors.inHouse}</p>
                            </div>
                        )
                    }
                    {
                        (locationOfTraining && (locationOfTraining === 'Out-House' || locationOfTraining.value === 'Out-House')
                            &&
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="outHouse" className="font-semibold text-gray-500">Name of Agency / Organization</label>
                                <Input
                                    type="text"
                                    id="outHouse"
                                    {...bindOutHouse}
                                    hasError={errors.outHouse}
                                    isLoading={isLoading}
                                    disabled={viewOnly}
                                />
                                <p className="form-error-message">{errors.outHouse}</p>
                            </div>
                        )
                    }
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="startDate" className="font-semibold text-gray-500">Start Date</label>
                        <Input
                            type="date"
                            id="startDate"
                            {...bindStartDate}
                            hasError={errors.startDate}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.startDate}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="endDate" className="font-semibold text-gray-500">End Date</label>
                        <Input
                            type="date"
                            id="endDate"
                            {...bindEndDate}
                            hasError={errors.endDate}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.endDate}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5 mt-8">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <div className="flex justify-between items-center pb-3">
                            <div className="font-semibold text-gray-700 uppercase">Participants ({participants.length})</div>
                            {
                                // (participants.length < MAX_PARTICIPANTS && !viewOnly) && 
                                !viewOnly &&
                                <Button
                                    className="text-xs text-white bg-gray-500 hover:bg-gray-600 justify-center uppercase"
                                    onClick={() => setParticipants([participant, ...participants])}
                                >
                                    Add More
                                </Button>
                            }

                        </div>
                        <div className="border-t border-gray-300">
                            {
                                participants
                                && participants.map((participant, i) =>
                                    <div key={i}>
                                        <div className="md:flex md:space-x-5 items-center">
                                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                <label htmlFor="personnel" className="font-semibold text-gray-500">Name</label>
                                                <VolunteerDropdown
                                                    isMulti={false}
                                                    id={`participantId${i}`}
                                                    name="id"
                                                    value={participant.id}
                                                    onChange={updateParticipantField(i, 'id')}
                                                    hasError={errors[`participantId${i}`]}
                                                    isDisabled={viewOnly}
                                                />
                                                <p className="form-error-message">{errors[`participantId${i}`]}</p>
                                            </div>
                                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                <label htmlFor="offense" className="font-semibold text-gray-500">Remarks</label>
                                                <Input
                                                    type="text"
                                                    id={`remarks${i}`}
                                                    name="remarks"
                                                    value={participant.remarks}
                                                    onChange={updateParticipantField(i)}
                                                    hasError={errors[`remarks${i}`]}
                                                    disabled={viewOnly}
                                                />
                                                <p className="form-error-message">{errors[`remarks${i}`]}</p>
                                            </div>
                                            {
                                                (participants.length > 1 && !viewOnly)
                                                && <div className="flex justify-start">
                                                    <Button
                                                        className="text-xs text-red-700 hover:text-red-500 bg-transparent shadow-none justify-center mb-2 h-10 uppercase pt-10 px-0"
                                                        onClick={() => {
                                                            setParticipants(participants.filter((x, index) => index !== i && x))
                                                        }}
                                                        title="Remove Participant"
                                                    >
                                                        <RemoveIcon />
                                                    </Button>
                                                </div>
                                            }
                                        </div>
                                    </div>
                                )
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
