import axios from 'axios';
import { useState, useEffect } from 'react';
import { useMutation, useQuery } from 'react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useInput } from '../../hooks/input-hook';
import Input from '../../components/partials/Input';
import Button from '../../components/partials/Button';
import QuarterDropdown from '../../components/partials/QuarterDropdown';
import RegionDropdown from '../../components/partials/RegionDropdown';
import FieldOfficeDropdown from '../../components/partials/FieldOfficeDropdown';
import VenueDropdown from '../../components/partials/VenueDropdown';
import OffenseDropdown from '../../components/partials/OffenseDropdown';
import PaymentFormDropdown from '../../components/partials/PaymentFormDropdown';
import PaymentModeDropdown from '../../components/partials/PaymentModeDropdown';
import ClientDropdown from '../../components/partials/ClientDropdown';
import Alert from '../../components/partials/Alert';
import { validate } from '../../utils/validation';

export default function ProcessesConducted({ id = null }) {
    const router = useRouter();
    const { data: session } = useSession();

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('Error');

    
    const { value: quarter, setValue: setQuarter, reset: resetQuarter } = useInput('');
    const { value: region, setValue: setRegion, reset: resetRegion } = useInput('');
    const { value: fieldOffice, setValue: setFieldOffice, reset: resetFieldOffice } = useInput('');
    
    const { value: client, setValue: setClient, reset: resetClient } = useInput('');
    const { value: offense, setValue: setOffense, reset: resetOffense } = useInput('');
    
    const { value: paymentForm, setValue: setPaymentForm, reset: resetPaymentForm } = useInput('');
    const { value: paymentMode, setValue: setPaymentMode, reset: resetPaymentMode } = useInput('');

    const { value: originalAmount, bind: bindOriginalAmount , reset: resetOriginalAmount} = useInput('');
    const { value: startOfQuarter, setValue: setStartOfQuarter , reset: resetStartOfQuarter} = useInput('');
    const { value: amountPaid, setValue: setAmountPaid , reset: resetAmountPaid} = useInput('');
    const { value: balance, setValue: setBalance , reset: resetBalance} = useInput('');
    const { value: paymentDate, bind: bindPaymentDate , reset: resetPaymentDate} = useInput('');
    const { value: paymentAmount, bind: bindPaymentAmount , reset: resetPaymentAmount} = useInput('');
    const { value: paymentRecipient, bind: bindPaymentRecipient , reset: resetPaymentRecipient} = useInput('');
    const { value: remittedTo, bind: bindRemittedTo , reset: resetRemittedTo} = useInput('');
    const { value: remittedAmount, bind: bindRemittedAmount, reset: resetRemittedAmount} = useInput('');
    const { value: remarks, bind: bindRemarks, reset: resetRemarks} = useInput('');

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
                setMessage('Resitution has been Created.');

                setClient(null);
                setQuarter(null);
                setRegion(null);
                setFieldOffice(null);
                setOffense(null);

                setPaymentForm(null);
                setPaymentMode(null);

                resetOriginalAmount();
                resetStartOfQuarter();
                resetAmountPaid();
                resetBalance();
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

        const fields = {
            clientId: client && (typeof client === 'object' ? client.value : client),
            quarterId: quarter && (typeof quarter === 'object' ? quarter.value : quarter),
            fieldOfficeId: fieldOffice && (typeof fieldOffice === 'object' ? fieldOffice.value : fieldOffice),
            offenseId: offense && (typeof offense === 'object' ? offense.value : offense),
            rjGroup: 'ACTIVE_SUPERVISION',
            paymentFormId: paymentForm && (typeof paymentForm === 'object' ? paymentForm.value : paymentForm),
            paymentModeId: paymentMode && (typeof paymentMode === 'object' ? paymentMode.value : paymentMode),
            originalAmount,
            startOfQuarter,
            amountPaid,
            balance,
            paymentDate,
            paymentAmount,
            paymentRecipient,
            remittedTo,
            remittedAmount,
            remarks,
        };

        const validationConfig = [
            ['region', region, 'required'],
            ['clientId', fields.clientId, 'required'],
            ['quarterId', fields.quarterId, 'required'],
            ['fieldOfficeId', fields.fieldOfficeId, 'required'],
            ['offenseId', fields.offenseId, 'required'],

            ['originalAmount', fields.originalAmount, 'required'],
            ['startOfQuarter', fields.startOfQuarter, 'required'],
            ['amountPaid', fields.amountPaid, 'required'],
            ['balance', fields.balance, 'required'],
            ['paymentFormId', fields.paymentFormId, 'required'],
            ['paymentModeId', fields.paymentModeId, 'required'],
            ['paymentDate', fields.paymentDate],
            ['paymentAmount', fields.paymentAmount, 'required'],
            ['paymentRecipient', fields.paymentRecipient, 'required'],
            ['remittedTo', fields.remittedTo, 'required'],
            ['remittedAmount', fields.remittedAmount, 'required'],
            ['remarks', fields.remarks, 'required'],
        ];

        // Send request to API
        validateForm(
            validationConfig,
            () => createRow.mutate({ ...fields })
        );
    };

    return (
        <form action="" onSubmit={onFormSubmit}>
            <div className="w-full md:w-9/12 lg:w-7/12 flex flex-col text-sm">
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
                    <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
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
                        session?.user?.roles && Object.values(session.user.roles).includes('REGIONAL_DIRECTOR')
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
                                setBalance(parseInt(value) - parseInt(amountPaid));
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
                                setBalance(parseInt(startOfQuarter) - parseInt(value));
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
                            required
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
                            required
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
                            required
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
                            required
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
                            required
                        />
                        <p className="form-error-message">{errors.remittedAmount}</p>
                    </div>
                </div>

                <div className="md:flex md:space-x-5">
                    <div className="w-full flex flex-col space-y-2 mt-3">
                        <label htmlFor="remarks" className="font-semibold text-gray-500">Remarks</label>
                        <Input
                            type="text"
                            id="remarks"
                            {...bindRemarks}
                            hasError={errors.remarks}
                            required
                        />
                        <p className="form-error-message">{errors.remarks}</p>
                    </div>
                </div>
                

                <div className="md:flex md:space-x-5 justify-end">
                    <div className="w-full md:w-4/12 lg:w-3/12">
                        <Button
                            type="submit"
                            className="w-full py-2 mt-6 text-white bg-emerald-500 hover:bg-emerald-600 justify-center"
                            onClick={() => setMessage('')}
                        >
                            {id ? 'Update' : 'Create'}
                        </Button>
                    </div>
                </div>
            </div>
        </form>
    );
}
