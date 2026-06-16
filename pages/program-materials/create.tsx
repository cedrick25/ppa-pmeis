import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import Form from '../../components/forms/ProgramMaterials';
import ChevronRight from '../../components/partials/icons/ChevronRight';
import Link from 'next/link';
import { USER_ACCESS } from '../../utils/access';

export default function CreateProgramMaterials() {
    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.PROGRAMS_AND_MATERIALS.CREATE}>
            <div>
                <h1 className="page-title flex items-center">
                    <Link href="/program-materials">
                        <span className="link font-bold p-0 text-emerald-600">Program and Materials Development</span>
                    </Link>
                    <ChevronRight className="h-6 w-6 mx-3" />
                    Create
                </h1>

                <Form />
            </div>
        </ProtectedRoute>
    );
}
