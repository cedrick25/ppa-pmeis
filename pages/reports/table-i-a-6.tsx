import { useState } from 'react';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import Modal from '../../components/partials/Modal';

import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import Block from '../../components/partials/placeholders/Block';
import Button from '../../components/partials/Button';
import YearDropdown from '../../components/partials/YearDropdown';
import QuarterDropdown from '../../components/partials/QuarterDropdown';
import { validate } from '../../utils/validation';

export default function TableIA6(props) {
    const [errors, setErrors] = useState({});
    const [enabled, setEnabled] = useState(false);

    const [rows, setRows] = useState([]);
    const [remarks, setRemarks] = useState([]);
    const [fsi, setFsi] = useState([]);

    const { value: csToOtherField, bind: bindCsToOtherField } = useInput('');
    const { value: diedWithNoReport, bind: bindDiedWithNoReport } = useInput('');
    const { value: absconded, bind: bindAbsconded } = useInput('');
    const { value: inJail, bind: bindInJail } = useInput('');
    const { value: withAilment, bind: bindWithAilment } = useInput('');
    const { value: onTravelAbroad, bind: bindOnTravelAbroad } = useInput('');
    const { value: casesDropped, bind: bindCasesDropped } = useInput('');
    const { value: casesPending, bind: bindCasesPending } = useInput('');
    const { value: others, bind: bindOthers } = useInput('');

    const { value: year, setValue: setYear } = useInput('');
    const { value: quarter, setValue: setQuarter } = useInput('');

    const [isModalVisible, setIsModalVisible] = useState(false);

    // Fetch data
    const getRows = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/session/tca2-6-8/full/${(typeof quarter === 'object' ? quarter.value : quarter)}/FTMDO`);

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
            tempLink.setAttribute('download', 'Table I.A.6.xlsx');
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
            <h1 className="page-title">Table I.A.6</h1>
            <h2 className="text-sm my-5 font-semibold">FIRST TIME MINOR DRUG OFFENDERS (FTMDOs) / SUSPENDED SENTENCE (SS)</h2>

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
                                                <th className="table-header-pointed" rowSpan={3}>No.</th>
                                                <th className="table-header-pointed" rowSpan={3}>Name</th>
                                                <th className="table-header-pointed" rowSpan={2} colSpan={2}>Sex</th>
                                                <th className="table-header-pointed" rowSpan={3}>PWD</th>
                                                <th className="table-header-pointed" rowSpan={3}>SC</th>
                                                <th className="table-header-pointed" rowSpan={3}>Date of Birth</th>
                                                <th className="table-header-pointed" rowSpan={2} colSpan={2}>Offense Category</th>
                                                <th className="table-header-pointed" rowSpan={2} colSpan={2}>Supervision Period</th>
                                                <th className="table-header-pointed" colSpan={20}>Phase (Preparatory, I, II, III, IV)</th>
                                                <th className="table-header-pointed" rowSpan={3}>Remarks</th>
                                            </tr>
                                            <tr>
                                                <th className="table-header-pointed" colSpan={5}>1st Quarter</th>
                                                <th className="table-header-pointed" colSpan={5}>2nd Quarter</th>
                                                <th className="table-header-pointed" colSpan={5}>3rd Quarter</th>
                                                <th className="table-header-pointed" colSpan={5}>4th Quarter</th>
                                            </tr>
                                            <tr>
                                                <th className="table-header-pointed">F</th>
                                                <th className="table-header-pointed">M</th>
                                                <th className="table-header-pointed">DO</th>
                                                <th className="table-header-pointed">NDO</th>
                                                <th className="table-header-pointed">Start</th>
                                                <th className="table-header-pointed">End</th>

                                                <th className="table-header-pointed">Phase</th>
                                                <th className="table-header-pointed">J</th>
                                                <th className="table-header-pointed">F</th>
                                                <th className="table-header-pointed">M</th>
                                                <th className="table-header-pointed">FSI</th>

                                                <th className="table-header-pointed">Phase</th>
                                                <th className="table-header-pointed">A</th>
                                                <th className="table-header-pointed">M</th>
                                                <th className="table-header-pointed">J</th>
                                                <th className="table-header-pointed">FSI</th>

                                                <th className="table-header-pointed">Phase</th>
                                                <th className="table-header-pointed">J</th>
                                                <th className="table-header-pointed">A</th>
                                                <th className="table-header-pointed">S</th>
                                                <th className="table-header-pointed">FSI</th>

                                                <th className="table-header-pointed">Phase</th>
                                                <th className="table-header-pointed">O</th>
                                                <th className="table-header-pointed">N</th>
                                                <th className="table-header-pointed">D</th>
                                                <th className="table-header-pointed">FSI</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                Object.values(rows).map((row, key) => {

                                                    console.log(row)
                                                    const {
                                                        last_name,
                                                        first_name,
                                                        middle_name,
                                                        suffix,
                                                        gender,
                                                        is_pwd,
                                                        is_senior_citizen,
                                                        date_of_birth,
                                                        offense_category,
                                                        supervision_start,
                                                        supervision_end,
                                                        phase,
                                                        quarter,
                                                        month_quarter,
                                                    } = row;


                                                    return (
                                                        <tr key={key} className="">
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{key + 1}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{`${last_name}, ${first_name} ${middle_name} ${suffix}`}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{gender == 'F' && 'X'}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{gender == 'M' && 'X'}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{is_pwd == 1 && 'X'}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{is_senior_citizen == 1 && 'X'}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{date_of_birth}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{offense_category == 'DO' && 'X'}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{offense_category == 'NDO' && 'X'}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{supervision_start}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{supervision_end}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'FIRST' && phase}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'FIRST' && (month_quarter.filter(x => x == 'FIRST_J').length || '')}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'FIRST' && (month_quarter.filter(x => x == 'FIRST_F').length || '')}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'FIRST' && (month_quarter.filter(x => x == 'FIRST_M').length || '')}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'FIRST' && <Input
                                                                type="checkbox"
                                                                value={fsi[key]}
                                                                onChange={e => setFsi(fsi => ({
                                                                    ...fsi,
                                                                    [key]: e.target.value
                                                                }))}
                                                            />}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'SECOND' && phase}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'SECOND' && (month_quarter.filter(x => x == 'SECOND_A').length || '')}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'SECOND' && (month_quarter.filter(x => x == 'SECOND_M').length || '')}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'SECOND' && (month_quarter.filter(x => x == 'SECOND_J').length || '')}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'SECOND' && <Input
                                                                type="checkbox"
                                                                value={fsi[key]}
                                                                onChange={e => setFsi(fsi => ({
                                                                    ...fsi,
                                                                    [key]: e.target.value
                                                                }))}
                                                            />}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'THIRD' && phase}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'THIRD' && (month_quarter.filter(x => x == 'THIRD_J').length || '')}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'THIRD' && (month_quarter.filter(x => x == 'THIRD_A').length || '')}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'THIRD' && (month_quarter.filter(x => x == 'THIRD_S').length || '')}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'THIRD' && <Input
                                                                type="checkbox"
                                                                value={fsi[key]}
                                                                onChange={e => setFsi(fsi => ({
                                                                    ...fsi,
                                                                    [key]: e.target.value
                                                                }))}
                                                            />}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'FOURTH' && phase}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'FOURTH' && (month_quarter.filter(x => x == 'FOURTH_O').length || '')}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'FOURTH' && (month_quarter.filter(x => x == 'FOURTH_N').length || '')}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'FOURTH' && (month_quarter.filter(x => x == 'FOURTH_D').length || '')}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{quarter === 'FOURTH' && <Input
                                                                type="checkbox"
                                                                value={fsi[key]}
                                                                onChange={e => setFsi(fsi => ({
                                                                    ...fsi,
                                                                    [key]: e.target.value
                                                                }))}
                                                            />}</td>
                                                            <td className="border border-gray-100">
                                                                <Input
                                                                    type="text"
                                                                    value={remarks[key]}
                                                                    onChange={e => setRemarks(remarks => ({
                                                                        ...remarks,
                                                                        [key]: e.target.value
                                                                    }))}
                                                                />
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
                                    onClick={() => setIsModalVisible(true)}
                                >
                                    Download
                                </Button>

                                <Modal
                                    visible={isModalVisible}
                                    onClose={() => setIsModalVisible(false)}
                                    title="Download Table I.A.6"
                                >
                                    <div className="text-sm w-full">
                                        <div className="flex flex-col w-full pt-3">
                                            <div className="w-full flex flex-col space-y-2 mt-3">
                                                <label htmlFor="cs_to_other_field" className="font-semibold text-gray-500">On CS to other Field Offices</label>
                                                <Input
                                                    type="text"
                                                    id="cs_to_other_field"
                                                    {...bindCsToOtherField}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-col w-full pt-3">
                                            <div className="w-full flex flex-col space-y-2 mt-3">
                                                <label htmlFor="died_with_no_report" className="font-semibold text-gray-500">Died w/ no report submitted to Court</label>
                                                <Input
                                                    type="text"
                                                    id="died_with_no_report"
                                                    {...bindDiedWithNoReport}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-col w-full pt-3">
                                            <div className="w-full flex flex-col space-y-2 mt-3">
                                                <label htmlFor="absconded_with_no_report" className="font-semibold text-gray-500">Absconded  w/ no report submitted to Court</label>
                                                <Input
                                                    type="text"
                                                    id="absconded_with_no_report"
                                                    {...bindAbsconded}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-col w-full pt-3">
                                            <div className="w-full flex flex-col space-y-2 mt-3">
                                                <label htmlFor="in_jail_with_no_report" className="font-semibold text-gray-500">In Jail with no report submitted to Court</label>
                                                <Input
                                                    type="text"
                                                    id="in_jail_with_no_report"
                                                    {...bindInJail}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-col w-full pt-3">
                                            <div className="w-full flex flex-col space-y-2 mt-3">
                                                <label htmlFor="with_serious_ailment" className="font-semibold text-gray-500">With Serious Ailment</label>
                                                <Input
                                                    type="text"
                                                    id="with_serious_ailment"
                                                    {...bindWithAilment}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-col w-full pt-3">
                                            <div className="w-full flex flex-col space-y-2 mt-3">
                                                <label htmlFor="on_travel_abroad" className="font-semibold text-gray-500">On Travel Abroad (with permit)</label>
                                                <Input
                                                    type="text"
                                                    id="on_travel_abroad"
                                                    {...bindOnTravelAbroad}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-col w-full pt-3">
                                            <div className="w-full flex flex-col space-y-2 mt-3">
                                                <label htmlFor="supervision_cases_dropped" className="font-semibold text-gray-500">Supervision cases dropped (Terminated, Revoked, Transferred)</label>
                                                <Input
                                                    type="text"
                                                    id="supervision_cases_dropped"
                                                    {...bindCasesDropped}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-col w-full pt-3">
                                            <div className="w-full flex flex-col space-y-2 mt-3">
                                                <label htmlFor="cases_pending_in_court" className="font-semibold text-gray-500">Case/ s pending in Court </label>
                                                <Input
                                                    type="text"
                                                    id="cases_pending_in_court"
                                                    {...bindCasesPending}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-col w-full pt-3">
                                            <div className="w-full flex flex-col space-y-2 mt-3">
                                                <label htmlFor="others" className="font-semibold text-gray-500">Others</label>
                                                <Input
                                                    type="text"
                                                    id="others"
                                                    {...bindOthers}
                                                />
                                            </div>
                                        </div>


                                        <Button
                                            className="w-full py-2 mt-7 text-white bg-emerald-500 hover:bg-emerald-600 justify-center"
                                            onClick={() => download.mutate(
                                                {
                                                    'table_name': 'TCIA6',
                                                    'rows': Object.values(rows).map((x, k) => ({
                                                        ...x,
                                                        remarks: remarks[k],
                                                        month_quarter_fsi: fsi[k] ? [x.quarter] : [],
                                                    })),
                                                    'footer': {
                                                        'cs_to_other_field': csToOtherField,
                                                        'died_with_no_report': diedWithNoReport,
                                                        'absconded_with_no_report': absconded,
                                                        'in_jail_with_no_report': inJail,
                                                        'with_serious_ailment': withAilment,
                                                        'on_travel_abroad': onTravelAbroad,
                                                        'supervision_cases_dropped': casesDropped,
                                                        'cases_pending_in_court': casesPending,
                                                        'others': others,
                                                    }
                                                }
                                            )}
                                        >
                                            Download
                                        </Button>
                                    </div>
                                </Modal>
                            </>
                        )
            }
        </ProtectedRoute >
    );
}
