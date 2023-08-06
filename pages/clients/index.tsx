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

export default function Clients(props) {
    const { data: session } = useSession();
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;
    const [pageNo, setPageNo] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');

    // On page change callback
    const changePage = data => setPageNo(Math.ceil(data.selected + 1));

    // Fetch data
    const getClients = (pageNo, searchQuery) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/client/${pageNo}/${pageLength}`);
    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(
        ['clients', pageNo, searchQuery],
        () => getClients(pageNo, searchQuery),
        {
            // initialData: props.quarters,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.CLIENTS.VIEW}>
            <h1 className="page-title">Clients</h1>
            <div className="flex justify-between pb-5">
                <SearchBox
                    className="w-full md:w-4/12 xl:w-3/12 text-sm opacity-0"
                    // value={query}
                    // onChange={e => handleSearchInput(e, setQuery)}
                    placeholder="Search Clients"
                />
                {
                    USER_ACCESS.CLIENTS.CREATE.includes(session?.userRole) &&
                    <Link href="/clients/create">
                        <CreateButton>New Client</CreateButton>
                    </Link>
                }
            </div>

            {
                isLoading
                    ? <TableLoader headers={['Name', 'Region', 'Field Office', 'Supervision Period', 'Sex', 'PWD', 'SC', 'DOB', '']} rowCount={pageLength} />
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
                                                <th className="table-header w-72 whitespace-nowrap">Supervision Period</th>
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
                                                        client_id,
                                                        first_name,
                                                        middle_name,
                                                        last_name,
                                                        gender,
                                                        region_name,
                                                        field_office_id,
                                                        field_office_name,
                                                        is_pwd,
                                                        is_senior_citizen,
                                                        date_of_birth,
                                                        supervision_start,
                                                        supervision_end,
                                                    } = row;

                                                    return (
                                                        <tr key={client_id} className="">
                                                            <td className="table-data">
                                                                <span className='text-blue-500 hover:text-blue-300'><a
                                                                    href={`http://ppis.probation.gov.ph/pis/factSheet?firstName=${first_name}&lastName=${last_name}&fieldOfficeId=${field_office_id}`
                                                                    }
                                                                    target='_blank'
                                                                >{`${last_name}, ${first_name} ${middle_name || ''}`}</a></span></td>
                                                            <td className="table-data">{region_name}</td>
                                                            <td className="table-data">{field_office_name}</td>
                                                            <td className="table-data">{`${dayjs(supervision_start).format('MMM DD, YYYY')} - ${dayjs(supervision_end).format('MMM DD, YYYY')}`}</td>
                                                            <td className="table-data">{gender}</td>
                                                            <td className="table-data">{parseInt(is_pwd) ? 'Yes' : 'No'}</td>
                                                            <td className="table-data">{parseInt(is_senior_citizen) ? 'Yes' : 'No'}</td>
                                                            <td className="table-data">{dayjs(date_of_birth).format('MMM DD, YYYY')}</td>
                                                            {/* <td className="table-data">{updatedAt ? `${dayjs(updatedAt).format('MMM DD, YYYY h:mm A')}` : 'None'}</td> */}
                                                            {/* <td className="table-data">{`${dayjs(createdAt).format('MMM DD, YYYY h:mm A')}`}</td> */}
                                                            <td className="table-data table-controls">
                                                                {

                                                                    USER_ACCESS.CLIENTS.VIEW.includes(session?.userRole) && <Link
                                                                        href={{
                                                                            pathname: '/clients/[id]/view',
                                                                            query: { id: client_id },
                                                                        }}
                                                                    >
                                                                        <ViewLink className="text-xs uppercase" />
                                                                    </Link>
                                                                }
                                                                {

                                                                    USER_ACCESS.CLIENTS.UPDATE.includes(session?.userRole) &&
                                                                    <Link
                                                                        href={{
                                                                            pathname: '/clients/[id]/edit',
                                                                            query: { id: client_id },
                                                                        }}
                                                                    >

                                                                        <EditLink className="text-xs uppercase" />
                                                                    </Link>
                                                                }
                                                                {

                                                                    USER_ACCESS.CLIENTS.DELETE.includes(session?.userRole) &&
                                                                    <DeleteLink
                                                                        className="text-xs uppercase"
                                                                        url={`/api/tc/client/delete/${client_id}`}
                                                                        confirmationContent="Are you sure you want to delete this Client?"
                                                                        successContent="Client has been deleted."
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
