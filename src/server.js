import app from "./app.js";
import connectDB from "./config/database.js";

connectDB();

app.listen(3000, () => {
  console.log("Server is running on port 3000.. lets go babbyyy");
});
