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
import Pagination from '../../components/partials/Pagination';
import { USER_ACCESS } from '../../utils/access';
import { useSession } from 'next-auth/react';
import ViewLink from '../../components/partials/ViewLink';

export default function ProcessesConducted(props) {
    const { data: session } = useSession();
    // Table settings
    // const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;
    const pageLength = 100;
    const [pageNo, setPageNo] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');

    // On page change callback
    const changePage = data => setPageNo(Math.ceil(data.selected + 1));

    // Fetch data
    const getSessions = (pageNo, searchQuery) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/technical-assistance/${pageNo}/${pageLength}`);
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
        <ProtectedRoute allowedRoles={USER_ACCESS.TECHNICAL_ASSISTANCE.VIEW}>
            <h1 className="page-title">Technical Assistance (SM III.A.3)</h1>
            <div className="flex justify-between pb-5">
                <SearchBox
                    className="w-full md:w-4/12 xl:w-3/12 text-sm opacity-0"
                    // value={query}
                    // onChange={e => handleSearchInput(e, setQuery)}
                    placeholder="Search Sessions"
                />
                {
                    USER_ACCESS.TECHNICAL_ASSISTANCE.CREATE.includes(session?.userRole) &&
                    <Link href="/technical-assistance/create" passHref>
                        <CreateButton>New Activity</CreateButton>
                    </Link>
                }
            </div>

            {
                isLoading
                    ? <TableLoader headers={[
                        'Region',
                        'Field Office',
                        'Activity Name',
                        'Agency Assisted',
                        'Date',
                        'Venue',
                        'Remarks',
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
                                                <th className="table-header w-72 whitespace-nowrap">Region</th>
                                                <th className="table-header w-72 whitespace-nowrap">Field Office</th>
                                                <th className="table-header w-72 whitespace-nowrap">Activity Name</th>
                                                <th className="table-header w-72 whitespace-nowrap">Agency Assisted</th>
                                                <th className="table-header w-72 whitespace-nowrap">Date</th>
                                                <th className="table-header w-72 whitespace-nowrap">Venue</th>
                                                <th className="table-header w-72 whitespace-nowrap">Remarks</th>
                                                <th className="table-header w-auto"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                response.data.data.items.map(row => {
                                                    const {
                                                        id,
                                                        date,
                                                        region,
                                                        field_office,
                                                        activity_name,
                                                        agency_name,
                                                        venue,
                                                        remarks,
                                                    } = row;

                                                    return (
                                                        <tr key={id} className="">
                                                            <td className="table-data">{region}</td>
                                                            <td className="table-data">{field_office}</td>
                                                            <td className="table-data">{activity_name}</td>
                                                            <td className="table-data">{agency_name}</td>
                                                            <td className="table-data">{dayjs(date).format('MMM DD, YYYY')}</td>
                                                            <td className="table-data">{venue}</td>
                                                            <td className="table-data">{remarks}</td>
                                                            <td className="table-data table-controls">
                                                                {

                                                                    USER_ACCESS.TECHNICAL_ASSISTANCE.VIEW.includes(session?.userRole) && <Link
                                                                        href={{
                                                                            pathname: '/technical-assistance/[id]/view',
                                                                            query: { id },
                                                                        }}
                                                                    >
                                                                        <ViewLink className="text-xs uppercase" />
                                                                    </Link>
                                                                }
                                                                {

                                                                    USER_ACCESS.TECHNICAL_ASSISTANCE.UPDATE.includes(session?.userRole) &&
                                                                    <Link
                                                                        href={{
                                                                            pathname: '/technical-assistance/[id]/edit',
                                                                            query: { id },
                                                                        }}
                                                                    >

                                                                        <EditLink className="text-xs uppercase" />
                                                                    </Link>
                                                                }
                                                                {

                                                                    USER_ACCESS.TECHNICAL_ASSISTANCE.DELETE.includes(session?.userRole) &&
                                                                    <DeleteLink
                                                                        className="text-xs uppercase"
                                                                        url={`/api/volunteerism/technical-assistance/delete/${id}`}
                                                                        confirmationContent="Are you sure you want to delete this Activity?"
                                                                        successContent="Activity has been deleted."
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

