import ProtectedRoute from '../../../components/layouts/ProtectedRoute';
import Form from '../../../components/forms/ProcessesConducted';
import ChevronRight from '../../../components/partials/icons/ChevronRight';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { USER_ACCESS } from '../../../utils/access';

export default function ViewProcessesConducted() {
    const router = useRouter();
    const { id } = router.query

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.RJ_PROCESS_CONDUCTED.VIEW}>
            <div>
                <h1 className="page-title flex items-center">
                    <Link href="/processes-conducted">
                        <span className="link font-bold p-0 text-emerald-600">Processes Conducted</span>
                    </Link>
                    <ChevronRight className="h-6 w-6 mx-3" />
                    View
                </h1>

                <Form id={id} viewOnly />
            </div>
        </ProtectedRoute>
    );
}
