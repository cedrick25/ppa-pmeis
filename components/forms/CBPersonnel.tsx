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
import TrainingDropdown from '../../components/partials/TrainingDropdown';
import BooleanDropdown from '../../components/partials/BooleanDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';

export default function CBPersonnel({ id = null }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');

    const { value: seniorCitizen, setValue: setSeniorCitizen } = useInput('');
    const { value: pwd, setValue: setPwd } = useInput('');

    const { value: subtype, setValue: setSubtype } = useInput('');
    const { value: title, bind: bindTitle, reset: resetTitle } = useInput('');
    const { value: date, bind: bindDate, reset: resetDate } = useInput('');
    const { value: noOfParticipants, bind: bindNoOfParticipants, reset: resetNoOfParticipants } = useInput('');
    const { value: names, bind: bindNames, reset: resetNames } = useInput('');
    const { value: noOfTrainingHours, bind: bindNoOfTrainingHours, reset: resetNoOfTrainingHours } = useInput('');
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

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/capability-building/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Record has been Created.');

                setRegion(null);
                setFieldOffice(null);
                setPwd(null);
                setSeniorCitizen(null);

                setSubtype(null);
                resetTitle();
                resetDate();
                resetNoOfParticipants();
                resetNames();
                resetNoOfTrainingHours();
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
            type: 'Personnel',  
            subtype: subtype && (typeof subtype === 'object' ? subtype.value : subtype),
            title,  
            date,  
            noOfParticipants,  
            names,  
            isSeniorCitizen: seniorCitizen && (typeof seniorCitizen === 'object' ? !!(seniorCitizen.value) : seniorCitizen),
            isPwd: pwd && (typeof pwd === 'object' ? !!(pwd.value) : pwd),
            notManagerialSupervisory: 'Managerial',  
            notTechnical: '1',  
            notFoundation: '1',  
            noOfTrainingHours,  
            remarks,  
            fieldOfficeId: fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
        }

        const validationConfig = [
            ['region', region, 'required'],
            ['fieldOfficeId', fields.fieldOfficeId, 'required'],
            
            ['isSeniorCitizen', fields.isSeniorCitizen, 'required'],
            ['isPwd', fields.isPwd, 'required'],

            ['subtype', subtype, 'required'],  
            ['title', title, 'required'],  
            ['date', date, 'required'],  
            ['noOfParticipants', noOfParticipants, 'required'],  
            ['names', names, 'required'],  
            ['noOfTrainingHours', noOfTrainingHours, 'required'],  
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
                        <label htmlFor="senior_citizen" className="font-semibold text-gray-500">Senior Citizen</label>
                        <BooleanDropdown
                            id="senior_citizen"
                            value={seniorCitizen}
                            onChange={setSeniorCitizen}
                            hasError={errors.seniorCitizen}
                        />
                        <p className="form-error-message">{errors.seniorCitizen}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="pwd" className="font-semibold text-gray-500">PWD</label>
                        <BooleanDropdown
                            id="pwd"
                            value={pwd}
                            onChange={setPwd}
                            hasError={errors.pwd}
                        />
                        <p className="form-error-message">{errors.pwd}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="subtype" className="font-semibold text-gray-500">Category</label>
                        <TrainingDropdown
                            id="subtype"
                            value={subtype}
                            onChange={e => {
                                setSubtype(e);
                            }}
                            hasError={errors.subtype}
                        />
                        <p className="form-error-message">{errors.subtype}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="title" className="font-semibold text-gray-500">Title</label>
                        <Input
                            type="text"
                            id="title"
                            {...bindTitle}
                            hasError={errors.title}
                        />
                        <p className="form-error-message">{errors.title}</p>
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
                        <label htmlFor="noOfParticipants" className="font-semibold text-gray-500">No. of Participants</label>
                        <Input
                            type="number"
                            id="noOfParticipants"
                            {...bindNoOfParticipants}
                            hasError={errors.noOfParticipants}
                        />
                        <p className="form-error-message">{errors.noOfParticipants}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="names" className="font-semibold text-gray-500">Name/s</label>
                        <Input
                            type="text"
                            id="names"
                            {...bindNames}
                            hasError={errors.names}
                        />
                        <p className="form-error-message">{errors.names}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="noOfTrainingHours" className="font-semibold text-gray-500">No. of Training Hours</label>
                        <Input
                            type="number"
                            id="noOfTrainingHours"
                            {...bindNoOfTrainingHours}
                            hasError={errors.noOfTrainingHours}
                        />
                        <p className="form-error-message">{errors.noOfTrainingHours}</p>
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
