import ProtectedRoute from '../../../components/layouts/ProtectedRoute';
import Form from '../../../components/forms/JailDecongestion';
import ChevronRight from '../../../components/partials/icons/ChevronRight';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { USER_ACCESS } from '../../../utils/access';

export default function ViewJailDecongestion() {
    const router = useRouter();
    const { id } = router.query

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.JAIL_DECONGESTION_SERVICES.VIEW}>
            <div>
                <h1 className="page-title flex items-center">
                    <Link href="/jail-decongestion">
                        <span className="link font-bold p-0 text-emerald-600">Jail Decongestion Services / Activities</span>
                    </Link>
                    <ChevronRight className="h-6 w-6 mx-3" />
                    View
                </h1>

                <Form id={id} viewOnly />
            </div>
        </ProtectedRoute>
    );
}
