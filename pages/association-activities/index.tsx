import { useState, useEffect } from 'react';
import { useQuery } from 'react-query';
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
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown';

export default function AssociationActivities() {
    const { data: session } = useSession();
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;
    const [pageNo, setPageNo] = useState(1);

    const [region, setRegion] = useState()
    const [fieldOffice, setFieldOffice] = useState()

    useEffect(() => {
        if (session?.userRole) {
            if (!session?.hasRegionDropdown) {
                setRegion({ value: session?.regionId, label: session?.regionId })

                if (!session?.hasFieldOfficeDropdown) {
                    setFieldOffice({
                        value: session?.fieldOfficeId,
                        label: session?.fieldOfficeId,
                    })
                }
            }
        }
    }, [session])

    // On page change callback
    const changePage = data => setPageNo(Math.ceil(data.selected + 1));

    //get 1st services rendered
    const getFirstServiceRendered = (services: string) => {
        const servicesArray = services?.split(',');
        if (servicesArray && servicesArray.length > 1) {
            return servicesArray[0].trim() + "...";
        }
        return services;
    }


    // Fetch data
    const getAssociationActivities = (pageNo, fieldOffice) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/vpa-association-initiated-ctivity/${pageNo}/${pageLength}`, { params: { field_office_id: fieldOffice?.value } });
    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(
        ['association-activities', pageNo, fieldOffice],
        () => getAssociationActivities(pageNo, fieldOffice),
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
            <div className="flex flex-col md:flex-row justify-between items-end pb-5 space-x-3 space-y-3">
                <div className="flex w-full md:w-6/12 xl:w-4/12 gap-3 text-sm">
                    {session?.hasRegionDropdown && (
                        <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label
                                htmlFor="region"
                                className="font-semibold text-gray-500"
                            >
                                Region
                            </label>
                            <RegionDropdown
                                id="region"
                                value={region}
                                onChange={(e) => {
                                    setRegion(e)
                                    setFieldOffice(null)
                                }}
                            />
                        </div>
                    )}

                    {session?.hasFieldOfficeDropdown && (
                        <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label
                                htmlFor="field_office"
                                className="font-semibold text-gray-500"
                            >
                                Field Office
                            </label>
                            <FieldOfficeDropdown
                                id="field_office"
                                region={region}
                                value={fieldOffice}
                                onChange={setFieldOffice}
                                isDisabled={!region}
                            />
                        </div>
                    )}
                </div>

                <div className="flex space-x-3 w-full md:w-6/12 xl:w-4/12 justify-center md:justify-end">
                    {
                        USER_ACCESS.ASSOCIATION_ACTIVITIES.CREATE.includes(session?.userRole) &&
                        <Link href="/association-activities/create" passHref>
                            <CreateButton>New Activity</CreateButton>
                        </Link>
                    }
                </div>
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
                                                            <td className="table-data">{getFirstServiceRendered(service_rendered)}</td>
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

