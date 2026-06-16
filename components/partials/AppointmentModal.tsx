import { useState, useEffect, MouseEventHandler, Dispatch, SetStateAction, FormEvent } from 'react';
import { useQuery, useMutation, RefetchOptions, RefetchQueryFilters, QueryObserverResult } from 'react-query';
import Modal from './Modal';
import Input from './Input';
import { useInput } from '../../hooks/input-hook';
import Button from './Button';
import dayjs from 'dayjs';
import axios, { AxiosResponse } from 'axios';
import { stat } from 'fs';

interface AppointmentProps {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  volunteerId: number;
  refetch: <TPageData>(options?: (RefetchOptions & RefetchQueryFilters<TPageData>) | undefined) => Promise<QueryObserverResult<AxiosResponse<unknown, any>, unknown>>;
}

export default (props: AppointmentProps) => {
  const updateStatus = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/volunteer/update-volunteer-status`, data));
  const createOperation = useMutation(data => axios.post(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/volunteerism/operations/create`, data), {
    onSuccess: () => {
      props.refetch();
    },
  });
  const { value: appointmentDate, setValue: setAppointmentDate, reset: resetAppointmentDate } = useInput('');
  const { value: idNumber, setValue: setIdNumber, reset: resetIdNumber } = useInput('');

  const handleAppointment = () => {
    const currentDate = dayjs().format('YYYY-MM-DD')
    const statusParams = {
      id: props.volunteerId,
      dateAppointed: appointmentDate,
      idNumber,
      status: 'APPOINTED',
    };

    const operationParams = {
      volunteerId: props.volunteerId,
      status,
      date: currentDate,
    };

    props.setIsOpen(false);

    // @ts-ignore
    updateStatus.mutate(statusParams);
    // @ts-ignore
    createOperation.mutate(operationParams);
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleAppointment();
  };

  return (
    <Modal
      visible={props.isOpen}
      onClose={() => props.setIsOpen(false)}
      title="Appointment Details"
      className=""
    >
      <div className="flex flex-col w-full pt-3">
        <form action="" onSubmit={handleSubmit}>
          <div className="md:flex md:space-x-5">
            <div className="w-full flex flex-col space-y-2 mt-3">
              <label htmlFor="appointment_date" className="font-semibold text-gray-500">Date Appointed</label>
              <Input
                type="date"
                id="appointment_date"
                value={appointmentDate}
                onChange={(e: any) => {
                  const { value } = e.target;

                  setAppointmentDate(value);
                }}
                required
              />
            </div>
          </div>
          <div className="md:flex md:space-x-5">
            <div className="w-full flex flex-col space-y-2 mt-3">
              <label htmlFor="id_number" className="font-semibold text-gray-500">ID Number</label>
              <Input
                type="string"
                id="id_number"
                value={idNumber}
                onChange={(e: any) => {
                  const { value } = e.target;

                  setIdNumber(value);
                }}
                required
              />
            </div>
          </div>
          <div className="md:flex md:space-x-5">
            <div className="w-full flex flex-col space-y-2 mt-3">
              <Button
                type="submit"
                className="w-full py-2 mt-6 text-white bg-emerald-500 hover:bg-emerald-600 justify-center uppercase"
              >
                Submit
              </Button>
            </div>
          </div>
        </form>
      </div>
    </Modal>
  )
}
