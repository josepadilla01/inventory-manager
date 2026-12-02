package com.inventory_manager.inventory.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.inventory_manager.inventory.model.Product;
import com.inventory_manager.inventory.repository.ProductRepository;

@RestController
@RequestMapping("api/products")
public class ProductController {
    private final ProductRepository products;

    public ProductController(ProductRepository products) {
        this.products = products;
    }

    @GetMapping("/all")
    public List<Product> getAllProducts() {
        return products.findAll();
    }

    @PostMapping("/add")
    @ResponseStatus(HttpStatus.CREATED)
    public Product addProduct(@RequestBody ProductRequest request) {
        if (request.name() == null || request.name().isBlank()
                || request.name().strip().length() > 255
                || request.quantity() == null || request.quantity() < 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Name must be 1-255 characters and quantity must be a non-negative integer");
        }
        return products.save(new Product(request.name().strip(), request.quantity()));
    }

    public record ProductRequest(String name, Integer quantity) {
    }
}
