Product Catalog API
1. Project Description

The Product Catalog API is a simple Node.js and Express-based REST API that provides product information through three GET endpoints. It also includes a frontend HTML page that fetches and displays products using JavaScript’s fetch() API. The project demonstrates basic API development, routing, data handling, and frontend integration.

Technologies Used

Node.js

Express.js

HTML5

CSS3

JavaScript (Fetch API)

2. Project Structure
product-catalog-api/
├─ public/
│  └─ index.html
├─ server.js
├─ package.json
├─ .gitignore
└─ README.md

3. API Documentation
1. GET /products

URL: /products

Method: GET

Description: Returns a list of all products in the system.

Sample Response:

[
  {
    "id": 1,
    "name": "Laptop Pro 14\"",
    "category": "Electronics",
    "price": 95000,
    "inStock": true
  },
  {
    "id": 2,
    "name": "Office Chair",
    "category": "Furniture",
    "price": 8500,
    "inStock": false
  }
]

2. GET /products/categories

URL: /products/categories

Method: GET

Description: Returns a list of all unique categories available in the product list.

Sample Response:

{
  "categories": ["Electronics", "Furniture", "Accessories"]
}

3. GET /products/instock

URL: /products/instock

Method: GET

Description: Returns only the products that are currently in stock (inStock: true).

Sample Response:

[
  {
    "id": 3,
    "name": "Wireless Mouse",
    "category": "Accessories",
    "price": 799,
    "inStock": true
  }
]

4. Installation & Setup Instructions
1. Clone the Repository
git clone https://github.com/shibiilah/product-catalog-api.git


(Replace with your actual GitHub link)

2. Navigate into the project folder
cd product-catalog-api

3. Install dependencies
npm install

4. Run the server
npm start

5. Access the API

Open your browser and visit:

All products →
http://localhost:3000/products

Categories →
http://localhost:3000/products/categories

In-stock products →
http://localhost:3000/products/instock

6. Access the Frontend

Open:

http://localhost:3000

This will load the index.html page where you can click buttons to load product data.

5. GitHub Repository Link

👉 GitHub Link: https://github.com/shibiilah/product-catalog-api.git

(Replace with your real repository URL)

6. Author Information

Name: Shibila