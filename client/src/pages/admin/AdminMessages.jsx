import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import "../../assets/css/admin/AdminMessages.css";

function AdminMessages() {

    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Selected message for modal
    const [selectedMessage, setSelectedMessage] = useState(null);


    // Fetch messages from MongoDB
    useEffect(() => {

        fetch("http://localhost:5000/api/messages")
            .then((response) => {

                if (!response.ok) {
                    throw new Error("Failed to fetch messages");
                }

                return response.json();

            })
            .then((data) => {

                setMessages(data);
                setLoading(false);

            })
            .catch((error) => {

                console.log("Message fetch error:", error);

                setError("Unable to load messages.");

                setLoading(false);

            });

    }, []);


    // Open message modal
    const handleViewMessage = async (message) => {

    setSelectedMessage(message);

    // If message is New, mark it as Read
    if (message.status === "New") {

        try {

            const response = await fetch(
                `http://localhost:5000/api/messages/${message._id}/read`,
                {
                    method: "PUT"
                }
            );

            if (!response.ok) {
                throw new Error("Failed to update message status");
            }

            // Update status on the page immediately
            setMessages((prevMessages) =>
                prevMessages.map((item) =>
                    item._id === message._id
                        ? { ...item, status: "Read" }
                        : item
                )
            );

            // Also update selected message inside modal
            setSelectedMessage({
                ...message,
                status: "Read"
            });

        } catch (error) {

            console.log("Status update error:", error);

        }

    }

};


    // Close message modal
    const handleCloseModal = () => {

        setSelectedMessage(null);

    };


    return (

        <AdminLayout
            title="Messages"
            subtitle="View customer inquiries and messages."
        >

            <div className="messages-box">

                <div className="messages-header">

                    <h2>Customer Messages</h2>

                    <span>
                        {messages.length} Messages
                    </span>

                </div>


                {/* Loading */}

                {loading && (

                    <p
                        style={{
                            color: "#64748B",
                            fontSize: "17px",
                            padding: "30px 0"
                        }}
                    >
                        Loading messages...
                    </p>

                )}


                {/* Error */}

                {error && (

                    <p
                        style={{
                            color: "#ef4444",
                            fontSize: "17px",
                            padding: "30px 0"
                        }}
                    >
                        {error}
                    </p>

                )}


                {/* Messages Table */}

                {!loading && !error && (

                    <div className="messages-table-wrapper">

                        <table>

                            <thead>

                                <tr>

                                    <th>Customer</th>
                                    <th>Email</th>
                                    <th>Subject</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Action</th>

                                </tr>

                            </thead>


                            <tbody>

                                {messages.length > 0 ? (

                                    messages.map((message) => (

                                        <tr key={message._id}>

                                            <td>
                                                {message.name}
                                            </td>

                                            <td>
                                                {message.email}
                                            </td>

                                            <td>
                                                {message.subject}
                                            </td>

                                            <td>

                                                {new Date(
                                                    message.createdAt
                                                ).toLocaleDateString(
                                                    "en-GB",
                                                    {
                                                        day: "2-digit",
                                                        month: "short",
                                                        year: "numeric"
                                                    }
                                                )}

                                            </td>

                                            <td>

                                                <span
                                                    className={
                                                        message.status === "New"
                                                            ? "message-new"
                                                            : "message-read"
                                                    }
                                                >
                                                    {message.status}
                                                </span>

                                            </td>

                                            <td>

                                                <button
                                                    className="view-message-btn"
                                                    onClick={() =>
                                                        handleViewMessage(message)
                                                    }
                                                >
                                                    View
                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="6"
                                            style={{
                                                textAlign: "center",
                                                padding: "40px",
                                                color: "#64748B"
                                            }}
                                        >
                                            No messages found.
                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>


            {/* =========================================
                MESSAGE VIEW MODAL
            ========================================= */}

            {selectedMessage && (

                <div
                    className="message-modal-overlay"
                    onClick={handleCloseModal}
                >

                    <div
                        className="message-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="message-modal-header">

                            <div>

                                <h2>
                                    Message Details
                                </h2>

                                <p>
                                    Customer inquiry
                                </p>

                            </div>

                            <button
                                className="message-modal-close"
                                onClick={handleCloseModal}
                            >
                                ×
                            </button>

                        </div>


                        <div className="message-modal-body">

                            <div className="message-detail">

                                <span>Customer</span>

                                <strong>
                                    {selectedMessage.name}
                                </strong>

                            </div>


                            <div className="message-detail">

                                <span>Email</span>

                                <strong>
                                    {selectedMessage.email}
                                </strong>

                            </div>


                            <div className="message-detail">

                                <span>Subject</span>

                                <strong>
                                    {selectedMessage.subject}
                                </strong>

                            </div>


                            <div className="message-detail">

                                <span>Message</span>

                                <p>
                                    {selectedMessage.message}
                                </p>

                            </div>

                        </div>


                        <div className="message-modal-footer">

                            <button
                                className="message-modal-close-btn"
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

export default AdminMessages;