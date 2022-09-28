import axios from 'axios';
import { useState, useEffect } from 'react';
import { useMutation } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../partials/Input';
import Button from '../partials/Button';
import RegionDropdown from '../partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../partials/dropdowns/FieldOfficeDropdown'
import PersonnelDropdown from '../partials/dropdowns/PersonnelDropdown';
import VolunteerDropdown from '../partials/dropdowns/VolunteerDropdown';
import SocialMarketingDropdown from '../partials/dropdowns/SocialMarketingDropdown';
import Alert from '../partials/Alert';
import { validate } from '../../utils/validation';

export default function SocialMarketing({ id = null, type }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');

    const { value: socialMarketingActivityId, setValue: setSocialMarketingActivityId } = useInput('');
    const { value: activityName, bind: bindActivityName, reset: resetActivityName } = useInput('');

    const { value: date, bind: bindDate, reset: resetDate } = useInput('');
    const { value: venue, bind: bindVenue, reset: resetVenue } = useInput('');

    const { value: participantsNo, bind: bindParticipantsNo, reset: resetParticipantsNo } = useInput('');
    const { value: participantsType, bind: bindParticipantsType, reset: resetParticipantsType } = useInput('');

    const { value: personnel, setValue: setPersonnel } = useInput('');
    const { value: personnelRole, bind: bindPersonnelRole, reset: resetPersonnelRole } = useInput('');

    const { value: vpa, setValue: setVpa } = useInput('');
    const { value: vpaRole, bind: bindVpaRole, reset: resetVpaRole } = useInput('');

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

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/social-marketing/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Activity has been Created.');

                setRegion(null);
                setFieldOffice(null);
                setSocialMarketingActivityId(null);
                resetActivityName();
                resetDate();
                resetVenue();
                resetParticipantsNo();
                resetParticipantsType();
                setPersonnel(null);
                resetPersonnelRole(null);
                setVpa(null);
                resetVpaRole(null);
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
            socialMarketingActivityId: socialMarketingActivityId && (typeof socialMarketingActivityId === 'object' ? socialMarketingActivityId.value : socialMarketingActivityId),
            activityName: activityName || '',
            date: date || '',
            venue: venue || '',
            participants: participantsNo || '',
            participantType: participantsType || '',
            type,
            personnelId: personnel && (typeof personnel === 'object' ? personnel.value : personnel),
            personnelRole: personnelRole && (typeof personnelRole === 'object' ? personnelRole.value : personnelRole),
            vpaId: vpa && (typeof vpa === 'object' ? vpa.value : vpa),
            vpaRole: vpaRole && (typeof vpaRole === 'object' ? vpaRole.value : vpaRole),
            fieldOfficeId: fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
            remarks: remarks || '',
        };

        const validationConfig = [
            ['region', region, 'required'],
            ['fieldOfficeId', fields.personnelRole, 'required'],
            ['socialMarketingActivityId', fields.socialMarketingActivityId, 'required'],
            ['activityName', activityName, 'required'],
            ['date', date, 'required'],
            ['venue', venue, 'required'],
            ['participantsNo', participantsNo, 'required'],
            ['participantsType', participantsType, 'required'],
            ['personnel', fields.personnelId, 'required'],
            ['personnelRole', fields.personnelRole, 'required'],
            ['vpa', fields.vpaId, 'required'],
            ['vpaRole', fields.vpaRole, 'required'],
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
                        <label htmlFor="activityName" className="font-semibold text-gray-500">Activity Name</label>
                        <Input
                            type="text"
                            id="activityName"
                            {...bindActivityName}
                            hasError={errors.activityName}
                        />
                        <p className="form-error-message">{errors.activityName}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="socialMarketingActivityId" className="font-semibold text-gray-500">Social Marketing Activity Type</label>
                        <SocialMarketingDropdown
                            isMulti={false}
                            id="socialMarketingActivityId"
                            value={socialMarketingActivityId}
                            onChange={setSocialMarketingActivityId}
                            hasError={errors.socialMarketingActivityId}
                            type={type}
                        />

                        <p className="form-error-message">{errors.socialMarketingActivityId}</p>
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
                        <label htmlFor="personnel" className="font-semibold text-gray-500">Personnel</label>
                        <PersonnelDropdown
                            isMulti={false}
                            id="personnel"
                            value={personnel}
                            onChange={setPersonnel}
                            hasError={errors.personnel}
                        />

                        <p className="form-error-message">{errors.personnel}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="personnelRole" className="font-semibold text-gray-500">Personnel Role</label>
                        <Input
                            type="text"
                            id="personnelRole"
                            {...bindPersonnelRole}
                            hasError={errors.personnelRole}
                        />
                        <p className="form-error-message">{errors.personnelRole}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="vpa" className="font-semibold text-gray-500">VPA</label>
                        <VolunteerDropdown
                            isMulti={false}
                            id="vpa"
                            value={vpa}
                            onChange={setVpa}
                            hasError={errors.vpa}
                        />

                        <p className="form-error-message">{errors.vpa}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="vpaRole" className="font-semibold text-gray-500">VPA Role</label>
                        <Input
                            type="text"
                            id="vpaRole"
                            {...bindVpaRole}
                            hasError={errors.vpaRole}
                        />
                        <p className="form-error-message">{errors.vpaRole}</p>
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
