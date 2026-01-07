# M-Pesa Flow

1. **Initiation**: User selects "Pay with M-Pesa" at checkout.
2. **STK Push**: System triggers an STK push to the user's provided phone number.
3. **Authorization**: User enters their M-Pesa PIN on their phone to authorize the transaction.
4. **Callback**: Safaricom sends a callback to the platform's backend confirming the payment status (Success/Failure).
5. **Reconciliation**: System matches the transaction ID with the booking reference and updates the payment status.
