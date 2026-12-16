# Surri (सुर्री) - Indian Card Game

A dealer-centric, trick-taking Indian variant of Spades built with **React**, **TypeScript**, **Tailwind CSS**, and **Vite**, featuring full authentic game mechanics, smart AI bots, Web Audio API sound synthesis, and real-time TRAM calculations.

---

## 🎴 Key Surri Rules & Features

- **4 Players in 2 Partnerships**:
  - **Team US**: You (South) & Partner Arjun (North)
  - **Team THEM**: Vikram (West) & Kabir (East)
- **Surri Bidding Ladder (8, 10, 11, 12, 13)**:
  - **Exclusive Opening Bid 8**: Only the opening bidder (clockwise next to the dealer) may call **8** on the first call. Every subsequent call must be **10 or higher** and strictly above the previous bid until 3 consecutive passes.
  - **Choose Trump**: Winning bidder picks any suit as **Trump** (`♠`, `♥`, `♦`, or `♣`).
- **The Bid 10+ Dummy Hand Reveal**:
  - Partner's cards remain private during bidding and are revealed face-up as a **Dummy Hand** only after the bidder selects a trump suit (for bids 10+). The bidder controls both hands!
- **Bid 13 (Slam)**:
  - High-stakes all-or-nothing bid: Win all 13 tricks for instant match victory, or lose even 1 trick for instant match defeat.
- **TRAM (The Rest Are Mine)**:
  - While on lead with guaranteed master winners, tap **Claim TRAM** to sweep all remaining tricks immediately.
- **Authentic Surri Dealing-Handoff & 52-Point Knockout**:
  1. Initial dealer starts dealing at **$x = 0$**.
  2. **Dealer makes bid $n$ at $x$**: Deal passes clockwise to the next player, dealing at **$n - x$**.
  3. **Dealer fails bid $n$**: Same dealer retains the deal and deals again at **$x + 2n$** ($2n$ from 0).
  4. **Non-dealing team bids $n$**: Dealer retains the deal at **$x + n$** if opponents make it, or **$x - 2n$** if opponents fail.
  5. **Match Victory**: First team to push the opposing team **past 52 points ($> 52$)** wins!
- **Built-in Web Audio API**:
  - Self-contained synthesized sound effects for deals, bids, card plays, trick wins, trump fanfares, TRAM sweeps, and victories.

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000` to start playing!

### 3. Run Automated Tests
```bash
npm test
```

### 4. Build for Production & Sync Android
```bash
npm run cap:build
```
The optimized bundle is built into `dist/` and synced into the `android/` native project.

---

## 📱 Download or Build Android APK via GitHub Actions

This repository is configured with **Capacitor** and **GitHub Actions** ([`.github/workflows/build-apk.yml`](.github/workflows/build-apk.yml)) to automatically test, bundle, and compile **`Surri-Android-Debug.apk`** on every push to `main`.

### Direct Download (Recommended):
1. Open the **[Releases](../../releases)** page of the repository.
2. Under **Surri Android APK (Latest)**, tap **`Surri-Android-Debug.apk`** to download directly onto your Android phone and install!
3. *(Alternative)* Visit the **Actions** tab → click the latest **Build Android APK** run → download **`surri-apk`** under Artifacts.

---

## 🎮 How to Play

1. **Pre-Bid / Auction**: Call **8** (opening player only) or **10, 11, 12, 13**, or **Pass**.
2. **Choose Trump**: If you win the bid, pick the trump suit (`♠`, `♥`, `♦`, `♣`).
3. **Play Tricks**: Bidder leads first. Follow suit if able; otherwise trump (`★`) or discard. When you bid 10+, play from both your hand and Arjun's revealed Dummy hand!
4. **Claim TRAM**: When leading guaranteed master cards, tap **TRAM** to claim remaining tricks.
5. **Track the 52-Point Race**: Check the **Scorebook** anytime to inspect each round's $n - x$ / $2n$ / $x + n$ / $x - 2n$ deal handoff and progress toward 52!
