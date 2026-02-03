export const validateCreateAssignmentData = (req, res, next) => {
  const { title, content, category, email } = req.body;
  const categoryList = ["Math", "English", "Biology"];
  const hasCategoryList = categoryList.includes(req.body.category);
  const emailCheck = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValidContentLength = (content, min, max) => {
    if (typeof content !== "string") return false;

    const normalized = content.replace(/\s+/g, " ").trim();
    return normalized.length >= min && normalized.length <= max;
  };

  if (!title) {
    return res.status(400).json({ message: "Please fill in the title" });
  }

  if (!content) {
    return res.status(400).json({ message: "Please fill in the content" });
  } else if (!isValidContentLength(req.body.content, 500, 1000)) {
    return res.status(400).json({
      message: "Content must be 500–1000 characters long",
    });
  }

  if (!category) {
    return res.status(400).json({ message: "Please fill in the category" });
  } else if (!hasCategoryList) {
    return res.status(400).json({
      message: "Invalid category. Allowed values are Math, English, Biology.",
    });
  }

  if (!email) {
    return res.status(400).json({ message: "Please fill in the email" });
  } else if (!emailCheck.test(req.body.email)) {
    return res.status(400).json({
      message: "Please enter valid email",
    });
  }

  next();
};
