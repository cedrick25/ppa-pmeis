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

export default function SessionActivities(props) {
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;
    const [pageNo, setPageNo] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');

    // On page change callback
    const changePage = data => setPageNo(Math.ceil(data.selected + 1));

    const getSessionActivities = (pageNo, searchQuery) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session-activity/${pageNo}/${pageLength}`);
    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(
        ['session-activity-titles', pageNo, searchQuery],
        () => getSessionActivities(pageNo, searchQuery),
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

    const deleteRow = useMutation(() => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session-activity/delete/${id}`), {
        onSuccess: res => {
            if (!res.data.errors) {
                setModalState('SUCCESS');
                refetch();
            } else {
                setModalState('ERROR');
                setErrors(res.data.message);
            }
        },
        // onError: error => {
        //     const { message } = error.response.data;

        //     setModalState('ERROR');
        //     setErrors(message);
        // },
    });

    return (
        <ProtectedRoute allowedRoles={['FIELD_OFFICER']}>
            <h1 className="page-title">Session Activity Titles</h1>
            <div className="flex justify-between pb-5">
                <SearchBox
                    className="w-full md:w-4/12 xl:w-3/12 text-sm opacity-0"
                    // value={query}
                    // onChange={e => handleSearchInput(e, setQuery)}
                    placeholder="Search Session Activity Titles"
                />

                <Link href="/session-activity-titles/create">
                    <CreateButton>New Activity Title</CreateButton>
                </Link>
            </div>

            {
                isLoading
                    ? <TableLoader headers={['Title', 'Phase', 'Treatment Category', 'Date Updated', 'Date Created', '']} rowCount={pageLength} />
                    : isError || !response?.data?.data || response?.data?.data?.items?.length <= 0
                        ? <Block />
                        : (
                            <>
                                <div className="table-container">
                                    <table className="table">
                                        <thead className="table-head">
                                            <tr>
                                                <th className="table-header w-72">Title</th>
                                                <th className="table-header w-auto whitespace-nowrap">Phase</th>
                                                <th className="table-header w-72 whitespace-nowrap">Treatment Category</th>
                                                <th className="table-header w-auto whitespace-nowrap">Date Updated</th>
                                                <th className="table-header w-auto whitespace-nowrap">Date Created</th>
                                                <th className="table-header w-auto whitespace-nowrap"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                response.data.data.items.map(row => {
                                                    const {
                                                        session_activity_id,
                                                        name,
                                                        phase_id,
                                                        treatment_category_name,
                                                        // communityService,
                                                        // treePlanting,
                                                        // cooperativeSelfHelp,
                                                        // cooperativeSelfHelpActivities,
                                                        updated_at,
                                                        created_at,
                                                    } = row;

                                                    const activities = [];

                                                    // if (communityService) activities.push('Community Service')
                                                    // if (treePlanting) activities.push('Tree Planting')
                                                    // if (cooperativeSelfHelp) activities.push('Co-operative Self-help')
                                                    // if (cooperativeSelfHelpActivities) activities.push('Co-operative Self-help Activities')

                                                    return (
                                                        <tr key={session_activity_id} className="">
                                                            <td className="table-data">{name}</td>
                                                            <td className="table-data">{phase_id}</td>
                                                            {/* <td className="table-data flex flex-wrap">{activities.length > 0 && activities.map(a => <span className="uppercase text-xs bg-gray-200 px-2 py-1 mb-1 mr-1 rounded-md">{a}</span>)}</td> */}
                                                            <td className="table-data flex flex-wrap">{treatment_category_name}</td>
                                                            <td className="table-data">{updated_at ? `${dayjs(updated_at).format('MMM DD, YYYY h:mm A')}` : 'None'}</td>
                                                            <td className="table-data">{`${dayjs(created_at).format('MMM DD, YYYY h:mm A')}`}</td>
                                                            <td className="table-data">
                                                                <div className="table-controls">
                                                                    <Link
                                                                        href={{
                                                                            pathname: '/session-activity-titles/[id]',
                                                                            query: { id: session_activity_id },
                                                                        }}
                                                                    >
                                                                        <EditLink className="text-xs uppercase" />
                                                                    </Link>
                                                                    <DeleteLink
                                                                        onClick={() => showConfirmation(session_activity_id)}
                                                                        className="text-xs uppercase"
                                                                    />
                                                                </div>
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
                confirmationContent="Are you sure you want to delete this Session Activity?"
                successContent="Session Activity has been deleted."
                errorContent={errors}
            />
        </ProtectedRoute>
    );
}

// export const getServerSideProps: GetServerSideProps = async (context) => {
//     const session  = await getSession(context);
//     const quarters = await axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/quarter/list`, {
//         headers: {
//             Authorization: 'Bearer ' + session.accessToken,
//         }
//     });

//     return {
//         props: { quarters: quarters.data }
//     }
// }
