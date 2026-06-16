import axios from 'axios';
import { useState, useEffect } from 'react';
import { useQuery, useMutation } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import Button from '../../components/partials/Button';
import PersonTypeDropdown from '../../components/partials/dropdowns/PersonTypeDropdown';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown'
import PersonnelDropdown from '../../components/partials/dropdowns/PersonnelDropdown';
import VolunteerDropdown from '../../components/partials/dropdowns/VolunteerDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';
import ProgramDropdown from '../../components/partials/dropdowns/ProgramDropdown';
import dayjs from 'dayjs'

export default function SupportProgram({ id = null, viewOnly = false }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');
    const { value: assistedFieldOffice, setValue: setAssistedFieldOffice } = useInput('');

    const { value: type, setValue: setType } = useInput('');
    const { value: person, setValue: setPerson } = useInput('');

    const { value: program, setValue: setProgram } = useInput('');
    const { value: activity, bind: bindActivity, setValue: setActivity, reset: resetActivity } = useInput('');

    const { value: date, bind: bindDate, setValue: setDate, reset: resetDate } = useInput('');
    const { value: venue, bind: bindVenue, setValue: setVenue, reset: resetVenue } = useInput('');

    const { value: assistanceRendered, bind: bindAssistanceRendered, setValue: setAssistanceRendered, reset: resetAssistanceRendered } = useInput('');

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
    } = useQuery('support-program', () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/id-support/by/id/${id}`), {
        enabled: !!id,
        // retry: false,
        onSuccess: response => {
            const {
                type,
                vpa_personnel_id,
                program,
                region_id,
                field_office_id,
                activity,
                date,
                venue,
                assistance_rendered,
                assisted_field_office_id,
            } = response.data.data;

            setRegion(region_id);
            setFieldOffice(field_office_id);
            setType(type);
            setPerson(vpa_personnel_id);
            setProgram(program);
            setActivity(activity);
            setDate(dayjs(date).format('YYYY-MM-DD'));
            setVenue(venue);
            setAssistedFieldOffice(assisted_field_office_id);
            setAssistanceRendered(assistance_rendered);
        },
        onError: () => router.push('/support-programs'),
    });

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const updateRow = useMutation(({ id, ...payload } = data) => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/id-support/update/${id}`, payload), {
        onSuccess: res => {
            document?.getElementById('mainContainer')?.scrollTo(0, 0);

            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Support Program has been Updated.');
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

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/id-support/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Support Program has been Created.');

                setRegion(null);
                setFieldOffice(null);
                setType(null);
                setPerson(null);
                setProgram(null);
                resetActivity();
                resetDate();
                resetVenue();
                resetAssistanceRendered();
                setAssistedFieldOffice(null);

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
            type: type && (typeof type === 'object' ? type.value : type),
            vpaPersonnelId: person && (typeof person === 'object' ? person.value : person),
            fieldOfficeId: fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
            // program: program || '',
            program: program && (typeof program === 'object' ? program.value : program),
            activity: activity || '',
            date: date || '',
            venue: venue || '',
            assistanceRendered: assistanceRendered || '',
            assistedFieldOfficeId: assistedFieldOffice && (typeof assistedFieldOffice === 'object' ? assistedFieldOffice.value : assistedFieldOffice),
        };

        const validationConfig = [
            ['region', region, 'required'],
            ['type', type, 'required'],
            ['vpaPersonnelId', fields.vpaPersonnelId, 'required'],
            ['fieldOfficeId', fields.fieldOfficeId, 'required'],
            ['program', program, 'required'],
            ['activity', activity, 'required'],
            ['date', date, 'required'],
            ['venue', venue, 'required'],
            ['assistanceRendered', assistanceRendered, 'required'],
            ['assistedFieldOfficeId', fields.assistedFieldOfficeId, 'required'],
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
                        <label htmlFor="type" className="font-semibold text-gray-500">Type</label>
                        <PersonTypeDropdown
                            id="type"
                            value={type}
                            onChange={e => {
                                setType(e);
                                setPerson(null);
                            }}
                            hasError={errors.type}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.type}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="person" className="font-semibold text-gray-500">Name</label>
                        {
                            (type && (typeof type === 'object' ? type.value : type)) == 'VPA'
                                ? <VolunteerDropdown
                                    isMulti={false}
                                    id="person"
                                    value={person}
                                    onChange={setPerson}
                                    hasError={errors.person}
                                    isDisabled={!type || viewOnly}
                                />
                                : <PersonnelDropdown
                                    isMulti={false}
                                    id="person"
                                    value={person}
                                    onChange={setPerson}
                                    hasError={errors.person}
                                    isDisabled={!type || viewOnly}
                                />
                        }

                        <p className="form-error-message">{errors.person}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="program" className="font-semibold text-gray-500">Program</label>
                        <ProgramDropdown
                            id="program"
                            value={program}
                            onChange={e => {
                                setProgram(e);
                            }}
                            hasError={errors.program}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.program}</p>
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
                        <label htmlFor="assisted_field_office" className="font-semibold text-gray-500">Assisted Field Office</label>
                        <FieldOfficeDropdown
                            id="assisted_field_office"
                            value={assistedFieldOffice}
                            onChange={setAssistedFieldOffice}
                            hasError={errors.assistedFieldOffice}
                            isDisabled={viewOnly}
                            isLoading={isLoading}
                        />
                        <p className="form-error-message">{errors.assistedFieldOffice}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="assistanceRendered" className="font-semibold text-gray-500">Assistance Rendered</label>
                        <Input
                            type="text"
                            id="assistanceRendered"
                            {...bindAssistanceRendered}
                            hasError={errors.assistanceRendered}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.assistanceRendered}</p>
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
