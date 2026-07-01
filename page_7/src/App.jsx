import SignupForm from "./components/SignupForm";

function App() {

  const handleSignup = (userData) => {
    alert(`Welcome ${userData.name}!`);

    console.log(userData);
  };

  return (
    <div>
      <SignupForm onSignup={handleSignup} />
    </div>
  );
}

export default App;