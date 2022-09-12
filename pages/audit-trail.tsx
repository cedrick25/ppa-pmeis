import { useState } from 'react';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import Link from 'next/link';
import dayjs from 'dayjs';

import ProtectedRoute from '../components/layouts/ProtectedRoute';
import SearchBox from '../components/partials/SearchBox';
import TableLoader from '../components/partials/placeholders/TableLoader';
import Block from '../components/partials/placeholders/Block';
import Button from '../components/partials/Button';
import CreateButton from '../components/partials/CreateButton';
import DeleteLink from '../components/partials/DeleteLink';
import ActivityLink from '../components/partials/ActivityLink';
import EditLink from '../components/partials/EditLink';
import ConfirmationModal from '../components/partials/ConfirmationModal';
import Pagination from '../components/partials/Pagination';

export default function AuditTrail(props) {
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;
    const [pageNo, setPageNo] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');

    // On page change callback
    const changePage = data => setPageNo(Math.ceil(data.selected + 1));

    // Fetch data
    const getAuditTrail = (pageNo, searchQuery) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/system/audit-trail/${pageNo}/${pageLength}`);
    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(
        ['audit-trail', pageNo, searchQuery],
        () => getAuditTrail(pageNo, searchQuery),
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

    return (
        <ProtectedRoute allowedRoles={['FIELD_OFFICER', 'REGIONAL_DIRECTOR']}>
            <h1 className="page-title">Audit Trail</h1>
            <div className="flex justify-between pb-5">
                {/* <SearchBox
                    className="w-full md:w-4/12 xl:w-3/12 text-sm"
                    // value={query}
                    // onChange={e => handleSearchInput(e, setQuery)}
                    placeholder="Search Personnel"
                /> */}

                {/* <div className="flex space-x-3">
                    <Link href="/personnel/create">
                        <Button>Download Users</Button>
                    </Link>
                    <Link href="/personnel/create">
                        <CreateButton>New Personnel</CreateButton>
                    </Link>
                </div> */}
            </div>

            {
                isLoading
                    ? <TableLoader headers={['Name', 'Region', 'Field Office', 'Sex', 'PWD', 'SC', 'DOB', '']} rowCount={pageLength} />
                    : isError || !response?.data || response?.data?.items?.length <= 0
                        ? <Block />
                        : (
                            <>
                                <div className="table-container">
                                    <table className="table">
                                        <thead className="table-head">
                                            <tr>
                                                <th className="table-header w-72 whitespace-nowrap">Date and Time</th>
                                                <th className="table-header w-72 whitespace-nowrap">Personnel Name</th>
                                                <th className="table-header w-72 whitespace-nowrap">Email Address</th>
                                                <th className="table-header w-72 whitespace-nowrap">Action Performed</th>
                                                <th className="table-header w-auto">Action Details</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                response.data.items.map(row => {
                                                    const {
                                                        createdAt,
                                                        auditTrailId: id,
                                                        userId,
                                                        lastName,
                                                        firstName,
                                                        middleName,
                                                        email,
                                                        action,
                                                        actionDetails,
                                                    } = row;

                                                    return (
                                                        <tr key={id} className="">
                                                            <td className="table-data">{dayjs(createdAt).format('MMM DD, YYYY hh:mm:ss A')}</td>
                                                            <td className="table-data">{`${lastName}, ${firstName} ${middleName || ''}`}</td>
                                                            <td className="table-data">{email}</td>
                                                            <td className="table-data">{action}</td>
                                                            <td className="table-data text-xs"><pre>{JSON.stringify(actionDetails)}</pre></td>
                                                        </tr>
                                                    );
                                                })
                                            }
                                        </tbody>
                                    </table>
                                </div>

                                <Pagination
                                    itemCount={response?.data?.itemCount}
                                    itemLength={response?.data?.items?.length}
                                    pageNo={pageNo}
                                    pageLength={pageLength}
                                    pageCount={response?.data?.pageCount}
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
                confirmationContent="Are you sure you want to delete this Personnel?"
                successContent="Personnel has been deleted."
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
