import "./App.css";
import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Like49Platform from "./component/homepage/Like49";
const App: React.FC = () => {
  return (
    <>
      {/*component home page  */}
      <div>
        {/* Menu navigation đơn giản */}
        <nav
          style={{
            padding: "12px 24px",
            borderBottom: "1px solid #ddd",
            marginBottom: 16,
            display: "flex",
            gap: 16,
          }}>
          <Link to='/'>Home</Link>
          <Link to='/about'>About</Link>
        </nav>

        {/* Nơi hiển thị từng trang */}
        <Routes>
          <Route path='/' element={<Like49Platform />} />
          {/* <Route path='/about' element={<About />} /> */}

          {/* Route catch-all cho 404 */}
          {/* <Route path='*' element={<NotFound />} /> */}
        </Routes>
      </div>
    </>
  );
};

export default App;
