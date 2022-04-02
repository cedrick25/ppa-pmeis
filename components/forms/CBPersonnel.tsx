import axios from 'axios';
import { useState, useEffect } from 'react';
import { useMutation } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import RemoveIcon from '../../components/partials/icons/X';
import Button from '../../components/partials/Button';
import RegionDropdown from '../../components/partials/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/FieldOfficeDropdown'
import TrainingDropdown from '../../components/partials/TrainingDropdown';
import NatureOfTrainingDropdown from '../../components/partials/NatureOfTrainingDropdown';
import PersonnelDropdown from '../../components/partials/PersonnelDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';

export default function CBPersonnel({ id = null }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');

    const MAX_PARTICIPANTS = 50;
    const participant = {
        id: '',
        remarks: '',
    };
    const [participants, setParticipants] = useState([ participant ]);

    const updateParticipantField = (index, fieldName = null) => e => {
        const updatedParticipants = [...participants]; 
        const field = e.target?.name || fieldName;

        if (field) {
            updatedParticipants[index][field] = e.target?.name ? e.target.value : e;

            setParticipants(updatedParticipants);
        }
    }

    const [status, setStatus] = useState('Error');
    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');
    const { value: subtype, setValue: setSubtype } = useInput('');
    const { value: title, bind: bindTitle, reset: resetTitle } = useInput('');
    const { value: natureOfTraining, setValue: setNatureOfTraining } = useInput('');
    const { value: startDate, bind: bindStartDate, reset: resetStartDate } = useInput('');
    const { value: endDate, bind: bindEndDate, reset: resetEndDate } = useInput('');
    const { value: noOfTrainingHours, setValue: setNoOfTrainingHours, reset: resetNoOfTrainingHours } = useInput('');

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
                setSubtype(null);
                setNatureOfTraining(null);
                resetTitle();
                resetStartDate();
                resetEndDate();
                resetNoOfTrainingHours();
                setParticipants([ participant ])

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
            type: 'Personnel',  
            subtype: subtype && (typeof subtype === 'object' ? subtype.value : subtype),
            title,  
            noOfTrainingHours,  
            notManagerialSupervisory: natureOfTraining && (typeof natureOfTraining === 'object' ? natureOfTraining.value  === 'Managerial' : natureOfTraining  === 'Managerial'),  
            notTechnical: natureOfTraining && (typeof natureOfTraining === 'object' ? natureOfTraining.value === 'Technical' : natureOfTraining === 'Technical'),  
            notFoundation: natureOfTraining && (typeof natureOfTraining === 'object' ? natureOfTraining.value === 'Foundation' : natureOfTraining === 'Foundation'),  
            startDate,  
            endDate,  
            participants,
        }

        const validationConfig = [
            ['region', region, 'required'],
            ['fieldOffice', fields.fieldOfficeId, 'required'],
            ['title', title, 'required'],  
            ['subtype', subtype, 'required'],  
            ['natureOfTraining', natureOfTraining, 'required'],  
        
            ['startDate', startDate, 'required'],  
            ['endDate', endDate, 'required'],  
            ['noOfTrainingHours', noOfTrainingHours, 'required'],  
        ];

        if (participants) {
            participants.forEach((p, i) => {
                validationConfig.push([`participantId${i}`, p.id && (typeof p.id === 'object' ? p.id.value  : p.id), 'required']);
                validationConfig.push([`remarks${i}`, p.remarks, 'required']);
            });
        }

        // console.log(fields)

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
                        <label htmlFor="title" className="font-semibold text-gray-500">Training Title</label>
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
                        <label htmlFor="natureOfTraining" className="font-semibold text-gray-500">Nature of Training</label>
                        <NatureOfTrainingDropdown
                            id="natureOfTraining"
                            value={natureOfTraining}
                            onChange={e => {
                                setNatureOfTraining(e);
                            }}
                            hasError={errors.natureOfTraining}
                        />
                        <p className="form-error-message">{errors.natureOfTraining}</p>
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
                        />
                        <p className="form-error-message">{errors.noOfTrainingHours}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="startDate" className="font-semibold text-gray-500">Start Date</label>
                        <Input
                            type="date"
                            id="startDate"
                            {...bindStartDate}
                            hasError={errors.startDate}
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
                        />
                        <p className="form-error-message">{errors.endDate}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5 mt-8">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <div className="flex justify-between items-center pb-3">
                            <div className="font-semibold text-gray-700 uppercase">Participants ({participants.length})</div>
                            {
                                participants.length < MAX_PARTICIPANTS
                                && <Button
                                    className="text-xs text-white bg-gray-500 hover:bg-gray-600 justify-center uppercase"
                                    onClick={() => setParticipants([ ...participants, participant ])}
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
                                                <PersonnelDropdown
                                                    isMulti={false}
                                                    id={`participantId${i}`}
                                                    name="id"
                                                    value={participant.id}
                                                    onChange={updateParticipantField(i, 'id')}
                                                    hasError={errors[`participantId${i}`]}
                                                />
                                                <p className="form-error-message">{errors[`participantId${i}`]}</p>
                                            </div>
                                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                <label htmlFor="offense" className="font-semibold text-gray-500">Remarks</label>
                                                <Input
                                                    type="text"
                                                    id={`remarks${i}`}
                                                    name="remarks"
                                                    {...bindTitle}
                                                    value={participant.remarks}
                                                    onChange={updateParticipantField(i)}
                                                    hasError={errors[`remarks${i}`]}
                                                />
                                                <p className="form-error-message">{errors[`remarks${i}`]}</p>
                                            </div>
                                            {
                                                participants.length > 1
                                                && <div className="flex justify-end">
                                                    <Button
                                                        className="text-xs text-red-700 hover:text-red-500 bg-transparent shadow-none justify-center mb-2 h-10 uppercase pt-10 px-0"
                                                        onClick={() => {
                                                            setParticipants(participants.filter((x, index) => index !== i && x))
                                                        }}
                                                        title="Remove Participant"
                                                    >
                                                        <RemoveIcon/>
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
