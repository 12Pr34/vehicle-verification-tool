# Vehicle Physical Verification Tool

Offline web app for the physical verification of new cars by chassis / VIN number.

**Live:** https://12pr34.github.io/vehicle-verification-tool/

## Features
- Load the vehicle stock sheet (.xlsx). The chassis / VIN column is found automatically, in any column and on any sheet (e.g. `VIN~MMYY` is read as the 17-character VIN).
- Scan the QR code on the vehicle label (live camera with flashlight, or from a photo). A chassis snapshot is saved automatically.
- No QR code? Take a photo of the chassis-number plate. The number is read offline (Tesseract OCR), straightened automatically and matched to the stock sheet. "Mark the chassis number" gives the most accurate result.
- Physical location found at, bay / row / spot, and optional GPS.
- Damage tick with damaged areas, remarks and photos.
- Odometer tab: km reading with a snapshot, and a high-km alert.
- Location selection, pending list, find vehicle by model / colour / customer, edit and delete, handover, resume.
- Dashboard, report, Excel export (Summary, All Vehicles, Pending, Damaged, Not In Sheet, Location Mismatch, Odometer, Scan Log, Handovers), print / PDF with photos.
- Several phones: export a backup on each and merge them on one device.

All data stays on the device (IndexedDB). Nothing is uploaded.

## Libraries
html5-qrcode, SheetJS, Tesseract.js 5 (with the English model): all served from `lib/` and cached for offline use by the service worker.