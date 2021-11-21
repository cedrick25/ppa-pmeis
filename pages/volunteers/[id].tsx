import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import Form from '../../components/forms/Volunteer';
import ChevronRight from '../../components/partials/icons/ChevronRight';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function UpdateVolunteer() {
    const router = useRouter();
    const { id } = router.query
    
    return (
        <ProtectedRoute allowedRoles={['FIELD_OFFICER', 'REGIONAL_DIRECTOR']}>
            <div>
                <h1 className="page-title flex items-center">
                    <Link href="/volunteers">
                        <span className="link font-bold p-0 text-emerald-600">Volunteers</span>
                    </Link>
                    <ChevronRight className="h-6 w-6 mx-3" />
                    Update
                </h1>

                <Form id={id} />
            </div>
        </ProtectedRoute>
    );
}
