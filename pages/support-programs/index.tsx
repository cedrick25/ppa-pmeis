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
import EditLink from '../../components/partials/EditLink';
import DeleteLink from '../../components/partials/DeleteLink';
import { USER_ACCESS } from '../../utils/access';
import { useSession } from 'next-auth/react';
import ViewLink from '../../components/partials/ViewLink';
import Pagination from '../../components/partials/Pagination';

export default function SupportPrograms(props) {
    const { data: session } = useSession();
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;
    const [pageNo, setPageNo] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');

    // On page change callback
    const changePage = data => setPageNo(Math.ceil(data.selected + 1));

    // Fetch data
    const getSessions = (pageNo, searchQuery) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/id-support/list`);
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
        <ProtectedRoute allowedRoles={USER_ACCESS.SUPPORT_PROGRAMS.VIEW}>
            <h1 className="page-title">Support Programs (I.D)</h1>
            <div className="flex justify-between pb-5">
                <SearchBox
                    className="w-full md:w-4/12 xl:w-3/12 text-sm opacity-0"
                    // value={query}
                    // onChange={e => handleSearchInput(e, setQuery)}
                    placeholder="Search Sessions"
                />
                {
                    USER_ACCESS.SUPPORT_PROGRAMS.CREATE.includes(session?.userRole) &&
                    <Link href="/support-programs/create" passHref>
                        <CreateButton>New Support Program</CreateButton>
                    </Link>
                }
            </div>

            {
                isLoading
                    ? <TableLoader headers={[
                        'Date',
                        'Program',
                        'Activity',
                        'Venue',
                        'Assistance Rendered',
                        '',
                    ]} rowCount={pageLength} />
                    : isError || !response?.data?.data || response?.data?.data?.items?.length <= 0
                        ? <Block />
                        : (
                            <>
                                <div className="table-container">
                                    <table className="table">
                                        <thead className="table-head">
                                            <tr>
                                                <th className="table-header w-72 whitespace-nowrap">Date</th>
                                                <th className="table-header w-72 whitespace-nowrap">Program</th>
                                                <th className="table-header w-72 whitespace-nowrap">Activity</th>
                                                <th className="table-header w-72 whitespace-nowrap">Venue</th>
                                                <th className="table-header w-72 whitespace-nowrap">Assistance Rendered</th>
                                                <th className="table-header w-auto"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                response.data.data.map(row => {
                                                    const {
                                                        id,
                                                        date,
                                                        program,
                                                        activity,
                                                        venue,
                                                        assistanceRendered,
                                                    } = row;

                                                    return (
                                                        <tr key={id} className="">
                                                            <td className="table-data whitespace-normal">{dayjs(date).format('MMM DD, YYYY')}</td>
                                                            <td className="table-data">{program}</td>
                                                            <td className="table-data">{activity}</td>
                                                            <td className="table-data">{venue}</td>
                                                            <td className="table-data">{assistanceRendered}</td>
                                                            <td className="table-data table-controls">
                                                                {

                                                                    USER_ACCESS.SUPPORT_PROGRAMS.VIEW.includes(session?.userRole) && <Link
                                                                        href={{
                                                                            pathname: '/support-programs/[id]/view',
                                                                            query: { id },
                                                                        }}
                                                                    >
                                                                        <ViewLink className="text-xs uppercase" />
                                                                    </Link>
                                                                }
                                                                {

                                                                    USER_ACCESS.SUPPORT_PROGRAMS.UPDATE.includes(session?.userRole) &&
                                                                    <Link
                                                                        href={{
                                                                            pathname: '/support-programs/[id]/edit',
                                                                            query: { id },
                                                                        }}
                                                                    >

                                                                        <EditLink className="text-xs uppercase" />
                                                                    </Link>
                                                                }
                                                                {

                                                                    USER_ACCESS.SUPPORT_PROGRAMS.DELETE.includes(session?.userRole) &&
                                                                    <DeleteLink
                                                                        className="text-xs uppercase"
                                                                        url={`/api/volunteerism/id-support/delete/${id}`}
                                                                        confirmationContent="Are you sure you want to delete this Support Program?"
                                                                        successContent="Support Program has been deleted."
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

