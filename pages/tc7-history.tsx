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

export default function FieldOfficeIQPR() {
    const { data: session } = useSession()
    const [errors, setErrors] = useState({})

    const { value: year, setValue: setYear } = useInput("")
    const { value: quarter, setValue: setQuarter } = useInput("")
    const { value: region, setValue: setRegion } = useInput("")
    const { value: fieldOffice, setValue: setFieldOffice } = useInput("")
    const [enabled, setEnabled] = useState(false)
    const [rows, setRows] = useState([])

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
                                                                        <td className="table-data">{createdBy}</td>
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
        </ProtectedRoute>
    )
}
