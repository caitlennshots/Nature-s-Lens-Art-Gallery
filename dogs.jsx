const Husky = () => {
  return (
    <div className="dog-card">
      <img
        className="dog-img"
        src="https://i.pinimg.com/originals/4c/85/89/4c8589360000748c61cf018cd012a1d6.jpg"
      />
      <p className="dog-text">Huskies are energetic, friendly, and love cold weather.</p>
    </div>
  );
};

const Dashshund = () => {
  return (
    <div className="dog-card">
      <img
        className="dog-img"
        src="https://i.pinimg.com/originals/d6/b1/8d/d6b18ddac750073cf81342fb38d5adb2.jpg"
      />
      <p className="dog-text">Dachshunds are loyal, curious, and famous for their long bodies.</p>
    </div>
  );
};

const App = () => {
  return (
    <div className="dog-container">
      <Husky />
      <Dashshund />
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));  
