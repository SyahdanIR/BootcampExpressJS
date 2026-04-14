export async function getProjects(req, res, db) {
  const query = "SELECT * FROM projects ORDER BY id ASC";
  const result = await db.query(query);

  console.log(result.rows);

  const flash = req.session.flash;
  delete req.session.flash;

  res.render("myproject", {
    project: result.rows,
    title: "My Project",
    flash
  });
}

export async function getProjectById(req, res, db) {
  try {
    const { id } = req.params;

    const query = "SELECT * FROM projects WHERE id = $1";
    const result = await db.query(query, [id]);

    if (result.rows.length === 0) {
      return res.status(404).send("Project not found");
    }
    res.render("detail-project", {
      project: result.rows[0],
    });
  } catch (error) {
    console.error("Error fetching project: ", error);
    res.send("Server error");
  }
}

export async function createProject(req, res, db) {
  try {
    const { title, description } = req.body;
    const userId = 1;

    const query =
      "INSERT INTO projects (title, description, user_id) VALUES ($1, $2, $3) RETURNING *";
    const values = [title, description, userId];
    const result = await db.query(query, values);

    //flash message
    req.session.flash = {
      type: "success",
      message: "Project berhasil dibuat!"
    };

    console.log("project created: ", result.rows[0]);
    res.redirect("/my-project");

  } catch (error) {
    req.session.flash = {
      type: "danger",
      message: "Project gagal dibuat!"
    };
    console.error("Error creating project: ", error);
    res.send("Server error");
  }
}

export async function getEditProject(req, res, db) {
  try {
    const { id } = req.params;
    const projectId = parseInt(id);

    const query = "SELECT * FROM projects WHERE id = $1";
    const result = await db.query(query, [projectId]);

    if (result.rows.length === 0) {
      return res.status(404).send("Project not found");
    }

    res.render("edit-project", {
      project: result.rows[0],
    });
  } catch (error) {
    console.error("Error fetching project: ", error);
    res.send("Server error");
  }
}

export async function updateProject(req, res, db) {
  try {
    const { id } = req.params;
    const projectId = parseInt(id);
    const { title, description } = req.body;

    const query =
      "UPDATE projects SET title = $1, description = $2 WHERE id = $3 RETURNING *";
    const values = [title, description, projectId];
    const result = await db.query(query, values);

    if (result.rows.length === 0) {
      return res.status(404).send("Project not found");
    }

    req.session.flash = {
      type: "success",
      message: "Project berhasil diedit!"
    };
    console.log("project updated: ", result.rows[0]);

    res.redirect("/my-project");
  } catch (error) {
    req.session.flash = {
      type: "danger",
      message: "Project gagal diedit!"
    };
    console.error("Error updating project: ", error);
    res.send("Server error");
  }
}

export async function deleteProject(req, res, db) {
  try {
    const { id } = req.params;
    const projectId = parseInt(id);

    const query = "DELETE FROM projects WHERE id = $1 RETURNING *";
    const result = await db.query(query, [projectId]);

    if (result.rows.length === 0) {
      return res.status(404).send("Project not found");
    }

    req.session.flash = {
      type: "success",
      message: "Project berhasil dihapus!"
    };
    console.log("project deleted: ", result.rows[0]);

    res.redirect("/my-project");
  } catch (error) {
    req.session.flash = {
      type: "danger",
      message: "Project gagal dihapus!"
    };
    console.error("Error deleting project: ", error);
    res.send("Server error");
  }
}
