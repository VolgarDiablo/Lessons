const http = require("http");
const PORT = 3000;
const z = require("zod");
const { formidable } = require("formidable");

const Form = z
  .object({
    firstName: z.string().min(1, "Enter your name"),
    secondName: z.string().min(1, "Enter your surname"),
    email: z.email("Enter a valid email"),
    password: z
      .string()
      .min(1, "Enter a password")
      .min(8, "The password must be at least 8 characters long")
      .max(64, "A password cannot exceed 64 characters")
      .regex(/[A-Z]/, "Add at least one uppercase letter")
      .regex(/[a-z]/, "Add at least one lowercase letter")
      .regex(/[0-9]/, "Enter at least one digit")
      .regex(/[^A-Za-z0-9]/, "Add at least one special character"),
    confirmedPassword: z.string().min(1, "Confirm the password"),
  })
  .refine((value) => value.password === value.confirmedPassword, {
    path: ["confirmedPassword"],
    message: "Passwords do not match",
  });

function sendJson(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  });
  res.end(JSON.stringify(data));
}

http
  .createServer((req, res) => {
    if (req.method === "POST" && req.url === "/upload") {
      function firstValue(list) {
        if (!list || !list[0]) {
          return "";
        }
        return list[0];
      }

      const parser = formidable({});

      parser.parse(req, (error, fields) => {
        if (error) {
          sendJson(res, 400, { errors: { form: "Could not read the form" } });
          return;
        }

        const formFields = {
          firstName: firstValue(fields.firstName),
          secondName: firstValue(fields.secondName),
          email: firstValue(fields.email),
          password: firstValue(fields.password),
          confirmedPassword: firstValue(fields.confirmedPassword),
        };

        const parsed = Form.safeParse(formFields);

        if (!parsed.success) {
          const flat = z.flattenError(parsed.error);
          const errors = {};

          for (const field in flat.fieldErrors) {
            errors[field] = flat.fieldErrors[field][0];
          }

          sendJson(res, 400, { errors });
          return;
        }

        sendJson(res, 200, { ok: true });
      });
      return;
    }

    sendJson(res, 404, { error: "Not found" });
  })
  .listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
  });
