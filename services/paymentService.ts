
/**
 * Mock Service to simulate Stripe Payment Gateway interactions.
 */

export interface PaymentResult {
    success: boolean;
    transactionId?: string;
    error?: string;
}

export const initiateStripePayment = async (amount: number, description: string): Promise<PaymentResult> => {
    console.log(`[Stripe Mock] Initiating payment request:`);
    console.log(`Amount: ₹${amount}`);
    console.log(`Description: ${description}`);

    // Simulate network latency (1.5s - 3s)
    const delay = Math.floor(Math.random() * 1500) + 1500;
    await new Promise(resolve => setTimeout(resolve, delay));

    // Simulate 90% success rate
    const isSuccess = Math.random() > 0.1;

    if (isSuccess) {
        const mockTxnId = `txn_${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        console.log(`[Stripe Mock] Payment Successful. Transaction ID: ${mockTxnId}`);
        return {
            success: true,
            transactionId: mockTxnId
        };
    } else {
        console.warn(`[Stripe Mock] Payment Failed.`);
        return {
            success: false,
            error: "Transaction declined by bank. Please try again."
        };
    }
};
