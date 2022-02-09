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

    const { value: year, setValue: setYear } = useInput('')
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
        <ProtectedRoute allowedRoles={['FIELD_OFFICER']}>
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
                                        <th className="table-header-pointed">ACTIVITIES UNDERTAKEN/
                                            RENDERED FOR WHICH
                                            RESOURCES/ ASSISTANCE
                                            WERE UTILIZED
                                        </th>
                                        <th className="table-header-pointed">DATE/VENUE</th>
                                        <th className="table-header-pointed">AMOUNT</th>
                                        <th className="table-header-pointed">NAME</th>
                                        <th className="table-header-pointed">GO</th>
                                        <th className="table-header-pointed">NGO</th>
                                        <th className="table-header-pointed">IND</th>
                                        <th className="table-header-pointed">PARTICULARS</th>
                                        <th className="table-header-pointed">ESTIMATED AMOUNT</th>
                                        <th className="table-header-pointed">NAME</th>
                                        <th className="table-header-pointed">GO</th>
                                        <th className="table-header-pointed">NGO</th>
                                        <th className="table-header-pointed">IND</th>
                                        <th className="table-header-pointed">PARTICULARS</th>
                                        <th className="table-header-pointed">ESTIMATED AMOUNT</th>
                                        <th className="table-header-pointed">NAME</th>
                                        <th className="table-header-pointed">GO</th>
                                        <th className="table-header-pointed">NGO</th>
                                        <th className="table-header-pointed">IND</th>
                                        <th className="table-header-pointed">RESOURCES SECURED OR FACILITATED BY</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="table-data whitespace-nowrap border border-gray-100">1.  THERAPEUTIC      COMMUNITY  (TC)</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                    </tr>
                                    <tr>
                                        <td className="table-data whitespace-nowrap border border-gray-100">Fire Safety and Prevention Seminar</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">1/22/2022 / Brgy. Dela Paz, Pasig City</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">1000</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">Daniel Agbat</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">/</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">Snacks</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">14,625</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">Pasig City LGU</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">/</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100">Gerone Mabagay / Troy Tereno / Jeffrey Magbantay</td>
                                    </tr>
                                    <tr>
                                        <td className="table-data whitespace-nowrap border border-gray-100">2. RESTORATIVE JUSTICE (RJ)</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                    </tr>
                                    <tr>
                                        <td className="table-data whitespace-nowrap border border-gray-100">None</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                    </tr>
                                    <tr>
                                        <td className="table-data whitespace-nowrap border border-gray-100">3. VOLUNTEERISM (VPA)</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                    </tr>
                                    <tr>
                                        <td className="table-data whitespace-nowrap border border-gray-100">None</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                    </tr>
                                    <tr>
                                        <td className="table-data whitespace-nowrap border border-gray-100">4. GENDER AND DEVELOPMENT (GAD)</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                    </tr>
                                    <tr>
                                        <td className="table-data whitespace-nowrap border border-gray-100">None</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                    </tr>
                                    <tr>
                                        <td className="table-data whitespace-nowrap border border-gray-100">5. PERSONS WITH DISABILITY (PWDs) AND SENIOR CITIZENS</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                    </tr>
                                    <tr>
                                        <td className="table-data whitespace-nowrap border border-gray-100">None</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                    </tr>
                                    <tr>
                                        <td className="table-data whitespace-nowrap border border-gray-100">6. OTHERS</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                    </tr>
                                    <tr>
                                        <td className="table-data whitespace-nowrap border border-gray-100">   (To include LGUs - on detail)</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                    </tr>
                                    <tr>
                                        <td className="table-data whitespace-nowrap border border-gray-100">None</td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                        <td className="table-data whitespace-nowrap border border-gray-100"></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <Button
                            className="w-48 ml-auto py-2 mt-7 text-white bg-emerald-500 hover:bg-emerald-600 justify-center"
                            onClick={() => download.mutate(
                                {
                                    "table_name": "RMIV",
                                    "quarter": "FOURTH_2021",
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
