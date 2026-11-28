// same rules as the Joi schema on the server
const validateGuide = (formData) => {
    if (formData.get("title").trim().length < 3) {
        return "Title must have at least 3 characters.";
    }

    if (!formData.get("category")) {
        return "Please choose a category.";
    }

    if (formData.get("description").trim().length < 10) {
        return "Description must have at least 10 characters.";
    }

    if (formData.get("best_time").trim().length < 2) {
        return "Best time must have at least 2 characters.";
    }

    return "";
};

export default validateGuide;
