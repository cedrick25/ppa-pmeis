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
import ConfirmationModal from '../../components/partials/ConfirmationModal';
import Pagination from '../../components/partials/Pagination';

export default function Positions(props) {
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;
    const [pageNo, setPageNo] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');

    // On page change callback
    const changePage = data => setPageNo(Math.ceil(data.selected + 1));

    // Fetch data
    const getPositions = (pageNo, searchQuery) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/user/position/${pageNo}/${pageLength}`);
    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(
        ['positions', pageNo, searchQuery],
        () => getPositions(pageNo, searchQuery),
        {
            // initialData: props.positions,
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

    const deleteRow = useMutation(() => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/user/position/delete/${id}`), {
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
        <ProtectedRoute allowedRoles={['FIELD_OFFICER']}>
            <h1 className="page-title">Positions</h1>
            <div className="flex justify-between pb-5">
                <SearchBox
                    className="w-full md:w-4/12 xl:w-3/12 text-sm opacity-0"
                    // value={query}
                    // onChange={e => handleSearchInput(e, setQuery)}
                    placeholder="Search Positions"
                />

                <Link href="/positions/create">
                    <CreateButton>New Position</CreateButton>
                </Link>
            </div>

            {
                isLoading
                    ? <TableLoader headers={['Name', 'Date Created', '']} rowCount={pageLength} />
                    : isError || !response?.data?.data || response?.data?.data?.items?.length <= 0
                        ? <Block />
                        : (
                            <>
                                <div className="table-container">
                                    <table className="table">
                                        <thead className="table-head">
                                            <tr>
                                                <th className="table-header w-72">Name</th>
                                                <th className="table-header w-72">Date Created</th>
                                                <th className="table-header w-auto"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                response.data.data.items.map(row => {
                                                    const {
                                                        positionId,
                                                        name,
                                                        updatedAt,
                                                        createdAt,
                                                    } = row;

                                                    return (
                                                        <tr key={positionId} className="">
                                                            <td className="table-data">{name}</td>
                                                            <td className="table-data">{`${dayjs(createdAt).format('MMM DD, YYYY h:mm A')}`}</td>
                                                            <td className="table-data table-controls">
                                                                <DeleteLink
                                                                    onClick={() => showConfirmation(positionId)}
                                                                    className="text-xs uppercase"
                                                                />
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

            <ConfirmationModal
                modalState={modalState}
                visible={isModalVisible}
                onConfirm={() => deleteRow.mutate()}
                onClose={() => setIsModalVisible(false)}
                confirmationContent="Are you sure you want to delete this Position?"
                successContent="Position has been deleted."
                errorContent={errors}
            />
        </ProtectedRoute>
    );
}

// export const getServerSideProps: GetServerSideProps = async (context) => {
//     const session  = await getSession(context);
//     const quarters = await axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/quarter/list`, {
//         headers: {
//             Authorization: 'Bearer ' + session.accessToken,
//         }
//     });

//     return {
//         props: { quarters: quarters.data }
//     }
// }
