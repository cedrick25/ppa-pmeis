import axios from 'axios';
import { useState } from 'react';
import { useMutation } from 'react-query';
import { useInput } from '../../hooks/input-hook';
import Button from '../../components/partials/Button';
import GenderDropdown from '../../components/partials/GenderDropdown';
import RegionDropdown from '../../components/partials/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/FieldOfficeDropdown';
import PositionDropdown from '../../components/partials/PositionDropdown';
import UserTypeDropdown from '../../components/partials/UserTypeDropdown';
import BooleanDropdown from '../../components/partials/BooleanDropdown';
import Alert from '../../components/partials/Alert';
import cn from 'classnames';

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

    const validateForm = callback => {
        const validationErrors = {};

        // if (!firstName) validationErrors.firstName = 'is '
        // if (!lastName) validationErrors.lastName = 'is '
        // if (!middleName) validationErrors.middleName = 'is required'
        // if (!suffix) validationErrors.suffix = 'is required'
        // if (!dateOfBirth) validationErrors.dateOfBirth = 'is required'
        // if (!gender) validationErrors.gender = 'is required'
        // if (!region) validationErrors.region = 'is required'
        // if (!fieldOffice) validationErrors.fieldOffice = 'is required'
        // if (!userType) validationErrors.userType = 'is required'
        // if (!position) validationErrors.position = 'is required'
        // if (!seniorCitizen) validationErrors.seniorCitizen = 'is required'
        // if (!pwd) validationErrors.pwd = 'is required'
        // if (!emailAddress) validationErrors.emailAddress = 'is required'
        // if (!contactNumber) validationErrors.contactNumber = 'is required'
        // if (!password) validationErrors.password = 'Password is required'
        // if (!passwordConfirmation) validationErrors.passwordConfirmation = 'Password Confirmation is required'

        setErrors(validationErrors);

        console.log(validationErrors)

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/register`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Personnel has been Created.');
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
            fieldOffice: parseInt(fieldOffice),
            userType,
            positionId: parseInt(0),
            isSeniorCitizen: !!seniorCitizen.value,
            isPwd: !!pwd.value,
            emailAddress,
            contactNumber,
            password,
            userAccountId: 0,
            status: 1,
        };

        // Send request to API
        validateForm(() => id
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
                        <input type="text"
                            name="first_name"
                            className={cn('form-input', {
                                'border-red-400 outline-none shadow-none': errors.firstName
                            })}
                            {...bindFirstName}
                            placeholder=""
                            autoComplete="off"
                            autoCapitalize="off"
                        // required                            
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="last_name" className="font-semibold text-gray-500">Last Name</label>
                        <input type="text"
                            name="last_name"
                            className={cn('form-input', {
                                'border-red-400 outline-none shadow-none': errors.lastName
                            })}
                            {...bindLastName}
                            placeholder=""
                            autoComplete="off"
                            autoCapitalize="off"
                        // required                            
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.lastName}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="middle_name" className="font-semibold text-gray-500">Middle Name</label>
                        <input type="text"
                            name="middle_name"
                            className={cn('form-input', {
                                'border-red-400 outline-none shadow-none': errors.middleName
                            })}
                            {...bindMiddleName}
                            placeholder=""
                            autoComplete="off"
                            autoCapitalize="off"
                        // required                            
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.middleName}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="suffix" className="font-semibold text-gray-500">Suffix</label>
                        <input type="text"
                            name="suffix"
                            className={cn('form-input', {
                                'border-red-400 outline-none shadow-none': errors.suffix
                            })}
                            {...bindSuffix}
                            placeholder=""
                            autoComplete="off"
                            autoCapitalize="off"
                        // required                            
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.suffix}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="date_of_birth" className="font-semibold text-gray-500">Date of Birth</label>
                        <input type="date"
                            name="date_of_birth"
                            className={cn('form-input', {
                                'border-red-400 outline-none shadow-none': errors.dateOfBirth
                            })}
                            {...bindDateOfBirth}
                            placeholder=""
                            autoComplete="off"
                            autoCapitalize="off"
                        // required                            
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.dateOfBirth}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="gender" className="font-semibold text-gray-500">Gender</label>
                        <GenderDropdown
                            value={gender}
                            onChange={setGender}
                            hasError={errors.gender}
                            isRequired={true}
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.gender}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="region" className="font-semibold text-gray-500">Region</label>
                        <RegionDropdown
                            value={region}
                            onChange={e => {
                                setRegion(e);
                                setFieldOffice(null);
                            }}
                            hasError={errors.region}
                            isRequired={true}
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.region}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="first_name" className="font-semibold text-gray-500">Field Office</label>
                        <FieldOfficeDropdown
                            region={region && region.value}
                            value={fieldOffice}
                            onChange={setFieldOffice}
                            hasError={errors.fieldOffice}
                            isDisabled={!region}
                            isRequired={true}
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.fieldOffice}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="user_type" className="font-semibold text-gray-500">User Type</label>
                        <UserTypeDropdown
                            value={userType}
                            onChange={setUserType}
                            hasError={errors.userType}
                            isRequired={true}
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.userType}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="position" className="font-semibold text-gray-500">Position</label>
                        <PositionDropdown
                            value={position}
                            onChange={setPosition}
                            hasError={errors.position}
                            isRequired={true}
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.position}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="senior_citizen" className="font-semibold text-gray-500">Senior Citizen</label>
                        <BooleanDropdown
                            value={seniorCitizen}
                            onChange={setSeniorCitizen}
                            hasError={errors.seniorCitizen}
                            isRequired={true}
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.seniorCitizen}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="pwd" className="font-semibold text-gray-500">PWD</label>
                        <BooleanDropdown
                            value={pwd}
                            onChange={setPwd}
                            hasError={errors.pwd}
                            isRequired={true}
                        />
                        <p className="text-red-500 text-xs font-semibold">{errors.pwd}</p>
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
