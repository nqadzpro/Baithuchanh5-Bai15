/**
 * HỆ THỐNG XỬ LÝ GIỎ HÀNG - SHOPBUG (LEGACY CODE)
 * Nhiệm vụ: Tạo ra một giỏ hàng tạm thời để cho khách xem trước giá sau giảm.
 */

// Giỏ hàng gốc của khách hàng lưu trên hệ thống
let globalCart = {
    userId: "U123",
    totalPrice: 1500,
    items: ["Laptop", "Chuột không dây"],
    metadata: { isLocked: false } // Thuộc tính nested (lồng nhau)
};
const nightmareCart = {

    userId: "U999",

    totalPrice: 99999,

    isVip: true,

    discountCode: undefined,

    note: null,

    createdAt: new Date(),

    calculateTax: function () {
        return this.totalPrice * 0.1;
    },

    items: [

        {
            id: 1,
            name: "Laptop",

            specs: {
                cpu: "Intel i9",

                ram: ["16GB", "32GB"],

                storage: [
                    {
                        type: "SSD",
                        sizes: [256, 512, 1024]
                    }
                ]
            }
        },

        {
            id: 2,

            name: "Gaming Combo",

            bundle: [
                ["Mouse", "Keyboard"],

                [
                    {
                        subItem: "Headset",
                        accessories: [
                            "Mic",
                            "RGB Light"
                        ]
                    }
                ]
            ]
        }
    ],

    shipping: {

        address: {
            city: "Ha Noi",

            geo: {
                lat: 21.0285,
                lng: 105.8542
            }
        },

        deliveryHistory: [
            {
                date: new Date(),
                status: "success"
            },

            {
                date: new Date(),
                status: "failed"
            }
        ]
    },

    metadata: {

        isLocked: false,

        tags: new Set([
            "vip",
            "electronics",
            "fragile"
        ]),

        coupons: new Map([
            ["SALE10", 10],
            ["VIP20", 20]
        ]),

        nestedLevels: {
            level1: {
                level2: {
                    level3: {
                        level4: {
                            active: true
                        }
                    }
                }
            }
        }
    }
};
function deepCopy(obj) {
    if (obj === null || typeof obj !== "object") {
        return obj;
    }
    if (obj instanceof Date) {
        return new Date(obj);
    }
    if (obj instanceof Set) {
        return new Set(obj);
    }
    if (obj instanceof Map) {
        return new Map(obj)
    }
    if (Array.isArray(obj)) {
        let newArray = [];
        for (let items of obj) {
            newArray.push(deepCopy(items));
        }
        return newArray;
    }
    let newObject = {};
    for (let key in obj) {
        newObject[key] = deepCopy(obj[key]);
    }
    return newObject;
}
function previewCheckout(globalCart, newDiscountAmount, extraGift) {
    let tempCart = deepCopy(globalCart); 
    // Thay đổi trên giỏ hàng tạm
    tempCart.totalPrice = tempCart.totalPrice - newDiscountAmount;
    tempCart.items.push(extraGift);
    tempCart.metadata.isLocked = true;
    
    return tempCart; // Trả về giỏ hàng xem trước
}
// --- KHU VỰC THỬ NGHIỆM CỦA HỌC VIÊN ---
console.log("1. Giỏ hàng gốc TRƯỚC khi xem trước:", JSON.stringify(globalCart));
// Khách hàng bấm xem trước: Giảm 200k và tặng "Bàn di chuột"
let previewResult = previewCheckout(globalCart, 200, "Bàn di chuột");
console.log("2. Giỏ hàng xem trước (Hiển thị cho khách):", JSON.stringify(previewResult));
console.log("3. Giỏ hàng gốc SAU khi xem trước :", JSON.stringify(globalCart));