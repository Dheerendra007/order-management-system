package com.demo.order.dto;

import com.demo.order.enums.OrderStatus;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record OrderResponse(
        Long id,
        String customerName,
        String productName,
        Integer quantity,
        BigDecimal price,
        OrderStatus status,
        LocalDateTime createdAt
) {}
