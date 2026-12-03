# E-Commerce RESTful Web Service (Assignment 2)

A modular, scalable, and fully documented RESTful E-Commerce backend service built with **Node.js**, **Express.js**, and **MongoDB** (Mongoose).

---

## 🚀 Quick Start Guide

### 1. Prerequisites
* **Node.js** (v18+ installed)
* **MongoDB** (Running locally on `mongodb://localhost:27017` or MongoDB Atlas)
* **MongoDB Compass** (To visually view collections)

### 2. Run the Application
Open a terminal in this folder (`D:\Desktop\assigment 2 shaqal`):

```bash
# 1. Start the server
npm start
```
*(Or use `npm run dev` for auto-reloading during development).*

The server will start at:
* **Testing Web UI:** [http://localhost:5000](http://localhost:5000)
* **Health Check API:** [http://localhost:5000/api/health](http://localhost:5000/api/health)

### 3. Populate Initial Sample Data (Optional, Recommended for Demo)
To immediately populate customers, products, employees, and a sample order in 1 second:
```bash
npm run seed
```

---

## 📁 Project Structure

```
D:\Desktop\assigment 2 shaqal\
├── public/                 # Testing Web UI (HTML, CSS, JS)
│   ├── index.html
│   ├── style.css
│   └── app.js
├── src/
│   ├── config/
│   │   └── db.js           # Mongoose connection logic
│   ├── controllers/
│   │   ├── customerController.js
│   │   ├── employeeController.js
│   │   ├── productController.js
│   │   └── orderController.js
│   ├── models/
│   │   ├── Customer.js
│   │   ├── Employee.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── customerRoutes.js
│   │   ├── employeeRoutes.js
│   │   ├── productRoutes.js
│   │   └── orderRoutes.js
│   ├── middleware/
│   │   └── errorHandler.js # Centralized Mongoose error handler
│   ├── seed.js             # Initial data populator
│   └── server.js           # Main Express server entry point
├── .env                    # Environment config
├── package.json
├── requests.http           # REST Client requests
├── postman_collection.json # Ready-to-import Postman collection
├── REPORT.html             # Printable HTML report (Ctrl+P -> Save as PDF)
├── REPORT.md               # Markdown report with diagrams
└── DEFENSE_GUIDE.md        # Oral exam Q&A preparation guide
```

---

## 📄 Generating PDF Report for Email Submission

1. Double click and open `REPORT.html` in Google Chrome or Microsoft Edge.
2. Edit your Name and Student ID in the document (or in the text).
3. Click the **"Print to PDF"** button (or press `Ctrl + P`).
4. Select **"Save as PDF"** as destination, choose A4 paper size, and click **Save**.
5. Name the file: `StudentFullName-assignment2-report.pdf`.

---

## 📧 Email Submission Details

* **To:** `cceken@ku.edu.kz`
* **Subject line:** `ict-assignment2-StudentFullName`
* **Attachment:** `StudentFullName-assignment2-report.pdf`
