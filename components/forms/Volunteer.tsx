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
import ReligionDropdown from '../../components/partials/dropdowns/ReligionDropdown';
import CivilStatusDropdown from '../../components/partials/dropdowns/CivilStatusDropdown';
import OccupationDropdown from '../../components/partials/dropdowns/OccupationDropdown';
import EducationalBackgroundDropdown from '../../components/partials/dropdowns/EducationalBackgroundDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';
import { getAge } from '../../utils/date';
import dayjs from 'dayjs';

export default function Volunteer({ id = null, viewOnly = false }: { id?: number | null }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: firstName, setValue: setFirstName, bind: bindFirstName, reset: resetFirstName } = useInput('');
    const { value: lastName, setValue: setLastName, bind: bindLastName, reset: resetLastName } = useInput('');
    const { value: middleName, setValue: setMiddleName, bind: bindMiddleName, reset: resetMiddleName } = useInput('');
    const { value: suffix, setValue: setSuffix, bind: bindSuffix, reset: resetSuffix } = useInput('');
    const { value: dateOfBirth, setValue: setDateOfBirth } = useInput('');
    const { value: gender, setValue: setGender } = useInput('');
    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');
    const { value: seniorCitizen, setValue: setSeniorCitizen } = useInput('');
    const { value: pwd, setValue: setPwd } = useInput('');
    const { value: tcTrained, setValue: setTcTrained } = useInput('');

    const { value: dateRecruited, setValue: setDateRecruited, bind: bindDateRecruited, reset: resetDateRecruited } = useInput('');
    const { value: recruitingOfficer, setValue: setRecruitingOfficer, bind: bindRecruitingOfficer, reset: resetRecruitingOfficer } = useInput('');
    const { value: age, setValue: setAge, bind: bindAge, reset: resetAge } = useInput('');
    const { value: birthPlace, setValue: setBirthPlace, bind: bindBirthPlace, reset: resetBirthPlace } = useInput('');

    const { value: civilStatus, setValue: setCivilStatus } = useInput('');
    const { value: religion, setValue: setReligion } = useInput('');
    const { value: occupation, setValue: setOccupation } = useInput('');
    const { value: educationAttainment, setValue: setEducationAttainment } = useInput('');

    const { value: presentAddress, setValue: setPresentAddress, bind: bindPresentAddress, reset: resetPresentAddress } = useInput('');
    const { value: height, setValue: setHeight, bind: bindHeight, reset: resetHeight } = useInput('');
    const { value: weight, setValue: setWeight, bind: bindWeight, reset: resetWeight } = useInput('');
    const { value: bloodType, setValue: setBloodType, bind: bindBloodType, reset: resetBloodType } = useInput('');

    const { value: contactNumber, setValue: setContactNumber, bind: bindContactNumber, reset: resetContactNumber } = useInput('');
    const { value: emailAddress, setValue: setEmailAddress, bind: bindEmailAddress, reset: resetEmailAddress } = useInput('');
    const { value: specialSkill, setValue: setSpecialSkill, bind: bindSpecialSkill, reset: resetSpecialSkill } = useInput('');
    const { value: emergencyName, setValue: setEmergencyName, bind: bindEmergencyName, reset: resetEmergencyName } = useInput('');
    const { value: emergencyNumber, setValue: setEmergencyNumber, bind: bindEmergencyNumber, reset: resetEmergencyNumber } = useInput('');
    // const { value: image, setValue: setImage, reset: resetImage } = useInput('');
    // const { value: applicantSignature, setValue: setApplicantSignature, reset: resetApplicantSignature } = useInput('');
    const { value: dateAccomplished, setValue: setDateAccomplished, bind: bindDateAccomplished, reset: resetDateAccomplished } = useInput('');
    // const { value: officerSignature, setValue: setOfficerSignature, reset: resetOfficerSignature } = useInput('');
    const { value: dateSigned, setValue: setDateSigned, bind: bindDateSigned, reset: resetDateSigned } = useInput('');
    const [vpaStatus, setVpaStatus] = useState('APPLICANT')
    const [dateAppointed, setDateAppointed] = useState(null)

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
    } = useQuery('volunteer', () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/volunteer/by/id/${id}`), {
        enabled: !!id,
        // retry: false,
        onSuccess: response => {
            const {
                first_name,
                middle_name,
                last_name,
                suffix,
                gender,
                date_of_birth,
                is_senior_citizen,
                is_pwd,
                field_office_id,
                date_recruited,
                recruiting_officer,
                age,
                birth_place,
                civil_status_id,
                religion_id,
                present_address,
                height,
                weight,
                blood_type,
                occupation_id,
                education_attainment_id,
                contact_number,
                email_address,
                special_skill,
                emergency_name,
                emergency_number,
                // image,
                // applicant_signature,
                date_accomplished,
                // officer_signature,
                date_signed,
                region_id,
                vpa_status,
                date_appointed,
                is_tc_trained,
            } = response.data.data;

            setFirstName(first_name);
            setMiddleName(middle_name);
            setLastName(last_name);
            setSuffix(suffix);
            setDateOfBirth(date_of_birth);
            setGender(gender);
            setRegion(region_id);
            setFieldOffice(field_office_id);
            setSeniorCitizen(!!parseInt(is_senior_citizen));
            setPwd(!!parseInt(is_pwd));
            setTcTrained(!!parseInt(is_tc_trained));

            setDateRecruited(dayjs(date_recruited).format('YYYY-MM-DD'));
            setRecruitingOfficer(recruiting_officer);
            setAge(age);
            setBirthPlace(birth_place);
            setCivilStatus(civil_status_id);
            setReligion(religion_id);
            setPresentAddress(present_address);
            setHeight(height);
            setWeight(weight);
            setBloodType(blood_type);
            setOccupation(occupation_id);
            setEducationAttainment(education_attainment_id);
            setContactNumber(contact_number);
            setEmailAddress(email_address);
            setSpecialSkill(special_skill);
            setEmergencyName(emergency_name);
            setEmergencyNumber(emergency_number);
            // setImage(image);
            // setApplicantSignature(applicant_signature);
            setDateAccomplished(dayjs(date_accomplished).format('YYYY-MM-DD'));
            // setOfficerSignature(officer_signature);
            setDateSigned(dayjs(date_signed).format('YYYY-MM-DD'));
            setVpaStatus(vpa_status)
            setDateAppointed(date_appointed)
        },
        onError: () => router.push('/volunteers'),
    });

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/volunteer/create`, data), {
        onSuccess: res => {
            document?.getElementById('mainContainer')?.scrollTo(0, 0);

            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Applicant has been added.');

                resetFirstName();
                resetLastName();
                resetMiddleName();
                resetSuffix();
                setDateOfBirth('');
                setGender(null);
                setRegion(null);
                setFieldOffice(null);
                setSeniorCitizen(null);
                setPwd(null);
                setTcTrained(null);

                resetDateRecruited();
                resetRecruitingOfficer();
                resetAge();
                resetBirthPlace();
                setCivilStatus(null);
                setReligion(null);
                resetPresentAddress();
                resetHeight();
                resetWeight();
                resetBloodType();
                setOccupation(null);
                setEducationAttainment(null);
                resetContactNumber();
                resetEmailAddress();
                resetSpecialSkill();
                resetEmergencyName();
                resetEmergencyNumber();
                // resetImage();
                // resetApplicantSignature();
                resetDateAccomplished();
                // resetOfficerSignature();
                resetDateSigned();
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

    const updateRow = useMutation(({ id, ...payload } = data) => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/volunteer/update/${id}`, payload), {
        onSuccess: res => {
            document?.getElementById('mainContainer')?.scrollTo(0, 0);

            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Volunteer has been updated.');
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
            dateOfBirth,
            gender: gender && (typeof gender === 'object' ? gender.value : gender),
            // region: region && (typeof region === 'object' ? region.value : region),
            fieldOfficeId: fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
            isSeniorCitizen: seniorCitizen && (typeof seniorCitizen === 'object' ? !!(seniorCitizen.value) : seniorCitizen),
            isPwd: pwd && (typeof pwd === 'object' ? !!(pwd.value) : pwd),
            isTcTrained: pwd && (typeof tcTrained === 'object' ? !!(tcTrained.value) : tcTrained),

            dateRecruited,
            recruitingOfficer,
            age,
            birthPlace,
            civilStatus: civilStatus && (typeof civilStatus === 'object' ? civilStatus.value : civilStatus),
            religion: religion && (typeof religion === 'object' ? religion.value : religion),
            presentAddress,
            height,
            weight,
            bloodType,
            occupation: occupation && (typeof occupation === 'object' ? occupation.value : occupation),
            educationAttainment: educationAttainment && (typeof educationAttainment === 'object' ? educationAttainment.value : educationAttainment),
            contactNumber,
            emailAddress,
            specialSkill,
            emergencyName,
            emergencyNumber,
            // image,
            // applicantSignature,
            dateAccomplished,
            // officerSignature,
            dateSigned,
            vpaStatus,
            dateAppointed,
        };

        console.log(fields);

        const validationConfig = [
            ['firstName', fields.firstName, 'required', 'First Name'],
            ['lastName', fields.lastName, 'required', 'Last Name'],
            ['middleName', fields.middleName, null, 'Middle Name'],
            ['suffix', fields.suffix, null, 'Suffix'],
            ['dateOfBirth', fields.dateOfBirth, 'required', 'Date of Birth'],
            ['gender', fields.gender, 'required', 'Gender'],
            ['region', region, 'required', 'Region'],
            ['fieldOffice', fields.fieldOfficeId, 'required', 'Field Office'],
            ['seniorCitizen', seniorCitizen, 'required', 'Senior Citizen'],
            ['pwd', pwd, 'required', 'PWD'],
            ['tcTrained', tcTrained, 'required', 'TC Trained'],

            ['dateRecruited', fields.dateRecruited, 'required'],
            ['recruitingOfficer', fields.recruitingOfficer, 'required'],
            ['age', fields.age, 'required'],
            ['birthPlace', fields.birthPlace, 'required'],
            ['civilStatus', fields.civilStatus, 'required'],
            ['religion', fields.religion, 'required'],
            ['presentAddress', fields.presentAddress, 'required'],
            ['height', fields.height, 'required'],
            ['weight', fields.weight, 'required'],
            ['bloodType', fields.bloodType, 'required'],
            ['occupation', fields.occupation, 'required'],
            ['educationAttainment', fields.educationAttainment, 'required'],
            ['contactNumber', fields.contactNumber, 'required'],
            ['emailAddress', fields.emailAddress, 'required'],
            ['specialSkill', fields.specialSkill, 'required'],
            ['emergencyName', fields.emergencyName, 'required'],
            ['emergencyNumber', fields.emergencyNumber, 'required'],
            // ['image', fields.image, id ? null : 'required'],
            // ['applicantSignature', fields.applicantSignature, id ? null : 'required'],
            ['dateAccomplished', fields.dateAccomplished, 'required'],
            // ['officerSignature', fields.officerSignature, id ? null : 'required'],
            ['dateSigned', fields.dateSigned, 'required'],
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
                        <label htmlFor="date_of_birth" className="font-semibold text-gray-500">Date of Birth</label>
                        <Input
                            type="date"
                            id="date_of_birth"
                            value={dateOfBirth}
                            onChange={e => {
                                const { value } = e.target;
                                const age = getAge(value);

                                setDateOfBirth(value);
                                setAge(age);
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
                        <label htmlFor="place_of_birth" className="font-semibold text-gray-500">Place of Birth</label>
                        <Input
                            type="text"
                            id="place_of_birth"
                            {...bindBirthPlace}
                            hasError={errors.birthPlace}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.birthPlace}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="age" className="font-semibold text-gray-500">Age</label>
                        <Input
                            type="number"
                            id="age"
                            {...bindAge}
                            hasError={errors.age}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            disabled
                            required
                        />
                        <p className="form-error-message">{errors.age}</p>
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
                        />
                        <p className="form-error-message">{errors.seniorCitizen}</p>
                    </div> */}
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="tcTrained" className="font-semibold text-gray-500">TC Trained</label>
                        <BooleanDropdown
                            id="tcTrained"
                            value={tcTrained}
                            onChange={setTcTrained}
                            hasError={errors.tcTrained}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.tcTrained}</p>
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
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="civil_status" className="font-semibold text-gray-500">Civil Status</label>
                        <CivilStatusDropdown
                            id="civil_status"
                            value={civilStatus}
                            onChange={setCivilStatus}
                            hasError={errors.civilStatus}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.civilStatus}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="religion" className="font-semibold text-gray-500">Religion</label>
                        <ReligionDropdown
                            id="religion"
                            value={religion}
                            onChange={setReligion}
                            hasError={errors.religion}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.religion}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="present_address" className="font-semibold text-gray-500">Present Address</label>
                        <Input
                            type="text"
                            id="present_address"
                            {...bindPresentAddress}
                            hasError={errors.presentAddress}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.presentAddress}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/3 flex flex-col space-y-2 mt-3">
                        <label htmlFor="blood_type" className="font-semibold text-gray-500">Blood Type</label>
                        <Input
                            type="text"
                            id="blood_type"
                            {...bindBloodType}
                            hasError={errors.bloodType}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.bloodType}</p>
                    </div>
                    <div className="w-full md:w-1/3 flex flex-col space-y-2 mt-3">
                        <label htmlFor="weight" className="font-semibold text-gray-500">Weight (kg)</label>
                        <Input
                            type="number"
                            id="weight"
                            {...bindWeight}
                            hasError={errors.weight}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.weight}</p>
                    </div>
                    <div className="w-full md:w-1/3 flex flex-col space-y-2 mt-3">
                        <label htmlFor="height" className="font-semibold text-gray-500">Height (cm)</label>
                        <Input
                            type="number"
                            id="height"
                            {...bindHeight}
                            hasError={errors.height}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.height}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="occupation" className="font-semibold text-gray-500">Occupation</label>
                        <OccupationDropdown
                            id="occupation"
                            value={occupation}
                            onChange={setOccupation}
                            hasError={errors.occupation}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.occupation}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="educationAttainment" className="font-semibold text-gray-500">Educational Attainment</label>
                        <EducationalBackgroundDropdown
                            id="educationAttainment"
                            value={educationAttainment}
                            onChange={setEducationAttainment}
                            hasError={errors.educationAttainment}
                            isLoading={isLoading}
                            isDisabled={viewOnly}
                        />
                        <p className="form-error-message">{errors.educationAttainment}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="contact_number" className="font-semibold text-gray-500">Contact Number</label>
                        <Input
                            type="number"
                            id="contact_number"
                            {...bindContactNumber}
                            hasError={errors.contactNumber}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.contactNumber}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="emailAddress" className="font-semibold text-gray-500">Email Address</label>
                        <Input
                            type="email"
                            id="emailAddress"
                            {...bindEmailAddress}
                            hasError={errors.emailAddress}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.emailAddress}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="special_skills" className="font-semibold text-gray-500">Special Skills</label>
                        <Input
                            type="text"
                            id="special_skills"
                            {...bindSpecialSkill}
                            hasError={errors.specialSkill}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.specialSkill}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="emergencyName" className="font-semibold text-gray-500">Emergency Person</label>
                        <Input
                            type="text"
                            id="emergencyName"
                            {...bindEmergencyName}
                            hasError={errors.emergencyName}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.emergencyName}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="emergencyNumber" className="font-semibold text-gray-500">Emergency Contact</label>
                        <Input
                            type="number"
                            id="emergencyNumber"
                            {...bindEmergencyNumber}
                            hasError={errors.emergencyNumber}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.emergencyNumber}</p>
                    </div>
                </div>

                {/* <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="image" className="font-semibold text-gray-500">ID Picture</label>
                        <Input
                            type="file"
                            accept="image/*"
                            id="image"
                            // value={image}
                            // onChange={setImage}
                            onChange={e => setImage(e.target.value)}
                            hasError={errors.image}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        // required
                        />
                        <p className="form-error-message">{errors.image}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="applicantSignature" className="font-semibold text-gray-500">Applicant's Signature</label>
                        <Input
                            type="file"
                            accept="image/*"
                            id="applicantSignature"
                            // value={applicantSignature}
                            // onChange={setApplicantSignature}
                            onChange={e => setApplicantSignature(e.target.value)}
                            hasError={errors.applicantSignature}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        // required
                        />
                        <p className="form-error-message">{errors.applicantSignature}</p>
                    </div>
                </div> */}

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="date_accomplished" className="font-semibold text-gray-500">Date Accomplished</label>
                        <Input
                            type="date"
                            id="date_accomplished"
                            {...bindDateAccomplished}
                            hasError={errors.dateAccomplished}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.dateAccomplished}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="date_recruited" className="font-semibold text-gray-500">Date Recruited</label>
                        <Input
                            type="date"
                            id="date_recruited"
                            {...bindDateRecruited}
                            hasError={errors.dateRecruited}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.dateRecruited}</p>
                    </div>
                </div>
                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="recruitingOfficer" className="font-semibold text-gray-500">Recruiting Officer</label>
                        <Input
                            type="text"
                            id="recruitingOfficer"
                            {...bindRecruitingOfficer}
                            hasError={errors.recruitingOfficer}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.recruitingOfficer}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="dateSigned" className="font-semibold text-gray-500">Date Signed</label>
                        <Input
                            type="date"
                            id="dateSigned"
                            {...bindDateSigned}
                            hasError={errors.dateSigned}
                            isLoading={isLoading}
                            disabled={viewOnly}
                            required
                        />
                        <p className="form-error-message">{errors.dateSigned}</p>
                    </div>
                    {/* <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="officerSignature" className="font-semibold text-gray-500">Officers Signature</label>
                        <Input
                            type="file"
                            accept="image/*"
                            id="officerSignature"
                            // value={officerSignature}
                            // onChange={setOfficerSignature}
                            onChange={e => setOfficerSignature(e.target.value)}
                            hasError={errors.officerSignature}
                            isLoading={isLoading}
                            disabled={viewOnly}
                        // required
                        />
                        <p className="form-error-message">{errors.officerSignature}</p>
                    </div> */}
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
        </form >
    );
}
