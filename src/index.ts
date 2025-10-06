import express from "express";
import cors from "cors";
import usersRoutes from "./routes/users";
import postsRoutes from "./routes/posts";
import commentsRoutes from "./routes/comments";
import { swaggerDocs } from "./swagger";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/users", usersRoutes);
app.use("/posts", postsRoutes);
app.use("/comments", commentsRoutes);

swaggerDocs(app);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
