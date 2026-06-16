import { useState, useEffect } from 'react'
import { useMutation } from 'react-query'
import axios from 'axios'
import { useSession } from 'next-auth/react'
import { useInput } from '../../hooks/input-hook'
import ProtectedRoute from '../../components/layouts/ProtectedRoute'
import Button from '../../components/partials/Button'
import YearDropdown from '../../components/partials/dropdowns/YearDropdown'
import QuarterDropdown from '../../components/partials/dropdowns/QuarterDropdown'
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown'
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown'
import { validate } from '../../utils/validation'
import { USER_ACCESS } from '../../utils/access'

export default function VpaMonitoring(props) {
    const { data: session } = useSession()
    const [errors, setErrors] = useState({})

    const { value: year, setValue: setYear } = useInput('')
    const { value: quarter, setValue: setQuarter } = useInput('')
    const { value: region, setValue: setRegion } = useInput('')
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('')

    useEffect(() => {
        if (session?.userRole) {
            if (!session?.hasRegionDropdown) {
                setRegion({ value: session?.regionId, label: session?.regionId });

                if (!session?.hasFieldOfficeDropdown) {
                    setFieldOffice({ value: session?.fieldOfficeId, label: session?.fieldOfficeId });
                }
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
            tableName: 'VPAMonitoring',
            quarterId:
                quarter && (typeof quarter === 'object' ? quarter.value : quarter),
            fieldOfficeId:
                fieldOffice &&
                (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
        }

        const validationConfig = [
            ['year', year, 'required', 'Year'],
            ['quarter', fields.quarterId, 'required', 'Quarter'],
            ['region', region, 'required', 'Region'],
            ['fieldOffice', fields.fieldOfficeId, 'required', 'Field Office'],
        ]

        const payload = {
            table_name: fields.tableName,
            quarter_id: fields.quarterId,
            field_office_id: parseInt(fields.fieldOfficeId),
        };

        // Send request to API
        validateForm(validationConfig, () => download.mutate(payload))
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
                tempLink.setAttribute('download', `VPA Monitoring.xlsx`)
                document.body.appendChild(tempLink)
                tempLink.click()
            },
        }
    )

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.VPA_MONITORING}>
            <h1 className="page-title">VPA Monitoring</h1>

            <form action="" onSubmit={onFormSubmit}>
                <div className="w-full md:w-10/12 2xl:w-6/12 flex flex-col text-sm">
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
                            session?.hasRegionDropdown
                            && <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="region" className="font-semibold text-gray-500">Region</label>
                                <RegionDropdown
                                    id="region"
                                    value={region}
                                    onChange={e => {
                                        setRegion(e);
                                        setFieldOffice(null);
                                    }}
                                    hasError={errors.region}
                                />
                                <p className="form-error-message">{errors.region}</p>
                            </div>
                        }

                        {
                            session?.hasFieldOfficeDropdown && (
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
