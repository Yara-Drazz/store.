import java.util.ArrayList;

class Item {
    String name;
    double price;
    int quantity;

    public Item(String name, double price, int quantity) {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    public double getTotalPrice() {
        return price * quantity;
    }

    @Override
    public String toString() {
        return name + " - السعر: " + price + "جنيه - الكمية: " + quantity + " - الإجمالي: " + getTotalPrice() + " جنيه";
    }
}

class Cart {
    private ArrayList<Item> items;

    public Cart() {
        this.items = new ArrayList <> ();
    }

    public void addItem(String name, double price, int quantity) {
        items.add(new Item(name, price, quantity));
        System.out.println("تمت إضافة " + name + " إلى السلة.");
    }

    public void removeItem(String name) {
        items.removeIf(item -> item.name.equalsIgnoreCase(name));
        System.out.println("تمت إزالة " + name + " من السلة.");
    }

    public void displayCart() {
        if (items.isEmpty()) {
            System.out.println("السلة فارغة.");
        } else {
            System.out.println("محتويات السلة:");
            for (Item item : items) {
                System.out.println(item);
            }
        }
    }

    public double getTotalPrice() {
        double total = 0;
        for (Item item : items) {
            total += item.getTotalPrice();
        }
        return total;
    }
}

public class Main {
    public static void main(String[] args) {
        Cart myCart = new Cart();
        myCart.addItem("لاب توب", 15000, 1);
        myCart.addItem("هاتف", 8000, 2);
        myCart.displayCart();
        System.out.println("إجمالي السعر: " + myCart.getTotalPrice() + " جنيه");
        myCart.removeItem("هاتف");
        myCart.displayCart();
    }
}
