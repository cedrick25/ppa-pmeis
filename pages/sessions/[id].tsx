import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import cn from 'classnames';
import Button from '../../components/partials/Button';

export default function EditSession(props) {

    const onFormSubmit = () => void 0;

    return (
        // <ProtectedRoute allowedRoles={['FIELD_OFFICER', 'REGIONAL_DIRECTOR', 'NATIONAL_DIRECTOR']}>
        <ProtectedRoute allowedRoles={['FIELD_OFFICER']}>
            <div>
                <h1 className="page-title">Edit Session</h1>

                <form action="" onSubmit={onFormSubmit}>
                    <div className="w-full md:w-9/12 lg:w-7/12 flex flex-col text-sm">
                        <div className="md:flex md:space-x-5">
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">Quarter</label>
                                <select name="" id="" className="form-input">
                                    <option value="2022">Q1 - 2022</option>
                                    <option value="2021">Q4 - 2021</option>
                                </select>
                                {/* <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p> */}
                            </div>
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">Phase</label>
                                <select name="" id="" className="form-input">
                                    <option value="2022">IV</option>
                                </select>
                                {/* <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p> */}
                            </div>
                        </div>
                        <div className="md:flex md:space-x-5">
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">Session / Activity Title</label>
                                <select name="" id="" className="form-input">
                                    <option value="2022">Lecture on National Women's Month</option>
                                    <option value="2021">Q4 - 2021</option>
                                </select>
                                {/* <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p> */}
                            </div>
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">Treatment Category</label>
                                <select name="" id="" className="form-input">
                                    <option value="2022">RA - RBM</option>
                                    <option value="2021">Q4 - 2021</option>
                                </select>
                                {/* <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p> */}
                            </div>
                        </div>
                        <div className="md:flex md:space-x-5">
                            <div className="w-full flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">Venue</label>
                                <select name="" id="" className="form-input">
                                    <option value="2022">Gabaldon Hall, Santa Rosa Elementary School, Sta. Rosa City</option>
                                    <option value="2021">Q4 - 2021</option>
                                </select>
                                {/* <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p> */}
                            </div>
                        </div>
                        <div className="md:flex md:space-x-5">
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">Date</label>
                                <input type="date" className="form-input"/>
                                {/* <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p> */}
                            </div>
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">Period</label>
                                <select name="" id="" className="form-input">
                                    <option value="2022">AM</option>
                                    <option value="2021">Q4 - 2021</option>
                                </select>
                                {/* <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p> */}
                            </div>
                        </div>
                        <div className="md:flex md:space-x-5">
                            <div className="w-full flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">Remarks</label>
                                <textarea type="text"
                                    name="first_name"
                                    className={cn('form-input', {
                                        // 'border-red-400 outline-none shadow-none': errors.firstName
                                    })}
                                    // {...bindFirstName}
                                    placeholder="..."
                                    autoComplete="off"
                                    autoCapitalize="off"
                                    required
                                ></textarea>
                                {/* <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p> */}
                            </div>
                        </div>

                        <div className="md:flex md:space-x-5 justify-end">
                            <div className="w-full md:w-4/12 lg:w-3/12">
                                <Button 
                                    type="submit" 
                                    className="w-full py-2 mt-6 text-white bg-emerald-500 hover:bg-emerald-600 justify-center" 
                                    onClick={() => setMessage('')}
                                >
                                    Update
                                </Button>
                            </div>
                        </div>
                    </div>
                </form>
            </div >
        </ProtectedRoute>
    );
}

// export const getServerSideProps: GetServerSideProps = async (context) => {
//     const session  = await getSession(context);
//     const quarters = await axios.get(`${process.env.NEXT_PUBLIC_SERVICE_URL}/api/tc/quarter/list`, {
//         headers: {
//             Authorization: 'Bearer ' + session.accessToken,
//         }
//     });

//     return {
//         props: { quarters: quarters.data }
//     }
// }
