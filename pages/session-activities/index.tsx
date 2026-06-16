import { useState, useEffect } from 'react';
import { useQuery } from 'react-query';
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
import DuplicateLink from '../../components/partials/DuplicateLink';
import { USER_ACCESS } from '../../utils/access';
import { useSession } from 'next-auth/react';
import ViewLink from '../../components/partials/ViewLink';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown';

export default function Sessions(props) {
    const { data: session, status } = useSession();
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;
    const [pageNo, setPageNo] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');

    const [region, setRegion] = useState()
    const [fieldOffice, setFieldOffice] = useState()

    useEffect(() => {

        if (!session) {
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
        }

    }, [session])


    if (status === "loading") {
        console.log('Loading session...');
    }

    if (!session) {
        console.log('Unauthorized access to session activities');
    }

    // On page change callback
    const changePage = data => setPageNo(Math.ceil(data.selected + 1));

    // Fetch data
    const getSessions = (pageNo, searchQuery, fieldOffice) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session/${pageNo}/${pageLength}`, { params: { field_office_id: fieldOffice?.value } });
    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(
        ['sessions', pageNo, searchQuery, fieldOffice],
        () => getSessions(pageNo, searchQuery, fieldOffice),
        {
            // initialData: props.quarters,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.SESSION_ACTIVITIES.VIEW}>
            <h1 className="page-title">Session Activities</h1>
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

                <SearchBox
                    className="w-full md:w-4/12 xl:w-3/12 text-sm hidden"
                    // value={query}
                    // onChange={e => handleSearchInput(e, setQuery)}
                    placeholder="Search Session Activities"
                />

                <div className="flex space-x-3 w-full md:w-6/12 xl:w-4/12 justify-center md:justify-end">
                    {
                        USER_ACCESS.SESSION_ACTIVITIES.CREATE.includes(session?.userRole) &&
                        <Link href="/session-activities/create" passHref>
                            <CreateButton>New Activity</CreateButton>
                        </Link>
                    }
                </div>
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
                                                <th className="table-header w-72 whitespace-nowrap">Treatment Category</th>
                                                <th className="table-header w-72 whitespace-nowrap">Client(s)</th>
                                                <th className="table-header w-72 whitespace-nowrap">Date and Venue</th>
                                                <th className="table-header w-72 whitespace-nowrap">Created By</th>
                                                <th className="table-header w-auto"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                response.data.data.items.map(row => {
                                                    const {
                                                        session_id,
                                                        session_activity_name,
                                                        treatment_category_name,
                                                        clients,
                                                        date,
                                                        venue_name,
                                                        period,
                                                        createdBy,
                                                    } = row;

                                                    return (
                                                        <tr key={session_id} className="">
                                                            <td className="table-data">{session_activity_name}</td>
                                                            <td className="table-data">{treatment_category_name}</td>
                                                            <td className="table-data">{clients}</td>
                                                            <td className="table-data whitespace-normal">{`${venue_name} / ${dayjs(date).format('MMM DD, YYYY')} / ${period} Session`}</td>
                                                            <td className="table-data">{createdBy}</td>
                                                            <td className="table-data table-controls">
                                                                {

                                                                    USER_ACCESS.SESSION_ACTIVITIES.VIEW.includes(session?.userRole) &&
                                                                    <Link
                                                                        href={{
                                                                            pathname: '/session-activities/[id]/view',
                                                                            query: { id: session_id },
                                                                        }}
                                                                    >
                                                                        <ViewLink className="text-xs uppercase" />
                                                                    </Link>
                                                                }
                                                                {

                                                                    USER_ACCESS.SESSION_ACTIVITIES.CLONE.includes(session?.userRole) &&
                                                                    <DuplicateLink
                                                                        className="text-xs uppercase"
                                                                        url={`/api/tc/session/duplicate/with-client-facilitator/${session_id}`}
                                                                        confirmationContent="Are you sure you want to clone this Session Activity?"
                                                                        successContent="Session Activity has been cloned."
                                                                        callback={refetch}
                                                                    />
                                                                }
                                                                {

                                                                    USER_ACCESS.SESSION_ACTIVITIES.UPDATE.includes(session?.userRole) &&
                                                                    <Link
                                                                        href={{
                                                                            pathname: '/session-activities/[id]/edit',
                                                                            query: { id: session_id },
                                                                        }}
                                                                        passHref
                                                                    >
                                                                        <EditLink className="text-xs uppercase" />
                                                                    </Link>
                                                                }
                                                                {

                                                                    USER_ACCESS.SESSION_ACTIVITIES.DELETE.includes(session?.userRole) &&
                                                                    <DeleteLink
                                                                        className="text-xs uppercase"
                                                                        url={`/api/tc/session/delete/${session_id}`}
                                                                        confirmationContent="Are you sure you want to delete this Session Activity?"
                                                                        successContent="Session Activity has been deleted."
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
