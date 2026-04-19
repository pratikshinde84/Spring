package com.example.demo.service;

import com.example.demo.model.Order;
import com.example.demo.model.OrderItem;
import com.example.demo.model.Product;
import com.example.demo.repository.OrderRepository;
import com.example.demo.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class OrderService {
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private ProductRepository productRepository;
    
    // Get all orders
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
    
    // Get order by ID
    public Optional<Order> getOrderById(Long id) {
        return orderRepository.findById(id);
    }
    
    // Create a new order
    public Order createOrder(Order order) {
        if (order.getItems() != null && !order.getItems().isEmpty()) {
            double totalAmount = 0;
            for (OrderItem item : order.getItems()) {
                totalAmount += item.getSubtotal();
            }
            order.setTotalAmount(totalAmount);
        }
        order.setStatus(Order.OrderStatus.PENDING);
        order.setCreatedAt(LocalDateTime.now());
        return orderRepository.save(order);
    }
    
    // Update order status
    public Optional<Order> updateOrderStatus(Long id, Order.OrderStatus newStatus) {
        return orderRepository.findById(id).map(order -> {
            order.setStatus(newStatus);
            order.setUpdatedAt(LocalDateTime.now());
            return orderRepository.save(order);
        });
    }
    
    // Update an existing order
    public Optional<Order> updateOrder(Long id, Order orderDetails) {
        return orderRepository.findById(id).map(order -> {
            if (orderDetails.getCustomerName() != null) {
                order.setCustomerName(orderDetails.getCustomerName());
            }
            if (orderDetails.getCustomerEmail() != null) {
                order.setCustomerEmail(orderDetails.getCustomerEmail());
            }
            if (orderDetails.getCustomerPhone() != null) {
                order.setCustomerPhone(orderDetails.getCustomerPhone());
            }
            order.setUpdatedAt(LocalDateTime.now());
            return orderRepository.save(order);
        });
    }
    
    // Delete an order
    public boolean deleteOrder(Long id) {
        if (orderRepository.existsById(id)) {
            orderRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    // Get orders by customer email
    public List<Order> getOrdersByCustomerEmail(String email) {
        return orderRepository.findByCustomerEmail(email);
    }
    
    // Get orders by status
    public List<Order> getOrdersByStatus(Order.OrderStatus status) {
        return orderRepository.findByStatus(status);
    }
}
