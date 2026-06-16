import axios from 'axios';
import { useState } from 'react';
import { useMutation, useQuery } from 'react-query';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import Button from '../../components/partials/Button';
import Alert from '../../components/partials/Alert';
import PhaseDropdown from '../../components/partials/dropdowns/PhaseDropdown';
import { validate } from '../../utils/validation';
import { useRouter } from 'next/router';
// import { relatedActivities as activities } from '../../utils/dropdown';
import TreatmentCategoryDropdown from '../../components/partials/dropdowns/TreatmentCategoryDropdown';

export default function SessionActivity({ id = null }) {
    const router = useRouter();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: name, bind: bindName, setValue: setName, reset: resetName } = useInput('');
    const { value: phase, setValue: setPhase } = useInput('');
    const { value: treatmentCategory, setValue: setTreatmentCategory } = useInput('');
    // const relatedActivitiesModel = {
    //     communityService: false,
    //     treePlanting: false,
    //     cooperativeSelfHelp: false,
    //     cooperativeSelfHelpActivities: false,
    // }
    // const [relatedActivities, setRelatedActivities] = useState(relatedActivitiesModel);

    const {
        isLoading,
    } = useQuery('session-activity', () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session-activity/by/id/${id}`), {
        enabled: !!id,
        // retry: false,
        onSuccess: response => {
            const {
                name,
                phaseId,
                treatmentCategoryId
                // communityService,
                // treePlanting,
                // cooperativeSelfHelp,
                // cooperativeSelfHelpActivities,
            } = response.data.data;

            setName(name);
            setPhase(phaseId);
            setTreatmentCategory(treatmentCategoryId);
            // setRelatedActivities({
            //     communityService,
            //     treePlanting,
            //     cooperativeSelfHelp,
            //     cooperativeSelfHelpActivities,
            // })
        },
        onError: () => router.push('/session-activity-titles'),
    });

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session-activity/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Session Activity Title has been Created.');
                resetName();
                setPhase(null);
                setTreatmentCategory(null);
                // setRelatedActivities(relatedActivitiesModel)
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

    const updateRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session-activity/update`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Session Activity Title has been Updated.');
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
            name,
            phaseId: parseInt(phase && (typeof phase === 'object' ? phase.value : phase)),
            treatmentCategoryId: treatmentCategory && (typeof treatmentCategory === 'object' ? treatmentCategory.value : treatmentCategory),
            // isCommunityService: relatedActivities?.communityService ? true : false,
            // isTreePlanting: relatedActivities?.treePlanting ? true : false,
            // isCooperativeSelfHelp: relatedActivities?.cooperativeSelfHelp ? true : false,
            // isCooperativeSelfHelpActivities: relatedActivities?.cooperativeSelfHelpActivities ? true : false,
        };

        const validationConfig = [
            ['name', fields.name, 'required', 'Session Activity Title'],
            ['phase', fields.phaseId],
            ['treatmentCategory', fields.treatmentCategoryId, 'required', 'Treatment Category'],
        ];

        // Send request to API
        validateForm(
            validationConfig,
            () => id
                ? updateRow.mutate({ id: parseInt(id), ...fields })
                : createRow.mutate({ ...fields })
        );
    };

    const placeholders = [
        'Individual Counseling',
        'PD968 Implementation',
        'Job Functions',
        'Morning Meeting',
        'Pre-Morning Meeting',
    ];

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
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="activity_name" className="font-semibold text-gray-500">Session Activity Title</label>
                        <Input
                            type="text"
                            id="activity_name"
                            {...bindName}
                            hasError={errors.name}
                            placeholder={placeholders[Math.floor(Math.random() * placeholders.length)]}
                            isLoading={isLoading}
                            required
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.name}</p>
                    </div>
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
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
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

                {/* <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="phase" className="font-semibold text-gray-500">Related Activities</label>
                        <div className="pl-4 pt-2 flex flex-col space-y-2">
                            {
                                activities?.map(act => <div className="flex justify-start">
                                    <div className="mr-3 flex justify-center items-center">
                                        <Input
                                            type="checkbox"
                                            id={act.value}
                                            name={act.value}
                                            checked={relatedActivities[act.value]}
                                            onChange={e => setRelatedActivities(acts => ({
                                                ...acts,
                                                [act.value]: !acts[act.value]
                                            }))}
                                        />
                                    </div>
                                    <label htmlFor={act.value} className="font-semibold text-gray-500">{act.label}</label>
                                </div>)
                            }
                        </div>
                        <p className="form-error-message">{errors.phase}</p>
                    </div>
                </div> */}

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
