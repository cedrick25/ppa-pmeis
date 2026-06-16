import { useState, useEffect, FormEvent } from 'react'
import { useMutation } from 'react-query'
import axios from 'axios'
import { useSession } from 'next-auth/react'
import { useInput } from '../../hooks/input-hook'
import ProtectedRoute from '../../components/layouts/ProtectedRoute'
import Button from '../../components/partials/Button'
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown'
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown'
import VolunteerDropdown from '../../components/partials/dropdowns/VolunteerDropdown'
import { validate, ValidationItems } from '../../utils/validation'
import cn from 'classnames'
import { USER_ACCESS } from '../../utils/access'
import { useRouter } from 'next/router'

export default function VpaId() {
    const { data: session } = useSession()
    const [errors, setErrors] = useState({})

    const { value: region, setValue: setRegion } = useInput('')
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('')
    const router = useRouter();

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

    const { value: vpas, setValue: setVPAs } = useInput('')

    const validateForm = (config: ValidationItems, callback: () => void) => {
        const validationErrors = validate(config)

        setErrors(validationErrors)

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback()
        }
    }

    const onFormSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const fields = {
            vpasId:
                vpas &&
                (typeof vpas === 'object' ? vpas?.map(v => v.value) : vpas),
        }

        const validationConfig = [
            ['vpas', fields.vpasId.length > 0 ? true : null, 'required'],
        ]

        // console.log(fields)

        const payload = {
            volunteer_ids: fields.vpasId,
        };

        // Send request to API
        validateForm(validationConfig, () => download.mutate(payload))
    }

    const download = useMutation(
        data =>
          axios.post(
              `${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/generate-id/1`,
              data
          ),
        {
          onSuccess: res => {
            router.push('/reports/id-preview', {
              query: {
                data: JSON.stringify(res.data)
              }
            })
            // const file = res.data;
            // const fileData = file.split('"mark.pdf"')[2].replace("\\r\\n\\r\\n", '');
            // const fileStr = 'data:application/pdf;base64,' + fileData;
            // const tempLink = document.createElement('a');
            //
            // tempLink.href = fileStr;
            // tempLink.setAttribute('download', 'VPA ID.pdf');
            // tempLink.setAttribute('target', '_blank');
            // document.body.appendChild(tempLink);
            // tempLink.click();
            // tempLink.remove();
          },
        }
    )

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.VPA_ID}>
            <h1 className="page-title">VPA ID</h1>

            <form action="" onSubmit={onFormSubmit}>
                <div className="w-full md:w-10/12 2xl:w-6/12 flex flex-col text-sm">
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
                                        setFieldOffice(null)
                                    }}
                                    hasError={errors.region}
                                />
                                <p className="form-error-message">{errors.region}</p>
                            </div>
                        )}
                        {session?.hasFieldOfficeDropdown && (
                            <div
                                className={cn('w-full  flex flex-col space-y-2 mt-3', {
                                    'md:w-1/2': session?.hasRegionDropdown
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
                    <div className="md:flex md:space-x-5">
                        <div className="w-full flex flex-col space-y-2 mt-3">
                            <label htmlFor="vpas" className="font-semibold text-gray-500">
                                Select up to 4 VPAs
                            </label>
                            <VolunteerDropdown
                                id="vpas"
                                value={vpas}
                                onChange={setVPAs}
                                hasError={errors.vpas}
                                isMulti={true}
                                fieldOffice={fieldOffice}
                                isDisabled={!fieldOffice}
                                isOptionDisabled={() => vpas?.length >= 4}
                            />
                            <p className="form-error-message">{errors.vpas}</p>
                        </div>
                    </div>
                    <div className="md:flex md:space-x-5">
                        <div className="flex justify-end w-full">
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
