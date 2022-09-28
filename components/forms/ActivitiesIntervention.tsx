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
import RJOutcomeDropdown from '../../components/partials/dropdowns/RJOutcomeDropdown';
import ClientDropdown from '../../components/partials/dropdowns/ClientDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';
import VolunteerDropdown from '../partials/dropdowns/VolunteerDropdown';

export default function ProcessesConducted({ id = null }) {
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: year, setValue: setYear } = useInput('');
    const { value: quarter, setValue: setQuarter } = useInput('');
    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');
    const { value: client, setValue: setClient } = useInput('');
    const { value: volunteers, setValue: setVolunteers } = useInput('');
    const { value: offense, setValue: setOffense } = useInput('');
    const { value: venueDate, bind: bindVenueDate, reset: resetVenueDate } = useInput('');
    const { value: venue, setValue: setVenue } = useInput('');
    const { value: victims, bind: bindVictims, reset: resetVictims } = useInput('');
    const { value: rjpId, setValue: setRjpId } = useInput('');
    const { value: rjoId, setValue: setRjoId } = useInput('');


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

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/rj/related-activities/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Activity has been Created.');

                setClient(null);
                setYear(null);
                setQuarter(null);
                setRegion(null);
                setFieldOffice(null);
                setOffense(null);
                setVenue(null);
                setRjoId(null);
                setRjpId(null);
                resetVictims();
                resetVenueDate();
                setVolunteers(null)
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
            quarterId: quarter && (typeof quarter === 'object' ? quarter.value : quarter),
            fieldOfficeId: fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
            offenseId: offense && (typeof offense === 'object' ? offense.value : offense),

            venueDate,
            venueId: venue && (typeof venue === 'object' ? venue.value : venue),
            victims,

            clientId: client && (typeof client === 'object' ? client.value : client),
            rjpId: rjpId && (typeof rjpId === 'object' ? rjpId.value : rjpId),
            rjoId: rjoId && (typeof rjoId === 'object' ? rjoId.value : rjoId),
            rjGroup: 'ACTIVE_SUPERVISION',

            volunteersId: volunteers ? volunteers.map(c => c.value) : [],
        };

        const validationConfig = [
            ['region', region, 'required'],
            ['clientId', fields.clientId, 'required'],
            ['year', year, 'required'],
            ['quarterId', fields.quarterId, 'required'],
            ['fieldOfficeId', fields.fieldOfficeId, 'required'],
            ['offenseId', fields.offenseId, 'required'],
            ['venueId', fields.venueId, 'required'],
            ['victims', fields.victims, 'required'],
            ['rjpId', fields.rjpId, 'required'],
            ['rjoId', fields.rjoId, 'required'],
            ['rjGroup', fields.rjGroup, 'required'],
            ['venueDate', fields.venueDate, 'required'],
            ['volunteers', fields.volunteersId, 'required'],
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
                        <label htmlFor="year" className="font-semibold text-gray-500">Year</label>
                        <YearDropdown
                            id="year"
                            value={year}
                            onChange={e => {
                                setYear(e);
                                setQuarter(null);
                            }}
                            hasError={errors.year}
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
                            isDisabled={!year}
                        />
                        <p className="form-error-message">{errors.quarter}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="client" className="font-semibold text-gray-500">Client</label>
                        <ClientDropdown
                            isMulti={false}
                            id="client"
                            value={client}
                            onChange={setClient}
                            hasError={errors.client}
                        />
                        <p className="form-error-message">{errors.client}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="offense" className="font-semibold text-gray-500">Offense</label>
                        <OffenseDropdown
                            id="offense"
                            value={offense}
                            onChange={setOffense}
                            hasError={errors.offense}
                        />
                        <p className="form-error-message">{errors.offense}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="venueDate" className="font-semibold text-gray-500"> Date</label>
                        <Input
                            type="date"
                            id="venueDate"
                            {...bindVenueDate}
                            hasError={errors.venueDate}
                            required
                        />
                        <p className="form-error-message">{errors.venueDate}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="venue" className="font-semibold text-gray-500">Venue</label>
                        <VenueDropdown
                            id="venue"
                            value={venue}
                            onChange={setVenue}
                            hasError={errors.venue}
                        />
                        <p className="form-error-message">{errors.venue}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="victims" className="font-semibold text-gray-500">Victims</label>
                        <Input
                            type="text"
                            id="victims"
                            {...bindVictims}
                            hasError={errors.victims}
                            required
                        />
                        <p className="form-error-message">{errors.victims}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="rjpId" className="font-semibold text-gray-500">RJ Process Type</label>
                        <RJProcessDropdown
                            id="rjpId"
                            value={rjpId}
                            onChange={setRjpId}
                            hasError={errors.rjpId}
                        />
                        <p className="form-error-message">{errors.rjpId}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="rjoId" className="font-semibold text-gray-500">RJ Outcome</label>
                        <RJOutcomeDropdown
                            id="rjoId"
                            value={rjoId}
                            onChange={setRjoId}
                            hasError={errors.rjoId}
                        />
                        <p className="form-error-message">{errors.rjoId}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="volunteers" className="font-semibold text-gray-500">Persons Involved</label>
                        <VolunteerDropdown
                            isMulti={true}
                            id="volunteers"
                            value={volunteers}
                            onChange={setVolunteers}
                            hasError={errors.volunteers}
                        />
                        <p className="form-error-message">{errors.volunteers}</p>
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
