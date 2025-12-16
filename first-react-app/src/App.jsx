import FirstComponent from "./FirstComponent";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#e0e7ff",
        margin: 0,
      }}
    >
      <FirstComponent />
    </div>
  );
}

export default App;
