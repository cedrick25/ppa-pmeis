import axios from 'axios';
import {
    useState,
    useEffect
} from 'react';
import { useMutation, useQuery } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import Button from '../../components/partials/Button';
import GenderDropdown from '../../components/partials/dropdowns/GenderDropdown';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown';
import PositionDropdown from '../../components/partials/dropdowns/PositionDropdown';
import UserTypeDropdown from '../../components/partials/dropdowns/UserTypeDropdown';
import BooleanDropdown from '../../components/partials/dropdowns/BooleanDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';
import { getAge } from '../../utils/date';
import dayjs from 'dayjs'

export default function Personnel({ id = null, viewOnly = false }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: firstName, setValue: setFirstName, bind: bindFirstName, reset: resetFirstName } = useInput('');
    const { value: lastName, setValue: setLastName, bind: bindLastName, reset: resetLastName } = useInput('');
    const { value: middleName, setValue: setMiddleName, bind: bindMiddleName, reset: resetMiddleName } = useInput('');
    const { value: suffix, setValue: setSuffix, bind: bindSuffix, reset: resetSuffix } = useInput('');
    const { value: dateOfBirth, setValue: setDateOfBirth, reset: resetDateOfBirth } = useInput('');
    const { value: gender, setValue: setGender } = useInput('');
    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');
    const { value: userType, setValue: setUserType } = useInput('');
    const { value: position, setValue: setPosition } = useInput('');
    const { value: seniorCitizen, setValue: setSeniorCitizen, reset: resetSeniorCitizen } = useInput('');
    const { value: pwd, setValue: setPwd } = useInput('');
    const { value: emailAddress, bind: bindEmailAddress, setValue: setEmailAddress, reset: resetEmailAddress } = useInput('');
    const { value: contactNumber, bind: bindContactNumber, setValue: setContactNumber, reset: resetContactNumber } = useInput('');
    const { value: password, bind: bindPassword, reset: resetPassword } = useInput('');
    const { value: passwordConfirmation, bind: bindPasswordConfirmation, reset: resetPasswordConfirmation } = useInput('');

    // useEffect(() => {
    //     if (session?.user?.roles && !Object.values(session.user.roles).includes('NATIONAL_DIRECTOR')) {
    //         setRegion({ value: session?.regionId, label: session?.regionId });
    //         setUserType({ value: 'FIELD_OFFICER', label: 'Field Officer' });
    //     }
    // }, [session]);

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
    } = useQuery('personnel', () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/user/${id}`), {
        enabled: !!id,
        // retry: false,
        onSuccess: response => {
            if (!response.data.data) {
                router.push('/personnel')
            } else {
                const {
                    first_name,
                    middle_name,
                    last_name,
                    user_type,
                    email_address,
                    contact_number,
                    position_id,
                    suffix,
                    gender,
                    date_of_birth,
                    is_senior_citizen,
                    is_pwd,
                    field_office_id,
                    region_id,
                } = response.data.data;

                setFirstName(first_name);
                setMiddleName(middle_name);
                setLastName(last_name);
                setUserType(user_type);
                setEmailAddress(email_address);
                setContactNumber(contact_number);
                setPosition(position_id);
                setSuffix(suffix);
                setDateOfBirth(dayjs(date_of_birth).format('YYYY-MM-DD'));
                setGender(gender);
                setRegion(region_id);
                setFieldOffice(field_office_id);
                setSeniorCitizen(!!parseInt(is_senior_citizen));
                setPwd(is_pwd);
            }
        },
        onError: () => router.push('/personnel'),
    });

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/register`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Personnel has been Created.');

                resetFirstName();
                resetLastName();
                resetMiddleName();
                resetSuffix();
                resetDateOfBirth();
                setGender(null);
                setRegion(null);
                setFieldOffice(null);
                setUserType(null);
                setPosition(null);
                resetSeniorCitizen();
                setPwd(null);
                resetEmailAddress();
                resetContactNumber();
                resetPassword();
                resetPasswordConfirmation();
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

    const updateRow = useMutation(({ id, ...payload } = data) => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/user/update/${id}`, payload), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Personnel has been Updated.');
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

        const isEditing = !id ? 'required' : '';
        const selectedUserType = userType && (typeof userType === 'object' ? userType.value : userType)
        const isFieldOfficer = selectedUserType === 'FO'

        const fields = {
            firstName,
            lastName,
            middleName,
            suffix,
            dateOfBirth,
            gender: gender && (typeof gender === 'object' ? gender.value : gender),
            region: region && (typeof region === 'object' ? region.value : region),
            fieldOffice: fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
            // fieldOffice: !isFieldOfficer ? null : (fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice)),
            userType: selectedUserType,
            positionId: position && (typeof position === 'object' ? position.value : position),
            isSeniorCitizen: seniorCitizen && (typeof seniorCitizen === 'object' ? !!(seniorCitizen.value) : seniorCitizen),
            isPwd: pwd && (typeof pwd === 'object' ? !!(pwd.value) : pwd),
            emailAddress,
            contactNumber,
            password,
            userAccountId: 0,
            status: 1,
        };

        const validationConfig = [
            ['firstName', fields.firstName, 'required', 'First Name'],
            ['lastName', fields.lastName, 'required', 'Last Name'],
            ['middleName', fields.middleName, null, 'Middle Name'],
            ['suffix', fields.suffix, null, 'Suffix'],
            ['dateOfBirth', fields.dateOfBirth, 'required', 'Date of Birth'],
            ['gender', fields.gender, 'required', 'Gender'],
            ['region', region, 'required', 'Region'],
            ['fieldOffice', fieldOffice, 'required', 'Field Office'],
            // ['fieldOffice', fields.fieldOffice, !isFieldOfficer ? '' : 'required', 'Field Office'],
            ['userType', fields.userType, 'required', 'User Type'],
            ['position', fields.positionId, 'required', 'Position'],
            ['seniorCitizen', seniorCitizen, 'required', 'Senior Citizen'],
            ['pwd', pwd, 'required', 'PWD'],
            ['emailAddress', fields.emailAddress, 'required', 'Email Address'],
            // ['contactNumber', fields.contactNumber, 'required', 'Contact Number'],
            ['password', fields.password, isEditing, 'Password'],
            ['passwordConfirmation', passwordConfirmation, `${isEditing}|matches[password]`, 'Password Confirmation'],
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
                </div>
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
                <div className="md:flex md:space-x-5">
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
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="position" className="font-semibold text-gray-500">Position</label>
                        <PositionDropdown
                            id="position"
                            value={position}
                            onChange={setPosition}
                            hasError={errors.position}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.position}</p>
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
                {/* {
                    session?.hasRegionDropdown */}
                {
                    <div className="md:flex md:space-x-5">
                        <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label htmlFor="user_type" className="font-semibold text-gray-500">User Type</label>
                            <UserTypeDropdown
                                id="user_type"
                                value={userType}
                                onChange={setUserType}
                                hasError={errors.userType}
                                isLoading={isLoading}
                                isDisabled={viewOnly}
                            />
                            <p className="form-error-message">{errors.userType}</p>
                        </div>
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
                    </div>
                }
                {/* {
                    (userType && (typeof userType === 'object' ? userType.value : userType)) === 'FIELD_OFFICER'
                    && <div className="md:flex md:space-x-5"> */}
                {
                    session?.hasFieldOfficeDropdown
                    && <div className="md:flex md:space-x-5">
                        <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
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
                    </div>
                }

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="email_address" className="font-semibold text-gray-500">Email Address</label>
                        <Input
                            type="email"
                            id="email_address"
                            {...bindEmailAddress}
                            hasError={errors.emailAddress}
                            placeholder="user@probation.gov.ph"
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.emailAddress}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="contact_number" className="font-semibold text-gray-500">Contact Number</label>
                        <Input
                            type="text"
                            id="contact_number"
                            {...bindContactNumber}
                            hasError={errors.contactNumber}
                            placeholder="09123456789"
                            minLength="11"
                            maxLength="11"
                            pattern="[0][9][0-9]{9}"
                            title="Please enter a valid mobile number e.g. 09123456789"
                            isLoading={isLoading}
                            disabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.contactNumber}</p>
                    </div>
                </div>
                {!viewOnly &&
                    <>
                        <div className="md:flex md:space-x-5">
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="password" className="font-semibold text-gray-500">Password</label>
                                <Input
                                    type="password"
                                    id="password"
                                    {...bindPassword}
                                    hasError={errors.password}
                                    placeholder="********"
                                    isLoading={isLoading}
                                    disabled={viewOnly}
                                    required={!id}
                                />
                                <p className="form-error-message">{errors.password}</p>
                            </div>
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="password_confirmation" className="font-semibold text-gray-500">Confirm Password</label>
                                <Input
                                    type="password"
                                    id="password_confirmation"
                                    {...bindPasswordConfirmation}
                                    hasError={errors.passwordConfirmation}
                                    placeholder="********"
                                    isLoading={isLoading}
                                    disabled={viewOnly}
                                    required={!id}
                                />
                                <p className="form-error-message">{errors.passwordConfirmation}</p>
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
                    </>
                }
            </div>
        </form >
    );
}
