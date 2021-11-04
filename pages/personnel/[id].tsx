import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import cn from 'classnames';
import Button from '../../components/partials/Button';

export default function Quarters(props) {

    const onFormSubmit = () => void 0;

    return (
        // <ProtectedRoute allowedRoles={['FIELD_OFFICER', 'REGIONAL_DIRECTOR', 'NATIONAL_DIRECTOR']}>
        <ProtectedRoute allowedRoles={['FIELD_OFFICER']}>
            <div>
                <h1 className="page-title">Edit Personnel</h1>

                <form action="" onSubmit={onFormSubmit}>
                    <div className="w-full md:w-9/12 lg:w-7/12 flex flex-col text-sm">
                        <div className="md:flex md:space-x-5">
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">First Name</label>
                                <input type="text"
                                    name="first_name"
                                    className={cn('form-input', {
                                        // 'border-red-400 outline-none shadow-none': errors.firstName
                                    })}
                                    // {...bindFirstName}
                                    placeholder=""
                                    autoComplete="off"
                                    autoCapitalize="off"
                                    required
                                />
                                {/* <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p> */}
                            </div>
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">Last Name</label>
                                <input type="text"
                                    name="first_name"
                                    className={cn('form-input', {
                                        // 'border-red-400 outline-none shadow-none': errors.firstName
                                    })}
                                    // {...bindFirstName}
                                    placeholder=""
                                    autoComplete="off"
                                    autoCapitalize="off"
                                    required
                                />
                                {/* <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p> */}
                            </div>
                        </div>
                        <div className="md:flex md:space-x-5">
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">Middle Name</label>
                                <input type="text"
                                    name="first_name"
                                    className={cn('form-input', {
                                        // 'border-red-400 outline-none shadow-none': errors.firstName
                                    })}
                                    // {...bindFirstName}
                                    placeholder=""
                                    autoComplete="off"
                                    autoCapitalize="off"
                                    required
                                />
                                {/* <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p> */}
                            </div>
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">Suffix</label>
                                <input type="text"
                                    name="first_name"
                                    className={cn('form-input', {
                                        // 'border-red-400 outline-none shadow-none': errors.firstName
                                    })}
                                    // {...bindFirstName}
                                    placeholder=""
                                    autoComplete="off"
                                    autoCapitalize="off"
                                    required
                                />
                                {/* <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p> */}
                            </div>
                        </div>
                        <div className="md:flex md:space-x-5">
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">Date of Birth</label>
                                <input type="date" className="form-input"/>
                                {/* <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p> */}
                            </div>
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">Gender</label>
                                <select name="" id="" className="form-input">
                                    <option value="2022">Male</option>
                                    <option value="2021">Female</option>
                                </select>
                                {/* <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p> */}
                            </div>
                        </div>
                        <div className="md:flex md:space-x-5">
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">Region</label>
                                <select name="" id="" className="form-input">
                                    <option value="2022">NCR</option>
                                    <option value="2021">Female</option>
                                </select>
                                {/* <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p> */}
                            </div>
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">Field Office</label>
                                <select name="" id="" className="form-input">
                                    <option value="2022">Field Office I</option>
                                    <option value="2021">Female</option>
                                </select>
                                {/* <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p> */}
                            </div>
                        </div>
                        <div className="md:flex md:space-x-5">
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">User Type</label>
                                <select name="" id="" className="form-input">
                                    <option value="2022">Field Director</option>
                                    <option value="2021">Female</option>
                                </select>
                                {/* <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p> */}
                            </div>
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">Position</label>
                                <select name="" id="" className="form-input">
                                    <option value="2022">Parole Probation Officer II</option>
                                    <option value="2021">Female</option>
                                </select>
                                {/* <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p> */}
                            </div>
                        </div>
                        <div className="md:flex md:space-x-5">
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">Senior Citizen</label>
                                <select name="" id="" className="form-input">
                                    <option value="2022">No</option>
                                    <option value="2021">Female</option>
                                </select>
                                {/* <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p> */}
                            </div>
                            <div className="w-full md:w-1/2 flex flex-col space-y-2 mt-3">
                                <label htmlFor="first_name" className="font-semibold text-gray-500">PWD</label>
                                <select name="" id="" className="form-input">
                                    <option value="2022">No</option>
                                    <option value="2021">Female</option>
                                </select>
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
