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
import JailVenueDropdown from '../../components/partials/dropdowns/JailVenueDropdown';
import PersonnelDropdown from '../../components/partials/dropdowns/PersonnelDropdown';
import PersonsInvolvedTypeDropdown from '../../components/partials/dropdowns/PersonsInvolvedTypeDropdown';
import RemoveIcon from '../../components/partials/icons/X';
import VolunteerDropdown from '../partials/dropdowns/VolunteerDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';

export default function JailDecongestion({ id = null, viewOnly = false }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');

    const { value: nameAddress, bind: bindNameAddress, setValue: setNameAddress, reset: resetNameAddress } = useInput('');

    const { value: date, bind: bindDate, setValue: setDate, reset: resetDate } = useInput('');
    const { value: venue, setValue: setVenue } = useInput('');

    const { value: probation, bind: bindProbation, setValue: setProbation, reset: resetProbation } = useInput('');
    const { value: clemency, bind: bindClemency, setValue: setClemency, reset: resetClemency } = useInput('');

    const { value: referralPao, bind: bindReferralPao, setValue: setReferralPao, reset: resetReferralPao } = useInput('');
    const { value: referralProsecution, bind: bindReferralProsecution, setValue: setReferralProsecution, reset: resetReferralProsecution } = useInput('');
    const { value: referralOthers, bind: bindReferralOthers, setValue: setReferralOthers, reset: resetReferralOthers } = useInput('');

    const { value: gcta, bind: bindGcta, setValue: setGcta, reset: resetGcta } = useInput('');
    const { value: recognizance, bind: bindRecognizance, setValue: setRecognizance, reset: resetRecognizance } = useInput('');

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
    } = useQuery(`jail-decongestion`, () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/jail-decogenstion/by/id/${id}`), {
        enabled: !!id,
        // retry: false,
        onSuccess: response => {
            const {
                date,
                name_address,
                jail_venue,
                // jail_office,
                probation,
                clemency,
                referral_pao,
                referral_prosecution,
                referral_others,
                gcta,
                recognizance,
                remarks,
                field_office_id,
                region_id,
                personResponsible,
            } = response.data.data;

            setRegion(region_id);
            setFieldOffice(field_office_id);
            setVenue(jail_venue === 1 ? {
                'label': 'Jail',
                'value': 'JAIL',
            } : {
                'label': 'Office',
                'value': 'OFFICE',
            });
            setNameAddress(name_address);
            setDate(date);
            setProbation(probation);
            setClemency(clemency);
            setReferralPao(referral_pao);
            setReferralProsecution(referral_prosecution);
            setReferralOthers(referral_others);
            setGcta(gcta);
            setRecognizance(recognizance);
            setRemarks(remarks);
            setPersonsInvolved(personResponsible)
        },
        onError: () => router.push('jail-decongestion'),
    });

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const updateRow = useMutation(({ id, ...payload } = data) => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/jail-decogenstion/update/${id}`, payload), {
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

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/jail-decogenstion/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Activity has been Created.');

                setRegion(null);
                setFieldOffice(null);
                setVenue(null);
                resetNameAddress();
                resetDate();
                resetProbation();
                resetClemency();
                resetReferralPao();
                resetReferralProsecution();
                resetReferralOthers();
                resetGcta();
                resetRecognizance();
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

            date,
            nameAddress,
            jailVenue: venue && (typeof venue === 'object' ? venue.value === 'JAIL' : venue === 'JAIL'),
            jailOffice: venue && (typeof venue === 'object' ? venue.value === 'OFFICE' : venue === 'OFFICE'),

            probation,
            clemency,

            referralPao,
            referralProsecution,
            referralOthers,

            gcta,
            recognizance,

            remarks,
            personResponsible: personsInvolved,
        };

        const validationConfig = [
            ['region', region, 'required'],
            ['fieldOfficeId', fields.fieldOfficeId, 'required'],

            ['date', date, 'required'],
            // ['nameAddress', nameAddress, 'required'],
            ['venue', venue, 'required'],
            ['probation', probation, 'required'],
            ['clemency', clemency, 'required'],
            ['referralPao', referralPao, 'required'],
            ['referralProsecution', referralProsecution, 'required'],
            ['referralOthers', referralOthers, 'required'],
            ['gcta', gcta, 'required'],
            ['recognizance', recognizance, 'required'],
            ['remarks', remarks, 'required'],
        ];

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
                                hasError={errors.fieldOfficeId}
                                isDisabled={!region || viewOnly}
                            />
                            <p className="form-error-message">{errors.fieldOfficeId}</p>
                        </div>
                    }
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="nameAddress" className="font-semibold text-gray-500">Name and Address</label>
                        <Input
                            type="text"
                            id="nameAddress"
                            {...bindNameAddress}
                            hasError={errors.nameAddress}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.nameAddress}</p>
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
                        <JailVenueDropdown
                            id="venue"
                            value={venue}
                            onChange={e => {
                                setVenue(e);
                            }}
                            hasError={errors.venue}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.venue}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5 items-end">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="probation" className="font-semibold text-gray-500">No. of Probation Intake Interviews</label>
                        <Input
                            type="number"
                            id="probation"
                            {...bindProbation}
                            hasError={errors.probation}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.probation}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="clemency" className="font-semibold text-gray-500">No. of Pre-Parole Executive Clemency Intake Interviews</label>
                        <Input
                            type="number"
                            id="clemency"
                            {...bindClemency}
                            hasError={errors.clemency}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.clemency}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/3 flex flex-col space-y-2 mt-3">
                        <label htmlFor="referralPao" className="font-semibold text-gray-500">PAO Referrals</label>
                        <Input
                            type="number"
                            id="referralPao"
                            {...bindReferralPao}
                            hasError={errors.referralPao}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.referralPao}</p>
                    </div>
                    <div className="w-full md:w-1/3 flex flex-col space-y-2 mt-3">
                        <label htmlFor="referralProsecution" className="font-semibold text-gray-500">Prosecution Referrals</label>
                        <Input
                            type="number"
                            id="referralProsecution"
                            {...bindReferralProsecution}
                            hasError={errors.referralProsecution}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.referralProsecution}</p>
                    </div>
                    <div className="w-full md:w-1/3 flex flex-col space-y-2 mt-3">
                        <label htmlFor="referralOthers" className="font-semibold text-gray-500">Other Referrals</label>
                        <Input
                            type="number"
                            id="referralOthers"
                            {...bindReferralOthers}
                            hasError={errors.referralOthers}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.referralOthers}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="gcta" className="font-semibold text-gray-500">MSEC / GCTA</label>
                        <Input
                            type="number"
                            id="gcta"
                            {...bindGcta}
                            hasError={errors.gcta}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.gcta}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="recognizance" className="font-semibold text-gray-500">Release on Recognizance</label>
                        <Input
                            type="number"
                            id="recognizance"
                            {...bindRecognizance}
                            hasError={errors.recognizance}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.recognizance}</p>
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
                            <div className="font-semibold text-gray-700 uppercase">Person/s Responsible ({personsInvolved.length})</div>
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
