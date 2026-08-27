package com.example.ecommerce.controller;

import com.example.ecommerce.entity.Cart;
import com.example.ecommerce.service.CartService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin("*")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    // Get user's cart
    @GetMapping("/{userId}")
    public Cart getCart(@PathVariable Long userId) {

        return cartService.getCart(userId);
    }

    // Add product to cart
    @PostMapping("/{userId}/add")
    public Cart addToCart(
            @PathVariable Long userId,
            @RequestParam Long productId,
            @RequestParam int quantity) {

        return cartService.addToCart(
                userId,
                productId,
                quantity
        );
    }

    // Update quantity
    @PutMapping("/item/{itemId}")
    public Cart updateQuantity(
            @PathVariable Long itemId,
            @RequestParam int quantity) {

        return cartService.updateQuantity(
                itemId,
                quantity
        );
    }

    // Remove item
    @DeleteMapping("/item/{itemId}")
    public String removeFromCart(
            @PathVariable Long itemId) {

        cartService.removeFromCart(itemId);

        return "Item removed from cart successfully";
    }

    // Clear cart
    @DeleteMapping("/{userId}/clear")
    public String clearCart(@PathVariable Long userId) {

        cartService.clearCart(userId);

        return "Cart cleared successfully";
    }
}