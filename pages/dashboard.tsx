import ProtectedRoute from '../components/layouts/ProtectedRoute'

export default function Dashboard() {
    return (
        <ProtectedRoute>
            Dashboard
        </ProtectedRoute>
    )
}