import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

const ProductItem = ({ name, supplier, priceDefault, image }) => {
  const [price, setPrice] = useState(priceDefault.toString());
  const [count, setCount] = useState(0);

  const handlePriceChange = (value) => {
    setPrice(value);
  };

  const incrementCount = () => {
    setCount((prev) => prev + 1);
  };

  const decrementCount = () => {
    if (count > 1) setCount((prev) => prev - 1);
  };

  const total = (parseFloat(price) || 0) * count;

  return (
    <View style={styles.productRow}>
      {/* Ảnh sản phẩm */}
      <Image source={image} style={styles.image} />

      {/* Thông tin sản phẩm */}
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.title}>{name}</Text>
        <Text style={styles.supplier}>{supplier}</Text>
        <Text style={styles.price}>{parseFloat(price).toLocaleString()} đ</Text>

        {/* Số lượng */}
        <View style={styles.counter}>
          <TouchableOpacity onPress={decrementCount} style={styles.btnQty}>
            <Text>-</Text>
          </TouchableOpacity>
          <Text style={styles.count}>{count}</Text>
          <TouchableOpacity onPress={incrementCount} style={styles.btnQty}>
            <Text>+</Text>
          </TouchableOpacity>
        </View>

        {/* Tổng tiền */}
        <Text style={styles.total}>💰 {total.toLocaleString()} đ</Text>
      </View>
    </View>
  );
};

export default function App() {
  return (
    <ScrollView style={styles.container}>
      {/* Một sản phẩm */}
      <ProductItem
        name="Nguyên hàm, tích phân và ứng dụng"
        supplier="Cung cấp bởi Tiki Trading"
        priceDefault={141800}
        image={require("./assets/book.jpg")} // ảnh local
      />

      {/* Nút đặt hàng */}
      <TouchableOpacity style={styles.orderBtn}>
        <Text style={styles.orderText}>TIẾN HÀNH ĐẶT HÀNG</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#fff",
  },
  productRow: {
    flexDirection: "row",
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingBottom: 10,
  },
  image: {
    width: 80,
    height: 100,
    borderRadius: 4,
    resizeMode: "contain",
  },
  title: {
    fontWeight: "bold",
    fontSize: 16,
  },
  supplier: {
    fontSize: 12,
    color: "#555",
    marginVertical: 4,
  },
  price: {
    color: "red",
    fontWeight: "bold",
    marginVertical: 6,
  },
  counter: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5,
  },
  btnQty: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  count: {
    marginHorizontal: 10,
    fontSize: 16,
  },
  total: {
    fontWeight: "bold",
    color: "green",
    marginTop: 5,
  },
  orderBtn: {
    backgroundColor: "red",
    padding: 15,
    alignItems: "center",
    borderRadius: 4,
    marginTop: 20,
  },
  orderText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
