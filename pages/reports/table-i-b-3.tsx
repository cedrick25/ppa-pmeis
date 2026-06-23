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

export default function TableIB3(props) {
    const { data: session } = useSession();
    const [errors, setErrors] = useState({});
    const [enabled, setEnabled] = useState(false);

    const [rows, setRows] = useState([]);

    const { value: year, setValue: setYear } = useInput('');
    const { value: quarter, setValue: setQuarter } = useInput('');
    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');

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
            tempLink.setAttribute('download', 'Table I.B.3.xlsx');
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
            <h1 className="page-title">Table I.B.3</h1>
            <h2 className="text-sm my-5 font-semibold">RESTITUTION - CIVIL LIABILITY INDEMNIFICATION </h2>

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
                                                <th className="table-header-pointed" rowSpan={3}>Client's Name</th>
                                                <th className="table-header-pointed" colSpan={2} rowSpan={2}>Sex</th>
                                                <th className="table-header-pointed" rowSpan={3}>Offense</th>
                                                <th className="table-header-pointed" colSpan={4}>Total Amount</th>
                                                <th className="table-header-pointed" colSpan={7}>Payment</th>
                                                <th className="table-header-pointed" rowSpan={3}>Remarks</th>
                                            </tr>
                                            <tr>
                                                <th className="table-header-pointed" colSpan={2}>Civil Liability</th>
                                                <th className="table-header-pointed" rowSpan={2}>Amount Paid this Qtr.</th>
                                                <th className="table-header-pointed" rowSpan={2}>Balance End of Qtr.</th>
                                                <th className="table-header-pointed" rowSpan={2}>Form</th>
                                                <th className="table-header-pointed" rowSpan={2}>Mode</th>
                                                {/* <th className="table-header-pointed" rowSpan={2}>Date</th> */}
                                                <th className="table-header-pointed" rowSpan={2}>Amount</th>
                                                <th className="table-header-pointed" rowSpan={2}>Received by</th>
                                                <th className="table-header-pointed" colSpan={3}>Remitted</th>
                                            </tr>
                                            <tr>
                                                <th className="table-header-pointed">Original Amount</th>
                                                <th className="table-header-pointed">Start of Quarter</th>
                                                <th className="table-header-pointed">Amount</th>
                                                <th className="table-header-pointed">Date</th>
                                                <th className="table-header-pointed">To Offended Party</th>
                                                <th className="table-header-pointed">Amount</th>
                                                <th className="table-header-pointed">Date</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                Object.values(rows).map((row, key) => {

                                                    const {
                                                        rj_related_restitution_id,
                                                        quarter_id,
                                                        field_office_id,
                                                        client_id,
                                                        rj_group,
                                                        offense_id,
                                                        original_amount,
                                                        start_of_quarter,
                                                        amount_paid,
                                                        balance,
                                                        payment_form_id,
                                                        payment_mode_id,
                                                        payment_date,
                                                        payment_amount,
                                                        payment_recipient,
                                                        remitted_to,
                                                        remitted_amount,
                                                        remarks,
                                                        created_at,
                                                        updated_at,
                                                        deleted_at,
                                                        first_name,
                                                        middle_name,
                                                        last_name,
                                                        gender,
                                                        offense,
                                                        payment_form,
                                                        payment_mode,
                                                    } = row;


                                                    return (
                                                        <tr key={key} className="">
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{`${last_name}, ${first_name} ${middle_name}`}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{gender == 'F' && 'X'}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{gender == 'M' && 'X'}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{offense}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{original_amount}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{start_of_quarter}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{amount_paid}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{balance}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{payment_form}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{payment_mode}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{dayjs(payment_date).format('MMMM DD, YYYY')}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{payment_amount}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{payment_recipient}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{remitted_to}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{remitted_amount}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100 text-center">{remarks}</td>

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
                                            'table_name': 'RJIB3',
                                            'rows': rows.map(row => ({ ...row, stakeholders: '' })),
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
