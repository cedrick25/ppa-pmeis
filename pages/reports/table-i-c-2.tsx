import { useState, useEffect } from 'react';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import { useSession } from 'next-auth/react'
import { useInput } from '../../hooks/input-hook';

import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import Block from '../../components/partials/placeholders/Block';
import Button from '../../components/partials/Button';
import YearDropdown from '../../components/partials/YearDropdown';
import QuarterDropdown from '../../components/partials/QuarterDropdown';
import RegionDropdown from '../../components/partials/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/FieldOfficeDropdown';
import { validate } from '../../utils/validation';

export default function TableIC2(props) {
    const { data: session } = useSession();
    const [errors, setErrors] = useState({});
    const [enabled, setEnabled] = useState(false);

    const [rows, setRows] = useState([]);

    const { value: year, setValue: setYear } = useInput('');
    const { value: quarter, setValue: setQuarter } = useInput('');
    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');

    useEffect(() => {
        if (session?.user?.roles) {
            if (!Object.values(session.user.roles).includes('NATIONAL_DIRECTOR')) {
                setRegion({ value: session?.user?.roles?.region_id, label: session?.user?.roles?.region_id });
            }

            if (!Object.values(session.user.roles).includes('REGIONAL_DIRECTOR')) {
                setFieldOffice({ value: session?.user?.roles?.field_office_id, label: session?.user?.roles?.field_office_id });
            }
        }
    }, [session]);

    // Fetch data
    const getRows = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/by/field-office-quarter/${(typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice)}/${(typeof quarter === 'object' ? quarter.value : quarter)}`);

    const preview = useQuery(
        'rows',
        getRows,
        {
            // retry: false,
            enabled,
            keepPreviousData: true,
            staleTime: 'Infinity',
            onSuccess: response => {
                if (response?.data?.data) {
                    setRows(response.data.data);
                }
            }
        },
    );

    const download = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/generate-table`, data), {
        onSuccess: res => {
            const file = res.data.data.file;
            const tempLink = document.createElement('a');

            tempLink.href = file;
            tempLink.setAttribute('download', 'Table I.C.2.xlsx');
            document.body.appendChild(tempLink);
            tempLink.click();
        },
    });

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const onFormSubmit = e => {
        e.preventDefault();

        const fields = {
            quarterId: quarter && (typeof quarter === 'object' ? quarter.value : quarter),
        };

        const validationConfig = [
            ['year', year, 'required', 'Year'],
            ['quarter', fields.quarterId, 'required', 'Quarter'],
        ];

        // Send request to API
        validateForm(
            validationConfig,
            () => {
                if (!enabled) {
                    setEnabled(true)
                } else {
                    preview.refetch()
                }
            }
        );
    };


    return (
        <ProtectedRoute allowedRoles={['FIELD_OFFICER']}>
            <h1 className="page-title">Table I.C.2</h1>
            <h2 className="text-sm my-5 font-semibold">APPOINTED/RENEWED/INACTIVE/DROPPED</h2>

            <form action="" onSubmit={onFormSubmit}>
                <div className="flex space-x-5 mb-10 text-sm">
                    <div className="w-full md:w-1/2 lg:w-1/4 flex flex-col space-y-2 mb-3">
                        <label htmlFor="year" className="font-semibold text-gray-500">Year</label>
                        <YearDropdown
                            id="year"
                            value={year}
                            onChange={e => {
                                setYear(e);
                                setQuarter(null);
                            }}
                            hasError={errors.year}
                        />
                        <p className="form-error-message">{errors.year}</p>
                    </div>
                    <div className="w-full md:w-1/2 lg:w-1/4 flex flex-col space-y-2 mb-3">
                        <label htmlFor="quarter" className="font-semibold text-gray-500">Quarter</label>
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

                    {
                        session?.user?.roles && Object.values(session.user.roles).includes('NATIONAL_DIRECTOR')
                        && <div className="w-full md:w-1/2 lg:w-1/4 flex flex-col space-y-2 mb-3">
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
                        session?.user?.roles && Object.values(session.user.roles).includes('REGIONAL_DIRECTOR')
                        && <div className="w-full md:w-1/2 lg:w-1/4 flex flex-col space-y-2 mb-3">
                            <label htmlFor="field_office" className="font-semibold text-gray-500">Field Office</label>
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
                    }

                    <div className="w-full md:w-1/2 lg:w-1/4 flex flex-col space-y-2 mb-3">
                        <Button
                            type="submit"
                            className="w-full py-2 mt-7 text-white bg-emerald-500 hover:bg-emerald-600 justify-center"
                        >
                            Generate
                        </Button>
                    </div>
                </div>
            </form>

            {
                preview.isLoading
                    ? <Block>Loading...</Block>
                    : preview.isError || !preview.data?.data?.data || preview.data?.data?.data?.items?.length <= 0 || Math.max(rows['APPOINTED'].length, rows['REAPPOINTED'].length, rows['INACTIVE'].length, rows['DROPPED'].length) < 1 
                        ? <Block />
                        : (
                            <>
                                <div className="table-container">
                                    <table className="table">
                                        <thead className="table-head">
                                            <tr>
                                                <th className="table-header-pointed" rowSpan={2}>APPOINTED</th>
                                                <th className="table-header-pointed" rowSpan={2}>Date</th>
                                                <th className="table-header-pointed" colSpan={2}>Sex</th>
                                                <th className="table-header-pointed" rowSpan={2}>PWD</th>
                                                <th className="table-header-pointed" rowSpan={2}>SC</th>
                                                <th className="table-header-pointed" rowSpan={2}>RENEWED</th>
                                                <th className="table-header-pointed" rowSpan={2}>Date</th>
                                                <th className="table-header-pointed" colSpan={2}>Sex</th>
                                                <th className="table-header-pointed" rowSpan={2}>PWD</th>
                                                <th className="table-header-pointed" rowSpan={2}>SC</th>
                                                <th className="table-header-pointed" rowSpan={2}>INACTIVE</th>
                                                <th className="table-header-pointed" rowSpan={2}>Date</th>
                                                <th className="table-header-pointed" colSpan={2}>Sex</th>
                                                <th className="table-header-pointed" rowSpan={2}>PWD</th>
                                                <th className="table-header-pointed" rowSpan={2}>SC</th>
                                                <th className="table-header-pointed" rowSpan={2}>DROPPED</th>
                                                <th className="table-header-pointed" rowSpan={2}>Date</th>
                                                <th className="table-header-pointed" colSpan={2}>Sex</th>
                                                <th className="table-header-pointed" rowSpan={2}>PWD</th>
                                                <th className="table-header-pointed" rowSpan={2}>SC</th>
                                                <th className="table-header-pointed" rowSpan={2}>Reason/s</th>
                                                <th className="table-header-pointed" rowSpan={2}>Indicate if indorsed</th>
                                            </tr>
                                            <tr>
                                                <th className="table-header-pointed">F</th>
                                                <th className="table-header-pointed">M</th>
                                                <th className="table-header-pointed">F</th>
                                                <th className="table-header-pointed">M</th>
                                                <th className="table-header-pointed">F</th>
                                                <th className="table-header-pointed">M</th>
                                                <th className="table-header-pointed">F</th>
                                                <th className="table-header-pointed">M</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                [...Array(Math.max(rows['APPOINTED'].length, rows['REAPPOINTED'].length, rows['INACTIVE'].length, rows['DROPPED'].length)).keys()].map((x, k) => {
                                                    const appointed = rows['APPOINTED'][k];
                                                    const renewed = rows['REAPPOINTED'][k];
                                                    const inactive = rows['INACTIVE'][k];
                                                    const dropped = rows['DROPPED'][k];

                                                    console.log(k)
                                                    console.log(rows)
                                                    console.log(rows['APPOINTED'])

                                                    return (
                                                        <tr key={k} className="">
                                                            <td className="table-data whitespace-nowrap border border-gray-100">
                                                                {
                                                                    (appointed && appointed['volunteer'])
                                                                        ? `${appointed['volunteer']['lastName']}, ${appointed['volunteer']['firstName']} ${appointed['volunteer']['middleName']}`
                                                                        : ''
                                                                }
                                                            </td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">
                                                                {(appointed && appointed['volunteer']) ? appointed['date'] : ''}
                                                            </td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{(appointed && appointed['volunteer']) ? appointed['volunteer']['gender'] == 'F' && 'X' : ''}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{(appointed && appointed['volunteer']) ? appointed['volunteer']['gender'] == 'M' && 'X' : ''}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{(appointed && appointed['volunteer']) ? appointed['volunteer']['isPwd'] == true && 'X' : ''}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{(appointed && appointed['volunteer']) ? appointed['volunteer']['isSeniorCitizen'] == true && 'X' : ''}</td>

                                                            <td className="table-data whitespace-nowrap border border-gray-100">
                                                                {
                                                                    (renewed && renewed['volunteer'])
                                                                        ? `${renewed['volunteer']['lastName']}, ${renewed['volunteer']['firstName']} ${renewed['volunteer']['middleName']}`
                                                                        : ''
                                                                }
                                                            </td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">
                                                                {(renewed && renewed['volunteer']) ? renewed['date'] : ''}
                                                            </td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{(renewed && renewed['volunteer']) ? renewed['volunteer']['gender'] == 'F' && 'X' : ''}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{(renewed && renewed['volunteer']) ? renewed['volunteer']['gender'] == 'M' && 'X' : ''}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{(renewed && renewed['volunteer']) ? renewed['volunteer']['isPwd'] == true && 'X' : ''}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{(renewed && renewed['volunteer']) ? renewed['volunteer']['isSeniorCitizen'] == true && 'X' : ''}</td>

                                                            <td className="table-data whitespace-nowrap border border-gray-100">
                                                                {
                                                                    (inactive && inactive['volunteer'])
                                                                        ? `${inactive['volunteer']['lastName']}, ${inactive['volunteer']['firstName']} ${inactive['volunteer']['middleName']}`
                                                                        : ''
                                                                }
                                                            </td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">
                                                                {(inactive && inactive['volunteer']) ? inactive['date'] : ''}
                                                            </td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{(inactive && inactive['volunteer']) ? inactive['volunteer']['gender'] == 'F' && 'X' : ''}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{(inactive && inactive['volunteer']) ? inactive['volunteer']['gender'] == 'M' && 'X' : ''}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{(inactive && inactive['volunteer']) ? inactive['volunteer']['isPwd'] == true && 'X' : ''}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{(inactive && inactive['volunteer']) ? inactive['volunteer']['isSeniorCitizen'] == true && 'X' : ''}</td>

                                                            <td className="table-data whitespace-nowrap border border-gray-100">
                                                                {
                                                                    (dropped && dropped['volunteer'])
                                                                        ? `${dropped['volunteer']['lastName']}, ${dropped['volunteer']['firstName']} ${dropped['volunteer']['middleName']}`
                                                                        : ''
                                                                }
                                                            </td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">
                                                                {(dropped && dropped['volunteer']) ? dropped['date'] : ''}
                                                            </td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{(dropped && dropped['volunteer']) ? dropped['volunteer']['gender'] == 'F' && 'X' : ''}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{(dropped && dropped['volunteer']) ? dropped['volunteer']['gender'] == 'M' && 'X' : ''}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{(dropped && dropped['volunteer']) ? dropped['volunteer']['isPwd'] == true && 'X' : ''}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{(dropped && dropped['volunteer']) ? dropped['volunteer']['isSeniorCitizen'] == true && 'X' : ''}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">
                                                                {(dropped && dropped['volunteer']) ? dropped['reason'] : ''}
                                                            </td>
                                                        </tr>
                                                    );
                                                })
                                            }
                                        </tbody>
                                    </table>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-48 ml-auto py-2 mt-7 text-white bg-emerald-500 hover:bg-emerald-600 justify-center"
                                    onClick={() => download.mutate(
                                        {
                                            'table_name': 'VPAIC2',
                                            'rows': {
                                                ...rows,
                                                'DROPPED': rows['DROPPED'].map(x => ({ ...x, 'droppingRenewal': '' }))
                                            },
                                        }
                                    )}
                                >
                                    Download
                                </Button>
                            </>
                        )
            }
        </ProtectedRoute >
    );
}
