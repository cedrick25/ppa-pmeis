import { useState, useEffect } from 'react';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
import { useSession } from 'next-auth/react'
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import Modal from '../../components/partials/Modal';

import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import Block from '../../components/partials/placeholders/Block';
import Button from '../../components/partials/Button';
import QuarterDropdown from '../../components/partials/QuarterDropdown';
import RegionDropdown from '../../components/partials/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/FieldOfficeDropdown';
import { validate } from '../../utils/validation';
import dayjs from 'dayjs';

export default function TableIA1(props) {
    const { data: session } = useSession();
    const [errors, setErrors] = useState({});
    const [enabled, setEnabled] = useState(false);

    const [categories, setCategories] = useState([]);
    const [subCategories, setSubCategories] = useState([]);
    const [part1Rows, setPart1Rows] = useState([]);
    const [part2Rows, setPart2Rows] = useState([]);

    const [remarks, setRemarks] = useState([]);

    const { value: vpaHeadCount, setValue: setVpaHeadCount, bind: bindVpaHeadCount, reset: resetVpaHeadCount } = useInput('');
    const { value: vpaFrequency, setValue: setVpaFrequency, bind: bindVpaFrequency, reset: resetVpaFrequency } = useInput('');
    const { value: treesPlanted, setValue: setTreesPlanted, bind: bindTreesPlanted, reset: resetTreesPlanted } = useInput('');
    const { value: clientsInvolved, setValue: setClientsInvolved, bind: bindClientsInvolved, reset: resetClientsInvolved } = useInput('');
    const { value: communityServices, setValue: setCommunityServices, bind: bindCommunityServices, reset: resetCommunityServices } = useInput('');
    const { value: coop, setValue: setCoop, bind: bindCoop, reset: resetCoop } = useInput('');

    const { value: quarter, setValue: setQuarter, reset: resetQuarter } = useInput('');
    const { value: region, setValue: setRegion, reset: resetRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice, reset: resetFieldOffice } = useInput('');

    const [isModalVisible, setIsModalVisible] = useState(false);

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
    const getHeader = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/treatment-category/header`);

    const headers = useQuery(
        'header',
        getHeader,
        {
            // retry: false,
            enabled,
            keepPreviousData: true,
            staleTime: 'Infinity',
            onSuccess: response => {
                let categories = [];
                let subCategories = [];

                if (response?.data?.data) {
                    const res = response.data.data;

                    for (const key in response?.data?.data) {
                        categories.push(key)

                        response?.data?.data[key].forEach(sub => {
                            subCategories.push(sub)
                        });
                    }
                }

                categories.reverse()
                subCategories.reverse()


                setCategories(categories);
                setSubCategories(subCategories);
            }
        },
    );

    const getPart1 = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/quarter/tca1/part1/${(typeof quarter === 'object' ? quarter.value : quarter)}/${(typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice)}`);

    const part1 = useQuery(
        'part1',
        getPart1,
        {
            // retry: false,
            enabled,
            keepPreviousData: true,
            staleTime: 'Infinity',
            onSuccess: response => {
                if (response?.data?.data) {
                    setPart1Rows(response.data.data);
                    setRemarks(Array.from({ length: response.data.data.length }));
                }
            }
        },
    );

    const getPart2 = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/quarter/tca1/part2/${(typeof quarter === 'object' ? quarter.value : quarter)}/${(typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice)}`);

    const part2 = useQuery(
        'part2',
        getPart2,
        {
            // retry: false,
            enabled,
            keepPreviousData: true,
            staleTime: 'Infinity',
            onSuccess: response => {
                if (response?.data?.data) {
                    setPart2Rows(Object.values(response.data.data));
                }
            }
        },
    );

    const download = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/generate-table`, data), {
        onSuccess: res => {
            const file = res.data.data.file;
            const tempLink = document.createElement('a');

            tempLink.href = file;
            tempLink.setAttribute('download', 'Table I.A.1.xlsx');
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
            fieldOfficeId: fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
        };

        const validationConfig = [
            ['quarter', fields.quarterId, 'required', 'Quarter'],
            ['region', region, 'required', 'Region'],
            ['fieldOffice', fields.fieldOfficeId, 'required', 'Field Office'],
        ];

        // Send request to API
        validateForm(
            validationConfig,
            () => {
                if (!enabled) {
                    setEnabled(true)
                } else {
                    headers.refetch()
                    part1.refetch()
                    part2.refetch()
                }
            }
        );
    };


    return (
        <ProtectedRoute allowedRoles={['FIELD_OFFICER']}>
            <h1 className="page-title">Table I.A.1</h1>
            <h2 className="text-sm my-5 font-semibold">CLIENTS' / FSG INVOLVEMENT BY PHASE / SESSION / ACTIVITY / TREATMENT CATEGORY</h2>

            <form action="" onSubmit={onFormSubmit}>
                <div className="flex space-x-5 mb-10 text-sm">
                    <div className="w-full md:w-1/2 lg:w-1/4 flex flex-col space-y-2 mb-3">
                        <label htmlFor="quarter" className="font-semibold text-gray-500">Quarter</label>
                        <QuarterDropdown
                            id="quarter"
                            value={quarter}
                            onChange={setQuarter}
                            hasError={errors.quarter}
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
                (
                    headers.isLoading
                    || part1.isLoading
                    || part2.isLoading
                )
                    ? <Block>Loading...</Block>
                    : headers.isError || !headers.data?.data?.data || headers.data?.data?.data?.items?.length <= 0
                        || part1.isError || !part1.data?.data?.data || part1.data?.data?.data?.items?.length <= 0
                        || part2.isError || !part2.data?.data?.data || part2.data?.data?.data?.items?.length <= 0
                        ? <Block />
                        : (
                            <>
                                <div className="table-container">
                                    <table className="table">
                                        <thead className="table-head">
                                            <tr>
                                                <th className="table-header-pointed" rowSpan={4}>Phase</th>
                                                <th className="table-header-pointed" rowSpan={4}>Batch</th>
                                                <th className="table-header-pointed" rowSpan={4}>Session/Activity Title</th>
                                                <th className="table-header-pointed" rowSpan={2} colSpan={subCategories.length + 1}>Treatment Category</th>
                                                <th className="table-header-pointed" rowSpan={4}>Date and Venue</th>
                                                <th className="table-header-pointed" rowSpan={2} colSpan={2}>Session</th>
                                                <th className="table-header-pointed" colSpan={8}>Number of Cases Involved</th>
                                                <th className="table-header-pointed" colSpan={2}>Resource Person / Facilitator</th>
                                                <th className="table-header-pointed w-96" rowSpan={4}>
                                                    Remarks
                                                    {/* <br/>No. of trees planted /
                                                    <br/>Community Services and 
                                                    <br/>Other Related Activities /
                                                    <br/>Coop./ Self-Help Asso. */}
                                                </th>
                                            </tr>
                                            <tr>
                                                <th className="table-header-pointed" colSpan={6}>Active</th>
                                                <th className="table-header-pointed" colSpan={2}>Others</th>
                                                <th className="table-header-pointed" rowSpan={3}>Name</th>
                                                <th className="table-header-pointed" rowSpan={3}>Role</th>
                                            </tr>
                                            <tr>
                                                {
                                                    categories.map(x => <th className="table-header-pointed" colSpan={subCategories.length / categories.length}>{x}</th>)
                                                }
                                                <th className="table-header-pointed" rowSpan={2}>FSG</th>
                                                <th className="table-header-pointed" rowSpan={2}>LI</th>
                                                <th className="table-header-pointed" rowSpan={2}>LO</th>
                                                <th className="table-header-pointed" rowSpan={2}>PS</th>
                                                <th className="table-header-pointed" rowSpan={2}>PR</th>
                                                <th className="table-header-pointed" rowSpan={2}>PD</th>
                                                <th className="table-header-pointed" rowSpan={2}>JICL</th>
                                                <th className="table-header-pointed" rowSpan={2}>FTMDO</th>
                                                <th className="table-header-pointed" rowSpan={2}>Total</th>
                                                <th className="table-header-pointed" rowSpan={2}>Pet</th>
                                                <th className="table-header-pointed" rowSpan={2}>Term</th>
                                            </tr>
                                            <tr>
                                                {
                                                    subCategories.map(x => <th className="table-header-pointed">{x.name}</th>)
                                                }
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                part1Rows.map((row, key) => {
                                                    const {
                                                        phase_name,
                                                        batch,
                                                        session_activity_title,
                                                        treatment_category_id,
                                                        fsg,
                                                        venue,
                                                        date,
                                                        period
                                                    } = row;

                                                    const {
                                                        li_lo,
                                                        count,
                                                        role,
                                                        resource_person,
                                                    } = part2Rows[key];

                                                    const {
                                                        probationers,
                                                        parolees,
                                                        pardonees,
                                                        jicl,
                                                        ftmdo,
                                                        petitioners,
                                                        terminated,
                                                    } = count;

                                                    const total = parseInt(probationers) + parseInt(parolees) + parseInt(pardonees) + parseInt(jicl) + parseInt(ftmdo);


                                                    return (
                                                        <tr key={key} className="">
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{phase_name}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{batch}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{session_activity_title}</td>
                                                            {
                                                                subCategories.map(x => <td className="table-data whitespace-nowrap border border-gray-100">{x.id == treatment_category_id && 'X'}</td>)
                                                            }
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{fsg}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{`${venue} / ${dayjs(date).format('MMM DD, YYYY')} / ${period} Session`}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{li_lo === 'LI' && 'X'}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{li_lo === 'LO' && 'X'}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{probationers}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{parolees}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{pardonees}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{jicl}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{ftmdo}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{total}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{petitioners}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{terminated}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{resource_person.map(x => `${x.type} ${x.full_name}`).join(', ')}</td>
                                                            <td className="table-data whitespace-nowrap border border-gray-100">{role.join(', ')}</td>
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
                                    title="Download Table I.A.1"
                                >
                                    <div className="text-sm w-full">
                                        <div className="flex flex-col w-full pt-3">
                                            <div className="w-full flex flex-col space-y-2 mt-3">
                                                <label htmlFor="vpa_headcount" className="font-semibold text-gray-500">VPAs involved (Headcount)</label>
                                                <Input
                                                    type="text"
                                                    id="vpa_headcount"
                                                    {...bindVpaHeadCount}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-col w-full pt-3">
                                            <div className="w-full flex flex-col space-y-2 mt-3">
                                                <label htmlFor="frequency_of_vpa_involvement" className="font-semibold text-gray-500">Frequency of VPAs Involvement</label>
                                                <Input
                                                    type="text"
                                                    id="frequency_of_vpa_involvement"
                                                    {...bindVpaFrequency}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-col w-full pt-3">
                                            <div className="w-full flex flex-col space-y-2 mt-3">
                                                <label htmlFor="trees_planted" className="font-semibold text-gray-500">Trees Planted</label>
                                                <Input
                                                    type="text"
                                                    id="trees_planted"
                                                    {...bindTreesPlanted}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-col w-full pt-3">
                                            <div className="w-full flex flex-col space-y-2 mt-3">
                                                <label htmlFor="clients_involve_in_tree_planting" className="font-semibold text-gray-500">Clients Involved in Tree Planting</label>
                                                <Input
                                                    type="text"
                                                    id="clients_involve_in_tree_planting"
                                                    {...bindClientsInvolved}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-col w-full pt-3">
                                            <div className="w-full flex flex-col space-y-2 mt-3">
                                                <label htmlFor="community_services_and_other" className="font-semibold text-gray-500">Community Services and Other Related Activities</label>
                                                <Input
                                                    type="text"
                                                    id="community_services_and_other"
                                                    {...bindCommunityServices}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex flex-col w-full pt-3">
                                            <div className="w-full flex flex-col space-y-2 mt-3">
                                                <label htmlFor="coop_or_self_help" className="font-semibold text-gray-500">Coop./ Self-Help Asso.</label>
                                                <Input
                                                    type="text"
                                                    id="coop_or_self_help"
                                                    {...bindCoop}
                                                />
                                            </div>
                                        </div>

                                        <Button
                                            className="w-full py-2 mt-7 text-white bg-emerald-500 hover:bg-emerald-600 justify-center"
                                            onClick={() => download.mutate(
                                                {
                                                    'table_name': 'TCIA1',
                                                    'part1': part1Rows,
                                                    'part2': part2Rows.map((x, k) => ({
                                                        ...x, 
                                                        remarks: remarks[k],
                                                    })),
                                                    'footer': {
                                                        'vpa_headcount': vpaHeadCount,
                                                        'frequency_of_vpa_involvement': vpaFrequency,
                                                        'trees_planted': treesPlanted,
                                                        'clients_involve_in_tree_planting': clientsInvolved,
                                                        'community_services_and_other': communityServices,
                                                        'coop_or_self_help': coop,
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
