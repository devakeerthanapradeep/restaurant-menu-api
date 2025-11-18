
# 🍽️ Saffron Spoon — Restaurant Menu Display API

## 1. About the Restaurant

Saffron Spoon is a warm and vibrant Indian-fusion restaurant known for blending traditional flavors with modern culinary techniques. Our dishes combine rich spices, fresh ingredients, and homemade recipes to create an unforgettable dining experience. Whether you're a vegetarian or a non-vegetarian, we offer delicious meals for every taste.

---

## 2. Project Description

This project is a **Restaurant Menu Display API** built using **Node.js** and **Express.js**.
It provides three API endpoints to fetch full menu items, vegetarian items, and menu categories.
A simple **HTML/CSS/JavaScript frontend** is included to display the menu data dynamically using the **Fetch API**.

**Technologies Used:**

* Node.js
* Express.js
* HTML
* CSS
* JavaScript (Fetch API)

---

## 3. Menu Categories Available

The menu includes the following categories:

* Appetizer
* Main Course
* Dessert
* Beverage

---

## 4. Project Structure

```
restaurant-menu-api/
├─ public/
│  ├─ index.html
│  ├─ styles.css
│  └─ script.js
├─ server.js
├─ package.json
├─ .gitignore
└─ README.md
```

---

## 5. API Documentation

### **📌 1. GET /menu**

**URL:** `/menu`
**Method:** GET
**Description:** Returns a list of all menu items.
**Sample Response:**

```json
[
  {
    "id": 1,
    "name": "Margherita Pizza",
    "category": "Main Course",
    "price": 350,
    "isVegetarian": true,
    "description": "Classic pizza with tomato, basil and mozzarella."
  }
]
```

---

### **📌 2. GET /menu/vegetarian**

**URL:** `/menu/vegetarian`
**Method:** GET
**Description:** Returns only vegetarian menu items.
**Sample Response:**

```json
[
  {
    "id": 3,
    "name": "Caesar Salad",
    "category": "Appetizer",
    "price": 220,
    "isVegetarian": true,
    "description": "Crisp romaine, parmesan, croutons & Caesar dressing."
  }
]
```

---

### **📌 3. GET /menu/categories**

**URL:** `/menu/categories`
**Method:** GET
**Description:** Returns unique menu categories with item count.
**Sample Response:**

```json
{
  "categories": [
    {
      "name": "Appetizer",
      "itemCount": 2
    },
    {
      "name": "Main Course",
      "itemCount": 2
    },
    {
      "name": "Dessert",
      "itemCount": 1
    }
  ]
}
```

---

## 6. Installation & Setup Instructions

### **Step 1: Clone the Repository**

```bash
git clone 
```

### **Step 2: Navigate to the Project Folder**

```bash
cd restaurant-menu-api
```

### **Step 3: Install Dependencies**

```bash
npm install
```

### **Step 4: Start the Server**

```bash
npm start
```

### **Step 5: Access the Project**

#### **Frontend Page:**

```
http://localhost:3000
```

#### **API Endpoints:**

```
http://localhost:3000/menu
http://localhost:3000/menu/vegetarian
http://localhost:3000/menu/categories
```

---

## 7. Features

* ✓ Express.js backend with three fully working API endpoints
* ✓ Frontend built with HTML/CSS/JS
* ✓ Fetch API used to retrieve and display menu data dynamically
* ✓ Separate buttons to filter menu items
* ✓ Vegetarian items visually highlighted
* ✓ Clean project structure and well-organized code

---

## 8. GitHub Repository Link

👉 **Repository:** 

---

## 9. Author Information

**Name:** Devakeerthana Pradeep


