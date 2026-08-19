import swaggerJsdoc from "swagger-jsdoc";
import env from "./env.js";

const port = env.PORT || 3000;
const apiVersion = env.API_VERSION || "v1";

const swaggerOptions: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Practice API Documentation",
      version: "1.0.0",
      description:
        "Comprehensive OpenAPI Specification for the Practice API with Authentication, Users, and Products management. Ready for Swagger UI documentation and Axios client auto-generation.",
      contact: {
        name: "API Support",
        email: "support@example.com",
      },
      license: {
        name: "ISC",
        url: "https://opensource.org/licenses/ISC",
      },
    },
    servers: [
      {
        url: `http://localhost:${port}/api/${apiVersion}`,
        description: `Local Development API (${apiVersion})`,
      },
      {
        url: `http://localhost:${port}`,
        description: "Local Server Root",
      },
    ],
    tags: [
      {
        name: "Authentication",
        description: "Authentication and registration operations",
      },
      {
        name: "Users",
        description: "User profile and account management",
      },
      {
        name: "Products",
        description: "Product catalog and inventory management",
      },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Enter your JWT bearer token in the format: Bearer <token>",
        },
      },
      schemas: {
        User: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              description: "Unique identifier of the user",
              example: "64f9b2c7e1234567890abcde",
            },
            name: {
              type: "string",
              description: "Full name of the user",
              example: "John Doe",
            },
            email: {
              type: "string",
              format: "email",
              description: "Email address of the user",
              example: "john@example.com",
            },
            role: {
              type: "string",
              enum: ["admin", "user"],
              description: "Role assigned to the user",
              example: "user",
            },
            createdAt: {
              type: "string",
              format: "date-time",
              description: "Account creation timestamp",
              example: "2026-08-19T10:00:00.000Z",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
              description: "Last update timestamp",
              example: "2026-08-19T10:00:00.000Z",
            },
          },
          required: ["_id", "name", "email", "role"],
        },
        CreateUserInput: {
          type: "object",
          properties: {
            name: {
              type: "string",
              description: "Full name of the user",
              example: "John Doe",
            },
            email: {
              type: "string",
              format: "email",
              description: "Valid email address",
              example: "john@example.com",
            },
            password: {
              type: "string",
              format: "password",
              minLength: 6,
              description: "Account password (minimum 6 characters)",
              example: "SecurePass123!",
            },
            role: {
              type: "string",
              enum: ["admin", "user"],
              default: "user",
              description: "User role",
              example: "user",
            },
          },
          required: ["name", "email", "password"],
        },
        UpdateUserInput: {
          type: "object",
          properties: {
            name: {
              type: "string",
              description: "Updated full name",
              example: "Johnathan Doe",
            },
            email: {
              type: "string",
              format: "email",
              description: "Updated email address",
              example: "johnathan@example.com",
            },
            password: {
              type: "string",
              format: "password",
              minLength: 6,
              description: "New password",
              example: "NewSecurePass123!",
            },
            role: {
              type: "string",
              enum: ["admin", "user"],
              description: "Updated role",
              example: "admin",
            },
          },
        },
        LoginInput: {
          type: "object",
          properties: {
            email: {
              type: "string",
              format: "email",
              description: "User email address",
              example: "john@example.com",
            },
            password: {
              type: "string",
              format: "password",
              description: "User password",
              example: "SecurePass123!",
            },
          },
          required: ["email", "password"],
        },
        Product: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              description: "Unique identifier of the product",
              example: "64f9b2c7e1234567890abcdf",
            },
            title: {
              type: "string",
              description: "Title/name of the product",
              example: "Wireless Mechanical Keyboard",
            },
            description: {
              type: "string",
              description: "Detailed description of the product",
              example: "Compact 75% layout RGB wireless mechanical keyboard",
            },
            price: {
              type: "number",
              minimum: 0,
              description: "Price in USD",
              example: 89.99,
            },
            category: {
              type: "string",
              description: "Category classification",
              example: "Electronics",
            },
            stock: {
              type: "number",
              minimum: 0,
              default: 0,
              description: "Available inventory stock quantity",
              example: 50,
            },
            createdAt: {
              type: "string",
              format: "date-time",
              description: "Product creation timestamp",
              example: "2026-08-19T10:00:00.000Z",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
              description: "Last update timestamp",
              example: "2026-08-19T10:00:00.000Z",
            },
          },
          required: ["_id", "title", "description", "price", "category", "stock"],
        },
        CreateProductInput: {
          type: "object",
          properties: {
            title: {
              type: "string",
              description: "Title of the product",
              example: "Wireless Mechanical Keyboard",
            },
            description: {
              type: "string",
              description: "Detailed product description",
              example: "Compact 75% layout RGB wireless mechanical keyboard",
            },
            price: {
              type: "number",
              minimum: 0,
              description: "Price in USD",
              example: 89.99,
            },
            category: {
              type: "string",
              description: "Product category",
              example: "Electronics",
            },
            stock: {
              type: "number",
              minimum: 0,
              default: 0,
              description: "Initial stock count",
              example: 50,
            },
          },
          required: ["title", "description", "price", "category"],
        },
        UpdateProductInput: {
          type: "object",
          properties: {
            title: {
              type: "string",
              description: "Updated title",
              example: "Wireless Mechanical Keyboard v2",
            },
            description: {
              type: "string",
              description: "Updated description",
              example: "Upgraded switches and longer battery life",
            },
            price: {
              type: "number",
              minimum: 0,
              description: "Updated price",
              example: 99.99,
            },
            category: {
              type: "string",
              description: "Updated category",
              example: "Electronics",
            },
            stock: {
              type: "number",
              minimum: 0,
              description: "Updated stock count",
              example: 45,
            },
          },
        },
        AuthResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            message: {
              type: "string",
              example: "Authentication successful",
            },
            data: {
              $ref: "#/components/schemas/User",
            },
          },
          required: ["success", "message", "data"],
        },
        UserResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            message: {
              type: "string",
              example: "User fetched successfully",
            },
            data: {
              $ref: "#/components/schemas/User",
            },
          },
          required: ["success", "data"],
        },
        UserListResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            data: {
              type: "array",
              items: {
                $ref: "#/components/schemas/User",
              },
            },
          },
          required: ["success", "data"],
        },
        ProductResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            message: {
              type: "string",
              example: "Product fetched successfully",
            },
            data: {
              $ref: "#/components/schemas/Product",
            },
          },
          required: ["success", "data"],
        },
        ProductListResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            data: {
              type: "array",
              items: {
                $ref: "#/components/schemas/Product",
              },
            },
          },
          required: ["success", "data"],
        },
        SuccessMessageResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            message: {
              type: "string",
              example: "Operation completed successfully",
            },
          },
          required: ["success", "message"],
        },
        ErrorResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: false,
            },
            message: {
              type: "string",
              example: "An error occurred while processing the request",
            },
            errors: {
              type: "object",
              description: "Detailed validation error mapping if applicable",
              additionalProperties: true,
            },
          },
          required: ["success", "message"],
        },
      },
    },
  },
  apis: [
    "./src/module/**/*.route.ts",
    "./src/module/**/*.ts",
    "./src/config/swagger.ts",
    "./dist/module/**/*.route.js",
    "./dist/module/**/*.js",
  ],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

export default swaggerSpec;
