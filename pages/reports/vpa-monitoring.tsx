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

export default function TableIC4(props) {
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
    const getRows = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/volunteer/monitoring/by/${(typeof quarter === 'object' ? quarter.value : quarter)}/${(typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice)}`);

    const preview = useQuery(
        'rows',
        getRows,
        {
            // retry: false,
            enabled,
            keepPreviousData: true,
            staleTime: 'Infinity',
            onSuccess: response => {
                if (response?.data) {
                    setRows(response.data);
                }
            }
        },
    );

    const download = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/generate-table`, data), {
        onSuccess: res => {
            const file = res.data.data.file;
            const tempLink = document.createElement('a');

            tempLink.href = file;
            tempLink.setAttribute('download', 'VPA Monitoring.xlsx');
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
            <h1 className="page-title">VPA Monitoring</h1>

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
                                <thead className="table-head text-xs">
                                    <tr>
                                        <th className="table-header-pointed" rowSpan={2}>No. of VPAs (start of the quarter)</th>
                                        <th className="table-header-pointed" colSpan={2}>Appointed</th>
                                        <th className="table-header-pointed" rowSpan={2}>Dropped (expired appointment or any other cause)</th>
                                        <th className="table-header-pointed" rowSpan={2}>TOTAL NUMBER OF VPAs  DURING THE QUARTER</th>
                                        <th className="table-header-pointed" rowSpan={2}>No. of INACTIVE VPAs during the QTR</th>
                                        <th className="table-header-pointed" rowSpan={2}>TOTAL  ACTIVE VPAs DURING THE QUARTER</th>
                                        <th className="table-header-pointed" rowSpan={2}>%      of  VPAs mobilized</th>
                                        <th className="table-header-pointed" rowSpan={2}>No. of VPAs supervising clients during the quarter (Head count)</th>
                                        <th className="table-header-pointed" rowSpan={2}>%</th>
                                        <th className="table-header-pointed" rowSpan={2}>No. of VPAs acting as resource individuals during the quarter (Head count)</th>
                                        <th className="table-header-pointed" rowSpan={2}>%  </th>
                                        <th className="table-header-pointed" rowSpan={2}>Acting as Both (Supervising VPAs and Resource Individual/ Head count)</th>
                                        <th className="table-header-pointed" rowSpan={2}>%</th>
                                        <th className="table-header-pointed" rowSpan={2}>Total number of clients supervised (Headcount)</th>
                                        <th className="table-header-pointed" rowSpan={2}>No. of services rendered by VPAs during the quarter (service count or frequency)</th>
                                        <th className="table-header-pointed" rowSpan={2}>Percent of services rendered by VPAs </th>
                                    </tr>
                                    <tr>
                                        <th className="table-header-pointed">New</th>
                                        <th className="table-header-pointed">Re-appointed</th>
                                    </tr>
                                </thead>
                                <tbody>

                                    {
                                        rows &&

                                    <tr>
                                        <td className="table-data whitespace-nowrap border text-center border-gray-100">{rows.start_of_quarter_vpa}</td>
                                        <td className="table-data whitespace-nowrap border text-center border-gray-100">{rows.new_appointed}</td>
                                        <td className="table-data whitespace-nowrap border text-center border-gray-100">{rows.reappointed}</td>
                                        <td className="table-data whitespace-nowrap border text-center border-gray-100">{rows.dropped}</td>
                                        <td className="table-data whitespace-nowrap border text-center border-gray-100">{rows.total_number_of_vpa_during_quarter}</td>
                                        <td className="table-data whitespace-nowrap border text-center border-gray-100">{rows.inactive}</td>
                                        <td className="table-data whitespace-nowrap border text-center border-gray-100">{rows.total_active_vpa}</td>
                                        <td className="table-data whitespace-nowrap border text-center border-gray-100">{rows.percentage_of_vpa_mobilized + '%'}</td>
                                        <td className="table-data whitespace-nowrap border text-center border-gray-100">{rows.no_of_vpa_supervising_clients}</td>
                                        <td className="table-data whitespace-nowrap border text-center border-gray-100">{rows.no_of_vpa_supervising_clients_percentage}%</td>
                                        <td className="table-data whitespace-nowrap border text-center border-gray-100">{rows.no_of_vpa_acting_as_resource_individuals}</td>
                                        <td className="table-data whitespace-nowrap border text-center border-gray-100">{rows.no_of_vpa_acting_as_resource_individuals_percentage}%</td>
                                        <td className="table-data whitespace-nowrap border text-center border-gray-100">{rows.vpa_acting_both_supervising_and_resource_individual}</td>
                                        <td className="table-data whitespace-nowrap border text-center border-gray-100">{rows.percentage_of_vpa_acting_both_supervising_and_resource_individual}%</td>
                                        <td className="table-data whitespace-nowrap border text-center border-gray-100">{rows.total_number_of_clients_supervised}</td>
                                        <td className="table-data whitespace-nowrap border text-center border-gray-100">{rows.no_of_services_rendered_by_vpa}</td>
                                        <td className="table-data whitespace-nowrap border text-center border-gray-100">{rows.no_of_services_rendered_by_vpa_percentage}%</td>
                                    </tr>
                                    }
                                </tbody>
                            </table>
                        </div>
                        <Button
                            className="w-48 ml-auto py-2 mt-7 text-white bg-emerald-500 hover:bg-emerald-600 justify-center"
                            onClick={() => download.mutate(
                                {
                                    'table_name': 'VPAMonitoring',
                                    'rows': [rows],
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
