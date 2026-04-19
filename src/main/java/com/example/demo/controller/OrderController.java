package com.example.demo.controller;

import com.example.demo.model.Order;
import com.example.demo.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {
    
    @Autowired
    private OrderService orderService;
    
    /**
     * GET /api/orders - Get all orders
     * Example: http://localhost:8080/api/orders
     */
    @GetMapping
    public ResponseEntity<List<Order>> getAllOrders() {
        List<Order> orders = orderService.getAllOrders();
        return new ResponseEntity<>(orders, HttpStatus.OK);
    }
    
    /**
     * GET /api/orders/{id} - Get order by ID
     * Example: http://localhost:8080/api/orders/1
     */
    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        Optional<Order> order = orderService.getOrderById(id);
        return order.map(o -> new ResponseEntity<>(o, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }
    
    /**
     * POST /api/orders - Create a new order
     * Example JSON body:
     * {
     *   "customerName": "John Doe",
     *   "customerEmail": "john@example.com",
     *   "customerPhone": "1234567890",
     *   "items": [
     *     {
     *       "productId": 1,
     *       "productName": "Laptop",
     *       "productPrice": 999.99,
     *       "quantity": 1,
     *       "subtotal": 999.99
     *     }
     *   ]
     * }
     */
    @PostMapping
    public ResponseEntity<Order> createOrder(@RequestBody Order order) {
        Order createdOrder = orderService.createOrder(order);
        return new ResponseEntity<>(createdOrder, HttpStatus.CREATED);
    }
    
    /**
     * PUT /api/orders/{id} - Update an existing order (customer details only)
     * Example: http://localhost:8080/api/orders/1
     */
    @PutMapping("/{id}")
    public ResponseEntity<Order> updateOrder(
            @PathVariable Long id,
            @RequestBody Order orderDetails) {
        Optional<Order> updatedOrder = orderService.updateOrder(id, orderDetails);
        return updatedOrder.map(o -> new ResponseEntity<>(o, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }
    
    /**
     * PATCH /api/orders/{id}/status/{status} - Update order status
     * Example: http://localhost:8080/api/orders/1/status/CONFIRMED
     * Valid statuses: PENDING, CONFIRMED, SHIPPED, DELIVERED, CANCELLED
     */
    @PatchMapping("/{id}/status/{status}")
    public ResponseEntity<Order> updateOrderStatus(
            @PathVariable Long id,
            @PathVariable String status) {
        try {
            Order.OrderStatus orderStatus = Order.OrderStatus.valueOf(status.toUpperCase());
            Optional<Order> updatedOrder = orderService.updateOrderStatus(id, orderStatus);
            return updatedOrder.map(o -> new ResponseEntity<>(o, HttpStatus.OK))
                    .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
        } catch (IllegalArgumentException e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }
    
    /**
     * DELETE /api/orders/{id} - Delete an order
     * Example: http://localhost:8080/api/orders/1
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteOrder(@PathVariable Long id) {
        if (orderService.deleteOrder(id)) {
            return new ResponseEntity<>("Order deleted successfully", HttpStatus.OK);
        }
        return new ResponseEntity<>("Order not found", HttpStatus.NOT_FOUND);
    }
    
    /**
     * GET /api/orders/customer/{email} - Get orders by customer email
     * Example: http://localhost:8080/api/orders/customer/john@example.com
     */
    @GetMapping("/customer/{email}")
    public ResponseEntity<List<Order>> getOrdersByCustomerEmail(@PathVariable String email) {
        List<Order> orders = orderService.getOrdersByCustomerEmail(email);
        return new ResponseEntity<>(orders, HttpStatus.OK);
    }
    
    /**
     * GET /api/orders/status/{status} - Get orders by status
     * Example: http://localhost:8080/api/orders/status/PENDING
     * Valid statuses: PENDING, CONFIRMED, SHIPPED, DELIVERED, CANCELLED
     */
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Order>> getOrdersByStatus(@PathVariable String status) {
        try {
            Order.OrderStatus orderStatus = Order.OrderStatus.valueOf(status.toUpperCase());
            List<Order> orders = orderService.getOrdersByStatus(orderStatus);
            return new ResponseEntity<>(orders, HttpStatus.OK);
        } catch (IllegalArgumentException e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }
}
