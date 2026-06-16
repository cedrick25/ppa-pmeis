import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import Form from '../../components/forms/CBPersonnel';
import ChevronRight from '../../components/partials/icons/ChevronRight';
import Link from 'next/link';
import { USER_ACCESS } from '../../utils/access';

export default function CreateCBPersonnel() {
    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.CB_PERSONNEL.CREATE}>
            <div>
                <h1 className="page-title flex items-center">
                    <Link href="/cb-personnel">
                        <span className="link font-bold p-0 text-emerald-600">CAPABILITY BUILDING - PERSONNEL</span>
                    </Link>
                    <ChevronRight className="h-6 w-6 mx-3" />
                    Create
                </h1>

                <Form />
            </div>
        </ProtectedRoute>
    );
}
