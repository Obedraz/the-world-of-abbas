import "./ReaderControls.css";

function ReaderControls({
  increaseFont,
  decreaseFont,
  toggleTheme,
}) {

  return (

    <div className="reader-controls">

      <button onClick={decreaseFont}>
        A-
      </button>

      <button onClick={increaseFont}>
        A+
      </button>

      <button onClick={toggleTheme}>
        Theme
      </button>

    </div>

  );

}

export default ReaderControls;