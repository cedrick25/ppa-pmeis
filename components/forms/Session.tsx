import axios from 'axios';
import { useState, useEffect } from 'react';
import { useMutation, useQuery } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import TextArea from '../../components/partials/TextArea';
import Button from '../../components/partials/Button';
import RemarksDropdown from '../../components/partials/RemarksDropdown';
import RegionDropdown from '../../components/partials/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/FieldOfficeDropdown';
import PhaseDropdown from '../../components/partials/PhaseDropdown';
import SessionActivityDropdown from '../../components/partials/SessionActivityDropdown';
import TreatmentCategoryDropdown from '../../components/partials/TreatmentCategoryDropdown';
import VenueDropdown from '../../components/partials/VenueDropdown';
import PeriodDropdown from '../../components/partials/PeriodDropdown';
import SessionTypeDropdown from '../../components/partials/SessionTypeDropdown';
import ClientDropdown from '../../components/partials/ClientDropdown';
import PersonnelDropdown from '../../components/partials/PersonnelDropdown';
import VolunteerDropdown from '../../components/partials/VolunteerDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';

export default function Session({ id = null }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');
    const { value: phase, setValue: setPhase } = useInput('');
    const { value: batch, setValue: setBatch, bind: bindBatch, reset: resetBatch } = useInput('');
    const { value: sessionActivity, setValue: setSessionActivity } = useInput('');
    const { value: treatmentCategory, setValue: setTreatmentCategory } = useInput('');
    const { value: venue, setValue: setVenue } = useInput('');
    const { value: date, setValue: setDate, bind: bindDate, reset: resetDate } = useInput('');
    const { value: period, setValue: setPeriod } = useInput('');
    const { value: fsgParticipants, setValue: setFsgParticipants, bind: bindFsgParticipants, reset: resetFsgParticipants } = useInput('');
    const { value: sessionType, setValue: setSessionType } = useInput('');
    const { value: remarks, setValue: setRemarks } = useInput('');
    const { value: treesPlanted, setValue: setTreesPlanted, bind: bindTreesPlanted, reset: resetTreesPlanted } = useInput('');
    const { value: probationers, setValue: setProbationers } = useInput('');
    const { value: parolees, setValue: setParolees } = useInput('');
    const { value: pardonees, setValue: setPardonees } = useInput('');
    const { value: jicl, setValue: setJicl } = useInput('');
    const { value: ftmdo, setValue: setFtmdo } = useInput('');
    const { value: petitioners, setValue: setPetitioners } = useInput('');
    const { value: terminatedClients, setValue: setTerminatedClients } = useInput('');
    const { value: resourcePersons, setValue: setResourcePersons } = useInput('');
    const { value: facilitators, setValue: setFacilitators } = useInput('');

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

    const {
        isLoading,
    } = useQuery('session', () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session/by/id/${id}`), {
        enabled: !!id,
        // retry: false,
        onSuccess: response => {
            const {
                remarks_id, 
                region_id, 
                field_office_id, 
                phase_id, 
                batch, 
                session_activity_id, 
                treatment_category_id, 
                date,
                venue_id, 
                period, 
                fsg, 
                li_lo, 
                client_session,
                resource_facilitator,
                trees_planted,
            } = response.data.data;

            window.scrollTo(0, 0);
            setRemarks(remarks_id);
            setTreesPlanted(trees_planted)
            setRegion(region_id);
            setFieldOffice(field_office_id);
            setPhase(phase_id);
            setBatch(batch);
            setSessionActivity(session_activity_id);
            setTreatmentCategory(treatment_category_id);
            setVenue(venue_id);
            setDate(date);
            setPeriod(period);
            setFsgParticipants(fsg);
            setSessionType(li_lo);
            setProbationers(client_session?.PS);
            setParolees(client_session?.PR);
            setPardonees(client_session?.PD);
            setJicl(client_session?.JICL);
            setFtmdo(client_session?.FTMDO);
            setPetitioners(client_session?.PET);
            setTerminatedClients(client_session?.TERM);
            setResourcePersons(resource_facilitator.PPO);
            setFacilitators(resource_facilitator.VPA);
        },
        onError: () => router.push('/forms'),
    });

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session/create-with-clients-and-facilitators`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Session has been Created.');

                setRegion(null);
                setFieldOffice(null);
                setPhase(null);
                resetBatch();
                setSessionActivity(null);
                setTreatmentCategory(null);
                setVenue(null);
                resetDate();
                setPeriod(null);
                resetFsgParticipants();
                setSessionType(null);
                setRemarks(null);
                resetTreesPlanted();
                setProbationers(null);
                setParolees(null);
                setPardonees(null);
                setJicl(null);
                setFtmdo(null);
                setPetitioners(null);
                setTerminatedClients(null);
                setResourcePersons(null);
                setFacilitators(null);
            } else {
                setStatus('Error');

                if (res.data.errors.app) {
                    setMessage(res.data.errors.app);
                } else {
                    setErrors(res.data.errors);
                }
            }
        },
        // onError: error => {
        //     const { errors, message } = error.response.data;

        //     setStatus('Error');
        //     setMessage(errors
        //         ? Object.values(errors)
        //         : [message]
        //     );
        // },
    });

    const updateRow = useMutation(({id, ...payload} = data) => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session/update-with-client-facilitators/${id}`, payload), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Session has been Updated.');
            } else {
                setStatus('Error');

                if (res.data.errors.app) {
                    setMessage(res.data.errors.app)
                } else {
                    setErrors(res.data.errors)
                }
            }
        },
        // onError: error => {
        //     const { errors, message } = error.response.data;

        //     setStatus('Error');
        //     setMessage(errors
        //         ? Object.values(errors)
        //         : [message]
        //     );
        // },
    });

    const onFormSubmit = e => {
        e.preventDefault();

        const fields = {
            fieldOfficeId: fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
            phaseId: phase && (typeof phase === 'object' ? phase.value : phase),
            batch,
            sessionActivityId: sessionActivity && (typeof sessionActivity === 'object' ? sessionActivity.value : sessionActivity),
            treatmentCategoryId: treatmentCategory && (typeof treatmentCategory === 'object' ? treatmentCategory.value : treatmentCategory),
            date,
            venueId: venue && (typeof venue === 'object' ? venue.value : venue),
            period: period && (typeof period === 'object' ? period.value : period),
            fsg: fsgParticipants,
            liLo: sessionType && (typeof sessionType === 'object' ? sessionType.value : sessionType),
            remarksId: remarks && (typeof remarks === 'object' ? remarks.value : remarks),
            treesPlanted: treesPlanted || 0,
            clientSession: {
                PS: probationers && (typeof probationers === 'object' ? probationers.map(x => parseInt(typeof x === 'object' ? x.value : x)) : probationers) || [],
                PR: parolees && (typeof parolees === 'object' ? parolees.map(x => parseInt(typeof x === 'object' ? x.value : x)) : parolees) || [],
                PD: pardonees && (typeof pardonees === 'object' ? pardonees.map(x => parseInt(typeof x === 'object' ? x.value : x)) : pardonees) || [],
                JICL: jicl && (typeof jicl === 'object' ? jicl.map(x => parseInt(typeof x === 'object' ? x.value : x)) : jicl) || [],
                FTMDO: ftmdo && (typeof ftmdo === 'object' ? ftmdo.map(x => parseInt(typeof x === 'object' ? x.value : x)) : ftmdo) || [],
                Pet: petitioners && (typeof petitioners === 'object' ? petitioners.map(x => parseInt(typeof x === 'object' ? x.value : x)) : petitioners) || [],
                Term: terminatedClients && (typeof terminatedClients === 'object' ? terminatedClients.map(x => parseInt(typeof x === 'object' ? x.value : x)) : terminatedClients) || [],
            },
            resourceFacilitator: {
                VPA: resourcePersons && (typeof resourcePersons === 'object' ? resourcePersons.map(x => parseInt(typeof x === 'object' ? x.value : x)) : resourcePersons) || [],
                PPO: facilitators && (typeof facilitators === 'object' ? facilitators.map(x => parseInt(typeof x === 'object' ? x.value : x)) : facilitators) || [],
            },
            role: 'Facilitator',
            createdBy: 1
        };

        const validationConfig = [
            ['region', region, 'required', 'Region'],
            ['fieldOffice', fields.fieldOfficeId, 'required', 'Field Office'],
            ['phase', fields.phaseId, 'required', 'Phase'],
            ['batch', fields.batch, 'required', 'Batch'],
            ['sessionActivity', fields.sessionActivityId, 'required', 'Session / Activity Title'],
            ['treatmentCategory', fields.treatmentCategoryId, 'required', 'Treatment Category'],
            ['venue', fields.venueId, 'required', 'Venue'],
            ['date', fields.date, 'required', 'Date'],
            ['period', fields.period, 'required', 'Period'],
            ['fsgParticipants', fields.fsg, 'required', 'No. of FSG Participants'],
            ['sessionType', fields.liLo, 'required', 'Session'],
            ['remarks', fields.remarksId, 'Remarks'],
            ['treesPlanted', fields.treesPlanted, 'Trees Planted'],
            ['probationers', fields.clientSession.PS, null, 'Probationers'],
            ['parolees', fields.clientSession.PR, null, 'Parolees'],
            ['pardonees', fields.clientSession.PD, null, 'Pardonees'],
            ['jicl', fields.clientSession.JICL, null, 'Juveniles in Conflict with the Law (JICL)'],
            ['ftmdo', fields.clientSession.FTMDO, null, 'First-Time Minor Drug Offenders on Suspended Sentence (FTMDO/SS)'],
            ['petitioners', fields.clientSession.Pet, null, 'Petitioners'],
            ['terminatedClients', fields.clientSession.Term, null, 'Terminated Clients'],
            ['resourcePersons', fields.resourceFacilitator.VPA, null, 'Resource Person/s'],
            ['facilitators', fields.resourceFacilitator.PPO, null, 'Facilitator/s'],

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
                    {/* <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="quarter" className="font-semibold text-gray-500">Quarter</label>
                        <QuarterDropdown
                            id="quarter"
                            value={quarter}
                            onChange={setQuarter}
                            hasError={errors.quarter}
                            isLoading={isLoading}
                        />
                        <p className="form-error-message">{errors.quarter}</p>
                    </div> */}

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
                                isLoading={isLoading}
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
                                isLoading={isLoading}
                            />
                            <p className="form-error-message">{errors.fieldOffice}</p>
                        </div>
                    }
                    
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="phase" className="font-semibold text-gray-500">Phase</label>
                        <PhaseDropdown
                            id="phase"
                            value={phase}
                            onChange={setPhase}
                            hasError={errors.phase}
                            isLoading={isLoading}
                        />
                        <p className="form-error-message">{errors.phase}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="batch" className="font-semibold text-gray-500">Batch</label>
                        <Input
                            type="text"
                            id="batch"
                            {...bindBatch}
                            hasError={errors.batch}
                            isLoading={isLoading}
                            required
                        />
                        <p className="form-error-message">{errors.batch}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="session_activity" className="font-semibold text-gray-500">Session / Activity Title</label>
                        <SessionActivityDropdown
                            id="sessionActivity"
                            value={sessionActivity}
                            onChange={setSessionActivity}
                            hasError={errors.sessionActivity}
                            isLoading={isLoading}
                        />
                        <p className="form-error-message">{errors.sessionActivity}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="treatment_category" className="font-semibold text-gray-500">Treatment Category</label>
                        <TreatmentCategoryDropdown
                            id="treatmentCategory"
                            value={treatmentCategory}
                            onChange={setTreatmentCategory}
                            hasError={errors.treatmentCategory}
                            isLoading={isLoading}
                        />
                        <p className="form-error-message">{errors.treatmentCategory}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="venue" className="font-semibold text-gray-500">Venue</label>
                        <VenueDropdown
                            id="venue"
                            value={venue}
                            onChange={setVenue}
                            hasError={errors.venue}
                            isLoading={isLoading}
                        />
                        <p className="form-error-message">{errors.venue}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="session_activity" className="font-semibold text-gray-500">Date</label>
                        <Input
                            type="date"
                            id="date"
                            {...bindDate}
                            hasError={errors.date}
                            isLoading={isLoading}
                            required
                        />
                        <p className="form-error-message">{errors.date}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="period" className="font-semibold text-gray-500">Period</label>
                        <PeriodDropdown
                            id="period"
                            value={period}
                            onChange={setPeriod}
                            hasError={errors.period}
                            isLoading={isLoading}
                        />
                        <p className="form-error-message">{errors.period}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="session_activity" className="font-semibold text-gray-500">No. of <abbr title="Family Support Group">FSG</abbr> Participants</label>
                        <Input
                            type="number"
                            id="fsgParticipants"
                            {...bindFsgParticipants}
                            hasError={errors.fsgParticipants}
                            isLoading={isLoading}
                            required
                        />
                        <p className="form-error-message">{errors.fsgParticipants}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="sessionType" className="font-semibold text-gray-500">Session</label>
                        <SessionTypeDropdown
                            id="sessionType"
                            value={sessionType}
                            onChange={setSessionType}
                            hasError={errors.sessionType}
                            isLoading={isLoading}
                        />
                        <p className="form-error-message">{errors.sessionType}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="remarks" className="font-semibold text-gray-500">Remarks</label>
                        <RemarksDropdown
                            id="remarks"
                            value={remarks}
                            onChange={setRemarks}
                            hasError={errors.remarks}
                            isLoading={isLoading}
                        />
                        <p className="form-error-message">{errors.remarks}</p>
                    </div>
                    {
                        (remarks && (remarks == '1' || remarks.value == '1'))
                        &&  <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label htmlFor="trees_planted" className="font-semibold text-gray-500">Trees Planted</label>
                            <Input
                                type="number"
                                id="trees_planted"
                                {...bindTreesPlanted}
                                hasError={errors.treesPlanted}
                                isLoading={isLoading}
                                required
                            />
                            <p className="form-error-message">{errors.treesPlanted}</p>
                        </div>
                    }
                    
                </div>
                <hr className="my-5 text-gray-300"/>
                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="probationers" className="font-semibold text-gray-500">Probationers</label>
                        <ClientDropdown
                            id="probationers"
                            value={probationers}
                            onChange={setProbationers}
                            hasError={errors.probationers}
                            isLoading={isLoading}
                            clientType={1}
                        />
                        <p className="form-error-message">{errors.probationers}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="parolees" className="font-semibold text-gray-500">Parolees</label>
                        <ClientDropdown
                            id="parolees"
                            value={parolees}
                            onChange={setParolees}
                            hasError={errors.parolees}
                            isLoading={isLoading}
                            clientType={2}
                        />
                        <p className="form-error-message">{errors.parolees}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="pardonees" className="font-semibold text-gray-500">Pardonees</label>
                        <ClientDropdown
                            id="pardonees"
                            value={pardonees}
                            onChange={setPardonees}
                            hasError={errors.pardonees}
                            isLoading={isLoading}
                            clientType={3}
                        />
                        <p className="form-error-message">{errors.pardonees}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="jicl" className="font-semibold text-gray-500">Juveniles in Conflict with the Law (JICL)</label>
                        <ClientDropdown
                            id="jicl"
                            value={jicl}
                            onChange={setJicl}
                            hasError={errors.jicl}
                            isLoading={isLoading}
                            clientType={4}
                        />
                        <p className="form-error-message">{errors.jicl}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="ftmdo" className="font-semibold text-gray-500">First-Time Minor Drug Offenders on Suspended Sentence (FTMDO/SS)</label>
                        <ClientDropdown
                            id="ftmdo"
                            value={ftmdo}
                            onChange={setFtmdo}
                            hasError={errors.ftmdo}
                            isLoading={isLoading}
                            clientType={5}
                        />
                        <p className="form-error-message">{errors.ftmdo}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="petitioners" className="font-semibold text-gray-500">Petitioners</label>
                        <ClientDropdown
                            id="petitioners"
                            value={petitioners}
                            onChange={setPetitioners}
                            hasError={errors.petitioners}
                            isLoading={isLoading}
                            clientType={6}
                        />
                        <p className="form-error-message">{errors.petitioners}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="terminatedClients" className="font-semibold text-gray-500">Terminated Clients</label>
                        <ClientDropdown
                            id="terminatedClients"
                            value={terminatedClients}
                            onChange={setTerminatedClients}
                            hasError={errors.terminatedClients}
                            isLoading={isLoading}
                            clientType={7}
                        />
                        <p className="form-error-message">{errors.terminatedClients}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label className="font-semibold text-gray-500">Resource Person/s / Facilitator/s</label>
                        <label htmlFor="resourcePersons" className="font-semibold text-gray-500">VPA</label>
                        <VolunteerDropdown
                            id="resourcePersons"
                            value={resourcePersons}
                            onChange={setResourcePersons}
                            hasError={errors.resourcePersons}
                            isLoading={isLoading}
                        />
                        <p className="form-error-message">{errors.resourcePersons}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="facilitators" className="font-semibold text-gray-500">PPO</label>
                        <PersonnelDropdown
                            id="facilitators"
                            value={facilitators}
                            onChange={setFacilitators}
                            hasError={errors.facilitators}
                            isLoading={isLoading}
                        />
                        <p className="form-error-message">{errors.facilitators}</p>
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
