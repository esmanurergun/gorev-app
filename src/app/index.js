//Görevleri yönetir. Ekleme, silme, güncelleme işlemlerini yapar.

//FlatList, büyük listeler için geliştirilmiştir. Ekranda görünmesi gereken öğeleri öncelikli olarak oluşturur. Kullanıcı kaydırdıkça diğer öğeleri gerektiğinde oluşturur.
//ScrollView , içine yerleştirdiğimiz bütün bileşenleri oluşturur ve kaydırılabilir ekran olarak gösterir. Fakat büyük listelerde performans sorunlarına neden olabilir.

//ScrollView                                                FlatList 
//Bütün öğeleri oluşturur.                    Görünür öğeleri öncelikli oluşturur.
//Küçük ve sabit içerikler için uygundur.     Büyük ve dinamik listeler için uygundur.
//Verileri kendimiz yerleştiririz.            Verileri `data` üzerinden alır.
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
} from "react-native";
import { useState } from "react";
import GorevSatiri from "../components/GorevSatiri";

// Başlangıçta gösterilecek örnek görevler
const ORNEK_GOREVLER = [
  { id: "1", baslik: "React Native çalış", tamamlandi: false },
  { id: "2", baslik: "İngilizce kelime tekrarı yap", tamamlandi: true },
  { id: "3", baslik: "Kitap oku", tamamlandi: false },
];

export default function Index() {
  const [gorevler, setGorevler] = useState(ORNEK_GOREVLER);
  const [yeniBaslik, setYeniBaslik] = useState("");
  //gorevler: Mevcut görevleri tutan state.
  //setGorevler: Görev listesini değiştirmek için kullandığımız fonksiyon.
  //ORNEK_GOREVLER: Başlangıçta gösterilecek örnek görevler.

  //trim: Metnin başındaki ve sonundaki gereksiz boşlukları kaldırır.
  const ekle = () => {
    const baslik = yeniBaslik.trim();
    if (baslik === "") return; //Kullanıcı hiçbir şey yazmadan Ekle butonuna basarsa fonksiyon burada durur ve boş görev oluşturulmaz.
    const yeni = { id: Date.now().toString(), baslik, tamamlandi: false }; //Yeni görev nesnesi oluşturulur.
    //Date.now() o anki zamanı milisaniye cinsinden sayı olarak verir.
    //toString() bu sayıyı metne dönüştürür.
    setGorevler([yeni, ...gorevler]); //...:spread operatörü - Mevcut dizinin elemanlarını yeni bir dizinin içerisine yaymamızı sağlar. Yeni görev başa eklenir.
    setYeniBaslik(""); //Görev eklendikten sonra kullanıcının metin giriş alanını temizler
  };

  //Amaç, kullanıcının seçtiği görevin tamamlanma durumunu değiştirmek.
  //Görev tamamlanmamışsa (false) → tamamlandı (true) yapar.
  //Görev tamamlanmışsa (true) → tamamlanmadı (false) yapar.
  //ID eşleşiyorsa → Görevin tamamlanma durumunu değiştir.
  //ID eşleşmiyorsa → Görevi olduğu gibi bırak.
  const durumDegistir = (id) => {
    setGorevler(
      gorevler.map((g) =>
        g.id === id ? { ...g, tamamlandi: !g.tamamlandi } : g
      )
    ); //gorevler: Bütün görevler. g: O an üzerinde çalıştığımız tek bir görev.
  };

  //Silinmek istenen görev dışındaki bütün görevleri yeni dizide tut.
  //Görevin ID'si silinmek istenen ID'den farklıysa listede tut.
  const sil = (id) => {
    setGorevler(gorevler.filter((g) => g.id !== id));
  };

  //Amaç, tamamlanmış görevlerin kaç tane olduğunu bulmak.
  const tamamlanan = gorevler.filter((g) => g.tamamlandi).length;

  return (
    <View style={styles.ekran}>
      <TextInput
        style={styles.input}
        placeholder="Yeni görev yaz"
        value={yeniBaslik}
        onChangeText={setYeniBaslik}
        onSubmitEditing={ekle}
      />
      <Pressable style={styles.buton} onPress={ekle}>
        <Text style={styles.butonYazi}>Ekle</Text>
      </Pressable>
      <Text>
        {gorevler.length} görevden {tamamlanan} tanesi tamamlandı
      </Text>
      <FlatList
        data={gorevler}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <GorevSatiri
            gorev={item}
            onToggle={durumDegistir}
            onSil={sil}
          />
        )}
        ListEmptyComponent={<Text>Hiç görev yok.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: {
    flex: 1,
    backgroundColor: "#F4F7FB",
    padding: 20,
    paddingTop: 50,
  },
  baslik: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#1F4E79",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 10,
    backgroundColor: "white",
  },
  buton: {
    backgroundColor: "#2E75B6",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 16,
  },
  butonYazi: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  sayac: {
    fontSize: 15,
    color: "#555",
    marginBottom: 12,
  },
});
//item: Listedeki o anki görev.
//item.id: Görevin benzersiz kimliği.
//renderItem: her görev için çalışır. listedeki her bir verinin ekranda nasıl gösterileceğini belirler.
//GorevSatiri: Görevlerin ekranda nasıl görüneceğini belirleyen kendi oluşturduğumuz bileşendir.
//3 farklı bileşen gönderilir; gorev-Görevin bilgilerini gönderir. onToggle-Görevin tamamlanma durumunu değiştiren fonksiyonu gönderir. onSil-Görevi silen fonksiyonu gönderir.
//ListEmptyComponent: liste boş olduğunda gösterilecek içeriği belirler.

//| Kod | Anlamı |
//| `...gorevler` | Mevcut görevleri yeni diziye aktarır. |
//| `!g.tamamlandi` | Tamamlanma durumunu tersine çevirir. |
//| `g.id !== id` | İki ID'nin farklı olup olmadığını kontrol eder. |
//| `map()` | Yeni bir dizi oluşturur, elemanları dönüştürür. |
//| `filter()` | Koşula uyan elemanları seçer. |