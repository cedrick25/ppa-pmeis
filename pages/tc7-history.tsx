import { useState, useEffect } from "react"
import { useMutation, useQuery } from "react-query"
import axios from "axios"
import { useSession } from "next-auth/react"
import { useInput } from "../hooks/input-hook"
import ProtectedRoute from "../components/layouts/ProtectedRoute"
import Button from "../components/partials/Button"
import YearDropdown from "../components/partials/dropdowns/YearDropdown"
import QuarterDropdown from "../components/partials/dropdowns/QuarterDropdown"
import RegionDropdown from "../components/partials/dropdowns/RegionDropdown"
import FieldOfficeDropdown from "../components/partials/dropdowns/FieldOfficeDropdown"
import { ValidationItems, validate } from "../utils/validation"
import dayjs from "dayjs"
import { USER_ACCESS } from "../utils/access"
import TableLoader from "../components/partials/placeholders/TableLoader"
import Block from "../components/partials/placeholders/Block"
import ViewLink from "../components/partials/ViewLink"
import X from "../components/partials/icons/X"
import { forms, clientRemarks } from '../components/computation/FieldOffice'

const ViewReport = ({ computation }) => {
    console.log(computation)

    return (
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
                                <td className="table-data" key={i}>{computation?.activeSupervisions[form]}</td>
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
                                <td className="table-data" key={i}>{computation?.activeCourtesySupervision[form]}</td>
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
                        Object.keys(computation?.superVisionReferrals).map((month: string, i: number) => <tr>
                            <td className="table-data pl-40">Month {++i}: {month}</td>
                            {
                                forms.map((form, i) =>
                                    <td className="table-data" key={i}>{computation?.superVisionReferrals[month][form]}</td>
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
                        Object.keys(computation?.superVisionReferrals).map((month: string, i: number) => <tr>
                            <td className="table-data pl-40">Month {++i}: {month}</td>
                            {
                                forms.map((form, i) =>
                                    <td className="table-data" key={i}>{computation?.courtesySupervisionReferrals[month][form]}</td>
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
                        Object.keys(computation?.superVisionReferrals).map((month: string, i: number) => <tr>
                            <td className="table-data pl-40">Month {++i}: {month}</td>
                            {
                                forms.map((form, i) =>
                                    <td className="table-data" key={i}>{computation?.supervisionCasesDropped[month][form]}</td>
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
        </div>)
}

export default function FieldOfficeIQPR() {
    const { data: session } = useSession()
    const [errors, setErrors] = useState({})

    const { value: year, setValue: setYear } = useInput("")
    const { value: quarter, setValue: setQuarter } = useInput("")
    const { value: region, setValue: setRegion } = useInput("")
    const { value: fieldOffice, setValue: setFieldOffice } = useInput("")
    const [enabled, setEnabled] = useState(false)
    const [rows, setRows] = useState([])
    const [isViewingReport, setIsViewingReport] = useState(false)
    const [data, setData] = useState(null)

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

    // Fetch data
    const getReports = (quarter: number, fieldOffice: number) => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session/tca7/get-saved/${quarter?.value}/${fieldOffice?.value}`)
    const generateHistory = useQuery(
        ['tc7-history', quarter, fieldOffice],
        () => getReports(quarter, fieldOffice),
        {
            enabled,
            keepPreviousData: true,
            staleTime: 'Infinity',
            onSuccess: response => {
                if (response?.data?.data) {
                    setRows(response.data.data);
                } else {
                    setRows([])
                }
            },
        },
    );

    useEffect(() => {
        generateHistory.refetch()
    }, [enabled])

    const validateForm = (config: ValidationItems, callback: () => void) => {
        const validationErrors = validate(config)

        setErrors(validationErrors)

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback()
        }
    }

    const onFormSubmit = (e) => {
        e.preventDefault()

        const fields = {
            quarterId:
                quarter && (typeof quarter === "object" ? quarter.value : quarter),
            fieldOfficeId:
                fieldOffice &&
                (typeof fieldOffice === "object" ? fieldOffice.value : fieldOffice),
        }

        const validationConfig = [
            ["year", year, "required", "Year"],
            ["quarter", fields.quarterId, "required", "Quarter"],
            ["region", region, "required", "Region"],
            ["fieldOffice", fields.fieldOfficeId, "required", "Field Office"],
        ]

        // Send request to API
        validateForm(validationConfig, () => setEnabled(true))
    }

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.FIELD_OFFICE_IQPR}>
            {
                !isViewingReport ? (
                    <>
                        <h1 className="page-title">
                            TC.I.A.7 (Computation) History
                        </h1>
                        <form action="" onSubmit={onFormSubmit} className="mb-10">
                            <div className="w-full flex flex-col text-sm">
                                <div className="md:flex md:space-x-5">
                                    <div className="w-full md:w-1/2 lg:w-1/4 flex flex-col space-y-2 mt-3">
                                        <label htmlFor="year" className="font-semibold text-gray-500">
                                            Year
                                        </label>
                                        <YearDropdown
                                            id="year"
                                            value={year}
                                            onChange={(e) => {
                                                setYear(e)
                                                setQuarter(null)
                                            }}
                                            hasError={errors.year}
                                        />
                                        <p className="form-error-message">{errors.year}</p>
                                    </div>

                                    <div className="w-full md:w-1/2 lg:w-1/4 flex flex-col space-y-2 mt-3">
                                        <label
                                            htmlFor="quarter"
                                            className="font-semibold text-gray-500"
                                        >
                                            Quarter
                                        </label>
                                        <QuarterDropdown
                                            id="quarter"
                                            year={year}
                                            value={quarter}
                                            onChange={setQuarter}
                                            hasError={errors.quarter}
                                            isDisabled={!year}
                                        />
                                        <p className="form-error-message">{errors.quarter}</p>
                                    </div>
                                    {session?.hasRegionDropdown && (
                                        <div className="w-full md:w-1/2 lg:w-1/4 flex flex-col space-y-2 mt-3">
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
                                                hasError={errors.region}
                                            />
                                            <p className="form-error-message">{errors.region}</p>
                                        </div>
                                    )}

                                    {session?.hasFieldOfficeDropdown && (
                                        <div className="w-full md:w-1/2 lg:w-1/4 flex flex-col space-y-2 mt-3">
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
                                                hasError={errors.fieldOffice}
                                            />
                                            <p className="form-error-message">{errors.fieldOffice}</p>
                                        </div>
                                    )}
                                </div>
                                <Button
                                    type="submit"
                                    className="w-48 ml-auto py-2 mt-7 text-white bg-emerald-500 hover:bg-emerald-600 justify-center"
                                >
                                    Show History
                                </Button>
                            </div>
                        </form>

                        {
                            enabled &&
                            <>
                                {
                                    generateHistory.isLoading
                                        ? <TableLoader headers={['Generated At', 'Generated By', '']} rowCount={10} />
                                        : generateHistory.isError || !generateHistory?.data?.data || generateHistory?.data?.data?.length <= 0 || rows.length <= 0
                                            ? <Block />
                                            : (
                                                <>
                                                    <div className="table-container">
                                                        <table className="table">
                                                            <thead className="table-head">
                                                                <tr>
                                                                    <th className="table-header whitespace-nowrap">Generated At</th>
                                                                    <th className="table-header whitespace-nowrap">Generated By</th>
                                                                    <th className="table-header whitespace-nowrap"></th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {
                                                                    rows?.map(row => {
                                                                        const {
                                                                            id,
                                                                            createdAt,
                                                                            createdBy,
                                                                            data,
                                                                        } = row;

                                                                        return (
                                                                            <tr key={id} className="">
                                                                                <td className="table-data">{dayjs(createdAt).format('MMM DD, YYYY hh:mm:ss A')}</td>
                                                                                <td className="table-data">{createdBy}</td>
                                                                                <td className="table-data">
                                                                                    <ViewLink onClick={() => {
                                                                                        setData(data)
                                                                                        setIsViewingReport(true)
                                                                                    }}>View Report</ViewLink>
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
                            </>
                        }
                    </>
                ) : (
                    <>
                        <div className="flex justify-between items-center">
                            <h1 className="page-title">TC.I.A.7 (Computation) History</h1>
                            <Button onClick={() => setIsViewingReport(false)} className="bg-red-400 text-white hover:bg-red-500">
                                <X className="h-4 mr-2" />
                                <span>Close Report</span>
                            </Button>
                        </div>
                        <ViewReport computation={JSON.parse(data)} />
                    </>
                )
            }
        </ProtectedRoute>
    )
}
