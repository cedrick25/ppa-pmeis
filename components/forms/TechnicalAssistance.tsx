import axios from 'axios';
import { useState, useEffect } from 'react';
import { useMutation, useQuery } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import Button from '../../components/partials/Button';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import TechnicalAssistanceRoleDropdown from '../../components/partials/dropdowns/TechnicalAssistanceRoleDropdown'
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown'
import PersonnelDropdown from '../../components/partials/dropdowns/PersonnelDropdown';
import PersonsInvolvedTypeDropdown from '../../components/partials/dropdowns/PersonsInvolvedTypeDropdown';
import RemoveIcon from '../../components/partials/icons/X';
import VolunteerDropdown from '../partials/dropdowns/VolunteerDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';

export default function ProcessesConducted({ id = null, viewOnly = false }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');

    const { value: agencyName, bind: bindAgencyName, setValue: setAgencyName, reset: resetAgencyName } = useInput('');
    const { value: activityName, bind: bindActivityName, setValue: setActivityName, reset: resetActivityName } = useInput('');

    const { value: date, bind: bindDate, setValue: setDate, reset: resetDate } = useInput('');
    const { value: venue, bind: bindVenue, setValue: setVenue, reset: resetVenue } = useInput('');

    const { value: remarks, bind: bindRemarks, setValue: setRemarks, reset: resetRemarks } = useInput('');
    const { value: assistanceType, setValue: setAssistanceType } = useInput('');

    // const MAX_PERSONS = 50;
    const personInvolved = {
        type: {
            label: 'PPO (Parole Probation Officer)',
            value: 'PPO'
        },
        id: null,
        role: '',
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

    // const MAX_PARTICIPANTS = 50;
    const participant = {
        no: '',
        type: '',
    };
    const [participants, setParticipants] = useState([participant]);

    const updateParticipant = (index, fieldName = null) => e => {
        const updatedParticipants = [...participants];
        const field = e?.target?.name || fieldName;

        if (field) {
            updatedParticipants[index][field] = e?.target?.name ? e?.target.value : e;

            setParticipants(updatedParticipants);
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
    } = useQuery('technical-assistance', () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/technical-assistance/by/id/${id}`), {
        enabled: !!id,
        // retry: false,
        onSuccess: response => {
            const {
                activity_name,
                agency_name,
                date,
                venue,
                field_office_id,
                remarks,
                region_id,
                participants,
                assistance_type,
                personsInvolved,
            } = response.data.data;

            setRegion(region_id);
            setFieldOffice(field_office_id);
            setAgencyName(agency_name);
            setActivityName(activity_name);
            setAssistanceType(assistance_type);
            setDate(date);
            setVenue(venue);
            setRemarks(remarks);
            setParticipants(participants)
            setPersonsInvolved(personsInvolved)
        },
        onError: () => router.push('/technical-assistance'),
    });

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const updateRow = useMutation(({ id, ...payload } = data) => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/technical-assistance/update/${id}`, payload), {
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

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/technical-assistance/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Activity has been Created.');

                setRegion(null);
                setFieldOffice(null);
                resetAgencyName();
                resetActivityName();
                resetDate();
                resetVenue();
                resetRemarks();
                setAssistanceType(null);
                setParticipants([participant]);
                setPersonsInvolved([personInvolved]);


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
            agencyName: agencyName || '',
            activityName: activityName || '',
            date: date || '',
            venue: venue || '',
            remarks: remarks || '',
            assistanceType,
            participants,
            personsInvolved,
        };

        const validationConfig = [
            ['region', region, 'required'],
            ['fieldOfficeId', fields.fieldOfficeId, 'required'],
            ['agencyName', agencyName, 'required'],
            ['activityName', activityName, 'required'],
            ['date', date, 'required'],
            ['venue', venue, 'required'],
            ['remarks', remarks, 'required'],
            ['assistanceType', assistanceType, 'required'],
        ];

        if (participants) {
            participants.forEach((x, i) => {
                validationConfig.push([`participantNo${i}`, x.no, 'required']);
                validationConfig.push([`participantType${i}`, x.type, 'required']);
            });
        }

        if (personsInvolved) {
            personsInvolved.forEach((x, i) => {
                validationConfig.push([`personType${i}`, x.type && (typeof x.type === 'object' ? x.type.value : x.type), 'required']);

                // Manual input for External Resource Person
                const type = x.type && (typeof x.type === 'object' ? x.type.value : x.type)
                const personId = (type && type !== 'others')
                    ? (x.id && (typeof x.id === 'object' ? x.id.value : x.id))
                    : x.othersName;

                // validationConfig.push([`personRole${i}`, x.role && (typeof x.role === 'object' ? x.role.value : x.role), 'required']);
                validationConfig.push([`personRole${i}`, x.role, 'required']);
                validationConfig.push([`personId${i}`, personId, 'required']);
            });
        }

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
                                isLoading={isLoading}
                                isDisabled={viewOnly}
                            />
                            <p className="form-error-message">{errors.region}</p>
                        </div>
                    }

                    {
                        session?.hasFieldOfficeDropdown
                        && <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label htmlFor="fieldOfficeId" className="font-semibold text-gray-500">Field Office</label>
                            <FieldOfficeDropdown
                                id="fieldOfficeId"
                                name="fieldOfficeId"
                                region={region}
                                value={fieldOffice}
                                onChange={setFieldOffice}
                                hasError={errors.fieldOfficeId}
                                isDisabled={!region || viewOnly}
                                isLoading={isLoading}
                            />
                            <p className="form-error-message">{errors.fieldOfficeId}</p>
                        </div>
                    }
                </div>



                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="activityName" className="font-semibold text-gray-500">Activity Name</label>
                        <Input
                            type="text"
                            id="activityName"
                            {...bindActivityName}
                            hasError={errors.activityName}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.activityName}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="agencyName" className="font-semibold text-gray-500">Agency Assisted</label>
                        <Input
                            type="text"
                            id="agencyName"
                            {...bindAgencyName}
                            hasError={errors.agencyName}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.agencyName}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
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
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor={`assistanceType`} className="font-semibold text-gray-500">Assistance Type</label>
                        <TechnicalAssistanceRoleDropdown
                            id="assistanceType"
                            name="assistanceType"
                            value={assistanceType}
                            onChange={setAssistanceType}
                            hasError={errors.assistanceType}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.assistanceType}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5 mt-8">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <div className="flex justify-between items-center pb-3">
                            <div className="font-semibold text-gray-700 uppercase">Participant/s ({participants.length})</div>
                            {
                                // (participants.length < MAX_PARTICIPANTS && !viewOnly) &&
                                !viewOnly &&
                                <Button
                                    className="text-xs text-white bg-gray-500 hover:bg-gray-600 justify-center uppercase"
                                    onClick={() => setParticipants([...participants, participant])}
                                >
                                    Add More
                                </Button>
                            }

                        </div>
                        <div className="border-t border-gray-300">
                            {
                                participants
                                && participants.map((participant, i) => {

                                    return (
                                        <div key={i}>
                                            <div className="md:flex md:space-x-5 items-center">
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`participantNo${i}`} className="font-semibold text-gray-500">No. of Participants</label>
                                                    <Input
                                                        type="number"
                                                        id={`participantNo${i}`}
                                                        name="no"
                                                        value={participant.no}
                                                        onChange={updateParticipant(i)}
                                                        hasError={errors[`participantNo${i}`]}
                                                        isLoading={isLoading}
                                                        disabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`participantNo${i}`]}</p>
                                                </div>
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`participantType${i}`} className="font-semibold text-gray-500">Participant Type</label>
                                                    <Input
                                                        type="text"
                                                        id={`participantType${i}`}
                                                        name="type"
                                                        value={participant.type}
                                                        onChange={updateParticipant(i)}
                                                        hasError={errors[`participantType${i}`]}
                                                        isLoading={isLoading}
                                                        disabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`participantType${i}`]}</p>
                                                </div>
                                                {
                                                    (participants.length > 1 && !viewOnly)
                                                    && <div className="flex justify-end">
                                                        <Button
                                                            className="text-xs text-red-700 hover:text-red-500 bg-transparent shadow-none justify-center mb-2 h-10 uppercase pt-10 px-0"
                                                            onClick={() => {
                                                                setParticipants(participants.filter((x, index) => index !== i && x))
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
                                                {/* <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`personRole${i}`} className="font-semibold text-gray-500">Role</label>
                                                    <TechnicalAssistanceRoleDropdown
                                                        isMulti={false}
                                                        id={`personRole${i}`}
                                                        name="role"
                                                        value={personInvolved.role}
                                                        onChange={updatePersonInvolvedField(i, 'role')}
                                                        hasError={errors[`personRole${i}`]}
                                                        isClearable={false}
                                                        withOthers={false}
                                                        isLoading={isLoading}
                                                        disabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`personRole${i}`]}</p>
                                                </div> */}
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`personRole${i}`} className="font-semibold text-gray-500">Role</label>
                                                    <Input
                                                        type="text"
                                                        id={`personRole${i}`}
                                                        name="role"
                                                        value={personInvolved.role}
                                                        onChange={updatePersonInvolvedField(i)}
                                                        hasError={errors[`personRole${i}`]}
                                                        isLoading={isLoading}
                                                        disabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`personRole${i}`]}</p>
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
