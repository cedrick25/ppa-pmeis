import { useState } from 'react';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
// import { GetServerSideProps } from 'next';
import Link from 'next/link';
import dayjs from 'dayjs';
import Pagination from '../../components/partials/Pagination';
import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import TableLoader from '../../components/partials/placeholders/TableLoader';
import Block from '../../components/partials/placeholders/Block';
import CreateButton from '../../components/partials/CreateButton';
import EditLink from '../../components/partials/EditLink';
import DeleteLink from '../../components/partials/DeleteLink';
import { USER_ACCESS } from '../../utils/access';
import { useSession } from 'next-auth/react';
import ViewLink from '../../components/partials/ViewLink';

export default function AssociationActivities() {
    const { data: session } = useSession();
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;
    const [pageNo, setPageNo] = useState(1);

    // On page change callback
    const changePage = data => setPageNo(Math.ceil(data.selected + 1));

    // Fetch data
    const getAssociationActivities = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/vpa-association-initiated-ctivity/${pageNo}/${pageLength}`);
    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(
        ['association-activities', pageNo],
        () => getAssociationActivities(pageNo),
        {
            // initialData: props.quarters,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.ASSOCIATION_ACTIVITIES.VIEW}>
            <h1 className="page-title">Association Activities (I.C.4)</h1>
            <div className="flex justify-end pb-5">
                {
                    USER_ACCESS.ASSOCIATION_ACTIVITIES.CREATE.includes(session?.userRole) &&
                    <Link href="/association-activities/create" passHref>
                        <CreateButton>New Activity</CreateButton>
                    </Link>
                }
            </div>

            {
                isLoading
                    ? <TableLoader headers={['Region', 'Field Office', 'Volunteer', 'Services Rendered', 'Venue', 'Community Resources Tapped', 'Assistance Received', 'Remarks', 'Date Updated', 'Date Created', '']} rowCount={pageLength} />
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
                                                <th className="table-header w-auto whitespace-nowrap">Role</th>
                                                <th className="table-header w-auto whitespace-nowrap">Services Rendered</th>
                                                <th className="table-header w-auto whitespace-nowrap">Venue</th>
                                                <th className="table-header w-auto whitespace-nowrap">Date</th>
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
                                                        service_rendered,
                                                        role,
                                                        venue,
                                                        venue_date,
                                                        vpa_association_initiated_activity_id: id,
                                                        crd_resources_tapped,
                                                        crd_assistance_received,
                                                        remarks,
                                                        updated_at,
                                                        created_at,
                                                    } = row;

                                                    return (
                                                        <tr key={id} className="">
                                                            <td className="table-data">{region}</td>
                                                            <td className="table-data">{field_office}</td>
                                                            <td className="table-data">{`${last_name}, ${first_name} ${middle_name || ''}`}</td>
                                                            <td className="table-data">{role}</td>
                                                            <td className="table-data">{service_rendered}</td>
                                                            <td className="table-data">{venue}</td>
                                                            <td className="table-data">{dayjs(venue_date).format('MMM DD, YYYY')}</td>
                                                            <td className="table-data">{crd_resources_tapped}</td>
                                                            <td className="table-data">{crd_assistance_received}</td>
                                                            <td className="table-data">{remarks}</td>
                                                            <td className="table-data">{updated_at ? `${dayjs(updated_at).format('MMM DD, YYYY h:mm A')}` : 'None'}</td>
                                                            <td className="table-data">{`${dayjs(created_at).format('MMM DD, YYYY h:mm A')}`}</td>
                                                            <td className="table-data table-controls">
                                                                {

                                                                    USER_ACCESS.ASSOCIATION_ACTIVITIES.VIEW.includes(session?.userRole) && <Link
                                                                        href={{
                                                                            pathname: '/association-activities/[id]/view',
                                                                            query: { id },
                                                                        }}
                                                                    >
                                                                        <ViewLink className="text-xs uppercase" />
                                                                    </Link>
                                                                }
                                                                {

                                                                    USER_ACCESS.ASSOCIATION_ACTIVITIES.UPDATE.includes(session?.userRole) &&
                                                                    <Link
                                                                        href={{
                                                                            pathname: '/association-activities/[id]/edit',
                                                                            query: { id },
                                                                        }}
                                                                    >

                                                                        <EditLink className="text-xs uppercase" />
                                                                    </Link>
                                                                }
                                                                {

                                                                    USER_ACCESS.ASSOCIATION_ACTIVITIES.DELETE.includes(session?.userRole) &&
                                                                    <DeleteLink
                                                                        className="text-xs uppercase"
                                                                        url={`/api/volunteerism/vpa-association-initiated-ctivity/delete/${id}`}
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

