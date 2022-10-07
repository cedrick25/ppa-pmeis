import { useState, useEffect } from 'react'
import { useQuery, useMutation } from 'react-query'
import axios from 'axios'
import { useSession } from 'next-auth/react'
import { useInput } from '../../hooks/input-hook'

import ProtectedRoute from '../../components/layouts/ProtectedRoute'
import Button from '../../components/partials/Button'
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown'
import { validate } from '../../utils/validation'

export default function VpaDatabase(props) {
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

        const fields = {
            tableName: 'VPADatabase',
            regionId:
                region &&
                (typeof region === 'object' ? region.value : region),
        }

        const validationConfig = [
            ['region', region, 'required', 'Region'],
        ]

        const payload = {
            table_name: fields.tableName,
            region_id: parseInt(fields.regionId),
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
                tempLink.setAttribute('download', `VPA Database.xlsx`)
                document.body.appendChild(tempLink)
                tempLink.click()
            },
        }
    )

    return (
        <ProtectedRoute allowedRoles={['FIELD_OFFICER']}>
            <h1 className="page-title">VPA Database</h1>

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
