import { useState, useEffect } from 'react'
import { useQuery, useMutation } from 'react-query'
import Input from '../partials/Input'
import Button from '../partials/Button'
import Block from '../partials/placeholders/Block'
import axios from 'axios'

export default function Computation({ enabled = false, quarter, region }) {
    const [computation, setComputation] = useState(null)

    const months = {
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

    const forms = [
        'form5',
        'form21',
        'form44',
        'form45',
    ]

    const clientRemarks = [
        {
            'id': 13,
            'letter': 'a',
            'name': 'On CS to other FOs',
        },
        {
            'id': 7,
            'letter': 'b',
            'name': 'Died with no report submitted to Court/ BPP',
        },
        {
            'id': 6,
            'letter': 'c',
            'name': 'Absconded with no report submitted to Court/ BPP',
        },
        {
            'id': 8,
            'letter': 'd',
            'name': 'In jail with no report submitted to court/ BPP',
        },
        {
            'id': 9,
            'letter': 'e',
            'name': 'With serious ailment',
        },
        {
            'id': 10,
            'letter': 'f',
            'name': 'On travel abroad (with permit)',
        },
        {
            'id': 4,
            'letter': 'g',
            'name': 'Supervision cases dropped (Terminated, Revoked, Transferred)',
        },
        {
            'id': 11,
            'letter': 'h',
            'name': 'Cases Pending in Court/ BPP',
        },
        {
            'id': 12,
            'letter': 'i',
            'name': 'Others',
        },
    ]

    useEffect(() => {
        generatePreview.refetch()
    }, [enabled])

    // Fetch data
    // const getComputation = (quarter, region) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session/regional-tca7/full/${(typeof quarter === 'object' ? quarter.value : quarter)}/${(typeof region === 'object' ? region.value : region)}`);
    const getComputation = (quarter, region) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session/regional-tca7/full/${(typeof quarter === 'object' ? quarter.value : quarter)}`);

    const generatePreview = useQuery(
        ['computation', quarter, region],
        () => getComputation(quarter, region),
        {
            // retry: false,
            enabled,
            keepPreviousData: true,
            staleTime: 'Infinity',
            refetchOnWindowFocus: false,
            onSuccess: response => {
                if (response?.data?.data) {
                    setComputation(response.data.data);
                }
            }
        },
    );

    const download = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/generate-table`, data), {
        onSuccess: res => {
            const file = res.data.data.file;
            const tempLink = document.createElement('a');

            tempLink.href = file;
            tempLink.setAttribute('download', 'Table I.A.7.xlsx');
            document.body.appendChild(tempLink);
            tempLink.click();
        },
    });

    const compute = (computation) => {
        const payload = computation;

        Object.keys(payload).map(fieldOffice => {
            payload[fieldOffice][4] = +payload[fieldOffice][1] + +payload[fieldOffice][2]
            payload[fieldOffice][14] = [...Array(9).keys()].map(column => +payload[fieldOffice][5 + +column]).reduce((a, b) => a + b, 0);
            payload[fieldOffice][15] = +payload[fieldOffice][4] - +payload[fieldOffice][14]
            payload[fieldOffice][17] = (+payload[fieldOffice][16] > 0 && +payload[fieldOffice][15] > 0) ? (+payload[fieldOffice][16] / +payload[fieldOffice][15]) : 0;
        })

        // forms.map(form => {

        //     // 1. Total Supervision Caseload End of Previous Quarter = [a. Active Supervision] + [b. Active Courtesy Supervision]
        //     payload.totalSupervisionCaseloadEndOfQuarter[form] = +payload.activeSupervisions[form] + +payload.activeCourtesySupervision[form];

        //     // 2.a. New Supervision Referrals
        //     payload.totalNewSuperVisionReferrals[form] = 0;

        //     // 2.b. New Courtesy Supervision Referrals
        //     payload.totalNewCourtesySupervisionReferrals[form] = 0;

        //     // 3. LESS: Supervision cases dropped (Terminated, Revoked, Transferred)
        //     payload.totalSupervisionCasesDropped[form] = 0;
        //     months[quarter.label].map((month: string) => {

        //         // 2.a. New Supervision Referrals = SUM of Months 1-3
        //         payload.totalNewSuperVisionReferrals[form] += +payload.superVisionReferrals[month][form]

        //         // 2.b. New Courtesy Supervision Referrals = SUM of Months 1-3
        //         payload.totalNewCourtesySupervisionReferrals[form] += +payload.courtesySupervisionReferrals[month][form]

        //         // 3. LESS: Supervision cases dropped (Terminated, Revoked, Transferred) = SUM of Months 1-3
        //         payload.totalSupervisionCasesDropped[form] += +payload.supervisionCasesDropped[month][form]
        //     })

        //     // 3. Total Supervision Cases Handled = ( [1. Total Supervision Caseload End of Previous Quarter] + [2.a. New Supervision Referrals] + [2.b. New Courtesy Supervision Referrals] ) - [3. LESS: Supervision cases dropped (Terminated, Revoked, Transferred)]
        //     payload.totalSupervisionCasesHandled[form] = (payload.totalSupervisionCaseloadEndOfQuarter[form] + payload.totalNewSuperVisionReferrals[form] + payload.totalNewCourtesySupervisionReferrals[form]) - payload.totalSupervisionCasesDropped[form];

        //     // 4. LESS
        //     payload.totalLess[form] = 0;
        //     clientRemarks.map(remarks => {
        //         payload.totalLess[form] += +((payload.less[remarks.id] && payload.less[remarks.id][form]) || 0)
        //     });

        //     // 5. Total Adjusted Supervision Caseload This Quarter = [3. Total Supervision Cases Handled] - [4. LESS: Clients under the following circumstances]
        //     payload.totalAdjustedSupervisionCaseLoad[form] = payload.totalSupervisionCasesHandled[form] - payload.totalLess[form];

        //     // 7.   Percentage of Clients Attending TC = [6.Total Number of Clients Attending TC] / [5. Total Adjusted Supervision Caseload This Quarter]
        //     payload.percentageOfClientsAttendingTC[form] =
        //         (payload.clientsAttendingTC[form] > 0 && payload.totalAdjustedSupervisionCaseLoad[form] > 0)
        //             ? (payload.clientsAttendingTC[form] / payload.totalAdjustedSupervisionCaseLoad[form])
        //             : 0;

        // });

        setComputation(payload)
    }

    return (computation
        ? <>
            <div className="table-container mt-10">
                <table className="table">
                    <thead className="table-head">
                        <tr>
                            <th className="table-header-pointed whitespace-nowrap" rowSpan={2}>FIELD OFFICES</th>
                            <th className="table-header-pointed whitespace-nowrap" rowSpan={2}>Carry-over</th>
                            <th className="table-header-pointed whitespace-nowrap" rowSpan={2}>ADD: NEW <br />Referrals</th>
                            <th className="table-header-pointed whitespace-nowrap" rowSpan={2}>Total Active <br /> Supervision</th>
                            <th className="table-header-pointed whitespace-nowrap" colSpan={10}>LESS</th>
                            <th className="table-header-pointed whitespace-nowrap" rowSpan={2}>Total Adjusted<br /> Active Supervision<br /> Caseload this Qtr.</th>
                            <th className="table-header-pointed whitespace-nowrap" rowSpan={2}>Total<br /> Number TC<br /> Pax this Qtr.</th>
                            <th className="table-header-pointed whitespace-nowrap" rowSpan={2}>%</th>
                        </tr>
                        <tr>
                            <th className="table-header-pointed whitespace-nowrap">On Courtesy<br /> Supervision to<br /> other FOs</th>
                            <th className="table-header-pointed whitespace-nowrap">Died</th>
                            <th className="table-header-pointed whitespace-nowrap">Absconded</th>
                            <th className="table-header-pointed whitespace-nowrap">In Jail w/no<br /> report<br /> submitted to<br /> court/BPP</th>
                            <th className="table-header-pointed whitespace-nowrap">With<br /> serious<br /> ailment</th>
                            <th className="table-header-pointed whitespace-nowrap">On travel<br /> abroad</th>
                            <th className="table-header-pointed whitespace-nowrap">Supervision<br /> cases dropped<br /> (Terminated,<br /> Revoked,<br /> Transferred)</th>
                            <th className="table-header-pointed whitespace-nowrap">Cases Pending<br /> In Court/BPP</th>
                            <th className="table-header-pointed whitespace-nowrap">Others</th>
                            <th className="table-header-pointed whitespace-nowrap">Sub-Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            Object.keys(computation).map((fieldOffice, index) =>
                                <tr>
                                    <td className="table-data whitespace-nowrap font-semibold" key={index}>{fieldOffice}</td>
                                    {
                                        [...Array(17).keys()]
                                            .filter(column => column !== 2)
                                            .map(column =>
                                                <td className="table-data">
                                                    {
                                                        [0, 1].includes(column)
                                                            ? <Input
                                                                type="number"
                                                                min="0"
                                                                placeholder="0"
                                                                className="shadow-none rounded-none border-0 border-b-2 border-black px-0 w-20"
                                                                value={computation[fieldOffice][++column] || ''}
                                                                onChange={e => compute({
                                                                    ...computation,
                                                                    [fieldOffice]: {
                                                                        ...computation[fieldOffice],
                                                                        [column]: e.target.value,
                                                                    },
                                                                })}
                                                            />
                                                            : computation[fieldOffice][++column]
                                                    }
                                                </td>
                                            )
                                    }
                                </tr>
                            )
                        }

                    </tbody>
                </table>
            </div>
            <Button
                className="w-48 ml-auto py-2 mt-7 text-white bg-emerald-500 hover:bg-emerald-600 justify-center"
                onClick={() => download.mutate(
                    {
                        'table_name': 'TableIA7SummaryFormRegional',
                        'quarter_id': (typeof quarter === 'object' ? quarter.value : quarter),
                        // 'region_id': (typeof region === 'object' ? region.value : region),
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