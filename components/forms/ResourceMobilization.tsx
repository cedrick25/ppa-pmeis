import axios from 'axios';
import { useState, useEffect } from 'react';
import { useMutation } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import Button from '../../components/partials/Button';
import ReportTypeDropdown from '../../components/partials/dropdowns/ReportTypeDropdown';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown'
import MaterialDropdown from '../../components/partials/dropdowns/MaterialDropdown';
import SourceTypeDropdown from '../../components/partials/dropdowns/SourceTypeDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';

export default function ResourceMobilization({ id = null }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');

    const { value: category, setValue: setCategory } = useInput('');
    const { value: activityName, bind: bindActivityName, reset: resetActivityName } = useInput('');

    const { value: date, bind: bindDate, reset: resetDate } = useInput('');
    const { value: venue, bind: bindVenue, reset: resetVenue } = useInput('');

    const { value: amount, bind: bindAmount, reset: resetAmount } = useInput('');
    const { value: cashSourceName, bind: bindCashSourceName, reset: resetCashSourceName } = useInput('');
    const { value: cashSourceType, setValue: setCashSourceType } = useInput('');

    const { value: materialsId, setValue: setMaterialsId } = useInput('');
    const { value: materialsQty, bind: bindMaterialsQty } = useInput('');
    const { value: materialsAmount, bind: bindMaterialsAmount } = useInput('');

    const { value: materialSourceName, bind: bindMaterialSourceName, reset: resetMaterialSourceName } = useInput('');
    const { value: materialSourceType, setValue: setMaterialSourceType } = useInput('');

    const { value: technicalAssistanceParticulars, bind: bindTechnicalAssistanceParticulars, reset: resetTechnicalAssistanceParticulars } = useInput('');
    const { value: technicalAssistanceAmount, bind: bindTechnicalAssistanceAmount, reset: resetTechnicalAssistanceAmount } = useInput('');

    const { value: technicalAssistanceName, bind: bindTechnicalAssistanceName, reset: resetTechnicalAssistanceName } = useInput('');
    const { value: technicalAssistanceType, setValue: setTechnicalAssistanceType } = useInput('');

    const { value: resourcesSecuredBy, bind: bindResourcesSecuredBy, reset: resetResourcesSecuredBy } = useInput('');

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

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/resource-mobilization/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Activity has been Created.');

                setRegion(null);
                setFieldOffice(null);
                setCategory(null);
                resetActivityName();
                resetDate();
                resetVenue();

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
            category: category && (typeof category === 'object' ? category.value : category),
            activityName: activityName || '',
            date: date || '',
            venue: venue || '',

            amount,
            cashSourceName,
            cashSourceType: cashSourceType && (typeof cashSourceType === 'object' ? cashSourceType.value : cashSourceType),
            materialsId: materialsId && (typeof materialsId === 'object' ? materialsId.value : materialsId),
            materialsQty,
            materialsAmount,
            materialSourceName,
            materialSourceType: materialSourceType && (typeof materialSourceType === 'object' ? materialSourceType.value : materialSourceType),
            technicalAssistanceParticulars,
            technicalAssistanceAmount,
            technicalAssistanceName,
            technicalAssistanceType: technicalAssistanceType && (typeof technicalAssistanceType === 'object' ? technicalAssistanceType.value : technicalAssistanceType),
            resourcesSecuredBy,
        };

        const validationConfig = [
            ['region', region, 'required'],
            ['fieldOfficeId', fields.fieldOfficeId, 'required'],
            ['category', category, 'required'],
            ['activityName', activityName, 'required'],
            ['date', date, 'required'],
            ['venue', venue, 'required'],

            ['amount', amount, 'required'],
            ['cashSourceName', cashSourceName, 'required'],
            ['cashSourceType', cashSourceType, 'required'],
            ['materialsId', materialsId, 'required'],
            ['materialsQty', materialsQty, 'required'],
            ['materialsAmount', materialsAmount, 'required'],
            ['materialSourceName', materialSourceName, 'required'],
            ['materialSourceType', materialSourceType, 'required'],
            ['technicalAssistanceParticulars', technicalAssistanceParticulars, 'required'],
            ['technicalAssistanceAmount', technicalAssistanceAmount, 'required'],
            ['technicalAssistanceName', technicalAssistanceName, 'required'],
            ['technicalAssistanceType', technicalAssistanceType, 'required'],
            ['resourcesSecuredBy', resourcesSecuredBy, 'required'],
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
                        <Input
                            type="text"
                            id="venue"
                            {...bindVenue}
                            hasError={errors.venue}
                        />
                        <p className="form-error-message">{errors.venue}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="category" className="font-semibold text-gray-500">Category</label>
                        <ReportTypeDropdown
                            id="category"
                            value={category}
                            onChange={e => {
                                setCategory(e);
                            }}
                            hasError={errors.category}
                        />
                        <p className="form-error-message">{errors.category}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="activityName" className="font-semibold text-gray-500">Activity Name</label>
                        <Input
                            type="text"
                            id="activityName"
                            {...bindActivityName}
                            hasError={errors.activityName}
                        />
                        <p className="form-error-message">{errors.activityName}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="amount" className="font-semibold text-gray-500">Cash Amount</label>
                        <Input
                            type="number"
                            id="amount"
                            {...bindAmount}
                            hasError={errors.amount}
                        />
                        <p className="form-error-message">{errors.amount}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="cashSourceName" className="font-semibold text-gray-500">Cash Source Name</label>
                        <Input
                            type="text"
                            id="cashSourceName"
                            {...bindCashSourceName}
                            hasError={errors.cashSourceName}
                        />
                        <p className="form-error-message">{errors.cashSourceName}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="cashSourceType" className="font-semibold text-gray-500">Cash Source Type</label>
                        <SourceTypeDropdown
                            id="cashSourceType"
                            value={cashSourceType}
                            onChange={e => {
                                setCashSourceType(e);
                            }}
                            hasError={errors.cashSourceType}
                        />
                        <p className="form-error-message">{errors.cashSourceType}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="materialsId" className="font-semibold text-gray-500">Supplies Particulars</label>
                        <MaterialDropdown
                            id="materialsId"
                            value={materialsId}
                            onChange={e => {
                                setMaterialsId(e);
                            }}
                            hasError={errors.materialsId}
                        />
                        <p className="form-error-message">{errors.materialsId}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="materialsQty" className="font-semibold text-gray-500">Supplies Quantity</label>
                        <Input
                            type="number"
                            id="materialsQty"
                            {...bindMaterialsQty}
                            hasError={errors.materialsQty}
                        />
                        <p className="form-error-message">{errors.materialsQty}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="materialsAmount" className="font-semibold text-gray-500">Materials Amount</label>
                        <Input
                            type="number"
                            id="materialsAmount"
                            {...bindMaterialsAmount}
                            hasError={errors.materialsAmount}
                        />
                        <p className="form-error-message">{errors.materialsAmount}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="materialSourceName" className="font-semibold text-gray-500">Material Source Name</label>
                        <Input
                            type="text"
                            id="materialSourceName"
                            {...bindMaterialSourceName}
                            hasError={errors.materialSourceName}
                        />
                        <p className="form-error-message">{errors.materialSourceName}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="materialSourceType" className="font-semibold text-gray-500">Material Source Type</label>
                        <SourceTypeDropdown
                            id="materialSourceType"
                            value={materialSourceType}
                            onChange={e => {
                                setMaterialSourceType(e);
                            }}
                            hasError={errors.materialSourceType}
                        />
                        <p className="form-error-message">{errors.materialSourceType}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="technicalAssistanceParticulars" className="font-semibold text-gray-500">Technical Assistance Particulars</label>
                        <Input
                            type="text"
                            id="technicalAssistanceParticulars"
                            {...bindTechnicalAssistanceParticulars}
                            hasError={errors.technicalAssistanceParticulars}
                        />
                        <p className="form-error-message">{errors.technicalAssistanceParticulars}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="technicalAssistanceAmount" className="font-semibold text-gray-500">Technical Assistance Amount</label>
                        <Input
                            type="number"
                            id="technicalAssistanceAmount"
                            {...bindTechnicalAssistanceAmount}
                            hasError={errors.technicalAssistanceAmount}
                        />
                        <p className="form-error-message">{errors.technicalAssistanceAmount}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="technicalAssistanceName" className="font-semibold text-gray-500">Technical Assistance Source Name</label>
                        <Input
                            type="text"
                            id="technicalAssistanceName"
                            {...bindTechnicalAssistanceName}
                            hasError={errors.technicalAssistanceName}
                        />
                        <p className="form-error-message">{errors.technicalAssistanceName}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="technicalAssistanceType" className="font-semibold text-gray-500">Technical Assistance Source Type</label>
                        <SourceTypeDropdown
                            id="technicalAssistanceType"
                            value={technicalAssistanceType}
                            onChange={e => {
                                setTechnicalAssistanceType(e);
                            }}
                            hasError={errors.technicalAssistanceType}
                        />
                        <p className="form-error-message">{errors.technicalAssistanceType}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="resourcesSecuredBy" className="font-semibold text-gray-500">Secured By</label>
                        <Input
                            type="text"
                            id="resourcesSecuredBy"
                            {...bindResourcesSecuredBy}
                            hasError={errors.resourcesSecuredBy}
                        />
                        <p className="form-error-message">{errors.resourcesSecuredBy}</p>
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
