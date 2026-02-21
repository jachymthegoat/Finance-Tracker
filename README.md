# 💰 networth – Osobní finance pod kontrolou

Tato aplikace vznikla jako minimalistický nástroj pro efektivní správu osobních financí. Jedná se o desktopovou aplikaci postavenou na webových technologiích, která klade důraz na čistý design, okamžitou odezvu a maximální soukromí uživatele.

<img width="959" height="467" alt="networthvec" src="https://github.com/user-attachments/assets/3a4b85fe-f22d-47c9-9bec-0c3c4298591e" />

## ✨ Hlavní funkcionalita

* 📊 **Okamžitý přehled:** Automatický výpočet čistého jmění (net worth) a odhadovaného měsíčního zhodnocení na základě zadaných úrokových sazeb.
* 🎨 **Moderní UI/UX:** Čistý design inspirovaný prostředím macOS využívající efektů skla (glassmorphism) a plynulých animací.
* 🔒 **Absolutní soukromí:** Aplikace nevyužívá žádné cloudové databáze. Veškerá citlivá finanční data jsou ukládána výhradně lokálně v zařízení uživatele.
* 📈 **Interaktivní vizualizace:** Přehledné grafy (koláčový pro rozložení portfolia, spojnicový pro historii) generované v reálném čase.

## 🛠️ Správa financí a výpočty

Aplikace umožňuje detailní evidenci a kalkulaci:
* ➕ **Aktiva a pasiva:** Intuitivní přidávání, úprava a mazání položek majetku (hotovost, účty, investice) a dluhů.
* 💸 **Reálné výnosy:** Zohlednění roční úrokové sazby (p.a.) u každé položky, včetně automatického odečtu 15% srážkové daně u zisku z aktiv. U dluhů se úroky z měsíčního zisku automaticky odečítají.
* 💾 **Perzistentní paměť:** Bezpečné uložení aktuálního stavu stisknutím tlačítka, s plynulou vizuální zpětnou vazbou.

## 🧠 Technická realizace

### 🏗️ Architektura a jádro
Aplikace běží na frameworku **Electron**, který spojuje renderovací jádro Chromium a prostředí Node.js. Díky tomu funguje jako nativní desktopový program nezávislý na webovém prohlížeči. Logika aplikace je napsána v čistém **Vanilla JavaScriptu** bez použití těžkých frameworků (jako React nebo Vue), což zaručuje bleskový start a minimální spotřebu paměti.

### 🔍 Vizualizace dat
Pro renderování analytických grafů je využita open-source knihovna **Chart.js**. Přepínání mezi grafy probíhá dynamicky bez nutnosti znovunačítání aplikace.

### 🛡️ Design a typografie
Uživatelské rozhraní je postaveno na moderních vlastnostech CSS (Grid, Flexbox, backdrop-filter). Prémiový technický vzhled zajišťuje bezpatkové písmo *Plus Jakarta Sans* v kombinaci se systémovými fonty pro optimální čitelnost číselných hodnot.

## 🚀 Sestavení projektu

Pro spuštění aplikace na lokálním prostředí je nutné mít nainstalované prostředí [Node.js](https://nodejs.org/).

* 📦 **Instalace závislostí:** `npm install`
* 🖥️ **Spuštění aplikace:** `npm start`
