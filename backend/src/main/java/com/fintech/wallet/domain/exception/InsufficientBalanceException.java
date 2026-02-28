package com.fintech.wallet.domain.exception;

import java.math.BigDecimal;

public class InsufficientBalanceException extends RuntimeException {

    public InsufficientBalanceException(String message) {
        super(message);
    }

    public InsufficientBalanceException(BigDecimal currentBalance) {
        super(String.format("Saldo insuficiente. Saldo atual: %s", currentBalance));
    }
}
