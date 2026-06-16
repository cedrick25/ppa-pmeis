import axios from 'axios';
import { useState, useEffect } from 'react';
import { useMutation, useQuery } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
3

import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import Button from '../../components/partials/Button';
import YearDropdown from '../../components/partials/dropdowns/YearDropdown';
import QuarterDropdown from '../../components/partials/dropdowns/QuarterDropdown';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown';
import VolunteerDropdown from '../../components/partials/dropdowns/VolunteerDropdown';
import ServicesRenderedDropdown from '../../components/partials/dropdowns/ServicesRenderedDropdown';
import VenueDropdown from '../../components/partials/dropdowns/VenueDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';
import dayjs from 'dayjs'
import RemoveIcon from '../../components/partials/icons/X';

export default function AssociationActivities({ id = null, viewOnly = false }) {
    const { data: session } = useSession();
    const router = useRouter();
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const volunteer = {
        id: null,
        role: '',
        //servicesRendered: null,
        servicesRendered: [],
    };
    const [volunteers, setVolunteers] = useState([volunteer]);

    const updateVolunteerField = (index, fieldName = null) => e => {
        const updatedVolunteers = [...volunteers];
        const field = e?.target?.name || fieldName;

        if (field) {
            updatedVolunteers[index][field] = e.target?.name ? e.target.value : e;
            console.log(updatedVolunteers)
            setVolunteers(updatedVolunteers);
        }
    }

    const { value: year, setValue: setYear } = useInput('');
    const { value: quarter, setValue: setQuarter } = useInput('');
    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');
    // const { value: volunteer, setValue: setVolunteer } = useInput('');
    // const { value: role, bind: bindRole, reset: resetRole, setValue: setRole } = useInput('');
    const { value: servicesRendered, setValue: setServicesRendered } = useInput(1);
    const { value: venueDate, bind: bindVenueDate, reset: resetVenueDate, setValue: setVenueDate } = useInput('');
    const { value: venue, setValue: setVenue } = useInput('');
    const { value: assistanceReceived, bind: bindAssistanceReceived, reset: resetAssistanceReceived, setValue: setAssistanceReceived } = useInput('');
    const { value: communityResourcesTapped, bind: bindResourcesTapped, reset: resetResourcesTapped, setValue: setResourcesTapped } = useInput('');
    const { value: remarks, bind: bindRemarks, reset: resetRemarks, setValue: setRemarks } = useInput('');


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
    } = useQuery('association-activity', () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/vpa-association-initiated-ctivity/by/id/${id}`), {
        enabled: !!id,
        // retry: false,
        onSuccess: response => {
            const {
                // vpa_association_initiated_activity_id,
                service_rendered_id,
                venue_date,
                venue_id,
                volunteer_id,
                role,
                crd_resources_tapped,
                crd_assistance_received,
                remarks,
                field_office_id,
                quarter_id,
                region_id,
                year,
                volunteers: volunteersPrevData
            } = response.data.data;

            setQuarter(quarter_id);
            setYear(year);
            setRegion(region_id);
            setFieldOffice(field_office_id);
            // setVolunteer(volunteer_id)
            // setRole(role)
            setServicesRendered(service_rendered_id)
            setVenue(venue_id)
            setVenueDate(dayjs(venue_date).format('YYYY-MM-DD'))
            setAssistanceReceived(crd_assistance_received)
            setResourcesTapped(crd_resources_tapped)
            setRemarks(remarks)
            setVolunteers(volunteersPrevData)
        },
        onError: (error) => {
            console.log(error);
        },
    });

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/vpa-association-initiated-ctivity/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Activity has been Created.');

                setQuarter(null);
                setYear(null);
                setRegion(null);
                setFieldOffice(null);
                // setVolunteer(null)
                // resetRole()
                setServicesRendered(null)
                resetVenueDate()
                setVenue(null)
                resetAssistanceReceived()
                resetResourcesTapped()
                resetRemarks()
                setVolunteers([volunteer])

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

    const updateRow = useMutation(({ id, ...payload } = data) => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/vpa-association-initiated-ctivity/update/${id}`, payload), {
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

    const onFormSubmit = e => {
        e.preventDefault();

        const fields = {
            quarterId: quarter && (typeof quarter === 'object' ? quarter.value : quarter),
            fieldOfficeId: fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
            // volunteerId: volunteer && (typeof volunteer === 'object' ? volunteer.value : volunteer),
            // role,
            //servicesRenderedId: servicesRendered && (typeof servicesRendered === 'object' ? servicesRendered.value : servicesRendered),
            servicesRenderedId: 1,
            venueDate,
            venueId: venue && (typeof venue === 'object' ? venue.value : venue),
            crdResourcesTapped: communityResourcesTapped,
            crdAssistanceReceived: assistanceReceived,
            remarks,
            volunteers,
        };

        const validationConfig = [
            ['year', year, 'required'],
            ['quarterId', fields.quarterId, 'required'],
            ['region', region, 'required'],
            ['fieldOfficeId', fields.fieldOfficeId, 'required'],
            // ['volunteerId', fields.volunteerId, 'required'],
            // ['role', fields.role, 'required'],
            //['servicesRenderedId', fields.servicesRenderedId, 'required'],
            ['venueId', fields.venueId, 'required'],
            ['venueDate', fields.venueDate, 'required'],
            ['communityResourcesTapped', fields.crdResourcesTapped, 'required'],
            ['assistanceReceived', fields.crdAssistanceReceived, 'required'],
            ['remarks', fields.remarks, 'required'],
        ];

        if (volunteers) {
            volunteers.forEach((p, i) => {
                validationConfig.push([`volunteerId${i}`, p.id && (typeof p.id === 'object' ? p.id.value : p.id), 'required']);
                validationConfig.push([`role${i}`, p.role, 'required']);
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
                                isLoading={isLoading}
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
                                isLoading={isLoading}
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
                            isLoading={isLoading}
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
                            isLoading={isLoading}
                            isDisabled={!year || viewOnly}
                        />
                        <p className="form-error-message">{errors.quarter}</p>
                    </div>
                </div>

                {/* <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="volunteer" className="font-semibold text-gray-500">Volunteer</label>
                        <VolunteerDropdown
                            isMulti={false}
                            id="volunteer"
                            value={volunteer}
                            onChange={setVolunteer}
                            hasError={errors.volunteer}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.volunteer}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="role" className="font-semibold text-gray-500">Role</label>
                        <Input
                            type="text"
                            id="role"
                            {...bindRole}
                            hasError={errors.role}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.role}</p>
                    </div>
                </div> */}

                {/* <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="servicesRendered" className="font-semibold text-gray-500">Services Rendered</label>
                        <ServicesRenderedDropdown
                            id="servicesRendered"
                            value={servicesRendered}
                            onChange={setServicesRendered}
                            hasError={errors.servicesRendered}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.servicesRendered}</p>
                    </div>
                </div> */}

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="venueDate" className="font-semibold text-gray-500"> Date</label>
                        <Input
                            type="date"
                            id="venueDate"
                            {...bindVenueDate}
                            hasError={errors.venueDate}
                            isLoading={isLoading}
                            disabled={viewOnly}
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
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.venue}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="resourcesTapped" className="font-semibold text-gray-500">Community Resources Tapped</label>
                        <Input
                            type="text"
                            id="resourcesTapped"
                            {...bindResourcesTapped}
                            hasError={errors.resourcesTapped}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.resourcesTapped}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="assistanceReceived" className="font-semibold text-gray-500">Assistance Received</label>
                        <Input
                            type="text"
                            id="assistanceReceived"
                            {...bindAssistanceReceived}
                            hasError={errors.assistanceReceived}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.assistanceReceived}</p>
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
                            required
                        />
                        <p className="form-error-message">{errors.remarks}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5 mt-8">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <div className="flex justify-between items-center pb-3">
                            <div className="font-semibold text-gray-700 uppercase">Volunteers ({volunteers.length})</div>
                            {
                                !viewOnly &&
                                <Button
                                    className="text-xs text-white bg-gray-500 hover:bg-gray-600 justify-center uppercase"
                                    onClick={() => setVolunteers([volunteer, ...volunteers])}
                                >
                                    Add More
                                </Button>
                            }

                        </div>
                        <div className="border-t border-gray-300">
                            {
                                volunteers
                                && volunteers.map((volunteer, i) =>
                                    <div key={i}>
                                        <div className="md:flex md:space-x-5 items-center">
                                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                <label htmlFor="personnel" className="font-semibold text-gray-500">Name</label>
                                                <VolunteerDropdown
                                                    isMulti={false}
                                                    id={`volunteerId${i}`}
                                                    name="id"
                                                    value={volunteer.id}
                                                    onChange={updateVolunteerField(i, 'id')}
                                                    hasError={errors[`volunteerId${i}`]}
                                                    isDisabled={viewOnly}
                                                />
                                                <p className="form-error-message">{errors[`volunteerId${i}`]}</p>
                                            </div>
                                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                <label htmlFor="offense" className="font-semibold text-gray-500">Remarks</label>
                                                <Input
                                                    type="text"
                                                    id={`role${i}`}
                                                    name="role"
                                                    value={volunteer.role}
                                                    onChange={updateVolunteerField(i)}
                                                    hasError={errors[`role${i}`]}
                                                    disabled={viewOnly}
                                                />
                                                <p className="form-error-message">{errors[`role${i}`]}</p>
                                            </div>
                                        </div>
                                        <div className="md:flex md:space-x-5 items-center">

                                            <div className="w-full flex flex-col space-y-2 mt-3">
                                                <label htmlFor="servicesRendered" className="font-semibold text-gray-500">Services Rendered</label>
                                                <ServicesRenderedDropdown
                                                    id="servicesRendered"
                                                    value={volunteer.servicesRendered}
                                                    onChange={updateVolunteerField(i, 'servicesRendered')}
                                                    hasError={errors.servicesRendered}
                                                    isLoading={isLoading}
                                                    isDisabled={viewOnly}
                                                    isMulti={true}
                                                />
                                                <p className="form-error-message">{errors.servicesRendered}</p>
                                            </div>
                                            {
                                                (volunteers.length > 1 && !viewOnly)
                                                && <div className="flex justify-start">
                                                    <Button
                                                        className="text-xs text-red-700 hover:text-red-500 bg-transparent shadow-none justify-center mb-2 h-10 uppercase pt-10 px-0"
                                                        onClick={() => {
                                                            setVolunteers(volunteers.filter((x, index) => index !== i && x))
                                                        }}
                                                        title="Remove Volunteer"
                                                    >
                                                        <RemoveIcon />
                                                    </Button>
                                                </div>
                                            }
                                        </div>
                                        <hr></hr>
                                    </div>
                                )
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
