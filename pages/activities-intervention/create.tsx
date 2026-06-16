import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import Form from '../../components/forms/ActivitiesIntervention';
import ChevronRight from '../../components/partials/icons/ChevronRight';
import Link from 'next/link';
import { USER_ACCESS } from '../../utils/access';

export default function CreateActivitiesIntervention() {
    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.RJ_ACTIVITIES.CREATE}>
            <div>
                <h1 className="page-title flex items-center">
                    <Link href="/activities-intervention">
                        <span className="link font-bold p-0 text-emerald-600">Activities / Intervention</span>
                    </Link>
                    <ChevronRight className="h-6 w-6 mx-3" />
                    Create
                </h1>

                <Form />
            </div>
        </ProtectedRoute>
    );
}
