import ProtectedRoute from '../../components/layouts/ProtectedRoute';
import Form from '../../components/forms/SocialMarketing';
import ChevronRight from '../../components/partials/icons/ChevronRight';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function CreateInformationDissemination() {
    const router = useRouter();
    const { id } = router.query

    return (
        <ProtectedRoute allowedRoles={['FIELD_OFFICER']}>
            <div>
                <h1 className="page-title flex items-center">
                    <Link href="/information-dissemination">
                        <span className="link font-bold p-0 text-emerald-600">Information Dissemination</span>
                    </Link>
                    <ChevronRight className="h-6 w-6 mx-3" />
                    Update
                </h1>

                <Form type="INFORMATION_DISSEMINATION" id={id} />
            </div>
        </ProtectedRoute>
    );
}
