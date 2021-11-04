import { useState } from 'react';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
// import { GetServerSideProps } from 'next';
import Link from 'next/link';
import dayjs from 'dayjs';
import ReactPaginate from 'react-paginate';

import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import SearchBox from '../../components/partials/SearchBox';
import TableLoader from '../../components/partials/placeholders/TableLoader';
import Block from '../../components/partials/placeholders/Block';
import CreateButton from '../../components/partials/CreateButton';
import DeleteLink from '../../components/partials/DeleteLink';
import EditLink from '../../components/partials/EditLink';
import ConfirmationModal from '../../components/partials/ConfirmationModal';

export default function Personnel(props) {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [modalState, setModalState] = useState('CONFIRM');
    const [id, setId] = useState();
    const [errors, setErrors] = useState('');

    const limit = 10;
    const getQuarters = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/user/list`);
    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery('quarters',
        getQuarters,
        // {
        //     initialData: props.quarters
        // }
    );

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
        onError: error => {
            const { message } = error.response.data;

            setModalState('ERROR');
            setErrors(message);
        },
    });

    return (
        <ProtectedRoute allowedRoles={['FIELD_OFFICER']}>
            <div>
                <h1 className="page-title">Personnel</h1>
                <div className="flex justify-between py-5">
                    <SearchBox
                        className="w-full md:w-4/12 xl:w-3/12 text-sm"
                        // value={query}
                        // onChange={e => handleSearchInput(e, setQuery)}
                        placeholder="Search Personnel"
                    />

                    <Link href="/personnel/create">
                        <CreateButton>New Personnel</CreateButton>
                    </Link>
                </div>

                {
                    isLoading
                        ? <TableLoader headers={['Name', 'Date Updated', 'Date Created', '']} rowCount={limit} />
                        : isError || !response?.data?.data || response?.data?.data?.length <= 0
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
                                                    response.data.data.map(row => {
                                                        const {
                                                            user_account_id,
                                                            email_address,
                                                            contact_number,
                                                            first_name,
                                                            middle_name,
                                                            last_name,
                                                            gender,
                                                            region_name,
                                                            field_office_name,
                                                            is_pwd,
                                                            is_sc,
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
                                                                <td className="table-data">{is_pwd ? 'Yes' : 'No'}</td>
                                                                <td className="table-data">{is_sc ? 'Yes' : 'No'}</td>
                                                                <td className="table-data">{dayjs(date_of_birth).format('MMM DD, YYYY')}</td>
                                                                {/* <td className="table-data">{updatedAt ? `${dayjs(updatedAt).format('MMM DD, YYYY h:mm A')}` : 'None'}</td> */}
                                                                {/* <td className="table-data">{`${dayjs(createdAt).format('MMM DD, YYYY h:mm A')}`}</td> */}
                                                                <td className="table-data table-controls">
                                                                    <Link
                                                                        href={{
                                                                            pathname: '/personnel/[id]',
                                                                            query: { id: user_account_id },
                                                                        }}
                                                                    >
                                                                        <EditLink className="text-xs uppercase" />
                                                                    </Link>
                                                                    <DeleteLink
                                                                        onClick={() => showConfirmation(user_account_id)}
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

                                    <div className="w-full flex justify-end overflow-x-auto md:overflow-visible">
                                        <div className="text-xs ml-2 mr-auto font-semibold text-gray-700 flex items-center">{response?.data?.data?.itemCount > 1 && `${start} - ${end} of ${response?.data?.data?.itemCount} items`}</div>
                                        <ReactPaginate
                                            containerClassName={'flex text-xs font-semibold shadow bg-white rounded-md'}
                                            pageClassName={'flex items-stretch text-gray-500 hover:text-gray-700'}
                                            pageLinkClassName={'px-3 py-2 mw-14 cursor-pointer hover:bg-gray-200 select-none'}
                                            activeClassName={'flex items-stretch'}
                                            activeLinkClassName={'px-3 py-2 text-white bg-emerald-500 mw-14 cursor-pointer hover:bg-emerald-500'}
                                            previousLabel={
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                                </svg>
                                            }
                                            previousClassName={'flex items-stretch text-gray-500'}
                                            previousLinkClassName={'px-3 py-2 mw-14 cursor-pointer rounded-l hover:bg-gray-200 hover:text-gray-700 select-none'}
                                            nextLabel={
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                                </svg>
                                            }
                                            nextClassName={'flex items-stretch text-gray-500'}
                                            nextLinkClassName={'px-3 py-2 mw-14 cursor-pointer rounded-r hover:bg-gray-200 hover:text-gray-700 select-none'}
                                            breakLabel={'...'}
                                            breakClassName={'text-gray-500 px-3 py-2 mw-14 cursor-pointer'}
                                            marginPagesDisplayed={2}
                                            // forcePage={offset / limit}
                                            pageRangeDisplayed={5}
                                            pageCount={response?.data?.data?.pageCount}
                                        // onPageChange={handlePageClick}
                                        />
                                    </div>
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
            </div >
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
