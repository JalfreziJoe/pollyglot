const Translator = () => {
  return (
    <span className="interface-border">
      <h2>Text to translate 👇</h2>
      <div>input text area</div>
      <div className="spacer"></div>
      <h2>Select language 👇</h2>
      <ul>
        <li>French</li>
        <li>Spanish</li>
        <li>Japanese</li>
      </ul>
      <button>Translate</button>
    </span>
  );
};

export default Translator;
