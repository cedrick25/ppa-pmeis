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
import JailVenueDropdown from '../../components/partials/JailVenueDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';

export default function JailDecongestion({ id = null }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');
    
    const { value: nameAddress, bind: bindNameAddress, reset: resetNameAddress } = useInput('');

    const { value: date, bind: bindDate, reset: resetDate } = useInput('');
    const { value: venue, setValue: setVenue } = useInput('');
    
    const { value: probation, bind: bindProbation, reset: resetProbation } = useInput('');
    const { value: clemency, bind: bindClemency, reset: resetClemency } = useInput('');

    const { value: referralPao, bind: bindReferralPao, reset: resetReferralPao } = useInput('');
    const { value: referralProsecution, bind: bindReferralProsecution, reset: resetReferralProsecution } = useInput('');
    const { value: referralOthers, bind: bindReferralOthers, reset: resetReferralOthers } = useInput('');

    const { value: gcta, bind: bindGcta, reset: resetGcta } = useInput('');
    const { value: recognizance, bind: bindRecognizance, reset: resetRecognizance } = useInput('');

    const { value: personResponsible, bind: bindPersonResponsible, reset: resetPersonResponsible } = useInput('');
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

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/jail-decogenstion/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Record has been Created.');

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
                resetPersonResponsible();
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

            personResponsible, 
            remarks, 
        };

        const validationConfig = [
            ['region', region, 'required'],
            ['fieldOfficeId', fields.fieldOfficeId, 'required'],

            ['date', date, 'required'],
            ['nameAddress', nameAddress, 'required'],
            ['venue', venue, 'required'],
            ['probation', probation, 'required'], 
            ['clemency', clemency, 'required'], 
            ['referralPao', referralPao, 'required'], 
            ['referralProsecution', referralProsecution, 'required'], 
            ['referralOthers', referralOthers, 'required'], 
            ['gcta', gcta, 'required'], 
            ['recognizance', recognizance, 'required'], 
            ['personResponsible', personResponsible, 'required'], 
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
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="nameAddress" className="font-semibold text-gray-500">Name and Address</label>
                        <Input
                            type="text"
                            id="nameAddress"
                            {...bindNameAddress}
                            hasError={errors.nameAddress}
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
                        />
                        <p className="form-error-message">{errors.venue}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="probation" className="font-semibold text-gray-500">No. of Probation Intake Interviews</label>
                        <Input
                            type="number"
                            id="probation"
                            {...bindProbation}
                            hasError={errors.probation}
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
                        />
                        <p className="form-error-message">{errors.recognizance}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="personResponsible" className="font-semibold text-gray-500">Person Responsible</label>
                        <Input
                            type="text"
                            id="personResponsible"
                            {...bindPersonResponsible}
                            hasError={errors.personResponsible}
                        />
                        <p className="form-error-message">{errors.personResponsible}</p>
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
