import express from "express";

import mongoose from "mongoose";

import cors from "cors";

import dotenv from "dotenv";

import path from "path";

import { fileURLToPath }
from "url";

import authRoutes
from "./routes/authRoutes.js";

import adminRoutes
from "./routes/adminRoutes.js";

import astrologerRoutes
from "./routes/astrologerRoutes.js";

dotenv.config();

const app = express();


// __dirname FIX FOR ES MODULES

const __filename =
  fileURLToPath(
    import.meta.url
  );

const __dirname =
  path.dirname(
    __filename
  );


// MIDDLEWARE

app.use(cors());

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);


// IMAGE FOLDER ACCESS

app.use(
  "/uploads",
  express.static(
    path.join(
      __dirname,
      "uploads"
    )
  )
);


// ROUTES

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/admin",
  adminRoutes
);

app.use(
  "/api/astrologer",
  astrologerRoutes
);


// DATABASE CONNECTION

mongoose
  .connect(
    process.env.MONGO_URI
  )

  .then(() => {

    console.log(
      "MongoDB Connected"
    );

  })

  .catch((error) => {

    console.log(error);

  });


// SERVER

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});