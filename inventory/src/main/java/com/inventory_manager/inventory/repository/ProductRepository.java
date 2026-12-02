package com.inventory_manager.inventory.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.inventory_manager.inventory.model.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {
}
