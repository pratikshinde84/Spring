# E-Commerce REST API - Learning Guide

This is a basic e-commerce REST API project built with Spring Boot to help you understand REST API design, CRUD operations, and best practices.

## 🏗️ Project Structure

```
src/main/java/com/example/demo/
├── model/                  # Data models (entities)
│   ├── Product.java       # Product entity with JPA annotations
│   ├── Order.java         # Order entity
│   └── OrderItem.java     # Order item (line items in an order)
├── repository/            # Data access layer (JPA repositories)
│   ├── ProductRepository.java
│   └── OrderRepository.java
├── service/               # Business logic layer
│   ├── ProductService.java
│   └── OrderService.java
├── controller/            # REST API endpoints
│   ├── ProductController.java
│   ├── OrderController.java
│   └── HelloController.java
├── DemoApplication.java   # Main Spring Boot application
└── DataInitializer.java   # Sample data loader

src/main/resources/
└── application.properties # Configuration file
```

## 🗄️ Database

**Database**: H2 (In-Memory Database - no setup required!)
- **Type**: In-memory database perfect for learning and testing
- **Console**: Accessible at http://localhost:8080/h2-console
- **Username**: sa (System Admin)
- **Password**: (leave empty)
- **URL**: jdbc:h2:mem:ecommercedb

## 🚀 How to Run

### Step 1: Build the project
```bash
mvn clean install
```

### Step 2: Run the application
```bash
mvn spring-boot:run
```

Or run the JAR file:
```bash
mvn clean package
java -jar target/demo-0.0.1-SNAPSHOT.jar
```

### Step 3: Application starts on
```
http://localhost:8080
```

## 📡 REST API Endpoints

### Product Endpoints

#### 1. Get All Products
```
GET /api/products
Response: 200 OK
```

**Example using curl**:
```bash
curl http://localhost:8080/api/products
```

#### 2. Get Product by ID
```
GET /api/products/{id}
Response: 200 OK (if found) | 404 Not Found
```

**Example**:
```bash
curl http://localhost:8080/api/products/1
```

#### 3. Create a New Product
```
POST /api/products
Content-Type: application/json
Response: 201 Created
```

**Request Body Example**:
```json
{
  "name": "Monitor",
  "description": "27-inch 4K monitor",
  "price": 399.99,
  "stock": 15,
  "category": "Electronics",
  "imageUrl": "https://via.placeholder.com/300?text=Monitor"
}
```

**Example using curl**:
```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Monitor","description":"27-inch 4K","price":399.99,"stock":15,"category":"Electronics"}'
```

#### 4. Update a Product
```
PUT /api/products/{id}
Content-Type: application/json
Response: 200 OK (if found) | 404 Not Found
```

**Example**:
```bash
curl -X PUT http://localhost:8080/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{"price": 1099.99, "stock": 5}'
```

#### 5. Delete a Product
```
DELETE /api/products/{id}
Response: 200 OK (if deleted) | 404 Not Found
```

**Example**:
```bash
curl -X DELETE http://localhost:8080/api/products/1
```

#### 6. Get Products by Category
```
GET /api/products/category/{category}
Response: 200 OK
```

**Example**:
```bash
curl http://localhost:8080/api/products/category/Electronics
```

#### 7. Search Products by Name
```
GET /api/products/search?name={searchTerm}
Response: 200 OK
```

**Example**:
```bash
curl http://localhost:8080/api/products/search?name=laptop
```

---

### Order Endpoints

#### 1. Get All Orders
```
GET /api/orders
Response: 200 OK
```

#### 2. Get Order by ID
```
GET /api/orders/{id}
Response: 200 OK (if found) | 404 Not Found
```

#### 3. Create a New Order
```
POST /api/orders
Content-Type: application/json
Response: 201 Created
```

**Request Body Example**:
```json
{
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "customerPhone": "1234567890",
  "items": [
    {
      "productId": 1,
      "productName": "Laptop",
      "productPrice": 999.99,
      "quantity": 1,
      "subtotal": 999.99
    },
    {
      "productId": 3,
      "productName": "Wireless Headphones",
      "productPrice": 199.99,
      "quantity": 2,
      "subtotal": 399.98
    }
  ]
}
```

#### 4. Update Order (Customer Details)
```
PUT /api/orders/{id}
Content-Type: application/json
Response: 200 OK (if found) | 404 Not Found
```

**Request Body Example**:
```json
{
  "customerName": "Jane Doe",
  "customerEmail": "jane@example.com",
  "customerPhone": "9876543210"
}
```

#### 5. Update Order Status
```
PATCH /api/orders/{id}/status/{status}
Response: 200 OK (if found) | 404 Not Found | 400 Bad Request (invalid status)
```

**Valid Statuses**: PENDING, CONFIRMED, SHIPPED, DELIVERED, CANCELLED

**Example**:
```bash
curl -X PATCH http://localhost:8080/api/orders/1/status/CONFIRMED
curl -X PATCH http://localhost:8080/api/orders/1/status/SHIPPED
curl -X PATCH http://localhost:8080/api/orders/1/status/DELIVERED
```

#### 6. Delete an Order
```
DELETE /api/orders/{id}
Response: 200 OK (if deleted) | 404 Not Found
```

#### 7. Get Orders by Customer Email
```
GET /api/orders/customer/{email}
Response: 200 OK
```

**Example**:
```bash
curl http://localhost:8080/api/orders/customer/john@example.com
```

#### 8. Get Orders by Status
```
GET /api/orders/status/{status}
Response: 200 OK | 400 Bad Request (invalid status)
```

**Example**:
```bash
curl http://localhost:8080/api/orders/status/PENDING
curl http://localhost:8080/api/orders/status/DELIVERED
```

---

## 📚 Learning Concepts Covered

### 1. **REST Principles**
- ✅ Using HTTP methods correctly (GET, POST, PUT, DELETE, PATCH)
- ✅ Proper HTTP status codes (200, 201, 404, 400, etc.)
- ✅ Resource-based URLs (/api/products, /api/orders)

### 2. **Spring Boot Annotations**
- `@RestController` - Marks a class as REST controller
- `@RequestMapping` - Maps HTTP requests to handler methods
- `@GetMapping`, `@PostMapping`, `@PutMapping`, `@DeleteMapping`, `@PatchMapping` - HTTP method shortcuts
- `@PathVariable` - Extracts values from URI path
- `@RequestParam` - Extracts query parameters
- `@RequestBody` - Maps request body to Java object
- `@CrossOrigin` - Enables CORS

### 3. **JPA & Database**
- `@Entity` - Marks a class as JPA entity
- `@Table` - Specifies table name
- `@Id` - Primary key
- `@GeneratedValue` - Auto-generate ID
- `@Column` - Column properties
- `JpaRepository` - Generic CRUD operations

### 4. **Layered Architecture**
- **Controller Layer**: Handles HTTP requests/responses
- **Service Layer**: Contains business logic
- **Repository Layer**: Data access (database operations)
- **Model Layer**: Entity definitions

### 5. **Best Practices**
- ✅ Proper naming conventions for endpoints
- ✅ Meaningful error responses
- ✅ CORS enabled for frontend integration
- ✅ Transaction management
- ✅ Lombok for reducing boilerplate code

---

## 🧪 Testing with Postman/Insomnia

### Alternative: Using Postman/Insomnia

1. Download and install [Postman](https://www.postman.com/downloads/) or [Insomnia](https://insomnia.rest/)
2. Create requests for each endpoint
3. Test all CRUD operations
4. View response headers and body

---

## 🔍 H2 Database Console

Access the database console to view tables and data:

**URL**: http://localhost:8080/h2-console

**Settings**:
- **Driver**: org.h2.Driver
- **JDBC URL**: jdbc:h2:mem:ecommercedb
- **User Name**: sa
- **Password**: (leave empty)

**SQL Queries to explore**:
```sql
SELECT * FROM PRODUCTS;
SELECT * FROM ORDERS;
SELECT * FROM ORDER_ITEMS;
```

---

## 🚀 Next Steps for Learning

1. **Add Validation**: Use `@Valid` and `@NotNull` annotations
2. **Add Exception Handling**: Create global exception handler with `@ControllerAdvice`
3. **Add Pagination**: Implement pagination in list endpoints
4. **Add JWT Authentication**: Secure API with JWT tokens
5. **Add Swagger/OpenAPI**: Auto-generate API documentation
6. **Write Unit Tests**: Create test cases using JUnit and Mockito
7. **Use Real Database**: Replace H2 with MySQL or PostgreSQL
8. **Add Logging**: Integrate SLF4J/Logback for logging

---

## 📝 Summary

This project demonstrates:
- RESTful API design principles
- Spring Boot application structure
- CRUD operations with JPA
- Business logic separation
- Best practices in REST API development

**Happy Learning!** 🎓
