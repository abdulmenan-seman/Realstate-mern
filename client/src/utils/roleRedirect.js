/**
 * Returns the protected dashboard route path for a given user role.
 */
export function getDashboardPath(role) {
    switch (role) {
        case "admin":
            return "/admin/dashboard";
        case "owner":
            return "/owner/dashboard";
        case "customer":
        default:
            return "/customer/dashboard";
    }
}
