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
import VolunteerDropdown from '../../components/partials/dropdowns/VolunteerDropdown';
import ServicesRenderedDropdown from '../../components/partials/dropdowns/ServicesRenderedDropdown';
import ClientDropdown from '../../components/partials/dropdowns/ClientDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';

export default function SupervisionActivities({ id = null, viewOnly = false }: { id?: number | null }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: year, setValue: setYear } = useInput('');
    const { value: quarter, setValue: setQuarter } = useInput('');
    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');

    const { value: volunteer, setValue: setVolunteer } = useInput('');
    const { value: servicesRendered, setValue: setServicesRendered } = useInput('');
    const { value: clients, setValue: setClients } = useInput('');
    const { value: assistanceReceived, bind: bindAssistanceReceived, setValue: setAssistanceReceived, reset: resetAssistanceReceived } = useInput('');
    const { value: communityResourcesTapped, bind: bindResourcesTapped, setValue: setResourcesTapped, reset: resetResourcesTapped } = useInput('');
    const { value: remarks, bind: bindRemarks, setValue: setRemarks, reset: resetRemarks } = useInput('');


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
    } = useQuery('supervision-activity', () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/volunteer-supervision/by/id/${id}`), {
        enabled: !!id,
        // retry: false,
        onSuccess: response => {
            const {
                // volunteerSupervisionsId,
                volunteer_id,
                clients,
                services_rendered_id,
                community_resources_tapped,
                assistance_received,
                remarks,
                region_id,
                field_office_id,
                year,
                quarter_id,
            } = response.data.data;

            setQuarter(quarter_id);
            setYear(year);
            setRegion(region_id);
            setFieldOffice(field_office_id);
            setVolunteer(volunteer_id)
            setServicesRendered(services_rendered_id)
            setClients(clients.map(client => ({
                label: `${client.last_name}, ${client.first_name}`,
                value: client.client_id,
            })))
            setAssistanceReceived(assistance_received)
            setResourcesTapped(community_resources_tapped)
            setRemarks(remarks)
        },
        onError: () => router.push('/supervision-activities'),
    });


    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/volunteer-supervision/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Activity has been Created.');

                setQuarter(null);
                setYear(null);
                setRegion(null);
                setFieldOffice(null);
                setVolunteer(null)
                setServicesRendered(null)
                setClients(null)
                resetAssistanceReceived()
                resetResourcesTapped()
                resetRemarks()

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

    const updateRow = useMutation(({ id, ...payload } = data) => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/volunteer-supervision/update/${id}`, payload), {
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
            volunteerId: volunteer && (typeof volunteer === 'object' ? volunteer.value : volunteer),
            servicesRenderedId: servicesRendered && (typeof servicesRendered === 'object' ? servicesRendered.value : servicesRendered),
            clientIds: clients ? clients.map(c => c.value) : [],
            communityResourcesTapped,
            assistanceReceived,
            remarks,
        };

        const validationConfig = [
            ['year', year, 'required'],
            ['quarterId', fields.quarterId, 'required'],
            ['region', region, 'required'],
            ['fieldOfficeId', fields.fieldOfficeId, 'required'],

            ['volunteerId', fields.volunteerId, 'required'],
            ['servicesRendered', fields.servicesRenderedId, 'required'],
            ['clients', fields.clientIds, 'required'],
            ['communityResourcesTapped', fields.communityResourcesTapped],
            ['assistanceReceived', fields.assistanceReceived],
            ['remarks', fields.remarks, 'required'],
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
                            isDisabled={!year || viewOnly}
                            isLoading={isLoading}
                        />
                        <p className="form-error-message">{errors.quarter}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="volunteer" className="font-semibold text-gray-500">Volunteer</label>
                        <VolunteerDropdown
                            isMulti={false}
                            id="volunteer"
                            value={volunteer}
                            onChange={setVolunteer}
                            hasError={errors.volunteerId}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.volunteerId}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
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
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="clients" className="font-semibold text-gray-500">Clients Supervised</label>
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
                        // required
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
                        // required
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
