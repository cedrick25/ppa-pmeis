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
import Pagination from '../../components/partials/Pagination';
import { USER_ACCESS } from '../../utils/access';
import { useSession } from 'next-auth/react';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown';

export default function Restitutions(props) {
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
    const getRows = (pageNo, searchQuery, fieldOffice) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/rj/related-restitutions/${pageNo}/${pageLength}`, { params: { field_office_id: fieldOffice?.value } });
    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(
        ['restitutions', pageNo, searchQuery, fieldOffice],
        () => getRows(pageNo, searchQuery, fieldOffice),
        {
            // initialData: props.quarters,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.RJ_RESTITUTIONS.VIEW}>
            <h1 className="page-title">Restitutions (RJ I.B.3)</h1>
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
                    placeholder="Search"
                />

                <div className="flex space-x-3 w-full md:w-6/12 xl:w-4/12 justify-center md:justify-end">
                    {
                        USER_ACCESS.RJ_RESTITUTIONS.CREATE.includes(session?.userRole) &&
                        <Link href="/restitutions/create" passHref>
                            <CreateButton>New Restitution</CreateButton>
                        </Link>
                    }
                </div>
            </div>

            {
                isLoading
                    ? <TableLoader headers={[
                        'Created At',
                        'Civil Liability Original Amount',
                        'Civil Liability Start of Quarter',
                        'Amount Paid this Quarter',
                        'Balance end of Quarter',
                        'Group',
                        'Remarks',
                        '',
                    ]} rowCount={pageLength} />
                    : isError || !response?.data?.data || response?.data?.data?.items?.length <= 0
                        ? <Block />
                        : (
                            <>
                                <div className="table-container">
                                    <table className="table">
                                        <thead className="table-head">
                                            <tr>
                                                <th className="table-header w-72 whitespace-nowrap">Date Created</th>
                                                <th className="table-header w-72 text-center">Civil Liability Original Amount</th>
                                                <th className="table-header w-72 text-center">Civil Liability Start of Quarter</th>
                                                <th className="table-header w-72 text-center">Amount Paid this Quarter</th>
                                                <th className="table-header w-72 text-center">Balance end of Quarter</th>
                                                <th className="table-header w-72 whitespace-nowrap">Group</th>
                                                <th className="table-header w-72 whitespace-nowrap">Remarks</th>
                                                <th className="table-header w-72 whitespace-nowrap">Created By</th>
                                                <th className="table-header w-auto"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                response.data.data.items.map(row => {
                                                    const {
                                                        rj_related_restitution_id,
                                                        created_at,
                                                        original_amount,
                                                        start_of_quarter,
                                                        amount_paid,
                                                        balance,
                                                        rj_group,
                                                        remarks,
                                                        created_by,
                                                    } = row;

                                                    return (
                                                        <tr key={rj_related_restitution_id} className="">
                                                            <td className="table-data whitespace-normal">{dayjs(created_at).format('MMM DD, YYYY')}</td>
                                                            <td className="table-data">{original_amount}</td>
                                                            <td className="table-data">{start_of_quarter}</td>
                                                            <td className="table-data">{amount_paid}</td>
                                                            <td className="table-data">{balance}</td>
                                                            <td className="table-data">{rj_group}</td>
                                                            <td className="table-data">{remarks}</td>
                                                            <td className="table-data">{created_by}</td>
                                                            <td className="table-data table-controls">
                                                                {/* {

                                                                    USER_ACCESS.RJ_RESTITUTIONS.VIEW.includes(session?.userRole) && <Link
                                                                        href={{
                                                                            pathname: '/restitutions/[id]/view',
                                                                            query: { id: rj_related_restitution_id },
                                                                        }}
                                                                    >
                                                                        <ViewLink className="text-xs uppercase" />
                                                                    </Link>
                                                                } */}
                                                                {

                                                                    USER_ACCESS.RJ_RESTITUTIONS.DELETE.includes(session?.userRole) &&
                                                                    <DeleteLink
                                                                        className="text-xs uppercase"
                                                                        url={`/api/rj/related-restitutions/delete/${rj_related_restitution_id}`}
                                                                        confirmationContent="Are you sure you want to delete this Restitution?"
                                                                        successContent="Restitution has been deleted."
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
        </ProtectedRoute>
    );
}

