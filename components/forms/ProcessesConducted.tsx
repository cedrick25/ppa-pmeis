import axios from 'axios';
import { useState, useEffect } from 'react';
import { useMutation, useQuery } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import Button from '../../components/partials/Button';
import YearDropdown from '../../components/partials/dropdowns/YearDropdown';
import QuarterDropdown from '../../components/partials/dropdowns/QuarterDropdown';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown';
import VenueDropdown from '../../components/partials/dropdowns/VenueDropdown';
import OffenseDropdown from '../../components/partials/dropdowns/OffenseDropdown';
import RJProcessDropdown from '../../components/partials/dropdowns/RJProcessDropdown';
import RJStatusDropdown from '../../components/partials/dropdowns/RJStatusDropdown';
import RJOutcomeDropdown from '../../components/partials/dropdowns/RJOutcomeDropdown';
import ClientDropdown from '../../components/partials/dropdowns/ClientDropdown';
import VolunteerDropdown from '../../components/partials/dropdowns/VolunteerDropdown';
import PersonnelDropdown from '../../components/partials/dropdowns/PersonnelDropdown';
import PersonsInvolvedTypeDropdown from '../../components/partials/dropdowns/PersonsInvolvedTypeDropdown';
import RemoveIcon from '../../components/partials/icons/X';
import GroupDropdown from '../../components/partials/dropdowns/GroupDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';

export default function ProcessesConducted({ id = null, viewOnly = false }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: year, setValue: setYear } = useInput('');
    const { value: quarter, setValue: setQuarter } = useInput('');
    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');

    const { value: group, setValue: setGroup } = useInput('');
    const { value: clients, setValue: setClients } = useInput('');
    const { value: offense, setValue: setOffense } = useInput('');
    const { value: peDate, bind: bindPeDate, setValue: setPeDate, reset: resetPeDate } = useInput('');
    const { value: peVenue, setValue: setPeVenue } = useInput('');
    const { value: peActivity, bind: bindPeActivity, setValue: setPeActivity, reset: resetPeActivity } = useInput('');

    const { value: rjpDate, bind: bindRjpDate, setValue: setRjpDate, reset: resetRjpDate } = useInput('');
    const { value: rjpVenue, setValue: setRjpVenue, } = useInput('');
    const { value: rjpId, setValue: setRjpId } = useInput('');
    const { value: planner, setValue: setPlanner } = useInput('');
    const { value: rjpsId, setValue: setRjpsId } = useInput('');
    const { value: rjoId, setValue: setRjoId } = useInput('');

    // const MAX_PERSONS = 50;
    const personInvolved = {
        type: {
            label: 'PPO (Parole Probation Officer)',
            value: 'PPO'
        },
        id: null,
        othersName: null,
        // role: '',
    };
    const [personsInvolved, setPersonsInvolved] = useState([personInvolved]);

    const updatePersonInvolvedField = (index, fieldName = null) => e => {
        const updatedPersonsInvolved = [...personsInvolved];
        const field = e?.target?.name || fieldName;

        if (field) {
            updatedPersonsInvolved[index][field] = e?.target?.name ? e?.target.value : e;

            // console.log(e)
            // console.log(field)
            // console.log(updatedPersonsInvolved[index][field])
            // console.log(updatedPersonsInvolved)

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
    } = useQuery('process-conducted', () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/rj/conduct-process/by/id/${id}`), {
        enabled: !!id,
        // retry: false,
        onSuccess: response => {
            const {
                year,
                regionId,
                clients,
                quarterId,
                fieldOfficeId,
                offenseId,
                peDate,
                peVenueId,
                peActivity,
                rjpDate,
                rjpId,
                rjpVenueId,
                rjpsId,
                rjoId,
                rjGroup,
                plannerId,
                personsInvolved,
            } = response.data.data;

            setClients(clients.map(client => ({
                label: `${client.last_name}, ${client.first_name}`,
                value: client.client_id,
            })))
            setGroup(rjGroup);
            setQuarter(quarterId);
            setYear(year);
            setRegion(regionId);
            setFieldOffice(fieldOfficeId);
            setOffense(offenseId);
            setPeVenue(peVenueId);
            setRjpVenue(rjpVenueId);
            setPlanner(plannerId);
            setRjoId(rjoId);
            setRjpsId(rjpsId);
            setRjpId(rjpId);
            setPeActivity(peActivity);
            setPeDate(peDate);
            setRjpDate(rjpDate);
            setPersonsInvolved([personInvolved]);
            setPersonsInvolved(personsInvolved[[Object.keys(personsInvolved)[0]]]
                ? personsInvolved[[Object.keys(personsInvolved)[0]]].map(a => ({
                    ...a,
                }))
                : [personsInvolved[[Object.keys(personsInvolved)[0]]]])
        },
        onError: () => router.push('/processes-conducted'),
    });

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/rj/conduct-process/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Process has been Created.');

                setClients(null);
                setGroup(null);
                setQuarter(null);
                setYear(null);
                setRegion(null);
                setFieldOffice(null);
                setOffense(null);
                setPeVenue(null);
                setRjpVenue(null);
                setPlanner(null);
                setRjoId(null);
                setRjpsId(null);
                setRjpId(null);
                resetPeActivity();
                resetPeDate();
                resetRjpDate();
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

    const updateRow = useMutation(({ id, ...payload } = data) => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/rj/conduct-process/update/${id}`, payload), {
        onSuccess: res => {
            document?.getElementById('mainContainer')?.scrollTo(0, 0);

            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Process has been updated.');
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

    const onFormSubmit = e => {
        e.preventDefault();

        const fields = {
            // clientId: client && (typeof client === 'object' ? client.value : client),
            clientIds: clients ? clients.map(c => c.value) : [],
            quarterId: quarter && (typeof quarter === 'object' ? quarter.value : quarter),
            fieldOfficeId: fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
            offenseId: offense && (typeof offense === 'object' ? offense.value : offense),
            peVenueId: peVenue && (typeof peVenue === 'object' ? peVenue.value : peVenue),
            peActivity,
            rjpId: rjpId && (typeof rjpId === 'object' ? rjpId.value : rjpId),
            rjpVenueId: rjpVenue && (typeof rjpVenue === 'object' ? rjpVenue.value : rjpVenue),
            rjpsId: rjpsId && (typeof rjpsId === 'object' ? rjpsId.value : rjpsId),
            rjoId: rjoId && (typeof rjoId === 'object' ? rjoId.value : rjoId),
            rjGroup: group && (typeof group === 'object' ? group.value : group),
            plannerId: planner && (typeof planner === 'object' ? planner.value : planner),
            peDate,
            rjpDate,
            personsInvolved,
            createdBy: session?.userId
        };

        const validationConfig = [
            ['year', year, 'required'],
            ['quarterId', fields.quarterId, 'required'],
            ['region', region, 'required'],
            // ['clientId', fields.clientId, 'required'],
            ['clients', fields.clientIds, 'required'],
            ['rjGroup', fields.rjGroup, 'required'],
            ['fieldOffice', fields.fieldOfficeId, 'required'],
            ['offenseId', fields.offenseId, 'required'],
            ['peVenueId', fields.peVenueId, 'required'],
            ['peActivity', fields.peActivity, 'required'],
            ['rjpId', fields.rjpId, 'required'],
            ['rjpVenueId', fields.rjpVenueId, 'required'],
            ['rjpsId', fields.rjpsId, 'required'],
            ['rjoId', fields.rjoId, 'required'],
            ['rjGroup', fields.rjGroup, 'required'],
            ['plannerId', fields.plannerId, 'required'],
            ['peDate', fields.peDate, 'required'],
            ['rjpDate', fields.rjpDate, 'required'],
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

        console.log(fields)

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
                                hasError={errors.fieldOffice}
                                isDisabled={!region || viewOnly}
                            />
                            <p className="form-error-message">{errors.fieldOffice}</p>
                        </div>
                    }
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="year" className="font-semibold text-gray-500">Year</label>
                        <YearDropdown
                            id="year"
                            value={year}
                            onChange={e => {
                                setYear(e);
                                setQuarter(null);
                            }}
                            hasError={errors.year}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.year}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="quarter" className="font-semibold text-gray-500">Quarter</label>
                        <QuarterDropdown
                            id="quarter"
                            year={year}
                            value={quarter}
                            onChange={setQuarter}
                            hasError={errors.quarter}
                            isDisabled={!year || viewOnly}
                        />
                        <p className="form-error-message">{errors.quarter}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="client" className="font-semibold text-gray-500">Clients</label>
                        <ClientDropdown
                            isMulti={true}
                            id="clients"
                            value={clients}
                            onChange={setClients}
                            hasError={errors.clients}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.clients}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="offense" className="font-semibold text-gray-500">Offense</label>
                        <OffenseDropdown
                            id="offense"
                            value={offense}
                            onChange={setOffense}
                            hasError={errors.offense}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.offense}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="peDate" className="font-semibold text-gray-500">Pre-encounter Date</label>
                        <Input
                            type="date"
                            id="peDate"
                            {...bindPeDate}
                            hasError={errors.peDate}
                            required
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.peDate}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="peVenue" className="font-semibold text-gray-500">Pre-encounter Venue</label>
                        <VenueDropdown
                            id="peVenue"
                            value={peVenue}
                            onChange={setPeVenue}
                            hasError={errors.peVenue}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.peVenue}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="peActivity" className="font-semibold text-gray-500">Pre-encounter Activity</label>
                        <Input
                            type="text"
                            id="peActivity"
                            {...bindPeActivity}
                            hasError={errors.peActivity}
                            required
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.peActivity}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="rjpDate" className="font-semibold text-gray-500">RJ Process Date</label>
                        <Input
                            type="date"
                            id="rjpDate"
                            {...bindRjpDate}
                            hasError={errors.rjpDate}
                            required
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.rjpDate}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="rjpVenue" className="font-semibold text-gray-500">RJ Process Venue</label>
                        <VenueDropdown
                            id="rjpVenue"
                            value={rjpVenue}
                            onChange={setRjpVenue}
                            hasError={errors.rjpVenue}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.rjpVenue}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="group" className="font-semibold text-gray-500">Group</label>
                        <GroupDropdown
                            id="group"
                            value={group}
                            onChange={setGroup}
                            hasError={errors.group}
                            required
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.group}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="rjpId" className="font-semibold text-gray-500">Activities/Interventions</label>
                        <RJProcessDropdown
                            id="rjpId"
                            value={rjpId}
                            onChange={setRjpId}
                            hasError={errors.rjpId}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.rjpId}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="planner" className="font-semibold text-gray-500">Planner</label>
                        <PersonnelDropdown
                            isMulti={false}
                            id="planner"
                            value={planner}
                            onChange={setPlanner}
                            hasError={errors.planner}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.planner}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="rjpsId" className="font-semibold text-gray-500">RJ Status</label>
                        <RJStatusDropdown
                            id="rjpsId"
                            value={rjpsId}
                            onChange={setRjpsId}
                            hasError={errors.rjpsId}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.rjpsId}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="rjoId" className="font-semibold text-gray-500">RJ Outcome</label>
                        <RJOutcomeDropdown
                            id="rjoId"
                            value={rjoId}
                            onChange={setRjoId}
                            hasError={errors.rjoId}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.rjoId}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5 mt-8">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <div className="flex justify-between items-center pb-3">
                            <div className="font-semibold text-gray-700 uppercase">Person/s Involved ({personsInvolved.length})</div>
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
                                                            isDisabled={viewOnly}
                                                        />
                                                    }
                                                    {
                                                        type === 'others'
                                                        && <Input
                                                            type="text"
                                                            id={`personId${i}`}
                                                            name="othersName"
                                                            value={personInvolved.othersName}
                                                            onChange={updatePersonInvolvedField(i, 'othersName')}
                                                            hasError={errors[`personId${i}`]}
                                                            disabled={viewOnly}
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
