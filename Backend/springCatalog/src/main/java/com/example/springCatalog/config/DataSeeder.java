
package com.example.springCatalog.config;

import com.example.springCatalog.model.Category;
import com.example.springCatalog.model.Product;
import com.example.springCatalog.repository.CategoryRepository;
import com.example.springCatalog.repository.ProductRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    @Override
    public void run(String... args) {

        // Step 1: Fetch existing categories
        Map<String, Category> categories = categoryRepository.findAll()
                .stream()
                .collect(Collectors.toMap(
                        Category::getName,
                        Function.identity(),
                        (existing, duplicate) -> existing,
                        HashMap::new
                ));

        // Step 2: Create categories only if they do not exist
        List<String> categoryNames = Arrays.asList(
                "Electronics",
                "Clothing",
                "Home and Kitchen",
                "jwellery"
        );

        for (String name : categoryNames) {
            if (!categories.containsKey(name)) {
                Category category = new Category();
                category.setName(name);

                Category savedCategory = categoryRepository.save(category);
                categories.put(name, savedCategory);
            }
        }

        // Step 3: Do not insert products again if they already exist
        if (productRepository.count() > 0) {
            System.out.println("Products already exist. Skipping DataSeeder.");
            return;
        }

        // Step 4: Create products

        Product phone = new Product();
        phone.setName("Smart Phone");
        phone.setDescription("Latest model smartPhone with amazing features");
        phone.setImageUrl("https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=600&auto=format&fit=crop&q=60");
        phone.setPrice(699.00);
        phone.setCategory(categories.get("Electronics"));

        Product laptop = new Product();
        laptop.setName("Laptop");
        laptop.setDescription("Laptop with amazing features");
        laptop.setImageUrl("https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&auto=format&fit=crop&q=60");
        laptop.setPrice(999.00);
        laptop.setCategory(categories.get("Electronics"));

        Product jeans = new Product();
        jeans.setName("Denim Jeans");
        jeans.setDescription("High Rinse denim jeans");
        jeans.setImageUrl("https://images.unsplash.com/photo-1637069585336-827b298fe84a?w=600&auto=format&fit=crop&q=60");
        jeans.setPrice(399.00);
        jeans.setCategory(categories.get("Clothing"));

        Product jacket = new Product();
        jacket.setName("Winter Jacket");
        jacket.setDescription("Warm and cozy jacket for winter");
        jacket.setImageUrl("https://plus.unsplash.com/premium_photo-1661313817350-1fa759c43a3b?w=600&auto=format&fit=crop&q=60");
        jacket.setPrice(469.00);
        jacket.setCategory(categories.get("Clothing"));

        Product blender = new Product();
        blender.setName("Blender");
        blender.setDescription("High speed blender for smoothies and more.");
        blender.setImageUrl("https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=600&auto=format&fit=crop&q=60");
        blender.setPrice(799.00);
        blender.setCategory(categories.get("Electronics"));

        // Step 5: Save all five products
        productRepository.saveAll(
                Arrays.asList(phone, laptop, jeans, jacket, blender)
        );

        System.out.println("5 products inserted successfully!");
    }
}
