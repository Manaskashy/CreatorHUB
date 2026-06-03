# CreatorHub 🚀

Welcome to **CreatorHub**, a premium React Native mobile application built as part of the Mobile Application Developer Assignment. 

CreatorHub is a complete social platform that integrates a **Social Feed** (with text + image uploads and post likes), **Real-Time 1-to-1 Chat** (with optimistic message sending states), and a **Digital Product Marketplace** (with product listing capabilities and mock purchase flows), fully backed by a scalable, clean, and decoupled serverless architecture using **Firebase**.

---

## 📱 Feature Overview

### 1. Robust Authentication & Session Persistence
*   **Secure Sign Up & Login:** Clean forms with input validation for email format, password length, and name criteria.
*   **Automatic Navigation:** Listens to Firebase Auth state updates globally, automatically routing to the main feed on login and the auth flow on sign out.
*   **Persistent Sessions:** Users remain securely logged in when reopening the app, backed by native Firebase credentials store.

### 2. Social Feed
*   **Real-time Stream:** Social posts load and refresh instantly without manual pulls, using Firestore `onSnapshot` queries.
*   **Dynamic Media Uploads:** Users can write text and optionally select photos from their library using `react-native-image-picker`. Selected images are uploaded to **Firebase Storage** and embedded securely as rich media in posts.
*   **Interactive Post Likes:** Real-time like counts with visual toggle feedbacks (filled heart vs outline heart) mapped to specific user UIDs.

### 3. Real-Time One-to-One Chat
*   **User Directory:** Automatically retrieves all other registered creators on the platform.
*   **Deterministic Channels:** One-to-one channels are dynamically resolved using sorted participant UIDs, preventing duplicate chat rooms.
*   **Optimistic Sending:** Messages appear instantly in the UI with a "Sending..." indicator and update to "Sent" (along with timestamp) the exact millisecond the transaction resolves on the backend.
*   **Intelligent Keyboard Handling:** Clean `KeyboardAvoidingView` transitions to ensure inputs never cover text.

### 4. Marketplace / Mini Product Module
*   **Grid Marketplace:** Beautiful 2-column product display showing title, seller, and price.
*   **Add Product:** Form allowing creators to list digital goods with a title, numeric price, and required product image.
*   **Mock Purchases:** "Buy Now" checkout action that provides a responsive visual confirmation alert.

---

## 🛠️ Architecture & Folder Structure

CreatorHub follows a strictly decoupled **MVVM-inspired service architecture**, isolating native styles and presentation layers from the core business logic.

```
src/
├── components/          # Reusable, theme-aware visual components (Inputs, Buttons, Cards, etc.)
├── config/              # Central configuration exports (Firebase client wrappers)
├── hooks/               # Custom React hooks (forms management, triggers, onSnapshot subscribers)
├── navigation/          # React Navigation stacks (Tab navigator, Auth flow, Screen stacks)
├── screens/             # Presentation UI files (very thin, delegates logic to custom hooks)
├── services/            # Pure data access functions (Firestore reads/writes, Storage uploads)
├── store/               # Lightweight global state containers powered by Zustand
├── theme/               # Global styling variables (COLORS, SPACING, RADIUS, FONTS)
├── types/               # TypeScript interfaces (Post, Message, User, Product)
└── utils/               # Formatting helper functions and common field validators
```

### Key Technical Patterns
1.  **Isolated Services:** Firebase imports are forbidden inside screens or hooks. All DB writes and storage transfers occur exclusively in the `services/` folder.
2.  **State Management (Zustand):** No bloated state files or unnecessary prop-drilling. Screen variables use light Zustand stores for global synchronization.
3.  **Thin UI Views:** Component screens perform zero computations. They call their corresponding custom hooks to retrieve state and handlers, keeping render methods readable and modular.

---

## 🏗️ Database & Storage Design

### Firestore Collections Schema

```typescript
// Users Collection: users/{uid}
interface User {
    uid: string;
    name: string;
    email: string;
    photoURL: string | null;
    createdAt: FieldValue;
}

// Social Posts Collection: posts/{postId}
interface Post {
    uid: string;
    userName: string;
    userPhoto: string | null;
    text: string;
    imageURL: string | null; // Download URL from Storage
    likes: string[];         // Array of user UIDs who liked the post
    createdAt: FieldValue;
}

// Deterministic Chats: chats/{chatId} where chatId = [uid1, uid2].sort().join('_')
interface Chat {
    participants: string[];
    lastMessage: string;
    lastUpdated: FieldValue;
}

// Chat Messages Subcollection: chats/{chatId}/messages/{messageId}
interface Message {
    senderId: string;
    text: string;
    createdAt: FieldValue;
    status: 'sent' | 'sending';
}

// Product Marketplace: products/{productId}
interface Product {
    uid: string;
    userName: string;
    title: string;
    price: number;
    imageURL: string;        // Download URL from Storage
    createdAt: FieldValue;
}
```

---

## 🚀 Getting Started

### Prerequisites
*   Node.js (>= 22.11.0)
*   React Native Environment Setup (Android SDK / Xcode)
*   CocoaPods (for iOS builds)

### Installation Steps

1.  **Clone the Repository:**
    ```bash
    git clone <your-repo-link>
    cd CreatorHub
    ```

2.  **Install Node Modules:**
    ```bash
    npm install
    ```

3.  **iOS Native Setup (macOS only):**
    ```bash
    cd ios && pod install && cd ..
    ```

4.  **Launch the Metro Dev Server:**
    ```bash
    npm start
    ```

5.  **Build and Run the Mobile Client:**
    
    *   **Android:**
        ```bash
        npm run android
        ```
    *   **iOS:**
        ```bash
        npm run ios
        ```

---

## 🧪 Verification & Testing Flow

To easily test the application's real-time capabilities (Chat and Feed Likes):
1.  **Register User A** on an emulator or device.
2.  **Register User B** on another emulator/device (or utilize another sandbox account).
3.  **Feed Post Test:** Have User A write a post with text and a photo. User B will immediately see the post pop up in their feed without pulling-to-refresh. Tap the heart icon; both users will instantly see the like count synchronize.
4.  **Real-Time Chat Test:** Navigate to the "Shop/Chat" tab. Tap the contact list row to open a direct chat. Send a message: observe the optimistic "Sending..." indicator instantly resolving to a timestamp. Type a response from the second device to watch the conversation flow back and forth seamlessly.
5.  **Marketplace Test:** Add a digital product complete with a price and description. See it populate the Shop grid automatically.

---

## 📝 Technologies Employed
*   **React Native** (v0.85.3)
*   **TypeScript** (v5.8.3)
*   **Zustand** (v5.0.14) - Global client-side state
*   **React Navigation** (v7.x) - Native fluid screens
*   **React Native Vector Icons** (Ionicons)
*   **React Native Image Picker** - Native media uploads
*   **Firebase Authentication** - Session management
*   **Firebase Firestore** - Real-time synchronized collections
*   **Firebase Cloud Storage** - Fast media assets bucket hosting

---

## 📸 App Screenshots

| Login Screen | Social Feed | Marketplace |
|:---:|:---:|:---:|
| ![Login Screen](Screenshot_1780405206.png) | ![Social Feed](Screenshot_1780405763.png) | ![Marketplace](Screenshot_1780405775.png) |

| Messages List | Real-Time Chat | Secure Checkout |
|:---:|:---:|:---:|
| ![Messages List](Screenshot_1780405772-1.png) | ![Real-Time Chat](Screenshot_1780405769.png) | ![Secure Checkout](Screenshot_1780405779.png) |

| Order Confirmation |
|:---:|
| ![Order Placed Confirmation](Screenshot_1780405816.png) |



