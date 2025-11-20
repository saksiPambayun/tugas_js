// --- BAGIAN 1: Objek Sederhana (Car Object) ---

// Membuat objek mobil (Car Object) dengan Properti dan Metode
// Properti: type, model, color
// Metode: start(), drive(), stop()
var car = {
  type: "Fiat",
  model: "500",
  color: "white",

  // Metode (Method) start
  start: function () {
    console.log("Metode start: Mesin mobil dinyalakan!");
  },

  // Metode (Method) drive
  drive: function () {
    console.log("Metode drive: Mobil sedang berjalan.");
  },

  // Metode (Method) stop
  stop: function () {
    console.log("Metode stop: Mobil dihentikan.");
  },
};

console.log("=== Hasil Objek Car ===");

// Mengakses Properti (seperti car.type)
console.log("Properti 'type': " + car.type);
console.log("Properti 'color': " + car.color);

// Memanggil Metode (seperti car.start())
car.start();
car.drive();
car.stop();

console.log("=======================");

// --- BAGIAN 2: Membuat "Class" (Function Constructor) ---

// Membuat "Class" Person menggunakan Function Constructor (sesuai contoh di gambar)
function Person(firstName, lastName) {
  // Properti
  this.firstName = firstName;
  this.lastName = lastName;

  // Metode
  this.showName = function () {
    return this.firstName + " " + this.lastName;
  };

  this.showAllName = function () {
    return (
      this.showName() + " adalah " + this.firstName + " dan " + this.lastName
    );
  };
}

// Membuat Instance (Objek baru) dari "Class" Person
var person1 = new Person("Roder", "Rodes");
var person2 = new Person("Adam", "Rodes");

console.log("=== Hasil Instance Person ===");

// Mengakses Metode dari instance person1
console.log("person1.showName(): " + person1.showName());

// Mengakses Metode dari instance person2
console.log("person2.showAllName(): " + person2.showAllName());

console.log("===========================");

// Menampilkan hasil dari Person ke elemen HTML
var outputDiv = document.getElementById("output-person");

outputDiv.innerHTML +=
  "<p><strong>person1</strong>: " + person1.showName() + "</p>";
outputDiv.innerHTML +=
  "<p><strong>person2</strong>: " + person2.showAllName() + "</p>";
outputDiv.innerHTML += "<p>Lihat juga **Console** untuk output detail.</p>";
