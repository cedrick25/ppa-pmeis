import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import Form from '../../components/forms/AssociationActivities';
import ChevronRight from '../../components/partials/icons/ChevronRight';
import Link from 'next/link';

export default function CreateAssociationActivities() {
    return (
        <ProtectedRoute allowedRoles={['FIELD_OFFICER']}>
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
