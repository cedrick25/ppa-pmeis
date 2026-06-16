import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import Form from '../../components/forms/SessionActivity';
import ChevronRight from '../../components/partials/icons/ChevronRight';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { USER_ACCESS } from '../../utils/access';

export default function UpdateSessionActivity() {
    const router = useRouter();
    const { id } = router.query

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.SESSION_ACTIVITY_TITLES}>
            <div>
                <h1 className="page-title flex items-center">
                    <Link href="/session-activity-titles">
                        <span className="link font-bold p-0 text-emerald-600">Session Activity Titles</span>
                    </Link>
                    <ChevronRight className="h-6 w-6 mx-3" />
                    Update
                </h1>

                <Form id={id} />
            </div>
        </ProtectedRoute>
    );
}
