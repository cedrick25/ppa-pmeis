import { useState } from 'react';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
// import { GetServerSideProps } from 'next';
import Link from 'next/link';
import dayjs from 'dayjs';

import ProtectedRoute from '../../../components/layouts/ProtectedRoute';
import SearchBox from '../../../components/partials/SearchBox';
import TableLoader from '../../../components/partials/placeholders/TableLoader';
import Block from '../../../components/partials/placeholders/Block';
import Button from '../../../components/partials/Button';
import CreateButton from '../../../components/partials/CreateButton';
import DeleteLink from '../../../components/partials/DeleteLink';
import ActivityLink from '../../../components/partials/ActivityLink';
import EditLink from '../../../components/partials/EditLink';
import ConfirmationModal from '../../../components/partials/ConfirmationModal';
import Pagination from '../../../components/partials/Pagination';
import ChevronRight from '../../../components/partials/icons/ChevronRight';
import { USER_ACCESS } from '../../../utils/access';

const activity = [
    {
        timestamp: '2022-04-14 04:04:02',
        action: 'Logged In.',
    },
    {
        timestamp: '2022-04-14 04:14:32',
        action: 'Added a client.',
    },
    {
        timestamp: '2022-04-14 04:16:15',
        action: 'Added a supervision activity for Weyn, Cullen.',
    },
    {
        timestamp: '2022-04-14 04:24:02',
        action: 'Updated a venue.',
    },
    {
        timestamp: '2022-04-14 04:25:10',
        action: 'Updated an offense.',
    },
    {
        timestamp: '2022-04-14 05:04:02',
        action: 'Changed their password.',
    },
    {
        timestamp: '2022-04-14 05:14:02',
        action: 'Added a new quarter.',
    },
    {
        timestamp: '2022-04-14 05:24:02',
        action: 'Deleted a volunteer applicant.',
    },
    {
        timestamp: '2022-04-14 05:35:13',
        action: 'Added a new form.',
    },
    {
        timestamp: '2022-04-14 05:36:02',
        action: 'Downloaded a report: VPA Monitoring of NCR - Central Office HQ (1st quarter of 2022)',
    },
    {
        timestamp: '2022-04-14 05:40:20',
        action: 'Added an offense.',
    },
    {
        timestamp: '2022-04-14 05:41:02',
        action: 'Updated an offense.',
    },
    {
        timestamp: '2022-04-14 05:50:25',
        action: 'Added an offense.',
    },
]

export default function Personnel(props) {
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;
    const [pageNo, setPageNo] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');

    // On page change callback
    const changePage = data => setPageNo(Math.ceil(data.selected + 1));

    // Fetch data
    const getPersonnel = (pageNo, searchQuery) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/user/paginated/${pageNo}/${pageLength}`);
    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(
        ['personnel', pageNo, searchQuery],
        () => getPersonnel(pageNo, searchQuery),
        {
            // initialData: props.quarters,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    // Delete confirmation modal
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [modalState, setModalState] = useState('CONFIRM');
    const [id, setId] = useState();
    const [errors, setErrors] = useState('');

    const showConfirmation = id => {
        setId(id);
        setModalState('CONFIRM');
        setIsModalVisible(true);
    };

    const deleteRow = useMutation(() => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/user/delete/${id}`), {
        onSuccess: res => {
            if (!res.data.errors) {
                setModalState('SUCCESS');
                refetch();
            } else {
                setModalState('ERROR');
                setErrors(res.data.message);
            }
        },
        // onError: error => {
        //     const { message } = error.response.data;

        //     setModalState('ERROR');
        //     setErrors(message);
        // },
    });

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.PERSONNEL.VIEW}>
            <h1 className="page-title flex items-center">
                <Link href="/personnel">
                    <span className="link font-bold p-0 text-emerald-600">Personnel</span>
                </Link>
                <ChevronRight className="h-6 w-6 mx-3" />
                Activity
            </h1>
            <div className="flex justify-between pb-5">
                <span className="text-sm mt-3">Showing <span className="font-semibold">Juan Dela Cruz</span>'s Activity</span>
                <div className="flex space-x-3 w-full md:w-4/12 xl:w-3/12">
                    <Button>Download</Button>
                    <SearchBox
                        className="w-full text-sm"
                        // value={query}
                        // onChange={e => handleSearchInput(e, setQuery)}
                        placeholder="Search Juan's Activity"
                    />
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
                                                <th className="table-header w-72">Date and Time</th>
                                                <th className="table-header w-auto">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                activity.map(row => {
                                                    const {
                                                        timestamp,
                                                        action,
                                                    } = row;

                                                    return (
                                                        <tr key={timestamp} className="">
                                                            <td className="table-data">{dayjs(timestamp).format('MMM DD, YYYY hh:mm:ss A')}</td>
                                                            <td className="table-data">{action}</td>
                                                        </tr>
                                                    );
                                                })
                                            }
                                        </tbody>
                                    </table>
                                </div>

                                <Pagination
                                    itemCount={activity.length}
                                    itemLength={activity.length}
                                    pageNo={pageNo}
                                    pageLength={pageLength}
                                    pageCount={response?.data?.data?.pageCount}
                                    onPageChange={changePage}
                                />
                            </>
                        )
            }

            <ConfirmationModal
                modalState={modalState}
                visible={isModalVisible}
                onConfirm={() => deleteRow.mutate()}
                onClose={() => setIsModalVisible(false)}
                confirmationContent="Are you sure you want to delete this Personnel?"
                successContent="Personnel has been deleted."
                errorContent={errors}
            />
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
