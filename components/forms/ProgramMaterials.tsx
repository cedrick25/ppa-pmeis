import axios from 'axios';
import { useState, useEffect } from 'react';
import { useMutation } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import Button from '../../components/partials/Button';
import ReportTypeDropdown from '../../components/partials/dropdowns/ReportTypeDropdown';
import PersonTypeDropdown from '../../components/partials/dropdowns/PersonTypeDropdown';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown'
import PersonnelDropdown from '../../components/partials/dropdowns/PersonnelDropdown';
import VolunteerDropdown from '../../components/partials/dropdowns/VolunteerDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';

export default function ProgramMaterials({ id = null }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');

    const { value: type, setValue: setType } = useInput('');
    const { value: person, setValue: setPerson } = useInput('');

    const { value: date, bind: bindDate, reset: resetDate } = useInput('');
    const { value: particulars, bind: bindParticulars, reset: resetParticulars } = useInput('');

    const { value: utilizedFor, setValue: setUtilizedFor } = useInput('');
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

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/program-materials-development/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Material has been Created.');

                setRegion(null);
                setFieldOffice(null);
                setType(null);
                setPerson(null);
                setUtilizedFor(null);
                resetRemarks();
                resetDate();
                resetParticulars();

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
            personResponsibleType: type && (typeof type === 'object' ? type.value : type),
            vpaPpoId: person && (typeof person === 'object' ? person.value : person),
            fieldOfficeId: fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
            utilizedFor: utilizedFor && (typeof utilizedFor === 'object' ? utilizedFor.value : utilizedFor),
            remarks: remarks || '',
            date: date || '',
            particulars: particulars || '',
        };

        const validationConfig = [
            ['region', region, 'required'],
            ['personResponsibleType', fields.personResponsibleType, 'required'],
            ['vpaPpoId', fields.vpaPpoId, 'required'],
            ['fieldOfficeId', fields.fieldOfficeId, 'required'],
            ['utilizedFor', utilizedFor, 'required'],
            ['remarks', remarks, 'required'],
            ['date', date, 'required'],
            ['particulars', particulars, 'required'],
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
                        <label htmlFor="type" className="font-semibold text-gray-500">Type</label>
                        <PersonTypeDropdown
                            id="type"
                            value={type}
                            onChange={e => {
                                setType(e);
                                setPerson(null);
                            }}
                            hasError={errors.type}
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
                                    isDisabled={!type}
                                />
                                : <PersonnelDropdown
                                    isMulti={false}
                                    id="person"
                                    value={person}
                                    onChange={setPerson}
                                    hasError={errors.person}
                                    isDisabled={!type}
                                />
                        }

                        <p className="form-error-message">{errors.person}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="utilizedFor" className="font-semibold text-gray-500">Utilized For</label>
                        <ReportTypeDropdown
                            id="utilizedFor"
                            value={utilizedFor}
                            onChange={e => {
                                setUtilizedFor(e);
                            }}
                            hasError={errors.utilizedFor}
                        />
                        <p className="form-error-message">{errors.utilizedFor}</p>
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
