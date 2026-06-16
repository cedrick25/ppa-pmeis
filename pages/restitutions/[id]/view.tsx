import ProtectedRoute from '../../../components/layouts/ProtectedRoute';
import Form from '../../../components/forms/Restitution';
import ChevronRight from '../../../components/partials/icons/ChevronRight';
import Link from 'next/link';
import { USER_ACCESS } from '../../../utils/access';
import { useRouter } from 'next/router';

export default function ViewRestitution() {
    const router = useRouter();
    const { id } = router.query

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.RJ_RESTITUTIONS.CREATE}>
            <div>
                <h1 className="page-title flex items-center">
                    <Link href="/restitutions">
                        <span className="link font-bold p-0 text-emerald-600">Restitutions</span>
                    </Link>
                    <ChevronRight className="h-6 w-6 mx-3" />
                    View
                </h1>

                <Form id={id} viewOnly />
            </div>
        </ProtectedRoute>
    );
}
