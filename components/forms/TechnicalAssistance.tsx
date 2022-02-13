import axios from 'axios';
import { useState, useEffect } from 'react';
import { useMutation } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import Button from '../../components/partials/Button';
import PersonTypeDropdown from '../../components/partials/PersonTypeDropdown';
import RegionDropdown from '../../components/partials/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/FieldOfficeDropdown'
import PersonnelDropdown from '../../components/partials/PersonnelDropdown';
// import VolunteerDropdown from '../../components/partials/VolunteerDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';

export default function ProcessesConducted({ id = null }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');

    const { value: person, setValue: setPerson } = useInput('');
    const { value: role, bind: bindRole, reset: resetRole } = useInput('');

    const { value: agencyName, bind: bindAgencyName, reset: resetAgencyName } = useInput('');
    const { value: activityName, bind: bindActivityName, reset: resetActivityName } = useInput('');

    const { value: date, bind: bindDate, reset: resetDate } = useInput('');
    const { value: venue, bind: bindVenue, reset: resetVenue } = useInput('');

    const { value: participantsNo, bind: bindParticipantsNo, reset: resetParticipantsNo } = useInput('');
    const { value: participantsType, bind: bindParticipantsType, reset: resetParticipantsType } = useInput('');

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

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/technical-assistance/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Activity has been Created.');

                setRegion(null);
                setFieldOffice(null);
                resetRole(null);
                setPerson(null);
                resetAgencyName();
                resetActivityName();
                resetDate();
                resetVenue();
                resetRemarks();
                resetParticipantsNo();
                resetParticipantsType();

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
            personnelRole: role && (typeof role === 'object' ? role.value : role),
            personnelId: person && (typeof person === 'object' ? person.value : person),
            fieldOfficeId: fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
            agencyName: agencyName || '',
            activityName: activityName || '',
            date: date || '',
            venue: venue || '',
            participantsNo: participantsNo || '',
            participantsType: participantsType || '',
            remarks: remarks || '',
        };

        const validationConfig = [
            ['region', region, 'required'],
            ['role', fields.personnelRole, 'required'],
            ['person', fields.personnelId, 'required'],
            ['fieldOfficeId', fields.fieldOfficeId, 'required'],
            ['agencyName', agencyName, 'required'],
            ['activityName', activityName, 'required'],
            ['date', date, 'required'],
            ['venue', venue, 'required'],
            ['remarks', remarks, 'required'],
            ['participantsNo', participantsNo, 'required'],
            ['participantsType', participantsType, 'required'],
        ];

        // Send request to API
        validateForm(
            validationConfig,
            () => createRow.mutate({ ...fields })
        );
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
                        <label htmlFor="agencyName" className="font-semibold text-gray-500">Agency Name</label>
                        <Input
                            type="text"
                            id="agencyName"
                            {...bindAgencyName}
                            hasError={errors.agencyName}
                        />
                        <p className="form-error-message">{errors.agencyName}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="activityName" className="font-semibold text-gray-500">Activity Name</label>
                        <Input
                            type="text"
                            id="activityName"
                            {...bindActivityName}
                            hasError={errors.activityName}
                        />
                        <p className="form-error-message">{errors.activityName}</p>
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
                        <label htmlFor="participantNo" className="font-semibold text-gray-500">Participants No.</label>
                        <Input
                            type="number"
                            id="participantNo"
                            {...bindParticipantsNo}
                            hasError={errors.participantNo}
                        />
                        <p className="form-error-message">{errors.participantNo}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="participantType" className="font-semibold text-gray-500">Participants Type</label>
                        <Input
                            type="text"
                            id="participantType"
                            {...bindParticipantsType}
                            hasError={errors.participantType}
                        />
                        <p className="form-error-message">{errors.participantType}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">

                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="person" className="font-semibold text-gray-500">Person Involved</label>
                        <PersonnelDropdown
                            isMulti={false}
                            id="person"
                            value={person}
                            onChange={setPerson}
                            hasError={errors.person}
                        />

                        <p className="form-error-message">{errors.person}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="role" className="font-semibold text-gray-500">Role</label>
                        <Input
                            type="text"
                            id="role"
                            {...bindRole}
                            hasError={errors.role}
                        />
                        <p className="form-error-message">{errors.role}</p>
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
                            className="w-full py-2 mt-6 text-white bg-emerald-500 hover:bg-emerald-600 justify-center"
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
