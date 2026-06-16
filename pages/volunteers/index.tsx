import { useState, useEffect } from 'react';
import { useQuery, useMutation } from 'react-query';
import { useSession } from 'next-auth/react';
import axios from 'axios';
// import { GetServerSideProps } from 'next';
import Link from 'next/link';
import dayjs from 'dayjs';
import ProtectedRoute from '../../components/layouts/ProtectedRoute';
// import SearchBox from '../../components/partials/SearchBox';
import TableLoader from '../../components/partials/placeholders/TableLoader';
import Block from '../../components/partials/placeholders/Block';
import DeleteLink from '../../components/partials/DeleteLink';
import EditLink from '../../components/partials/EditLink';
import Modal from '../../components/partials/Modal';
import Button from '../../components/partials/Button';
// import Input from '../../components/partials/Input';
import Pagination from '../../components/partials/Pagination';
// import { alertIcon } from '../../components/partials/Alert';
import { validate } from '../../utils/validation'
import CreateButton from '../../components/partials/CreateButton';
import cn from 'classnames';
import { USER_ACCESS } from '../../utils/access';
import ViewLink from '../../components/partials/ViewLink';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown';
import AppointmentModal from '../../components/partials/AppointmentModal';

export default function Volunteers(props) {
    const { data: session } = useSession();
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;
    const [pageNo, setPageNo] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');
    const [vpaStatus, setVpaStatus] = useState('APPLICANT');

    const [region, setRegion] = useState()
    const [fieldOffice, setFieldOffice] = useState()

    useEffect(() => {
        if (session?.userRole) {
            if (!session?.hasRegionDropdown) {
                setRegion({ value: session?.regionId, label: session?.regionId })

                if (!session?.hasFieldOfficeDropdown) {
                    setFieldOffice({
                        value: session?.fieldOfficeId,
                        label: session?.fieldOfficeId,
                    })
                }
            }
        }
    }, [session])

    // On page change callback
    const changePage = data => setPageNo(Math.ceil(data.selected + 1));

    // Fetch data
    const getVolunteers = (vpaStatus, pageNo, searchQuery, fieldOffice) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/volunteer/${vpaStatus}/${pageNo}/${pageLength}`, { params: { field_office_id: fieldOffice?.value } });

    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(
        ['volunteers', vpaStatus, pageNo, searchQuery, fieldOffice],
        () => getVolunteers(vpaStatus, pageNo, searchQuery, fieldOffice),
        {
            // initialData: props.quarters,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    // Delete confirmation modal
    const [reason, setReason] = useState();
    const [dateIndorsed, setDateIndorsed] = useState();
    const [statusList, setStatusList] = useState([])

    const [errors, setErrors] = useState('');
    const [id, setId] = useState('');

    // const [isWarningVisible, setIsWarningVisible] = useState(false);
    const [isOperationVisible, setIsOperationVisible] = useState(false);
    // const [isIdVisible, setIsIdVisible] = useState(false);
    // const [isCertificateVisible, setIsCertificateVisible] = useState(false);

    const updateStatus = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/volunteer/update-volunteer-status`, data));

    const renewEarly = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/volunteer/update-date-appointed/${data.id}`));

    const createOperation = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/operations/create`, data), {
        onSuccess: () => {
            setReason('');
            setDateIndorsed('');
            setIsOperationVisible(false);
            refetch();
        },
    });

    const downloadCertificate = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/generate-cert`, data), {
        onSuccess: res => {
            const file = res.data;
            const fileData = file.split('"mark.pdf"')[2].replace("\\r\\n\\r\\n", '');
            const fileStr = 'data:application/pdf;base64,' + fileData;
            const tempLink = document.createElement('a');

            tempLink.href = fileStr;
            tempLink.setAttribute('download', 'VPA Certificate.pdf');
            tempLink.setAttribute('target', '_blank');
            document.body.appendChild(tempLink);
            tempLink.click();
            tempLink.remove();
        },
    });

    // const downloadId = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/generate-id/${data.id}`, data), {
    //     onSuccess: res => {
    //         const file = res.data;
    //         const fileData = file.split('"mark.pdf"')[2].replace("\\r\\n\\r\\n", '');
    //         const fileStr = 'data:application/pdf;base64,' + fileData;
    //         const tempLink = document.createElement('a');

    //         tempLink.href = fileStr;
    //         tempLink.setAttribute('download', 'VPA ID.pdf');
    //         tempLink.setAttribute('target', '_blank');
    //         document.body.appendChild(tempLink);
    //         tempLink.click();
    //         tempLink.remove();

    //         setCode('')
    //         setAdministrator('')
    //         setIsIdVisible(false)
    //     },
    // });


    const validateForm = (config: ValidationItems, callback: () => void) => {
        const validationErrors = validate(config)

        setErrors(validationErrors)

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback()
        }
    }

    const onVpaDrop = e => {
        e.preventDefault()

        const validationConfig = [
            ['reason', reason, 'required', 'Reason for Dropping'],
        ]

        // Send request to API
        validateForm(validationConfig, () => changeStatus(id, 'DROPPED', dateIndorsed))
    }

    // const onDownloadId = e => {
    //     e.preventDefault()

    //     const validationConfig = [
    //         ['code', code, 'required', 'Code'],
    //         ['administrator', administrator, 'required', 'Administrator Name'],
    //     ]

    //     // Send request to API
    //     validateForm(validationConfig, () => downloadId.mutate({
    //         'volunteer_id': id,
    //         code,
    //         administrator,
    //     }))
    // }

    // const onDownloadCert = e => {
    //     e.preventDefault()

    //     const validationConfig = [
    //         ['code', code, 'required', 'Code'],
    //         ['administrator', administrator, 'required', 'Administrator Name'],
    //     ]

    //     // Send request to API
    //     validateForm(validationConfig, () => downloadCertificate.mutate({
    //         'volunteer_id': id,
    //         code,
    //         administrator,
    //     }))
    // }

    const changeStatus = (id, status, dateIndorsed = null) => {
        const currentDate = dayjs().format('YYYY-MM-DD')
        const statusParams = {
            id,
            status,
        }
        const operationParams = {
            volunteerId: id,
            status,
            date: currentDate,
        }

        // ENDORSED -> APPOINTED
        if (status === 'APPOINTED') {
            statusParams.dateAppointed = currentDate
        }

        // ANY STATUS -> DROPPED
        if (dateIndorsed) {
            operationParams.dateEndorsed = dateIndorsed
        }

        updateStatus.mutate(statusParams);
        createOperation.mutate(operationParams);
    };

    const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
    const [volunteerId, setVolunteerId] = useState(0);

    const handleAppointment = (volunteerId: number) => {
        setVolunteerId(volunteerId);
        setIsAppointmentModalOpen(true);
    }

    useEffect(() => {
        if (session?.user?.roles) {
            let visibleToAll = [
                'APPOINTED',
                'DROPPED',
                // 'EXPIRING',
            ]

            if (USER_ACCESS.VOLUNTEERS.EXPIRING.includes(session?.userRole)) {
                visibleToAll = [...visibleToAll, 'EXPIRING']
            }

            if (session.user.roles.role !== 'NATIONAL_DIRECTOR') {
                if (session.user.roles.role !== 'CSD') {
                    if (session.user.roles.role !== 'REGIONAL_DIRECTOR') {
                        // FIELD OFFICER
                        setStatusList([
                            'APPLICANT',
                            'COMPLETED',
                            ...visibleToAll
                        ])
                    } else {
                        // REGIONAL DIRECTOR
                        setStatusList([
                            'COMPLETED',
                            'ENDORSED',
                            ...visibleToAll
                        ])
                        setVpaStatus('COMPLETED')
                    }
                } else {
                    // CSD
                    setStatusList([
                        'ENDORSED',
                        ...visibleToAll
                    ])
                    setVpaStatus('ENDORSED')
                }
            } else {
                // NATIONAL DIRECTOR
                setStatusList([
                    'APPLICANT',
                    'COMPLETED',
                    'ENDORSED',
                    ...visibleToAll
                ])
            }
        }
    }, [session]);

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.VOLUNTEERS.VIEW}>
            <h1 className="page-title">Volunteers (I.C.1 - I.C.2)</h1>
            <div className="flex justify-between pb-5">
                <div className="flex space-x-3">
                    {
                        statusList.map(status =>
                            <Button
                                onClick={() => setVpaStatus(status)}
                                className={cn({ 'text-white bg-emerald-500': status === vpaStatus })}
                            >
                                {status}
                            </Button>
                        )
                    }
                </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-end pb-5 space-x-3 space-y-3">
                <div className="flex w-full md:w-6/12 xl:w-4/12 gap-3 text-sm">
                    {session?.hasRegionDropdown && (
                        <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label
                                htmlFor="region"
                                className="font-semibold text-gray-500"
                            >
                                Region
                            </label>
                            <RegionDropdown
                                id="region"
                                value={region}
                                onChange={(e) => {
                                    setRegion(e)
                                    setFieldOffice(null)
                                }}
                            />
                        </div>
                    )}

                    {session?.hasFieldOfficeDropdown && (
                        <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label
                                htmlFor="field_office"
                                className="font-semibold text-gray-500"
                            >
                                Field Office
                            </label>
                            <FieldOfficeDropdown
                                id="field_office"
                                region={region}
                                value={fieldOffice}
                                onChange={setFieldOffice}
                                isDisabled={!region}
                            />
                        </div>
                    )}
                </div>

                <div className="flex space-x-3 w-full md:w-6/12 xl:w-4/12 justify-center md:justify-end">
                    {
                        (vpaStatus === 'APPLICANT' && USER_ACCESS.VOLUNTEERS.CREATE.includes(session?.userRole)) &&
                        <Link href="/volunteers/create">
                            <CreateButton>Add Applicant</CreateButton>
                        </Link>
                    }
                </div>
            </div>

            {
                isLoading
                    ? <TableLoader headers={['Name', 'Region', 'Field Office', 'Sex', '']} rowCount={pageLength} />
                    : isError || !response?.data?.data || response?.data?.data?.items?.length <= 0
                        ? <Block />
                        : (
                            <>
                                <div className="table-container">
                                    <table className="table">
                                        <thead className="table-head">
                                            <tr>
                                                <th className="table-header w-72">Name</th>
                                                <th className="table-header w-72">Region</th>
                                                <th className="table-header w-72">Field Office</th>
                                                <th className="table-header">Sex</th>
                                                {vpaStatus === 'APPOINTED' && <th className="table-header">Date Appointed</th>}
                                                {vpaStatus === 'APPOINTED' && <th className="table-header whitespace-nowrap">ID Number</th>}
                                                {/* <th className="table-header"><abbr title="Person with disability">PWD</abbr></th> */}
                                                {/* <th className="table-header"><abbr title="Senior Citizen">SC</abbr></th> */}
                                                {/* <th className="table-header w-72"><abbr title="Date of Birth">DOB</abbr></th> */}
                                                {/* <th className="table-header w-72">Date Created</th> */}
                                                {vpaStatus === 'EXPIRING' && <th className="table-header">Expires in</th>}

                                                <th className="table-header w-auto"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                response.data.data.items.map(row => {
                                                    const {
                                                        volunteer_id,
                                                        // email_address,
                                                        // contact_number,
                                                        first_name,
                                                        middle_name,
                                                        last_name,
                                                        suffix,
                                                        gender,
                                                        region_name,
                                                        field_office_name,
                                                        // is_pwd,
                                                        // is_senior_citizen,
                                                        // date_of_birth,
                                                        vpa_status,
                                                        date_appointed,
                                                        id_number,
                                                        days_before_expiration
                                                        // updatedAt,
                                                        // createdAt,
                                                    } = row;

                                                    return (
                                                        <tr key={volunteer_id} className="">
                                                            <td className="table-data">
  {`${last_name}, ${first_name} ${
    middle_name && middle_name.trim().toLowerCase() !== 'n/a'
      ? ` ${middle_name.trim()}`
      : ''
  } ${
    suffix && suffix.trim().toLowerCase() !== 'n/a' && suffix.trim().toLowerCase() !== 'none'
      ? ` ${suffix.trim()}`
      : ''
  }`}
</td>
                                                            <td className="table-data">{region_name}</td>
                                                            <td className="table-data">{field_office_name}</td>
                                                            <td className="table-data">{gender}</td>
                                                            {vpaStatus === 'APPOINTED' && <td className="table-data">{dayjs(date_appointed).format('MM/DD/YYYY')}</td>}
                                                            {vpaStatus === 'APPOINTED' && <td className="table-data">{id_number}</td>}
                                                            {vpaStatus === 'EXPIRING' && <td className="table-data">{`${days_before_expiration} days`}</td>}
                                                            {/* <td className="table-data">{parseInt(is_pwd) ? 'Yes' : 'No'}</td> */}
                                                            {/* <td className="table-data">{parseInt(is_senior_citizen) ? 'Yes' : 'No'}</td> */}
                                                            {/* <td className="table-data">{dayjs(date_of_birth).format('MMM DD, YYYY')}</td> */}
                                                            {/* <td className="table-data">{updatedAt ? `${dayjs(updatedAt).format('MMM DD, YYYY h:mm A')}` : 'None'}</td> */}
                                                            {/* <td className="table-data">{`${dayjs(createdAt).format('MMM DD, YYYY h:mm A')}`}</td> */}
                                                            <td className="table-data table-controls">
                                                                {

                                                                    USER_ACCESS.VOLUNTEERS.VIEW.includes(session?.userRole) &&
                                                                    <Link
                                                                        href={{
                                                                            pathname: '/volunteers/[id]/view',
                                                                            query: { id: volunteer_id },
                                                                        }}
                                                                    >
                                                                        <ViewLink className="text-xs uppercase" />
                                                                    </Link>
                                                                }
                                                                {
                                                                    (vpaStatus === 'APPLICANT' && USER_ACCESS.VOLUNTEERS.MARK_AS_COMPLETE.includes(session?.userRole)) &&
                                                                    <Button className="text-xs text-blue-400 hover:text-blue-500 uppercase focus:ring-0 bg-white shadow-none"
                                                                        onClick={() => changeStatus(+volunteer_id, 'COMPLETED')}
                                                                    >
                                                                        Mark as Complete
                                                                    </Button>
                                                                }

                                                                {
                                                                    vpaStatus === 'COMPLETED' &&
                                                                    <>
                                                                        {

                                                                            USER_ACCESS.VOLUNTEERS.MARK_AS_INCOMPLETE.includes(session?.userRole) &&
                                                                            <Button className="text-xs text-blue-400 hover:text-blue-500 uppercase focus:ring-0 bg-white shadow-none"
                                                                                onClick={() => changeStatus(+volunteer_id, 'APPLICANT')}
                                                                            >
                                                                                Mark as Incomplete
                                                                            </Button>
                                                                        }
                                                                        {

                                                                            USER_ACCESS.VOLUNTEERS.ENDORSE.includes(session?.userRole) &&
                                                                            <Button className="text-xs text-blue-400 hover:text-blue-500 uppercase focus:ring-0 bg-white shadow-none"
                                                                                onClick={() => changeStatus(+volunteer_id, 'ENDORSED')}
                                                                            >
                                                                                Endorse
                                                                            </Button>
                                                                        }
                                                                    </>
                                                                }

                                                                {
                                                                    (vpaStatus === 'ENDORSED' && USER_ACCESS.VOLUNTEERS.APPOINT.includes(session?.userRole)) &&
                                                                    <Button
                                                                        key={+volunteer_id}
                                                                        className="text-xs text-blue-400 hover:text-blue-500 uppercase focus:ring-0 bg-white shadow-none"
                                                                        onClick={() => handleAppointment(+volunteer_id)}
                                                                    >Appoint</Button>
                                                                }

                                                                {
                                                                    (['APPOINTED', 'EXPIRING'].includes(vpaStatus) && USER_ACCESS.VOLUNTEERS.DOWNLOAD_CERT.includes(session?.userRole))
                                                                    &&
                                                                    (
                                                                        <>
                                                                            {/* <Button className="text-xs text-blue-400 hover:text-blue-500 uppercase focus:ring-0 bg-white shadow-none" 
                                                                                // onClick={() => {
                                                                                //     setIsIdVisible(true);
                                                                                //     setId(volunteer_id);
                                                                                // }}
                                                                                // >
                                                                                //     Download ID
                                                                                // </Button>
                                                                                <Button className="text-xs text-blue-400 hover:text-blue-500 uppercase focus:ring-0 bg-white shadow-none" onClick={() => {
                                                                                setIsCertificateVisible(true);
                                                                                setId(volunteer_id);
                                                                            }}>
                                                                                Download Certificate
                                                                            </Button> */}
                                                                            <Button className="text-xs text-blue-400 hover:text-blue-500 uppercase focus:ring-0 bg-white shadow-none"
                                                                                // onClick={() => {
                                                                                //     setIsCertificateVisible(true);
                                                                                //     setId(volunteer_id);
                                                                                // }}
                                                                                onClick={() => downloadCertificate.mutate({ volunteer_id })}

                                                                            >
                                                                                Download Certificate
                                                                            </Button>
                                                                            {/* <Button className="text-xs text-blue-400 hover:text-blue-500 uppercase focus:ring-0 bg-white shadow-none" onClick={() => setIsWarningVisible(true)}>
                                                                    ID Card
                                                                </Button> */}
                                                                        </>
                                                                    )}
                                                                {
                                                                    (['APPOINTED', 'EXPIRING'].includes(vpaStatus) && USER_ACCESS.VOLUNTEERS.DROP.includes(session?.userRole))
                                                                    &&
                                                                    (
                                                                        <Button className="text-xs text-blue-400 hover:text-blue-500 uppercase focus:ring-0 bg-white shadow-none"
                                                                            onClick={() => {
                                                                                if (vpa_status == 'APPOINTED') {
                                                                                    setIsOperationVisible(true);
                                                                                    setId(volunteer_id);
                                                                                } else {
                                                                                    changeStatus(+volunteer_id, 'REAPPOINTED');
                                                                                }
                                                                            }}
                                                                        >
                                                                            {vpa_status == 'APPOINTED' ? 'DROP' : 'RENEW'}
                                                                        </Button>
                                                                    )
                                                                }

                                                                {
                                                                    (vpaStatus === 'EXPIRING' && USER_ACCESS.VOLUNTEERS.EXPIRING.includes(session?.userRole))
                                                                    &&
                                                                    (
                                                                        <Button className="text-xs text-blue-400 hover:text-blue-500 uppercase focus:ring-0 bg-white shadow-none"
                                                                            onClick={() => renewEarly.mutate({ id: volunteer_id })}
                                                                        >
                                                                            RENEW EARLY
                                                                        </Button>
                                                                    )
                                                                }


                                                                {
                                                                    vpaStatus === 'APPLICANT' &&
                                                                    <>
                                                                        {
                                                                            USER_ACCESS.VOLUNTEERS.UPDATE.includes(session?.userRole) &&
                                                                            <Link
                                                                                href={{
                                                                                    pathname: '/volunteers/[id]/edit',
                                                                                    query: { id: volunteer_id },
                                                                                }}
                                                                            >
                                                                                <EditLink className="text-xs uppercase" />
                                                                            </Link>
                                                                        }
                                                                        {
                                                                            USER_ACCESS.VOLUNTEERS.DELETE.includes(session?.userRole) &&
                                                                            <DeleteLink
                                                                                className="text-xs uppercase"
                                                                                url={`/api/tc/volunteer/delete/${volunteer_id}`}
                                                                                confirmationContent="Are you sure you want to delete this Volunteer?"
                                                                                successContent="Volunteer has been deleted."
                                                                                callback={refetch}
                                                                            />
                                                                        }
                                                                    </>
                                                                }
                                                            </td>
                                                        </tr>
                                                    );
                                                })
                                            }
                                        </tbody>
                                    </table>
                                </div>

                                <Pagination
                                    itemCount={response?.data?.data?.itemCount}
                                    itemLength={response?.data?.data?.items?.length}
                                    pageNo={pageNo}
                                    pageLength={pageLength}
                                    pageCount={response?.data?.data?.pageCount}
                                    onPageChange={changePage}
                                />
                            </>
                        )
            }

            {/* <Modal
                visible={isWarningVisible}
                onClose={() => setIsWarningVisible(false)}
            >
                <div className="mx-auto mb-5 transform scale-150">
                    {alertIcon('error')}
                </div>
                <div className="text-center mx-auto px-8">
                    <div className="text-3xl font-semibold">An Error Occurred</div>
                    <div className="mt-3 mb-7">Please try again later.</div>
                </div>
            </Modal> */}

            <Modal
                title="Drop VPA"
                visible={isOperationVisible}
                onClose={() => setIsOperationVisible(false)}
                className=""
            >
                <div className="mx-auto px-3">
                    <div className="mt-3 mb-3 text-sm">
                        <form action="" onSubmit={onVpaDrop}>
                            <div className="flex flex-col space-y-3 pt-5">
                                <label htmlFor="" className="font-semibold text-gray-500">Reason for Dropping</label>
                                <input
                                    className="form-input w-96 bg-gray-50 border-gray-50"
                                    type="text"
                                    value={reason}
                                    onChange={e => setReason(e.target.value)}
                                    hasError={errors.reason}
                                    required
                                />
                                <span>If Reason for Dropping is <span className="font-semibold">Renewal</span>, indicate <span className="font-semibold">Date Indorsed</span></span>
                                <p className="form-error-message">{errors.reason}</p>
                            </div>

                            <div className="flex flex-col space-y-3 pt-5">
                                <label htmlFor="" className="font-semibold text-gray-500">Date Indorsed</label>
                                <input
                                    className="form-input w-96 bg-gray-50 border-gray-50"
                                    type="date"
                                    value={dateIndorsed}
                                    onChange={e => setDateIndorsed(e.target.value)}
                                />
                            </div>

                            <Button className="ml-auto py-2 mt-7 text-white bg-emerald-500 hover:bg-emerald-600 justify-center" type="submit">
                                Drop VPA
                            </Button>
                        </form>
                    </div>
                </div>
            </Modal>

            {/* <Modal
                title="Download VPA ID"
                visible={isIdVisible}
                onClose={() => {
                    setCode('')
                    setAdministrator('')
                    setIsIdVisible(false)
                }}
            >
                <div className="mx-auto px-3">
                    <div className="mt-3 mb-3 text-sm">
                        <form action="" onSubmit={onDownloadId}>
                            <div className="flex flex-col space-y-3 pt-5">
                                <label htmlFor="" className="font-semibold text-gray-500">Code</label>
                                <input
                                    className="form-input w-96 bg-gray-50 border-gray-50"
                                    type="text"
                                    value={code}
                                    onChange={e => setCode(e.target.value)}
                                    hasError={errors.code}
                                    required
                                    placeholder="PPA-CSD-FR-001-01"
                                />
                                <p className="form-error-message">{errors.code}</p>
                            </div>

                            <div className="flex flex-col space-y-3 pt-5">
                                <label htmlFor="" className="font-semibold text-gray-500">Administrator Name</label>
                                <input
                                    className="form-input w-96 bg-gray-50 border-gray-50"
                                    type="text"
                                    value={administrator}
                                    onChange={e => setAdministrator(e.target.value)}
                                    hasError={errors.administrator}
                                    required
                                    placeholder="DR. MANUEL G. CO, CELSO I"
                                />
                            </div>

                            <Button className="ml-auto py-2 mt-7 text-white bg-emerald-500 hover:bg-emerald-600 justify-center" type="submit">
                                Download
                            </Button>
                        </form>
                    </div>
                </div>
            </Modal> */}
            {/* 
            <Modal
                title="Download VPA Certificate"
                visible={isCertificateVisible}
                onClose={() => {
                    setCode('')
                    setAdministrator('')
                    setIsCertificateVisible(false)
                }}
            >
                <div className="mx-auto px-3">
                    <div className="mt-3 mb-3 text-sm">
                        <form action="" onSubmit={onDownloadCert}>
                            <div className="flex flex-col space-y-3 pt-5">
                                <label htmlFor="" className="font-semibold text-gray-500">Code</label>
                                <input
                                    className="form-input w-96 bg-gray-50 border-gray-50"
                                    type="text"
                                    value={code}
                                    onChange={e => setCode(e.target.value)}
                                    hasError={errors.code}
                                    required
                                    placeholder="PPA-CSD-FR-001-01"
                                />
                                <p className="form-error-message">{errors.code}</p>
                            </div>

                            <div className="flex flex-col space-y-3 pt-5">
                                <label htmlFor="" className="font-semibold text-gray-500">Administrator Name</label>
                                <input
                                    className="form-input w-96 bg-gray-50 border-gray-50"
                                    type="text"
                                    value={administrator}
                                    onChange={e => setAdministrator(e.target.value)}
                                    hasError={errors.administrator}
                                    required
                                    placeholder="DR. MANUEL G. CO, CELSO I"
                                />
                            </div>

                            <Button className="ml-auto py-2 mt-7 text-white bg-emerald-500 hover:bg-emerald-600 justify-center" type="submit">
                                Download
                            </Button>
                        </form>
                    </div>
                </div>
            </Modal> */}
            <AppointmentModal
                isOpen={isAppointmentModalOpen}
                setIsOpen={setIsAppointmentModalOpen}
                volunteerId={volunteerId}
                refetch={refetch} />
        </ProtectedRoute >
    );
}
