import { useState, useEffect } from 'react';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import { useSession } from 'next-auth/react'
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';

import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import Block from '../../components/partials/placeholders/Block';
import Button from '../../components/partials/Button';
import YearDropdown from '../../components/partials/YearDropdown';
import QuarterDropdown from '../../components/partials/QuarterDropdown';
import RegionDropdown from '../../components/partials/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/FieldOfficeDropdown';
import { validate } from '../../utils/validation';
import dayjs from '../../node_modules_old/dayjs';

export default function TableIC3(props) {
    const { data: session } = useSession();
    const [errors, setErrors] = useState({});
    const [enabled, setEnabled] = useState(false);

    const [rows, setRows] = useState([]);
    const [servicesRendered, setServicesRendered] = useState([]);
    const [resourcesTapped, setResourcesTapped] = useState([]);
    const [assistanceReceived, setAssistanceReceived] = useState([]);
    const [remarks, setRemarks] = useState([]);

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
    const getRows = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/volunteer/by/${(typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice)}/${(typeof quarter === 'object' ? quarter.value : quarter)}`);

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
            tempLink.setAttribute('download', 'VPA Database.xlsx');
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
            <h1 className="page-title">VPA Database</h1>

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
                                                <th className="table-header-pointed">Name</th>
                                                <th className="table-header-pointed">ID Number</th>
                                                <th className="table-header-pointed">Date of Appointment</th>
                                                <th className="table-header-pointed">Address</th>
                                                <th className="table-header-pointed">Ht.</th>
                                                <th className="table-header-pointed">Wt.</th>
                                                <th className="table-header-pointed">Gender</th>
                                                <th className="table-header-pointed">Date of Birth</th>
                                                <th className="table-header-pointed">Age</th>
                                                <th className="table-header-pointed">Civil Status</th>
                                                <th className="table-header-pointed">Religion</th>
                                                <th className="table-header-pointed">Education</th>
                                                <th className="table-header-pointed">Occupation</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                rows.map((row, k) =>
                                                    <tr key={k} className="">
                                                        <td className="table-data whitespace-nowrap border border-gray-100 text-center">{`${row.lastName}, ${row.firstName} ${row.middleName}`}</td>
                                                        <td className="table-data whitespace-nowrap border border-gray-100 text-center"></td>
                                                        <td className="table-data whitespace-nowrap border border-gray-100 text-center">{dayjs(row.dateAppointed).format('MM-DD-YYYY')}</td>
                                                        <td className="table-data whitespace-nowrap border border-gray-100 text-center">{row.presentAddress}</td>
                                                        <td className="table-data whitespace-nowrap border border-gray-100 text-center">{row.height}</td>
                                                        <td className="table-data whitespace-nowrap border border-gray-100 text-center">{row.weight}</td>
                                                        <td className="table-data whitespace-nowrap border border-gray-100 text-center">{row.gender}</td>
                                                        <td className="table-data whitespace-nowrap border border-gray-100 text-center">{dayjs(row.dateOfBirth).format('MM-DD-YYYY')}</td>
                                                        <td className="table-data whitespace-nowrap border border-gray-100 text-center">{row.age}</td>
                                                        <td className="table-data whitespace-nowrap border border-gray-100 text-center">{row.civilStatus}</td>
                                                        <td className="table-data whitespace-nowrap border border-gray-100 text-center">{row.religion}</td>
                                                        <td className="table-data whitespace-nowrap border border-gray-100 text-center">{row.educationAttainment}</td>
                                                        <td className="table-data whitespace-nowrap border border-gray-100 text-center">{row.occupation}</td>
                                                    </tr>
                                                )
                                            }
                                        </tbody>
                                    </table>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-48 ml-auto py-2 mt-7 text-white bg-emerald-500 hover:bg-emerald-600 justify-center"
                                    onClick={() => download.mutate(
                                        {
                                            'table_name': 'VPADatabase',
                                            "header": {
                                                "fieldOffice": "Quezon City Parole And Probation Office No. 1",
                                                "region": "NCR"
                                            },
                                            'volunteers': rows,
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
