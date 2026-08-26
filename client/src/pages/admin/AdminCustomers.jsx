import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import "../../assets/css/admin/AdminCustomers.css";

function AdminCustomers() {

    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCustomer, setSelectedCustomer] = useState(null);


    // ========================================
    // FETCH CUSTOMERS
    // ========================================

    useEffect(() => {

        fetch("http://localhost:5000/api/bookings/customers")
            .then((response) => {

                if (!response.ok) {
                    throw new Error("Failed to fetch customers");
                }

                return response.json();

            })
            .then((data) => {

                setCustomers(data);
                setLoading(false);

            })
            .catch((error) => {

                console.log("Customer fetch error:", error);

                setLoading(false);

            });

    }, []);


    // ========================================
    // VIEW CUSTOMER
    // ========================================

    const handleViewCustomer = (customer) => {

        setSelectedCustomer(customer);

    };


    // ========================================
    // CLOSE MODAL
    // ========================================

    const handleCloseModal = () => {

        setSelectedCustomer(null);

    };


    return (

        <AdminLayout
            title="Customers"
            subtitle="Manage all registered customers."
        >

            <div className="customers-box">

                <div className="customers-header">

                    <h2>All Customers</h2>

                    <span>
                        {customers.length} Customers
                    </span>

                </div>


                <div className="customers-table-wrapper">

                    {loading ? (

                        <p className="customers-loading">
                            Loading customers...
                        </p>

                    ) : customers.length === 0 ? (

                        <p className="customers-empty">
                            No customers found.
                        </p>

                    ) : (

                        <table>

                            <thead>

                                <tr>

                                    <th>Customer</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Events</th>
                                    <th>Status</th>
                                    <th>Action</th>

                                </tr>

                            </thead>


                            <tbody>

                                {customers.map((customer, index) => (

                                    <tr key={index}>

                                        <td>
                                            {customer.name}
                                        </td>

                                        <td>
                                            {customer.email}
                                        </td>

                                        <td>
                                            {customer.phone}
                                        </td>

                                        <td>
                                            {customer.events}
                                        </td>

                                        <td>

                                            <span
                                                className={
                                                    customer.status === "Active"
                                                        ? "customer-active"
                                                        : "customer-inactive"
                                                }
                                            >
                                                {customer.status}
                                            </span>

                                        </td>

                                        <td>

                                            <button
                                                className="view-customer-btn"
                                                onClick={() =>
                                                    handleViewCustomer(customer)
                                                }
                                            >
                                                View
                                            </button>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    )}

                </div>

            </div>


            {/* ========================================
                CUSTOMER VIEW MODAL
            ======================================== */}

            {selectedCustomer && (

                <div
                    className="customer-modal-overlay"
                    onClick={handleCloseModal}
                >

                    <div
                        className="customer-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* Header */}

                        <div className="customer-modal-header">

                            <div>

                                <h2>
                                    Customer Details
                                </h2>

                                <p>
                                    Customer information
                                </p>

                            </div>


                            <button
                                className="customer-modal-close"
                                onClick={handleCloseModal}
                            >
                                ×
                            </button>

                        </div>


                        {/* Body */}

                        <div className="customer-modal-body">

                            <div className="customer-detail-grid">


                                <div className="customer-detail">

                                    <span>
                                        Customer
                                    </span>

                                    <strong>
                                        {selectedCustomer.name}
                                    </strong>

                                </div>


                                <div className="customer-detail">

                                    <span>
                                        Email
                                    </span>

                                    <strong>
                                        {selectedCustomer.email}
                                    </strong>

                                </div>


                                <div className="customer-detail">

                                    <span>
                                        Phone
                                    </span>

                                    <strong>
                                        {selectedCustomer.phone}
                                    </strong>

                                </div>


                                <div className="customer-detail">

                                    <span>
                                        Total Events
                                    </span>

                                    <strong>
                                        {selectedCustomer.events}
                                    </strong>

                                </div>


                                <div className="customer-detail">

                                    <span>
                                        Status
                                    </span>

                                    <strong
                                        className={
                                            selectedCustomer.status === "Active"
                                                ? "customer-modal-active"
                                                : "customer-modal-inactive"
                                        }
                                    >
                                        {selectedCustomer.status}
                                    </strong>

                                </div>

                            </div>

                        </div>


                        {/* Footer */}

                        <div className="customer-modal-footer">

                            <button
                                className="customer-modal-close-btn"
                                onClick={handleCloseModal}
                            >
                                Close
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </AdminLayout>

    );

}

export default AdminCustomers;