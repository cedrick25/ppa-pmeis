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
import Pagination from '../../components/partials/Pagination';
import DuplicateLink from '../../components/partials/DuplicateLink';

export default function Sessions(props) {
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;
    const [pageNo, setPageNo] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');

    // On page change callback
    const changePage = data => setPageNo(Math.ceil(data.selected + 1));

    // Fetch data
    const getSessions = (pageNo, searchQuery) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session/${pageNo}/${pageLength}`);
    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(
        ['sessions', pageNo, searchQuery],
        () => getSessions(pageNo, searchQuery),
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

    const showConfirmation = id => {
        setId(id);
        setModalState('CONFIRM');
        setIsModalVisible(true);
    };

    const deleteRow = useMutation(() => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session/delete/${id}`), {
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

    const duplicateSession = useMutation(({ id }) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session/duplicate/with-client-facilitator/${id}`), {
        onSuccess: () => {
            refetch();
        },
    });

    return (
        <ProtectedRoute allowedRoles={['FIELD_OFFICER']}>
            <h1 className="page-title">Session Activities</h1>
            <div className="flex justify-between pb-5">
                <SearchBox
                    className="w-full md:w-4/12 xl:w-3/12 text-sm opacity-0"
                    // value={query}
                    // onChange={e => handleSearchInput(e, setQuery)}
                    placeholder="Search Sessions"
                />

                <Link href="/session-activities/create" passHref>
                    <CreateButton>New Activity</CreateButton>
                </Link>
            </div>

            {
                isLoading
                    ? <TableLoader headers={['Activity Title', 'Treatment Category', 'Date and Venue', '']} rowCount={pageLength} />
                    : isError || !response?.data?.data || response?.data?.data?.items?.length <= 0
                        ? <Block />
                        : (
                            <>
                                <div className="table-container">
                                    <table className="table">
                                        <thead className="table-head">
                                            <tr>
                                                <th className="table-header w-72 whitespace-nowrap">Activity Title</th>
                                                <th className="table-header w-72 whitespace-nowrap">Treatment Category</th>
                                                <th className="table-header w-72 whitespace-nowrap">Date and Venue</th>
                                                <th className="table-header w-72 whitespace-nowrap">Created By</th>
                                                <th className="table-header w-auto"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                response.data.data.items.map(row => {
                                                    const {
                                                        session_id,
                                                        session_activity_name,
                                                        treatment_category_name,
                                                        date,
                                                        venue_name,
                                                        period,
                                                        createdBy,
                                                    } = row;

                                                    return (
                                                        <tr key={session_id} className="">
                                                            <td className="table-data">{session_activity_name}</td>
                                                            <td className="table-data">{treatment_category_name}</td>
                                                            <td className="table-data whitespace-normal">{`${venue_name} / ${dayjs(date).format('MMM DD, YYYY')} / ${period} Session`}</td>
                                                            <td className="table-data">{createdBy}</td>
                                                            <td className="table-data table-controls">
                                                                <DuplicateLink
                                                                    onClick={() => duplicateSession.mutate({ id: session_id })}
                                                                    className="text-xs uppercase"
                                                                />
                                                                <Link
                                                                    href={{
                                                                        pathname: '/session-activities/[id]',
                                                                        query: { id: session_id },
                                                                    }}
                                                                    passHref
                                                                >
                                                                    <EditLink className="text-xs uppercase" />
                                                                </Link>
                                                                <DeleteLink
                                                                    onClick={() => showConfirmation(session_id)}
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

            <ConfirmationModal
                modalState={modalState}
                visible={isModalVisible}
                onConfirm={() => deleteRow.mutate()}
                onClose={() => setIsModalVisible(false)}
                confirmationContent="Are you sure you want to delete this Session?"
                successContent="Session has been deleted."
                errorContent={errors}
            />
        </ProtectedRoute>
    );
}

// export const getServerSideProps: GetServerSideProps = async (context) => {
//     const session  = await getSession(context);
//     const quarters = await axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/quarter/list`, {
//         headers: {
//             Authorization: 'Bearer ' + session.accessToken,
//         }
//     });

//     return {
//         props: { quarters: quarters.data }
//     }
// }
