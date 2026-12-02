type OrderStatus = "pending" | "shipped" | "delivered" | "cancelled";
let orderStatus: OrderStatus = "cancelled";

type Count = 1 | 2 | 3 | 4 | 5;

type LiteralType = "Hi" | true | null | undefined | { name: string; age: number };

function processOrder(status: OrderStatus): void {
    console.log(`Processing order with status: ${status}`);
}

processOrder("delivered"); // Valid
// processOrder("in-transit"); // Error: Argument of type '"in-transit"' is not assignable to parameter of type 'OrderStatus'.

interface ButtonConfig {
    size: "small" | "medium" | "large";
    color: "primary" | "secondary" | "tertiary";
}

const btnConfig: ButtonConfig = {
    size: "medium",
    color: "primary",
};

// btnConfig.size = "extra-large"; // Error: Type '"extra-large"' is not assignable to type '"small" | "medium" | "large"'.
// btnConfig.color = "danger"; // Error: Type '"danger"' is not assignable to type '"primary" | "secondary" | "tertiary"'.
