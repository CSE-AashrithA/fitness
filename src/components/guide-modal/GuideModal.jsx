import "./GuideModal.css";
import { useState } from "react";
import EditGuideForm from "../edit-guide-form/EditGuideForm";

const GuideModal = ({ guide, imageUrl, onClose, onGuideUpdated, onGuideDeleted }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [previewImage, setPreviewImage] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [statusMessage, setStatusMessage] = useState("");
    const [deleteMessage, setDeleteMessage] = useState("");

    if (!guide) {
        return null;
    }

    const startEditing = () => {
        setStatusMessage("");
        setIsEditing(true);
    };

    const saveGuide = (updatedGuide) => {
        onGuideUpdated(updatedGuide);
        setPreviewImage("");
        setIsEditing(false);
        setStatusMessage("Guide updated successfully!");
    };

    const cancelEditing = () => {
        setPreviewImage("");
        setIsEditing(false);
    };

    const startDeleting = () => {
        setStatusMessage("");
        setDeleteMessage("");
        setIsDeleting(true);
    };

    const deleteGuide = async () => {
        setDeleteMessage("Deleting guide...");

        try {
            const response = await fetch(
                `https://fitguide-server-1.onrender.com/api/fitness/${guide._id}`,
                {
                    method: "DELETE"
                }
            );

            if (response.status !== 200) {
                const errorMessage = await response.text();
                setDeleteMessage(errorMessage || "Unable to delete this guide.");
                return;
            }

            onGuideDeleted(guide);
        } catch {
            setDeleteMessage("Unable to connect to the server. Please try again.");
        }
    };

    return (
        <div className="guide-modal-overlay" onClick={onClose}>
            <article
                className="guide-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="guide-modal-title"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    className="guide-modal-close"
                    type="button"
                    onClick={onClose}
                    aria-label="Close guide details"
                >
                    ×
                </button>

                <img src={previewImage || imageUrl} alt={guide.title} />

                {isEditing ? (
                    <EditGuideForm
                        guide={guide}
                        onSave={saveGuide}
                        onCancel={cancelEditing}
                        onImageChange={setPreviewImage}
                    />
                ) : isDeleting ? (
                    <div className="guide-modal-content guide-delete-confirm">
                        <h2>Delete this guide?</h2>
                        <p>
                            Are you sure you want to delete <strong>{guide.title}</strong>?
                            This cannot be undone.
                        </p>

                        <div className="guide-modal-actions">
                            <button
                                className="guide-delete-button"
                                type="button"
                                onClick={deleteGuide}
                            >
                                Yes, Delete
                            </button>

                            <button
                                className="guide-keep-button"
                                type="button"
                                onClick={() => setIsDeleting(false)}
                            >
                                Keep Guide
                            </button>
                        </div>

                        {deleteMessage && (
                            <p className="guide-delete-message">{deleteMessage}</p>
                        )}
                    </div>
                ) : (
                    <div className="guide-modal-content">
                        <p className="guide-modal-category">{guide.category}</p>
                        <h2 id="guide-modal-title">{guide.title}</h2>
                        <p>{guide.description}</p>

                        <div className="guide-modal-time">
                            <span>BEST TIME</span>
                            <strong>{guide.best_time}</strong>
                        </div>

                        <div className="guide-modal-actions">
                            <button
                                className="guide-edit-button"
                                type="button"
                                onClick={startEditing}
                            >
                                Edit Guide
                            </button>

                            <button
                                className="guide-delete-button"
                                type="button"
                                onClick={startDeleting}
                            >
                                Delete Guide
                            </button>
                        </div>

                        {statusMessage && (
                            <p className="guide-modal-status">{statusMessage}</p>
                        )}
                    </div>
                )}
            </article>
        </div>
    );
};

export default GuideModal;
