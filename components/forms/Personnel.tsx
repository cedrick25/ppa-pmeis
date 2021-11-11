import axios from 'axios';
import { useState } from 'react';
import { useMutation } from 'react-query';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import Button from '../../components/partials/Button';
import GenderDropdown from '../../components/partials/GenderDropdown';
import RegionDropdown from '../../components/partials/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/FieldOfficeDropdown';
import PositionDropdown from '../../components/partials/PositionDropdown';
import UserTypeDropdown from '../../components/partials/UserTypeDropdown';
import BooleanDropdown from '../../components/partials/BooleanDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';

export default function Personnel({ id = null }) {

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: firstName, bind: bindFirstName, reset: resetFirstName } = useInput('');
    const { value: lastName, bind: bindLastName, reset: resetLastName } = useInput('');
    const { value: middleName, bind: bindMiddleName, reset: resetMiddleName } = useInput('');
    const { value: suffix, bind: bindSuffix, reset: resetSuffix } = useInput('');
    const { value: dateOfBirth, bind: bindDateOfBirth, reset: resetDateOfBirth } = useInput('');
    const { value: gender, setValue: setGender } = useInput('');
    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');
    const { value: userType, setValue: setUserType } = useInput('');
    const { value: position, setValue: setPosition } = useInput('');
    const { value: seniorCitizen, setValue: setSeniorCitizen } = useInput('');
    const { value: pwd, setValue: setPwd } = useInput('');
    const { value: emailAddress, bind: bindEmailAddress, reset: resetEmailAddress } = useInput('');
    const { value: contactNumber, bind: bindContactNumber, reset: resetContactNumber } = useInput('');
    const { value: password, bind: bindPassword, reset: resetPassword } = useInput('');
    const { value: passwordConfirmation, bind: bindPasswordConfirmation, reset: resetPasswordConfirmation } = useInput('');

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
                // resetName();
                // resetYear();
            } else {
                setStatus('Error');

                if (res.data.errors.app) {
                    setMessage(res.data.errors.app)
                } else {
                    setErrors(res.data.errors)
                }
            }
        },
        onError: error => {
            const { errors, message } = error.response.data;

            setStatus('Error');
            setMessage(errors
                ? Object.values(errors)
                : [message]
            );
        },
    });

    const updateRow = useMutation(data => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/user/update/${data.id}/${data.name}`), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Personnel has been Updated.');
                resetName();
                resetYear();
            } else {
                setStatus('Error');

                if (res.data.errors.app) {
                    setMessage(res.data.errors.app)
                } else {
                    setErrors(res.data.errors)
                }
            }
        },
        onError: error => {
            const { errors, message } = error.response.data;

            setStatus('Error');
            setMessage(errors
                ? Object.values(errors)
                : [message]
            );
        },
    });

    const onFormSubmit = e => {
        e.preventDefault();

        const fields = {
            firstName,
            lastName,
            middleName,
            suffix,
            dateOfBirth,
            gender: gender.value,
            fieldOffice: fieldOffice && fieldOffice.value,
            userType: userType.value,
            positionId: position.value,
            isSeniorCitizen: !!seniorCitizen.value,
            isPwd: !!pwd.value,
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
            ['fieldOffice', fields.fieldOffice, 'required', 'Field Office'],
            ['userType', fields.userType, 'required', 'User Type'],
            ['position', fields.positionId, 'required', 'Position'],
            ['seniorCitizen', seniorCitizen, 'required', 'Senior Citizen'],
            ['pwd', pwd, 'required', 'PWD'],
            ['emailAddress', fields.emailAddress, 'required', 'Email Address'],
            ['contactNumber', fields.contactNumber, 'required', 'Contact Number'],
            ['password', fields.password, 'required', 'Password'],
            ['passwordConfirmation', passwordConfirmation, 'required|matches[password]', 'Password Confirmation'],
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
                        <label htmlFor="first_name" className="font-semibold text-gray-500">First Name</label>
                        <Input 
                            type="text"
                            id="first_name"
                            {...bindFirstName}
                            hasError={errors.firstName}
                            placeholder="Juan"
                            // required                            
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
                            // required                            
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
                            // required                            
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
                            // required                            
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
                            {...bindDateOfBirth}
                            hasError={errors.dateOfBirth}
                            // required                            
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
                        />
                        <p className="form-error-message">{errors.gender}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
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
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="field_office" className="font-semibold text-gray-500">Field Office</label>
                        <FieldOfficeDropdown
                            id="field_office"
                            region={region && region.value}
                            value={fieldOffice}
                            onChange={setFieldOffice}
                            hasError={errors.fieldOffice}
                            isDisabled={!region}
                        />
                        <p className="form-error-message">{errors.fieldOffice}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="user_type" className="font-semibold text-gray-500">User Type</label>
                        <UserTypeDropdown
                            id="user_type"
                            value={userType}
                            onChange={setUserType}
                            hasError={errors.userType}
                        />
                        <p className="form-error-message">{errors.userType}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="position" className="font-semibold text-gray-500">Position</label>
                        <PositionDropdown
                            id="position"
                            value={position}
                            onChange={setPosition}
                            hasError={errors.position}
                        />
                        <p className="form-error-message">{errors.position}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="senior_citizen" className="font-semibold text-gray-500">Senior Citizen</label>
                        <BooleanDropdown
                            id="senior_citizen"
                            value={seniorCitizen}
                            onChange={setSeniorCitizen}
                            hasError={errors.seniorCitizen}
                        />
                        <p className="form-error-message">{errors.seniorCitizen}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="pwd" className="font-semibold text-gray-500">PWD</label>
                        <BooleanDropdown
                            id="pwd"
                            value={pwd}
                            onChange={setPwd}
                            hasError={errors.pwd}
                        />
                        <p className="form-error-message">{errors.pwd}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="email_address" className="font-semibold text-gray-500">Email Address</label>
                        <Input 
                            type="email"
                            id="email_address"
                            {...bindEmailAddress}
                            hasError={errors.emailAddress}
                            placeholder="user@probation.gov.ph"
                            // required                            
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
                            // required                            
                        />
                        <p className="form-error-message">{errors.contactNumber}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="password" className="font-semibold text-gray-500">Password</label>
                        <Input 
                            type="password"
                            id="password"
                            {...bindPassword}
                            hasError={errors.password}
                            placeholder="********"
                            // required                            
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
                            // required                            
                        />
                        <p className="form-error-message">{errors.passwordConfirmation}</p>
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
