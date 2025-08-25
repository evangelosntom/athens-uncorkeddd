export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 text-gray-800">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-5xl font-bold text-red-900 mb-6">Athens Uncorked</h1>
        <p className="text-lg mb-4">
          Ένα μοναδικό φεστιβάλ κρασιού στην καρδιά της Αθήνας!
        </p>
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <h2 className="text-2xl font-semibold mb-2">📅 Πότε & Πού</h2>
          <p>Σάββατο 14 Δεκεμβρίου, 11:00 – 23:00</p>
          <p>Χώρος: PLEX, Κεραμικού 28, Αθήνα, 10436</p>
        </div>
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <h2 className="text-2xl font-semibold mb-2">🍷 Τι να περιμένετε</h2>
          <ul className="list-disc pl-6">
            <li>Έκθεση κρασιού από κορυφαίους παραγωγούς</li>
            <li>Πωλήσεις κρασιού επιτόπου</li>
            <li>Μουσική, δρώμενα και γιορτινή ατμόσφαιρα</li>
          </ul>
        </div>
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <h2 className="text-2xl font-semibold mb-2">🎟 Εισιτήρια</h2>
          <p>Κανονικό: 10€</p>
          <p>VIP: 30€</p>
        </div>
        <footer className="text-center mt-12 text-gray-600">
          © 2024 Athens Uncorked. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
