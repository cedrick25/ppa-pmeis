import axios from 'axios';
import { useState, useEffect } from 'react';
import { useMutation, useQuery } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import RemoveIcon from '../../components/partials/icons/X';
import Button from '../../components/partials/Button';
// import RemarksDropdown from '../../components/partials/dropdowns/RemarksDropdown';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown';
import BooleanDropdown from '../../components/partials/dropdowns/BooleanDropdown';
import PhaseDropdown from '../../components/partials/dropdowns/PhaseDropdown';
import SessionActivityDropdown from '../../components/partials/dropdowns/SessionActivityDropdown';
import TreatmentCategoryDropdown from '../../components/partials/dropdowns/TreatmentCategoryDropdown';
import { relatedActivities as RELATED_ACTIVITIES } from '../../utils/dropdown';
import VenueDropdown from '../../components/partials/dropdowns/VenueDropdown';
import PeriodDropdown from '../../components/partials/dropdowns/PeriodDropdown';
import SessionTypeDropdown from '../../components/partials/dropdowns/SessionTypeDropdown';
import FacilitatorTypeDropdown from '../../components/partials/dropdowns/FacilitatorTypeDropdown';
import ClientTypeDropdown from '../../components/partials/dropdowns/ClientTypeDropdown';
import ClientDropdown from '../../components/partials/dropdowns/ClientDropdown';
import ClientRemarksDropdown from '../../components/partials/dropdowns/ClientRemarksDropdown';
import PersonnelDropdown from '../../components/partials/dropdowns/PersonnelDropdown';
import VolunteerDropdown from '../../components/partials/dropdowns/VolunteerDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';
import dayjs from 'dayjs';

export default function Session({ id = null, viewOnly = false }) {
    const isUpdating = !!id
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
    const relatedActivitiesModel = {
        communityService: false,
        treePlanting: false,
        cooperativeSelfHelp: false,
        cooperativeSelfHelpActivities: false,
    }
    const [relatedActivities, setRelatedActivities] = useState(relatedActivitiesModel);
    const { value: activityDetail, setValue: setActivityDetail, bind: bindActivityDetail, reset: resetActivityDetail } = useInput('');

    const { value: venue, setValue: setVenue } = useInput('');
    const { value: date, setValue: setDate, bind: bindDate, reset: resetDate } = useInput('');
    const { value: period, setValue: setPeriod } = useInput('');
    const { value: sessionType, setValue: setSessionType } = useInput('');
    // const { value: remarks, setValue: setRemarks } = useInput('');
    const { value: treesPlanted, setValue: setTreesPlanted, bind: bindTreesPlanted, reset: resetTreesPlanted } = useInput('');
    const { value: fsgNumber, setValue: setFsgNumber, bind: bindFsgNumber, reset: resetFsgNumber } = useInput('');
    const sessionSelectedActivity = {
        sessionId: null,
        sessionActivityId: null,
        treatmentCategoryId: null,
        activityDetail: '',
        isCommunityService: false,
        isTreePlanting: false,
        isCooperativeSelfHelp: false,
        isCooperativeSelfHelpActivities: false,

    }
    const [sessionSelectedActivities, setSessionSelectedActivities] = useState([]);

    // const MAX_ACTIVITIES = 50;
    const activity = {
        sessionActivity: null,
        treatmentCategory: null,
        relatedActivities: relatedActivitiesModel,
        detail: ''
    };
    const [activities, setActivities] = useState([activity]);

    const addActivity = () => {
        setActivities([activity, ...activities])
        setSessionSelectedActivities(prev => [sessionSelectedActivity, ...prev])
    }

    const updateActivityField = (e, index, fieldName = null, fieldValue = null) => {
        const updatedActivities = [...activities];
        const updatedSessionSelectedActivities = [...sessionSelectedActivities];
        const field = fieldName || e?.target?.name;
        const value = fieldValue
            ? (fieldValue !== 'null' ? fieldValue : null)
            : (e?.target?.name ? e?.target.value : e);
        // console.log(field, value)
        if (field) {
            updatedActivities[index][field] = value;
            if (!updatedSessionSelectedActivities[index]) {
                updatedSessionSelectedActivities.push(sessionSelectedActivity)
            }
            updatedSessionSelectedActivities[index].sessionId = id;
            if (field === 'sessionActivity') {
                const sessionActivityValue = value && (typeof value === 'object' ? value.value : value);
                updatedSessionSelectedActivities[index].sessionActivityId = value.value;
                updatedSessionSelectedActivities[index].treatmentCategoryId = value.treatmentCategoryId;

            } else if (field === 'treatmentCategory') {
                const treatmentCategoryValue = value && (typeof value === 'object' ? value.value : value);
                updatedSessionSelectedActivities[index].treatmentCategoryId = treatmentCategoryValue;
            } else if (field === 'relatedActivities') {
                const treatmentCategoryValue = value && (typeof value === 'object' ? value.value : value);
                updatedSessionSelectedActivities[index].isCommunityService = value?.communityService || false;
                updatedSessionSelectedActivities[index].isTreePlanting = value?.treePlanting || false;
                updatedSessionSelectedActivities[index].isCooperativeSelfHelp = value?.cooperativeSelfHelp || false;
                updatedSessionSelectedActivities[index].isCooperativeSelfHelpActivities = value?.cooperativeSelfHelpActivities || false;
            } else if (field === 'detail') {
                updatedSessionSelectedActivities[index].activityDetail = value || "";
            }
            setSessionSelectedActivities(updatedSessionSelectedActivities);
            setActivities(updatedActivities);
        }

    }

    const [clients, setClients] = useState([]);

    // const MAX_ATTENDEES = 50;
    const attendee = {
        type: null,
        id: null,
        fsi: null,
    };
    const [attendees, setAttendees] = useState([attendee]);

    const updateAttendeeField = (e, index, fieldName = null, fieldValue = null) => {
        const updatedAttendees = [...attendees];
        const field = fieldName || e?.target?.name;
        const value = fieldValue
            ? (fieldValue !== 'null' ? fieldValue : null)
            : (e?.target?.name ? e?.target.value : e);

        if (field) {
            updatedAttendees[index][field] = value;

            setAttendees(updatedAttendees);
        }
    }

    // const MAX_ABSENTEES = 50;
    const absentee = {
        type: null,
        id: null,
        remarks: null,
        remarksDate: '',
        otherRemarks: '',
    };
    const [absentees, setAbsentees] = useState([]);

    const updateAbsenteeField = (e, index, fieldName = null, fieldValue = null) => {
        const updatedAbsentees = [...absentees];
        const field = fieldName || e?.target?.name;
        const value = fieldValue
            ? (fieldValue !== 'null' ? fieldValue : null)
            : (e?.target?.name ? e?.target.value : e);

        if (field) {
            updatedAbsentees[index][field] = value;

            setAbsentees(updatedAbsentees);
        }
    }

    // const MAX_FACILITATORS = 50;
    const facilitator = {
        type: {
            label: 'PPO (Parole Probation Officer)',
            value: 'PPO'
        },
        id: null,
        name: null,
        role: '',
    };
    const [facilitators, setFacilitators] = useState([facilitator]);

    const updateFacilitatorField = (index, fieldName = null) => e => {
        const updatedFacilitators = [...facilitators];
        const field = e?.target?.name || fieldName;

        if (field) {
            updatedFacilitators[index][field] = e?.target?.name ? e?.target.value : e;

            // console.log(e)
            // console.log(field)
            // console.log(updatedFacilitators[index][field])
            // console.log(updatedFacilitators)

            setFacilitators(updatedFacilitators);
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

    const getSessionActivities = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session-activity/list`);
    const {
        isLoading: isSessionLoading,
        data: sessionActivities,
    } = useQuery(
        'sessionActivities',
        getSessionActivities,
        {
            enabled: isUpdating,
        },
    );

    const getTreatmentCategories = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/treatment-category/list`);
    const {
        isLoading: isTreatmentCategoryLoading,
        data: treatmentCategories,
    } = useQuery(
        'treatmentCategories',
        getTreatmentCategories,
        {
            enabled: isUpdating,
        },
    );

    const {
        isLoading,
    } = useQuery('session', () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session/by/id/${id}`), {
        enabled: isUpdating && !isSessionLoading,
        // retry: false,
        onSuccess: response => {
            const {
                region_id,
                field_office_id,
                phase_id,
                batch,
                session_activity_id,
                treatment_category_id,
                date,
                venue_id,
                period,
                li_lo,
                // remarks_id,
                trees_planted,
                fsg_number,
                attendees,
                absentees,
                activities,
                facilitators,
                is_community_service,
                is_tree_planting,
                is_cooperative_self_help,
                is_cooperative_self_help_activities,
                activity_detail
            } = response.data.data;

            setRegion(region_id);
            setFieldOffice(field_office_id);
            setPhase(phase_id);
            setBatch(batch);
            // setSessionActivity(session_activity_id);

            //here change update
            setSessionActivity(sessionActivities?.data?.data?.map(data => ({
                label: data.name,
                value: data.sessionActivityId,
                isTreePlanting: data.treePlanting,
                treatmentCategoryId: data.treatmentCategoryId,
            }))?.find(obj => obj.value == session_activity_id));
            setTreatmentCategory(treatment_category_id);
            setActivityDetail(activity_detail)
            setRelatedActivities({
                communityService: is_community_service,
                treePlanting: is_tree_planting,
                cooperativeSelfHelp: is_cooperative_self_help,
                cooperativeSelfHelpActivities: is_cooperative_self_help_activities,
            })
            setVenue(venue_id);
            setDate(date);
            setPeriod(period);
            setSessionType(li_lo);
            // setRemarks(remarks_id);
            setTreesPlanted(trees_planted)
            setFsgNumber(fsg_number)

            console.log(id)

            const _activities = [];

            if (activities && activities.length > 0) {
                activities.forEach(activity => {
                    console.log(activity)

                    const _activity = {
                        sessionActivity: null,
                        treatmentCategory: null,
                        relatedActivities: relatedActivitiesModel,
                        detail: ''
                    };

                    console.log(viewOnly)

                    if (sessionActivities) {
                        _activity.sessionActivity = {
                            label: sessionActivities?.data.data.filter(data => data.sessionActivityId == activity.sessionActivityId)[0].name,
                            value: activity.sessionActivityId,
                            isTreePlanting: activity.treePlanting,
                            treatmentCategoryId: activity.treatmentCategoryId,
                        }


                    }

                    if (treatmentCategories) {
                        const _treatmentCategory = treatmentCategories?.data.data.filter(data => data.treatmentCategoryId == activity.treatmentCategoryId)[0]
                        _activity.treatmentCategory = {
                            label: _treatmentCategory.name,
                            value: _treatmentCategory.treatmentCategoryId,
                        }
                    }

                    //_activity.treatmentCategory = activity.treatmentCategoryId;
                    _activity.relatedActivities = {
                        communityService: activity.communityService || false,
                        treePlanting: activity.treePlanting || false,
                        cooperativeSelfHelp: activity.cooperativeSelfHelp || false,
                        cooperativeSelfHelpActivities: activity.cooperativeSelfHelpActivities || false,
                    }
                    _activity.detail = activity.activityDetail || '';
                    _activities.push(_activity);
                });
            }


            //setActivities(activities || [])
            setSessionSelectedActivities(activities || []);
            setActivities(_activities);
            setAttendees(attendees || [])
            setAbsentees(absentees
                ? absentees.map(a => ({
                    ...a,
                    remarksDate: dayjs(a.remarksDate).format('YYYY-MM-DD'),
                }))
                : [])
            setFacilitators(facilitators)
        },
        onError: () => router.push('/session-activities'),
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
            document?.getElementById('mainContainer')?.scrollTo(0, 0);

            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Session Activity has been created.');

                setRegion(null);
                setFieldOffice(null);
                setPhase(null);
                resetBatch();
                setSessionActivity(null);
                setTreatmentCategory(null);
                setRelatedActivities(relatedActivitiesModel)
                setVenue(null);
                resetDate();
                setPeriod(null);
                setSessionType(null);
                // setRemarks(null);
                resetTreesPlanted();
                resetFsgNumber();

                setActivities([activity])
                setAttendees([attendee])
                setAbsentees([])
                setFacilitators([facilitator])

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

    const updateRow = useMutation(({ id, ...payload } = data) => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session/update-with-client-facilitators/${id}`, payload), {
        onSuccess: res => {
            document?.getElementById('mainContainer')?.scrollTo(0, 0);

            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Session Activity has been updated.');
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
            fieldOfficeId: fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
            phaseId: phase && (typeof phase === 'object' ? phase.value : phase),
            batch,
            date,
            venueId: venue && (typeof venue === 'object' ? venue.value : venue),
            period: period && (typeof period === 'object' ? period.value : period),
            liLo: sessionType && (typeof sessionType === 'object' ? sessionType.value : sessionType),
            // remarksId: remarks && (typeof remarks === 'object' ? remarks.value : remarks),
            treesPlanted: treesPlanted ? parseInt(treesPlanted) : 0,
            fsgNumber: fsgNumber ? parseInt(fsgNumber) : 0,
            activities: sessionSelectedActivities,
            attendees,
            absentees,
            facilitators,
            createdBy: session?.userId,
        };

        const validationConfig = [
            ['region', region, 'required', 'Region'],
            ['fieldOffice', fields.fieldOfficeId, 'required', 'Field Office'],
            ['phase', fields.phaseId, 'required', 'Phase'],
            ['batch', fields.batch, 'required', 'Batch'],
            ['venue', fields.venueId, 'required', 'Venue'],
            ['date', fields.date, 'required', 'Date'],
            ['period', fields.period, 'required', 'Period'],
            ['sessionType', fields.liLo, 'required', 'Session'],
            // ['remarks', fields.remarksId, 'required', 'Remarks'],
            ['fsgNumber', fsgNumber, 'required', 'Family Support Group (FSG)'],
        ];

        if (sessionActivity?.isTreePlanting) {
            // Tree Planting
            validationConfig.push(['treesPlanted', treesPlanted, 'required', 'Trees Planted']);
        }

        if (attendees) {
            attendees.forEach((x, i) => {
                validationConfig.push([`attendeeType${i}`, x.type && (typeof x.type === 'object' ? x.type.value : x.type), 'required']);
                validationConfig.push([`attendeeId${i}`, x.id && (typeof x.id === 'object' ? x.id.value : x.id), 'required']);
                validationConfig.push([`attendeeFsi${i}`, x.fsi && (typeof x.fsi === 'object' ? x.fsi.value : x.fsi), 'required']);
            });
        }

        if (absentees) {
            absentees.forEach((x, i) => {
                validationConfig.push([`absenteeType${i}`, x.type && (typeof x.type === 'object' ? x.type.value : x.type), 'required']);
                validationConfig.push([`absenteeId${i}`, x.id && (typeof x.id === 'object' ? x.id.value : x.id), 'required']);
                validationConfig.push([`absenteeRemarks${i}`, x.remarks && (typeof x.remarks === 'object' ? x.remarks.value : x.remarks), 'required']);

                if (x.remarks === 12) {
                    // Others
                    validationConfig.push([`absenteeOtherRemarks${i}`, x.otherRemarks, 'required']);
                }
            });
        }

        if (facilitators) {
            facilitators.forEach((x, i) => {
                validationConfig.push([`facilitatorType${i}`, x.type && (typeof x.type === 'object' ? x.type.value : x.type), 'required']);

                // Manual input for External Resource Person
                const type = x.type && (typeof x.type === 'object' ? x.type.value : x.type)
                const facilitatorId = (type && type !== 'ERP')
                    ? (x.id && (typeof x.id === 'object' ? x.id.value : x.id))
                    : x.name;

                validationConfig.push([`facilitatorId${i}`, facilitatorId, 'required']);

                validationConfig.push([`facilitatorRole${i}`, x.role, 'required']);
            });
        }

        if (!isUpdating) {
            if (activities) {
                activities.forEach((x, i) => {
                    validationConfig.push([`sessionActivity${i}`, x.sessionActivity && (typeof x.sessionActivity === 'object' ? x.sessionActivity.value : x.sessionActivity), 'required']);
                    validationConfig.push([`treatmentCategory${i}`, x.treatmentCategory && (typeof x.treatmentCategory === 'object' ? x.treatmentCategory.value : x.treatmentCategory), 'required']);
                });
            }
        } else {
            fields.sessionActivityId = sessionActivity && (typeof sessionActivity === 'object' ? sessionActivity.value : sessionActivity);
            fields.treatmentCategoryId = treatmentCategory && (typeof treatmentCategory === 'object' ? treatmentCategory.value : treatmentCategory);
            fields.isCommunityService = relatedActivities?.communityService ? true : false;
            fields.isTreePlanting = relatedActivities?.treePlanting ? true : false;
            fields.isCooperativeSelfHelp = relatedActivities?.cooperativeSelfHelp ? true : false;
            fields.isCooperativeSelfHelpActivities = relatedActivities?.cooperativeSelfHelpActivities ? true : false;

            validationConfig.push(['sessionActivity', fields.sessionActivityId, 'required', 'Session Activity Title'])
            validationConfig.push(['treatmentCategory', fields.treatmentCategoryId, 'required', 'Treatment Category'])
        }


        const create = () => {
            // removed
            // activities.forEach(activity => {

            // })

            const activity = activities[0];

            const payload = {
                ...fields,
                sessionActivityId: activity.sessionActivity && (typeof activity.sessionActivity === 'object' ? activity.sessionActivity.value : activity.sessionActivity),
                treatmentCategoryId: activity.treatmentCategory && (typeof activity.treatmentCategory === 'object' ? activity.treatmentCategory.value : activity.treatmentCategory),
                isCommunityService: activity.relatedActivities?.communityService ? true : false,
                isTreePlanting: activity.relatedActivities?.treePlanting ? true : false,
                isCooperativeSelfHelp: activity.relatedActivities?.cooperativeSelfHelp ? true : false,
                isCooperativeSelfHelpActivities: activity.relatedActivities?.cooperativeSelfHelpActivities ? true : false,
                activityDetail: (activity.detail && activity.detail) !== '' ? activity.detail : 'N/A'
            }

            console.log(payload)
            createRow.mutate(payload)
        }

        // Send request to API
        validateForm(
            validationConfig,
            // () => console.log(fields)
            () => isUpdating
                ? updateRow.mutate({ id, ...fields })
                : create()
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
                                onChange={e => {
                                    setFieldOffice(e);
                                    setAttendees([attendee])
                                    setAbsentees([])
                                }}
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
                        <label htmlFor="phase" className="font-semibold text-gray-500">Phase</label>
                        <PhaseDropdown
                            id="phase"
                            value={phase}
                            onChange={e => {
                                setPhase(e?.value)
                                setSessionActivity(null)
                                resetTreesPlanted()
                            }}
                            hasError={errors.phase}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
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
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.batch}</p>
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
                            isDisabled={viewOnly}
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
                            disabled={viewOnly}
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
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.period}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="sessionType" className="font-semibold text-gray-500">Session</label>
                        <SessionTypeDropdown
                            id="sessionType"
                            value={sessionType}
                            onChange={setSessionType}
                            hasError={errors.sessionType}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.sessionType}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="remarks" className="font-semibold text-gray-500">Family Support Group (FSG)</label>
                        <Input
                            type="number"
                            id="fsgNumber"
                            {...bindFsgNumber}
                            hasError={errors.fsgNumber}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.fsgNumber}</p>
                    </div>
                    {/* <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="remarks" className="font-semibold text-gray-500">Remarks</label>
                        <RemarksDropdown
                            id="remarks"
                            value={remarks}
                            onChange={e => {
                                resetTreesPlanted()
                                console.log(e.value)
                                setRemarks(e.value)
                            }}
                            hasError={errors.remarks}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.remarks}</p>
                    </div> */}
                </div>
                <div className="md:flex md:space-x-5">
                    {
                        // (remarks && (remarks == 1 || remarks.value == 1))
                        (sessionActivity?.isTreePlanting)
                        && <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label htmlFor="trees_planted" className="font-semibold text-gray-500">Trees Planted</label>
                            <Input
                                type="number"
                                id="treesPlanted"
                                {...bindTreesPlanted}
                                hasError={errors.treesPlanted}
                                isLoading={isLoading}
                                disabled={viewOnly}
                            />
                            <p className="form-error-message">{errors.treesPlanted}</p>
                        </div>
                    }
                </div>

                {
                    <div className="md:flex md:space-x-5 mt-8">
                        <div className="w-full flex flex-col space-y-2 mt-3">
                            <div className="flex justify-between items-center pb-3">
                                <div className="font-semibold text-gray-700 uppercase">Activities ({activities?.length})</div>
                                {
                                    // (activities?.length < MAX_ACTIVITIES && !viewOnly) && 
                                    !viewOnly &&
                                    <Button
                                        className="text-xs text-white bg-gray-500 hover:bg-gray-600 justify-center uppercase"
                                        onClick={() => addActivity()}
                                    >
                                        Add More
                                    </Button>
                                }

                            </div>
                            <div className="border-t border-gray-300">
                                {
                                    activities
                                    && activities.map((activity, i) => {
                                        const isSpecialActivity = activity.sessionActivity?.value === 16

                                        return (
                                            <div key={i} className="border-b border-gray-300 pt-3 pb-4 last:border-b-0 last:pb-0">
                                                <div className="md:flex md:space-x-5">
                                                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                        <label htmlFor={`sessionActivity${i}`} className="font-semibold text-gray-500">Session Activity Title</label>
                                                        <SessionActivityDropdown
                                                            id={`sessionActivity${i}`}
                                                            value={activity.sessionActivity}
                                                            phase={phase}
                                                            onChange={e => {
                                                                updateActivityField(e, i, 'sessionActivity');
                                                                updateActivityField(e?.treatmentCategoryId, i, 'treatmentCategory');
                                                                // resetTreesPlanted()
                                                                // updateActivityField(e, i, 'id', 'null');
                                                            }}
                                                            hasError={errors[`sessionActivity${i}`]}
                                                            isLoading={isLoading}
                                                            isDisabled={viewOnly}
                                                        />
                                                        <p className="form-error-message">{errors[`sessionActivity${i}`]}</p>
                                                    </div>
                                                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                        <label htmlFor={`treatmentCategory${i}`} className="font-semibold text-gray-500">Treatment Category</label>
                                                        <TreatmentCategoryDropdown
                                                            id={`treatmentCategory${i}`}
                                                            value={activity.treatmentCategory}
                                                            onChange={e => {
                                                                updateActivityField(e, i, 'treatmentCategory');
                                                            }}
                                                            hasError={errors[`treatmentCategory${i}`]}
                                                            isLoading={isLoading}

                                                            isDisabled={!isSpecialActivity || viewOnly}
                                                        />
                                                        <p className="form-error-message">{errors[`treatmentCategory${i}`]}</p>
                                                    </div>
                                                    {
                                                        (activities.length > 1 && !viewOnly)
                                                        && <div className="flex justify-end">
                                                            <Button
                                                                className="text-xs text-red-700 hover:text-red-500 bg-transparent shadow-none justify-center mb-2 h-10 uppercase pt-10 px-0"
                                                                title="Remove Activity"
                                                                onClick={() => {
                                                                    const updatedActivities = activities.filter((x, index) => index !== i && x)
                                                                    setActivities(updatedActivities)
                                                                    const updatedSessionActivities = sessionSelectedActivities.filter((x, index) => index !== i && x)
                                                                    setSessionSelectedActivities(updatedSessionActivities)
                                                                }}
                                                            >
                                                                <RemoveIcon />
                                                            </Button>
                                                        </div>
                                                    }
                                                </div>
                                                <div className="md:flex md:space-x-5">
                                                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                        <label className="font-semibold text-gray-500">Related Activities</label>
                                                        <div className="pl-4 pt-2 flex flex-col space-y-2">
                                                            {
                                                                RELATED_ACTIVITIES?.map(act => <div className="flex justify-start">
                                                                    <div className="mr-3 flex justify-center items-center">
                                                                        <Input
                                                                            type="checkbox"
                                                                            id={`${act.value}${i}`}
                                                                            name={`${act.value}${i}`}
                                                                            checked={activities[i]['relatedActivities'][act.value]}
                                                                            disabled={viewOnly}
                                                                            onChange={e => {
                                                                                updateActivityField({
                                                                                    ...activities[i]['relatedActivities'],
                                                                                    [act.value]: !activities[i]['relatedActivities'][act.value]
                                                                                }, i, 'relatedActivities')
                                                                            }
                                                                            }
                                                                        />
                                                                    </div>
                                                                    <label htmlFor={`${act.value}${i}`} className="font-semibold text-gray-500">{act.label}</label>
                                                                </div>)
                                                            }
                                                        </div>
                                                    </div>
                                                    {
                                                        isSpecialActivity && <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                            <label htmlFor={`activityDetail${i}`} className="font-semibold text-gray-500">Activity Detail</label>
                                                            <Input
                                                                type="text"
                                                                id={`activityDetail${i}`}
                                                                name={`detail`}
                                                                value={activity.detail}
                                                                onChange={e => updateActivityField(e, i, 'detail')}
                                                                hasError={errors[`activityDetail${i}`]}
                                                                disabled={viewOnly}
                                                            />
                                                        </div>
                                                    }


                                                    {
                                                        (activities.length > 1 && !viewOnly)
                                                        && <div className="flex justify-end">
                                                            <Button
                                                                className="text-xs opacity-0 mb-2 h-10 p-0 cursor-default"
                                                            >
                                                                <RemoveIcon />
                                                            </Button>
                                                        </div>
                                                    }
                                                </div>
                                            </div>
                                        );
                                    })
                                }
                            </div>
                        </div>
                    </div>
                }

                <div className="md:flex md:space-x-5 mt-8">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <div className="flex justify-between items-center pb-3">
                            <div className="font-semibold text-gray-700 uppercase">Attendees ({attendees?.length})</div>
                            {
                                // (attendees?.length < MAX_ATTENDEES && !viewOnly) &&
                                !viewOnly &&
                                <Button
                                    className="text-xs text-white bg-gray-500 hover:bg-gray-600 justify-center uppercase"
                                    onClick={() => setAttendees([attendee, ...attendees])}
                                >
                                    Add More
                                </Button>
                            }

                        </div>
                        <div className="border-t border-gray-300">
                            {
                                attendees
                                && attendees.map((client, i) => {

                                    return (
                                        <div key={i} className="border-b border-gray-300 pt-3 pb-4 last:border-b-0 last:pb-0">
                                            <div className="md:flex md:space-x-5 items-center">
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`attendeeType${i}`} className="font-semibold text-gray-500">Client Type</label>
                                                    <ClientTypeDropdown
                                                        isMulti={false}
                                                        id={`attendeeType${i}`}
                                                        name="type"
                                                        value={client.type}
                                                        onChange={e => {
                                                            updateAttendeeField(e, i, 'type');
                                                            updateAttendeeField(e, i, 'id', 'null');
                                                        }}
                                                        isDisabled={!fieldOffice || viewOnly}
                                                        hasError={errors[`attendeeType${i}`]}
                                                    />
                                                    <p className="form-error-message">{errors[`attendeeType${i}`]}</p>
                                                </div>
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`attendeeId${i}`} className="font-semibold text-gray-500">Name</label>
                                                    <ClientDropdown
                                                        isMulti={false}
                                                        id={`attendeeId${i}`}
                                                        name="id"
                                                        value={client.id}
                                                        fieldOffice={fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice)}
                                                        clientType={client.type && (typeof client.type === 'object' ? client.type.value : client.type)}
                                                        onChange={e => {
                                                            updateAttendeeField(e, i, 'id');
                                                            setClients([...attendees.map(x => x.id), ...absentees.map(x => x.id)])
                                                        }}
                                                        exclude={clients.filter(c => c !== client.id)}
                                                        isDisabled={!client.type || viewOnly}
                                                        hasError={errors[`attendeeId${i}`]}
                                                    />
                                                    <p className="form-error-message">{errors[`attendeeId${i}`]}</p>
                                                </div>
                                                {
                                                    (attendees.length > 1 && !viewOnly)
                                                    && <div className="flex justify-end">
                                                        <Button
                                                            className="text-xs text-red-700 hover:text-red-500 bg-transparent shadow-none justify-center mb-2 h-10 uppercase pt-10 px-0"
                                                            title="Remove Client"
                                                            onClick={() => {
                                                                const updatedAttendees = attendees.filter((x, index) => index !== i && x)
                                                                setAttendees(updatedAttendees)
                                                                setClients([...updatedAttendees, ...absentees.map(x => x.id)])
                                                            }}
                                                        >
                                                            <RemoveIcon />
                                                        </Button>
                                                    </div>
                                                }
                                            </div>
                                            <div className="md:flex md:space-x-5 items-center">
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`attendeeFsi${i}`} className="font-semibold text-gray-500">with Family Support Involvement?</label>
                                                    <BooleanDropdown
                                                        id={`attendeeFsi${i}`}
                                                        value={client.fsi}
                                                        onChange={e => updateAttendeeField(e, i, 'fsi')}
                                                        hasError={errors[`attendeeFsi${i}`]}
                                                        isDisabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`attendeeFsi${i}`]}</p>
                                                </div>
                                                {
                                                    (attendees.length > 1 && !viewOnly)
                                                    && <div className="flex justify-end">
                                                        <Button
                                                            className="text-xs opacity-0 mb-2 h-10 p-0 cursor-default"
                                                        >
                                                            <RemoveIcon />
                                                        </Button>
                                                    </div>
                                                }
                                            </div>
                                        </div>
                                    );
                                })
                            }
                        </div>
                    </div>
                </div>

                <div className="md:flex md:space-x-5 mt-8">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <div className="flex justify-between items-center pb-3">
                            <div className="font-semibold text-gray-700 uppercase">Absentees ({absentees.length})</div>
                            {
                                // (absentees.length < MAX_ABSENTEES && !viewOnly) && 
                                !viewOnly &&
                                <Button
                                    className="text-xs text-white bg-gray-500 hover:bg-gray-600 justify-center uppercase"
                                    onClick={() => setAbsentees([absentee, ...absentees])}
                                >
                                    Add More
                                </Button>
                            }

                        </div>
                        <div className="border-t border-gray-300">
                            {
                                absentees
                                && absentees.map((client, i) => {
                                    const remarks = client.remarks && (typeof client.remarks === 'object' ? client.remarks.value : client.remarks);

                                    return (
                                        <div key={i} className="border-b border-gray-300 pt-3 pb-4 last:border-b-0 last:pb-0">
                                            <div className="md:flex md:space-x-5 items-center">
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`absenteeType${i}`} className="font-semibold text-gray-500">Client Type</label>
                                                    <ClientTypeDropdown
                                                        isMulti={false}
                                                        id={`absenteeType${i}`}
                                                        name="type"
                                                        value={client.type}
                                                        onChange={e => {
                                                            updateAbsenteeField(e, i, 'type');
                                                            updateAbsenteeField(e, i, 'id', 'null');
                                                        }}
                                                        isDisabled={!fieldOffice || viewOnly}
                                                        hasError={errors[`absenteeType${i}`]}
                                                    />
                                                    <p className="form-error-message">{errors[`absenteeType${i}`]}</p>
                                                </div>
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`absenteeId${i}`} className="font-semibold text-gray-500">Name</label>
                                                    <ClientDropdown
                                                        isMulti={false}
                                                        id={`absenteeId${i}`}
                                                        name="id"
                                                        value={client.id}
                                                        fieldOffice={fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice)}
                                                        clientType={client.type && (typeof client.type === 'object' ? client.type.value : client.type)}
                                                        onChange={e => {
                                                            updateAbsenteeField(e, i, 'id');
                                                            setClients([...attendees.map(x => x.id), ...absentees.map(x => x.id)])
                                                        }}
                                                        exclude={clients.filter(c => c !== client.id)}
                                                        isDisabled={!client.type || viewOnly}
                                                        hasError={errors[`absenteeId${i}`]}
                                                    />
                                                    <p className="form-error-message">{errors[`absenteeId${i}`]}</p>
                                                </div>
                                                {
                                                    (absentees.length > 0 && !viewOnly)
                                                    && <div className="flex justify-end">
                                                        <Button
                                                            className="text-xs text-red-700 hover:text-red-500 bg-transparent shadow-none justify-center mb-2 h-10 uppercase pt-10 px-0"
                                                            title="Remove Client"
                                                            onClick={() => {
                                                                const updatedAbsentees = absentees.filter((x, index) => index !== i && x)
                                                                setAbsentees(updatedAbsentees)
                                                                setClients([...attendees.map(x => x.id), ...updatedAbsentees])
                                                            }}
                                                        >
                                                            <RemoveIcon />
                                                        </Button>
                                                    </div>
                                                }
                                            </div>
                                            <div className="md:flex md:space-x-5 items-center">
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`absenteeRemarks${i}`} className="font-semibold text-gray-500">Remarks</label>
                                                    <ClientRemarksDropdown
                                                        isMulti={false}
                                                        id={`absenteeRemarks${i}`}
                                                        name="remarks"
                                                        value={client.remarks}
                                                        onChange={e => updateAbsenteeField(e, i, 'remarks')}
                                                        hasError={errors[`absenteeRemarks${i}`]}
                                                        isDisabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`absenteeRemarks${i}`]}</p>
                                                </div>
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`absenteeRemarksDate${i}`} className="font-semibold text-gray-500">Date (Optional)</label>
                                                    <Input
                                                        type="date"
                                                        id={`absenteeRemarksDate${i}`}
                                                        name="remarksDate"
                                                        value={client.remarksDate}
                                                        onChange={e => updateAbsenteeField(e, i)}
                                                        hasError={errors[`absenteeRemarksDate${i}`]}
                                                        disabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`absenteeRemarksDate${i}`]}</p>
                                                </div>
                                                {
                                                    (absentees.length > 0 && !viewOnly)
                                                    && <div className="flex justify-end">
                                                        <Button
                                                            className="text-xs opacity-0 mb-2 h-10 p-0 cursor-default"
                                                        >
                                                            <RemoveIcon />
                                                        </Button>
                                                    </div>
                                                }
                                            </div>
                                            <div className="md:flex md:space-x-5 items-center">
                                                <div className="w-full flex flex-col space-y-2 mt-3">
                                                    {
                                                        remarks === 12 // Others
                                                        && <>
                                                            <label htmlFor={`absenteeOtherRemarks${i}`} className="font-semibold text-gray-500">Other Remarks</label>
                                                            <Input
                                                                type="text"
                                                                id={`absenteeOtherRemarks${i}`}
                                                                name="otherRemarks"
                                                                value={client.otherRemarks}
                                                                onChange={e => updateAbsenteeField(e, i)}
                                                                hasError={errors[`absenteeOtherRemarks${i}`]}
                                                            />
                                                            <p className="form-error-message">{errors[`absenteeOtherRemarks${i}`]}</p>
                                                        </>
                                                    }

                                                </div>
                                                {
                                                    (absentees.length > 0 && !viewOnly)
                                                    && <div className="flex justify-end">
                                                        <Button
                                                            className="text-xs opacity-0 mb-2 h-10 p-0 cursor-default"
                                                        >
                                                            <RemoveIcon />
                                                        </Button>
                                                    </div>
                                                }
                                            </div>
                                        </div>
                                    );
                                })
                            }
                        </div>
                    </div>
                </div>

                <div className="md:flex md:space-x-5 mt-8">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <div className="flex justify-between items-center pb-3">
                            <div className="font-semibold text-gray-700 uppercase">Resource Person / Facilitators ({facilitators.length})</div>
                            {
                                // (facilitators.length < MAX_FACILITATORS && !viewOnly) && 
                                !viewOnly &&
                                <Button
                                    className="text-xs text-white bg-gray-500 hover:bg-gray-600 justify-center uppercase"
                                    onClick={() => setFacilitators([facilitator, ...facilitators])}
                                >
                                    Add More
                                </Button>
                            }

                        </div>
                        <div className="border-t border-gray-300">
                            {
                                facilitators
                                && facilitators.map((facilitator, i) => {
                                    const type = facilitator.type && (typeof facilitator.type === 'object' ? facilitator.type.value : facilitator.type)

                                    return (
                                        <div key={i}>
                                            <div className="md:flex md:space-x-5 items-center">
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`facilitatorType${i}`} className="font-semibold text-gray-500">Type</label>
                                                    <FacilitatorTypeDropdown
                                                        isMulti={false}
                                                        id={`facilitatorType${i}`}
                                                        name="type"
                                                        value={facilitator.type}
                                                        onChange={updateFacilitatorField(i, 'type')}
                                                        hasError={errors[`facilitatorType${i}`]}
                                                        isClearable={false}
                                                        isDisabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`facilitatorType${i}`]}</p>
                                                </div>
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`facilitatorId${i}`} className="font-semibold text-gray-500">Name</label>
                                                    {
                                                        type === 'PPO'
                                                        && <PersonnelDropdown
                                                            isMulti={false}
                                                            id={`facilitatorId${i}`}
                                                            name="id"
                                                            value={facilitator.id}
                                                            onChange={updateFacilitatorField(i, 'id')}
                                                            hasError={errors[`facilitatorId${i}`]}
                                                            isDisabled={viewOnly}
                                                        />
                                                    }
                                                    {
                                                        type === 'VPA'
                                                        && <VolunteerDropdown
                                                            isMulti={false}
                                                            id={`facilitatorId${i}`}
                                                            name="id"
                                                            value={facilitator.id}
                                                            onChange={updateFacilitatorField(i, 'id')}
                                                            hasError={errors[`facilitatorId${i}`]}
                                                            isDisabled={viewOnly}
                                                        />
                                                    }
                                                    {
                                                        type === 'ERP'
                                                        && <Input
                                                            type="text"
                                                            id={`facilitatorId${i}`}
                                                            name="name"
                                                            value={facilitator.name}
                                                            onChange={updateFacilitatorField(i, 'name')}
                                                            hasError={errors[`facilitatorId${i}`]}
                                                            disabled={viewOnly}
                                                        />
                                                    }
                                                    <p className="form-error-message">{errors[`facilitatorId${i}`]}</p>
                                                </div>
                                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                                    <label htmlFor={`facilitatorRole${i}`} className="font-semibold text-gray-500">Role</label>
                                                    <Input
                                                        type="text"
                                                        id={`facilitatorRole${i}`}
                                                        name="role"
                                                        value={facilitator.role}
                                                        onChange={updateFacilitatorField(i)}
                                                        hasError={errors[`facilitatorRole${i}`]}
                                                        disabled={viewOnly}
                                                    />
                                                    <p className="form-error-message">{errors[`facilitatorRole${i}`]}</p>
                                                </div>
                                                {
                                                    (facilitators.length > 1 && !viewOnly)
                                                    && <div className="flex justify-end">
                                                        <Button
                                                            className="text-xs text-red-700 hover:text-red-500 bg-transparent shadow-none justify-center mb-2 h-10 uppercase pt-10 px-0"
                                                            onClick={() => {
                                                                setFacilitators(facilitators.filter((x, index) => index !== i && x))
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
                    <div className="md:flex md:space-x-5 justify-end mb-24">
                        <div className="w-full md:w-4/12 lg:w-3/12">
                            <Button
                                type="submit"
                                className="w-full py-2 mt-6 text-white bg-emerald-500 hover:bg-emerald-600 justify-center uppercase"
                                onClick={() => setMessage('')}
                            >
                                {isUpdating ? 'Update' : 'Create'}
                            </Button>
                        </div>
                    </div>
                }

            </div>
        </form>
    );
}
