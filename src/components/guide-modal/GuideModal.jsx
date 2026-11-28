import "./GuideModal.css";
import { useState } from "react";
import EditGuideForm from "../edit-guide-form/EditGuideForm";

const GuideModal = ({ guide, imageUrl, onClose, onGuideUpdated }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [statusMessage, setStatusMessage] = useState("");

    if (!guide) {
        return null;
    }

    const startEditing = () => {
        setStatusMessage("");
        setIsEditing(true);
    };

    const saveGuide = (updatedGuide) => {
        onGuideUpdated(updatedGuide);
        setIsEditing(false);
        setStatusMessage("Guide updated successfully!");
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

                <img src={imageUrl} alt={guide.title} />

                {isEditing ? (
                    <EditGuideForm
                        guide={guide}
                        onSave={saveGuide}
                        onCancel={() => setIsEditing(false)}
                    />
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
