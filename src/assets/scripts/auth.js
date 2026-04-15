import bcrypt from "bcrypt";

export async function register(req, res, db) {
  try {
    const { name, email, password } = req.body;

    //Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    console.log("BODY:", req.body);

    const query =
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *";
    const values = [name, email, hashedPassword];
    const result = await db.query(query, values);

    if (result.rows.length === 0) {
      return res.status(404).send("User not found");
    }

    req.flash("success", "Akun berhasil dibuat!");
    console.log("user created: ", result.rows[0]);
    res.redirect("/login");
  } catch (error) {
    req.flash("error", "Akun gagal dibuat!");
    console.error("Error creating user: ", error);
    res.send("Server error");
  }
}

export async function login(req, res, db) {
  try {
    const { email, password } = req.body;

    const query = "SELECT * FROM users WHERE email = $1";
    const result = await db.query(query, [email]);

    if (result.rows.length === 0) {
      req.flash("error", "Invalid Email or Password");
      return res.redirect("/login");
    }

    const user = result.rows[0];
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      req.flash("error", "Invalid Email or Password");
      return res.redirect("/login");
    }

    //buat session
    req.session.user = {
      id: user.id,
      name: user.name,
      email: user.email,
    };

    req.flash("success", "Akun berhasil login!");
    console.log("user login: ", result.rows[0]);
    res.redirect("/");
  } catch (error) {
    req.flash("error", "Akun gagal login!");
    console.error("Error creating user: ", error);
    res.send("Server error");
  }
}
