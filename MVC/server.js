const express = require("express");
const app = express();
const port = 3000;
const router = require("./route");
const cookieParser = require("cookie-parser");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/image", express.static("uploads"));

app.use("/", router);
app.get("/", (req, res) => res.send("Hello World!"));
app.listen(port, () => console.log(`Example app listening on port ${port}!`));

//2nd page
