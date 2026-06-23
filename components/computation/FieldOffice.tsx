import { useState, useEffect } from 'react'
import { useQuery, useMutation } from 'react-query'
import Input from '../partials/Input'
import Button from '../partials/Button'
import Block from '../partials/placeholders/Block'
import axios from 'axios'

export const months: Record<string, string[]> = {
    '1st Quarter': [
        'January',
        'February',
        'March',
    ],
    '2nd Quarter': [
        'April',
        'May',
        'June',
    ],
    '3rd Quarter': [
        'July',
        'August',
        'September',
    ],
    '4th Quarter': [
        'October',
        'November',
        'December',
    ],
}

export const forms = [
    'form5',
    'form21',
    'form44',
    'form45',
]

export const clientRemarks = [
    {
        'id': 12,
        'letter': 'a',
        'name': 'On CS to other FOs',
    },
    {
        'id': 6,
        'letter': 'b',
        'name': 'Died with no report submitted to Court/ BPP',
    },
    {
        'id': 5,
        'letter': 'c',
        'name': 'Absconded with no report submitted to Court/ BPP',
    },
    {
        'id': 4,
        'letter': 'd',
        'name': 'In jail with no report submitted to court/ BPP',
    },
    {
        'id': 8,
        'letter': 'e',
        'name': 'With serious ailment',
    },
    {
        'id': 9,
        'letter': 'f',
        'name': 'On travel abroad (with permit)',
    },
    // {
    //     'id': 4,
    //     'letter': 'g',
    //     'name': 'Supervision cases dropped (Terminated, Revoked, Transferred)',
    // },
    {
        'id': 10,
        // 'letter': 'h',
        'letter': 'g',
        'name': 'Cases Pending in Court/ BPP',
    },
    {
        'id': 11,
        // 'letter': 'i',
        'letter': 'h',
        'name': 'Others',
    },
]

interface ComputationProps {
    enabled?: boolean;
    quarter?: any;
    fieldOffice?: any;
    data?: any;
}

export default function Computation({ enabled = false, quarter, fieldOffice, data = null }: ComputationProps) {
    const [computation, setComputation] = useState(data)

    useEffect(() => {
        generatePreview.refetch()
    }, [enabled])

    // Fetch data
    const getComputation = (quarter: any, fieldOffice: any) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session/tca7/full/${(typeof quarter === 'object' ? quarter.value : quarter)}/${(typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice)}`);

    const generatePreview = useQuery(
        ['computation', quarter, fieldOffice],
        () => getComputation(quarter, fieldOffice),
        {
            // retry: false,
            enabled,
            keepPreviousData: true,
            staleTime: Infinity,
            refetchOnWindowFocus: false,
            onSuccess: (response: any) => {
                if (response?.data?.data) {
                    setComputation(response.data.data);
                }
            }
        },
    );

    const download = useMutation((data: any) => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/generate-table`, data), {
        onSuccess: (res: any) => {
            const file = res.data.data.file;
            const tempLink = document.createElement('a');

            tempLink.href = file;
            tempLink.setAttribute('download', 'Table I.A.7.xlsx');
            document.body.appendChild(tempLink);
            tempLink.click();
        },
    });

    const compute = (computation: any) => {
        const payload = computation;

        forms.map(form => {

            // 1. Total Supervision Caseload End of Previous Quarter = [a. Active Supervision] + [b. Active Courtesy Supervision]
            payload.totalSupervisionCaseloadEndOfQuarter[form] = +payload.activeSupervisions[form] + +payload.activeCourtesySupervision[form];

            // 2.a. New Supervision Referrals
            payload.totalNewSuperVisionReferrals[form] = 0;

            // 2.b. New Courtesy Supervision Referrals
            payload.totalNewCourtesySupervisionReferrals[form] = 0;

            // 3. LESS: Supervision cases dropped (Terminated, Revoked, Transferred)
            payload.totalSupervisionCasesDropped[form] = 0;
            months[quarter.label].map((month: string) => {

                // 2.a. New Supervision Referrals = SUM of Months 1-3
                payload.totalNewSuperVisionReferrals[form] += +payload.superVisionReferrals[month][form]

                // 2.b. New Courtesy Supervision Referrals = SUM of Months 1-3
                payload.totalNewCourtesySupervisionReferrals[form] += +payload.courtesySupervisionReferrals[month][form]

                // 3. LESS: Supervision cases dropped (Terminated, Revoked, Transferred) = SUM of Months 1-3
                payload.totalSupervisionCasesDropped[form] += +payload.supervisionCasesDropped[month][form]
            })

            // 3. Total Supervision Cases Handled = ( [1. Total Supervision Caseload End of Previous Quarter] + [2.a. New Supervision Referrals] + [2.b. New Courtesy Supervision Referrals] ) - [3. LESS: Supervision cases dropped (Terminated, Revoked, Transferred)]
            payload.totalSupervisionCasesHandled[form] = (payload.totalSupervisionCaseloadEndOfQuarter[form] + payload.totalNewSuperVisionReferrals[form] + payload.totalNewCourtesySupervisionReferrals[form]) - payload.totalSupervisionCasesDropped[form];

            // 4. LESS
            payload.totalLess[form] = 0;
            clientRemarks.map(remarks => {
                payload.totalLess[form] += +((payload.less[remarks.id] && payload.less[remarks.id][form]) || 0)
            });

            // 5. Total Adjusted Supervision Caseload This Quarter = [3. Total Supervision Cases Handled] - [4. LESS: Clients under the following circumstances]
            payload.totalAdjustedSupervisionCaseLoad[form] = payload.totalSupervisionCasesHandled[form] - payload.totalLess[form];

            // 7.   Percentage of Clients Attending TC = [6.Total Number of Clients Attending TC] / [5. Total Adjusted Supervision Caseload This Quarter]
            payload.percentageOfClientsAttendingTC[form] =
                (payload.clientsAttendingTC[form] > 0 && payload.totalAdjustedSupervisionCaseLoad[form] > 0)
                    ? (payload.clientsAttendingTC[form] / payload.totalAdjustedSupervisionCaseLoad[form])
                    : 0;

        });

        setComputation(payload)
    }

    return ((computation && computation.totalSupervisionCaseloadEndOfQuarter)
        ? <>
            <div className="table-container mt-10">
                <table className="table">
                    <thead className="table-head">
                        <tr>
                            <th className="table-header-pointed">Particulars</th>
                            <th className="table-header-pointed">Form 5</th>
                            <th className="table-header-pointed">Form 21</th>
                            <th className="table-header-pointed">Form 44</th>
                            <th className="table-header-pointed">Form 45</th>
                            <th className="table-header-pointed w-48">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="table-data">1. Total Supervision Caseload End of Previous Quarter</td>
                            {
                                forms.map((form, i) =>
                                    <td className="table-data" key={i}>{computation?.totalSupervisionCaseloadEndOfQuarter[form]}</td>
                                )
                            }
                            <td className="table-data">
                                {forms.map(form => +computation?.totalSupervisionCaseloadEndOfQuarter[form]).reduce((a, b) => a + b, 0)}
                            </td>
                        </tr>
                        <tr>
                            <td className="table-data pl-20">a. Active Supervision</td>
                            {
                                forms.map((form, i) =>
                                    <td className="table-data" key={i}>
                                        <Input
                                            type="number"
                                            min="0"
                                            placeholder="0"
                                            className="shadow-none rounded-none border-0 border-b-2 border-black px-0 w-20"
                                            value={computation?.activeSupervisions[form] || ''}
                                            onChange={(e: any) => compute({
                                                ...computation,
                                                activeSupervisions: {
                                                    ...computation.activeSupervisions,
                                                    [form]: e.target.value,
                                                },
                                            })}
                                        />
                                    </td>
                                )
                            }
                            <td className="table-data">
                                {forms.map(form => +computation?.activeSupervisions[form]).reduce((a, b) => a + b, 0)}
                            </td>
                        </tr>
                        <tr>
                            <td className="table-data pl-20">b. Active Courtesy Supervision</td>
                            {
                                forms.map((form, i) =>
                                    <td className="table-data" key={i}>
                                        <Input
                                            type="number"
                                            min="0"
                                            placeholder="0"
                                            className="shadow-none rounded-none border-0 border-b-2 border-black px-0 w-20"
                                            value={computation?.activeCourtesySupervision[form] || ''}
                                            onChange={(e: any) => compute({
                                                ...computation,
                                                activeCourtesySupervision: {
                                                    ...computation.activeCourtesySupervision,
                                                    [form]: e.target.value,
                                                },
                                            })}
                                        />
                                    </td>
                                )
                            }
                            <td className="table-data">
                                {forms.map(form => +computation?.activeCourtesySupervision[form]).reduce((a, b) => a + b, 0)}
                            </td>
                        </tr>

                        <tr>
                            <td className="table-data">2. ADD</td>
                            <td className="table-data"></td>
                            <td className="table-data"></td>
                            <td className="table-data"></td>
                            <td className="table-data"></td>
                            <td className="table-data"></td>
                        </tr>
                        <tr>
                            <td className="table-data pl-20">a. New Supervision Referrals</td>
                            {
                                forms.map((form, i) =>
                                    <td className="table-data" key={i}>{computation?.totalNewSuperVisionReferrals[form]}</td>
                                )
                            }
                            <td className="table-data">
                                {forms.map(form => +computation?.totalNewSuperVisionReferrals[form]).reduce((a, b) => a + b, 0)}
                            </td>
                        </tr>
                        {
                            months[quarter.label].map((month: string, i: number) => <tr>
                                <td className="table-data pl-40">Month {++i}: {month}</td>
                                {
                                    forms.map((form, i) =>
                                        <td className="table-data" key={i}>
                                            <Input
                                                type="number"
                                                min="0"
                                                placeholder="0"
                                                className="shadow-none rounded-none border-0 border-b-2 border-black px-0 w-20"
                                                value={computation?.superVisionReferrals[month][form] || ''}
                                                onChange={(e: any) => compute({
                                                    ...computation,
                                                    superVisionReferrals: {
                                                        ...computation.superVisionReferrals,
                                                        [month]: {
                                                            ...computation.superVisionReferrals[month],
                                                            [form]: e.target.value,
                                                        }
                                                    },
                                                })}
                                            />
                                        </td>
                                    )
                                }
                                <td className="table-data">
                                    {forms.map(form => +computation?.superVisionReferrals[month][form]).reduce((a, b) => a + b, 0)}
                                </td>
                            </tr>)
                        }
                        <tr>
                            <td className="table-data pl-20">b. New Courtesy Supervision Referrals</td>
                            {
                                forms.map((form, i) =>
                                    <td className="table-data" key={i}>{computation?.totalNewCourtesySupervisionReferrals[form]}</td>
                                )
                            }
                            <td className="table-data">
                                {forms.map(form => +computation?.totalNewCourtesySupervisionReferrals[form]).reduce((a, b) => a + b, 0)}
                            </td>
                        </tr>
                        {
                            months[quarter.label].map((month: string, i: number) => <tr>
                                <td className="table-data pl-40">Month {++i}: {month}</td>
                                {
                                    forms.map((form, i) =>
                                        <td className="table-data" key={i}>
                                            <Input
                                                type="number"
                                                min="0"
                                                placeholder="0"
                                                className="shadow-none rounded-none border-0 border-b-2 border-black px-0 w-20"
                                                value={computation?.courtesySupervisionReferrals[month][form] || ''}
                                                onChange={(e: any) => compute({
                                                    ...computation,
                                                    courtesySupervisionReferrals: {
                                                        ...computation.courtesySupervisionReferrals,
                                                        [month]: {
                                                            ...computation.courtesySupervisionReferrals[month],
                                                            [form]: e.target.value,
                                                        }
                                                    },
                                                })}
                                            />
                                        </td>
                                    )
                                }
                                <td className="table-data">
                                    {forms.map(form => +computation?.courtesySupervisionReferrals[month][form]).reduce((a, b) => a + b, 0)}
                                </td>
                            </tr>)
                        }
                        <tr>
                            <td className="table-data">3. LESS: Supervision cases dropped (Terminated, Revoked, Transferred)</td>
                            {
                                forms.map((form, i) =>
                                    <td className="table-data" key={i}>{computation?.totalSupervisionCasesDropped[form]}</td>
                                )
                            }
                            <td className="table-data">
                                {forms.map(form => +computation?.totalSupervisionCasesDropped[form]).reduce((a, b) => a + b, 0)}
                            </td>
                        </tr>
                        {
                            months[quarter.label].map((month: string, i: number) => <tr>
                                <td className="table-data pl-40">Month {++i}: {month}</td>
                                {
                                    forms.map((form, i) =>
                                        <td className="table-data" key={i}>
                                            <Input
                                                type="number"
                                                min="0"
                                                placeholder="0"
                                                className="shadow-none rounded-none border-0 border-b-2 border-black px-0 w-20"
                                                value={computation?.supervisionCasesDropped[month][form] || ''}
                                                onChange={(e: any) => compute({
                                                    ...computation,
                                                    supervisionCasesDropped: {
                                                        ...computation.supervisionCasesDropped,
                                                        [month]: {
                                                            ...computation.supervisionCasesDropped[month],
                                                            [form]: e.target.value,
                                                        }
                                                    },
                                                })}
                                            />
                                        </td>
                                    )
                                }
                                <td className="table-data">
                                    {forms.map(form => +computation?.supervisionCasesDropped[month][form]).reduce((a, b) => a + b, 0)}
                                </td>
                            </tr>)
                        }
                        <tr>
                            <td className="table-data">3. Total Supervision Cases Handled</td>
                            {
                                forms.map((form, i) =>
                                    <td className="table-data" key={i}>{computation?.totalSupervisionCasesHandled[form]}</td>
                                )
                            }
                            <td className="table-data">
                                {forms.map(form => +computation?.totalSupervisionCasesHandled[form]).reduce((a, b) => a + b, 0)}
                            </td>
                        </tr>
                        <tr>
                            <td className="table-data">4. LESS: Clients under the following circumstances<br /> AND HAVE NOT attended any TCLP session/<br />activity for the ENTIRE quarter.</td>
                            {
                                forms.map((form, i) =>
                                    <td className="table-data" key={i}>{computation?.totalLess[form]}</td>
                                )
                            }
                            <td className="table-data">
                                {forms.map(form => +computation?.totalLess[form]).reduce((a, b) => a + b, 0)}
                            </td>
                        </tr>
                        {
                            clientRemarks.map(remarks =>
                                <tr>
                                    <td className="table-data pl-20">{remarks.letter}. {remarks.name}</td>
                                    {
                                        forms.map((form, i) =>
                                            <td className="table-data" key={i}>
                                                {/* {
                                                    remarks.letter === 'g'
                                                        ? <Input
                                                            type="number"
                                                            min="0"
                                                            placeholder="0"
                                                            className="shadow-none rounded-none border-0 border-b-2 border-black px-0 w-20"
                                                            value={(computation?.less[remarks.id] && computation?.less[remarks.id][form]) || ''}
                                                            onChange={(e: any) => compute({
                                                                ...computation,
                                                                less: {
                                                                    ...computation.less,
                                                                    [remarks.id]: {
                                                                        ...computation.less[remarks.id],
                                                                        [form]: e.target.value,
                                                                    }
                                                                },
                                                            })}
                                                        />
                                                        : ((computation?.less[remarks.id] && computation?.less[remarks.id][form]) || 0)
                                                } */}
                                                {((computation?.less[remarks.id] && computation?.less[remarks.id][form]) || 0)}
                                            </td>
                                        )
                                    }
                                    <td className="table-data">
                                        {forms.map(form => +((computation?.less[remarks.id] && computation?.less[remarks.id][form]) || 0)).reduce((a, b) => a + b, 0)}
                                    </td>
                                </tr>
                            )
                        }
                        <tr>
                            <td className="table-data">5. Total Adjusted Supervision Caseload This Quarter</td>
                            {
                                forms.map((form, i) =>
                                    <td className="table-data" key={i}>{computation?.totalAdjustedSupervisionCaseLoad[form]}</td>
                                )
                            }
                            <td className="table-data">
                                {forms.map(form => +computation?.totalAdjustedSupervisionCaseLoad[form]).reduce((a, b) => a + b, 0)}
                            </td>
                        </tr>
                        <tr>
                            <td className="table-data">6. Total Number of Clients Attending TC</td>
                            {
                                forms.map((form, i) =>
                                    <td className="table-data" key={i}>{computation?.clientsAttendingTC[form]}</td>
                                )
                            }
                            <td className="table-data">
                                {forms.map(form => +computation?.clientsAttendingTC[form]).reduce((a, b) => a + b, 0)}
                            </td>
                        </tr>
                        <tr>
                            <td className="table-data">7. Percentage of Clients Attending TC</td>
                            {
                                forms.map((form, i) =>
                                    <td className="table-data" key={i}>{computation?.percentageOfClientsAttendingTC[form]}</td>
                                )
                            }
                            <td className="table-data">
                                {forms.map(form => +computation?.percentageOfClientsAttendingTC[form]).reduce((a, b) => a + b, 0)}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <Button
                className="w-48 ml-auto py-2 mt-7 text-white bg-emerald-500 hover:bg-emerald-600 justify-center"
                onClick={() => download.mutate(
                    {
                        'table_name': 'TCIA7',
                        'quarter_id': (typeof quarter === 'object' ? quarter.value : quarter),
                        'field_office_id': (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
                        'rows': computation,
                    }
                )}
            >
                Download
            </Button>
        </>
        : <Block className="mt-5">No data found.</Block>
    )
}