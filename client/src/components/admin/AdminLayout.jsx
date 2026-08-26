import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";

import "../../assets/css/admin/AdminLayout.css";

function AdminLayout({
    children,
    title,
    subtitle
}) {

    return (

        <div className="admin-layout">

            <AdminSidebar />


            <main className="admin-main">

                <AdminHeader
                    title={title}
                    subtitle={subtitle}
                />

                {children}

            </main>

        </div>

    );
}

export default AdminLayout;