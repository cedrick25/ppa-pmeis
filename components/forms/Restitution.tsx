import axios from 'axios';
import { useState, useEffect } from 'react';
import { useMutation, useQuery } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import Button from '../../components/partials/Button';
import YearDropdown from '../../components/partials/dropdowns/YearDropdown';
import QuarterDropdown from '../../components/partials/dropdowns/QuarterDropdown';
import RegionDropdown from '../../components/partials/dropdowns/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/dropdowns/FieldOfficeDropdown'
import OffenseDropdown from '../../components/partials/dropdowns/OffenseDropdown';
import PaymentFormDropdown from '../../components/partials/dropdowns/PaymentFormDropdown';
import PaymentModeDropdown from '../../components/partials/dropdowns/PaymentModeDropdown';
import ClientDropdown from '../../components/partials/dropdowns/ClientDropdown';
import GroupDropdown from '../../components/partials/dropdowns/GroupDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';

export default function ProcessesConducted({ id = null, viewOnly = false }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    const { value: year, setValue: setYear } = useInput('');
    const { value: quarter, setValue: setQuarter } = useInput('');
    const { value: region, setValue: setRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice } = useInput('');

    const { value: client, setValue: setClient } = useInput('');
    const { value: offense, setValue: setOffense } = useInput('');

    // const [isOriginalAmountDisabled, setIsOriginalAmountDisabled] = useState(true)
    const {
        value: originalAmount,
        // setValue: setOriginalAmount, 
        bind: bindOriginalAmount,
        reset: resetOriginalAmount
    } = useInput('');
    const { value: startOfQuarter, setValue: setStartOfQuarter, reset: resetStartOfQuarter } = useInput('');
    const { value: amountPaid, setValue: setAmountPaid, reset: resetAmountPaid } = useInput('');
    const { value: balance, setValue: setBalance, reset: resetBalance } = useInput('');

    const [includePayment, setIncludePayment] = useState(false)
    const { value: paymentForm, setValue: setPaymentForm } = useInput('');
    const { value: paymentMode, setValue: setPaymentMode } = useInput('');
    const { value: paymentDate, bind: bindPaymentDate, reset: resetPaymentDate } = useInput('');
    const { value: paymentAmount, bind: bindPaymentAmount, reset: resetPaymentAmount } = useInput('');
    const { value: paymentRecipient, bind: bindPaymentRecipient, reset: resetPaymentRecipient } = useInput('');
    const { value: remittedTo, bind: bindRemittedTo, reset: resetRemittedTo } = useInput('');
    const { value: remittedAmount, bind: bindRemittedAmount, reset: resetRemittedAmount } = useInput('');

    const { value: group, setValue: setGroup } = useInput('');
    const { value: remarks, bind: bindRemarks, reset: resetRemarks } = useInput('');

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

    const {
        isLoading,
    } = useQuery('restitution', () => axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/rj/related-restitutions/by/id/${id}`), {
        enabled: !!id,
        // retry: false,
        onSuccess: response => {
            const {
                quarterId,
                fieldOfficeId,
                clientId,
                offenseId,
                year,
                regionId,
                // rjRelatedRestitutionId,
                rjGroup,
                originalAmount,
                startOfQuarter,
                amountPaid,
                balance,
                paymentFormId,
                paymentModeId,
                paymentDate,
                paymentAmount,
                paymentRecipient,
                remittedTo,
                remittedAmount,
                remarks,
            } = response.data.data;

            setYear(year);
            setRegion(regionId);
            setClient(clientId);
            setQuarter(quarterId);
            setFieldOffice(fieldOfficeId);
            setOffense(offenseId);
            setGroup(rjGroup)
        },
        onError: () => router.push('/activities-intervention'),
    });

    const validateForm = (config, callback) => {
        const validationErrors = validate(config);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0 && callback !== undefined) {
            callback();
        }
    };

    const createRow = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/rj/related-restitutions/create`, data), {
        onSuccess: res => {
            if (!res.data.errors) {
                setStatus('Success');
                setMessage('Restitution has been Created.');

                setClient(null);
                setGroup(null);
                setYear(null);
                setQuarter(null);
                setRegion(null);
                setFieldOffice(null);
                setOffense(null);

                resetOriginalAmount();
                resetStartOfQuarter();
                resetAmountPaid();
                resetBalance();

                setPaymentForm(null);
                setPaymentMode(null);
                resetPaymentDate();
                resetPaymentAmount();
                resetPaymentRecipient();
                resetRemittedTo();
                resetRemittedAmount();

                resetRemarks();
            } else {
                setStatus('Error');

                if (res.data.errors.app) {
                    setMessage(res.data.errors.app);
                } else {
                    setErrors(res.data.errors);
                }
            }
        },
    });

    const onFormSubmit = e => {
        e.preventDefault();

        console.log(session)

        const fields = {
            clientId: client && (typeof client === 'object' ? client.value : client),
            rjGroup: group && (typeof group === 'object' ? group.value : group),
            quarterId: quarter && (typeof quarter === 'object' ? quarter.value : quarter),
            fieldOfficeId: fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
            offenseId: offense && (typeof offense === 'object' ? offense.value : offense),
            paymentFormId: (paymentForm && (typeof paymentForm === 'object' ? paymentForm.value : paymentForm)) || 0,
            paymentModeId: (paymentMode && (typeof paymentMode === 'object' ? paymentMode.value : paymentMode)) || 0,
            originalAmount: originalAmount || 0,
            startOfQuarter: startOfQuarter || 0,
            amountPaid: amountPaid || 0,
            balance: balance || 0,
            paymentDate: paymentDate || ' ',
            paymentAmount: paymentAmount || 0,
            paymentRecipient: paymentRecipient || 0,
            remittedTo: remittedTo || 0,
            remittedAmount: remittedAmount || 0,
            remarks: remarks || '',
            createdBy: session?.userId
        };

        const validationConfig = [
            ['year', year, 'required'],
            ['region', region, 'required'],
            ['clientId', fields.clientId, 'required'],
            ['rjGroup', fields.rjGroup, 'required'],
            ['quarterId', fields.quarterId, 'required'],
            ['fieldOfficeId', fields.fieldOfficeId, 'required'],
            ['offense', fields.offenseId, 'required'],

            ['originalAmount', fields.originalAmount, 'required'],
            ['startOfQuarter', fields.startOfQuarter, 'required'],
            ['amountPaid', fields.amountPaid, 'required'],
            ['balance', fields.balance, 'required'],

            ['paymentFormId', fields.paymentFormId],
            ['paymentModeId', fields.paymentModeId],
            ['paymentDate', fields.paymentDate],
            ['paymentAmount', fields.paymentAmount],
            ['paymentRecipient', fields.paymentRecipient],
            ['remittedTo', fields.remittedTo],
            ['remittedAmount', fields.remittedAmount],

            ['remarks', fields.remarks],
        ];

        // Send request to API
        validateForm(
            validationConfig,
            () => createRow.mutate({ ...fields })
        );
    };

    return (
        <form action="" onSubmit={onFormSubmit}>
            <div className="w-full md:w-10/12 2xl:w-6/12 flex flex-col text-sm">
                {
                    message && <Alert type={status.toLocaleLowerCase()} title={`${status}!`} showIcon={false}>
                        {
                            message instanceof Array
                                ? message.map(m => <p>{m}</p>)
                                : message
                        }
                    </Alert>
                }

                <div className="md:flex md:space-x-5">
                    {
                        session?.hasRegionDropdown
                        && <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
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
                        && <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                            <label htmlFor="field_office" className="font-semibold text-gray-500">Field Office</label>
                            <FieldOfficeDropdown
                                id="field_office"
                                region={region}
                                value={fieldOffice}
                                onChange={setFieldOffice}
                                hasError={errors.fieldOffice}
                                isDisabled={!region}
                            />
                            <p className="form-error-message">{errors.fieldOffice}</p>
                        </div>
                    }
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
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
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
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
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="client" className="font-semibold text-gray-500">Client</label>
                        <ClientDropdown
                            isMulti={false}
                            id="client"
                            value={client}
                            onChange={setClient}
                            hasError={errors.client}
                        />
                        <p className="form-error-message">{errors.client}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="offense" className="font-semibold text-gray-500">Offense</label>
                        <OffenseDropdown
                            id="offense"
                            value={offense}
                            onChange={setOffense}
                            hasError={errors.offense}
                        />
                        <p className="form-error-message">{errors.offense}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="originalAmount" className="font-semibold text-gray-500">Civil Liability Original Amount</label>
                        <Input
                            type="number"
                            id="originalAmount"
                            {...bindOriginalAmount}
                            hasError={errors.originalAmount}
                            required
                            // disabled={!fieldOffice || !client || isOriginalAmountDisabled}
                            disabled={!fieldOffice || !client}
                        />
                        <p className="form-error-message">{errors.originalAmount}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="startOfQuarter" className="font-semibold text-gray-500">Civil Liability Start of Quarter</label>
                        <Input
                            type="number"
                            id="startOfQuarter"
                            value={startOfQuarter}
                            onChange={e => {
                                const { value } = e.target;

                                setStartOfQuarter(value);
                                setBalance(+value - +amountPaid);
                            }}
                            hasError={errors.startOfQuarter}
                            required
                        />
                        <p className="form-error-message">{errors.startOfQuarter}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="amountPaid" className="font-semibold text-gray-500">Amount Paid this Quarter</label>
                        <Input
                            type="number"
                            id="amountPaid"
                            value={amountPaid}
                            onChange={e => {
                                const { value } = e.target;

                                setAmountPaid(value);
                                setBalance(+startOfQuarter - +value);
                            }}
                            hasError={errors.amountPaid}
                            required
                        />
                        <p className="form-error-message">{errors.amountPaid}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="balance" className="font-semibold text-gray-500">Balance end of Quarter</label>
                        <Input
                            type="number"
                            id="balance"
                            value={balance}
                            hasError={errors.balance}
                            required
                            disabled
                        />
                        <p className="form-error-message">{errors.balance}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="group" className="font-semibold text-gray-500">Group</label>
                        <GroupDropdown
                            id="group"
                            value={group}
                            onChange={setGroup}
                            hasError={errors.rjGroup}
                            required
                        />
                        <p className="form-error-message">{errors.rjGroup}</p>
                    </div>
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <label htmlFor="remarks" className="font-semibold text-gray-500">Remarks</label>
                        <Input
                            type="text"
                            id="remarks"
                            {...bindRemarks}
                            hasError={errors.remarks}
                        />
                        <p className="form-error-message">{errors.remarks}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                        <div className="flex justify-start">
                            <div className="mr-3 flex justify-center items-center">
                                <Input
                                    type="checkbox"
                                    id={'includePayment'}
                                    name={'includePayment'}
                                    checked={includePayment}
                                    onChange={() => {
                                        setIncludePayment(!includePayment)
                                        setPaymentForm(null);
                                        setPaymentMode(null);
                                        resetPaymentDate();
                                        resetPaymentAmount();
                                        resetPaymentRecipient();
                                        resetRemittedTo();
                                        resetRemittedAmount();
                                    }}
                                />
                            </div>
                            <label htmlFor={'includePayment'} className="font-semibold text-gray-500">Include Payment?</label>
                        </div>
                    </div>
                </div>

                {
                    includePayment &&
                    <>
                        <hr className='mt-5 mb-3' />
                        <div className="md:flex md:space-x-5">
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="paymentForm" className="font-semibold text-gray-500">Payment Form</label>
                                <PaymentFormDropdown
                                    id="paymentForm"
                                    value={paymentForm}
                                    onChange={setPaymentForm}
                                    hasError={errors.paymentForm}
                                />
                                <p className="form-error-message">{errors.paymentForm}</p>
                            </div>
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="paymentMode" className="font-semibold text-gray-500">Payment Mode</label>
                                <PaymentModeDropdown
                                    id="paymentMode"
                                    value={paymentMode}
                                    onChange={setPaymentMode}
                                    hasError={errors.paymentMode}
                                />
                                <p className="form-error-message">{errors.paymentMode}</p>
                            </div>
                        </div>

                        <div className="md:flex md:space-x-5">
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="paymentDate" className="font-semibold text-gray-500">Payment Date</label>
                                <Input
                                    type="date"
                                    id="paymentDate"
                                    {...bindPaymentDate}
                                    hasError={errors.paymentDate}
                                />
                                <p className="form-error-message">{errors.paymentDate}</p>
                            </div>

                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="paymentAmount" className="font-semibold text-gray-500">Payment Amount</label>
                                <Input
                                    type="number"
                                    id="paymentAmount"
                                    {...bindPaymentAmount}
                                    hasError={errors.paymentAmount}
                                />
                                <p className="form-error-message">{errors.paymentAmount}</p>
                            </div>
                        </div>

                        <div className="md:flex md:space-x-5">
                            <div className="w-full flex flex-col space-y-2 mt-3">
                                <label htmlFor="paymentRecipient" className="font-semibold text-gray-500">Payment Recipient</label>
                                <Input
                                    type="text"
                                    id="paymentRecipient"
                                    {...bindPaymentRecipient}
                                    hasError={errors.paymentRecipient}
                                />
                                <p className="form-error-message">{errors.paymentRecipient}</p>
                            </div>
                        </div>

                        <div className="md:flex md:space-x-5">
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="remittedTo" className="font-semibold text-gray-500">Remitted To</label>
                                <Input
                                    type="text"
                                    id="remittedTo"
                                    {...bindRemittedTo}
                                    hasError={errors.remittedTo}
                                />
                                <p className="form-error-message">{errors.remittedTo}</p>
                            </div>

                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="remittedAmount" className="font-semibold text-gray-500">Remitted Amount</label>
                                <Input
                                    type="number"
                                    id="remittedAmount"
                                    {...bindRemittedAmount}
                                    hasError={errors.remittedAmount}
                                />
                                <p className="form-error-message">{errors.remittedAmount}</p>
                            </div>
                        </div>
                    </>
                }

                {!viewOnly &&
                    <div className="md:flex md:space-x-5 justify-end">
                        <div className="w-full md:w-4/12 lg:w-3/12">
                            <Button
                                type="submit"
                                className="w-full py-2 mt-6 text-white bg-emerald-500 hover:bg-emerald-600 justify-center uppercase"
                                onClick={() => setMessage('')}
                            >
                                {id ? 'Update' : 'Create'}
                            </Button>
                        </div>
                    </div>
                }
            </div>
        </form>
    );
}
