import { useState } from 'react';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
// import { GetServerSideProps } from 'next';
import Link from 'next/link';
import dayjs from 'dayjs';

import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import SearchBox from '../../components/partials/SearchBox';
import TableLoader from '../../components/partials/placeholders/TableLoader';
import Block from '../../components/partials/placeholders/Block';
import CreateButton from '../../components/partials/CreateButton';
import DeleteLink from '../../components/partials/DeleteLink';
import EditLink from '../../components/partials/EditLink';
import ConfirmationModal from '../../components/partials/ConfirmationModal';
import Modal from '../../components/partials/Modal';
import Button from '../../components/partials/Button';
import Pagination from '../../components/partials/Pagination';
import { alertIcon } from '../../components/partials/Alert';


export default function Volunteers(props) {
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;
    const [pageNo, setPageNo] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');

    // On page change callback
    const changePage = data => setPageNo(Math.ceil(data.selected + 1));

    // Fetch data
    const getVolunteers = (pageNo, searchQuery) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/applicants/list`);
    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(
        ['volunteers', pageNo, searchQuery],
        () => getVolunteers(pageNo, searchQuery),
        {
            // initialData: props.quarters,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    // Delete confirmation modal
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [modalState, setModalState] = useState('CONFIRM');
    const [id, setId] = useState();
    const [errors, setErrors] = useState('');

    const [isWarningVisible, setIsWarningVisible] = useState(false);

    const showConfirmation = id => {
        setId(id);
        setModalState('CONFIRM');
        setIsModalVisible(true);
    };

    const deleteRow = useMutation(() => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/volunteer/delete/${id}`), {
        onSuccess: res => {
            if (!res.data.errors) {
                setModalState('SUCCESS');
                refetch();
            } else {
                setModalState('ERROR');
                setErrors(res.data.message);
            }
        },
    });

    const updateStatus = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/volunteer/update-volunteer-status`, data));

    const appointOperation = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/operations/create`, data), {
        onSuccess: () => refetch(),
    });

    const appointVolunteer = id => {
        const status = 'APPOINTED';
        const dateAppointed = dayjs().format('YYYY-MM-DD');

        updateStatus.mutate({
            id,
            status,
            dateAppointed,
        });

        appointOperation.mutate({
            volunteerId: id,
            status,
            date: dateAppointed,
        });
    };

    return (
        <ProtectedRoute>
            <h1 className="page-title">Applicants</h1>
            <div className="flex justify-between pb-5">
                <SearchBox
                    className="w-full md:w-4/12 xl:w-3/12 text-sm opacity-0"
                    // value={query}
                    // onChange={e => handleSearchInput(e, setQuery)}
                    placeholder="Search Volunteers"
                />

                <Link href="/applicants/create">
                    <CreateButton>Add Applicant</CreateButton>
                </Link>
            </div>

            {
                isLoading
                    ? <TableLoader headers={['Name', 'Region', 'Field Office', 'Sex', '']} rowCount={pageLength} />
                    : isError || !response?.data?.data || response?.data?.data?.length <= 0
                        ? <Block />
                        : (
                            <>
                                <div className="table-container">
                                    <table className="table">
                                        <thead className="table-head">
                                            <tr>
                                                <th className="table-header w-72">Name</th>
                                                {/* <th className="table-header w-72">Region</th> */}
                                                {/* <th className="table-header w-72">Field Office</th> */}
                                                <th className="table-header">Sex</th>
                                                <th className="table-header"><abbr title="Person with disability">PWD</abbr></th>
                                                <th className="table-header"><abbr title="Senior Citizen">SC</abbr></th>
                                                {/* <th className="table-header w-72"><abbr title="Date of Birth">DOB</abbr></th> */}
                                                {/* <th className="table-header w-72">Date Created</th> */}
                                                <th className="table-header w-auto"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                response.data.data.map(row => {
                                                    const {
                                                        volunteerId,
                                                        // email_address,
                                                        // contact_number,
                                                        firstName,
                                                        middleName,
                                                        lastName,
                                                        gender,
                                                        regionName,
                                                        fieldOfficeName,
                                                        is_pwd,
                                                        is_senior_citizen,
                                                        date_of_birth,
                                                        // updatedAt,
                                                        // createdAt,
                                                    } = row;

                                                    return (
                                                        <tr key={volunteerId} className="">
                                                            <td className="table-data">{`${lastName}, ${firstName} ${middleName || ''}`}</td>
                                                            {/* <td className="table-data">{regionName}</td> */}
                                                            {/* <td className="table-data">{fieldOfficeName}</td> */}
                                                            <td className="table-data">{gender}</td>
                                                            <td className="table-data">{parseInt(is_pwd) ? 'Yes' : 'No'}</td>
                                                            <td className="table-data">{parseInt(is_senior_citizen) ? 'Yes' : 'No'}</td>
                                                            {/* <td className="table-data">{dayjs(date_of_birth).format('MMM DD, YYYY')}</td> */}
                                                            {/* <td className="table-data">{updatedAt ? `${dayjs(updatedAt).format('MMM DD, YYYY h:mm A')}` : 'None'}</td> */}
                                                            {/* <td className="table-data">{`${dayjs(createdAt).format('MMM DD, YYYY h:mm A')}`}</td> */}
                                                            <td className="table-data table-controls">
                                                                <Button className="text-xs text-blue-400 hover:text-blue-500 uppercase focus:ring-0 bg-white shadow-none" onClick={() => setIsWarningVisible(true)}>
                                                                    Application
                                                                </Button>
                                                                <Button className="text-xs text-blue-400 hover:text-blue-500 uppercase focus:ring-0 bg-white shadow-none"
                                                                    onClick={() => appointVolunteer(volunteerId)}
                                                                >
                                                                    Appoint
                                                                </Button>
                                                                <Link
                                                                    href={{
                                                                        pathname: '/volunteers/[id]',
                                                                        query: { id: volunteerId },
                                                                    }}
                                                                >
                                                                    <EditLink className="text-xs uppercase" />
                                                                </Link>
                                                                <DeleteLink
                                                                    onClick={() => showConfirmation(volunteerId)}
                                                                    className="text-xs uppercase"
                                                                />
                                                            </td>
                                                        </tr>
                                                    );
                                                })
                                            }
                                        </tbody>
                                    </table>
                                </div>

                                {/* <Pagination
                                    itemCount={response?.data?.data?.itemCount}
                                    itemLength={response?.data?.data?.items?.length}
                                    pageNo={pageNo}
                                    pageLength={pageLength}
                                    pageCount={response?.data?.data?.pageCount}
                                    onPageChange={changePage}
                                /> */}
                            </>
                        )
            }

            <ConfirmationModal
                modalState={modalState}
                visible={isModalVisible}
                onConfirm={() => deleteRow.mutate()}
                onClose={() => setIsModalVisible(false)}
                confirmationContent="Are you sure you want to delete this Volunteer?"
                successContent="Volunteer has been deleted."
                errorContent={errors}
            />

            <Modal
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
            </Modal>
        </ProtectedRoute>
    );
}
