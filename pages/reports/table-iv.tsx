import { useState, useEffect } from 'react';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import { useSession } from 'next-auth/react'
import { useInput } from '../../hooks/input-hook';

import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import Block from '../../components/partials/placeholders/Block';
import Button from '../../components/partials/Button';
import YearDropdown from '../../components/partials/dropdowns/YearDropdown';
import QuarterDropdown from '../../components/partials/dropdowns/QuarterDropdown';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown';
import { validate } from '../../utils/validation';
import dayjs from 'dayjs';

export default function TableIIA1(props) {
    const { data: session } = useSession();
    const [errors, setErrors] = useState({});
    const [enabled, setEnabled] = useState(false);

    const [rows, setRows] = useState([]);

    const { value: year, setValue: setYear } = useInput('')
    const { value: quarter, setValue: setQuarter, reset: resetQuarter } = useInput('');
    const { value: region, setValue: setRegion, reset: resetRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice, reset: resetFieldOffice } = useInput('');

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

    // Fetch data
    const getRows = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/resource-mobilization/report/full/${(typeof quarter === 'object' ? quarter.value : quarter)}/${(typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice)}`);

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
            tempLink.setAttribute('download', 'Table IV.xlsx');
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
        <ProtectedRoute>
            <h1 className="page-title">Table IV</h1>
            <h2 className="text-sm my-5 font-semibold">RESOURCE MOBILIZATION</h2>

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
                        session?.hasRegionDropdown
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
                        session?.hasFieldOfficeDropdown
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
                                        <th className="table-header-pointed" rowSpan={4}>ACTIVITIES UNDERTAKEN/
                                            RENDERED FOR WHICH
                                            RESOURCES/ ASSISTANCE
                                            WERE UTILIZED
                                        </th>
                                        <th className="table-header-pointed" rowSpan={4}>DATE/VENUE</th>
                                        <th className="table-header-pointed" colSpan={17}>RESOURCES SECURED/ UTILIZED</th>
                                        <th className="table-header-pointed" rowSpan={4}>RESOURCES SECURED OR FACILITATED BY</th>
                                    </tr>
                                    <tr>
                                        <th className="table-header-pointed" colSpan={5}>CASH</th>
                                        <th className="table-header-pointed" colSpan={6}>SUPPLIES/ MATERIALS/ GOODS/ OTHERS</th>
                                        <th className="table-header-pointed" colSpan={6}>TECHNICAL ASSISTANCE</th>
                                    </tr>
                                    <tr>
                                        <th className="table-header-pointed" rowSpan={2}>AMOUNT</th>
                                        <th className="table-header-pointed" colSpan={4}>SOURCE</th>
                                        <th className="table-header-pointed" rowSpan={2}>PARTICULARS</th>
                                        <th className="table-header-pointed" rowSpan={2}>ESTIMATED AMOUNT</th>
                                        <th className="table-header-pointed" colSpan={4}>SOURCE</th>
                                        <th className="table-header-pointed" rowSpan={2}>PARTICULARS</th>
                                        <th className="table-header-pointed" rowSpan={2}>ESTIMATED AMOUNT</th>
                                        <th className="table-header-pointed" colSpan={4}>SOURCE</th>
                                    </tr>
                                    <tr>
                                        <th className="table-header-pointed">NAME</th>
                                        <th className="table-header-pointed">GO</th>
                                        <th className="table-header-pointed">NGO</th>
                                        <th className="table-header-pointed">IND</th>
                                        <th className="table-header-pointed">NAME</th>
                                        <th className="table-header-pointed">GO</th>
                                        <th className="table-header-pointed">NGO</th>
                                        <th className="table-header-pointed">IND</th>
                                        <th className="table-header-pointed">NAME</th>
                                        <th className="table-header-pointed">GO</th>
                                        <th className="table-header-pointed">NGO</th>
                                        <th className="table-header-pointed">IND</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        rows.map((x, k) => {
                                            const {
                                                // category,
                                                activity_name,
                                                date,
                                                venue,
                                                amount,
                                                cash_source_name,
                                                cash_source_type,
                                                materials_id,
                                                materials_qty,
                                                material_source_name,
                                                material_source_type,
                                                technical_assistance_particulars,
                                                technical_assistance_amount,
                                                technical_assistance_name,
                                                technical_assistance_type,
                                                resources_secured_by,
                                            } = x;

                                            return (
                                                <tr key={k} className="">
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{activity_name}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{`${date} / ${venue}`}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{amount}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{cash_source_name}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{cash_source_type == 'GO' && 'X'}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{cash_source_type == 'NGO' && 'X'}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{cash_source_type == 'IND' && 'X'}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{materials_id}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{materials_qty}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{material_source_name}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{material_source_type == 'GO' && 'X'}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{material_source_type == 'NGO' && 'X'}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{material_source_type == 'IND' && 'X'}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{technical_assistance_particulars}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{technical_assistance_amount}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{technical_assistance_name}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{technical_assistance_type == 'GO' && 'X'}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{technical_assistance_type == 'NGO' && 'X'}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{technical_assistance_type == 'IND' && 'X'}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{resources_secured_by}</td>
                                                </tr>
                                            );
                                        })
                                    }
                                </tbody>
                            </table>
                        </div>

                        <Button
                            className="w-48 ml-auto py-2 mt-7 text-white bg-emerald-500 hover:bg-emerald-600 justify-center"
                            onClick={() => download.mutate(
                                {
                                    'table_name': 'RMIV',
                                    'rows': rows,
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
