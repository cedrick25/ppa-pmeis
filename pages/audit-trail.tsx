import { useState } from 'react';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import dayjs from 'dayjs';

import ProtectedRoute from '../components/layouts/ProtectedRoute';
import Button from '../components/partials/Button';
import SearchBox from '../components/partials/SearchBox';
import SelectBox from '../components/partials/SelectBox';
import TableLoader from '../components/partials/placeholders/TableLoader';
import Block from '../components/partials/placeholders/Block';
import Pagination from '../components/partials/Pagination';
import { USER_ACCESS } from '../utils/access';
import { useSession } from 'next-auth/react';

export default function AuditTrail() {
    const { data: session } = useSession();
    // Table settings
    const [pageLength, setPageLength] = useState({
        'label': process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10,
        'value': process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10,
    });
    const [pageNo, setPageNo] = useState(1);
    const [column, setColumn] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    // On page change callback
    const changePage = data => setPageNo(Math.ceil(data.selected + 1));

    // Fetch data
    const getAuditTrail = (pageLength, pageNo, column, searchQuery) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/system/audit-trail/${pageNo}/${pageLength.value}/${(column && column.value) ? `?column=${column.value}&value=${searchQuery}` : ''}`);
    const {
        isLoading,
        isError,
        data: response,
    } = useQuery(
        ['audit-trail', pageLength, pageNo, column, searchQuery],
        () => getAuditTrail(pageLength, pageNo, column, searchQuery),
        {
            // initialData: props.quarters,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    const download = useMutation(
        () =>
            axios.get(
                `${process.env.NEXT_PUBLIC_SERVICE_URL}/api/system/audit-trail/download/${pageNo}/${pageLength.value}/audit_trail.csv`,
            ),
        {
            onSuccess: res => {
                const tempLink = document.createElement('a')
                const blob = new Blob([res.data], { type: 'csv' })

                tempLink.href = window.URL.createObjectURL(blob)
                tempLink.setAttribute('download', `Audit Trail.csv`)
                document.body.appendChild(tempLink)
                tempLink.click()
            },
        }
    )

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.AUDIT_TRAIL.VIEW}>
            <h1 className="page-title">Audit Trail</h1>
            <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 justify-between pb-5">
                <div className="w-full flex flex-wrap space-y-3 md:space-x-3 md:space-y-0">
                    <SelectBox
                        className="text-sm"
                        options={[
                            // {
                            //     'label': 'Date and Time',
                            //     'value': 'created_date',
                            // },
                            {
                                'label': 'First Name',
                                'value': 'first_name',
                            },
                            {
                                'label': 'Middle Name',
                                'value': 'middle_name',
                            },
                            {
                                'label': 'Last Name',
                                'value': 'last_name',
                            },
                            {
                                'label': 'Email Address',
                                'value': 'email',
                            },
                            {
                                'label': 'Action Performed',
                                'value': 'action',
                            },
                            {
                                'label': 'Action Details',
                                'value': 'action_details',
                            },
                        ]}
                        value={column}
                        placeholder="Select Column"
                        onChange={e => {
                            setColumn(e);
                            setSearchQuery('');
                        }}
                    />
                    <SearchBox
                        className="w-auto text-sm"
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        placeholder="Search"
                        disabled={!column}
                    />
                </div>
                <div className="flex items-center w-64 space-x-2 text-sm mr-10">
                    <span>Show</span>
                    <SelectBox
                        className="w-24 text-sm"
                        options={[
                            {
                                'label': '10',
                                'value': 10,
                            },
                            {
                                'label': '25',
                                'value': 25,
                            },
                            {
                                'label': '50',
                                'value': 50,
                            },
                            {
                                'label': '100',
                                'value': 100,
                            },
                            {
                                'label': '200',
                                'value': 200,
                            },
                        ]}
                        value={pageLength}
                        onChange={setPageLength}
                        isClearable={false}
                    />
                    <span>entries</span>
                </div>
                {

                    USER_ACCESS.AUDIT_TRAIL.DOWNLOAD.includes(session?.userRole) &&
                    <Button className="ml-auto" onClick={() => download.mutate()}>Download</Button>
                }
            </div>

            {
                isLoading
                    ? <TableLoader headers={['Name', 'Region', 'Field Office', 'Sex', 'PWD', 'SC', 'DOB', '']} rowCount={pageLength.value} />
                    : isError || !response?.data || response?.data?.items?.length <= 0
                        ? <Block />
                        : (
                            <>
                                <div className="table-container">
                                    <table className="table">
                                        <thead className="table-head">
                                            <tr>
                                                <th className="table-header whitespace-nowrap">Date and Time</th>
                                                <th className="table-header whitespace-nowrap">Personnel Name</th>
                                                <th className="table-header whitespace-nowrap">Email Address</th>
                                                <th className="table-header whitespace-nowrap">Action Performed</th>
                                                <th className="table-header whitespace-nowrap">Action Details</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                response.data.items.map(row => {
                                                    const {
                                                        created_at,
                                                        audit_trail_id: id,
                                                        // userId,
                                                        last_name,
                                                        first_name,
                                                        middle_name,
                                                        email,
                                                        action,
                                                        action_details,
                                                    } = row;

                                                    return (
                                                        <tr key={id} className="">
                                                            <td className="table-data">{dayjs(created_at).format('MMM DD, YYYY hh:mm:ss A')}</td>
                                                            <td className="table-data">{`${last_name}, ${first_name} ${middle_name || ''}`}</td>
                                                            <td className="table-data">{email}</td>
                                                            <td className="table-data">{action}</td>
                                                            <td className="table-data text-xs"><pre>{JSON.stringify(action_details)}</pre></td>
                                                        </tr>
                                                    );
                                                })
                                            }
                                        </tbody>
                                    </table>
                                </div>

                                <Pagination
                                    itemCount={response?.data?.itemCount}
                                    itemLength={response?.data?.items?.length}
                                    pageNo={pageNo}
                                    pageLength={pageLength.value}
                                    pageCount={response?.data?.pageCount}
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
