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

export default function SpecialAssignment(props) {
    const { data: session } = useSession();
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;
    const [pageNo, setPageNo] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');

    // On page change callback
    const changePage = data => setPageNo(Math.ceil(data.selected + 1));

    // Fetch data
    const getSessions = (pageNo, searchQuery) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/capability-building/${pageNo}/${pageLength}`);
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
        <ProtectedRoute allowedRoles={USER_ACCESS.CB_PERSONNEL.VIEW}>
            <h1 className="page-title">CAPABILITY BUILDING - PERSONNEL (CB II.A.1)</h1>
            <div className="flex justify-between pb-5">
                <SearchBox
                    className="w-full md:w-4/12 xl:w-3/12 text-sm opacity-0"
                    // value={query}
                    // onChange={e => handleSearchInput(e, setQuery)}
                    placeholder="Search Sessions"
                />

                {
                    USER_ACCESS.CB_PERSONNEL.CREATE.includes(session?.userRole) &&
                    <Link href="/cb-personnel/create" passHref>
                        <CreateButton>New Training</CreateButton>
                    </Link>
                }
            </div>

            {
                isLoading
                    ? <TableLoader headers={[
                        'Date',
                        'Region',
                        'Field Office',
                        'Category',
                        'Title',
                        'Participants',
                        'Nature of Training',
                        'Training Hours',
                        '',
                    ]} rowCount={pageLength} />
                    : isError || !response?.data?.data || response?.data?.data?.items?.filter(row => row.type === 'Personnel').length <= 0
                        ? <Block />
                        : (
                            <>
                                <div className="table-container">
                                    <table className="table">
                                        <thead className="table-head">
                                            <tr>
                                                <th className="table-header w-72 whitespace-nowrap">Date</th>
                                                <th className="table-header w-72 whitespace-nowrap">Region</th>
                                                <th className="table-header w-72 whitespace-nowrap">Field Office</th>
                                                <th className="table-header w-72 whitespace-nowrap">Category</th>
                                                <th className="table-header w-72 whitespace-nowrap">Title</th>
                                                <th className="table-header w-72 whitespace-nowrap">Participants</th>
                                                <th className="table-header w-72 whitespace-nowrap">Nature of Training</th>
                                                <th className="table-header w-72 whitespace-nowrap">Training Hours</th>
                                                <th className="table-header w-auto"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                response.data.data.items.filter(row => row.type === 'Personnel').map(row => {
                                                    const {
                                                        capability_building_id: id,
                                                        subtype,
                                                        title,
                                                        start_date,
                                                        end_date,
                                                        no_of_participants,
                                                        no_of_training_hours,
                                                        not_managerial_supervisory,
                                                        not_technical,
                                                        not_foundation,
                                                        field_office,
                                                        region,
                                                    } = row;

                                                    return (
                                                        <tr key={id} className="">
                                                            <td className="table-data">{dayjs(start_date).format('MMM DD, YYYY')} - {dayjs(end_date).format('MMM DD, YYYY')}</td>
                                                            <td className="table-data">{region}</td>
                                                            <td className="table-data">{field_office}</td>
                                                            <td className="table-data">{subtype}</td>
                                                            <td className="table-data">{title}</td>
                                                            <td className="table-data">{no_of_participants}</td>
                                                            <td className="table-data">{not_managerial_supervisory && 'Managerial/Supervisory'} {not_technical && 'Technical'} {not_foundation && 'Foundation'}</td>
                                                            <td className="table-data">{no_of_training_hours}</td>
                                                            <td className="table-data table-controls">
                                                                {

                                                                    USER_ACCESS.CB_PERSONNEL.VIEW.includes(session?.userRole) && <Link
                                                                        href={{
                                                                            pathname: '/cb-personnel/[id]/view',
                                                                            query: { id },
                                                                        }}
                                                                    >
                                                                        <ViewLink className="text-xs uppercase" />
                                                                    </Link>
                                                                }
                                                                {

                                                                    USER_ACCESS.CB_PERSONNEL.UPDATE.includes(session?.userRole) &&
                                                                    <Link
                                                                        href={{
                                                                            pathname: '/cb-personnel/[id]/edit',
                                                                            query: { id },
                                                                        }}
                                                                    >

                                                                        <EditLink className="text-xs uppercase" />
                                                                    </Link>
                                                                }
                                                                {

                                                                    USER_ACCESS.CB_PERSONNEL.DELETE.includes(session?.userRole) &&
                                                                    <DeleteLink
                                                                        className="text-xs uppercase"
                                                                        url={`/api/volunteerism/capability-building/delete/${id}`}
                                                                        confirmationContent="Are you sure you want to delete this Training?"
                                                                        successContent="Training has been deleted."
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
        </ProtectedRoute>
    );
}

