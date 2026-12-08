
require("dotenv").config();

const express = require("express");
const path = require("path");
const { createClient } = require("@supabase/supabase-js");

const app = express();
const PORT = process.env.PORT || 3000;

app.disable("x-powered-by");

app.use(express.json({ limit: "16kb" }));

app.use(express.static(path.join(__dirname, "public")));


/* SUPABASE CONNECTION */

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
);


/* 1. SUBMIT FREE WISH */

app.post("/api/submit-wish", async (req, res) => {

    try {

        const { firstName, lastName, state, wish } = req.body || {};

        const fields = [firstName, lastName, state, wish];
        const limits = [60, 60, 80, 1000];

        if (fields.some((value, i) =>
            typeof value !== "string" ||
            !value.trim() ||
            value.length > limits[i]
        )) {

            return res.status(400).json({
                success: false,
                message: "Please enter valid details."
            });

        }


        /* SAVE PRIVATE WISH TO SUPABASE */

        const { error } = await supabase
            .from("wishes")
            .insert({

                first_name: firstName.trim(),

                last_name: lastName.trim(),

                state: state.trim(),

                wish: wish.trim()

            });

        if (error) {

            console.error("Database save failed:", error.code);

            return res.status(500).json({
                success: false,
                message: "Your wish could not be saved. Please try again."
            });

        }

        res.json({

            success: true,

            message: "Your wish has been submitted successfully."

        });

    } catch (error) {

        console.error("Wish submission failed.");

        res.status(500).json({

            success: false,

            message: "Something went wrong. Please try again."

        });

    }

});


/* 2. HANDLE UNKNOWN API ROUTES */

app.use("/api", (req, res) => {

    res.status(404).json({

        success: false,

        message: "API route not found."

    });

});


/* 3. HANDLE SERVER ERRORS */

app.use((err, req, res, next) => {

    res.status(500).json({

        success: false,

        message: "Internal server error."

    });

});


/* 4. START SERVER */

app.listen(PORT, "0.0.0.0", () => {

    console.log(
        `Server running at http://localhost:${PORT}`
    );

});
