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
import Pagination from '../../components/partials/Pagination';
import { USER_ACCESS } from '../../utils/access';
import { useSession } from 'next-auth/react';
import ViewLink from '../../components/partials/ViewLink';

export default function ProcessesConducted(props) {
    const { data: session } = useSession();
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;
    const [pageNo, setPageNo] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');

    // On page change callback
    const changePage = data => setPageNo(Math.ceil(data.selected + 1));

    // Fetch data
    const getSessions = (pageNo, searchQuery) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/rj/conduct-process/list`);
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

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.RJ_PROCESS_CONDUCTED.VIEW}>
            <h1 className="page-title">Processes Conducted (RJ I.B.1)</h1>
            <div className="flex justify-between pb-5">
                <SearchBox
                    className="w-full md:w-4/12 xl:w-3/12 text-sm opacity-0"
                    // value={query}
                    // onChange={e => handleSearchInput(e, setQuery)}
                    placeholder="Search Sessions"
                />
                {
                    USER_ACCESS.RJ_PROCESS_CONDUCTED.CREATE.includes(session?.userRole) &&
                    <Link href="/processes-conducted/create" passHref>
                        <CreateButton>New Process</CreateButton>
                    </Link>
                }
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
                                                <th className="table-header w-72 whitespace-nowrap">Pre-encounter Date</th>
                                                <th className="table-header w-72 whitespace-nowrap">RJ Process Date</th>
                                                <th className="table-header w-72 whitespace-nowrap">Created By</th>
                                                <th className="table-header w-auto"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                response.data.data.map(row => {
                                                    const {
                                                        rjConductProcessId,
                                                        peActivity,
                                                        peDate,
                                                        rjpDate,
                                                        createdBy,
                                                    } = row;

                                                    return (
                                                        <tr key={rjConductProcessId} className="">
                                                            <td className="table-data">{peActivity}</td>
                                                            <td className="table-data whitespace-normal">{dayjs(peDate).format('MMM DD, YYYY')}</td>
                                                            <td className="table-data whitespace-normal">{dayjs(rjpDate).format('MMM DD, YYYY')}</td>
                                                            <td className="table-data whitespace-normal">{createdBy}</td>
                                                            <td className="table-data table-controls">
                                                                {

                                                                    USER_ACCESS.RJ_PROCESS_CONDUCTED.VIEW.includes(session?.userRole) && <Link
                                                                        href={{
                                                                            pathname: '/processes-conducted/[id]/view',
                                                                            query: { id: rjConductProcessId },
                                                                        }}
                                                                    >
                                                                        <ViewLink className="text-xs uppercase" />
                                                                    </Link>
                                                                }
                                                                {

                                                                    USER_ACCESS.RJ_PROCESS_CONDUCTED.UPDATE.includes(session?.userRole) &&
                                                                    <Link
                                                                        href={{
                                                                            pathname: '/processes-conducted/[id]/edit',
                                                                            query: { id: rjConductProcessId },
                                                                        }}
                                                                    >

                                                                        <EditLink className="text-xs uppercase" />
                                                                    </Link>
                                                                }
                                                                {

                                                                    USER_ACCESS.RJ_PROCESS_CONDUCTED.DELETE.includes(session?.userRole) &&
                                                                    <DeleteLink
                                                                        className="text-xs uppercase"
                                                                        url={`/api/rj/conduct-process/delete/${rjConductProcessId}`}
                                                                        confirmationContent="Are you sure you want to delete this Process?"
                                                                        successContent="Process has been deleted."
                                                                        callback={refetch}
                                                                    />
                                                                }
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
        </ProtectedRoute>
    );
}

