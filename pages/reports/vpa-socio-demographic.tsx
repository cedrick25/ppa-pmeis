import { useState, useEffect } from 'react';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import { useSession } from 'next-auth/react'
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';

import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import Block from '../../components/partials/placeholders/Block';
import Button from '../../components/partials/Button';
import RegionDropdown from '../../components/partials/RegionDropdown';
import { validate } from '../../utils/validation';

export default function TableIC3(props) {
    const { data: session } = useSession();
    const [errors, setErrors] = useState({});
    const [enabled, setEnabled] = useState(false);

    const [rows, setRows] = useState([]);

    const { value: year, setValue: setYear } = useInput('');
    const { value: quarter, setValue: setQuarter } = useInput('');
    const { value: region, setValue: setRegion } = useInput('');

    useEffect(() => {
        if (session?.user?.roles) {
            if (!Object.values(session.user.roles).includes('NATIONAL_DIRECTOR')) {
                setRegion({ value: session?.user?.roles?.region_id, label: session?.user?.roles?.region_id });
            }

            // if (!Object.values(session.user.roles).includes('REGIONAL_DIRECTOR')) {
            //     setFieldOffice({ value: session?.user?.roles?.field_office_id, label: session?.user?.roles?.field_office_id });
            // }
        }
    }, [session]);

    // Fetch data
    const getRows = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/volunteer/socio-demographic/by/region-id/${(typeof region === 'object' ? region.value : region)}`);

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

    const download1 = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/generate-table`, data), {
        onSuccess: res => {
            const file = res.data.data.file;
            const tempLink = document.createElement('a');

            tempLink.href = file;
            tempLink.setAttribute('download', 'VPA Socio-Demographic Report 1.xlsx');
            document.body.appendChild(tempLink);
            tempLink.click();
        },
    });

    const download2 = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/generate-table`, data), {
        onSuccess: res => {
            const file = res.data.data.file;
            const tempLink = document.createElement('a');

            tempLink.href = file;
            tempLink.setAttribute('download', 'VPA Socio-Demographic Report 2.xlsx');
            document.body.appendChild(tempLink);
            tempLink.click();
        },
    });

    const download3 = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/generate-table`, data), {
        onSuccess: res => {
            const file = res.data.data.file;
            const tempLink = document.createElement('a');

            tempLink.href = file;
            tempLink.setAttribute('download', 'VPA Socio-Demographic Report 3.xlsx');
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
            ['year', year, '', 'Year'],
            ['quarter', fields.quarterId, '', 'Quarter'],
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
            <h1 className="page-title">VPA Socio-Demographic Report</h1>

            <form action="" onSubmit={onFormSubmit}>
                <div className="flex space-x-5 mb-10 text-sm">
                    {/* <div className="w-full md:w-1/2 lg:w-1/4 flex flex-col space-y-2 mb-3">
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
                    </div> */}

                    {
                        session?.user?.roles && Object.values(session.user.roles).includes('NATIONAL_DIRECTOR')
                        && <div className="w-full md:w-1/2 lg:w-1/4 flex flex-col space-y-2 mb-3">
                            <label htmlFor="region" className="font-semibold text-gray-500">Region</label>
                            <RegionDropdown
                                id="region"
                                value={region}
                                onChange={e => {
                                    setRegion(e);
                                    // setFieldOffice(null);
                                }}
                                hasError={errors.region}
                            />
                            <p className="form-error-message">{errors.region}</p>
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
                                        <thead className="table-head text-xs">
                                            <tr>
                                                <th className="table-header-pointed" rowSpan={2}>Region</th>
                                                <th className="table-header-pointed" colSpan={3}>Gender</th>
                                                <th className="table-header-pointed" colSpan={6}>Civil Status</th>
                                                <th className="table-header-pointed" colSpan={6}>Religion</th>
                                                <th className="table-header-pointed" colSpan={9}>Educational Background</th>
                                                <th className="table-header-pointed" colSpan={8}>Age</th>
                                            </tr>
                                            <tr>
                                                <th className="table-header-vertical"><span>Male</span></th>
                                                <th className="table-header-vertical"><span>Female</span></th>
                                                <th className="table-header-vertical"><span>Total</span></th>
                                                
                                                <th className="table-header-vertical"><span>Single</span></th>
                                                <th className="table-header-vertical"><span>Married</span></th>
                                                <th className="table-header-vertical"><span>Widowed</span></th>
                                                <th className="table-header-vertical"><span>Seperated</span></th>
                                                <th className="table-header-vertical"><span>Not Indicated</span></th>
                                                <th className="table-header-vertical"><span>Total</span></th>

                                                <th className="table-header-vertical"><span>Roman Catholic</span></th>
                                                <th className="table-header-vertical"><span>INC</span></th>
                                                <th className="table-header-vertical"><span>Islam</span></th>
                                                <th className="table-header-vertical"><span>Others</span></th>
                                                <th className="table-header-vertical"><span>Not Indicated</span></th>
                                                <th className="table-header-vertical"><span>Total</span></th>

                                                <th className="table-header-vertical"><span>Post Graduate</span></th>
                                                <th className="table-header-vertical"><span>College Graduate</span></th>
                                                <th className="table-header-vertical"><span>College Level</span></th>
                                                <th className="table-header-vertical"><span>Vocational</span></th>
                                                <th className="table-header-vertical"><span>HS Graduate</span></th>
                                                <th className="table-header-vertical"><span>HS Level</span></th>
                                                <th className="table-header-vertical"><span>Elementary</span></th>
                                                <th className="table-header-vertical"><span>Not Indicated</span></th>
                                                <th className="table-header-vertical"><span>Total</span></th>

                                                <th className="table-header-vertical"><span>15 - 24 years old</span></th>
                                                <th className="table-header-vertical"><span>25 - 34 years old</span></th>
                                                <th className="table-header-vertical"><span>35 - 44 years old</span></th>
                                                <th className="table-header-vertical"><span>45 - 54 years old</span></th>
                                                <th className="table-header-vertical"><span>55 - 64 years old</span></th>
                                                <th className="table-header-vertical"><span>65 years old and Above</span></th>
                                                <th className="table-header-vertical"><span>Not Indicated</span></th>
                                                <th className="table-header-vertical"><span>Total</span></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                Object.values(rows).map((row, k) => {
                                                    const cell0 = Object.keys(rows)[k];
                                                    const cell1 = row['gender']['M'] || 0;
                                                    const cell2 = row['gender']['F'] || 0;
                                                    const cell3 = cell1 + cell2;

                                                    const cell4 = row['civil_status']['Single'] || 0;
                                                    const cell5 = row['civil_status']['Married'] || 0;
                                                    const cell6 = row['civil_status']['Widowed'] || 0;
                                                    const cell7 = row['civil_status']['Seperated'] || 0;
                                                    const cell8 = row['civil_status']['Not Indicated'] || 0;
                                                    const cell9 = cell4 + cell5 + cell6 + cell7 + cell8;

                                                    const cell10 = row['religion']['Roman Catholic'] || 0;
                                                    const cell11 = row['religion']['INC'] || 0;
                                                    const cell12 = row['religion']['Islam'] || 0;
                                                    const cell13 = row['religion']['Others'] || 0;
                                                    const cell14 = row['religion']['Not Indicated'] || 0;
                                                    const cell15 = cell10 + cell11 + cell12 + cell13 + cell14;

                                                    const cell16 = row['education_attainment']['Post Graduate'] || 0;
                                                    const cell17 = row['education_attainment']['College Graduate'] || 0;
                                                    const cell18 = row['education_attainment']['College Level'] || 0;
                                                    const cell19 = row['education_attainment']['Vocational'] || 0;
                                                    const cell20 = row['education_attainment']['HS Graduate'] || 0;
                                                    const cell21 = row['education_attainment']['HS Level'] || 0;
                                                    const cell22 = row['education_attainment']['Elementary'] || 0;
                                                    const cell23 = row['education_attainment']['Not Indicated'] || 0;
                                                    const cell24 = cell16 + cell17 + cell18 + cell19 + cell20 + cell21 + cell22 + cell23;

                                                    return (
                                                        <tr key={k} className="">
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell0}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell1}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell2}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell3}</td>

                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell4}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell5}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell6}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell7}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell8}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell9}</td>

                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell10}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell11}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell12}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell13}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell14}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell15}</td>

                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell16}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell17}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell18}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell19}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell20}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell21}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell22}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell23}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{cell24}</td>

                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">0</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">0</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">0</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">0</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">0</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">0</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">0</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">0</td>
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
                                    onClick={() => {
                                        download1.mutate({
                                            'table_name': 'SocioDemographicEducationalAge',
                                            'rows': rows
                                        });
                                        download2.mutate({
                                            'table_name': 'SocioDemographicGenderCivilReligion',
                                            'rows': rows
                                        });
                                        download3.mutate({
                                            'table_name': 'SocioDemographicOccupation',
                                            'rows': rows
                                        });

                                    }}
                                >
                                    Download
                                </Button>
                            </>
                        )
            }
        </ProtectedRoute >
    );
}
