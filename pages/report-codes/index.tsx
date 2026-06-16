import { useQuery } from 'react-query';
import axios from 'axios';
import Link from 'next/link';
import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import TableLoader from '../../components/partials/placeholders/TableLoader';
import Block from '../../components/partials/placeholders/Block';
import EditLink from '../../components/partials/EditLink';
import { USER_ACCESS } from '../../utils/access';

export default function ReportCodes() {
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;

    // Fetch data
    const getReportCodes = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/system-code-settings/list`);
    const {
        isLoading,
        isError,
        data: response,
    } = useQuery(
        ['offenses'],
        () => getReportCodes(),
        {
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.REPORT_CODES}>
            <h1 className="page-title">Report Codes</h1>
            <div className="flex justify-between pb-5">
                {/* <SearchBox
                    className="w-full md:w-4/12 xl:w-3/12 text-sm opacity-0"
                    // value={query}
                    // onChange={e => handleSearchInput(e, setQuery)}
                    placeholder="Search Report Codes"
                /> */}
            </div>

            {
                isLoading
                    ? <TableLoader headers={['Name', 'Value', '']} rowCount={pageLength} />
                    : isError || !response?.data || response?.data?.length <= 0
                        ? <Block />
                        : (
                            <>
                                <div className="table-container">
                                    <table className="table">
                                        <thead className="table-head">
                                            <tr>
                                                <th className="table-header">Name</th>
                                                <th className="table-header">Value</th>
                                                <th className="table-header w-auto"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                response.data.map(row => {
                                                    const {
                                                        systemCodeId: id,
                                                        name,
                                                        value,
                                                    } = row;

                                                    return (
                                                        <tr key={id} className="">
                                                            <td className="table-data font-bold">{name}</td>
                                                            <td className="table-data">{value}</td>
                                                            <td className="table-data table-controls">
                                                                <Link
                                                                    href={{
                                                                        pathname: '/report-codes/[id]',
                                                                        query: { id },
                                                                    }}
                                                                >
                                                                    <EditLink className="text-xs uppercase" />
                                                                </Link>
                                                            </td>
                                                        </tr>
                                                    );
                                                })
                                            }
                                        </tbody>
                                    </table>
                                </div>
                            </>
                        )
            }

        </ProtectedRoute>
    );
}
