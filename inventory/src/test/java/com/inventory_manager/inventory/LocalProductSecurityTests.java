package com.inventory_manager.inventory;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("local")
@Transactional
class LocalProductSecurityTests {
    @Autowired
    private MockMvc mvc;

    @Test
    void localProfileAllowsProductRequestsWithoutAuthenticationOrCsrf() throws Exception {
        mvc.perform(post("/api/products/add")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Widget\",\"quantity\":3}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Widget"));
        mvc.perform(get("/api/products/all"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].quantity").value(3));
    }

    @Test
    void localProfileKeepsOtherRoutesProtected() throws Exception {
        mvc.perform(get("/other"))
                .andExpect(status().isUnauthorized());
        mvc.perform(post("/other"))
                .andExpect(status().isForbidden());
    }
}
