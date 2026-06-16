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
import Button from '../../components/partials/Button';
import CreateButton from '../../components/partials/CreateButton';
import DeleteLink from '../../components/partials/DeleteLink';
// import ActivityLink from '../../components/partials/ActivityLink';
import EditLink from '../../components/partials/EditLink';
import Pagination from '../../components/partials/Pagination';
import { USER_ACCESS } from '../../utils/access';
import { useSession } from 'next-auth/react';
import ViewLink from '../../components/partials/ViewLink';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown';

export default function Personnel(props) {
    const { data: session } = useSession();
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;
    const [pageNo, setPageNo] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');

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

    // Fetch data
    const getPersonnel = (pageNo, searchQuery, fieldOffice) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/user/paginated/${pageNo}/${pageLength}`, { params: { field_office_id: fieldOffice?.value } });
    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(
        ['personnel', pageNo, searchQuery, fieldOffice],
        () => getPersonnel(pageNo, searchQuery, fieldOffice),
        {
            // initialData: props.quarters,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.PERSONNEL.VIEW}>
            <h1 className="page-title">Personnel</h1>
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
                    placeholder="Search Personnel"
                />

                <div className="flex space-x-3 w-full md:w-6/12 xl:w-4/12 justify-center md:justify-end">
                    {/* {
                        USER_ACCESS.PERSONNEL.DOWNLOAD.includes(session?.userRole) &&
                        <Link href="/personnel/create">
                            <Button className='w-1/2 md:w-auto justify-center'>Download Users</Button>
                        </Link>
                    } */}
                    {
                        USER_ACCESS.PERSONNEL.CREATE.includes(session?.userRole) &&
                        <Link href="/personnel/create">
                            <CreateButton className='w-1/2 md:w-auto justify-center'>New Personnel</CreateButton>
                        </Link>
                    }
                </div>
            </div>

            {
                isLoading
                    ? <TableLoader headers={['Name', 'Region', 'Field Office', 'Sex', 'PWD', 'SC', 'DOB', '']} rowCount={pageLength} />
                    : isError || !response?.data?.data || response?.data?.data?.items?.length <= 0
                        ? <Block />
                        : (
                            <>
                                <div className="table-container">
                                    <table className="table">
                                        <thead className="table-head">
                                            <tr>
                                                <th className="table-header w-72">Name</th>
                                                <th className="table-header w-72">Region</th>
                                                <th className="table-header w-72">Field Office</th>
                                                <th className="table-header">Sex</th>
                                                <th className="table-header"><abbr title="Person with disability">PWD</abbr></th>
                                                <th className="table-header"><abbr title="Senior Citizen">SC</abbr></th>
                                                <th className="table-header w-72"><abbr title="Date of Birth">DOB</abbr></th>
                                                {/* <th className="table-header w-72">Date Created</th> */}
                                                <th className="table-header w-auto"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                response.data.data.items.map(row => {
                                                    const {
                                                        user_account_id,
                                                        // email_address,
                                                        // contact_number,
                                                        first_name,
                                                        middle_name,
                                                        last_name,
                                                        gender,
                                                        region_name,
                                                        field_office_name,
                                                        is_pwd,
                                                        is_senior_citizen,
                                                        date_of_birth,
                                                        // updatedAt,
                                                        // createdAt,
                                                    } = row;

                                                    return (
                                                        <tr key={user_account_id} className="">
                                                            <td className="table-data">{`${last_name}, ${first_name} ${middle_name || ''}`}</td>
                                                            <td className="table-data">{region_name}</td>
                                                            <td className="table-data">{field_office_name}</td>
                                                            <td className="table-data">{gender}</td>
                                                            <td className="table-data">{is_pwd !== '0' ? 'Yes' : 'No'}</td>
                                                            <td className="table-data">{is_senior_citizen !== '0' ? 'Yes' : 'No'}</td>
                                                            <td className="table-data">{dayjs(date_of_birth).format('MMM DD, YYYY')}</td>
                                                            {/* <td className="table-data">{updatedAt ? `${dayjs(updatedAt).format('MMM DD, YYYY h:mm A')}` : 'None'}</td> */}
                                                            {/* <td className="table-data">{`${dayjs(createdAt).format('MMM DD, YYYY h:mm A')}`}</td> */}
                                                            <td className="table-data table-controls">
                                                                {/* <Link
                                                                    href={{
                                                                        pathname: '/personnel/[id]/activity',
                                                                        query: { id: user_account_id },
                                                                    }}
                                                                >
                                                                    <ActivityLink className="text-xs uppercase">Activity</ActivityLink>
                                                                </Link> */}
                                                                {

                                                                    USER_ACCESS.PERSONNEL.VIEW.includes(session?.userRole) && <Link
                                                                        href={{
                                                                            pathname: '/personnel/[id]/view',
                                                                            query: { id: user_account_id },
                                                                        }}
                                                                    >
                                                                        <ViewLink className="text-xs uppercase" />
                                                                    </Link>
                                                                }

                                                                {

                                                                    USER_ACCESS.PERSONNEL.UPDATE.includes(session?.userRole) && <Link
                                                                        href={{
                                                                            pathname: '/personnel/[id]/edit',
                                                                            query: { id: user_account_id },
                                                                        }}
                                                                    >
                                                                        <EditLink className="text-xs uppercase" />
                                                                    </Link>
                                                                }

                                                                {
                                                                    USER_ACCESS.PERSONNEL.DELETE.includes(session?.userRole) && <DeleteLink
                                                                        className="text-xs uppercase"
                                                                        url={`/api/user/delete/${user_account_id}`}
                                                                        confirmationContent="Are you sure you want to delete this Personnel?"
                                                                        successContent="Personnel has been deleted."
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
