import axios from 'axios';
import { useState, useEffect } from 'react';
import { useMutation, useQuery } from 'react-query';
import { useSession } from 'next-auth/client';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import TextArea from '../../components/partials/TextArea';
import Button from '../../components/partials/Button';
import QuarterDropdown from '../../components/partials/QuarterDropdown';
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
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';

export default function Session({ id = null }) {
    const router = useRouter();
    const [session] = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: quarter, setValue: setQuarter, reset: resetQuarter } = useInput('');
    const { value: region, setValue: setRegion, reset: resetRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice, reset: resetFieldOffice } = useInput('');
    const { value: phase, setValue: setPhase, reset: resetPhase } = useInput('');
    const { value: batch, setValue: setBatch, bind: bindBatch, reset: resetBatch } = useInput('');
    const { value: sessionActivity, setValue: setSessionActivity, reset: resetSessionActivity } = useInput('');
    const { value: treatmentCategory, setValue: setTreatmentCategory, reset: resetTreatmentCategory } = useInput('');
    const { value: venue, setValue: setVenue, reset: resetVenue } = useInput('');
    const { value: date, setValue: setDate, bind: bindDate, reset: resetDate } = useInput('');
    const { value: period, setValue: setPeriod, reset: resetPeriod } = useInput('');
    const { value: fsgParticipants, setValue: setFsgParticipants, bind: bindFsgParticipants, reset: resetFsgParticipants } = useInput('');
    const { value: sessionType, setValue: setSessionType, reset: resetSessionType } = useInput('');
    const { value: remarks, setValue: setRemarks, bind: bindRemarks, reset: resetRemarks } = useInput('');
    const { value: probationers, setValue: setProbationers, reset: resetProbationers } = useInput('');
    const { value: parolees, setValue: setParolees, reset: resetParolees } = useInput('');
    const { value: pardonees, setValue: setPardonees, reset: resetPardonees } = useInput('');
    const { value: jicl, setValue: setJicl, reset: resetJicl } = useInput('');
    const { value: ftmdo, setValue: setFtmdo, reset: resetFtmdo } = useInput('');
    const { value: petitioners, setValue: setPetitioners, reset: resetPetitioners } = useInput('');
    const { value: terminatedClients, setValue: setTerminatedClients, reset: resetTerminatedClients } = useInput('');
    const { value: resourcePersons, setValue: setResourcePersons, reset: resetResourcePersons } = useInput('');
    const { value: facilitators, setValue: setFacilitators, reset: resetFacilitators } = useInput('');

    const {
        isLoading,
    } = useQuery('session', () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session/by/id/${id}`), {
        enabled: !!id,
        // retry: false,
        onSuccess: response => {
            // const {
            //     first_name,
            //     middle_name,
            //     last_name,
            //     suffix,
            //     gender,
            //     date_of_birth,
            //     is_senior_citizen,
            //     is_pwd,
            //     field_office_id,
            //     region_id,
            //     session_type_id,
            //     offense_category,
            //     supervision_start,
            //     supervision_end,
            // } = response.data.data;

            // setFirstName(first_name);
            // setMiddleName(middle_name);
            // setLastName(last_name);
            // setSuffix(suffix);
            // setDateOfBirth(date_of_birth);
            // setGender(gender);
            // setSessionType(session_type_id);
            // setOffenseCategory(offense_category);
            // setSupervisionStart(supervision_start);
            // setSupervisionEnd(supervision_end);
            // setRegion(region_id);
            // setFieldOffice(field_office_id);
            // setSeniorCitizen(!!parseInt(is_senior_citizen));
            // setPwd(!!parseInt(is_pwd));
        },
        onError: () => router.push('/sessions'),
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

                resetQuarter();
                resetRegion();
                resetFieldOffice();
                resetPhase();
                resetBatch();
                resetSessionActivity();
                resetTreatmentCategory();
                resetVenue();
                resetDate();
                resetPeriod();
                resetFsgParticipants();
                resetSessionType();
                resetRemarks();
                resetProbationers();
                resetParolees();
                resetPardonees();
                resetJicl();
                resetFtmdo();
                resetPetitioners();
                resetTerminatedClients();
                resetResourcePersons();
                resetFacilitators();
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

    const updateRow = useMutation(({id, ...payload} = data) => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session/update/${id}`, payload), {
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
            quarterId: quarter && (typeof quarter === 'object' ? quarter.value : quarter),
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
            remarks,
            clientSession: {
                PS: probationers && (typeof probationers === 'object' ? probationers.map(x => parseInt(x.value)) : probationers),
                PR: parolees && (typeof parolees === 'object' ? parolees.map(x => parseInt(x.value)) : parolees),
                PD: pardonees && (typeof pardonees === 'object' ? pardonees.map(x => parseInt(x.value)) : pardonees),
                JICL: jicl && (typeof jicl === 'object' ? jicl.map(x => parseInt(x.value)) : jicl),
                FTMDO: ftmdo && (typeof ftmdo === 'object' ? ftmdo.map(x => parseInt(x.value)) : ftmdo),
                Pet: petitioners && (typeof petitioners === 'object' ? petitioners.map(x => parseInt(x.value)) : petitioners),
                Term: terminatedClients && (typeof terminatedClients === 'object' ? terminatedClients.map(x => parseInt(x.value)) : terminatedClients),
            },
            resourceFacilitator: {
                VPA: resourcePersons && (typeof resourcePersons === 'object' ? resourcePersons.map(x => parseInt(x.value)) : resourcePersons),
                PPO: facilitators && (typeof facilitators === 'object' ? facilitators.map(x => parseInt(x.value)) : facilitators),
            },
            createdBy: 1
        };

        console.log(fields);

        const validationConfig = [
            ['quarter', fields.quarterId, 'required', 'Quarter'],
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
            ['remarks', fields.remarks, 'required', 'Remarks'],
            ['probationers', fields.clientSession.PS, 'required', 'Probationers'],
            ['parolees', fields.clientSession.PR, 'required', 'Parolees'],
            ['pardonees', fields.clientSession.PD, 'required', 'Pardonees'],
            ['jicl', fields.clientSession.JICL, 'required', 'Juveniles in Conflict with the Law (JICL)'],
            ['ftmdo', fields.clientSession.FTMDO, 'required', 'First-Time Minor Drug Offenders on Suspended Sentence (FTMDO/SS)'],
            ['petitioners', fields.clientSession.Pet, 'required', 'Petitioners'],
            ['terminatedClients', fields.clientSession.Term, 'required', 'Terminated Clients'],
            ['resourcePersons', fields.resourceFacilitator.VPA, 'required', 'Resource Person/s'],
            ['facilitators', fields.resourceFacilitator.PPO, 'required', 'Facilitator/s'],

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
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="quarter" className="font-semibold text-gray-500">Quarter</label>
                        <QuarterDropdown
                            id="quarter"
                            value={quarter}
                            onChange={setQuarter}
                            hasError={errors.quarter}
                            isLoading={isLoading}
                        />
                        <p className="form-error-message">{errors.quarter}</p>
                    </div>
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
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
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
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="remarks" className="font-semibold text-gray-500">Remarks</label>
                        <TextArea
                            id="remarks"
                            {...bindRemarks}
                            hasError={errors.remarks}
                            isLoading={isLoading}
                            rows="30"
                            required
                        >
                        </TextArea>
                        <p className="form-error-message">{errors.remarks}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="probationers" className="font-semibold text-gray-500">Probationers</label>
                        <ClientDropdown
                            id="probationers"
                            value={probationers}
                            onChange={setProbationers}
                            hasError={errors.probationers}
                            isLoading={isLoading}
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
                        />
                        <p className="form-error-message">{errors.terminatedClients}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="resourcePersons" className="font-semibold text-gray-500">Resource Person/s</label>
                        <PersonnelDropdown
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
                        <label htmlFor="facilitators" className="font-semibold text-gray-500">Facilitator/s</label>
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
