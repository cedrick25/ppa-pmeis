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

    const { value: year, setValue: setYear } = useInput('');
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
    const getRows = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/capability-building/report/full/${(typeof quarter === 'object' ? quarter.value : quarter)}/${(typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice)}/Personnel`);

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
            tempLink.setAttribute('download', 'Table II.A.1.xlsx');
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
        <ProtectedRoute>
            <h1 className="page-title">Table II.A.1</h1>
            <h2 className="text-sm my-5 font-semibold">PERSONNEL</h2>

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
                                        <th className="table-header-pointed" rowSpan={2}>Title</th>
                                        <th className="table-header-pointed" rowSpan={2}>Date</th>
                                        <th className="table-header-pointed" rowSpan={2}>No. of participants</th>
                                        <th className="table-header-pointed" rowSpan={2}>Name/s</th>
                                        <th className="table-header-pointed" rowSpan={2}>PWD</th>
                                        <th className="table-header-pointed" rowSpan={2}>SC</th>
                                        <th className="table-header-pointed" colSpan={3}>Nature of Training</th>
                                        <th className="table-header-pointed" rowSpan={2}>No. of Training Hours</th>
                                        <th className="table-header-pointed" rowSpan={2}>Remarks</th>
                                    </tr>
                                    <tr>
                                        <th className="table-header-pointed">Managerial/
                                            Supervisory</th>
                                        <th className="table-header-pointed">Technical</th>
                                        <th className="table-header-pointed">Foundation</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        rows && Object.values(rows).map(o => o.map((x, k) => {
                                            const {
                                                start_date,
                                                end_date,
                                                is_pwd,
                                                is_senior_citizen,
                                                names,
                                                no_of_participants,
                                                no_of_training_hours,
                                                not_foundation,
                                                not_managerial_supervisory,
                                                not_technical,
                                                remarks,
                                                title,
                                            } = x;

                                            return (
                                                <tr key={k} className="">
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{title}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{start_date} {end_date && start_date !== end_date && ` - ${end_date}`}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{no_of_participants}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{names}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100 text-center">{is_pwd == '1' && '/'}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100 text-center">{is_senior_citizen == '1' && '/'}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100 text-center">{not_managerial_supervisory && '/'}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100 text-center">{not_technical && '/'}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100 text-center">{not_foundation && '/'}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{no_of_training_hours}</td>
                                                    <td className="table-data whitespace-nowrap border border-gray-100">{remarks}</td>
                                                </tr>
                                            );
                                        }))
                                    }
                                </tbody>
                            </table>
                        </div>
                        <Button
                            className="w-48 ml-auto py-2 mt-7 text-white bg-emerald-500 hover:bg-emerald-600 justify-center"
                            onClick={() => download.mutate(
                                {
                                    'table_name': 'CBIIA1',
                                    'rows': rows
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
