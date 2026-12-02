package com.inventory_manager.inventory;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.inventory_manager.inventory.controller.ProductController;
import com.inventory_manager.inventory.controller.ProductController.ProductRequest;
import com.inventory_manager.inventory.model.Product;
import com.inventory_manager.inventory.repository.ProductRepository;

import jakarta.persistence.EntityManager;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class ProductPersistenceTests {
    @Autowired
    private ProductController controller;

    @Autowired
    private ProductRepository products;

    @Autowired
    private EntityManager entityManager;

    @Autowired
    private MockMvc mvc;

    @Test
    void addsAndRetrievesProductFromDatabase() {
        Product saved = controller.addProduct(new ProductRequest("  Widget  ", 3));
        assertNotNull(saved.getId());
        products.flush();
        entityManager.clear();

        Product retrieved = controller.getAllProducts().stream()
                .filter(product -> product.getId().equals(saved.getId()))
                .findFirst().orElseThrow();
        assertEquals("Widget", retrieved.getName());
        assertEquals(3, retrieved.getQuantity());
    }

    @Test
    void endpointsCreateAndListProducts() throws Exception {
        mvc.perform(post("/api/products/add").with(user("test")).with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Widget\",\"quantity\":3}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.name").value("Widget"))
                .andExpect(jsonPath("$.quantity").value(3));
        products.flush();
        entityManager.clear();

        mvc.perform(get("/api/products/all").with(user("test")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Widget"))
                .andExpect(jsonPath("$[0].quantity").value(3));

        mvc.perform(post("/api/products/add").with(user("test")).with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Widget\",\"quantity\":-1}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void rejectsInvalidProducts() {
        for (ProductRequest request : new ProductRequest[] {
                new ProductRequest(" ", 1),
                new ProductRequest("x".repeat(256), 1),
                new ProductRequest("Widget", null),
                new ProductRequest("Widget", -1)
        }) {
            ResponseStatusException error = assertThrows(ResponseStatusException.class,
                    () -> controller.addProduct(request));
            assertEquals(HttpStatus.BAD_REQUEST, error.getStatusCode());
        }
    }

    @Test
    void defaultSecurityProtectsProductEndpoints() throws Exception {
        mvc.perform(get("/api/products/all"))
                .andExpect(status().isUnauthorized());
        mvc.perform(post("/api/products/add")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Widget\",\"quantity\":3}"))
                .andExpect(status().isForbidden());
    }
}
