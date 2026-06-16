import axios from 'axios';
import { useState, useEffect } from 'react';
import { useMutation, useQuery } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import Button from '../../components/partials/Button';
import SupportTypeDropdown from '../../components/partials/dropdowns/SupportTypeDropdown';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown'
// import MaterialDropdown from '../../components/partials/dropdowns/MaterialDropdown';
import SourceTypeDropdown from '../../components/partials/dropdowns/SourceTypeDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';
import PersonnelDropdown from '../../components/partials/dropdowns/PersonnelDropdown';
import PersonsInvolvedTypeDropdown from '../../components/partials/dropdowns/PersonsInvolvedTypeDropdown';
import RemoveIcon from '../../components/partials/icons/X';
import VolunteerDropdown from '../partials/dropdowns/VolunteerDropdown';

export default function ResourceMobilization({ id = null, viewOnly = false }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');

    const { value: category, setValue: setCategory } = useInput('');
    const { value: activityName, bind: bindActivityName, setValue: setActivityName, reset: resetActivityName } = useInput('');

    const { value: date, bind: bindDate, setValue: setDate, reset: resetDate } = useInput('');
    const { value: venue, bind: bindVenue, setValue: setVenue, reset: resetVenue } = useInput('');

    // const MAX_CASH = 50;
    const cashResource = {
        amount: '',
        sourceName: '',
        sourceType: {
            label: 'GO',
            value: 'GO'
        },
    };
    const [cash, setCash] = useState([]);

    const updateCash = (index, fieldName = null) => e => {
        const updatedCash = [...cash];
        const field = e?.target?.name || fieldName;

        if (field) {
            updatedCash[index][field] = e?.target?.name ? e?.target.value : e;

            setCash(updatedCash);
        }
    }

    // const MAX_MATERIALS = 50;
    const material = {
        estimatedAmount: '',
        particularQuantity: '',
        particularType: '',
        sourceName: '',
        sourceType: {
            label: 'GO',
            value: 'GO'
        },
    };
    const [materials, setMaterials] = useState([]);

    const updateMaterials = (index, fieldName = null) => e => {
        const updatedMaterials = [...materials];
        const field = e?.target?.name || fieldName;

        if (field) {
            updatedMaterials[index][field] = e?.target?.name ? e?.target.value : e;

            setMaterials(updatedMaterials);
        }
    }

    // const MAX_ASSISTANCE = 50;
    const assitanceReceived = {
        estimatedAmount: '',
        particularQuantity: '',
        particularType: '',
        sourceName: '',
        sourceType: {
            label: 'GO',
            value: 'GO'
        },
    };
    const [assistance, setAssistance] = useState([]);

    const updateAssistance = (index, fieldName = null) => e => {
        const updatedAssistance = [...assistance];
        const field = e?.target?.name || fieldName;

        if (field) {
            updatedAssistance[index][field] = e?.target?.name ? e?.target.value : e;

            setAssistance(updatedAssistance);
        }
    }

    // const MAX_PERSONS = 50;
    const personInvolved = {
        type: {
            label: 'PPO (Parole Probation Officer)',
            value: 'PPO'
        },
        id: null,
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
    } = useQuery('resource-mobilization', () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/resource-mobilization/by/id/${id}`), {
        enabled: !!id,
        // retry: false,
        onSuccess: response => {
            const {
                region_id,
                field_office_id,
                category,
                activity_name,
                date,
                venue,
                cash,
                materials,
                technicalAssistance,
                securedBy
            } = response.data.data;

            setRegion(region_id);
            setFieldOffice(field_office_id);
            setCategory(category);
            setActivityName(activity_name);
            setDate(date);
            setVenue(venue);
            setCash(cash);
            setMaterials(materials);
            setAssistance(technicalAssistance);
            setPersonsInvolved(securedBy);
        },
        onError: () => router.push('/resource-mobilization'),
    });

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const updateRow = useMutation(({ id, ...payload } = data) => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/resource-mobilization/update/${id}`, payload), {
        onSuccess: res => {
            document?.getElementById('mainContainer')?.scrollTo(0, 0);

            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Record has been updated.');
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

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/resource-mobilization/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Record has been Created.');

                setRegion(null);
                setFieldOffice(null);
                setCategory(null);
                resetActivityName();
                resetDate();
                resetVenue();
                setCash([]);
                setMaterials([]);
                setAssistance([]);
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
            category: category && (typeof category === 'object' ? category.value : category),
            activityName: activityName || '',
            date: date || '',
            venue: venue || '',
            cash,
            materials,
            technicalAssistance: assistance,
            securedBy: personsInvolved,
        };

        const validationConfig = [
            ['region', region, 'required'],
            ['fieldOfficeId', fields.fieldOfficeId, 'required'],
            ['category', category, 'required'],
            ['activityName', activityName, 'required'],
            ['date', date, 'required'],
            ['venue', venue, 'required'],
        ];

        if (cash) {
            cash.forEach((x, i) => {
                validationConfig.push([`cashAmount${i}`, x.amount, 'required']);
                validationConfig.push([`cashSourceName${i}`, x.sourceName, 'required']);
                validationConfig.push([`cashSourceType${i}`, x.sourceType && (typeof x.sourceType === 'object' ? x.sourceType.value : x.sourceType), 'required']);
            });
        }

        if (materials) {
            materials.forEach((x, i) => {
                validationConfig.push([`materialEstimatedAmount${i}`, x.estimatedAmount, 'required']);
                validationConfig.push([`materialParticularQuantity${i}`, x.particularQuantity, 'required']);
                validationConfig.push([`materialParticularType${i}`, x.particularType, 'required']);
                validationConfig.push([`materialSourceName${i}`, x.sourceName, 'required']);
                validationConfig.push([`materialSourceType${i}`, x.sourceType && (typeof x.sourceType === 'object' ? x.sourceType.value : x.sourceType), 'required']);
            });
        }

        if (assistance) {
            assistance.forEach((x, i) => {
                validationConfig.push([`assistanceEstimatedAmount${i}`, x.estimatedAmount, 'required']);
                validationConfig.push([`assistanceParticularQuantity${i}`, x.particularQuantity, 'required']);
                validationConfig.push([`assistanceParticularType${i}`, x.particularType, 'required']);
                validationConfig.push([`assistanceSourceName${i}`, x.sourceName, 'required']);
                validationConfig.push([`assistanceSourceType${i}`, x.sourceType && (typeof x.sourceType === 'object' ? x.sourceType.value : x.sourceType), 'required']);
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
                        <Input
                            type="date"
                            id="date"
                            {...bindDate}
                            hasError={errors.date}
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
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.venue}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="category" className="font-semibold text-gray-500">Category</label>
                        <SupportTypeDropdown
                            id="category"
                            value={category}
                            onChange={e => {
                                setCategory(e);
                            }}
                            hasError={errors.category}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.category}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="activityName" className="font-semibold text-gray-500">Activity Name</label>
                        <Input
                            type="text"
                            id="activityName"
                            {...bindActivityName}
                            hasError={errors.activityName}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.activityName}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5 mt-8">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <div className="flex justify-between items-center pb-3">
                            <div className="font-semibold text-gray-700 uppercase">Cash Resource Secured/Utilized ({cash.length})</div>
                            {
                                // (cash.length < MAX_CASH && !viewOnly) &&
                                !viewOnly &&
                                <Button
                                    className="text-xs text-white bg-gray-500 hover:bg-gray-600 justify-center uppercase"
                                    onClick={() => setCash([...cash, cashResource])}
                                >
                                    Add More
                                </Button>
                            }

                        </div>
                        <div className="border-t border-gray-300">
                            {
                                cash
                                && cash.map((cashResource, i) => {

                                    return (
                                        <div key={i}>
                                            <div className="md:flex md:space-x-5 items-center">
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`cashAmount${i}`} className="font-semibold text-gray-500">Amount</label>
                                                    <Input
                                                        type="number"
                                                        id={`cashAmount${i}`}
                                                        name="amount"
                                                        value={cashResource.amount}
                                                        onChange={updateCash(i)}
                                                        hasError={errors[`cashAmount${i}`]}
                                                        disabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`cashAmount${i}`]}</p>
                                                </div>
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`cashSourceName${i}`} className="font-semibold text-gray-500">Source Name</label>
                                                    <Input
                                                        type="text"
                                                        id={`cashSourceName${i}`}
                                                        name="sourceName"
                                                        value={cashResource.sourceName}
                                                        onChange={updateCash(i)}
                                                        hasError={errors[`cashSourceName${i}`]}
                                                        disabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`cashSourceName${i}`]}</p>
                                                </div>
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`cashSourceType${i}`} className="font-semibold text-gray-500">Source Type</label>
                                                    <SourceTypeDropdown
                                                        isMulti={false}
                                                        id={`cashSourceType${i}`}
                                                        name="sourceType"
                                                        value={cashResource.sourceType}
                                                        onChange={updateCash(i, 'sourceType')}
                                                        hasError={errors[`cashSourceType${i}`]}
                                                        isClearable={false}
                                                        withOthers={false}
                                                        isLoading={isLoading}
                                                        isDisabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`cashSourceType${i}`]}</p>
                                                </div>
                                                {
                                                    (cash.length > 0 && !viewOnly)
                                                    && <div className="flex justify-end">
                                                        <Button
                                                            className="text-xs text-red-700 hover:text-red-500 bg-transparent shadow-none justify-center mb-2 h-10 uppercase pt-10 px-0"
                                                            onClick={() => {
                                                                setCash(cash.filter((x, index) => index !== i && x))
                                                            }}
                                                            title="Remove Cash"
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
                            <div className="font-semibold text-gray-700 uppercase">SUPPLIES/ MATERIALS/ GOODS/ OTHERS ({materials.length})</div>
                            {
                                // (materials.length < MAX_MATERIALS && !viewOnly) &&
                                !viewOnly &&
                                <Button
                                    className="text-xs text-white bg-gray-500 hover:bg-gray-600 justify-center uppercase"
                                    onClick={() => setMaterials([...materials, material])}
                                >
                                    Add More
                                </Button>
                            }

                        </div>
                        <div className="border-t border-gray-300">
                            {
                                materials
                                && materials.map((material, i) => {

                                    return (
                                        <div key={i} className="border-b border-gray-300 pt-3 pb-4 last:border-b-0 last:pb-0">
                                            <div className="md:flex md:space-x-5 items-center">
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`materialEstimatedAmount${i}`} className="font-semibold text-gray-500">Estimated Amount</label>
                                                    <Input
                                                        type="number"
                                                        id={`materialEstimatedAmount${i}`}
                                                        name="estimatedAmount"
                                                        value={material.estimatedAmount}
                                                        onChange={updateMaterials(i)}
                                                        hasError={errors[`materialEstimatedAmount${i}`]}
                                                        disabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`materialEstimatedAmount${i}`]}</p>
                                                </div>
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`materialParticularQuantity${i}`} className="font-semibold text-gray-500">Particulars Qty</label>
                                                    <Input
                                                        type="number"
                                                        id={`materialParticularQuantity${i}`}
                                                        name="particularQuantity"
                                                        value={material.particularQuantity}
                                                        onChange={updateMaterials(i)}
                                                        hasError={errors[`materialParticularQuantity${i}`]}
                                                        disabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`materialParticularQuantity${i}`]}</p>
                                                </div>
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`materialParticularType${i}`} className="font-semibold text-gray-500">Particulars Type</label>
                                                    <Input
                                                        type="text"
                                                        id={`materialParticularType${i}`}
                                                        name="particularType"
                                                        value={material.particularType}
                                                        onChange={updateMaterials(i)}
                                                        hasError={errors[`materialParticularType${i}`]}
                                                        disabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`materialParticularType${i}`]}</p>
                                                </div>
                                                {
                                                    (materials.length > 0 && !viewOnly)
                                                    && <div className="flex justify-end">
                                                        <Button
                                                            className="text-xs text-red-700 hover:text-red-500 bg-transparent shadow-none justify-center mb-2 h-10 uppercase pt-10 px-0"
                                                            onClick={() => {
                                                                setMaterials(materials.filter((x, index) => index !== i && x))
                                                            }}
                                                            title="Remove Material"
                                                        >
                                                            <RemoveIcon />
                                                        </Button>
                                                    </div>
                                                }
                                            </div>
                                            <div className="md:flex md:space-x-5 items-center">
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`materialSourceName${i}`} className="font-semibold text-gray-500">Source Name</label>
                                                    <Input
                                                        type="text"
                                                        id={`materialSourceName${i}`}
                                                        name="sourceName"
                                                        value={material.sourceName}
                                                        onChange={updateMaterials(i)}
                                                        hasError={errors[`materialSourceName${i}`]}
                                                        disabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`materialSourceName${i}`]}</p>
                                                </div>
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`materialSourceType${i}`} className="font-semibold text-gray-500">Source Type</label>
                                                    <SourceTypeDropdown
                                                        isMulti={false}
                                                        id={`materialSourceType${i}`}
                                                        name="sourceType"
                                                        value={material.sourceType}
                                                        onChange={updateMaterials(i, 'sourceType')}
                                                        hasError={errors[`materialSourceType${i}`]}
                                                        isClearable={false}
                                                        withOthers={false}
                                                        isLoading={isLoading}
                                                        isDisabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`materialSourceType${i}`]}</p>
                                                </div>
                                                {
                                                    (materials.length > 0 && !viewOnly)
                                                    && <div className="flex justify-end opacity-0">
                                                        <Button
                                                            className="text-xs text-red-700 hover:text-red-500 bg-transparent shadow-none justify-center mb-2 h-10 uppercase pt-10 px-0"
                                                            onClick={() => {
                                                                setMaterials(materials.filter((x, index) => index !== i && x))
                                                            }}
                                                            title="Remove Material"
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
                            <div className="font-semibold text-gray-700 uppercase">Technical Assistance ({assistance.length})</div>
                            {
                                // (assistance.length < MAX_ASSISTANCE && !viewOnly) &&
                                !viewOnly &&
                                <Button
                                    className="text-xs text-white bg-gray-500 hover:bg-gray-600 justify-center uppercase"
                                    onClick={() => setAssistance([...assistance, assitanceReceived])}
                                >
                                    Add More
                                </Button>
                            }

                        </div>
                        <div className="border-t border-gray-300">
                            {
                                assistance
                                && assistance.map((assistanceReceived, i) => {

                                    return (
                                        <div key={i} className="border-b border-gray-300 pt-3 pb-4 last:border-b-0 last:pb-0">
                                            <div className="md:flex md:space-x-5 items-center">
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`assistanceEstimatedAmount${i}`} className="font-semibold text-gray-500">Estimated Amount</label>
                                                    <Input
                                                        type="number"
                                                        id={`assistanceEstimatedAmount${i}`}
                                                        name="estimatedAmount"
                                                        value={assistanceReceived.estimatedAmount}
                                                        onChange={updateAssistance(i)}
                                                        hasError={errors[`assistanceEstimatedAmount${i}`]}
                                                        disabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`assistanceEstimatedAmount${i}`]}</p>
                                                </div>
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`assistanceParticularQuantity${i}`} className="font-semibold text-gray-500">Particulars Qty</label>
                                                    <Input
                                                        type="number"
                                                        id={`assistanceParticularQuantity${i}`}
                                                        name="particularQuantity"
                                                        value={assistanceReceived.particularQuantity}
                                                        onChange={updateAssistance(i)}
                                                        hasError={errors[`assistanceParticularQuantity${i}`]}
                                                        disabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`assistanceParticularQuantity${i}`]}</p>
                                                </div>
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`assistanceParticularType${i}`} className="font-semibold text-gray-500">Particulars Type</label>
                                                    <Input
                                                        type="text"
                                                        id={`assistanceParticularType${i}`}
                                                        name="particularType"
                                                        value={assistanceReceived.particularType}
                                                        onChange={updateAssistance(i)}
                                                        hasError={errors[`assistanceParticularType${i}`]}
                                                        disabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`assistanceParticularType${i}`]}</p>
                                                </div>
                                                {
                                                    (assistance.length > 0 && !viewOnly)
                                                    && <div className="flex justify-end">
                                                        <Button
                                                            className="text-xs text-red-700 hover:text-red-500 bg-transparent shadow-none justify-center mb-2 h-10 uppercase pt-10 px-0"
                                                            onClick={() => {
                                                                setAssistance(assistance.filter((x, index) => index !== i && x))
                                                            }}
                                                            title="Remove Assistance"
                                                        >
                                                            <RemoveIcon />
                                                        </Button>
                                                    </div>
                                                }
                                            </div>
                                            <div className="md:flex md:space-x-5 items-center">
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`assistanceSourceName${i}`} className="font-semibold text-gray-500">Source Name</label>
                                                    <Input
                                                        type="text"
                                                        id={`assistanceSourceName${i}`}
                                                        name="sourceName"
                                                        value={assistanceReceived.sourceName}
                                                        onChange={updateAssistance(i)}
                                                        hasError={errors[`assistanceSourceName${i}`]}
                                                        disabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`assistanceSourceName${i}`]}</p>
                                                </div>
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`assistanceSourceType${i}`} className="font-semibold text-gray-500">Source Type</label>
                                                    <SourceTypeDropdown
                                                        isMulti={false}
                                                        id={`assistanceSourceType${i}`}
                                                        name="sourceType"
                                                        value={assistanceReceived.sourceType}
                                                        onChange={updateAssistance(i, 'sourceType')}
                                                        hasError={errors[`assistanceSourceType${i}`]}
                                                        isClearable={false}
                                                        withOthers={false}
                                                        isLoading={isLoading}
                                                        isDisabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`assistanceSourceType${i}`]}</p>
                                                </div>
                                                {
                                                    (assistance.length > 0 && !viewOnly)
                                                    && <div className="flex justify-end opacity-0">
                                                        <Button
                                                            className="text-xs text-red-700 hover:text-red-500 bg-transparent shadow-none justify-center mb-2 h-10 uppercase pt-10 px-0"
                                                            onClick={() => {
                                                                setAssistance(assistance.filter((x, index) => index !== i && x))
                                                            }}
                                                            title="Remove Assistance"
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
                            <div className="font-semibold text-gray-700 uppercase">Secured By ({personsInvolved.length})</div>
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
