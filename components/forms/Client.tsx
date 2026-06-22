import axios from 'axios';
import { useState, useEffect } from 'react';
import { useMutation, useQuery } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import Button from '../../components/partials/Button';
import GenderDropdown from '../../components/partials/dropdowns/GenderDropdown';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown';
import BooleanDropdown from '../../components/partials/dropdowns/BooleanDropdown';
import OffenseCategoryDropdown from '../../components/partials/dropdowns/OffenseCategoryDropdown';
import ClientTypeDropdown from '../../components/partials/dropdowns/ClientTypeDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';
import { getAge } from '../../utils/date';
import { formatClientName, hasStructuredClientName } from '../../utils/clientName';
import { getCmisSourceLabel } from '../../utils/cmisSources';
import ChevronRight from '../../components/partials/icons/ChevronRight';
import dayjs from 'dayjs';

export default function Client({ id = null, viewOnly = false }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');
    const [cmisId, setCmisId] = useState(null);
    const [cmisDocketNo, setCmisDocketNo] = useState('');
    const [cmisCaseClassification, setCmisCaseClassification] = useState('');
    const [cmisYM, setCmisYM] = useState('');
    const [cmisSource, setCmisSource] = useState('');
    const [fullName, setFullName] = useState('');
    const [showCmisLinkage, setShowCmisLinkage] = useState(false);

    const { value: firstName, setValue: setFirstName, bind: bindFirstName, reset: resetFirstName } = useInput('');
    const { value: lastName, setValue: setLastName, bind: bindLastName, reset: resetLastName } = useInput('');
    const { value: middleName, setValue: setMiddleName, bind: bindMiddleName, reset: resetMiddleName } = useInput('');
    const { value: suffix, setValue: setSuffix, bind: bindSuffix, reset: resetSuffix } = useInput('');
    const { value: alias, setValue: setAlias, bind: bindAlias, reset: resetAlias } = useInput('');
    const { value: dateOfBirth, setValue: setDateOfBirth, reset: resetDateOfBirth } = useInput('');
    const { value: gender, setValue: setGender } = useInput('');
    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');
    const { value: seniorCitizen, setValue: setSeniorCitizen } = useInput('');
    const { value: pwd, setValue: setPwd } = useInput('');
    const { value: offenseCategory, setValue: setOffenseCategory } = useInput('');
    const { value: clientType, setValue: setClientType } = useInput('');
    const { value: supervisionStart, setValue: setSupervisionStart, bind: bindSupervisionStart, reset: resetSupervisionStart } = useInput('');
    const { value: supervisionEnd, setValue: setSupervisionEnd, bind: bindSupervisionEnd, reset: resetSupervisionEnd } = useInput('');
    // const { value: clientRemarks, setValue: setClientRemarks } = useInput('');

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
    } = useQuery('client', () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/client/by/id/${id}`), {
        enabled: !!id,
        // retry: false,
        onSuccess: response => {
            const {
                first_name,
                middle_name,
                last_name,
                suffix,
                alias,
                gender,
                date_of_birth,
                is_senior_citizen,
                is_pwd,
                field_office_id,
                region_id,
                client_type_id,
                offense_category,
                supervision_start,
                supervision_end,
                cmis_id,
                cmis_docket_no,
                cmis_case_classification,
                cmis_y_m,
                cmis_source,
                full_name,
                // client_remarks_id
            } = response.data.data;

            setFirstName(first_name);
            setMiddleName(middle_name);
            setLastName(last_name);
            setFullName(full_name || '');
            setSuffix(suffix);
            setAlias(alias);
            setDateOfBirth(dayjs(date_of_birth).format('YYYY-MM-DD'));
            setGender(gender);
            setClientType(client_type_id);
            setOffenseCategory(offense_category);
            setSupervisionStart(supervision_start);
            setSupervisionEnd(supervision_end);
            setRegion(region_id);
            setFieldOffice(field_office_id);
            setSeniorCitizen(!!parseInt(is_senior_citizen));
            setPwd(!!parseInt(is_pwd));
            setCmisId(cmis_id);
            setCmisDocketNo(cmis_docket_no || '');
            setCmisCaseClassification(cmis_case_classification || '');
            setCmisYM(cmis_y_m || '');
            setCmisSource(cmis_source || '');
        },
        onError: () => router.push('/clients'),
    });

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/client/create`, data), {
        onSuccess: res => {
            document?.getElementById('mainContainer')?.scrollTo(0, 0);

            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Client has been created.');

                resetFirstName();
                resetLastName();
                resetMiddleName();
                resetSuffix();
                resetAlias();
                resetDateOfBirth();
                setGender(null);
                setRegion(null);
                setFieldOffice(null);
                setSeniorCitizen(null);
                setPwd(null);
                setClientType(null);
                setOffenseCategory(null);
                // setClientRemarks(null);
                resetSupervisionStart();
                resetSupervisionEnd();
                setCmisId(null);
                setCmisDocketNo('');
                setCmisCaseClassification('');
                setCmisYM('');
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

    const updateRow = useMutation(({ id, ...payload } = data) => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/client/update/${id}`, payload), {
        onSuccess: res => {
            document?.getElementById('mainContainer')?.scrollTo(0, 0);

            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Client has been updated.');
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
            firstName,
            lastName,
            middleName,
            suffix,
            alias,
            dateOfBirth,
            gender: gender && (typeof gender === 'object' ? gender.value : gender),
            // region: region && (typeof region === 'object' ? region.value : region),
            fieldOfficeId: fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
            isSeniorCitizen: seniorCitizen && (typeof seniorCitizen === 'object' ? !!(seniorCitizen.value) : seniorCitizen),
            isPwd: pwd && (typeof pwd === 'object' ? !!(pwd.value) : pwd),
            clientTypeId: clientType && (typeof clientType === 'object' ? clientType.value : clientType),
            offenseCategory: offenseCategory && (typeof offenseCategory === 'object' ? offenseCategory.value : offenseCategory),
            supervisionStart,
            supervisionEnd,
            // clientRemarksId: clientRemarks && (typeof clientRemarks === 'object' ? clientRemarks.value : clientRemarks),
            clientRemarksId: 1,
            cmisId: cmisId ? parseInt(cmisId) : null,
            cmisDocketNo: cmisDocketNo || null,
            cmisCaseClassification: cmisCaseClassification || null,
            cmisYM: cmisYM || null,
        };

        const validationConfig = [
            ['firstName', fields.firstName, 'required', 'First Name'],
            ['lastName', fields.lastName, 'required', 'Last Name'],
            ['middleName', fields.middleName, null, 'Middle Name'],
            ['suffix', fields.suffix, null, 'Suffix'],
            ['alias', fields.alias, null, 'Alias'],
            ['dateOfBirth', fields.dateOfBirth, 'required', 'Date of Birth'],
            ['gender', fields.gender, 'required', 'Gender'],
            ['region', region, 'required', 'Region'],
            ['fieldOffice', fields.fieldOfficeId, 'required', 'Field Office'],
            ['seniorCitizen', seniorCitizen, 'required', 'Senior Citizen'],
            ['pwd', pwd, 'required', 'PWD'],
            ['clientType', fields.clientTypeId, 'required', 'Client Type'],
            ['offenseCategory', fields.offenseCategory, 'required', 'Offense Category'],
            ['supervisionStart', fields.supervisionStart, 'required', 'Supervision Start'],
            ['supervisionEnd', fields.supervisionEnd, 'required', 'Supervision End'],
            // ['clientRemarks', fields.clientRemarksId, 'required', 'Client Remarks'],
        ];

        // Send request to API
        validateForm(
            validationConfig,
            () => id
                ? updateRow.mutate({ id, ...fields })
                : createRow.mutate({ ...fields })
        );
    };

    const hasCmisLinkage = !!cmisId;
    const clientDisplayName = formatClientName({
        first_name: firstName,
        middle_name: middleName,
        last_name: lastName,
        full_name: fullName,
    });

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

                {
                    id && hasCmisLinkage &&
                    <div className="mt-3 rounded border border-gray-200 bg-gray-50">
                        <button
                            type="button"
                            className="flex w-full items-center justify-between p-4 text-left"
                            onClick={() => setShowCmisLinkage(!showCmisLinkage)}
                            aria-expanded={showCmisLinkage}
                        >
                            <h2 className="font-semibold text-gray-600">CMIS Linkage</h2>
                            <ChevronRight
                                className={`h-5 w-5 text-gray-500 transition-transform ${showCmisLinkage ? 'rotate-90' : ''}`}
                            />
                        </button>
                        {showCmisLinkage && (
                            <div className="border-t border-gray-200 px-4 pb-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 text-sm">
                                    <p className="md:col-span-2"><span className="font-semibold text-gray-500">Client Name:</span> {clientDisplayName}</p>
                                    <p><span className="font-semibold text-gray-500">CMIS Source:</span> {getCmisSourceLabel(cmisSource)}</p>
                                    <p><span className="font-semibold text-gray-500">CMIS ID:</span> {cmisId}</p>
                                    <p><span className="font-semibold text-gray-500">Docket No.:</span> {cmisDocketNo || 'None'}</p>
                                    <p><span className="font-semibold text-gray-500">Classification:</span> {cmisCaseClassification || 'None'}</p>
                                    <p><span className="font-semibold text-gray-500">CMIS Month:</span> {cmisYM || 'None'}</p>
                                </div>
                            </div>
                        )}
                    </div>
                }

                <div className="md:flex md:space-x-5">
                    {viewOnly && fullName && !hasStructuredClientName({ first_name: firstName, middle_name: middleName, last_name: lastName }) ? (
                        <div className="w-full flex flex-col space-y-2 mt-3">
                            <label htmlFor="full_name" className="font-semibold text-gray-500">Full Name</label>
                            <Input
                                type="text"
                                id="full_name"
                                value={fullName}
                                isLoading={isLoading}
                                disabled
                            />
                        </div>
                    ) : (
                        <>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="first_name" className="font-semibold text-gray-500">First Name</label>
                        <Input
                            type="text"
                            id="first_name"
                            {...bindFirstName}
                            hasError={errors.firstName}
                            placeholder="Juan"
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.firstName}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="last_name" className="font-semibold text-gray-500">Last Name</label>
                        <Input
                            type="text"
                            id="last_name"
                            {...bindLastName}
                            hasError={errors.lastName}
                            placeholder="Cruz"
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.lastName}</p>
                    </div>
                        </>
                    )}
                </div>
                {!(viewOnly && fullName && !hasStructuredClientName({ first_name: firstName, middle_name: middleName, last_name: lastName })) && (
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="middle_name" className="font-semibold text-gray-500">Middle Name</label>
                        <Input
                            type="text"
                            id="middle_name"
                            {...bindMiddleName}
                            hasError={errors.middleName}
                            placeholder="Dela"
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.middleName}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="suffix" className="font-semibold text-gray-500">Suffix</label>
                        <Input
                            type="text"
                            id="suffix"
                            {...bindSuffix}
                            hasError={errors.suffix}
                            placeholder="Sr."
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.suffix}</p>
                    </div>
                </div>
                )}
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="alias" className="font-semibold text-gray-500">Alias</label>
                        <Input
                            type="text"
                            id="alias"
                            {...bindAlias}
                            hasError={errors.alias}
                            placeholder="Uno"
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.alias}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="gender" className="font-semibold text-gray-500">Gender</label>
                        <GenderDropdown
                            id="gender"
                            value={gender}
                            onChange={setGender}
                            hasError={errors.gender}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.gender}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    {/* <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="senior_citizen" className="font-semibold text-gray-500">Senior Citizen</label>
                        <BooleanDropdown
                            id="senior_citizen"
                            value={seniorCitizen}
                            onChange={setSeniorCitizen}
                            hasError={errors.seniorCitizen}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            isDisabled={true}
                            className="hidden"
                        />
                        <Input type="text" value={seniorCitizen?.value === true ? 'Yes' : 'No'} readonly disabled />
                        <p className="form-error-message">{errors.seniorCitizen}</p>
                    </div> */}

                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="date_of_birth" className="font-semibold text-gray-500">Date of Birth</label>
                        <Input
                            type="date"
                            id="date_of_birth"
                            value={dateOfBirth}
                            onChange={e => {
                                const { value } = e.target;
                                const age = getAge(value);

                                setDateOfBirth(value);
                                setSeniorCitizen(age > 60
                                    ? {
                                        'label': 'Yes',
                                        'value': true,
                                    }
                                    : {
                                        'label': 'No',
                                        'value': false,
                                    })
                            }}
                            hasError={errors.dateOfBirth}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.dateOfBirth}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="pwd" className="font-semibold text-gray-500">PWD</label>
                        <BooleanDropdown
                            id="pwd"
                            value={pwd}
                            onChange={setPwd}
                            hasError={errors.pwd}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.pwd}</p>
                    </div>
                </div>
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
                        <label htmlFor="client_type" className="font-semibold text-gray-500">Client Type</label>
                        <ClientTypeDropdown
                            id="client_type"
                            value={clientType}
                            onChange={setClientType}
                            hasError={errors.clientType}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.clientType}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="offense_category" className="font-semibold text-gray-500">Offense Category</label>
                        <OffenseCategoryDropdown
                            id="offense_category"
                            value={offenseCategory}
                            onChange={setOffenseCategory}
                            hasError={errors.offenseCategory}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.offenseCategory}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="supervision_start" className="font-semibold text-gray-500">Supervision Start</label>
                        <Input
                            type="date"
                            id="supervision_start"
                            {...bindSupervisionStart}
                            hasError={errors.supervisionStart}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.supervisionStart}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="supervision_end" className="font-semibold text-gray-500">Supervision End</label>
                        <Input
                            type="date"
                            id="supervision_end"
                            {...bindSupervisionEnd}
                            hasError={errors.supervisionEnd}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.supervisionEnd}</p>
                    </div>
                </div>
                {/* <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="client_remarks" className="font-semibold text-gray-500">Client Remarks</label>
                        <ClientRemarksDropdown
                            id="client_remarks"
                            value={clientRemarks}
                            onChange={setClientRemarks}
                            hasError={errors.clientRemarks}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.clientRemarks}</p>
                    </div>
                </div> */}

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
