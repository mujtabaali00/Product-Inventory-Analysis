
enum ProductCategory {  // Enum to manage categories
  Electronics = "Electronics",
  Clothing = "Clothing",
  Books = "Books",
  Food = "Food",
}

enum ProductStatus { // Enum to manage stocks
  InStock = "In Stock",
  OutOfStock = "Out Of Stock",
}

interface Product {
  id: string | number; // Union Type Can be both
  name: string;
  price: number;
  category: ProductCategory;
  status: ProductStatus;
}

interface Inventory {
  quantity: number;
}

type ProductInventory = Product & Inventory; // Intersection Type

const products: ProductInventory[] = [
  {
    id: "P001",
    name: "Laptop",
    price: 120000,
    category: ProductCategory.Electronics,
    status: ProductStatus.InStock,
    quantity: 5,
  },
  {
    id: "P002",
    name: "Iphone",
    price: 80000,
    category: ProductCategory.Electronics,
    status: ProductStatus.InStock,
    quantity: 10,
  },
  {
    id: "P003",
    name: "Shirt",
    price: 3000,
    category: ProductCategory.Clothing,
    status: ProductStatus.OutOfStock,
    quantity: 0,
  },
  {
    id: "P004",
    name: "Little Life",
    price: 2050,
    category: ProductCategory.Books,
    status: ProductStatus.InStock,
    quantity: 15,
  },
  {
    id: "P005",
    name: "Chocolate",
    price: 5,
    category: ProductCategory.Food,
    status: ProductStatus.InStock,
    quantity: 50,
  },
];

// Used Filtering

// Example 1
const electronicsProducts = products.filter(
  (product) => product.category === ProductCategory.Electronics
);

// Example 2
const bookProducts = products.filter(
  (product) => product.category === ProductCategory.Books
);


console.log("\nElectronics Products:");
console.log(electronicsProducts);

console.log("\nBook Products:");
console.log(bookProducts);


// Used Searching

// Example 1
const foundProduct = products.find(
  (product) => product.name === "Iphone"
);

// Example 2
const findShirt = products.find(
  (product) => product.name === "Shirt"
);

console.log("\nFound Shirt:");
console.log(foundProduct);

console.log("\nFound Shirt:");
console.log(findShirt);


// Used Sorting 

// Example 1
const sortedByPrice = [...products].sort(
  (a, b) => a.price - b.price
);

// Example 2
const sortedByQuantitiy = [...products].sort(
  (a, b) => a.quantity - b.quantity
);

console.log("\nProducts Sorted By Price:");
console.log(sortedByPrice);

console.log("\nProducts Sorted By Quantity:");
console.log(sortedByQuantitiy);


// Aggregation / Total Value

const totalInventoryValue = products.reduce(
  (total, product) => total + product.price * product.quantity,
  0
);

console.log("\nTotal Inventory Value:");
console.log(totalInventoryValue);

// Finding Average Price

const averagePrice =
  products.reduce(
    (sum, product) => sum + product.price,
    0
  ) / products.length;

console.log("\nAverage Product Price:");
console.log(averagePrice);

// Filtering Out of stocks products

const outOfStockProducts = products.filter(
  (product) =>
    product.status === ProductStatus.OutOfStock
);

console.log("\nOut Of Stock Products:");
console.log(outOfStockProducts);

// Some - Checks if atleast one item matches

const hasOutOfStockProducts = products.some(
  (product) =>
    product.status === ProductStatus.OutOfStock
);

console.log("\nHas Out Of Stock Products:");
console.log(hasOutOfStockProducts);

// Every - Checks if all items matches

const allProductsInStock = products.every(
  (product) =>
    product.status === ProductStatus.InStock
);

console.log("\nAll Products In Stock:");
console.log(allProductsInStock);

// Map - Doing things on every product

const productNames = products.map(
  (product) => product.name
);

console.log("\nProduct Names:");
console.log(productNames);

// ForEach - Does anything to each item

console.log("\nProduct List:");

products.forEach((product) => {
  console.log(
    `${product.name} - $${product.price}`
  );
});

// Generic Functions for run time types of the system

function getFirstItem<T>(
  items: T[]
): T | undefined {
  return items[0];
}

const firstProduct = getFirstItem(products);

console.log("\nFirst Product:");
console.log(firstProduct);

const firstNumber = getFirstItem([
  10,
  20,
  30,
]);

console.log("\nFirst Number:");
console.log(firstNumber);

// Utility

// Partial - Can help updating values easily 

type ProductUpdate =
  Partial<ProductInventory>;

const updatedProduct: ProductUpdate = {
  price: 1500,
};

console.log("\nPartial Example:");
console.log(updatedProduct);

// Pick - Helps to get only specific values

type ProductCard = Pick<
  ProductInventory,
  "name" | "price"
>;

const productCard: ProductCard = {
  name: "Laptop",
  price: 1200,
};

console.log("\nPick Example:");
console.log(productCard);

// Omit - Helps to remove any extra values

type ProductWithoutQuantity =
  Omit<ProductInventory, "quantity">;

const productWithoutQuantity: ProductWithoutQuantity =
  {
    id: "P100",
    name: "Keyboard",
    price: 50,
    category: ProductCategory.Electronics,
    status: ProductStatus.InStock,
  };

console.log("\nOmit Example:");
console.log(productWithoutQuantity);

// Required - Compulsory fields

interface ProductDraft {
  id?: string;
  name?: string;
}

type CompleteProduct =
  Required<ProductDraft>;

const completeProduct: CompleteProduct = {
  id: "P200",
  name: "Mouse",
};

console.log("\nRequired Example:");
console.log(completeProduct);

// Record - To make key value pairs

const categoryLabels: Record<
  ProductCategory,
  string
> = {
  [ProductCategory.Electronics]:
    "Electronic Products",

  [ProductCategory.Clothing]:
    "Clothing Products",

  [ProductCategory.Books]:
    "Book Products",

  [ProductCategory.Food]:
    "Food Products",
};

console.log("\nRecord Example:");
console.log(categoryLabels);


console.log("\n Inventory Statistics :");

console.log(
  `Total Products: ${products.length}`
);

console.log(
  `Average Price: ${averagePrice}`
);

console.log(
  `Total Inventory Value: ${totalInventoryValue}`
);

console.log(
  `Out Of Stock Products: ${outOfStockProducts.length}`
);