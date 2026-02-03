export function validateAssignment(req, res, next) {
    const { title, content, category, email } = req.body;
  
    // ตรวจข้อมูลครบไหม
    if (!title || !content || !category || !email) {
      return res.status(400).json({
        message: "Missing required fields",
      });
    }
  
    // ตรวจ email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid email format",
      });
    }
  
    // ตรวจ category
    const allowedCategories = ["Math", "English", "Biology"];
    if (!allowedCategories.includes(category)) {
      return res.status(400).json({
        message: "Category must be Math, English or Biology",
      });
    }
  
    // ตรวจความยาว content
    if (content.length < 500 || content.length > 1000) {
      return res.status(400).json({
        message: "Content length must be between 500 and 1000 characters",
      });
    }
  
    // ผ่าน validation
    next();
  }
  