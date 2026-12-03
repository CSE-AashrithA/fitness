import "../guide-form/GuideForm.css";
import "./EditGuideForm.css";
import { useState } from "react";
import validateGuide from "../guide-form/validateGuide";

const EditGuideForm = ({ guide, onSave, onCancel, onImageChange }) => {
    const [message, setMessage] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    const showImagePreview = (event) => {
        const file = event.target.files[0];

        if (file) {
            onImageChange(URL.createObjectURL(file));
        } else {
            onImageChange("");
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const formData = new FormData(event.target);
        const validationMessage = validateGuide(formData);

        if (validationMessage) {
            setMessage(validationMessage);
            return;
        }

        setIsSaving(true);
        setMessage("Saving your changes...");

        try {
            const response = await fetch(
                `https://fitguide-server-1.onrender.com/api/fitness/${guide._id}`,
                {
                    method: "PUT",
                    body: formData
                }
            );

            if (response.status !== 200) {
                const errorMessage = await response.text();
                setMessage(errorMessage || "Unable to update this guide.");
                setIsSaving(false);
                return;
            }

            const updatedGuide = await response.json();
            onSave(updatedGuide);
        } catch {
            setMessage("Unable to connect to the server. Please try again.");
            setIsSaving(false);
        }
    };

    return (
        <form className="guide-form edit-guide-form" onSubmit={handleSubmit}>
            <h2>Edit guide</h2>

            <label htmlFor="edit-title">Guide title</label>
            <input
                id="edit-title"
                name="title"
                type="text"
                defaultValue={guide.title}
                required
            />

            <label htmlFor="edit-category">Category</label>
            <select
                id="edit-category"
                name="category"
                defaultValue={guide.category}
                required
            >
                <option value="">Choose a category</option>
                <option value="Nutrition">Nutrition</option>
                <option value="Meals">Meals</option>
                <option value="Hydration">Hydration</option>
                <option value="Recovery">Recovery</option>
            </select>

            <label htmlFor="edit-description">Description</label>
            <textarea
                id="edit-description"
                name="description"
                defaultValue={guide.description}
                required
            ></textarea>

            <label htmlFor="edit-best-time">Best time</label>
            <input
                id="edit-best-time"
                name="best_time"
                type="text"
                defaultValue={guide.best_time}
                required
            />

            <label htmlFor="edit-image">New image (optional)</label>
            <input
                id="edit-image"
                name="image"
                type="file"
                accept="image/*"
                onChange={showImagePreview}
            />

            <div className="edit-guide-buttons">
                <button type="submit" disabled={isSaving}>
                    {isSaving ? "Saving..." : "Save Changes"}
                </button>

                <button
                    className="edit-cancel-button"
                    type="button"
                    onClick={onCancel}
                    disabled={isSaving}
                >
                    Cancel
                </button>
            </div>

            {message && <p className="guide-form-message">{message}</p>}
        </form>
    );
};

export default EditGuideForm;
