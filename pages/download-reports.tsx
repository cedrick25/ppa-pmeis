import { useState, useEffect } from 'react'
import { useQuery, useMutation } from 'react-query'
import axios from 'axios'
import { useSession } from 'next-auth/react'
import { useInput } from '../hooks/input-hook'

import ProtectedRoute from '../components/layouts/ProtectedRoute'
import Button from '../components/partials/Button'
import ReportsDropdown from '../components/partials/ReportsDropdown'
import YearDropdown from '../components/partials/YearDropdown'
import QuarterDropdown from '../components/partials/QuarterDropdown'
import RegionDropdown from '../components/partials/RegionDropdown'
import FieldOfficeDropdown from '../components/partials/FieldOfficeDropdown'
import { validate } from '../utils/validation'

export default function TableIA1(props) {
    const { data: session } = useSession()
    const [errors, setErrors] = useState({})
    const [enabled, setEnabled] = useState(false)

    const { value: report, setValue: setReport } = useInput('')
    const { value: year, setValue: setYear } = useInput('')
    const { value: quarter, setValue: setQuarter } = useInput('')
    const { value: region, setValue: setRegion } = useInput('')
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('')

    const [fileName, setFileName] = useState('Report');
    const [rows, setRows] = useState([]);

    useEffect(() => {
        if (session?.user?.roles) {
            if (!Object.values(session.user.roles).includes('NATIONAL_DIRECTOR')) {
                setRegion({
                    value: session?.user?.roles?.region_id,
                    label: session?.user?.roles?.region_id,
                })
            }

            if (!Object.values(session.user.roles).includes('REGIONAL_DIRECTOR')) {
                setFieldOffice({
                    value: session?.user?.roles?.field_office_id,
                    label: session?.user?.roles?.field_office_id,
                })
            }
        }
    }, [session])


    const selectedQuarter = ((typeof quarter === 'object' && quarter !== null) ? quarter.value : quarter);
    const selectedOffice = ((typeof fieldOffice === 'object' && fieldOffice !== null) ? fieldOffice.value : fieldOffice);

    const previewUrls = [
        {
            label: 'Table I.A.1 - CLIENT\'S/FSG INVOLVEMENT BY PHASE/SESSION/ACTIVITY/TREATMENT CATEGORY',
            value: 'TCIA1',
            previewUrl: [
                `api/tc/quarter/tca1/part1/${selectedQuarter}/${selectedOffice}`,
                `api/tc/quarter/tca1/part2/${selectedQuarter}/${selectedOffice}`,
            ]
        },
        {
            label: 'Table I.A.2 - PROBATIONERS',
            value: 'TCIA2',
            previewUrl: `api/tc/session/tca2-6-8/full/${selectedQuarter}/${selectedOffice}/PS`,
        },
        {
            label: 'Table I.A.3 - PAROLEES',
            value: 'TCIA3',
            previewUrl: `api/tc/session/tca2-6-8/full/${selectedQuarter}/${selectedOffice}/PR`,
        },
        {
            label: 'Table I.A.4 - PARDONEES',
            value: 'TCIA4',
            previewUrl: `api/tc/session/tca2-6-8/full/${selectedQuarter}/${selectedOffice}/PD`,
        },
        {
            label: 'Table I.A.5 - JUVENILE IN CONFLICT WITH THE LAW (JICLs)',
            value: 'TCIA5',
            previewUrl: `api/tc/session/tca2-6-8/full/${selectedQuarter}/${selectedOffice}/JICL`,
        },
        {
            label: 'Table I.A.6 - FIRST TIME MINOR DRUG OFFENDERS (FTMDOs)/SUSPENDED SENTENCE (SS)',
            value: 'TCIA6',
            previewUrl: `api/tc/session/tca2-6-8/full/${selectedQuarter}/${selectedOffice}/FTMDO`,
        },
        {
            label: 'Table I.A.7 - COMPUTATION',
            value: 'TCIA7',
            previewUrl: `api/tc/session/tca7/full/${selectedQuarter}/${selectedOffice}/PS`,
        },
        {
            label: 'Table I.A.8 - PETITIONERS AND TERMINATED CLIENTS WHO CONTINUE TO PARTICIPATE IN THE THERAPEUTIC COMMUNITY (TC) PROGRAM',
            value: 'TCIA8',
            previewUrl: [
                `api/tc/session/tca2-6-8/full/${selectedQuarter}/${selectedOffice}/Pet`,
                `api/tc/session/tca2-6-8/full/${selectedQuarter}/${selectedOffice}/Term`,
            ]
        },
    ];

    const validateForm = (config, callback) => {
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
                quarter && (typeof quarter === 'object' ? quarter.value : quarter),
            fieldOfficeId:
                fieldOffice &&
                (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
        }

        const validationConfig = [
            ['report', report, 'required', 'Report Name'],
            ['year', year, 'required', 'Year'],
            ['quarter', fields.quarterId, 'required', 'Quarter'],
            ['region', region, 'required', 'Region'],
            ['fieldOffice', fields.fieldOfficeId, 'required', 'Field Office'],
        ]

        // Send request to API
        validateForm(validationConfig, () => {
            if (!enabled) {
                setEnabled(true)
            }
        })
    }

    // Fetch data
    const getRows = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/${previewUrls.find(r => r.value === report.value).previewUrl}`);

    useQuery(
        'rows',
        getRows,
        {
            // retry: false,
            enabled,
            keepPreviousData: true,
            staleTime: 'Infinity',
            onSuccess: response => {
                if (response?.data?.data) {
                    const reportName = previewUrls.find(r => r.value === report.value).label;
                    const rows = response.data.data;
                    let payload = {
                        table_name: report.value,
                        rows,
                    };

                    if (['TCIA2', 'TCIA3', 'TCIA4', 'TCIA5', 'TCIA6'].includes(report.value)) {
                        payload.rows = Object.values(rows).map((x, k) => ({
                            ...x,
                            month_quarter_fsi: [],
                        }));
                    }

                    setFileName(reportName);
                    setEnabled(false);
                    download.mutate(payload);
                }
            }
        },
    );

    const download = useMutation(
        data =>
            axios.post(
                `${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/generate-table`,
                data
            ),
        {
            onSuccess: res => {
                const file = res.data.data.file
                const tempLink = document.createElement('a')

                tempLink.href = file
                tempLink.setAttribute('download', `${fileName}.xlsx`)
                document.body.appendChild(tempLink)
                tempLink.click()
            },
        }
    )

    return (
        <ProtectedRoute allowedRoles={['FIELD_OFFICER']}>
            <h1 className="page-title">Download Reports</h1>

            <form action="" onSubmit={onFormSubmit}>
                <div className="w-full md:w-9/12 2xl:w-5/12 flex flex-col text-sm">
                    <div className="md:flex md:space-x-5">
                        <div className="w-full flex flex-col space-y-2 mt-3">
                            <label htmlFor="report" className="font-semibold text-gray-500">
                                Report Name
                            </label>
                            <ReportsDropdown
                                id="report"
                                value={report}
                                onChange={setReport}
                                hasError={errors.report}
                            />
                            <p className="form-error-message">{errors.report}</p>
                        </div>
                    </div>
                    <div className="md:flex md:space-x-5">
                        <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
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

                        <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label htmlFor="quarter" className="font-semibold text-gray-500">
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
                    </div>
                    <div className="md:flex md:space-x-5">
                        {session?.user?.roles &&
                            Object.values(session.user.roles).includes("NATIONAL_DIRECTOR") && (
                                <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                    <label htmlFor="region" className="font-semibold text-gray-500">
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

                        {session?.user?.roles &&
                            Object.values(session.user.roles).includes("REGIONAL_DIRECTOR") && (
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
                        Download
                    </Button>
                </div>
            </form>
        </ProtectedRoute>
    )
}
