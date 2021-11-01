import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import { useState } from 'react';
import axios from 'axios';
import { useQuery } from 'react-query';
import { GetServerSideProps } from 'next';
import Link from 'next/link';
import { getSession } from 'next-auth/client'
import dayjs from 'dayjs'

import SearchBox from '../../components/partials/SearchBox';
import TableLoader from '../../components/partials/placeholders/TableLoader';
import Block from '../../components/partials/placeholders/Block';
import CreateButton from '../../components/partials/CreateButton';
import EditLink from '../../components/partials/EditLink';
import DeleteLink from '../../components/partials/DeleteLink';
import { alertIcon } from '../../components/partials/Alert';
import Modal from '../../components/partials/Modal';

export default function Clients(props) {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [modalState, setModalState] = useState('CONFIRM');

    const states = {
        'CONFIRM': <>
            <div className="mx-auto mb-5 transform scale-150">
                {alertIcon('warning')}
            </div>
            <div className="text-center">
                <div className="text-3xl font-semibold">Are you sure?</div>
                <div className="mt-3">Are you sure you want to delete this Client?</div>
            </div>
            <div className="flex justify-center space-x-5 mt-8">
                <button className="px-4 py-2 text-sm font-medium text-white shadow bg-light-blue-500 focus:outline-none focus:ring rounded hover:bg-light-blue-600 hover:shadow-none">Delete</button>
                <button onClick={() => setIsModalVisible(false)} className="px-4 py-2 text-sm font-medium text-white shadow bg-gray-500 focus:outline-none focus:ring rounded hover:bg-gray-600 hover:shadow-none">Cancel</button>
            </div>
        </>,
    };

    
    const showConfirmation = id => {
        setModalState('CONFIRM');

        setIsModalVisible(true);
    };

    const limit = 10;
    const getClients = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/venue/list`);
    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery('quarters',
        getClients,
        // {
        //     initialData: props.quarters
        // }
    );

    return (
        // <ProtectedRoute allowedRoles={['FIELD_OFFICER', 'REGIONAL_DIRECTOR', 'NATIONAL_DIRECTOR']}>
        <ProtectedRoute allowedRoles={['FIELD_OFFICER']}>
            <div>
                <h1 className="page-title">Clients</h1>
                <div className="flex justify-between py-5">
                    <SearchBox
                        className="w-full md:w-4/12 xl:w-3/12 text-sm"
                        // value={query}
                        // onChange={e => handleSearchInput(e, setQuery)}
                        placeholder="Search Clients"
                    />

                    <Link href="/clients/create">
                        <CreateButton>New Client</CreateButton>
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
                                                    <th className="table-header w-72">Sex</th>
                                                    <th className="table-header w-72">Offense Category</th>
                                                    <th className="table-header w-72">Supervision Period</th>
                                                    <th className="table-header w-72">Date Created</th>
                                                    <th className="table-header w-auto"></th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    response.data.data.map(meeting => {
                                                        const {
                                                            venueId,
                                                            name,
                                                            updatedAt,
                                                            createdAt,
                                                        } = meeting;

                                                        return (
                                                            <>
                                                            <tr key={venueId} className="">
                                                                <td className="table-data">Roto, Jayson S.</td>
                                                                <td className="table-data">M</td>
                                                                <td className="table-data">NDO</td>
                                                                <td className="table-data">23-Sep-15 - 23-Sep-20</td>
                                                                <td className="table-data">{`${dayjs(createdAt).format('MMM DD, YYYY h:mm A')}`}</td>
                                                                <td className="table-data table-controls">
                                                                    <Link 
                                                                        href={{
                                                                            pathname: '/clients/[id]',
                                                                            query: { id: venueId },
                                                                        }}
                                                                    >
                                                                        <EditLink className="text-xs uppercase"/>
                                                                    </Link>
                                                                    <DeleteLink 
                                                                        onClick={() => showConfirmation(venueId)} 
                                                                        className="text-xs uppercase"
                                                                    />
                                                                </td>
                                                            </tr>
                                                            <tr key={venueId} className="">
                                                                <td className="table-data">Papiona, Carlito</td>
                                                                <td className="table-data">M</td>
                                                                <td className="table-data">NDO</td>
                                                                <td className="table-data">20-Jun-16 - 20-Jun-20</td>
                                                                <td className="table-data">{`${dayjs(createdAt).format('MMM DD, YYYY h:mm A')}`}</td>
                                                                <td className="table-data table-controls">
                                                                    <Link 
                                                                        href={{
                                                                            pathname: '/clients/[id]',
                                                                            query: { id: venueId },
                                                                        }}
                                                                    >
                                                                        <EditLink className="text-xs uppercase"/>
                                                                    </Link>
                                                                    <DeleteLink 
                                                                        onClick={() => showConfirmation(venueId)} 
                                                                        className="text-xs uppercase"
                                                                    />
                                                                </td>
                                                            </tr>
                                                            <tr key={venueId} className="">
                                                                <td className="table-data">Vicente, Rene F.</td>
                                                                <td className="table-data">M</td>
                                                                <td className="table-data">NDO</td>
                                                                <td className="table-data">21-Oct-16 - 21-Oct-20</td>
                                                                <td className="table-data">{`${dayjs(createdAt).format('MMM DD, YYYY h:mm A')}`}</td>
                                                                <td className="table-data table-controls">
                                                                    <Link 
                                                                        href={{
                                                                            pathname: '/clients/[id]',
                                                                            query: { id: venueId },
                                                                        }}
                                                                    >
                                                                        <EditLink className="text-xs uppercase"/>
                                                                    </Link>
                                                                    <DeleteLink 
                                                                        onClick={() => showConfirmation(venueId)} 
                                                                        className="text-xs uppercase"
                                                                    />
                                                                </td>
                                                            </tr>
                                                            <tr key={venueId} className="">
                                                                <td className="table-data">Briones, Joseph D.</td>
                                                                <td className="table-data">M</td>
                                                                <td className="table-data">NDO</td>
                                                                <td className="table-data">23-Sep-15 - 23-Sep-20</td>
                                                                <td className="table-data">{`${dayjs(createdAt).format('MMM DD, YYYY h:mm A')}`}</td>
                                                                <td className="table-data table-controls">
                                                                    <Link 
                                                                        href={{
                                                                            pathname: '/clients/[id]',
                                                                            query: { id: venueId },
                                                                        }}
                                                                    >
                                                                        <EditLink className="text-xs uppercase"/>
                                                                    </Link>
                                                                    <DeleteLink 
                                                                        onClick={() => showConfirmation(venueId)} 
                                                                        className="text-xs uppercase"
                                                                    />
                                                                </td>
                                                            </tr>
                                                            <tr key={venueId} className="">
                                                                <td className="table-data">Bartolazo, Maximo C.</td>
                                                                <td className="table-data">M</td>
                                                                <td className="table-data">NDO</td>
                                                                <td className="table-data">23-Sep-15 - 23-Sep-20</td>
                                                                <td className="table-data">{`${dayjs(createdAt).format('MMM DD, YYYY h:mm A')}`}</td>
                                                                <td className="table-data table-controls">
                                                                    <Link 
                                                                        href={{
                                                                            pathname: '/clients/[id]',
                                                                            query: { id: venueId },
                                                                        }}
                                                                    >
                                                                        <EditLink className="text-xs uppercase"/>
                                                                    </Link>
                                                                    <DeleteLink 
                                                                        onClick={() => showConfirmation(venueId)} 
                                                                        className="text-xs uppercase"
                                                                    />
                                                                </td>
                                                            </tr>
                                                            <tr key={venueId} className="">
                                                                <td className="table-data">Balatero, Mark Anthony S.</td>
                                                                <td className="table-data">M</td>
                                                                <td className="table-data">NDO</td>
                                                                <td className="table-data">23-Sep-15 - 23-Sep-20</td>
                                                                <td className="table-data">{`${dayjs(createdAt).format('MMM DD, YYYY h:mm A')}`}</td>
                                                                <td className="table-data table-controls">
                                                                    <Link 
                                                                        href={{
                                                                            pathname: '/clients/[id]',
                                                                            query: { id: venueId },
                                                                        }}
                                                                    >
                                                                        <EditLink className="text-xs uppercase"/>
                                                                    </Link>
                                                                    <DeleteLink 
                                                                        onClick={() => showConfirmation(venueId)} 
                                                                        className="text-xs uppercase"
                                                                    />
                                                                </td>
                                                            </tr>
                                                            <tr key={venueId} className="">
                                                                <td className="table-data">Mendoza, Bonifacio O.</td>
                                                                <td className="table-data">M</td>
                                                                <td className="table-data">NDO</td>
                                                                <td className="table-data">23-Sep-15 - 23-Sep-20</td>
                                                                <td className="table-data">{`${dayjs(createdAt).format('MMM DD, YYYY h:mm A')}`}</td>
                                                                <td className="table-data table-controls">
                                                                    <Link 
                                                                        href={{
                                                                            pathname: '/clients/[id]',
                                                                            query: { id: venueId },
                                                                        }}
                                                                    >
                                                                        <EditLink className="text-xs uppercase"/>
                                                                    </Link>
                                                                    <DeleteLink 
                                                                        onClick={() => showConfirmation(venueId)} 
                                                                        className="text-xs uppercase"
                                                                    />
                                                                </td>
                                                            </tr>
                                                            <tr key={venueId} className="">
                                                                <td className="table-data">Villarubia, Renato</td>
                                                                <td className="table-data">M</td>
                                                                <td className="table-data">NDO</td>
                                                                <td className="table-data">23-Sep-15 - 23-Sep-20</td>
                                                                <td className="table-data">{`${dayjs(createdAt).format('MMM DD, YYYY h:mm A')}`}</td>
                                                                <td className="table-data table-controls">
                                                                    <Link 
                                                                        href={{
                                                                            pathname: '/clients/[id]',
                                                                            query: { id: venueId },
                                                                        }}
                                                                    >
                                                                        <EditLink className="text-xs uppercase"/>
                                                                    </Link>
                                                                    <DeleteLink 
                                                                        onClick={() => showConfirmation(venueId)} 
                                                                        className="text-xs uppercase"
                                                                    />
                                                                </td>
                                                            </tr>
                                                            <tr key={venueId} className="">
                                                                <td className="table-data">Condino, Lordie D.</td>
                                                                <td className="table-data">M</td>
                                                                <td className="table-data">NDO</td>
                                                                <td className="table-data">23-Sep-15 - 23-Sep-20</td>
                                                                <td className="table-data">{`${dayjs(createdAt).format('MMM DD, YYYY h:mm A')}`}</td>
                                                                <td className="table-data table-controls">
                                                                    <Link 
                                                                        href={{
                                                                            pathname: '/clients/[id]',
                                                                            query: { id: venueId },
                                                                        }}
                                                                    >
                                                                        <EditLink className="text-xs uppercase"/>
                                                                    </Link>
                                                                    <DeleteLink 
                                                                        onClick={() => showConfirmation(venueId)} 
                                                                        className="text-xs uppercase"
                                                                    />
                                                                </td>
                                                            </tr>
                                                            <tr key={venueId} className="">
                                                                <td className="table-data">Roto, Jayson S.</td>
                                                                <td className="table-data">M</td>
                                                                <td className="table-data">NDO</td>
                                                                <td className="table-data">23-Sep-15 - 23-Sep-20</td>
                                                                <td className="table-data">{`${dayjs(createdAt).format('MMM DD, YYYY h:mm A')}`}</td>
                                                                <td className="table-data table-controls">
                                                                    <Link 
                                                                        href={{
                                                                            pathname: '/clients/[id]',
                                                                            query: { id: venueId },
                                                                        }}
                                                                    >
                                                                        <EditLink className="text-xs uppercase"/>
                                                                    </Link>
                                                                    <DeleteLink 
                                                                        onClick={() => showConfirmation(venueId)} 
                                                                        className="text-xs uppercase"
                                                                    />
                                                                </td>
                                                            </tr>
                                                            <tr key={venueId} className="">
                                                                <td className="table-data">Roto, Jayson S.</td>
                                                                <td className="table-data">M</td>
                                                                <td className="table-data">NDO</td>
                                                                <td className="table-data">23-Sep-15 - 23-Sep-20</td>
                                                                <td className="table-data">{`${dayjs(createdAt).format('MMM DD, YYYY h:mm A')}`}</td>
                                                                <td className="table-data table-controls">
                                                                    <Link 
                                                                        href={{
                                                                            pathname: '/clients/[id]',
                                                                            query: { id: venueId },
                                                                        }}
                                                                    >
                                                                        <EditLink className="text-xs uppercase"/>
                                                                    </Link>
                                                                    <DeleteLink 
                                                                        onClick={() => showConfirmation(venueId)} 
                                                                        className="text-xs uppercase"
                                                                    />
                                                                </td>
                                                            </tr>
                                                            </>
                                                        );
                                                    })
                                                }
                                            </tbody>
                                        </table>
                                    </div>

                                    {/* <div className="w-full flex justify-end overflow-x-auto md:overflow-visible">
                                            <div className="text-xs ml-2 mr-auto font-semibold text-gray-700 flex items-center">{response.data.total > 1 && `${start} - ${end} of ${response.data.total} items`}</div>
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
                                                forcePage={offset / limit}
                                                pageRangeDisplayed={5}
                                                pageCount={response.data.totalPages}
                                                onPageChange={handlePageClick}
                                            />
                                        </div> */}
                                </>
                            )
                }

            <Modal visible={isModalVisible} onClose={() => setIsModalVisible(false)} title="">
                <div className="flex flex-col w-full pt-3">
                    {states[modalState]}
                </div>
            </Modal>
            </div >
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
