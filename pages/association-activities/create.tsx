import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import Form from '../../components/forms/AssociationActivities';
import ChevronRight from '../../components/partials/icons/ChevronRight';
import Link from 'next/link';
import { USER_ACCESS } from '../../utils/access';

export default function CreateAssociationActivities() {
    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.ASSOCIATION_ACTIVITIES.CREATE}>
            <div>
                <h1 className="page-title flex items-center">
                    <Link href="/association-activities">
                        <span className="link font-bold p-0 text-emerald-600">Association Activities</span>
                    </Link>
                    <ChevronRight className="h-6 w-6 mx-3" />
                    Create
                </h1>

                <Form />
            </div>
        </ProtectedRoute>
    );
}
