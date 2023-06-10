import { useState } from 'react';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import dayjs from 'dayjs';
// import { GetServerSideProps } from 'next';
import Link from 'next/link';
import Pagination from '../../components/partials/Pagination';
import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import TableLoader from '../../components/partials/placeholders/TableLoader';
import Block from '../../components/partials/placeholders/Block';
import CreateButton from '../../components/partials/CreateButton';
import EditLink from '../../components/partials/EditLink';
import DeleteLink from '../../components/partials/DeleteLink';
import ConfirmationModal from '../../components/partials/ConfirmationModal';

export default function SupervisionActivities() {
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;
    const [pageNo, setPageNo] = useState(1);

    // On page change callback
    const changePage = data => setPageNo(Math.ceil(data.selected + 1));

    // Fetch data
    const getSupervisionActivities = (pageNo: number) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/volunteer-supervision/${pageNo}/${pageLength}`);
    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(
        ['supervision-activities', pageNo],
        () => getSupervisionActivities(pageNo),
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

    const deleteRow = useMutation(() => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/volunteer-supervision/delete/${id}`), {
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

    return (
        <ProtectedRoute allowedRoles={['FIELD_OFFICER']}>
            <h1 className="page-title">Supervision Activities (I.C.3)</h1>
            <div className="flex justify-end pb-5">
                <Link href="/supervision-activities/create" passHref>
                    <CreateButton>New Activity</CreateButton>
                </Link>
            </div>

            {
                isLoading
                    ? <TableLoader headers={['Region', 'Field Office', 'Volunteer', 'Clients Supervised', 'Community Resources Tapped', 'Assistance Received', 'Remarks', 'Date Updated', 'Date Created', '']} rowCount={pageLength} />
                    : isError || !response?.data?.data || response?.data?.data?.items?.length <= 0
                        ? <Block />
                        : (
                            <>
                                <div className="table-container">
                                    <table className="table">
                                        <thead className="table-head">
                                            <tr>
                                                <th className="table-header w-auto whitespace-nowrap">Region</th>
                                                <th className="table-header w-auto whitespace-nowrap">Field Office</th>
                                                <th className="table-header w-auto whitespace-nowrap">Volunteer</th>
                                                <th className="table-header w-auto whitespace-nowrap">Clients Supervised</th>
                                                <th className="table-header w-auto whitespace-nowrap">Community Resources Tapped</th>
                                                <th className="table-header w-auto whitespace-nowrap">Assistance Received</th>
                                                <th className="table-header w-auto whitespace-nowrap">Remarks</th>
                                                <th className="table-header w-auto whitespace-nowrap">Date Updated</th>
                                                <th className="table-header w-auto whitespace-nowrap">Date Created</th>
                                                <th className="table-header w-auto"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                response.data.data.items.map(row => {
                                                    const {
                                                        region,
                                                        field_office,
                                                        first_name,
                                                        middle_name,
                                                        last_name,
                                                        clients,
                                                        volunteer_supervisions_id: id,
                                                        community_resources_tapped,
                                                        assistance_received,
                                                        remarks,
                                                        updated_at,
                                                        created_at,
                                                    } = row;

                                                    return (
                                                        <tr key={id} className="">
                                                            <td className="table-data">{region}</td>
                                                            <td className="table-data">{field_office}</td>
                                                            <td className="table-data">{`${last_name}, ${first_name} ${middle_name || ''}`}</td>
                                                            <td className="table-data">{clients.map(client => `${client.first_name} ${client.last_name}`).join(', ')}</td>
                                                            <td className="table-data">{community_resources_tapped}</td>
                                                            <td className="table-data">{assistance_received}</td>
                                                            <td className="table-data">{remarks}</td>
                                                            <td className="table-data">{updated_at ? `${dayjs(updated_at).format('MMM DD, YYYY h:mm A')}` : 'None'}</td>
                                                            <td className="table-data">{`${dayjs(created_at).format('MMM DD, YYYY h:mm A')}`}</td>
                                                            <td className="table-data table-controls">
                                                                <Link
                                                                    href={{
                                                                        pathname: '/supervision-activities/[id]',
                                                                        query: { id },
                                                                    }}
                                                                >
                                                                    <EditLink className="text-xs uppercase" />
                                                                </Link>
                                                                <DeleteLink
                                                                    onClick={() => showConfirmation(id)}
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
                confirmationContent="Are you sure you want to delete this Activity?"
                successContent="Activity has been deleted."
                errorContent={errors}
            />
        </ProtectedRoute>
    );
}

