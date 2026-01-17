# File Upload Implementation

## Setup Instructions

### 1. Install Dependencies
```bash
npm install express multer cors
```

### 2. Start the Upload Server
```bash
npm run upload-server
```

This will start the upload server on **http://localhost:3002**

### 3. Keep All Servers Running

You need to run **3 servers** simultaneously:

1. **Vite Dev Server** (Frontend): `npm run dev` → http://localhost:5173
2. **JSON Server** (Database): `npm run server` → http://localhost:3001  
3. **Upload Server** (File Uploads): `npm run upload-server` → http://localhost:3002

---

## How It Works

1. User selects an image file in the Create Blog form
2. File is validated (type & size)
3. File is uploaded to `src/assets/blogs image/` folder
4. Upload server returns the image URL
5. Image URL is stored in the blog database
6. Images are served from http://localhost:3002/uploads/[filename]

---

## Folder Structure

```
blog-assignment/
├── server/
│   └── upload-server.js    ← Upload server
├── src/
│   └── assets/
│       └── blogs image/    ← Uploaded images stored here
└── package.json
```

---

## Quick Start Commands

**Open 3 terminals and run:**

Terminal 1:
```bash
npm run dev
```

Terminal 2:
```bash
npm run server
```

Terminal 3:
```bash
npm run upload-server
```

Then visit http://localhost:5173 and create a blog with an image upload!
