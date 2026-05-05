import express from "express";
import bodyParser from "body-parser"; 
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: true }));

const posts = [];

app.get("/", (req, res) => {
    res.render("index.ejs", {
        title: "The Blog Post"
    });
});

app.get("/sobre", (req, res) => {
    res.render("sobre.ejs", {
        title: "The Blog Post"
    });
});

app.get("/posts", (req, res) => {
    res.render('posts.ejs', { title: 'Posts', posts });
});

app.get("/posts/:id", (req, res) => {
    const post = posts.find(p => p.id === Number(req.params.id));
    res.render('post.ejs', { title: post.title, post });
});

app.post("/posts", (req, res) => {
    const post = {
        id: Date.now(),
        title: req.body.title,
        conteudo: req.body.conteudo.replace(/\n/g, '<br>')
    };
    posts.push(post);
    res.redirect("/posts");
});

app.get("/posts/:id/edit", (req, res) => {
    const post = posts.find(p => p.id === Number(req.params.id));
    res.render('edit.ejs', { title: 'Editar Post', post });
});

app.post("/posts/:id/edit", (req, res) => {
    const post = posts.find(p => p.id === Number(req.params.id));
    post.title = req.body.title;
    post.conteudo = req.body.conteudo.replace(/\n/g, '<br>');
    res.redirect(`/posts/${post.id}`);
});

app.post("/posts/:id/delete", (req, res) => {
    const index = posts.findIndex(p => p.id === Number(req.params.id));
    posts.splice(index, 1);
    res.redirect("/posts");
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});