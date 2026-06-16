import ProtectedRoute from '../components/layouts/ProtectedRoute';
import Block from '../components/partials/placeholders/Block';

export default function Dashboard() {
    return (
        <ProtectedRoute>
            <h1 className="page-title mb-10">Dashboard</h1>
            <Block>Welcome to <strong>PMEIS</strong>!</Block>
        </ProtectedRoute>
    )
}