# Enduro Fleet (React Native / Expo)

Lab 3: **CRUD Project, UI only (Non-Native)**. Este aceeași aplicație ca la lab 2 (Android nativ), refăcută în **React Native** cu **Expo**, un framework multi-platformă. Același cod rulează pe Android, pe iPhone și în browser.

Entitatea aplicației este **Motorcycle**, cu următoarele câmpuri: model, VIN, engine hours, hours since oil change, hours since piston change și issues. Datele sunt false și stau în memorie (5 motociclete la pornire).

## Cum rulez aplicația

```bash
npm install
npx expo start
```

- **Pe telefon (Samsung sau iPhone):** instalează aplicația **Expo Go** din Play Store sau App Store, apoi scanează codul QR afișat în terminal. Telefonul și laptopul trebuie să fie pe același Wi-Fi.
- **În emulatorul Android:** pornește emulatorul din Android Studio, apoi apasă `a` în terminal.
- **În browser:** apasă `w` în terminal.

## Structura codului

| Fișier | Rol |
|---|---|
| `src/app/_layout.js` | rădăcina: stiva de ecrane + lista comună de motociclete |
| `src/app/index.js` | ecranul **Read**: lista + **Delete** cu dialog de confirmare |
| `src/app/add.js` | ecranul **Create**: formular gol, validare în ecran |
| `src/app/edit/[id].js` | ecranul **Update**: formular precompletat, buton Save, același id |
| `src/data/MotorcycleStore.js` | „view model”-ul: lista în memorie, add / update / remove |
| `src/model/motorcycle.js` | entitatea + regulile (ulei la 10 h, piston la 80 h) |
| `src/model/motorcycleForm.js` | formularul: validare și conversie text ↔ motocicletă |
| `src/components/MotorcycleRow.js` | un rând din listă (`memo`: se redesenează doar dacă s-a schimbat) |
| `src/components/MotorcycleFormFields.js` | cele 6 câmpuri cu etichete și mesaje de eroare |
| `src/components/FormScreen.js` | scheletul comun Add/Edit (scroll + buton) |
| `src/components/ConfirmDialog.js` | dialogul de confirmare |
| `src/components/theme.js` | culorile aplicației |

Pe GitHub sunt doar sursele. `node_modules/`, `.expo/` și folderele native generate sunt excluse prin `.gitignore`.
