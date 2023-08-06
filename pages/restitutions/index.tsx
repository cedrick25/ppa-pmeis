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
import Pagination from '../../components/partials/Pagination';
import { USER_ACCESS } from '../../utils/access';
import { useSession } from 'next-auth/react';
import ViewLink from '../../components/partials/ViewLink';

export default function Restitutions(props) {
    const { data: session } = useSession();
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;
    const [pageNo, setPageNo] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');

    // On page change callback
    const changePage = data => setPageNo(Math.ceil(data.selected + 1));

    // Fetch data
    const getSessions = (pageNo, searchQuery) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/rj/related-restitutions/list`);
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
        <ProtectedRoute allowedRoles={USER_ACCESS.RJ_RESTITUTIONS.VIEW}>
            <h1 className="page-title">Restitutions (RJ I.B.3)</h1>
            <div className="flex justify-between pb-5">
                <SearchBox
                    className="w-full md:w-4/12 xl:w-3/12 text-sm opacity-0"
                    // value={query}
                    // onChange={e => handleSearchInput(e, setQuery)}
                    placeholder="Search Sessions"
                />
                {
                    USER_ACCESS.RJ_RESTITUTIONS.CREATE.includes(session?.userRole) &&
                    <Link href="/restitutions/create" passHref>
                        <CreateButton>New Restitution</CreateButton>
                    </Link>
                }
            </div>

            {
                isLoading
                    ? <TableLoader headers={[
                        'Created At',
                        'Civil Liability Original Amount',
                        'Civil Liability Start of Quarter',
                        'Amount Paid this Quarter',
                        'Balance end of Quarter',
                        'Group',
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
                                                <th className="table-header w-72 whitespace-nowrap">Date Created</th>
                                                <th className="table-header w-72 text-center">Civil Liability Original Amount</th>
                                                <th className="table-header w-72 text-center">Civil Liability Start of Quarter</th>
                                                <th className="table-header w-72 text-center">Amount Paid this Quarter</th>
                                                <th className="table-header w-72 text-center">Balance end of Quarter</th>
                                                <th className="table-header w-72 whitespace-nowrap">Group</th>
                                                <th className="table-header w-72 whitespace-nowrap">Remarks</th>
                                                <th className="table-header w-72 whitespace-nowrap">Created By</th>
                                                <th className="table-header w-auto"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                response.data.data.map(row => {
                                                    const {
                                                        rjRelatedRestitutionId,
                                                        createdAt,
                                                        originalAmount,
                                                        startOfQuarter,
                                                        amountPaid,
                                                        balance,
                                                        rjGroup,
                                                        remarks,
                                                        createdBy,
                                                    } = row;

                                                    return (
                                                        <tr key={rjRelatedRestitutionId} className="">
                                                            <td className="table-data whitespace-normal">{dayjs(createdAt).format('MMM DD, YYYY')}</td>
                                                            <td className="table-data">{originalAmount}</td>
                                                            <td className="table-data">{startOfQuarter}</td>
                                                            <td className="table-data">{amountPaid}</td>
                                                            <td className="table-data">{balance}</td>
                                                            <td className="table-data">{rjGroup}</td>
                                                            <td className="table-data">{remarks}</td>
                                                            <td className="table-data">{createdBy}</td>
                                                            <td className="table-data table-controls">
                                                                {/* {

                                                                    USER_ACCESS.RJ_RESTITUTIONS.VIEW.includes(session?.userRole) && <Link
                                                                        href={{
                                                                            pathname: '/restitutions/[id]/view',
                                                                            query: { id: rjRelatedRestitutionId },
                                                                        }}
                                                                    >
                                                                        <ViewLink className="text-xs uppercase" />
                                                                    </Link>
                                                                } */}
                                                                {

                                                                    USER_ACCESS.RJ_RESTITUTIONS.DELETE.includes(session?.userRole) &&
                                                                    <DeleteLink
                                                                        className="text-xs uppercase"
                                                                        url={`/api/rj/related-restitutions/delete/${rjRelatedRestitutionId}`}
                                                                        confirmationContent="Are you sure you want to delete this Restitution?"
                                                                        successContent="Restitution has been deleted."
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

