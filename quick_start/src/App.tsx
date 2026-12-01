import { useState } from "react";
import "./App.css";

// Creating and nesting components
function MyButton() {
  return <button type="button">I&apos;m a button</button>;
}

// Writing markup with JSX
function AboutPage() {
  return (
    <>
      <h3>About</h3>
      <p>
        Hello there.
        <br />
        How do you do?
      </p>
    </>
  );
}

// Adding styles + Displaying data
const user = {
  name: "Hedy Lamarr",
  imageUrl: "https://i.imgur.com/yXOvdOSs.jpg",
  imageSize: 90,
};

function Profile() {
  return (
    <>
      <h3>{user.name}</h3>
      <img
        className="avatar"
        src={user.imageUrl}
        alt={"Photo of " + user.name}
        style={{
          width: user.imageSize,
          height: user.imageSize,
        }}
      />
    </>
  );
}

// Conditional rendering
function AdminPanel() {
  return <p>Admin Panel: You are logged in.</p>;
}

function LoginForm() {
  return <p>Login Form: Please sign in to continue.</p>;
}

// Rendering lists
const products = [
  { title: "Cabbage", isFruit: false, id: 1 },
  { title: "Garlic", isFruit: false, id: 2 },
  { title: "Apple", isFruit: true, id: 3 },
];

function ShoppingList() {
  const listItems = products.map((product) => (
    <li
      key={product.id}
      style={{
        color: product.isFruit ? "magenta" : "darkgreen",
      }}
    >
      {product.title}
    </li>
  ));

  return <ul>{listItems}</ul>;
}

// Responding to events
function EventButton() {
  function handleClick() {
    alert("You clicked me!");
  }

  return (
    <button type="button" onClick={handleClick}>
      Click me
    </button>
  );
}

// Updating the screen & Using Hooks
function IndependentCounterButton() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <button type="button" onClick={handleClick}>
      Clicked {count} times
    </button>
  );
}

// Sharing data between components (lifting state up)
interface SyncedButtonProps {
  count: number;
  onClick: () => void;
}

function SyncedButton({ count, onClick }: SyncedButtonProps) {
  return (
    <button type="button" onClick={onClick}>
      Clicked {count} times
    </button>
  );
}

export default function MyApp() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [sharedCount, setSharedCount] = useState(0);

  function handleSharedClick() {
    setSharedCount(sharedCount + 1);
  }

  return (
    <main className="quick-start">
      <header>
        <h1>React Quick Start</h1>
        <p>All examples from React&apos;s Quick Start guide in a single app.</p>
      </header>

      <section className="section-card">
        <h2>1. Creating and nesting components</h2>
        <h3>Welcome to my app</h3>
        <MyButton />
      </section>

      <section className="section-card">
        <h2>2. Writing markup with JSX</h2>
        <AboutPage />
      </section>

      <section className="section-card">
        <h2>3 &amp; 4. Adding styles &amp; Displaying data</h2>
        <Profile />
      </section>

      <section className="section-card">
        <h2>5. Conditional rendering</h2>
        <div className="button-row">
          <button type="button" onClick={() => setIsLoggedIn(!isLoggedIn)}>
            {isLoggedIn ? "Log out" : "Log in"}
          </button>
        </div>
        <div className="status-note">
          {isLoggedIn ? <AdminPanel /> : <LoginForm />}
          {isLoggedIn && <p>Logical &amp;&amp;: Admin controls unlocked.</p>}
        </div>
      </section>

      <section className="section-card">
        <h2>6. Rendering lists</h2>
        <ShoppingList />
      </section>

      <section className="section-card">
        <h2>7. Responding to events</h2>
        <EventButton />
      </section>

      <section className="section-card">
        <h2>8 &amp; 9. Updating the screen &amp; Using Hooks</h2>
        <p>Counters that update separately:</p>
        <div className="button-row">
          <IndependentCounterButton />
          <IndependentCounterButton />
        </div>
      </section>

      <section className="section-card">
        <h2>10. Sharing data between components</h2>
        <p>Counters that update together:</p>
        <div className="button-row">
          <SyncedButton count={sharedCount} onClick={handleSharedClick} />
          <SyncedButton count={sharedCount} onClick={handleSharedClick} />
        </div>
      </section>
    </main>
  );
}
