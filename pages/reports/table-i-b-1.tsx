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

export default function TableIB1(props) {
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
    const getRows = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/rj/conduct-process/rjib1/full/${(typeof quarter === 'object' ? quarter.value : quarter)}/${(typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice)}`);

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
            tempLink.setAttribute('download', 'Table I.B.1.xlsx');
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
            <h1 className="page-title">Table I.B.1</h1>
            <h2 className="text-sm my-5 font-semibold">RESTORATIVE JUSTICE (RJ) PROCESSES CONDUCTED/CLIENTS INVOLVED</h2>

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
                    : preview.isError || !preview.data?.data?.data || preview.data?.data?.data?.items?.length <= 0
                        ? <Block />
                        : (
                            <>
                                <div className="table-container">
                                    <table className="table">
                                    <thead className="table-head">
                                            <tr>
                                                <th className="table-header-pointed" rowSpan={2}>Client's Name</th>
                                                <th className="table-header-pointed" colSpan={2}>Sex</th>
                                                <th className="table-header-pointed" rowSpan={2}>PWD</th>
                                                <th className="table-header-pointed" rowSpan={2}>Sr. Citizen</th>
                                                <th className="table-header-pointed" rowSpan={2}>Offense</th>
                                                <th className="table-header-pointed" colSpan={3}>Pre-Encounter RJ Activities</th>
                                                <th className="table-header-pointed" colSpan={3}>RJ Process</th>
                                                <th className="table-header-pointed" rowSpan={2}>RJ Planner</th>
                                                <th className="table-header-pointed" rowSpan={2}>Stakeholders</th>
                                                <th className="table-header-pointed" rowSpan={2}>Status of RJ Process</th>
                                                <th className="table-header-pointed" rowSpan={2}>RJ Outcome</th>
                                            </tr>
                                            <tr>
                                                <th className="table-header-pointed">F</th>
                                                <th className="table-header-pointed">M</th>
                                                <th className="table-header-pointed">Date</th>
                                                <th className="table-header-pointed">Venue</th>
                                                <th className="table-header-pointed">Activity</th>
                                                <th className="table-header-pointed">Date</th>
                                                <th className="table-header-pointed">Venue</th>
                                                <th className="table-header-pointed">Type</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                Object.values(rows).map((row, key) => {


                                                    const {
                                                        rj_conduct_process_id,   
                                                        client_id,   
                                                        quarter_id,   
                                                        field_office_id,   
                                                        offense_id,   
                                                        pe_date,   
                                                        pe_venue_id,   
                                                        pe_activity,   
                                                        rjp_date,   
                                                        rjp_id,   
                                                        rjp_venue_id,   
                                                        rjps_id,   
                                                        rjo_id,   
                                                        rj_group,   
                                                        planner_id,   
                                                        created_at,   
                                                        updated_at,   
                                                        deleted_at,   
                                                        first_name,   
                                                        middle_name,   
                                                        last_name,   
                                                        gender,   
                                                        is_pwd,   
                                                        is_senior_citizen,   
                                                        offense,   
                                                        pe_venue,   
                                                        rjp_venue,   
                                                        rjp_type,   
                                                        planner_fn,   
                                                        planner_mn,   
                                                        planner_ln,   
                                                        rjp_status,   
                                                        rj_outcome_name,   
                                                        rj_outcome_code,   
                                                        stakeholders,   
                                                    } = row;


                                                    return (
                                                        <tr key={key} className="">
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{`${last_name}, ${first_name} ${middle_name}`}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{gender == 'F' && 'X'}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{gender == 'M' && 'X'}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{is_pwd && 'X'}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{is_senior_citizen && 'X'}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{offense}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{dayjs(pe_date).format('MM/DD/YYYY')}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{pe_venue}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{pe_activity}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{dayjs(rjp_date).format('MM/DD/YYYY')}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{rjp_venue}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{rjp_type}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{`${planner_ln}, ${planner_fn} ${planner_mn}`}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{stakeholders}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{rjp_status}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{rj_outcome_name}</td>
                                                            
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
                                            'table_name': 'RJIB1',
                                            'rows': rows.map(row => ({...row, stakeholders: ''})),
                                            'footer': {
                                                "adjusted_supervision_caseload": 0,
                                                "clients_undergone_rj_process": rows.filter(row => row.rj_group === 'ACTIVE_SUPERVISION').length,
                                                "active_supervision": rows.filter(row => row.rj_group === 'ACTIVE_SUPERVISION').length,
                                                "petitioners": rows.filter(row => row.rj_group === 'PETITIONER').length
                                            }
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
