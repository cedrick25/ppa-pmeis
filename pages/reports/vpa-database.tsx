import { useState, useEffect } from 'react'
import { useMutation } from 'react-query'
import axios from 'axios'
import { useSession } from 'next-auth/react'
import { useInput } from '../../hooks/input-hook'

import ProtectedRoute from '../../components/layouts/ProtectedRoute'
import Button from '../../components/partials/Button'
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown'
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown'
import { validate } from '../../utils/validation'
import cn from 'classnames'

export default function VpaDatabase(props) {
    const { data: session } = useSession()
    const [errors, setErrors] = useState({})

    const { value: region, setValue: setRegion } = useInput('')
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('')

    useEffect(() => {
        // if (session?.user?.roles) {
        //     if (!Object.values(session.user.roles).includes('NATIONAL_DIRECTOR') && !Object.values(session.user.roles).includes('CSD')) {
        //         setRegion({
        //             value: session?.user?.roles?.region_id,
        //             label: session?.user?.roles?.region_id,
        //         })
        //     }

        //     if (!Object.values(session.user.roles).includes('REGIONAL_DIRECTOR') && !Object.values(session.user.roles).includes('CSD')) {
        //         setFieldOffice({
        //             value: session?.user?.roles?.field_office_id,
        //             label: session?.user?.roles?.field_office_id,
        //         })
        //     }
        // }

        if (session?.user?.roles?.role) {
            if (!['NATIONAL_DIRECTOR', 'CSD'].includes(session?.user?.roles?.role)) {
                setRegion({ value: session?.user?.roles?.region_id, label: session?.user?.roles?.region_id });

                if (session?.user?.roles?.role !== 'REGIONAL_DIRECTOR') {
                    setFieldOffice({ value: session?.user?.roles?.field_office_id, label: session?.user?.roles?.field_office_id });
                }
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
            fieldOfficeId:
                fieldOffice &&
                (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
        }

        const validationConfig = [
            ['region', region, 'required', 'Region'],
            ['fieldOffice', fields.fieldOfficeId, 'required', 'Field Office'],
        ]

        const payload = {
            table_name: fields.tableName,
            region_id: parseInt(fields.regionId),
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
                tempLink.setAttribute('download', `VPA Database.xlsx`)
                document.body.appendChild(tempLink)
                tempLink.click()
            },
        }
    )

    return (
        <ProtectedRoute>
            <h1 className="page-title">VPA Database</h1>

            <form action="" onSubmit={onFormSubmit}>
                <div className="w-full md:w-9/12 2xl:w-5/12 flex flex-col text-sm">
                    <div className="md:flex md:space-x-5">
                        {session?.user?.roles &&
                            ['NATIONAL_DIRECTOR', 'CSD'].includes(session?.user?.roles?.role) && (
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
                            ['NATIONAL_DIRECTOR', 'CSD', 'REGIONAL_DIRECTOR'].includes(session?.user?.roles?.role) && (
                                <div
                                    className={cn('w-full  flex flex-col space-y-2 mt-3', {
                                        'md:w-1/2': session?.user?.roles && ['NATIONAL_DIRECTOR', 'CSD'].includes(session?.user?.roles?.role)
                                    }
                                    )}
                                >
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
                        className={cn('w-48 py-2 mt-7 text-white bg-emerald-500 hover:bg-emerald-600 justify-center', {
                            'ml-auto': session?.user?.roles && (Object.values(session?.user?.roles).includes("NATIONAL_DIRECTOR") || Object?.values(session?.user?.roles).includes("REGIONAL_DIRECTOR") || Object.values(session?.user?.roles).includes("CSD"))
                        }
                        )}
                    >
                        Download
                    </Button>

                </div>
            </form>
        </ProtectedRoute >
    )
}
