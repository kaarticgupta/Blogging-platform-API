# 📝 Bloggin Platform API

A fully functional RESTful API for a blog application, built using **Node.js**, **Express.js**, and **MongoDB** with **Mongoose** for data modeling. This API allows users to create, read, update, and delete blog posts with support for categories and tags.

---

## 🚀 Features

- ✅ Create a new blog post
- 📖 Retrieve all blog posts
- 🔍 Fetch a specific blog post by ID
- ✏️ Update an existing blog post
- ❌ Delete a blog post
- 🧩 Tag and categorize each post
- 🕒 Timestamps for created/updated data

---

## 🛠️ Tech Stack

| Layer     | Technology                          |
| --------- | ----------------------------------- |
| Runtime   | [Node.js](https://nodejs.org)       |
| Framework | [Express.js](https://expressjs.com) |
| Database  | [MongoDB](https://www.mongodb.com/) |
| ODM       | [Mongoose](https://mongoosejs.com/) |
| Dev Tools | Nodemon, Dotenv                     |
| Testing   | Postman                             |

---

## 📁 Folder Structure

```
blog-api/
├── controllers/ # Route handler logic
│ └── postController.js
├── models/ # Mongoose schemas
│ └── postModel.js
├── routes/ # Express route definitions
│ └── postRoutes.js
├── .env # Environment variables (excluded in .gitignore)
├── .gitignore
├── package.json
├── server.js # Entry point of the application
└── README.md
```

## 🔐 Environment Variables

Create a `.env` file at the root with the following:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/blogdb
```

## 📦 Installation & Setup

1. **Clone the repo:**

```bash
git clone https://github.com/yourusername/blog-api.git
cd blog-api
```

2. **Install dependencies:**

```bash
npm install
```

3. **Start MongoDB (if using locally):**

```bash
brew services start mongodb-community
```

4. **Run the server (in development mode):**

```bash
npm run dev
```

**You should see:**

```arduino
Server running at port 3000.
MongoDB connected successfully.
```

## 📬 API Endpoints

```
| Method | Endpoint     | Description             | Body Parameters                        |
| ------ | ------------ | ----------------------- | -------------------------------------- |
| POST   | `/posts`     | Create a new post       | `title`, `content`, `category`, `tags` |
| GET    | `/posts`     | Get all posts           | –                                      |
| GET    | `/posts/:id` | Get a single post by ID | –                                      |
| PUT    | `/posts/:id` | Update a post           | `title`, `content`, `category`, `tags` |
| DELETE | `/posts/:id` | Delete a post           | –                                      |
```

✅ All endpoints return JSON responses.

## 🧪 Testing with Postman

Use Postman or any API client:

**Example POST /posts Body:**

```
{
  "title": "My First Blog Post",
  "content": "This is the content of my first blog post.",
  "category": "Technology",
  "tags": ["Node.js", "Express"]
}
```

## 🤝 Contributing

Feel free to fork the repository, make changes, and submit a PR.

## 🧾 License

This project is licensed under the MIT License.

## 📌 Notes

This API does not include authentication/authorization yet.

Frontend integration is open for future extension.
