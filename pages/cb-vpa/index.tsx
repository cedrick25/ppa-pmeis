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
import EditLink from '../../components/partials/EditLink';
import DeleteLink from '../../components/partials/DeleteLink';
import Pagination from '../../components/partials/Pagination';
import { USER_ACCESS } from '../../utils/access';
import { useSession } from 'next-auth/react';
import ViewLink from '../../components/partials/ViewLink';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown';

export default function CBVPA(props) {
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
    const getSessions = (pageNo, pageLength, fieldOffice) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/capability-building/${pageNo}/${pageLength}`, { params: { field_office_id: fieldOffice?.value } });
    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(
        ['cb-vpa', pageNo, pageLength, fieldOffice],
        () => getSessions(pageNo, pageLength, fieldOffice),
        {
            // initialData: props.quarters,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.CB_VPA.VIEW}>
            <h1 className="page-title">CAPABILITY BUILDING - VPA (CB II.A.2)</h1>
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
                        USER_ACCESS.CB_VPA.CREATE.includes(session?.userRole) &&
                        <Link href="/cb-vpa/create" passHref>
                            <CreateButton>New Training</CreateButton>
                        </Link>
                    }
                </div>
            </div>

            {
                isLoading
                    ? <TableLoader headers={[
                        'Date',
                        'Region',
                        'Field Office',
                        'Category',
                        'Title',
                        'Participants',
                        'In-House',
                        'Out-House',
                        'Training Hours',
                        '',
                    ]} rowCount={pageLength} />
                    : isError || !response?.data?.data || response?.data?.data?.items?.filter(row => row.type === 'VPA').length <= 0
                        ? <Block />
                        : (
                            <>
                                <div className="table-container">
                                    <table className="table">
                                        <thead className="table-head">
                                            <tr>
                                                <th className="table-header w-72 whitespace-nowrap">Date</th>
                                                <th className="table-header w-72 whitespace-nowrap">Region</th>
                                                <th className="table-header w-72 whitespace-nowrap">Field Office</th>
                                                <th className="table-header w-72 whitespace-nowrap">Category</th>
                                                <th className="table-header w-72 whitespace-nowrap">Title</th>
                                                <th className="table-header w-72 whitespace-nowrap">Participants</th>
                                                <th className="table-header w-72 whitespace-nowrap">In-House</th>
                                                <th className="table-header w-72 whitespace-nowrap">Out-House</th>
                                                <th className="table-header w-72 whitespace-nowrap">Training Hours</th>
                                                <th className="table-header w-auto"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                response.data.data.items.filter(row => row.type === 'VPA').map(row => {
                                                    const {
                                                        capability_building_id: id,
                                                        subtype,
                                                        title,
                                                        start_date,
                                                        end_date,
                                                        no_of_participants,
                                                        no_of_training_hours,
                                                        tc_in_house,
                                                        tc_out_house,
                                                        field_office,
                                                        region,
                                                    } = row;

                                                    return (
                                                        <tr key={id} className="">
                                                            <td className="table-data">{dayjs(start_date).format('MMM DD, YYYY')} - {dayjs(end_date).format('MMM DD, YYYY')}</td>
                                                            <td className="table-data">{region}</td>
                                                            <td className="table-data">{field_office}</td>
                                                            <td className="table-data">{subtype}</td>
                                                            <td className="table-data">{title}</td>
                                                            <td className="table-data">{no_of_participants}</td>
                                                            <td className="table-data">{tc_in_house}</td>
                                                            <td className="table-data">{tc_out_house}</td>
                                                            <td className="table-data">{no_of_training_hours}</td>
                                                            <td className="table-data table-controls">
                                                                {

                                                                    USER_ACCESS.CB_VPA.VIEW.includes(session?.userRole) && <Link
                                                                        href={{
                                                                            pathname: '/cb-vpa/[id]/view',
                                                                            query: { id },
                                                                        }}
                                                                    >
                                                                        <ViewLink className="text-xs uppercase" />
                                                                    </Link>
                                                                }
                                                                {

                                                                    USER_ACCESS.CB_VPA.UPDATE.includes(session?.userRole) &&
                                                                    <Link
                                                                        href={{
                                                                            pathname: '/cb-vpa/[id]/edit',
                                                                            query: { id },
                                                                        }}
                                                                    >

                                                                        <EditLink className="text-xs uppercase" />
                                                                    </Link>
                                                                }
                                                                {

                                                                    USER_ACCESS.CB_VPA.DELETE.includes(session?.userRole) &&
                                                                    <DeleteLink
                                                                        className="text-xs uppercase"
                                                                        url={`/api/volunteerism/capability-building/delete/${id}`}
                                                                        confirmationContent="Are you sure you want to delete this Training?"
                                                                        successContent="Training has been deleted."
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

