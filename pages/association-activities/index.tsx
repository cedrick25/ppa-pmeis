import { useState } from 'react';
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';
// import { GetServerSideProps } from 'next';
import Link from 'next/link';
import dayjs from 'dayjs';

import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import TableLoader from '../../components/partials/placeholders/TableLoader';
import Block from '../../components/partials/placeholders/Block';
import CreateButton from '../../components/partials/CreateButton';
import DeleteLink from '../../components/partials/DeleteLink';
import ConfirmationModal from '../../components/partials/ConfirmationModal';

export default function AssociationActivities() {
    // Table settings
    const pageLength = process.env.NEXT_PUBLIC_PAGE_LENGTH ? Number(process.env.NEXT_PUBLIC_PAGE_LENGTH) : 10;

    // Fetch data
    const getAssociationActivities = () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/vpa-association-initiated-ctivity/list`);
    const {
        isLoading,
        isError,
        data: response,
        refetch,
    } = useQuery(
        'association-activities',
        getAssociationActivities,
        {
            // initialData: props.quarters,
            // retry: false,
            keepPreviousData: true,
            staleTime: 'Infinity',
        },
    );

    // Delete confirmation modal
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [modalState, setModalState] = useState('CONFIRM');
    const [id, setId] = useState();
    const [errors, setErrors] = useState('');

    const showConfirmation = id => {
        setId(id);
        setModalState('CONFIRM');
        setIsModalVisible(true);
    };

    const deleteRow = useMutation(() => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/vpa-association-initiated-ctivity/delete/${id}`), {
        onSuccess: res => {
            if (!res.data.errors) {
                setModalState('SUCCESS');
                refetch();
            } else {
                setModalState('ERROR');
                setErrors(res.data.message);
            }
        },
    });

    return (
        <ProtectedRoute allowedRoles={['FIELD_OFFICER']}>
            <h1 className="page-title">Association Activities</h1>
            <div className="flex justify-end pb-5">
                <Link href="/association-activities/create" passHref>
                    <CreateButton>New Activity</CreateButton>
                </Link>
            </div>

            {
                isLoading
                    ? <TableLoader headers={['Assistance Received', 'Community Resources Tapped', 'Remarks', '']} rowCount={pageLength} />
                    : isError || !response?.data?.data || response?.data?.data?.items?.length <= 0
                        ? <Block />
                        : (
                            <>
                                <div className="table-container">
                                    <table className="table">
                                        <thead className="table-head">
                                            <tr>
                                                <th className="table-header w-auto whitespace-nowrap">Assistance Received</th>
                                                <th className="table-header w-auto whitespace-nowrap">Community Resources Tapped</th>
                                                <th className="table-header w-auto whitespace-nowrap">Remarks</th>
                                                <th className="table-header w-auto"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                response.data.data.map(row => {
                                                    const {
                                                        vpaAssociationInitiatedActivityId,
                                                        crdResourcesTapped,
                                                        crdAssistanceReceived,
                                                        remarks,
                                                    } = row;

                                                    return (
                                                        <tr key={vpaAssociationInitiatedActivityId} className="">
                                                            <td className="table-data">{crdResourcesTapped}</td>
                                                            <td className="table-data">{crdAssistanceReceived}</td>
                                                            <td className="table-data">{remarks}</td>
                                                            <td className="table-data table-controls">
                                                                <DeleteLink
                                                                    onClick={() => showConfirmation(vpaAssociationInitiatedActivityId)}
                                                                    className="text-xs uppercase"
                                                                />
                                                            </td>
                                                        </tr>
                                                    );
                                                })
                                            }
                                        </tbody>
                                    </table>
                                </div>
                            </>
                        )
            }

            <ConfirmationModal
                modalState={modalState}
                visible={isModalVisible}
                onConfirm={() => deleteRow.mutate()}
                onClose={() => setIsModalVisible(false)}
                confirmationContent="Are you sure you want to delete this Activity?"
                successContent="Activity has been deleted."
                errorContent={errors}
            />
        </ProtectedRoute>
    );
}

