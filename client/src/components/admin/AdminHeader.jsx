import "../../assets/css/admin/AdminHeader.css";

function AdminHeader({ title, subtitle }) {

    return (

        <div className="admin-header">

            <div>

                <h1>{title}</h1>

                <p>{subtitle}</p>

            </div>


            <div className="admin-profile">
                Admin
            </div>

        </div>

    );
}

export default AdminHeader;