import express from "express";
import { engine } from "express-handlebars";
import { db } from "./config/database.js";
import session from "express-session";
import flash from "express-flash";
import { isAuthenticated } from "./middleware/auth.js";
import upload from "./middleware/multer.js";
import { handleUploadErrors } from "./middleware/uploadErrorHandler.js";

import {
  getProjects,
  getProjectById,
  getEditProject,
  updateProject,
  deleteProject,
  createProject,
} from "./src/assets/scripts/project.js";
import { register, login } from "./src/assets/scripts/auth.js";

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//setup session
app.use(
  session({
    secret: "my-secret-key",
    resave: false,
    saveUninitialized: true,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24,
      httpOnly: true,
    },
  }),
);

//flash setup
app.use(flash());

//view setup engine
app.engine(
  "hbs",
  engine({
    extname: ".hbs",
    defaultLayout: "main",
    layoutsDir: "./src/views/layouts",
    partialsDir: "./src/views/partials",
  }),
);
//view untk setup engine
app.set("view engine", "hbs");
app.set("views", "./src/views");

//hbs.registerPartials("./src/views/partials");

//middleware
app.use("/assets", express.static("src/assets"));
app.use(express.static("public"));
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

app.get("/", (req, res) => {
  res.render("home", { title: "Home Page" });
});

app.get("/register", (req, res) => {
  res.render("register", { title: "Register Page" });
});

app.get("/login", (req, res) => {
  const flash = req.session.flash;
  delete req.session.flash;
  res.render("login", { title: "Login Page", flash });
});

app.get("/contact", (req, res) => {
  res.render("contact-page", { title: "Contact Page" });
});

// const projects = [
//   {
//     id: 1,
//     projectName: "Project 1",
//     startDate: "2023-01-01",
//     endDate: "2023-02-01",
//     description: "Lorem ipsum dolor sit amet, consectetur.",
//     technologies: "Node JS",
//   },
//   {
//     id: 2,
//     projectName: "Project 2",
//     startDate: "2023-01-01",
//     endDate: "2023-02-01",
//     description: "Lorem ipsum dolor sit amet, consectetur.",
//     technologies: "Node JS",
//   },
//   {
//     id: 3,
//     projectName: "Project 3",
//     startDate: "2023-01-01",
//     endDate: "2023-02-01",
//     description: "Lorem ipsum dolor sit amet, consectetur.",
//     technologies: "Node JS",
//   },
// ];

//Temporary data storage
let projects = [];
let projectId = 1;

// function getProjects() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve(projects);
//     }, 1000);
//   });
// }

app.get("/my-project", (req, res) => getProjects(req, res, db));
// app.get("/my-project", (req, res) => {
//   try {
//     //const data = await getProjects();

//     res.render("myproject", {
//       title: "Project Page",
//       project: projects,
//     });
//   } catch (error) {
//     console.error("Error : ", error);
//     res.status(500).send("Error Loading Project");
//   }
// });

app.get("/my-project/:id", async (req, res) => getProjectById(req, res, db));
app.get("/my-project/edit/:id", isAuthenticated, async (req, res) =>
  getEditProject(req, res, db),
);
// app.get("/my-project/:id", async (req, res) => {
//   try {
//     //mengambil id dari url params
//     const { id } = req.params;

//     //mengubah id menjadi angka agar dapat dibandingkan
//     const projectId = parseInt(id);

//     //find project by id
//     const project = projects.find((p) => p.id === projectId);

//     if (!project) {
//       return res.status(404).send("Project not found");
//     }

//     res.render("detail-project", { project });
//   } catch (error) {
//     console.error("Error : ", error);
//     res.status(500).send("Error Loading Project");
//   }
// });

// app.get("/my-project/edit/:id", async (req, res) => {
//   try {
//     //mengambil id dari url params
//     const { id } = req.params;

//     //mengubah id menjadi angka agar dapat dibandingkan
//     const projectId = parseInt(id);

//     //find project by id
//     const project = projects.find((p) => p.id === projectId);

//     if (!project) {
//       return res.status(404).send("Project not found");
//     }

//     res.render("edit-project", { project });
//   } catch (error) {
//     console.error("Error : ", error);
//     res.status(500).send("Error Loading Project");
//   }
// });

app.post(
  "/my-project/edit/:id",
  isAuthenticated,
  handleUploadErrors(upload.single("image")),
  async (req, res) => updateProject(req, res, db),
);
// app.post("/my-project/edit/:id", async (req, res) => {
//   try {
//     //mengambil id dari url params
//     const { id } = req.params;

//     //mengubah id menjadi angka agar dapat dibandingkan
//     const projectId = parseInt(id);

//     //replace ke data yang diinput
//     const { projectName, startDate, endDate, description, technologies } =
//       req.body;

//     //find project by id
//     const index = projects.findIndex((p) => p.id === projectId);

//     if (index === -1) {
//       return res.status(404).send("Project not found");
//     }

//     //update data
//     projects[index] = {
//       id: projectId,
//       projectName,
//       startDate,
//       endDate,
//       description,
//       technologies,
//     };

//     await new Promise((resolve) => setTimeout(resolve, 1000));
//     console.log("update data : ", projects[index]);

//     res.redirect(`/my-project/${projectId}`);
//   } catch (error) {
//     console.error("Error : ", error);
//     res.status(500).send("Error Editing Project");
//   }
// });

app.post("/my-project/delete/:id", isAuthenticated, async (req, res) =>
  deleteProject(req, res, db),
);
// app.post("/my-project/delete/:id", async (req, res) => {
//   try {
//     //mengambil id dari url params
//     const { id } = req.params;

//     //mengubah id menjadi angka agar dapat dibandingkan
//     const projectId = parseInt(id);

//     //find project by id
//     const project = projects.find((p) => p.id === projectId);

//     if (!project) {
//       return res.status(404).send("Project not found");
//     }

//     //melakukan filter untuk menghapus project
//     projects = projects.filter((p) => p.id !== projectId);
//     console.log(`jumlah data : ${projects.length}`);
//     await new Promise((resolve) => setTimeout(resolve, 1000));

//     res.redirect("/my-project");
//   } catch (error) {
//     console.error("Error : ", error);
//     res.status(500).send("Error Delete Project");
//   }
// });

app.post(
  "/my-project",
  isAuthenticated,
  handleUploadErrors(upload.single("image")),
  async (req, res) => createProject(req, res, db),
);
// app.post("/my-project", async (req, res) => {
//   try {
//     const { projectName, startDate, endDate, description, technologies } =
//       req.body;
//     //wajib diisi
//     if (
//       !projectName ||
//       !startDate ||
//       !endDate ||
//       !description ||
//       !technologies
//     ) {
//       return res.send("Isi semua kolom");
//     }
//     const newProject = {
//       id: projectId++,
//       projectName,
//       startDate,
//       endDate,
//       description,
//       technologies,
//     };

//     await new Promise((resolve) => setTimeout(resolve, 1000));
//     projects.push(newProject);
//     console.log("data baru : ", newProject);
//     res.redirect("/my-project");
//   } catch (error) {
//     console.error("Error : ", error);
//     console.error("Error Creating Project");
//   }
// });

app.post("/register", async (req, res) => register(req, res, db));

app.post("/login", async (req, res) => login(req, res, db));

app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.log(err);
      return res.redirect("/");
    }
    res.redirect("/login"); // setelah logout
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
