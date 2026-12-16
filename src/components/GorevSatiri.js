//Tek bir görevin ekranda nasıl görüneceğini belirler.
import { Pressable, StyleSheet, Text, View } from "react-native";

// Listedeki TEK bir görevi çizer. Ne yapılacağını bilmez;
// sadece "dokunuldu" / "sil'e basıldı" bilgisini üst bileşene iletir.
//| `gorev` | Görevin bilgilerini taşır. | nesnedir, içinde görev bilgileri bulunur.
//| `onToggle` | Görevin tamamlanma durumunu değiştiren fonksiyondur. |
//| `onSil` | Görevi silen fonksiyondur. |
export default function GorevSatiri({ gorev, onToggle, onSil }) {
  return (
    <View style={styles.satir}>
      <Pressable style={styles.solKisim} onPress={() => onToggle(gorev.id)}>
        <View style={[styles.kutu, gorev.tamamlandi && styles.kutuDolu]}>
          {gorev.tamamlandi && <Text style={styles.tik}>✓</Text>}
        </View>
        <Text style={[styles.baslik, gorev.tamamlandi && styles.ustuCizili]}>
          {gorev.baslik}
        </Text>
      </Pressable>
      <Pressable onPress={() => onSil(gorev.id)} hitSlop={10}>
        <Text style={styles.sil}>🗑️</Text>
      </Pressable>
    </View>
  );
}
//lk Pressable'ın görevi görevin sol tarafındaki alana basıldığında tamamlanma durumunu değiştirmek.
//altında: görev tamamlandıysa kutucuğun görünüşünü değiştiriyoruz.
//hitSlop={10} ise basılabilir alanı görselin çevresinde genişletir. Böylece küçük çöp kutusuna basmak kolaylaşır.

const styles = StyleSheet.create({
  satir: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  solKisim: { flex: 1, flexDirection: "row", alignItems: "center" },
  kutu: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#2E75B6",
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  kutuDolu: { backgroundColor: "#2E75B6" },
  tik: { color: "white", fontWeight: "bold" },
  baslik: { fontSize: 17, color: "#222", flexShrink: 1 },
  ustuCizili: { textDecorationLine: "line-through", color: "#5B6775" },
  sil: { fontSize: 20 },
});

//web
//const ekle = () => {
  //const yeni = { id: Date.now().toString(), baslik, tamamlandi: false };
  //setGorevler([yeni, ...gorevler]);
//};

//const durumDegistir = (id) => {
  //setGorevler(
    //gorevler.map((g) =>
      //g.id === id ? { ...g, tamamlandi: !g.tamamlandi } : g
    //)
  //);
//};

//const sil = (id) => {
  //setGorevler(gorevler.filter((g) => g.id !== id));
//};