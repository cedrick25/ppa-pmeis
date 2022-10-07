import { useState, useEffect } from 'react'
import { useQuery, useMutation } from 'react-query'
import axios from 'axios'
import { useSession } from 'next-auth/react'
import { useInput } from '../../hooks/input-hook'

import ProtectedRoute from '../../components/layouts/ProtectedRoute'
import Button from '../../components/partials/Button'
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown'
import { validate } from '../../utils/validation'

export default function VpaSocioDemographic(props) {
    const { data: session } = useSession()
    const [errors, setErrors] = useState({})

    const { value: region, setValue: setRegion } = useInput('')

    useEffect(() => {
        if (session?.user?.roles) {
            if (!Object.values(session.user.roles).includes('NATIONAL_DIRECTOR')) {
                setRegion({
                    value: session?.user?.roles?.region_id,
                    label: session?.user?.roles?.region_id,
                })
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
        }

        const validationConfig = [
            ['region', region, 'required', 'Region'],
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
        };

        // Send request to API
        validateForm(validationConfig, () => {
            download.mutate(sd1payload)
            download.mutate(sd2payload)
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
                tempLink.setAttribute('download', `Vpa${data.table_name}.xlsx`)
                document.body.appendChild(tempLink)
                tempLink.click()
            },
        }
    )

    return (
        <ProtectedRoute allowedRoles={['FIELD_OFFICER']}>
            <h1 className="page-title">VPA Socio Demographic</h1>

            <form action="" onSubmit={onFormSubmit}>
                <div className="w-full md:w-9/12 2xl:w-5/12 flex flex-col text-sm">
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
