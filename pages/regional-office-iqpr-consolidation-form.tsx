import { useState, useEffect } from 'react'
import { useMutation } from 'react-query'
import axios from 'axios'
import { useSession } from 'next-auth/react'
import { useInput } from '../hooks/input-hook'
import ProtectedRoute from '../components/layouts/ProtectedRoute'
import Button from '../components/partials/Button'
import RegionalDropdown from '../components/partials/dropdowns/RegionalDropdown'
import YearDropdown from '../components/partials/dropdowns/YearDropdown'
import QuarterDropdown from '../components/partials/dropdowns/QuarterDropdown'
import RegionDropdown from '../components/partials/dropdowns/RegionDropdown'
import { ValidationItems, validate } from '../utils/validation'
import Computation from '../components/computation/Regional'
import X from '../components/partials/icons/X'
import { USER_ACCESS } from '../utils/access'

export default function RegionalOfficeIQPRConsolidationForm() {
    const { data: session } = useSession()
    const [errors, setErrors] = useState({})

    const { value: report, setValue: setReport } = useInput('')
    const { value: year, setValue: setYear } = useInput('')
    const { value: quarter, setValue: setQuarter } = useInput('')
    const { value: region, setValue: setRegion } = useInput('')
    const [isGeneratingReport, setIsGeneratingReport] = useState(false);

    const [fileName, setFileName] = useState('Report');

    useEffect(() => {
        if (session?.userRole) {
            if (!session?.hasRegionDropdown) {
                setRegion({ value: session?.regionId, label: session?.regionId });
            }
        }
    }, [session]);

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
            tableName:
                report && (typeof report === 'object' ? report.value : report),
            quarterId:
                quarter && (typeof quarter === 'object' ? quarter.value : quarter),
            regionId:
                region &&
                (typeof region === 'object' ? region.value : region),
        }

        const validationConfig = [
            ['report', report, 'required', 'Report Name'],
            ['year', year, 'required', 'Year'],
            ['quarter', fields.quarterId, 'required', 'Quarter'],
            ['region', fields.regionId, 'required', 'Region'],
        ]

        const payload = {
            table_name: fields.tableName,
            quarter_id: fields.quarterId,
            region_id: parseInt(fields.regionId),
            // field_office_id: 1,
        };

        const reportsWithRoles = {
            'TCIA2': 'PS',
            'TCIA3': 'PR',
            'TCIA4': 'PD',
            'TCIA5': 'JICL',
            'TCIA6': 'FTMDO',
        }

        if (payload.table_name in reportsWithRoles) {
            payload.role = reportsWithRoles[payload.table_name]
        }

        if (payload.table_name === 'RJIB1') {
            payload.footer = {
                adjusted_supervision_caseload: 0,
                clients_undergone_rj_process: 0,
                active_supervision: 0,
                petitioners: 0
            };
        }

        if (payload.table_name === 'SMIIIA2') {
            payload.type = 'MEETINGS_PARTICIPATIONS';
        }

        if (payload.table_name === 'SMIIIA1') {
            payload.table_name = 'SMIIIA2';
            payload.type = 'INFORMATION_DISSEMINATION';
        }

        if (payload.table_name.split('-')[0] === 'TableIVRegional') {
            payload.type = payload.table_name.split('-')[1];
            payload.table_name = payload.table_name.split('-')[0];
        }

        if (payload.table_name.substring(0, 6) === 'SORTFO') {
            payload.category = payload.table_name.substring(7, payload.table_name.length);
            payload.table_name = 'SORTFO';
        }

        // Send request to API
        validateForm(validationConfig, () => payload.table_name !== 'TableIA7SummaryFormRegional' ? download.mutate(payload) : setIsGeneratingReport(true))
    }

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
                tempLink.setAttribute('download', `RO - IQPR - ${region.label} - ${year.value} - ${(quarter.label).charAt(0)}Q - ${fileName}.xlsx`)
                document.body.appendChild(tempLink)
                tempLink.click()
            },
        }
    )

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.REGIONAL_OFFICE_IQPR_CONSOLIDATION}>
            {
                isGeneratingReport ? (
                    <>
                        <div className="flex justify-between items-center">
                            <h1 className="page-title">Table I.A.7 Computation</h1>
                            <Button onClick={() => setIsGeneratingReport(false)} className="bg-red-400 text-white hover:bg-red-500">
                                <X className="h-4 mr-2" />
                                <span>Cancel</span>
                            </Button>
                        </div>
                        <Computation
                            enabled={isGeneratingReport}
                            quarter={quarter}
                            region={region}
                        />
                    </>
                ) : (
                    <>
                        <h1 className="page-title">Regional Office IQPR Consolidation Form</h1>

                        <form action="" onSubmit={onFormSubmit}>
                            <div className="w-full md:w-10/12 2xl:w-6/12 flex flex-col text-sm">
                                <div className="md:flex md:space-x-5">
                                    <div className="w-full flex flex-col space-y-2 mt-3">
                                        <label htmlFor="report" className="font-semibold text-gray-500">
                                            Report Name
                                        </label>
                                        <RegionalDropdown
                                            id="report"
                                            value={report}
                                            onChange={e => {
                                                setReport(e)
                                                setFileName(e.label)
                                            }}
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
                                    {
                                        session?.hasRegionDropdown &&
                                        <div className="w-full flex flex-col space-y-2 mt-3">
                                            <label htmlFor="region" className="font-semibold text-gray-500">
                                                Region
                                            </label>
                                            <RegionDropdown
                                                id="region"
                                                value={region}
                                                onChange={(e) => {
                                                    setRegion(e)
                                                }}
                                                hasError={errors.region}
                                            />
                                            <p className="form-error-message">{errors.region}</p>
                                        </div>
                                    }
                                </div>
                                <Button
                                    type="submit"
                                    className="w-48 ml-auto py-2 mt-7 text-white bg-emerald-500 hover:bg-emerald-600 justify-center"
                                >
                                    {report?.value !== 'TableIA7SummaryFormRegional' ? 'Download' : 'Generate Report'}
                                </Button>
                            </div>
                        </form>
                    </>
                )
            }
        </ProtectedRoute >
    )
}
