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
import dayjs from 'dayjs';

export default function TableIIA1(props) {
    const { data: session } = useSession();
    const [errors, setErrors] = useState({});
    const [enabled, setEnabled] = useState(false);

    const [rows, setRows] = useState([]);

    const { value: year, setValue: setYear } = useInput('');
    const { value: quarter, setValue: setQuarter, reset: resetQuarter } = useInput('');
    const { value: region, setValue: setRegion, reset: resetRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice, reset: resetFieldOffice } = useInput('');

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
    const getRows = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/rj/related-restitutions/rjib3/full/${(typeof quarter === 'object' ? quarter.value : quarter)}/${(typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice)}`);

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
            tempLink.setAttribute('download', 'VPA Activities.xlsx');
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
            <h1 className="page-title">FINANCIAL/ MATERIAL SUPPORT OF REGIONAL OFFICE TO FIELD OFFICES</h1>
            <h2 className="text-sm my-5 font-semibold">C.  VPA ACTIVITIES</h2>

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
                enabled ? (
                    <>
                        <div className="table-container">
                            <table className="table">
                                <thead className="table-head">
                                    <tr>
                                        <th className="table-header-pointed">DATE</th>
                                        <th className="table-header-pointed">FIELD OFFICE (S)</th>
                                        <th className="table-header-pointed">PARTICULARS</th>
                                        <th className="table-header-pointed">AMOUNT</th>
                                        <th className="table-header-pointed">ATTRIBUTABLE COST

                                        </th>
                                        <th className="table-header-pointed">TOTAL AMOUNT

                                        </th>
                                        <th className="table-header-pointed">REMARKS</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="table-data whitespace-nowrap border border-gray-100 font-semibold">I.  ACTIVITIES BY FIELD OFFICES</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                    </tr>
                                    
                                    
                                    <tr>
                                        <td className="table-data whitespace-nowrap border border-gray-100">  February 2, 2022</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">Pasig City Field Office</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">Projector</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">10000</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">5000</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">15000</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                    </tr>
                                    <tr>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                    </tr>
                                    <tr>
                                        <td className="table-data whitespace-nowrap border border-gray-100 font-semibold">II.  ACTIVITIES BY CLUSTER/REGIONAL OFFICE</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                    </tr>
                                    <tr>
                                        <td className="table-data whitespace-nowrap border border-gray-100">  January 15, 2022</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">Pasig City Field Office</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">Laptop</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">30000</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">5000</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">35000</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                    </tr>
                                    <tr>
                                        <td className="table-data whitespace-nowrap border border-gray-100">  January 7, 2022</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">Pasig City Field Office</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">Meals</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">14000</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">2500</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">16500</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <Button
                            className="w-48 ml-auto py-2 mt-7 text-white bg-emerald-500 hover:bg-emerald-600 justify-center"
                            onClick={() => download.mutate(
                                {
                                    "table_name": "ROFOC",
                                    "quarter": "FIRST_2022",
                                    "field_office_id": "1"
                                }
                            )}
                        >
                            Download
                        </Button>
                    </>
                )
                    : <Block />
            }
        </ProtectedRoute >
    );
}
