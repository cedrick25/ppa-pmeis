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
import { validate } from '../../utils/validation'
import { USER_ACCESS } from '../../utils/access'

export default function VpaSocioDemographic(props) {
    const { data: session } = useSession()
    const [errors, setErrors] = useState({})

    const { value: region, setValue: setRegion } = useInput('')
    const { value: year, setValue: setYear } = useInput('')
    const { value: quarter, setValue: setQuarter } = useInput('')

    useEffect(() => {
        if (session?.userRole) {
            if (!session?.hasRegionDropdown) {
                setRegion({ value: session?.regionId, label: session?.regionId });
            }
        }
    }, [session])


    const validateForm = (config: ValidationItems, callback: () => void) => {
        const validationErrors = validate(config)

        setErrors(validationErrors)

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback()
        }
    }

    const onFormSubmit = (e) => {
        e.preventDefault()

        const regionId = region && (typeof region === 'object' ? region.value : region);
        
        const quarterId = quarter && (typeof quarter === 'object' ? quarter.value : quarter);
       const yearId = year && (typeof year === 'object' ? year.value : year);

        const sd1Fields = {
            tableName: 'SocioDemographicEducationalAge',
            regionId,
           
        }

        const sd2Fields = {
            tableName: 'SocioDemographicGenderCivilReligion',
            regionId,
        }

        const sd3Fields = {
            tableName: 'SocioDemographicOccupation',
            regionId,
            quarterId,
            
        }

        const validationConfig = [
            ['region', region, 'required', 'Region'],
            ['year', year, 'required', 'Year'],
            ['quarter', quarter, 'required', 'Quarter']
        ]

        const sd1payload = {
            table_name: sd1Fields.tableName,
            region_id: parseInt(sd1Fields.regionId),
        };
        const sd2payload = {
            table_name: sd2Fields.tableName,
            region_id: parseInt(sd2Fields.regionId),
        };
        const sd3payload = {
            table_name: sd3Fields.tableName,
            region_id: parseInt(sd3Fields.regionId),
            quarter_id: parseInt(sd3Fields.quarterId),
        };

        // Send request to API
        validateForm(validationConfig, () => {
            //download.mutate(sd1payload)
            //download.mutate(sd2payload)
            download.mutate(sd3payload)
        })
    }

    const download = useMutation(
        data =>
            axios.post(
                `${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/generate-table`,
                data
            ),
        {
            onSuccess: (res, data) => {
                const file = res.data.data.file
                const tempLink = document.createElement('a')

                tempLink.href = file
                tempLink.setAttribute('download', `VpaSocioDemographicReport.xlsx`)
                document.body.appendChild(tempLink)
                tempLink.click()
            },
        }
    )

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.VPA_SOCIO_DEMOGRAPHIC}>
            <h1 className="page-title">VPA Socio Demographic</h1>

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
                        {session?.hasRegionDropdown && (
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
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
                        )}

                        <div className="flex items-center">
                            <Button
                                type="submit"
                                className="w-48 ml-auto py-2 mt-7 text-white bg-emerald-500 hover:bg-emerald-600 justify-center"
                            >
                                Download
                            </Button>
                        </div>
                    </div>

                </div>
            </form>
        </ProtectedRoute>
    )
}
