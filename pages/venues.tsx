import ProtectedRoute from '../components/layouts/ProtectedRoute'

export default function Venues() {
    return (
        <ProtectedRoute allowedRoles={['NATIONAL_DIRECTOR']}>
            Venues
        </ProtectedRoute>
    )
}