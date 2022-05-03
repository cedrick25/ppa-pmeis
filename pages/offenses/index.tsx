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

export default function Offenses(props) {
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;
    const [pageNo, setPageNo] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');

    // On page change callback
    const changePage = data => setPageNo(Math.ceil(data.selected + 1));

    // Fetch data
    const getOffenses = (pageNo, searchQuery) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/rj/offense/list`);
    // const getOffenses = (pageNo, searchQuery) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/rj/offense/${pageNo}/${pageLength}`);
    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(
        ['offenses', pageNo, searchQuery],
        () => getOffenses(pageNo, searchQuery),
        {
            // initialData: props.offenses,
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

    const deleteRow = useMutation(() => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/rj/offense/delete/${id}`), {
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
            <h1 className="page-title">Offenses</h1>
            <div className="flex justify-between pb-5">
                <SearchBox
                    className="w-full md:w-4/12 xl:w-3/12 text-sm opacity-0"
                    // value={query}
                    // onChange={e => handleSearchInput(e, setQuery)}
                    placeholder="Search Offenses"
                />

                <Link href="/offenses/create">
                    <CreateButton>New Offense</CreateButton>
                </Link>
            </div>

            {
                isLoading
                    ? <TableLoader headers={['Name', 'Cagegory', 'Date Updated', 'Date Created', '']} rowCount={pageLength} />
                    : isError || !response?.data?.data || response?.data?.data?.length <= 0
                        // : isError || !response?.data?.data || response?.data?.data?.items?.length <= 0
                        ? <Block />
                        : (
                            <>
                                <div className="table-container">
                                    <table className="table">
                                        <thead className="table-head">
                                            <tr>
                                                <th className="table-header w-72">Name</th>
                                                <th className="table-header w-72">Category</th>
                                                <th className="table-header w-72">Date Updated</th>
                                                <th className="table-header w-72">Date Created</th>
                                                <th className="table-header w-auto"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                // response.data.data.items.map(row => {
                                                response.data.data.map(row => {
                                                    const {
                                                        offensesId: offenseId,
                                                        name,
                                                        type,
                                                        updatedAt,
                                                        createdAt,
                                                    } = row;

                                                    return (
                                                        <tr key={offenseId} className="">
                                                            <td className="table-data">{name}</td>
                                                            <td className="table-data">{type === 'DO' ? 'Drug Offense' : 'Non-Drug Offense'}</td>
                                                            <td className="table-data">{updatedAt ? `${dayjs(updatedAt).format('MMM DD, YYYY h:mm A')}` : 'None'}</td>
                                                            <td className="table-data">{`${dayjs(createdAt).format('MMM DD, YYYY h:mm A')}`}</td>
                                                            <td className="table-data table-controls">
                                                                <Link
                                                                    href={{
                                                                        pathname: '/offenses/[id]',
                                                                        query: { id: offenseId },
                                                                    }}
                                                                >
                                                                    <EditLink className="text-xs uppercase" />
                                                                </Link>
                                                                <DeleteLink
                                                                    onClick={() => showConfirmation(offenseId)}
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

            <ConfirmationModal
                modalState={modalState}
                visible={isModalVisible}
                onConfirm={() => deleteRow.mutate()}
                onClose={() => setIsModalVisible(false)}
                confirmationContent="Are you sure you want to delete this Offense?"
                successContent="Offense has been deleted."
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
