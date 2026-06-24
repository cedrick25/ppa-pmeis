import { useState, useEffect } from 'react';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import Link from 'next/link';
import dayjs from 'dayjs';
import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import TableLoader from '../../components/partials/placeholders/TableLoader';
import Block from '../../components/partials/placeholders/Block';
import ChevronRight from '../../components/partials/icons/ChevronRight';
import ViewLink from '../../components/partials/ViewLink';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown';
import Button from '../../components/partials/Button';
import { USER_ACCESS } from '../../utils/access';
import { useSession } from 'next-auth/react';
import { formatClientName } from '../../utils/clientName';
import { CMIS_SOURCES, getCmisSourceLabel, isF5T11Source, type CmisSourceKey } from '../../utils/cmisSources';

export default function SyncCmisClients() {
    const { data: session } = useSession();
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;

    const [cmisSource, setCmisSource] = useState<CmisSourceKey>('f5t7');
    const [cmisRegion, setCmisRegion] = useState<any>();
    const [cmisFieldOffice, setCmisFieldOffice] = useState<any>();
    const [cmisCursor, setCmisCursor] = useState<number | null>(null);
    const [cmisCursorStack, setCmisCursorStack] = useState<(number | null)[]>([]);
    const [cmisYearMonth, setCmisYearMonth] = useState(() => dayjs().format('YYYY-MM'));
    const [cmisSearch, setCmisSearch] = useState('');
    const [syncMessage, setSyncMessage] = useState('');
    const [appliedFilters, setAppliedFilters] = useState<{
        source: CmisSourceKey;
        fieldOffice: any;
        yearMonth: string;
        search: string;
    } | null>(null);

    const resetCmisPagination = () => {
        setCmisCursor(null);
        setCmisCursorStack([]);
    };

    const clearAppliedFilters = () => {
        resetCmisPagination();
        setAppliedFilters(null);
    };

    useEffect(() => {
        if (session?.userRole) {
            if (!session?.hasRegionDropdown) {
                setCmisRegion({ value: session?.regionId, label: session?.regionId });

                if (!session?.hasFieldOfficeDropdown) {
                    setCmisFieldOffice({
                        value: session?.fieldOfficeId,
                        label: session?.fieldOfficeId,
                    });
                }
            }
        }
    }, [session]);

    const hasRegionFilter = !!session?.hasRegionDropdown;
    const hasFieldOfficeFilter = !!session?.hasFieldOfficeDropdown;
    const filtersReady = (!hasRegionFilter || !!cmisRegion)
        && (!hasFieldOfficeFilter || !!cmisFieldOffice);
    const canSearch = filtersReady && !!cmisYearMonth;

    const getCmisClients = (source: CmisSourceKey, cursor: number | null, fieldOffice: any, yearMonth: string, search: string) =>
        axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/cmis/${source}/clients`, {
            params: {
                page_size: pageLength,
                field_office_id: fieldOffice?.value,
                year_month: yearMonth || undefined,
                search: search || undefined,
                cursor: cursor ?? undefined,
            },
        });

    const {
        isLoading: isCmisLoading,
        isError: isCmisError,
        error: cmisError,
        data: cmisResponse,
        refetch: refetchCmis,
    } = useQuery<any>(
        ['cmis-clients', cmisCursor, appliedFilters],
        () => getCmisClients(
            appliedFilters!.source,
            cmisCursor,
            appliedFilters!.fieldOffice,
            appliedFilters!.yearMonth,
            appliedFilters!.search,
        ),
        {
            enabled: !!appliedFilters,
            retry: false,
            keepPreviousData: true,
        },
    );

    const cmisHasMore = cmisResponse?.data?.data?.hasMore ?? false;
    const cmisNextCursor = cmisResponse?.data?.data?.nextCursor ?? null;

    const handleFilterSearch = () => {
        resetCmisPagination();
        setAppliedFilters({
            source: cmisSource,
            fieldOffice: cmisFieldOffice,
            yearMonth: cmisYearMonth,
            search: cmisSearch,
        });
    };

    const activeSource = appliedFilters?.source ?? cmisSource;
    const showF5T11Columns = isF5T11Source(activeSource);

    const syncOneCmis = useMutation<any, any, { source: CmisSourceKey; cmisId: number }>(
        ({ source, cmisId }) => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/cmis/${source}/sync/${cmisId}`),
        {
            onSuccess: () => {
                setSyncMessage('CMIS client sync complete.');
                refetchCmis();
            },
        },
    );

    const syncAllCmis = useMutation<any, any, { source: CmisSourceKey; fieldOffice: any; yearMonth: string }>(
        ({ source, fieldOffice, yearMonth }) => axios.post(
            `${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/cmis/${source}/sync`,
            {
                fieldOfficeId: fieldOffice?.value ?? null,
                yearMonth: yearMonth || null,
            },
        ),
        {
            onSuccess: (response) => {
                const summary = response?.data?.data ?? {};
                const created = summary.created ?? 0;
                const updated = summary.updated ?? 0;
                const linked = summary.linked ?? 0;
                const skipped = summary.skipped ?? 0;
                const failed = summary.failed ?? 0;
                setSyncMessage(
                    `Sync all complete. Created: ${created}, Updated: ${updated}, Linked: ${linked}, Skipped: ${skipped}, Failed: ${failed}.`,
                );
                refetchCmis();
            },
            onError: () => {
                setSyncMessage('Unable to sync all CMIS clients.');
            },
        },
    );

    const handleSyncAll = () => {
        if (!appliedFilters) {
            return;
        }

        syncAllCmis.mutate({
            source: appliedFilters.source,
            fieldOffice: appliedFilters.fieldOffice,
            yearMonth: appliedFilters.yearMonth,
        });
    };

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.CLIENTS.CREATE}>
            <div>
                <h1 className="page-title flex items-center">
                    <Link href="/clients">
                        <span className="link font-bold p-0 text-emerald-600">Clients</span>
                    </Link>
                    <ChevronRight className="h-6 w-6 mx-3" />
                    Sync CMIS
                </h1>

                <div className="mb-5 rounded border border-gray-200 bg-white p-4 shadow-sm">
                    <div className="flex flex-col gap-4 mb-4">
                        <div>
                            <h2 className="font-semibold text-gray-600">{getCmisSourceLabel(cmisSource)}</h2>
                            <p className="text-sm text-gray-500">
                                Select a CMIS form, region, field office, and year/month, then click Filter/Search to preview clients.
                            </p>
                        </div>

                        <div className="flex flex-col lg:flex-row lg:items-end gap-3">
                            <div className="w-full lg:w-72 flex flex-col space-y-2">
                                <label htmlFor="cmis-source" className="font-semibold text-gray-500 text-sm">
                                    CMIS Form
                                </label>
                                <select
                                    id="cmis-source"
                                    className="form-input text-sm"
                                    value={cmisSource}
                                    onChange={e => {
                                        setCmisSource(e.target.value as CmisSourceKey);
                                        clearAppliedFilters();
                                    }}
                                >
                                    {CMIS_SOURCES.map(source => (
                                        <option key={source.value} value={source.value}>
                                            {source.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {hasRegionFilter && (
                                <div className="w-full lg:w-64 flex flex-col space-y-2">
                                    <label htmlFor="cmis-region" className="font-semibold text-gray-500 text-sm">
                                        Region
                                    </label>
                                    <RegionDropdown
                                        id="cmis-region"
                                        value={cmisRegion}
                                        onChange={(value: any) => {
                                            setCmisRegion(value);
                                            setCmisFieldOffice(null);
                                            clearAppliedFilters();
                                        }}
                                    />
                                </div>
                            )}

                            {hasFieldOfficeFilter && (
                                <div className="w-full lg:w-64 flex flex-col space-y-2">
                                    <label htmlFor="cmis-field-office" className="font-semibold text-gray-500 text-sm">
                                        Field Office
                                    </label>
                                    <FieldOfficeDropdown
                                        id="cmis-field-office"
                                        region={cmisRegion}
                                        value={cmisFieldOffice}
                                        onChange={(value: any) => {
                                            setCmisFieldOffice(value);
                                            clearAppliedFilters();
                                        }}
                                        isDisabled={!cmisRegion}
                                    />
                                </div>
                            )}

                            <div className="w-full lg:w-48 flex flex-col space-y-2">
                                <label htmlFor="cmis-year-month" className="font-semibold text-gray-500 text-sm">
                                    Year / Month
                                </label>
                                <input
                                    id="cmis-year-month"
                                    type="month"
                                    className="form-input text-sm"
                                    value={cmisYearMonth}
                                    onChange={e => {
                                        setCmisYearMonth(e.target.value);
                                        clearAppliedFilters();
                                    }}
                                />
                            </div>

                            <div className="w-full lg:w-64 flex flex-col space-y-2">
                                <label htmlFor="cmis-search" className="font-semibold text-gray-500 text-sm">
                                    Search
                                </label>
                                <input
                                    id="cmis-search"
                                    type="text"
                                    className="form-input text-sm"
                                    value={cmisSearch}
                                    onChange={e => {
                                        setCmisSearch(e.target.value);
                                        clearAppliedFilters();
                                    }}
                                    placeholder="Search CMIS"
                                />
                            </div>

                            <Button
                                className="justify-center text-white bg-emerald-500 hover:bg-emerald-600 lg:mb-0.5"
                                disabled={!canSearch || isCmisLoading}
                                onClick={handleFilterSearch}
                            >
                                Filter / Search
                            </Button>

                            <Button
                                className="justify-center text-white bg-indigo-500 hover:bg-indigo-600 lg:mb-0.5"
                                disabled={!appliedFilters || isCmisLoading || syncAllCmis.isLoading}
                                onClick={handleSyncAll}
                            >
                                {syncAllCmis.isLoading ? 'Syncing All…' : 'Sync All'}
                            </Button>
                        </div>
                    </div>

                    {!filtersReady && (hasRegionFilter || hasFieldOfficeFilter) && (
                        <div className="mb-4 rounded bg-amber-50 p-3 text-sm text-amber-700">
                            {hasRegionFilter && !cmisRegion && 'Select a region to continue.'}
                            {hasRegionFilter && cmisRegion && hasFieldOfficeFilter && !cmisFieldOffice && 'Select a field office to filter CMIS clients.'}
                        </div>
                    )}

                    {filtersReady && !cmisYearMonth && (
                        <div className="mb-4 rounded bg-amber-50 p-3 text-sm text-amber-700">
                            Select a year/month, then click Filter / Search.
                        </div>
                    )}

                    {syncMessage && (
                        <div className="mb-4 rounded bg-blue-50 p-3 text-sm text-blue-700">{syncMessage}</div>
                    )}

                    {
                        !appliedFilters
                            ? null
                            : isCmisLoading
                                ? <TableLoader headers={showF5T11Columns
                                    ? ['CMIS ID', 'Docket No.', 'Name', 'Field Office', 'Disposed Date', 'Disposition', 'Status', '']
                                    : ['CMIS ID', 'Docket No.', 'Name', 'Field Office', 'Supervision Period', 'Classification', 'Status', '']} rowCount={pageLength} />
                                : isCmisError
                                    ? (
                                        <div className="rounded bg-red-50 p-3 text-sm text-red-700">
                                            {(cmisError as any)?.response?.data?.errors?.cmis
                                                || (cmisError as any)?.response?.data?.errors?.detail
                                                || (cmisError as any)?.message
                                                || 'Unable to load CMIS clients.'}
                                        </div>
                                    )
                                    : cmisResponse?.data?.message === 'Fetching data failed.'
                                        ? (
                                            <div className="rounded bg-red-50 p-3 text-sm text-red-700">
                                                {cmisResponse?.data?.errors?.cmis || 'Unable to load CMIS clients.'}
                                                {cmisResponse?.data?.errors?.detail && (
                                                    <p className="mt-1 text-xs opacity-80">{cmisResponse.data.errors.detail}</p>
                                                )}
                                            </div>
                                        )
                                        : !cmisResponse?.data?.data?.items?.length
                                            ? <Block />
                                            : (
                                                <>
                                                    <div className="table-container">
                                                        <table className="table">
                                                            <thead className="table-head">
                                                            <tr>
                                                                <th className="table-header">CMIS ID</th>
                                                                <th className="table-header">Docket No.</th>
                                                                <th className="table-header">Name</th>
                                                                <th className="table-header">Field Office</th>
                                                                {showF5T11Columns ? (
                                                                    <>
                                                                        <th className="table-header whitespace-nowrap">Disposed Date</th>
                                                                        <th className="table-header">Disposition</th>
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        <th className="table-header whitespace-nowrap">Supervision Period</th>
                                                                        <th className="table-header">Classification</th>
                                                                    </>
                                                                )}
                                                                <th className="table-header">Status</th>
                                                                <th className="table-header"></th>
                                                            </tr>
                                                            </thead>
                                                            <tbody>
                                                                {cmisResponse.data.data.items.map((row: any) => (
                                                                    <tr key={`${row.cmisSource || activeSource}-${row.cmisId}`}>
                                                                        <td className="table-data">{row.cmisId}</td>
                                                                        <td className="table-data">{row.docketNo || 'None'}</td>
                                                                        <td className="table-data">{formatClientName(row)}</td>
                                                                        <td className="table-data">{row.fieldOffice || row.fieldOfficeId || 'None'}</td>
                                                                        {showF5T11Columns ? (
                                                                            <>
                                                                                <td className="table-data">{row.disposedDate ? dayjs(row.disposedDate).format('MMM DD, YYYY') : 'None'}</td>
                                                                                <td className="table-data">{row.disposedDecision || row.caseClassification || 'None'}</td>
                                                                            </>
                                                                        ) : (
                                                                            <>
                                                                                <td className="table-data">{`${row.supervisionStart ? dayjs(row.supervisionStart).format('MMM DD, YYYY') : 'None'} - ${row.supervisionEnd ? dayjs(row.supervisionEnd).format('MMM DD, YYYY') : 'None'}`}</td>
                                                                                <td className="table-data">{row.caseClassification || 'None'}</td>
                                                                            </>
                                                                        )}
                                                                        <td className="table-data capitalize">{row.status}</td>
                                                                        <td className="table-data table-controls">
                                                                            {row.clientId && (
                                                                                <Link
                                                                                    href={{
                                                                                        pathname: '/clients/[id]/view',
                                                                                        query: { id: row.clientId },
                                                                                    }}
                                                                                >
                                                                                    <ViewLink className="text-xs uppercase" />
                                                                                </Link>
                                                                            )}
                                                                            {
                                                                                row.status !== 'invalid' &&
                                                                                <Button
                                                                                    className="text-xs uppercase text-white bg-emerald-500 hover:bg-emerald-600"
                                                                                    onClick={() => syncOneCmis.mutate({
                                                                                        source: row.cmisSource || activeSource,
                                                                                        cmisId: row.cmisId,
                                                                                    })}
                                                                                >
                                                                                    Sync
                                                                                </Button>
                                                                            }
                                                                        </td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>

                                                    <div className="flex justify-between items-center mt-4">
                                                        <Button
                                                            className="justify-center text-white bg-gray-500 hover:bg-gray-600 disabled:opacity-50"
                                                            disabled={cmisCursorStack.length === 0}
                                                            onClick={() => {
                                                                const stack = [...cmisCursorStack];
                                                                const previousCursor = stack.pop() ?? null;
                                                                setCmisCursorStack(stack);
                                                                setCmisCursor(previousCursor);
                                                            }}
                                                        >
                                                            Previous
                                                        </Button>
                                                        <Button
                                                            className="justify-center text-white bg-gray-500 hover:bg-gray-600 disabled:opacity-50"
                                                            disabled={!cmisHasMore || cmisNextCursor === null}
                                                            onClick={() => {
                                                                setCmisCursorStack([...cmisCursorStack, cmisCursor]);
                                                                setCmisCursor(cmisNextCursor);
                                                            }}
                                                        >
                                                            Next
                                                        </Button>
                                                    </div>
                                                </>
                                            )
                    }
                </div>
            </div>
        </ProtectedRoute>
    );
}
