import ProtectedRoute from '../../../components/layouts/ProtectedRoute';
import Form from '../../../components/forms/SocialMarketing';
import ChevronRight from '../../../components/partials/icons/ChevronRight';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { USER_ACCESS } from '../../../utils/access';

export default function ViewMeetingsParticipations() {
    const router = useRouter();
    const { id } = router.query

    return (
        <ProtectedRoute allowedRoles={USER_ACCESS.MEETINGS_PARTICIPATIONS.UPDATE}>
            <div>
                <h1 className="page-title flex items-center">
                    <Link href="/meetings-participations">
                        <span className="link font-bold p-0 text-emerald-600">Meetings / Participations</span>
                    </Link>
                    <ChevronRight className="h-6 w-6 mx-3" />
                    View
                </h1>

                <Form type="MEETINGS_PARTICIPATIONS" id={id} viewOnly />
            </div>
        </ProtectedRoute>
    );
}
