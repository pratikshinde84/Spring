package com.example.demo;

import com.example.demo.model.Product;
import com.example.demo.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private ProductRepository productRepository;
    
    @Override
    public void run(String... args) throws Exception {
        // Initialize sample products
        if (productRepository.count() == 0) {
            productRepository.save(new Product(
                    null,
                    "Laptop",
                    "High-performance laptop with 16GB RAM and 512GB SSD",
                    999.99,
                    10,
                    "Electronics",
                    "https://via.placeholder.com/300?text=Laptop"
            ));
            
            productRepository.save(new Product(
                    null,
                    "Smartphone",
                    "Latest smartphone with 5G support",
                    699.99,
                    25,
                    "Electronics",
                    "https://via.placeholder.com/300?text=Smartphone"
            ));
            
            productRepository.save(new Product(
                    null,
                    "Wireless Headphones",
                    "Premium noise-cancelling wireless headphones",
                    199.99,
                    30,
                    "Electronics",
                    "https://via.placeholder.com/300?text=Headphones"
            ));
            
            productRepository.save(new Product(
                    null,
                    "USB-C Cable",
                    "High-speed USB-C charging cable",
                    19.99,
                    100,
                    "Accessories",
                    "https://via.placeholder.com/300?text=USB-C+Cable"
            ));
            
            productRepository.save(new Product(
                    null,
                    "Portable Charger",
                    "20000mAh portable power bank",
                    49.99,
                    50,
                    "Accessories",
                    "https://via.placeholder.com/300?text=Power+Bank"
            ));
            
            System.out.println("✅ Sample products loaded successfully!");
        }
    }
}
